import MidiPkg from '@tonejs/midi';

const Midi = MidiPkg?.Midi || MidiPkg;

export const WORSHIP_AUDIO_CACHE_NAME = 'bethel-worship-audio-v1';
const IDB_NAME = 'bethel_worship_offline_db';
const IDB_VERSION = 1;
const STORE_TRACKS = 'custom_tracks';
const PREFS_KEY = 'bethel_worship_engine_prefs_v1';

function openDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const req = indexedDB.open(IDB_NAME, IDB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_TRACKS)) {
        db.createObjectStore(STORE_TRACKS, { keyPath: 'songKey' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveOfflineWorshipTrack(songKey, trackData) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_TRACKS, 'readwrite');
    tx.objectStore(STORE_TRACKS).put({
      songKey,
      ...trackData,
      savedAt: Date.now(),
    });
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

export async function loadOfflineWorshipTrack(songKey) {
  try {
    const db = await openDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_TRACKS, 'readonly');
      const req = tx.objectStore(STORE_TRACKS).get(songKey);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function deleteOfflineWorshipTrack(songKey) {
  try {
    const db = await openDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_TRACKS, 'readwrite');
      tx.objectStore(STORE_TRACKS).delete(songKey);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
}

export async function listOfflineWorshipTrackKeys() {
  try {
    const db = await openDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_TRACKS, 'readonly');
      const req = tx.objectStore(STORE_TRACKS).getAllKeys();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

export async function getAudioCacheStats() {
  if (typeof window === 'undefined' || !('caches' in window)) {
    return { supported: false, cachedCount: 0 };
  }
  try {
    const cache = await caches.open(WORSHIP_AUDIO_CACHE_NAME);
    const keys = await cache.keys();
    return { supported: true, cachedCount: keys.length };
  } catch {
    return { supported: false, cachedCount: 0 };
  }
}

export async function clearWorshipAudioCache() {
  if (typeof window === 'undefined' || !('caches' in window)) return false;
  try {
    return await caches.delete(WORSHIP_AUDIO_CACHE_NAME);
  } catch {
    return false;
  }
}

export function loadWorshipPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return null;
}

export function saveWorshipPrefs(prefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // ignore
  }
}

// GM 프로그램 번호 및 트랙명으로 반주 악기 트랙 매핑
function mapMidiTrackToInstrument(midiTrack) {
  if (midiTrack.channel === 9) return 'drums';
  const name = String(midiTrack.name || '').toLowerCase();
  const prog = Number(midiTrack.instrument?.number ?? 0);

  if (name.includes('drum') || name.includes('perc')) return 'drums';
  if (name.includes('bass') || (prog >= 32 && prog <= 39)) return 'bass';
  if (name.includes('guitar') || (prog >= 24 && prog <= 31)) return 'guitar';
  if (name.includes('string') || (prog >= 40 && prog <= 55)) return 'strings';
  if (name.includes('pad') || name.includes('choir') || (prog >= 88 && prog <= 95)) return 'pad';
  return 'piano';
}

// @tonejs/midi로 사용자 .mid 파일을 WorshipTrack 구조로 변환
export function parseMidiArrayBufferToWorshipTrack(arrayBuffer, { songKey, title, originalKey = 'C' }) {
  const midi = new Midi(arrayBuffer);
  const ppq = midi.header.ppq || 480;
  const tempos = midi.header.tempos || [];
  const baseBpm = tempos.length > 0 && tempos[0].bpm ? Math.round(tempos[0].bpm) : 76;
  const ts = midi.header.timeSignatures?.[0]?.timeSignature || [4, 4];
  const timeSignature = `${ts[0] || 4}/${ts[1] || 4}`;
  const beatsPerBar = Number(ts[0]) || 4;

  const midiEvents = [];
  const instrumentSet = new Set();
  let maxEndBeat = 0;

  midi.tracks.forEach((track) => {
    if (!track.notes || track.notes.length === 0) return;
    const trackKey = mapMidiTrackToInstrument(track);
    instrumentSet.add(trackKey);

    track.notes.forEach((n) => {
      const startBeat = n.ticks / ppq;
      const durationBeats = Math.max(0.12, n.durationTicks / ppq);
      const endBeat = startBeat + durationBeats;
      if (endBeat > maxEndBeat) maxEndBeat = endBeat;

      midiEvents.push({
        track: trackKey,
        midi: n.midi,
        startBeat,
        durationBeats,
        velocity: Math.max(0.15, Math.min(1, n.velocity || 0.72)),
      });
    });
  });

  midiEvents.sort((a, b) => a.startBeat - b.startBeat);
  const totalBars = Math.max(1, Math.ceil(maxEndBeat / beatsPerBar));

  return {
    songKey,
    title: title || midi.name || '사용자 MIDI 반주',
    sourceType: 'user_midi',
    originalKey,
    tempo: Math.max(40, Math.min(160, baseBpm)),
    timeSignature,
    totalBeats: maxEndBeat || totalBars * beatsPerBar,
    totalBars,
    instruments: Array.from(instrumentSet),
    midiData: midiEvents,
    sections: [
      { id: 'all', label: '전체 연주', kind: 'verse', startBar: 1, endBar: totalBars },
    ],
  };
}
