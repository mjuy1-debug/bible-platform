import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  increment,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../services/firebase';
import {
  GRATITUDE_MILESTONE_STEPS,
  getGratitudeOwnerToken,
  getLocalDateKey,
  loadMaskMode,
  loadPostedMilestones,
  markAmenedId,
  markPostedMilestone,
  markReportedId,
  resolvePublicGratitudeAuthor,
} from './gratitudeChallenge';

// 우리 교회 한줄감사 & 명예의 전당 실시간 구독 (단일 쿼리로 인덱스 의존 최소화)
export function subscribeChurchGratitudeBoard(onData, onError) {
  const q = query(collection(db, 'prayerWall'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      const allDocs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      const rawGratitudes = allDocs.filter((d) => d.postType === 'gratitude');
      const milestones = allDocs.filter((d) => d.postType === 'gratitude_milestone');

      // 오래된 순으로 교회 누적 번호(churchNth) 부여 후 최신순 반환
      const asc = [...rawGratitudes].sort((a, b) => {
        const ta = a.createdAt?.toDate ? a.createdAt.toDate().getTime() : 0;
        const tb = b.createdAt?.toDate ? b.createdAt.toDate().getTime() : 0;
        return ta - tb;
      });
      const numberedAsc = asc.map((item, idx) => ({
        ...item,
        churchNth: idx + 1,
      }));
      const gratitudesDesc = numberedAsc.reverse();

      const participantSet = new Set();
      rawGratitudes.forEach((item) => {
        const key = item.ownerToken || item.author || item.id;
        if (key) participantSet.add(key);
      });
      milestones.forEach((m) => {
        if (m.ownerToken) participantSet.add(m.ownerToken);
      });

      onData({
        publicGratitudes: gratitudesDesc,
        milestones,
        totalPublicCount: rawGratitudes.length,
        participantCount: participantSet.size,
      });
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

// 달성한 마일스톤(5, 10, 21, 30, 50, 100...) 확인 및 전광판(명예의 전당) 기록
export async function maybeRecordGratitudeMilestone({
  totalCount,
  currentStreak,
  ownerToken,
  maskedAuthor,
  existingMilestones = [],
}) {
  const effectiveScore = Math.max(Number(totalCount) || 0, Number(currentStreak) || 0);
  const reached = GRATITUDE_MILESTONE_STEPS.filter((step) => effectiveScore >= step);
  if (reached.length === 0) return null;

  const highestStep = reached[reached.length - 1];
  const localPosted = loadPostedMilestones(ownerToken);
  const alreadyInCloud = existingMilestones.some(
    (m) => m.ownerToken === ownerToken && Number(m.milestone) === highestStep
  );
  if (localPosted.includes(highestStep) || alreadyInCloud) {
    markPostedMilestone(ownerToken, highestStep);
    return null;
  }

  try {
    await addDoc(collection(db, 'prayerWall'), {
      postType: 'gratitude_milestone',
      milestone: highestStep,
      author: maskedAuthor,
      authorId: 'anonymous_masked',
      ownerToken,
      isAnonymous: true,
      identityHidden: true,
      isUrgent: false,
      prayCount: 0,
      createdAt: serverTimestamp(),
    });
    markPostedMilestone(ownerToken, highestStep);
    return highestStep;
  } catch (err) {
    console.warn('마일스톤 기록 실패:', err);
    return null;
  }
}

export function getMaskedAuthorContext(currentUser, memberProfile, overrideMaskMode) {
  const ownerToken = getGratitudeOwnerToken(currentUser?.uid);
  const maskMode = overrideMaskMode || loadMaskMode();
  const maskedAuthor = resolvePublicGratitudeAuthor(maskMode, {
    email: currentUser?.email || '',
    displayName: memberProfile?.displayName || currentUser?.displayName || '',
    ownerToken,
  });
  return { ownerToken, maskMode, maskedAuthor };
}

export async function publishPublicGratitude({
  text,
  verse = '',
  tag = '',
  streakDay = 1,
  personalTotal = 1,
  dateKey = getLocalDateKey(),
  currentUser,
  memberProfile,
  maskMode,
  existingMilestones = [],
}) {
  const { ownerToken, maskedAuthor } = getMaskedAuthorContext(currentUser, memberProfile, maskMode);
  const docRef = await addDoc(collection(db, 'prayerWall'), {
    postType: 'gratitude',
    text: text.trim(),
    verse: String(verse || '').trim(),
    tag: String(tag || '').trim(),
    author: maskedAuthor,
    authorId: 'anonymous_masked',
    ownerToken,
    isAnonymous: true,
    identityHidden: true,
    streakDay: Math.max(1, Number(streakDay) || 1),
    personalNth: Math.max(1, Number(personalTotal) || 1),
    dateKey,
    isUrgent: false,
    reportCount: 0,
    prayCount: 0,
    createdAt: serverTimestamp(),
  });

  const achievedMilestone = await maybeRecordGratitudeMilestone({
    totalCount: personalTotal,
    currentStreak: streakDay,
    ownerToken,
    maskedAuthor,
    existingMilestones,
  });

  return {
    publicDocId: docRef.id,
    maskedAuthor,
    ownerToken,
    achievedMilestone,
  };
}

export async function sendGratitudeAmen(docId, amenedIds = []) {
  if (amenedIds.includes(docId)) {
    return { alreadyAmened: true, nextAmenedIds: amenedIds };
  }
  const nextAmenedIds = markAmenedId(docId);
  await updateDoc(doc(db, 'prayerWall', docId), { prayCount: increment(1) });
  return { alreadyAmened: false, nextAmenedIds };
}

export async function reportPublicGratitude(docId) {
  const nextReportedIds = markReportedId(docId);
  try {
    await updateDoc(doc(db, 'prayerWall', docId), { reportCount: increment(1) });
  } catch (err) {
    console.warn('신고 카운트 업데이트 실패:', err);
  }
  return nextReportedIds;
}

export async function deletePublicGratitudeDoc(docId) {
  await deleteDoc(doc(db, 'prayerWall', docId));
}
