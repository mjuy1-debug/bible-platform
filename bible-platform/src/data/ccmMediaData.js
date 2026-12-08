// 복음성가 382곡 유튜브 실매칭 데이터 & 하이브리드 미디어 유틸리티
// - 모든 videoId는 실제 YouTube 검색 + oEmbed 재생/임베드 검증을 통과한 항목입니다.
// - 자체 음원(Cloudflare R2/MP3/M4A) 및 추가 유튜브 링크는 Firestore bulletins/ccmLibrary/items 에서 실시간 병합됩니다.

export const CCM_YOUTUBE_LINKS = {
  "41": [
    {
      "videoId": "Lq0pAC3z9FE",
      "title": "새 하늘 새 땅 | 다시는 눈물이 없는 곳 🎵 [Official Music Video]",
      "channel": "Ullim",
      "duration": "4:09",
      "tag": "대표 찬양"
    },
    {
      "videoId": "bMsUqOo_9Uw",
      "title": "새 하늘, 새 땅, 새 천년 - 하나님의 사람들 2집 Pour Outㅣ막그릇 선교사(목사) / 하나님의 사람들",
      "channel": "하나님의 사람들ㅣ생명의 행진 / LIFE MARCH",
      "duration": "5:21",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "-UGI94XxrcI",
      "title": "[예수드림] 복음성가 - 새 하늘과 새 땅(MR)",
      "channel": "YesuDream CCMON",
      "duration": "2:12",
      "tag": "반주·MR"
    }
  ],
  "43": [
    {
      "videoId": "UVjYlGmCfl8",
      "title": "샬롬 - 김도현 \"Shalom\" Official Music Video.(30th anniversary Ver.)",
      "channel": "김도현의 나비공장",
      "duration": "4:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ZZRtBISsHSY",
      "title": "김도현 - 샬롬(Shalom) Music & Video (Unofficial)",
      "channel": "주드림 미디어 | JuDream Media",
      "duration": "4:06",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "JAhFmo0eke0",
      "title": "[샬롬 MR]김도현|피아노 MR",
      "channel": "LEVI Music",
      "duration": "4:57",
      "tag": "반주·MR"
    }
  ],
  "73": [
    {
      "videoId": "pjUrSNSMu3g",
      "title": "은혜 아니면",
      "channel": "극동방송 윤학원 코랄 - Topic",
      "duration": "4:33",
      "tag": "대표 찬양"
    },
    {
      "videoId": "qFPnSuxzngo",
      "title": "은혜 아니면 (피아버전) / IF NOT BY GRACE (FIA.ver) - 피아워십",
      "channel": "F.I.A",
      "duration": "6:31",
      "tag": "워십·라이브"
    },
    {
      "videoId": "HsUnsyAxXXE",
      "title": "피아노MR / 오직 예수 뿐이네(마커스) D Key / 은혜 아니면 살아갈 수가 없네 반주  - 보컬 솔로를 위한 피아노 찬양 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:09",
      "tag": "반주·MR"
    }
  ],
  "1-1": [
    {
      "videoId": "ezf5RgsM3gI",
      "title": "히즈윌 2집 '가장 빛난 별' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "4:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "mPT-ZywZHvE",
      "title": "[CCM 커버] 가장 빛난 별 -Cover by Sound of PRAISE",
      "channel": "사오프 Sound of PRAISE",
      "duration": "4:01",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "-cUV-H8bCSg",
      "title": "[PPT 악보] 성탄절 CCM(1) 가장 빛난 별(MR) - HisWill",
      "channel": "삶은 힘이다(Psalms = Hymns)",
      "duration": "3:58",
      "tag": "반주·MR"
    }
  ],
  "1-2": [
    {
      "videoId": "WJCk35xzHFM",
      "title": "감사 - 지선 (with 아이빅밴드)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "3:58",
      "tag": "대표 찬양"
    },
    {
      "videoId": "MEwuiyVezy4",
      "title": "[찬양라이브] 감사_손경민, 지선, 이윤화, 이기명, 김정희",
      "channel": "GBC미주복음방송",
      "duration": "4:20",
      "tag": "워십·라이브"
    },
    {
      "videoId": "XZbQwPnpa84",
      "title": "감사 4부 성가합창 MR (반주음악), (손경민 성가곡집)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:04",
      "tag": "반주·MR"
    }
  ],
  "1-3": [
    {
      "videoId": "32qW4jJ6lKI",
      "title": "(찬양) 감사로 제사를",
      "channel": "리버사이드워십",
      "duration": "3:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "xp4pRsEFkUk",
      "title": "(Praise the Lord) 감사로 제사 드리는 자가 (~ 하나님을 영화롭게 하나니, 887, 가사자막) [배목새벽복음성가]",
      "channel": "달려라33 부광bmh1123",
      "duration": "4:10",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Z8eo21pz2UM",
      "title": "감사로 제사드리는 자가 하나님을 영화롭게 (감사로 제사를) MR",
      "channel": "QUE Box",
      "duration": "4:19",
      "tag": "반주·MR"
    }
  ],
  "1-4": [
    {
      "videoId": "ExeiRWu-4xc",
      "title": "마커스워십 - 감사함으로 (소진영 인도)",
      "channel": "MARKERS WORSHIP",
      "duration": "4:30",
      "tag": "대표 찬양"
    },
    {
      "videoId": "jm_fUziwymg",
      "title": "감사함으로 - 심종호 인도 | 마커스워십 | With thanks",
      "channel": "MARKERS WORSHIP",
      "duration": "5:36",
      "tag": "워십·라이브"
    },
    {
      "videoId": "VxdlJwwrcPc",
      "title": "감사함으로 MR ㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "4:23",
      "tag": "반주·MR"
    }
  ],
  "2-1": [
    {
      "videoId": "tSI6S1EeIrU",
      "title": "걸어오라",
      "channel": "Poetry & Paintings - Topic",
      "duration": "6:56",
      "tag": "대표 찬양"
    },
    {
      "videoId": "bZjdEpAQZDA",
      "title": "[유빌라테 42집] 29. 최지은 - 물 위를 걸어오라 (합창음원)",
      "channel": "유빌라테 TV",
      "duration": "5:11",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Qlyl97zJZKk",
      "title": "💿찬양MR💿「걸어오라 -지혜로운 소리 」 ccm자작곡ㅣ피아노반주ㅣccm반주ㅣccmMRㅣ위로가되는찬양ㅣ잔잔한찬양ㅣDkeyㅣbpm60ㅣ악보 요청시 드려요^^",
      "channel": "지혜로운소리",
      "duration": "5:25",
      "tag": "반주·MR"
    }
  ],
  "2-2": [
    {
      "videoId": "h51H0TsdN78",
      "title": "추수감사절 찬양  |  거룩하신 하나님 (Give Thanks) - To. Ministry 투 미니스트리  |  Official Video",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "4:13",
      "tag": "대표 찬양"
    },
    {
      "videoId": "hjJeRUg-yho",
      "title": "04 거룩하신 하나님(Official Lyrics) | WLC2010",
      "channel": "ANOINTING",
      "duration": "5:25",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "OQ0y2K3AnXM",
      "title": "[반주/가사] 거룩하신 하나님 (Give Thanks) l 골디 스튜디오",
      "channel": "골디 스튜디오 / GOLDY STUDIO",
      "duration": "3:49",
      "tag": "반주·MR"
    }
  ],
  "2-3": [
    {
      "videoId": "tMjSg5lFFaU",
      "title": "거친 길 위를 걸어갈 때도 (Official) | 마커스워십 스튜디오 | Even when I walk on rough roads | 4K [ENG/SUB]",
      "channel": "MARKERS WORSHIP",
      "duration": "5:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "rUAeTNGC0WQ",
      "title": "[COVER] 거친 길 위를 걸어갈 때도 (마커스워십) | 가사 (한글자막)",
      "channel": "김강현",
      "duration": "4:05",
      "tag": "워십·라이브"
    },
    {
      "videoId": "CCiTaixMdQU",
      "title": "거친 길 위를 걸어갈 때도MR(악보, A키) - CCM 찬송 피아노 연주곡",
      "channel": "지니워십 JINI WORSHIP",
      "duration": "4:00",
      "tag": "반주·MR"
    }
  ],
  "2-4": [
    {
      "videoId": "qaIqilD7QTI",
      "title": "광야를 지나며 -히즈윌 (feat.김동욱) Hiswill",
      "channel": "찬양사역자 김동욱",
      "duration": "5:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "1UBsTYjh91Y",
      "title": "히즈윌 3집 '광야를 지나며' (가사, Eng sub.)",
      "channel": "히즈윌 HisWill Official",
      "duration": "4:54",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "vyNatQw06w8",
      "title": "히즈윌 3집 '광야를 지나며' (MR, 가사, Eng. Sub.)",
      "channel": "히즈윌 HisWill Official",
      "duration": "4:56",
      "tag": "반주·MR"
    }
  ],
  "3-1": [
    {
      "videoId": "5P87jkO8CxI",
      "title": "[CCM 커버&화음]교회여 일어나라(어노인팅)- Cover by To.Ministry(투 미니스트리)",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "4:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "9GWJQqVsr-0",
      "title": "12 교회여 일어나라 (Official Lyrics) | 어노인팅 10집",
      "channel": "ANOINTING",
      "duration": "7:51",
      "tag": "워십·라이브"
    },
    {
      "videoId": "WF4Bz-PKE_M",
      "title": "[가사] 교회여 일어나라 | MR | Instrumental",
      "channel": "광암청년회",
      "duration": "6:19",
      "tag": "반주·MR"
    }
  ],
  "3-2": [
    {
      "videoId": "ALt2z3YJ3DE",
      "title": "그 길 따라",
      "channel": "디사이플스 - Topic",
      "duration": "5:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "85cSY0tP3_Q",
      "title": "그 길 따라",
      "channel": "이커브미니스트리 E-Cove Ministry - Topic",
      "duration": "5:35",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "3bi80nuVFi4",
      "title": "그 길따라 MR",
      "channel": "Giving Tree Mission",
      "duration": "7:06",
      "tag": "반주·MR"
    }
  ],
  "3-3": [
    {
      "videoId": "GkE-in0mjqk",
      "title": "히즈윌 Christmas 노엘 '그 얘기 들어봤니' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "3:46",
      "tag": "대표 찬양"
    },
    {
      "videoId": "9zegB2Z7UuU",
      "title": "그 얘기 들어봤니 | 대림절 성가대 찬양 | 2부 합창 @251207",
      "channel": "정은쌤",
      "duration": "3:57",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "U-_mWv9ahbY",
      "title": "[샬롬 My Dear] 그 얘기 들어봤니_히즈윌 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "3:41",
      "tag": "반주·MR"
    }
  ],
  "3-4": [
    {
      "videoId": "2QKICMb1Drs",
      "title": "히즈윌 2집 '그 은혜로만' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "4:26",
      "tag": "대표 찬양"
    },
    {
      "videoId": "gnIGhEX2sSw",
      "title": "[합창/찬양] \"그 은혜로만\" 장진숙  - 제2영도교회 임마누엘 찬양대",
      "channel": "포에마아트센터",
      "duration": "4:09",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "IMRdXbFOpeM",
      "title": "그 은혜로만 (INST.)",
      "channel": "히즈윌(HisWill) - Topic",
      "duration": "4:27",
      "tag": "반주·MR"
    }
  ],
  "4-1": [
    {
      "videoId": "Uvubf1dqS7U",
      "title": "그가 내 안에 Christ in Me | 제이어스 J-US | Official Lyric Video [Love Never Fails]",
      "channel": "J-US Ministry",
      "duration": "4:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "qNQoGtQbBKo",
      "title": "그가 내 안에 있네 - 이커브 라이브1집 (e-cove official)",
      "channel": "E-COVE MINISTRY",
      "duration": "6:16",
      "tag": "워십·라이브"
    },
    {
      "videoId": "N2VhdSKYlGw",
      "title": "🎈그가 내 안에/복음 찬송가👌Karaoke ,노래방, 악보.가사 🤷‍♂️MR ,songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "4:24",
      "tag": "반주·MR"
    }
  ],
  "4-2": [
    {
      "videoId": "r6YsnZVMK04",
      "title": "그럼에도 불구하고",
      "channel": "Poetry & Paintings - Topic",
      "duration": "5:59",
      "tag": "대표 찬양"
    },
    {
      "videoId": "QbJmicLHonE",
      "title": "그럼에도 불구하고",
      "channel": "Release - Topic",
      "duration": "5:08",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "XZaiUShYBAQ",
      "title": "[특송/CCM MR] 그럼에도 불구하고• E Key • 가사 lyrics",
      "channel": "MR. CCM",
      "duration": "4:35",
      "tag": "반주·MR"
    }
  ],
  "4-3": [
    {
      "videoId": "v_49sFZx4d4",
      "title": "FAITH WORSHIP_그 사랑이 내려와 (Live ver.)",
      "channel": "CCMHUB Official",
      "duration": "3:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Mqdok8C-m9U",
      "title": "그 사랑이 내려와",
      "channel": "오은 - Topic",
      "duration": "5:35",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "vkroLbikSSo",
      "title": "[찬양반주/묵상기도] 🎹 그 사랑이 내려와 | 가사자막MR",
      "channel": "거꾸로하면 영서콩",
      "duration": "6:10",
      "tag": "반주·MR"
    }
  ],
  "4-4": [
    {
      "videoId": "buQeXNEejWg",
      "title": "생명 주께 있네+다와서 찬양해+주 우리 아버지+왕의 왕 주의 주+그리 아니하실지라도 - 피아워십",
      "channel": "F.I.A",
      "duration": "6:51",
      "tag": "대표 찬양"
    },
    {
      "videoId": "YLjDY-jfQuY",
      "title": "그리 아니하실지라도 | 다니엘의 믿음 (Official Worship)",
      "channel": "Jby-ccm",
      "duration": "4:57",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ugI9PWv22QQ",
      "title": "그리 아니하실지라도/ 피아노 반주, 피아노 연주, 피아노 묵상 찬양 (가사 포함)  [편곡, 연주 by 콜링워터 ]",
      "channel": "콜링워터 Piano Lab",
      "duration": "3:17",
      "tag": "반주·MR"
    }
  ],
  "5-1": [
    {
      "videoId": "Xiy8Ling714",
      "title": "하나님은 너를 지키시는 자, 그의 생각 - 마커스워십 | 소진영 인도 | The Lord is your protector, His thoughts",
      "channel": "MARKERS WORSHIP",
      "duration": "6:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ju1B9dBKtPY",
      "title": "그의 생각",
      "channel": "JOSHUA - Topic",
      "duration": "4:24",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "SK4i24VI7Sg",
      "title": "[CCM MR] 하나님은 너를 만드신 분(요엘에게, 그의 생각) | E코드 | 가사포함",
      "channel": "피아노 프레이즈_Piano Praise",
      "duration": "4:27",
      "tag": "반주·MR"
    }
  ],
  "5-2": [
    {
      "videoId": "vd1UnGVrkRA",
      "title": "이 날은 주가 지으신 날+기뻐하며 승리의 노래 부르리 / THIS IS THE DAY+WE WILL REJOICE - 피아워십",
      "channel": "F.I.A",
      "duration": "5:33",
      "tag": "대표 찬양"
    },
    {
      "videoId": "q4KeLEWTE0A",
      "title": "01 주안에서 기뻐해 / 02 기뻐하며 승리의 노래 부르리 (Official Lyrics) | 어노인팅예배캠프2014",
      "channel": "ANOINTING",
      "duration": "8:09",
      "tag": "워십·라이브"
    },
    {
      "videoId": "9KoPOI0dVG4",
      "title": "기뻐하며 승리의 노래 부르리 (MR)",
      "channel": "마커스워십 Markers Worship - Topic",
      "duration": "3:42",
      "tag": "반주·MR"
    }
  ],
  "5-3": [
    {
      "videoId": "pxH8-GMC8dY",
      "title": "기쁨의 날 주시네 - 마커스워십 (Official) | Your given day",
      "channel": "MARKERS WORSHIP",
      "duration": "6:08",
      "tag": "대표 찬양"
    },
    {
      "videoId": "G223U53OPv8",
      "title": "「기쁨의 날 주시네 / 마커스워십」 *covered by 달밤찬양🌙",
      "channel": "달밤찬양",
      "duration": "4:23",
      "tag": "워십·라이브"
    },
    {
      "videoId": "q1bVO9qVBXw",
      "title": "[찬양 가사/반주/MR/피아노/CCM] 기쁨의 날 주시네 (주님은 내 맘의 아픔 알아주시니) Your given day",
      "channel": "마음나음 - Healing piano worship",
      "duration": "4:01",
      "tag": "반주·MR"
    }
  ],
  "5-4": [
    {
      "videoId": "D9dnu1hYXsA",
      "title": "꽃들도 (피아버전) / HANA MO (FIA.Ver) - 피아워십",
      "channel": "F.I.A",
      "duration": "4:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "0Eq3R4P_NdQ",
      "title": "꽃들도 - 소진영 인도 | 마커스워십 | 花も",
      "channel": "MARKERS WORSHIP",
      "duration": "6:37",
      "tag": "워십·라이브"
    },
    {
      "videoId": "sCcwoRhQTi8",
      "title": "꽃들도 MR(가사 포함)",
      "channel": "찬양의즐거움",
      "duration": "4:02",
      "tag": "반주·MR"
    }
  ],
  "6-1": [
    {
      "videoId": "y7klxWJuCl8",
      "title": "나 오직 주님만을",
      "channel": "Poetry & Paintings - Topic",
      "duration": "4:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "e3bTPn3Qw5c",
      "title": "나 오직 주님만을",
      "channel": "Release - Topic",
      "duration": "4:49",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "sXska7MgATE",
      "title": "[찬양MR] 나 오직 주님만을 - 시와그림",
      "channel": "윤슬의 찬양MR",
      "duration": "4:48",
      "tag": "반주·MR"
    }
  ],
  "6-2": [
    {
      "videoId": "poz8rCNC9LM",
      "title": "나는 행복해요",
      "channel": "Kim Seok Gyun - Topic",
      "duration": "4:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ExHSg2KFjwI",
      "title": "나는 행복해요 I Am Happy",
      "channel": "Praise Union Singers - Topic",
      "duration": "4:11",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Y816X8Z1kfA",
      "title": "[찬양MR] 나는 행복해요 G",
      "channel": "윤슬의 찬양MR",
      "duration": "4:25",
      "tag": "반주·MR"
    }
  ],
  "6-3": [
    {
      "videoId": "hDp-hZRBiqo",
      "title": "나는 주를 섬기는 것에 후회가 없습니다 - 피아워십",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:29",
      "tag": "대표 찬양"
    },
    {
      "videoId": "AmwX2-BIpRU",
      "title": "피아워십 정규앨범 2022 - 나는 주를 섬기는 것에 후회가 없습니다 (Official) | Don't Regret Having Served You (Official)",
      "channel": "F.I.A",
      "duration": "4:26",
      "tag": "워십·라이브"
    },
    {
      "videoId": "YjslenTc910",
      "title": "[MR] 나는 주를 섬기는 것에 후회가 없습니다",
      "channel": "CCM 반주와 가사",
      "duration": "4:28",
      "tag": "반주·MR"
    }
  ],
  "6-4": [
    {
      "videoId": "HITtlJvPRmk",
      "title": "[MV] 나는 알아요 (You Are Always There) | 내일을여는모임 LIVE by. 브라운워십 (BROWNWORSHIP)",
      "channel": "브라운워십BrownWorship Official",
      "duration": "5:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "trrKvjFIRJ0",
      "title": "10. 나는 알아요 - 뮤지컬 「쏠티와 함께」 앨범 3 | The 쏠티와 함께",
      "channel": "샬롬노래선교단 Official",
      "duration": "4:34",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "iilAD3uR1OM",
      "title": "나는 알아요 MR 반주/  쏠티와 함께 3집 수록곡",
      "channel": "모세 스튜디오[Moses Studio]",
      "duration": "5:40",
      "tag": "반주·MR"
    }
  ],
  "7-1": [
    {
      "videoId": "h8Wwm_LXF4o",
      "title": "나 주의 믿음 갖고",
      "channel": "OnewaySingers - Topic",
      "duration": "3:13",
      "tag": "대표 찬양"
    },
    {
      "videoId": "n0JvFQ-X41I",
      "title": "[목요영성집회 Song] 나 주의 믿음 갖고 | 230921 | 예배인도자 | 김은혜 전도사",
      "channel": "김은혜Official",
      "duration": "6:03",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "7HXDm1ak4J8",
      "title": "[CCM피아노] '나 주의 믿음 갖고' 피아노 반주 I Just Keep Trusting The Lord Piano | YS MUSIC",
      "channel": "YS MUSIC",
      "duration": "2:48",
      "tag": "반주·MR"
    }
  ],
  "7-2": [
    {
      "videoId": "IWjaG0xq8tY",
      "title": "나는 예배자입니다 + 주님 큰 영광 받으소서 / CCM, 찬양, 우르르 찬양팀 찬양 예배 실황 2016.6.5.",
      "channel": "우르르 워십 (Wooruru Worship)",
      "duration": "6:57",
      "tag": "대표 찬양"
    },
    {
      "videoId": "HHupVXtnjRs",
      "title": "06_나는 예배자입니다 / 소원 (Official Lyrics) | 어노인팅예배캠프2016",
      "channel": "ANOINTING",
      "duration": "7:36",
      "tag": "워십·라이브"
    },
    {
      "videoId": "mV1wLA8k_Tc",
      "title": "[CCM MR] 나는 예배자입니다 | F코드 | 가사포함",
      "channel": "피아노 프레이즈_Piano Praise",
      "duration": "3:04",
      "tag": "반주·MR"
    }
  ],
  "7-3": [
    {
      "videoId": "-inmn7AgZZ8",
      "title": "나를 받으옵소서",
      "channel": "Jong Ho Park - Topic",
      "duration": "4:43",
      "tag": "대표 찬양"
    },
    {
      "videoId": "VDsYLqi0rP4",
      "title": "[특송 찬양] 나를 받으옵소서 | 최덕신 - 바리톤 김은곤",
      "channel": "Cantando Ugo 노래하는 우고",
      "duration": "4:33",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "t8hUNoTszeI",
      "title": "[Piano MR] 나를 받으옵소서- 최덕신",
      "channel": "Pianistar HJ",
      "duration": "4:40",
      "tag": "반주·MR"
    }
  ],
  "7-4": [
    {
      "videoId": "Mo7Z4Hs2bo4",
      "title": "나로부터 시작되리",
      "channel": "Soriel - Topic",
      "duration": "4:09",
      "tag": "대표 찬양"
    },
    {
      "videoId": "UbDAiVDrBsk",
      "title": "나로부터 시작되리",
      "channel": "Release - Topic",
      "duration": "4:41",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "hBZd9Gq1DhQ",
      "title": "[MR] 나로부터 시작되리-소리엘 (Gb key) 가사포함💿",
      "channel": "신금교회 김정윤자매",
      "duration": "3:33",
      "tag": "반주·MR"
    }
  ],
  "8-1": [
    {
      "videoId": "1sxN1qlpqZ8",
      "title": "나의 가는 길 (피아버전) / GOD WILL MAKE A WAY (FIA.ver) - 피아워십",
      "channel": "F.I.A",
      "duration": "5:46",
      "tag": "대표 찬양"
    },
    {
      "videoId": "xQ6WQQ9707k",
      "title": "F.I.A LIVE WORSHIP - 나의 가는 길 (피아버전) | GOD WILL MAKE A WAY (FIA.ver)",
      "channel": "F.I.A",
      "duration": "6:22",
      "tag": "워십·라이브"
    },
    {
      "videoId": "rVbsFlK2xnE",
      "title": "[MR]나의 가는 길(F key)-가사 있음, 피아노 스트링 반주 MR | #묵상찬양 , #ccm ,#mr ,#피아노찬양",
      "channel": "송주(songju’s piano)_official",
      "duration": "3:36",
      "tag": "반주·MR"
    }
  ],
  "8-2": [
    {
      "videoId": "FKl_HuAfr7I",
      "title": "05 나를 향한 주의 사랑 (official) | 어노인팅예배캠프2025",
      "channel": "ANOINTING",
      "duration": "5:43",
      "tag": "대표 찬양"
    },
    {
      "videoId": "b-RFZcLthx4",
      "title": "나를 향한 주의 사랑",
      "channel": "Hisplan - Topic",
      "duration": "3:43",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "SPWSuHXjj5g",
      "title": "[샬롬 My Dear] 나를 향한 주의 사랑_제이어스 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:25",
      "tag": "반주·MR"
    }
  ],
  "8-3": [
    {
      "videoId": "dBvVwOxRXMY",
      "title": "악보영상찬양-나보다 나를 잘 아시는 주님(내가 주를 떠나)-시편 139편-제이어스-작사,작곡:주민정",
      "channel": "주재만 목사",
      "duration": "3:43",
      "tag": "대표 찬양"
    },
    {
      "videoId": "fzZqjbBsEDs",
      "title": "[악보/찬양] 시편 139편 (나보다 나를 잘 아시는 주님) - 제이어스 (J-US)",
      "channel": "찬양소리 Gospel",
      "duration": "3:47",
      "tag": "워십·라이브"
    },
    {
      "videoId": "yPjc3E642QE",
      "title": "[제이어스]시편139편(나보다 나를 잘아시는 주님, Psalm 139)피아노 악보 & MR(D, E, Fkey 반주ver.) [Amazing Piano]",
      "channel": "어메이징피아노",
      "duration": "2:52",
      "tag": "반주·MR"
    }
  ],
  "8-4": [
    {
      "videoId": "l2Q1TGiXYsA",
      "title": "내 구주 예수님 (인도: 김성배)",
      "channel": "Release - Topic",
      "duration": "4:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "KR4w9TU32EM",
      "title": "내 구주 예수님",
      "channel": "CCM for Choir - Topic",
      "duration": "4:25",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "uHj7Mgb7K0E",
      "title": "[CCMPiano반주] 내구주 예수님(Shout to the Lord)  MR",
      "channel": "잠잠",
      "duration": "5:36",
      "tag": "반주·MR"
    }
  ],
  "9-1": [
    {
      "videoId": "8njfTv9RKH0",
      "title": "나 무엇과도 주님을 바꾸지 않으리",
      "channel": "JOSHUA - Topic",
      "duration": "3:58",
      "tag": "대표 찬양"
    },
    {
      "videoId": "b1biXwPuFwA",
      "title": "나 무엇과도 주님을",
      "channel": "CCM for Choir - Topic",
      "duration": "3:56",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "_4xn7_BYey8",
      "title": "피아노MR / 나 무엇과도 주님을 D Key  -  보컬 솔로를 위한 피아노 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "3:43",
      "tag": "반주·MR"
    }
  ],
  "9-2": [
    {
      "videoId": "ZbYU4_Qw77w",
      "title": "나의 눈 열어 Open My Eyes [Live at TLMW]",
      "channel": "Team Luke Worship [팀룩워십]",
      "duration": "5:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "yc7eC2z3nCE",
      "title": "\"나의 눈 열어\"  - 찬양 가브리엘찬양대 서현교회 주일 3부예배 찬양 (220605)",
      "channel": "서현교회",
      "duration": "3:37",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "rHIZnHuUVzw",
      "title": "나의 눈 열어/CCM 피아노 연주",
      "channel": "쉬르",
      "duration": "5:23",
      "tag": "반주·MR"
    }
  ],
  "9-3": [
    {
      "videoId": "NtdmQNb07N0",
      "title": "나의 반석이신 하나님 - 손경민, 이윤화, 주리, 김정희, 이기명",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "3:43",
      "tag": "대표 찬양"
    },
    {
      "videoId": "9J8KT50bD9I",
      "title": "나의 반석이신 하나님 / ASCRIBE GREATNESS TO OUR GOD - 피아워십",
      "channel": "F.I.A",
      "duration": "4:01",
      "tag": "워십·라이브"
    },
    {
      "videoId": "pFNlBuuCV-I",
      "title": "나의 반석이신 하나님 | 반주 시리즈 | MR | Instrumental",
      "channel": "히스노트_His Note",
      "duration": "3:11",
      "tag": "반주·MR"
    }
  ],
  "9-4": [
    {
      "videoId": "e-jpdObqJz8",
      "title": "나의 백성이 Heal Our Land | 제이어스 J-US | Official Lyric Video [The Beginning]",
      "channel": "J-US Ministry",
      "duration": "6:56",
      "tag": "대표 찬양"
    },
    {
      "videoId": "02FV6VJYVeE",
      "title": "나의 백성이",
      "channel": "Kang Joong Hyun - Topic",
      "duration": "6:09",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "NioOWLDdusc",
      "title": "[찬양반주/묵상기도] 🎹나의 백성이(Heal Our Land) | 가사자막MR",
      "channel": "거꾸로하면 영서콩",
      "duration": "5:42",
      "tag": "반주·MR"
    }
  ],
  "10-1": [
    {
      "videoId": "EdPO5hjh-cg",
      "title": "나의 삶의 결이 - 마커스워십 (Official) | Essence of Life",
      "channel": "MARKERS WORSHIP",
      "duration": "5:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "oSVA58LV7t8",
      "title": "마커스워십 (MARKERS WORSHIP) - 나의 삶의 결이 (Essence of Life) cover by 주희",
      "channel": "juhee_melody 주희멜로디 (주희)",
      "duration": "3:02",
      "tag": "워십·라이브"
    },
    {
      "videoId": "VD6vxPakFwg",
      "title": "나의 삶의 결이(마커스워십) - CCM 반주, 피아노 건반 반주",
      "channel": "반주하는 Samuel Park",
      "duration": "4:53",
      "tag": "반주·MR"
    }
  ],
  "10-2": [
    {
      "videoId": "-b6MsYDyRAI",
      "title": "나의 안에 거하라",
      "channel": "Classic Choir  - Topic",
      "duration": "4:21",
      "tag": "대표 찬양"
    },
    {
      "videoId": "n0P93Kg69as",
      "title": "06 나의 안에 거하라(Official Lyrics) | WLC2004",
      "channel": "ANOINTING",
      "duration": "6:33",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "2VvXJkrcDgE",
      "title": "[MR] 나의 안에 거하라 MR l by 아이노스ㅣ고음질반주ㅣ멜로디 제거ㅣ가사포함",
      "channel": "아이노스 (Ainos)",
      "duration": "3:35",
      "tag": "반주·MR"
    }
  ],
  "10-3": [
    {
      "videoId": "HZPp1-Jt71g",
      "title": "나의 영혼이 잠잠히 (오직 주만이) (Remake)",
      "channel": "Yaelynn Kim - Topic",
      "duration": "4:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "oBFiKm4SIAI",
      "title": "나의 영혼이 잠잠히",
      "channel": "Five Sense - Topic",
      "duration": "4:12",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Cgv4Qq1E3UE",
      "title": "오직 주만이 | 나의 영혼이 잠잠히 | MR | G key",
      "channel": "내포늘사랑교회",
      "duration": "4:57",
      "tag": "반주·MR"
    }
  ],
  "10-4": [
    {
      "videoId": "aNbOnUW6UHU",
      "title": "나의 왕 나의 주 My King My Lord | 제이어스 J-US | Official Lyric Video [The Beginning]",
      "channel": "J-US Ministry",
      "duration": "4:30",
      "tag": "대표 찬양"
    },
    {
      "videoId": "WsYLeBH46Bs",
      "title": "나의 왕 나의 주",
      "channel": "애브리띵워십 (Everything Worship) - Topic",
      "duration": "5:31",
      "tag": "워십·라이브"
    },
    {
      "videoId": "bfGFhu2Qsis",
      "title": "나의 왕 나의 주 (제이어스) 피아노 반주 악보 | Bbkey",
      "channel": "건반자매",
      "duration": "4:18",
      "tag": "반주·MR"
    }
  ],
  "11-1": [
    {
      "videoId": "8tNDZKDZ5ek",
      "title": "나를 통하여",
      "channel": "No Sang Sin - Topic",
      "duration": "4:55",
      "tag": "대표 찬양"
    },
    {
      "videoId": "R7Itz-m2_oU",
      "title": "나를 통하여 - (보컬연습용) 주일3부찬양팀",
      "channel": "찬양팀 싱어-인도자를 위한 연습실",
      "duration": "4:31",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "urshI_RwALQ",
      "title": "[찬양반주] 나를 통하여🪽 MR 가사 화면",
      "channel": "신금교회 김정윤자매",
      "duration": "4:27",
      "tag": "반주·MR"
    }
  ],
  "11-2": [
    {
      "videoId": "eScoys5AmkA",
      "title": "나의 주 나의 하나님이여 (깨뜨릴...",
      "channel": "ANM - Topic",
      "duration": "3:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "JEoizbhBN6k",
      "title": "나의 주 나의 하나님이여 [청춘찬양단]",
      "channel": "청춘찬양단",
      "duration": "4:47",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "3JxjsNjH0jA",
      "title": "나의 주 나의 하나님이여 MR | My Lord, my God MR (Inst.) | piano cover by on맘다혜",
      "channel": "on맘다혜",
      "duration": "4:05",
      "tag": "반주·MR"
    }
  ],
  "11-3": [
    {
      "videoId": "aJuNGeOwoGk",
      "title": "난 예수가 좋다오 by. Brown Worship",
      "channel": "브라운워십BrownWorship Official",
      "duration": "3:44",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ZyMkrV67eb0",
      "title": "난 예수가 좋다오",
      "channel": "Release - Topic",
      "duration": "4:06",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "wb22aIvW1QU",
      "title": "난 예수가 좋다오 - 모든 악기 연주 (보컬 MR) Vocal Backing Track without Chorus by Julia & Eugene",
      "channel": "Julia & Eugene 의 CCM 반주 TV",
      "duration": "3:16",
      "tag": "반주·MR"
    }
  ],
  "11-4": [
    {
      "videoId": "Ie4t5vvIu_k",
      "title": "날 향한 계획 - 마커스워십 | Plans for me | 심종호 인도",
      "channel": "MARKERS WORSHIP",
      "duration": "5:09",
      "tag": "대표 찬양"
    },
    {
      "videoId": "zHFx4zGHRNs",
      "title": "날 향한 계획 - 심종호 인도 | 마커스워십 | Plans for me",
      "channel": "MARKERS WORSHIP",
      "duration": "6:22",
      "tag": "워십·라이브"
    },
    {
      "videoId": "_sf0odT-O5I",
      "title": "날 향한 계획 - 마커스워십 | 메인 건반 커버 | 리드시트 악보 | Plans for me",
      "channel": "담담피아노",
      "duration": "6:20",
      "tag": "반주·MR"
    }
  ],
  "12-1": [
    {
      "videoId": "iZjf-C7uRLk",
      "title": "마커스워십 - 날마다 숨쉬는 순간마다 (심종호 인도) Day by day",
      "channel": "MARKERS WORSHIP",
      "duration": "5:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "bHneiYENzSE",
      "title": "날마다 숨 쉬는 순간마다  - 박종호의 노래 - 나를 살린 찬양",
      "channel": "박종호 TV",
      "duration": "3:22",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "bJJCBR2ofZo",
      "title": "[MR] 날마다 숨쉬는 순간마다 MR l by 아이노스ㅣ고음질반주ㅣ멜로디 제거ㅣ가사포함",
      "channel": "아이노스 (Ainos)",
      "duration": "3:42",
      "tag": "반주·MR"
    }
  ],
  "12-2": [
    {
      "videoId": "w1GS3Acs4fg",
      "title": "날 사랑하는 이 The One Who Loves Me So | 제이어스 J-US | Official Lyric Video [Love Never Fails]",
      "channel": "J-US Ministry",
      "duration": "3:32",
      "tag": "대표 찬양"
    },
    {
      "videoId": "_JGd8V0smAI",
      "title": "날 사랑하는 이",
      "channel": "SRB Project - Topic",
      "duration": "5:09",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "0Yj4ebYSgYE",
      "title": "[샬롬 My Dear] 날 사랑하는 이_제이어스 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "3:31",
      "tag": "반주·MR"
    }
  ],
  "12-3": [
    {
      "videoId": "saxFyIzlht4",
      "title": "낮은자의 하나님",
      "channel": "Bridge Impact - Topic",
      "duration": "4:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "LasuHsd8s-g",
      "title": "낮은 자의 하나님",
      "channel": "Soriel - Topic",
      "duration": "4:20",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "rzF8LSK6oE8",
      "title": "[CCM피아노] 낮은자의 하나님 (나의 가장 낮은 마음) 피아노 반주 - YS MUSIC",
      "channel": "YS MUSIC",
      "duration": "3:34",
      "tag": "반주·MR"
    }
  ],
  "12-4": [
    {
      "videoId": "oYvRP2iSE34",
      "title": "내 갈급함",
      "channel": "Soriel - Topic",
      "duration": "5:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "k23ozJYThKk",
      "title": "내 갈급함",
      "channel": "CBS - Topic",
      "duration": "4:22",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "hOqEXSKCbq8",
      "title": "[반주 MR]내 갈급함 D키 62bpm | My Thirsty",
      "channel": "낮춘음피아노",
      "duration": "4:32",
      "tag": "반주·MR"
    }
  ],
  "13-1": [
    {
      "videoId": "rdpWGjCp-V4",
      "title": "내 손을 주께 높이 듭니다",
      "channel": "Bridge Impact - Topic",
      "duration": "6:13",
      "tag": "대표 찬양"
    },
    {
      "videoId": "5oyTsbCeNr4",
      "title": "내 손을 주께 높이 듭니다 (야훼이레 성가집 841번)",
      "channel": "Release - Topic",
      "duration": "3:04",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "gM1MKXepu2c",
      "title": "[찬양 MR] 내 손을 주께 높이 듭니다 G Key / 내 손을 주께 높이 듭니다 반주 (가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:43",
      "tag": "반주·MR"
    }
  ],
  "13-2": [
    {
      "videoId": "hY4ZDHt_SZQ",
      "title": "내 영이 주를 떠나 l 이권희 l 장한이 l 음원공개ㅣOfficial MVㅣ장한이",
      "channel": "LIFE GIVING TV (살리는 TV)",
      "duration": "4:20",
      "tag": "대표 찬양"
    },
    {
      "videoId": "UwO_iOz_-Kw",
      "title": "내 영이 주를 찬양합니다",
      "channel": "Release - Topic",
      "duration": "3:45",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "imk9ZSxeD5E",
      "title": "[MR] 내 영이 주께 찬양하며 Now my Spirit Sings_fullscore 전체파트연주",
      "channel": "콩나물공장 ScoresWorkshop",
      "duration": "4:36",
      "tag": "반주·MR"
    }
  ],
  "13-3": [
    {
      "videoId": "nnD6DkTqcO0",
      "title": "사순절 고난주간 찬양 | 내가 예수를 못 박았습니다  | To. Ministry (투 미니스트리)  | Official Video",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "5:26",
      "tag": "대표 찬양"
    },
    {
      "videoId": "AZwP3opZCRs",
      "title": "내가 예수를 못 박았습니다(어노인팅) | 이음(ieum)",
      "channel": "이음 찬양 ieum",
      "duration": "4:44",
      "tag": "워십·라이브"
    },
    {
      "videoId": "RCNvm7FaDzs",
      "title": "[CCM 2단악보] 내가 예수를 못박았습니다 - 어노인팅(Anointing) / 피아노 연주곡 / 은혜로운 찬양 / 회개 찬양 / 예배 반주 /",
      "channel": "WePiano",
      "duration": "5:45",
      "tag": "반주·MR"
    }
  ],
  "13-4": [
    {
      "videoId": "SUT_iDkPRpU",
      "title": "내가 주인 삼은",
      "channel": "Various Artists - Topic",
      "duration": "4:29",
      "tag": "대표 찬양"
    },
    {
      "videoId": "1Aefdv1j4jc",
      "title": "15 내가 주인 삼은(Official Lyrics) | WLC2005",
      "channel": "ANOINTING",
      "duration": "6:54",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "08wvCCsSf0M",
      "title": "[반주/가사] 내가 주인 삼은 (Laying Down My Idols) l #찬양 #반주 #MR #ccm",
      "channel": "골디 스튜디오 / GOLDY STUDIO",
      "duration": "3:43",
      "tag": "반주·MR"
    }
  ],
  "14-1": [
    {
      "videoId": "yTr51RNJrNY",
      "title": "모든 열방 주 볼때까지(내 눈 주의 영광을 보네) - 마커스워십 | 심종호 인도 | Till all the nations see Your glory",
      "channel": "MARKERS WORSHIP",
      "duration": "5:08",
      "tag": "대표 찬양"
    },
    {
      "videoId": "w4ELHTfDrdU",
      "title": "모든 열방 주 볼 때까지(내 눈 주의 영광을 보네) - 마커스워십 | 소진영 인도 | Till all the nations see Your glory",
      "channel": "MARKERS WORSHIP",
      "duration": "6:39",
      "tag": "워십·라이브"
    },
    {
      "videoId": "_Y6RBnUMm-A",
      "title": "[MR] 내 눈 주의 영광을 보네 MRㅣby아이노스ㅣ고음질반주ㅣ가사포함ㅣ(Till the Nations See the Lord)",
      "channel": "아이노스 (Ainos)",
      "duration": "4:47",
      "tag": "반주·MR"
    }
  ],
  "14-2": [
    {
      "videoId": "_UU4-RZb36Q",
      "title": "히즈윌 1집 '내려놓음' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "4:55",
      "tag": "대표 찬양"
    },
    {
      "videoId": "PMqwsAHARoU",
      "title": "「내려놓음 / 박상규」 *covered by 달밤찬양🌙",
      "channel": "달밤찬양",
      "duration": "3:28",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "lOxd5HWJGf0",
      "title": "피아노MR/내려놓음(Laying Down) C Key MR/내려놓음 반주 - 보컬 솔로를 위한 피아노 찬양 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:47",
      "tag": "반주·MR"
    }
  ],
  "14-3": [
    {
      "videoId": "5dE6OnHrDcM",
      "title": "내면 가장 치열한 전쟁터 [시와그림 5집]",
      "channel": "찬양 24",
      "duration": "4:34",
      "tag": "대표 찬양"
    },
    {
      "videoId": "3zTRbGoSZMo",
      "title": "[ CCM 커버 ] \"내면 가장 치열한 전쟁터\"_Cover by 김용식(2021.01.17)",
      "channel": "제임스김 선교사",
      "duration": "4:34",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "lKr42GohysQ",
      "title": "내면 가장 치열한 전쟁터 MR",
      "channel": "Jong Hyun Lee",
      "duration": "4:35",
      "tag": "반주·MR"
    }
  ],
  "14-4": [
    {
      "videoId": "l2Q1TGiXYsA",
      "title": "내 구주 예수님 (인도: 김성배)",
      "channel": "Release - Topic",
      "duration": "4:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "h4HwZ-Azs18",
      "title": "내 구주 예수님",
      "channel": "CCM for Choir - Topic",
      "duration": "4:25",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "XkSj25Z13vM",
      "title": "내 구주 예수님 #피아노반주 #ccm성가 #악보공유 #특송추천 #파트연습 #성가합창 #성가악보 #sab성가곡집2 #sab2",
      "channel": "Linda Company",
      "duration": "3:24",
      "tag": "반주·MR"
    }
  ],
  "15-1": [
    {
      "videoId": "LKM25Fb-icM",
      "title": "너는 내 아들이라 - 마커스워십 | You are my son | 소진영 인도",
      "channel": "MARKERS WORSHIP",
      "duration": "6:53",
      "tag": "대표 찬양"
    },
    {
      "videoId": "pvESacqY-kk",
      "title": "[가사첨부] 너는 내 아들이라 - 이은수 (가사 첨부, 찬양)",
      "channel": "ONLY BY GRACE",
      "duration": "4:35",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Cm8tpxuFXnk",
      "title": "[찬양 가사/반주/MR/피아노/CCM] 너는 내 아들이라 (힘들고 지쳐) You are My beloved son [A Major]",
      "channel": "마음나음 - Healing piano worship",
      "duration": "4:27",
      "tag": "반주·MR"
    }
  ],
  "15-2": [
    {
      "videoId": "jXxjja0WGwI",
      "title": "너는 시냇가에 심은 나무라 (cover) | 찬양커버",
      "channel": "최박부부",
      "duration": "3:43",
      "tag": "대표 찬양"
    },
    {
      "videoId": "e5VlyO9gMSo",
      "title": "너는 시냇가에 심은 나무라  - 박종호의 노래 - 나를 살린 찬양",
      "channel": "박종호 TV",
      "duration": "2:53",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "j5D_RAInl9M",
      "title": "[CCM ON] 너는 시냇가에 심은 나무라(반주)",
      "channel": "YesuDream CCMON",
      "duration": "3:21",
      "tag": "반주·MR"
    }
  ],
  "15-3": [
    {
      "videoId": "WoKvO-eVTwY",
      "title": "송정미 - 너는 크게 자유를 외쳐라 [Official Audio]",
      "channel": "송정미 songjungmee Official",
      "duration": "3:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "WQg4N9VAw8Q",
      "title": "너는 크게 자유를 외쳐라",
      "channel": "송정미 - Topic",
      "duration": "3:49",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "gXe3tq9zFpA",
      "title": "[복음성가 피아노]  너는 크게 자유를 외치라 / You Cry Out Loud the Freedom ( (피아노 찬양)",
      "channel": "톤피아노",
      "duration": "2:23",
      "tag": "반주·MR"
    }
  ],
  "15-4": [
    {
      "videoId": "h3o6F2CAqrU",
      "title": "너무 멀리 왔나요",
      "channel": "POS - Topic",
      "duration": "4:44",
      "tag": "대표 찬양"
    },
    {
      "videoId": "G1EFEaf37Lw",
      "title": "너무 멀리 왔나요",
      "channel": "Release - Topic",
      "duration": "4:42",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "MVL2E6EmJQI",
      "title": "[MR] 너무 멀리 왔나요 MR l by 아이노스 ㅣ고음질반주ㅣ멜로디 제거ㅣ가사포함",
      "channel": "아이노스 (Ainos)",
      "duration": "4:27",
      "tag": "반주·MR"
    }
  ],
  "16-1": [
    {
      "videoId": "J5xO7ZgYBZ0",
      "title": "높이 계신 주께 (사가랴의 노래)",
      "channel": "Joong-Hyun Kang - Topic",
      "duration": "4:14",
      "tag": "대표 찬양"
    },
    {
      "videoId": "aWzvFrdN6jk",
      "title": "영광 높이 계신 주께",
      "channel": "죠이벨 - Topic",
      "duration": "4:50",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "EvXvLZQAR4I",
      "title": "[제이어스 MR] 106 높이 계신 주께(Inst) [예수님찬양 새찬양]",
      "channel": "한결쌤TV",
      "duration": "3:53",
      "tag": "반주·MR"
    }
  ],
  "16-2": [
    {
      "videoId": "tHIUbpSCtiI",
      "title": "\" 눈물로 대신한 마음 \"  수요예배 찬양 - 시온찬양대   2025년 1월 22일 - 유달제일교회",
      "channel": "유달제일교회",
      "duration": "2:36",
      "tag": "대표 찬양"
    },
    {
      "videoId": "E86IryOzKNA",
      "title": "[악보&찬양]  '눈물로 대신 한 마음'  (조영준 曲, 시와 그림)",
      "channel": "흰구름머무는곳",
      "duration": "4:35",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "pDaenky94Qo",
      "title": "[CCM ON] 눈물로 대신한 마음(반주)",
      "channel": "YesuDream CCMON",
      "duration": "3:26",
      "tag": "반주·MR"
    }
  ],
  "16-3": [
    {
      "videoId": "PJA_DZabzFs",
      "title": "[OFFICIAL] 다시 한번 Lyric M/V | 천관웅 | 디지털 싱글 | 찬양 | 워십 | 예배곡 | 예배 | CCM | Worship",
      "channel": "[OFFICIAL] 천관웅 CHEON KWAN WOONG",
      "duration": "4:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Z1gjUGW3Ujc",
      "title": "다시 한번",
      "channel": "디사이플스 - Topic",
      "duration": "5:38",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "amIktL3McEM",
      "title": "피아노MR/다시 한 번 Ab Key  반주 - 보컬 솔로를 위한 피아노 찬양 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:53",
      "tag": "반주·MR"
    }
  ],
  "16-4": [
    {
      "videoId": "Qv5ZDZhyntI",
      "title": "히즈윌 2집 '다 지나가리라' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "5:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "eAkupM2oGiw",
      "title": "[CCM]다 지나가리라 - 히즈윌 2집 (가사) HISWILL",
      "channel": "PRAISE G",
      "duration": "5:02",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "qa46FiVB5YA",
      "title": "[히즈윌 MR] 121 다 지나가리라(Inst) [예수님찬양 새찬양]",
      "channel": "한결쌤TV",
      "duration": "5:00",
      "tag": "반주·MR"
    }
  ],
  "17-1": [
    {
      "videoId": "oELSpRXwPCA",
      "title": "다 와서 주 영광을 보며 (Come and see)",
      "channel": "The Potter - Topic",
      "duration": "4:12",
      "tag": "대표 찬양"
    },
    {
      "videoId": "eVSSdUcApn8",
      "title": "다 와서 주 영광을 보며",
      "channel": "찬양의 열매 - Topic",
      "duration": "4:11",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "k_lSD9Gij3c",
      "title": "다 와서 주 영광을 보며｜미가엘복음성가반주 구.1502장",
      "channel": "찬양소리 Gospel",
      "duration": "2:35",
      "tag": "반주·MR"
    }
  ],
  "17-2": [
    {
      "videoId": "hIpx0GidTKw",
      "title": "다와서 찬양해",
      "channel": "원데이워십 - Topic",
      "duration": "4:59",
      "tag": "대표 찬양"
    },
    {
      "videoId": "buQeXNEejWg",
      "title": "생명 주께 있네+다와서 찬양해+주 우리 아버지+왕의 왕 주의 주+그리 아니하실지라도 - 피아워십",
      "channel": "F.I.A",
      "duration": "6:51",
      "tag": "워십·라이브"
    },
    {
      "videoId": "F5DhW-0vrDI",
      "title": "[빠른 찬양 반주] 🎉다 와서 찬양해🎉(Come on and Celebrate) MR - Live 예배를 위한 반주(가사자막/lyrics)",
      "channel": "Worship Flow 워십플로우",
      "duration": "3:00",
      "tag": "반주·MR"
    }
  ],
  "17-3": [
    {
      "videoId": "vQeAmrM17BM",
      "title": "다윗의 노래 - 마커스워십 (Official) | David's song",
      "channel": "MARKERS WORSHIP",
      "duration": "5:44",
      "tag": "대표 찬양"
    },
    {
      "videoId": "FZo8LpFG-rA",
      "title": "[찬양] 유하진 - 다윗의 노래｜원곡 : 마커스워십｜갓쏭｜찬양｜ccm｜쏭스튜디오",
      "channel": "갓쏭 God's Song",
      "duration": "4:58",
      "tag": "워십·라이브"
    },
    {
      "videoId": "0hnGUrTAbME",
      "title": "다윗의 노래 MR 가사포함 - 마커스 Piano by Pianissimo 피아니시모",
      "channel": "Pianissimo 피아니시모",
      "duration": "5:23",
      "tag": "반주·MR"
    }
  ],
  "17-4": [
    {
      "videoId": "2VKPpZuEt28",
      "title": "담대하라 - 손경민, 김정희",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "HWWRHMYU3pk",
      "title": "강하고 담대하라ㅣ데이슨ㅣ음원발매ㅣOfficial MV",
      "channel": "LIFE GIVING TV (살리는 TV)",
      "duration": "4:59",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "nSWl14wYb0w",
      "title": "담대하라  4부합창MR (반주음악)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:06",
      "tag": "반주·MR"
    }
  ],
  "18-1": [
    {
      "videoId": "NSGMAKXwHm8",
      "title": "당신 참 바보같군요 (히즈윌) - 2019 민들레 합창제",
      "channel": "민들레학교 Dandelion Community School",
      "duration": "3:30",
      "tag": "대표 찬양"
    },
    {
      "videoId": "c67dUoWLS-g",
      "title": "08 당신참바보같군요_가족찬양_2015 대구교회 찬양의밤(힐링콘서트)",
      "channel": "Praise the LORD",
      "duration": "2:53",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "LHq7gIS70qA",
      "title": "20181104삼일교회 영상찬양제 당신참바보같군요",
      "channel": "노원삼일교회대학청년부",
      "duration": "3:07",
      "tag": "은혜 찬양"
    }
  ],
  "18-2": [
    {
      "videoId": "gG5x0Bxz-Xw",
      "title": "하늘의축복 당신을기뻐하는",
      "channel": "나의찬양 내노래",
      "duration": "3:13",
      "tag": "대표 찬양"
    },
    {
      "videoId": "nKwki_bOrIw",
      "title": "대구 갈보리교회 임마누엘 찬양대~ 하늘의 축복 (당신을 기뻐하는) [2018.07.08]",
      "channel": "하렘주선바울에스더",
      "duration": "2:04",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "jpZFyj2DAYQ",
      "title": "하늘의 축복 (당신을 기뻐하는 하나님) (미가엘복음성가반주 구.2165장)",
      "channel": "찬양소리 Gospel",
      "duration": "1:26",
      "tag": "반주·MR"
    }
  ],
  "18-3": [
    {
      "videoId": "69DN4CUlawc",
      "title": "당신을 지으신 (당신을 지으신)",
      "channel": "JOSHUA - Topic",
      "duration": "4:29",
      "tag": "대표 찬양"
    },
    {
      "videoId": "4ZJWYITueI4",
      "title": "당신을 지으신",
      "channel": "Classic Choir  - Topic",
      "duration": "4:14",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "RT5kEv-vt5k",
      "title": "당신을 지으신 (미가엘복음성가반주 구.2199장)",
      "channel": "찬양소리 Gospel",
      "duration": "2:55",
      "tag": "반주·MR"
    }
  ],
  "18-4": [
    {
      "videoId": "nsKTEqZjVeM",
      "title": "당신을 향한 노래",
      "channel": "Release - Topic",
      "duration": "4:44",
      "tag": "대표 찬양"
    },
    {
      "videoId": "dRU8LmYmWto",
      "title": "아주 먼 옛날(당신을 향한 노래, Very Long Ago) | cover by 윤정 | CCM Worship",
      "channel": "윤정 Yunjeong choi",
      "duration": "4:16",
      "tag": "워십·라이브"
    },
    {
      "videoId": "2Czn0piNybs",
      "title": "당신을 향한 노래 (아주 먼 옛날) CCM 코드 반주법 - 작은등불",
      "channel": "작은등불",
      "duration": "3:58",
      "tag": "반주·MR"
    }
  ],
  "19-1": [
    {
      "videoId": "MEe7PZFszXg",
      "title": "대단한 믿음 없어도 - 마커스워십 (Official) | His love leads me",
      "channel": "MARKERS WORSHIP",
      "duration": "5:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "fb4CVy0DzwE",
      "title": "대단한 믿음 없어도 (His love leads me)- 마커스워십 (Markers Worship)/ 찬양커버 by Geeae Huh",
      "channel": "Geeae Huh",
      "duration": "5:12",
      "tag": "워십·라이브"
    },
    {
      "videoId": "pjhnQqitIb8",
      "title": "[샬롬 My Dear] 대단한 믿음 없어도_마커스 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "5:12",
      "tag": "반주·MR"
    }
  ],
  "19-2": [
    {
      "videoId": "nZ69zbCCcNw",
      "title": "동행 - 손경민, 김정희 (원곡- 하니2집)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:29",
      "tag": "대표 찬양"
    },
    {
      "videoId": "yNlbd-WybgA",
      "title": "동행 ",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "3:08",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "FMboJHpilGY",
      "title": "동행  4부합창 -손경민 성가곡집 MR (반주음악)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "3:12",
      "tag": "반주·MR"
    }
  ],
  "19-3": [
    {
      "videoId": "SHrrOgrZnME",
      "title": "두손들고 찬양합니다",
      "channel": "HIT CCM - Topic",
      "duration": "4:04",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Q85TrXQaWYc",
      "title": "[가사첨부] 두손 들고 찬양합니다 - 예수전도단 (찬양, KOREAN GOSPEL, CCM)",
      "channel": "ONLY BY GRACE",
      "duration": "5:27",
      "tag": "워십·라이브"
    },
    {
      "videoId": "AqnUSTpEI3c",
      "title": "[MR] 두 손 들고 찬양합니다 MR ㅣby 아이노스ㅣ고음질반주ㅣ가사포함ㅣI Lift My Hands Piano Instrumental",
      "channel": "아이노스 (Ainos)",
      "duration": "3:52",
      "tag": "반주·MR"
    }
  ],
  "19-4": [
    {
      "videoId": "EoPsdHaF8wM",
      "title": "들어보겠니",
      "channel": "Soriel - Topic",
      "duration": "3:24",
      "tag": "대표 찬양"
    },
    {
      "videoId": "e7A-zZEBinc",
      "title": "들어보겠니",
      "channel": "Soriel - Topic",
      "duration": "3:23",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "hZZTjNV_7Mk",
      "title": "들어보겠니 MR(자막포함)",
      "channel": "태권! 종이친구윤호",
      "duration": "3:21",
      "tag": "반주·MR"
    }
  ],
  "20-1": [
    {
      "videoId": "BGBW9S5JAes",
      "title": "들어오라 지성소로 - 갈보리교회 3부 찬양 | 최민우 목사 인도 | Come into the Holy of Holies",
      "channel": "순전한워십",
      "duration": "5:57",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ypdzo_RZsvU",
      "title": "[윈드워십] 들어오라 지성소로 오라 | 위례 예배인IN교회 (인도 이성재 목사)",
      "channel": "예배인IN교회",
      "duration": "6:16",
      "tag": "워십·라이브"
    },
    {
      "videoId": "H5zYvYodaqM",
      "title": "들어오라 지성소로 (들어오라 지성소로 오라) || 피아노로 듣는 찬양 / 기도음악 / 묵상반주 / Worship Piano",
      "channel": "매일의 호흡 Daily Breath",
      "duration": "4:13",
      "tag": "반주·MR"
    }
  ],
  "20-2": [
    {
      "videoId": "dIKg3Oc9dbs",
      "title": "내기도 들어주소서",
      "channel": "강수정 - Topic",
      "duration": "5:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "8bfBDZwrDZU",
      "title": "들어 주소서",
      "channel": "Release - Topic",
      "duration": "3:30",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "hb8b6yvzsDU",
      "title": "들어주소서 나의 주여 내 영의 소원을 살피소서 MR",
      "channel": "QUE Box",
      "duration": "3:38",
      "tag": "반주·MR"
    }
  ],
  "20-3": [
    {
      "videoId": "SbtLICdeImE",
      "title": "또 하나의 열매를 바라시며",
      "channel": "노아 (노래하는 아이들) - Topic",
      "duration": "4:08",
      "tag": "대표 찬양"
    },
    {
      "videoId": "0Z21txn4QvM",
      "title": "또 하나의 열매를 바라시며 For Another Fruit",
      "channel": "Praise Union Singers - Topic",
      "duration": "3:58",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "oSayjScjY54",
      "title": "[셀루랄라] 또 하나의 열매를 바라시며 MR / D key",
      "channel": "셀루랄라",
      "duration": "4:18",
      "tag": "반주·MR"
    }
  ],
  "20-4": [
    {
      "videoId": "wKeWC_bsJ0E",
      "title": "때를 얻든지 못 얻든지 (트리니티2009그사랑얼마나)",
      "channel": "주리 - Topic",
      "duration": "4:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "DxhsXPSN1BU",
      "title": "때를 얻든지 못 얻든지",
      "channel": "주리 - Topic",
      "duration": "4:05",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "eduk_TTYJHQ",
      "title": "[찬양반주] 때를 얻든지 못 얻든지-주리 MR 가사 화면",
      "channel": "신금교회 김정윤자매",
      "duration": "4:03",
      "tag": "반주·MR"
    }
  ],
  "21-1": [
    {
      "videoId": "kdFH0iSBU9I",
      "title": "Love Never Fails 여호와께 돌아가자 | 제이어스 J-US | Official Lyric Video [Love Never Fails]",
      "channel": "J-US Ministry",
      "duration": "4:52",
      "tag": "대표 찬양"
    },
    {
      "videoId": "BEXdpmnyPJM",
      "title": "The Choir Room & Fred Hammond - \"Love Never Fails\" (Official Live Performance)",
      "channel": "The Choir Room",
      "duration": "6:33",
      "tag": "워십·라이브"
    },
    {
      "videoId": "d55rzC_919I",
      "title": "Love Never Fails (여호와께 돌아가자, 제이어스) - 헤븐피아노 CCM 워십악보1 수록곡/ CCM 피아노 반주는 헤븐피아노",
      "channel": "헤븐피아노_HeavenPiano",
      "duration": "4:49",
      "tag": "반주·MR"
    }
  ],
  "21-2": [
    {
      "videoId": "KqYJovai7tQ",
      "title": "마지막 날에",
      "channel": "Chon Lee - Topic",
      "duration": "4:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "JGbex6FOVfk",
      "title": "[가사첨부] 마지막 날에 - 예수전도단 (가사첨부, 찬양, CCM)",
      "channel": "ONLY BY GRACE",
      "duration": "5:42",
      "tag": "워십·라이브"
    },
    {
      "videoId": "9V-osaWwKtk",
      "title": "마지막 날에 _ Gkey 피아노 반주 악보",
      "channel": "건반자매",
      "duration": "4:39",
      "tag": "반주·MR"
    }
  ],
  "21-3": [
    {
      "videoId": "rXeU36v9cE0",
      "title": "마라나타 (소향, 부흥한국)",
      "channel": "부흥한국 Revival Korea - Topic",
      "duration": "6:04",
      "tag": "대표 찬양"
    },
    {
      "videoId": "-vC9CNuPvuQ",
      "title": "[ArtTrack] 부흥한국싱어즈 - 마라나타(소향, 부흥한국)",
      "channel": "RIAK OFFICIAL",
      "duration": "6:01",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "XPD0E30fKqY",
      "title": "[MR] 마라나타MR l by 아이노스 ㅣ고음질반주ㅣ가사포함ㅣ( Maranatha )",
      "channel": "아이노스 (Ainos)",
      "duration": "4:15",
      "tag": "반주·MR"
    }
  ],
  "21-4": [
    {
      "videoId": "sTI1yJCtxhI",
      "title": "[찬양팀 애창 CCM / 가사 수록] 다시 복음 앞에(부제. 많은 이들 말하고) - song by.디사이플스 l 은혜찬양 ㅣ 애창찬양 ㅣ 결단찬양 ㅣ 믿음찬양 ㅣ 추천찬양",
      "channel": "GoodBible1004",
      "duration": "6:43",
      "tag": "대표 찬양"
    },
    {
      "videoId": "uQtwUeuQ-3s",
      "title": "다시 복음 앞에 (많은 이들 말하고) 찬양커버🌿Korean praise cover/ccm cover",
      "channel": "집사의찬양",
      "duration": "4:19",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "iCpCKKgQVWI",
      "title": "[ 악보 ] 많은 이들 말하고 (다시 복음 앞에) - 피아노 반주",
      "channel": "HY Studio l Healing Yonder",
      "duration": "4:36",
      "tag": "반주·MR"
    }
  ],
  "22-1": [
    {
      "videoId": "Jho6HnQZst4",
      "title": "V.O.S[Voice Of Soul] 매일매일 Official Music Video.",
      "channel": "VOSofficial",
      "duration": "6:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "QhXhC8aty0M",
      "title": "[나비워십] 매일 매일 (어노인팅 원곡)",
      "channel": "NaviWorship 나비워십",
      "duration": "6:14",
      "tag": "워십·라이브"
    },
    {
      "videoId": "6G_e1RhtWkg",
      "title": "풀세션일 때 건반은 뭘 쳐야 할까? | 빠른 찬양 반주가 어렵다면 필수 시청 | 매일 매일 - 어노인팅",
      "channel": "건반토끼 BunnyKeys",
      "duration": "6:51",
      "tag": "반주·MR"
    }
  ],
  "22-2": [
    {
      "videoId": "NsW8TucYmIs",
      "title": "멈출 수 없네",
      "channel": "Release - Topic",
      "duration": "4:45",
      "tag": "대표 찬양"
    },
    {
      "videoId": "c9BUQdeKsU0",
      "title": "멈출 수 없네 | Can't Stop Praising",
      "channel": "WELOVE CREATIVE TEAM",
      "duration": "5:09",
      "tag": "워십·라이브"
    },
    {
      "videoId": "JXlG9LI-EIw",
      "title": "멈출 수 없네 | WELOVE(위러브) | 피아노, 리드시트",
      "channel": "안녕우주 Hello Universe",
      "duration": "5:11",
      "tag": "반주·MR"
    }
  ],
  "22-3": [
    {
      "videoId": "Yk0hYsmz_d0",
      "title": "멈출 수 없는 사랑",
      "channel": "찬양인도자학교 - Topic",
      "duration": "5:00",
      "tag": "대표 찬양"
    },
    {
      "videoId": "AMyfi92PPfA",
      "title": "멈출 수 없는 사랑",
      "channel": "찬양인도자학교 - Topic",
      "duration": "4:59",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "bHbuT0f_zKc",
      "title": "🚙 멈출 수 없는 사랑/복음 성가*찬송가 ✨ MR* 노래방, 악보.가사 👍Karaoke songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "5:11",
      "tag": "반주·MR"
    }
  ],
  "22-4": [
    {
      "videoId": "rBpe_nt8MN4",
      "title": "01 메마른 우리 마음 (Official Lyrics) | 어노인팅 2집",
      "channel": "ANOINTING",
      "duration": "6:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "tPTIuZHFPi0",
      "title": "메마른 우리 마음",
      "channel": "ANM - Topic",
      "duration": "2:44",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "UeTeRxTKhlM",
      "title": "🚙메마른 우리 마음/ 복음 성가*찬송가 ✨ MR* 노래방, 악보.가사 👍Karaoke songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "5:32",
      "tag": "반주·MR"
    }
  ],
  "23-1": [
    {
      "videoId": "-ehq4NVmPmE",
      "title": "모든 민족과 방언들 가운데",
      "channel": "사랑의교회 - Topic",
      "duration": "3:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "J6rS7P8sW6M",
      "title": "모든 민족과 방언들 가운데",
      "channel": "CCM for Choir - Topic",
      "duration": "3:51",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "x57jj977gBE",
      "title": "모든 민족과 방언들 가운데 / 피아노 반주, 피아노 연주, 피아노 묵상 찬양 (가사 포함)  [편곡, 연주 by 콜링워터 ]",
      "channel": "콜링워터 Piano Lab",
      "duration": "4:35",
      "tag": "반주·MR"
    }
  ],
  "23-2": [
    {
      "videoId": "5BiPii_uKdQ",
      "title": "14 모든 민족에게 (Official Lyrics) | 어노인팅 7집",
      "channel": "ANOINTING",
      "duration": "5:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "E-XaXkCpfJY",
      "title": "14_모든민족에게 (Official) | 어노인팅 7집",
      "channel": "ANOINTING",
      "duration": "5:42",
      "tag": "워십·라이브"
    },
    {
      "videoId": "D1O83wOzwgk",
      "title": "모든 민족에게 (Key of F)/ 피아노 반주, 피아노 연주, 피아노 묵상 찬양 (가사 포함)  [편곡, 연주 by 콜링워터 ]",
      "channel": "콜링워터 Piano Lab",
      "duration": "4:18",
      "tag": "반주·MR"
    }
  ],
  "23-3": [
    {
      "videoId": "ccCY-3YCsUk",
      "title": "모든 상황 속에서 / 내 영혼이 은총입어 Within Every Circumstace / Since Christ my soul from sin set free | 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "6:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Ipa_vptcy7o",
      "title": "마커스워십 - 모든 상황 속에서 (심종호 인도)",
      "channel": "MARKERS WORSHIP",
      "duration": "3:50",
      "tag": "워십·라이브"
    },
    {
      "videoId": "lKwe4j31TZs",
      "title": "모든 상황 속에서 (Gospel R&B Cover) | 보컬, 베이스, 드럼, 기타, 키보드 MR 트랙 포함",
      "channel": "DJesus 디제이 지저스",
      "duration": "5:25",
      "tag": "반주·MR"
    }
  ],
  "23-4": [
    {
      "videoId": "inBoCT3cgDk",
      "title": "09 모든 것 아시는 주님  (Official Lyrics) | 어노인팅 10집",
      "channel": "ANOINTING",
      "duration": "7:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "OlyD00DlOqg",
      "title": "09_모든 것 아시는 주님 (Official) | 어노인팅 10집",
      "channel": "ANOINTING",
      "duration": "7:51",
      "tag": "워십·라이브"
    },
    {
      "videoId": "2TI5UZNgLkc",
      "title": "피아노MR / 모든 것 아시는 주님(어노인팅) MR - Live 예배를 위한 반주(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:58",
      "tag": "반주·MR"
    }
  ],
  "24-1": [
    {
      "videoId": "obYEr_nLXsw",
      "title": "[악보&찬양] '모든 이름위에 뛰어난 이름'   고형원 곡, 호산나 싱어즈 찬양",
      "channel": "흰구름머무는곳",
      "duration": "4:12",
      "tag": "대표 찬양"
    },
    {
      "videoId": "aokTMGOzC9I",
      "title": "모든 이름 위에 뛰어난 이름 + 주의 찬송 세계 끝까지 - 최인혁, 부흥한국 The Name above All Namesㅣ2017 부흥 20주년 콘서트",
      "channel": "고형원의노래공방 SongStudio KOH",
      "duration": "4:21",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "4NTqk3G1Mrw",
      "title": "[율다우 반주] 모든 이름 위에 뛰어난 이름 피아노 반주 엠알 MR",
      "channel": "율다우CCM",
      "duration": "2:51",
      "tag": "반주·MR"
    }
  ],
  "24-2": [
    {
      "videoId": "ecEmtpa8HHQ",
      "title": "모든 영광 존귀 능력 & 왕이신 나의 하나님 - 하나님의 사람들 1집 Ariseㅣ막그릇 선교사(목사)",
      "channel": "하나님의 사람들ㅣ생명의 행진 / LIFE MARCH",
      "duration": "5:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "5oxGkym1ao4",
      "title": "37 모든 영광 존귀 능력을 주께 / 하이라이트 34집",
      "channel": "미완성뮤직(미완성출판사)",
      "duration": "2:33",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Kc01BKbABPc",
      "title": "37 모든 영광 존귀 능력을 주께 / 소프라노",
      "channel": "미완성뮤직(미완성출판사)",
      "duration": "2:35",
      "tag": "은혜 찬양"
    }
  ],
  "24-3": [
    {
      "videoId": "iVZK_aWqEQY",
      "title": "목마른사슴이",
      "channel": "디사이플스 - Topic",
      "duration": "5:09",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ele4YXY84lY",
      "title": "05 목마른 사슴이 (Official Video) ㅣ 어노인팅예배캠프2022 #Chapter1",
      "channel": "ANOINTING",
      "duration": "7:52",
      "tag": "워십·라이브"
    },
    {
      "videoId": "dV-ACjlaAN8",
      "title": "[찬양MR] 목마른 사슴이",
      "channel": "윤슬의 찬양MR",
      "duration": "2:20",
      "tag": "반주·MR"
    }
  ],
  "24-4": [
    {
      "videoId": "uNQJ7LcbBt8",
      "title": "01 목마른 자들(Official Lyrics) | WLC2010",
      "channel": "ANOINTING",
      "duration": "5:50",
      "tag": "대표 찬양"
    },
    {
      "videoId": "RgCL9lzSWoM",
      "title": "[WLC2010_DVD] 01 목마른 자들 (Official)",
      "channel": "ANOINTING",
      "duration": "5:58",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "-pMjAipskI8",
      "title": "목마른 자들 Inst. (ALL WHO ARE THIRSTY) Arr. WarmWorship",
      "channel": "WarmWorship",
      "duration": "5:15",
      "tag": "반주·MR"
    }
  ],
  "25-1": [
    {
      "videoId": "KoV3_3WTlx4",
      "title": "문들아 머리 들어라 (피아버전) / LIFT UP YOUR HEADS, O GATES (FIA.ver) - 피아워십",
      "channel": "F.I.A",
      "duration": "4:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "p3BBGQMSjNc",
      "title": "문들아 머리 들어라 | 제이어스 J-US | Live Worship",
      "channel": "J-US Ministry",
      "duration": "4:50",
      "tag": "워십·라이브"
    },
    {
      "videoId": "JOYPociRE0M",
      "title": "문들아 머리 들어라 | 몰입 잘하는 반주자가 편곡할 때 | 가사에 힘 싣는 반주",
      "channel": "피아노치는 빈",
      "duration": "4:33",
      "tag": "반주·MR"
    }
  ],
  "25-2": [
    {
      "videoId": "Cq2lmoaFa3w",
      "title": "물 가운데 지날 때에도",
      "channel": "정유성 - Topic",
      "duration": "5:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "w0alj5Q_BxU",
      "title": "물 가운데 지날 때에도",
      "channel": "Kim Jungseok - Topic",
      "duration": "6:04",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "RLMFS9j2708",
      "title": "교회음악(CCM) - 물 가운데 지날 때에도 (C Key) - 피아노 반주 MR",
      "channel": "행복티처_투데이",
      "duration": "3:33",
      "tag": "반주·MR"
    }
  ],
  "25-3": [
    {
      "videoId": "XgSRG5fwkPY",
      "title": "물이 바다 덮음 같이 As the Water Cover the sea 하덕규 소향 송정미 이무하 이근수 소리엘 정종원 한웅재 최인혁 최성규 예수전도단",
      "channel": "고형원의노래공방 SongStudio KOH",
      "duration": "5:08",
      "tag": "대표 찬양"
    },
    {
      "videoId": "FBgfKhMBFnE",
      "title": "[ArtTrack] 부흥한국싱어즈 - 물이 바다 덮음같이(부흥한국 외 9명)",
      "channel": "RIAK OFFICIAL",
      "duration": "4:56",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "z04wCTYkQ4Y",
      "title": "[PIANO MR] 물이 바다 덮음 같이 F Key / PPT 배경, 가사 포함 /광고없음",
      "channel": "PIANO CONG_피아노 콩",
      "duration": "6:20",
      "tag": "반주·MR"
    }
  ],
  "25-4": [
    {
      "videoId": "UMwKIHyVaic",
      "title": "[ROAH WORSHIP/Cover] 그리스도의 계절 | 민족의 가슴마다 | 원곡: 함부영 | 가사 | lyrics | CCM",
      "channel": "ROAH WORSHIP 로아",
      "duration": "4:32",
      "tag": "대표 찬양"
    },
    {
      "videoId": "_dp8oF70e8M",
      "title": "그리스도의 계절 (민족의 가슴마다) - 만나교회",
      "channel": "만나워십",
      "duration": "5:22",
      "tag": "워십·라이브"
    },
    {
      "videoId": "RbrFec0h9CA",
      "title": "민족의 가슴마다 - 그리스도의 계절 (반주,노래,가사)",
      "channel": "Jireh Music (이레뮤직)",
      "duration": "3:56",
      "tag": "반주·MR"
    }
  ],
  "26-1": [
    {
      "videoId": "DxKXvo0hhkc",
      "title": "믿는다면 (나팔소리찬양팀) 2013.06.09",
      "channel": "찬 양",
      "duration": "5:52",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Z7ESVFDF5mk",
      "title": "2025년 2월 23일 임마누엘 찬양대 [우리가 믿는다면]",
      "channel": "더가족 서대문교회.",
      "duration": "4:02",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "lMl-xno6zQ8",
      "title": "믿는다면 (누구도 나에게 일어설) (미가엘복음성가반주 구.2329장)",
      "channel": "찬양소리 Gospel",
      "duration": "2:52",
      "tag": "반주·MR"
    }
  ],
  "26-2": [
    {
      "videoId": "cSu0JoIWP7g",
      "title": "믿음과 삶 - 마커스워십 (Official) | Faith and Life",
      "channel": "MARKERS WORSHIP",
      "duration": "5:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "PuPIWxGv0d0",
      "title": "[방구석찬양] 믿음과 삶 | CCM | 찬양커버 | 마커스워십",
      "channel": "Lovely_D [러블리디]",
      "duration": "5:13",
      "tag": "워십·라이브"
    },
    {
      "videoId": "mjlK9DiltdI",
      "title": "[샬롬 My Dear] 믿음과 삶_마커스 Ver.MR (가사포함) #찬양mr",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "5:32",
      "tag": "반주·MR"
    }
  ],
  "26-3": [
    {
      "videoId": "6X7WtBrW8YE",
      "title": "믿음의가정",
      "channel": "Kim Myoung Shik - Topic",
      "duration": "3:29",
      "tag": "대표 찬양"
    },
    {
      "videoId": "-wxC4pA6sgE",
      "title": "믿음의 가정",
      "channel": "Release - Topic",
      "duration": "3:11",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "2T-7ErkWJkM",
      "title": "[찬양MR] 믿음의 가정 - 김명식",
      "channel": "윤슬의 찬양MR",
      "duration": "2:53",
      "tag": "반주·MR"
    }
  ],
  "26-4": [
    {
      "videoId": "Y0Uiss0-ukc",
      "title": "히즈윌 5집 '믿음이 없이는' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "4:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "jHi6hhE3RcQ",
      "title": "믿음이 없이는 (피아버전) / WITHOUT FAITH (FIA.ver) - 피아워십",
      "channel": "F.I.A",
      "duration": "4:04",
      "tag": "워십·라이브"
    },
    {
      "videoId": "gOY2Hmw5x_I",
      "title": "피아노MR/ 믿음이 없이는 G Key MR/ Without Faith Track ㅡ 보컬 솔로를 위한 찬양 반주 (가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:20",
      "tag": "반주·MR"
    }
  ],
  "27-1": [
    {
      "videoId": "28YJ0ss7-54",
      "title": "국제윙윙스쿨_믿음의 세대",
      "channel": "CCMHUB Official",
      "duration": "3:19",
      "tag": "대표 찬양"
    },
    {
      "videoId": "5PPgVBtAwcM",
      "title": "[악보&찬양]  '믿음의 세대'  (이진숙 曲, 국제윙윙스쿨)",
      "channel": "흰구름머무는곳",
      "duration": "3:20",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Dv7VhhS4szA",
      "title": "믿음의 세대(MR)",
      "channel": "Younny Piano 여니피아노",
      "duration": "2:06",
      "tag": "반주·MR"
    }
  ],
  "27-2": [
    {
      "videoId": "L2QueVJKGRY",
      "title": "밀알 - 천관웅 (공식 가사 비디오) [OFFICIAL LYRIC VIDEO]",
      "channel": "[OFFICIAL] 천관웅 CHEON KWAN WOONG",
      "duration": "6:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "8oKEDZhzdJ8",
      "title": "밀알 The Wheat",
      "channel": "천관웅 Cheon Kwan Woong - Topic",
      "duration": "6:01",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "cGjXvVRuIQg",
      "title": "[Inst][반주MR/가사] 밀알 | The wheat | special worship | 수요찬양 [Always on worship ver.]",
      "channel": "수요찬양예배 여의도순복음교회",
      "duration": "6:17",
      "tag": "반주·MR"
    }
  ],
  "27-3": [
    {
      "videoId": "nP69dSEgrqw",
      "title": "바다같은 주의 사랑 / HERE IS LOVE - 피아워십",
      "channel": "F.I.A",
      "duration": "6:14",
      "tag": "대표 찬양"
    },
    {
      "videoId": "AqPogMUliws",
      "title": "[🎵찬양악보] 바다같은 주의 사랑  \"노래 : 온누리워십 \" (악보받기 설명란 링크)",
      "channel": "별바다⭐StarSea",
      "duration": "3:52",
      "tag": "워십·라이브"
    },
    {
      "videoId": "j_MD-cFJW-0",
      "title": "바다같은 주의사랑(G코드,반주,가사포함)",
      "channel": "Alicemusicbox",
      "duration": "3:13",
      "tag": "반주·MR"
    }
  ],
  "27-4": [
    {
      "videoId": "HbCKCA6oIxE",
      "title": "[ArtTrack] 가스펠콰이어 - 사람을 보며 세상을 볼땐",
      "channel": "RIAK OFFICIAL",
      "duration": "2:30",
      "tag": "대표 찬양"
    },
    {
      "videoId": "2_ETOoKVE2g",
      "title": "만족함이 없었네 (사람을 보며 세상을 볼 땐) - 마커스워십 | 소진영 인도",
      "channel": "MARKERS WORSHIP",
      "duration": "5:25",
      "tag": "워십·라이브"
    },
    {
      "videoId": "EsAIuQU_eI4",
      "title": "[피아노로 듣는 CCM 찬양] 만족함이 없었네(사람을 보며 세상을 볼땐) 마커스워십 Ver Covered by #효니건반 #markersworship #만족함이없었네 #찬양MR",
      "channel": "효니건반",
      "duration": "2:41",
      "tag": "반주·MR"
    }
  ],
  "28-1": [
    {
      "videoId": "_5B-L5rU5FI",
      "title": "CCM - \"바다\" (Sea) Song 주리_Juri (자막) (Produced by 이권희)",
      "channel": "Hi music 이권희",
      "duration": "4:57",
      "tag": "대표 찬양"
    },
    {
      "videoId": "OAXNTDYsd6Y",
      "title": "CCM 바다 Song 주리 (Seas -Juri English subtitled) Produced by 이권희",
      "channel": "Hi music 이권희",
      "duration": "4:55",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "8rMrTsDanNs",
      "title": "바다 (주리) MR -HMC-",
      "channel": "Hojins Music",
      "duration": "4:50",
      "tag": "반주·MR"
    }
  ],
  "28-2": [
    {
      "videoId": "08Ub2Wue5rk",
      "title": "바람을 따라서 by 시와그림",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:56",
      "tag": "대표 찬양"
    },
    {
      "videoId": "YzMp7u7spuE",
      "title": "바람을 따라서_시와그림",
      "channel": "장항진 목사의 소금창고",
      "duration": "3:56",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "qbu_orsiypc",
      "title": "바람을 따라서 / 시와 그림 / CCM Piano",
      "channel": "칸타테cantate",
      "duration": "2:25",
      "tag": "반주·MR"
    }
  ],
  "28-3": [
    {
      "videoId": "l1-g_j8H1J8",
      "title": "바람처럼 불처럼 - 만나교회 | 인사이드아웃 (Official)",
      "channel": "만나워십",
      "duration": "6:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "KEei70A9Uao",
      "title": "바람처럼 하늘처럼…",
      "channel": "Jang Yoon Jeong - Topic",
      "duration": "4:22",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "dU4THFaxY2U",
      "title": "내일교회 2부찬양대 2024.05.19 시원한 바람처럼 Ron, partricia OweOwe  지휘;박철하 피아노;박선영 오르간;양은진",
      "channel": "호흡하는자마다 ",
      "duration": "4:15",
      "tag": "반주·MR"
    }
  ],
  "29-1": [
    {
      "videoId": "DiP9RaWgzXY",
      "title": "[악보&찬양] '반드시 내가 너를 축복하리라'   박이순 曲, 호산나 싱어즈 찬양",
      "channel": "흰구름머무는곳",
      "duration": "2:22",
      "tag": "대표 찬양"
    },
    {
      "videoId": "RuNU5EYijt4",
      "title": "반드시 내가 너를 축복하리라 [청춘찬양사무소]",
      "channel": "청춘찬양단",
      "duration": "4:00",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "jwPbgkDa3xE",
      "title": "반드시 내가 너를 축복하리라, 미가엘반주",
      "channel": "예수님닮기",
      "duration": "2:05",
      "tag": "반주·MR"
    }
  ],
  "29-2": [
    {
      "videoId": "5meFLmwGmfc",
      "title": "바다에 뜨는 별 (부서져야 하리)",
      "channel": "Hosanna Singers - Topic",
      "duration": "5:45",
      "tag": "대표 찬양"
    },
    {
      "videoId": "D2gySagrqZo",
      "title": "바다에 뜨는 별(부서져야 하리)",
      "channel": "HIT CCM - Topic",
      "duration": "5:44",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "lO2EGa7X5Zc",
      "title": "🚙바다에 뜨는 별/복음 성가*찬송가  ✨ MR* 노래방, 악보.가사 👍Karaoke songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "5:42",
      "tag": "반주·MR"
    }
  ],
  "29-3": [
    {
      "videoId": "wAB1sFqcROw",
      "title": "송정미 - 보리떡 다섯개 물고기 두 마리 [Official Audio]",
      "channel": "송정미 songjungmee Official",
      "duration": "3:06",
      "tag": "대표 찬양"
    },
    {
      "videoId": "aYDTPP9w_ls",
      "title": "보리떡 다섯개 물고기 두마리",
      "channel": "조준모 - Topic",
      "duration": "6:54",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "nCtpHcFfMC4",
      "title": "물고기 두마리 빵이 다섯 개 (Instrumental)",
      "channel": "Release - Topic",
      "duration": "2:21",
      "tag": "반주·MR"
    }
  ],
  "29-4": [
    {
      "videoId": "23FauktXBpw",
      "title": "[Official MV] 베드로의 고백 | Peter’s Confession by 송승현",
      "channel": "BEE on the CCM 비온더씨씨엠",
      "duration": "6:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "DOpqRKTU8DU",
      "title": "아가파오 워십 - 베드로의 고백 (Peter's Confession) cover by 주희",
      "channel": "juhee_melody 주희멜로디 (주희)",
      "duration": "5:02",
      "tag": "워십·라이브"
    },
    {
      "videoId": "FYv81AGCcNk",
      "title": "베드로의 고백 MR",
      "channel": "벧엘교회U튜브",
      "duration": "5:42",
      "tag": "반주·MR"
    }
  ],
  "30-1": [
    {
      "videoId": "XM5B6j4EY1Q",
      "title": "[골방라이브] 김상진 - 보혈을 지나( passing through the blood) COVER",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "4:26",
      "tag": "대표 찬양"
    },
    {
      "videoId": "fA0ahGZwbKA",
      "title": "보혈을 지나 - 갈보리교회 4부 찬양 | 최민우 목사 인도 |",
      "channel": "순전한워십",
      "duration": "5:54",
      "tag": "워십·라이브"
    },
    {
      "videoId": "3N1_uWUI5UQ",
      "title": "피아노MR/ 보혈을 지나 G Key MR/ Through the Precious Blood Track ㅡ 보컬 솔로를 위한 찬양 반주 (가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:35",
      "tag": "반주·MR"
    }
  ],
  "30-2": [
    {
      "videoId": "2O_w1Am9cq0",
      "title": "복음밖에 없습니다 - 손경민 (feat.지선, 이윤화, 아이빅밴드) (햇살콩 일러스트)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "fggByWr8glE",
      "title": "복음밖에 없습니다 There Is Only the Gospel (feat. 지선 Ji Sun, 이윤화 Lee Yun Hwa &...",
      "channel": "손경민 Son Kyung Min - Topic",
      "duration": "4:44",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "_nh5Uq4Tq2Y",
      "title": "[MR] 복음 밖에 없습니다",
      "channel": "CCM 반주와 가사",
      "duration": "4:41",
      "tag": "반주·MR"
    }
  ],
  "30-3": [
    {
      "videoId": "kvfFXdDci7o",
      "title": "「볼찌어다/ 김지현&김기석」 매일 찬양🎹",
      "channel": "나영환 Noah Official",
      "duration": "5:13",
      "tag": "대표 찬양"
    },
    {
      "videoId": "y--BfD7AN8k",
      "title": "[주님을 노래하는 풍경] 볼찌어다, 김지현, 김기석, 복음성가, 찬양, CCM, 기독교, 크리스천, TWINMOTION",
      "channel": "주노풍경(주님을 노래하는 풍경)",
      "duration": "3:54",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "MmriT4azLck",
      "title": "볼지어다 내가 문 밖에 서서 두드리노니 (볼찌어다) MR",
      "channel": "QUE Box",
      "duration": "3:16",
      "tag": "반주·MR"
    }
  ],
  "30-4": [
    {
      "videoId": "hChGWrrnrfs",
      "title": "[CCM 커버&화음] 부르신 곳에서(MARKERS - 마커스) - Cover by To.Ministry 투 미니스트리",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "4:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "5JvEYRcuJNE",
      "title": "부르신 곳에서 At The Place Where You Call | 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "5:19",
      "tag": "워십·라이브"
    },
    {
      "videoId": "V82TE3EOFUo",
      "title": "[샬롬 My Dear] 부르신 곳에서_마커스 Ver.MR (가사포함) #찬양mr ",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "7:04",
      "tag": "반주·MR"
    }
  ],
  "31-1": [
    {
      "videoId": "e6-Fbi7fQSw",
      "title": "[PPT 악보 & CCM] 부르심(내게 말씀하신 곳) -주리 JuRi (이권희 작사/ 작곡)",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:12",
      "tag": "대표 찬양"
    },
    {
      "videoId": "yhQMFZvi7XQ",
      "title": "부르심ㅣ주리 (Juri)ㅣ이권희ㅣ성령ㅣcover by 박연못",
      "channel": "pond박연못",
      "duration": "5:14",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Ws9qD9ul4qE",
      "title": "💿찬양MR💿「부르심 - 주리JURI」  by 지혜로운소리ㅣD keyㅣbpm 62ㅣ이권희ㅣccmMRㅣ예배특송ㅣ선교찬양ㅣㅣThe Callㅣ피아노반주ㅣccm반주ㅣccmMR",
      "channel": "지혜로운소리",
      "duration": "4:32",
      "tag": "반주·MR"
    }
  ],
  "31-2": [
    {
      "videoId": "DO1LCn6mRXE",
      "title": "불을 내려주소서 Set Me Fire",
      "channel": "천관웅 Cheon Kwan Woong - Topic",
      "duration": "4:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "i22AWFV2He0",
      "title": "불을 내려주소서",
      "channel": "Release - Topic",
      "duration": "5:05",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "9Ps7bXcM6L8",
      "title": "불을 내려주소서 (Gospel R&B Cover) | 보컬, 베이스, 드럼, 기타, 키보드 MR 트랙 포함",
      "channel": "DJesus 디제이 지저스",
      "duration": "4:36",
      "tag": "반주·MR"
    }
  ],
  "31-3": [
    {
      "videoId": "Eo_2SB9Nebc",
      "title": "[악보&찬양]  '불어오소서'  (조영준 曲, 시와그림)",
      "channel": "흰구름머무는곳",
      "duration": "6:09",
      "tag": "대표 찬양"
    },
    {
      "videoId": "xzzq4RDYmS8",
      "title": "불어오소서 by 시와그림",
      "channel": "Beecompany 비컴퍼니",
      "duration": "6:09",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "GJ4cYvjgwvg",
      "title": "불어오소서 by 시와그림",
      "channel": "Beecompany 비컴퍼니",
      "duration": "6:07",
      "tag": "은혜 찬양"
    }
  ],
  "31-4": [
    {
      "videoId": "LJZ4mnBd2_g",
      "title": "부흥 2000 (부흥한국)",
      "channel": "부흥한국 Revival Korea - Topic",
      "duration": "5:32",
      "tag": "대표 찬양"
    },
    {
      "videoId": "mTBn9KHWHzI",
      "title": "부흥2000 | 뉴송워십 | NEWSONG WORSHIP LIVE",
      "channel": "뉴송처치 Newsong church",
      "duration": "3:39",
      "tag": "워십·라이브"
    },
    {
      "videoId": "nz2ASRqmF8k",
      "title": "부흥 2000-반주음악 / Revival 2000 Accompaniment",
      "channel": "고형원의노래공방 SongStudio KOH",
      "duration": "6:02",
      "tag": "반주·MR"
    }
  ],
  "32-1": [
    {
      "videoId": "w9qFvQua7so",
      "title": "비 준비하시니",
      "channel": "Joong-Hyun Kang - Topic",
      "duration": "3:53",
      "tag": "대표 찬양"
    },
    {
      "videoId": "bWj_ElOhz7c",
      "title": "비 준비하시니 (Live) Psalm_147 (Live)",
      "channel": "심형진 Hyungjin Sim - Topic",
      "duration": "8:48",
      "tag": "워십·라이브"
    },
    {
      "videoId": "K-IGRdxID4I",
      "title": "피아노MR/ 비 준비하시니 G Key MR/ Ps. 147 Track ㅡ 보컬 솔로를 위한 찬양 반주 (가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:50",
      "tag": "반주·MR"
    }
  ],
  "32-2": [
    {
      "videoId": "Tm0Mk4aaPwk",
      "title": "일천번제 합창 - 비추소서 (송년주일/송구영신예배/신년주일 찬양)",
      "channel": "일천번제 ATBOs official",
      "duration": "3:17",
      "tag": "대표 찬양"
    },
    {
      "videoId": "MxRBPEOCzqc",
      "title": "11 비추소서 (Official Lyrics) | 어노인팅 1집",
      "channel": "ANOINTING",
      "duration": "4:56",
      "tag": "워십·라이브"
    },
    {
      "videoId": "drY44Y9lraY",
      "title": "[찬양 가사/반주/MR/피아노/CCM] 비추소서 (주님 당신은 사랑의 빛)",
      "channel": "마음나음 - Healing piano worship",
      "duration": "3:30",
      "tag": "반주·MR"
    }
  ],
  "32-3": [
    {
      "videoId": "SVq0eRnxggY",
      "title": "주 예수 나의 당신이여 (빛이 없어도) [청춘찬양단]",
      "channel": "청춘찬양단",
      "duration": "5:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Z9SscP4UGc0",
      "title": "[악보&찬양] '주 예수 나의 당신이여' (빛이 없어도)  김석균 曲, 김덕자 찬양",
      "channel": "흰구름머무는곳",
      "duration": "4:13",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "MrGHg4OVXrQ",
      "title": "주 예수 나의 당신이여(빛이 없어도)  mr",
      "channel": "채림_Chaerim(채워가는 그림)",
      "duration": "3:50",
      "tag": "반주·MR"
    }
  ],
  "32-4": [
    {
      "videoId": "C4MRziUP3GY",
      "title": "빛과 소금",
      "channel": "Release - Topic",
      "duration": "4:50",
      "tag": "대표 찬양"
    },
    {
      "videoId": "PRuKq0ZcLxE",
      "title": "빛과 소금 Light and Salt",
      "channel": "천관웅 Cheon Kwan Woong - Topic",
      "duration": "3:39",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "-xgjNtQBSyA",
      "title": "내곁에서떠나가지말아요_MR_피아노반주_빛과소금 원곡_코드반주_싱어게인_이소라 [이성태피아노]",
      "channel": "이성태피아노",
      "duration": "4:19",
      "tag": "반주·MR"
    }
  ],
  "33-1": [
    {
      "videoId": "jtHVM79ZkfM",
      "title": "[울산 화평교회] 빛으로 부르신 - 올라이브 워십",
      "channel": "울산화평교회",
      "duration": "5:19",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ZS5YUgxBu9Q",
      "title": "예수전도단 - 빛으로 부르신",
      "channel": "Kworship onandon",
      "duration": "4:16",
      "tag": "워십·라이브"
    },
    {
      "videoId": "rnVX8djP1c8",
      "title": "빛으로 부르신 (주님이 우리를) (미가엘복음성가반주 구.1770장)",
      "channel": "찬양소리 Gospel",
      "duration": "1:34",
      "tag": "반주·MR"
    }
  ],
  "33-2": [
    {
      "videoId": "NofJgBcYoHw",
      "title": "히즈윌 2집 '사람을 살리는 어부' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "4:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "pT-skeqxNw8",
      "title": "[CCM커버/TTBB] 사람을 살리는 어부 _ 히즈윌 _ covered by EDENESEO",
      "channel": "쓰다듬 [SDAdm_meDIA]",
      "duration": "5:34",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "fW8gpD6J0H8",
      "title": "[CCM](반주)사람을 살리는 어부 - 히즈윌 2집 (가사) HISWILL  (MR)",
      "channel": "PRAISE G",
      "duration": "4:41",
      "tag": "반주·MR"
    }
  ],
  "33-3": [
    {
      "videoId": "HAPjUmYaklk",
      "title": "3집 사랑 그 좁은 길",
      "channel": "히즈윌 HisWill Official",
      "duration": "3:51",
      "tag": "대표 찬양"
    },
    {
      "videoId": "kIo2E8odVBQ",
      "title": "[CCM 커버&화음]사랑 그 좁은 길(히즈윌-HisWill)- Cover by To.Ministry(투 미니스트리)",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "3:49",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "hdeCTr51hHo",
      "title": "[샬롬 My Dear] 사랑 그 좁은 길_히즈윌 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "3:47",
      "tag": "반주·MR"
    }
  ],
  "33-4": [
    {
      "videoId": "O2YExImFLnY",
      "title": "사랑의 종소리",
      "channel": "윤형주 - Topic",
      "duration": "4:21",
      "tag": "대표 찬양"
    },
    {
      "videoId": "UZBWatWziRA",
      "title": "사랑의 종소리",
      "channel": "한국교회예배음악 - Topic",
      "duration": "4:44",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "8g5c2pfvVRU",
      "title": "사랑의 종소리 | 악보 + 계이름 + 가사 | 찬양 복음성가 반주 MR",
      "channel": "찬양악보반주",
      "duration": "4:06",
      "tag": "반주·MR"
    }
  ],
  "34-1": [
    {
      "videoId": "1nkNy4x25gQ",
      "title": "히즈윌 2집 '사랑' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "5:14",
      "tag": "대표 찬양"
    },
    {
      "videoId": "HAPjUmYaklk",
      "title": "3집 사랑 그 좁은 길",
      "channel": "히즈윌 HisWill Official",
      "duration": "3:51",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "mbni--pc9bA",
      "title": "히즈윌 2집 '사랑' (MR, 가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "5:15",
      "tag": "반주·MR"
    }
  ],
  "34-2": [
    {
      "videoId": "5231CkL1A4w",
      "title": "사랑엔 거짓이 없나니(염평안 사,곡) live - 조찬미",
      "channel": "HISKINGDOM MUSIC Official",
      "duration": "2:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "JxwLmkY_JTM",
      "title": "오벧 - 사랑엔 거짓이 없나니 Official Music Video",
      "channel": "HISKINGDOM MUSIC Official",
      "duration": "3:47",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "DDGskJy4QOM",
      "title": "사랑엔 거짓이 없나니 (instrumental Version)",
      "channel": "Cho ChanMee - Topic",
      "duration": "2:42",
      "tag": "반주·MR"
    }
  ],
  "34-3": [
    {
      "videoId": "W61tlAfnvgk",
      "title": "16 사랑스런 주님 음성(Official Lyrics) | WLC2004",
      "channel": "ANOINTING",
      "duration": "6:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "hxORxok4i4Q",
      "title": "사랑스런 주님음성 - 어노인팅 [찬미예수 찬양예수]",
      "channel": "CBSJOY",
      "duration": "6:05",
      "tag": "워십·라이브"
    },
    {
      "videoId": "cy3d6cSejIs",
      "title": "사랑스런 주님 음성 - 어노인팅 / 윤쌤의 반주법 피아노 편곡 악보",
      "channel": "윤쌤의 반주법",
      "duration": "1:32",
      "tag": "반주·MR"
    }
  ],
  "34-4": [
    {
      "videoId": "SrxHjMCeQHs",
      "title": "로마한인교회 찬양대-사랑이 오셨네",
      "channel": "Anna",
      "duration": "2:32",
      "tag": "대표 찬양"
    },
    {
      "videoId": "XOwfnixUssw",
      "title": "사랑이 오셨네 Love Came Down",
      "channel": "심형진 Hyungjin Sim - Topic",
      "duration": "7:42",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "SAiy1hMjhmE",
      "title": "💿찬양MR💿「사랑이 오셨네 -스톤게이트뮤직 」 by 지혜로운소리ㅣA keyㅣbpm 70ㅣLove Came DownㅣccmMRㅣ심형진ㅣpiano찬양연주ㅣChristmasㅣ성탄절특송",
      "channel": "지혜로운소리",
      "duration": "5:59",
      "tag": "반주·MR"
    }
  ],
  "35-1": [
    {
      "videoId": "eBn4CQjcA3Q",
      "title": "사랑의 기 높이들고",
      "channel": "Release - Topic",
      "duration": "3:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "o3eUbQn1WMI",
      "title": "사랑의 기 높이 들고",
      "channel": "Five Sense - Topic",
      "duration": "2:11",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "YA5ojGB8L08",
      "title": "[LIVE실황] 사랑의 기 높이 들고 - 온 가족이 함께하는 찬양 (Piano/Drum/Vocal)",
      "channel": "요안나하우스",
      "duration": "2:10",
      "tag": "반주·MR"
    }
  ],
  "35-2": [
    {
      "videoId": "ORIzsKqTO5Y",
      "title": "[악보&찬양]  '사랑의 노래 되리'   ( by - 마커스워십 )",
      "channel": "흰구름머무는곳",
      "duration": "5:15",
      "tag": "대표 찬양"
    },
    {
      "videoId": "KD9nYM_cIBw",
      "title": "마커스워십 - 사랑의 노래 되리 (심종호 인도)",
      "channel": "MARKERS WORSHIP",
      "duration": "5:18",
      "tag": "워십·라이브"
    },
    {
      "videoId": "gp2ZP03jJ90",
      "title": "🚙사랑의 노래 되리/ 찬송가*복음성가  ✨ MR* 노래방, 악보.가사 👍Karaoke songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "5:01",
      "tag": "반주·MR"
    }
  ],
  "35-3": [
    {
      "videoId": "VPzvP3xsIUo",
      "title": "06 사랑의 노래 드리네 (Official Lyrics) | 어노인팅 5집",
      "channel": "ANOINTING",
      "duration": "6:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "JGTZoD0Iwtw",
      "title": "사랑의 노래 드리네",
      "channel": "WAX - Topic",
      "duration": "4:25",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "fqvbsGseXZ4",
      "title": "사랑의 노래 드리네 (Arms of Love) (미가엘복음성가반주 구.2215장)",
      "channel": "찬양소리 Gospel",
      "duration": "2:29",
      "tag": "반주·MR"
    }
  ],
  "35-4": [
    {
      "videoId": "UhV2cCvG6Uw",
      "title": "사랑의 송가",
      "channel": "July Project - Topic",
      "duration": "4:15",
      "tag": "대표 찬양"
    },
    {
      "videoId": "4m35kqdqIr8",
      "title": "사랑의 송가 (가톨릭성가 46번)",
      "channel": "Release - Topic",
      "duration": "4:26",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "r6m4dKMFFwc",
      "title": "[CCM 앰알/복음성가 반주]  \"사랑의 송가\"",
      "channel": "마랑가뚜TV(marangatu TV)",
      "duration": "4:08",
      "tag": "반주·MR"
    }
  ],
  "36-1": [
    {
      "videoId": "6Logkw-wgSc",
      "title": "사랑의 열매 - 마커스 (cover) | 찬양커버",
      "channel": "최박부부",
      "duration": "3:12",
      "tag": "대표 찬양"
    },
    {
      "videoId": "0_PqQVugqs8",
      "title": "[소망교회] 사랑의 열매 / 시온찬양대 / 20241124",
      "channel": "소망교회",
      "duration": "4:40",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "xOVV09TGF-U",
      "title": "#사랑의열매#연습용(가사+악보)MR#여자키=G#차귀정tv#변치않는사랑#",
      "channel": "차귀정tv 월~금 아침8시.저녁7시",
      "duration": "3:26",
      "tag": "반주·MR"
    }
  ],
  "36-2": [
    {
      "videoId": "qght-apUqaA",
      "title": "사랑은 언제나 오래 참고 -  박종호의 노래 - 나를 살린 찬양",
      "channel": "박종호 TV",
      "duration": "3:24",
      "tag": "대표 찬양"
    },
    {
      "videoId": "7lUHojZizes",
      "title": "[악보&찬양] '사랑은 언제나 오래 참고'   정두영 曲,",
      "channel": "흰구름머무는곳",
      "duration": "4:27",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "clBN1X3PpRA",
      "title": "사랑은 언제나 오래참고 (C key) ....CCM 복음성가 tenor saxophone 테너색소폰 계명 악보 AR. MR. 은혜로운 CCM 찬양 . 쉬운악보 I 신청곡",
      "channel": "백현미 meeTV",
      "duration": "5:01",
      "tag": "반주·MR"
    }
  ],
  "36-3": [
    {
      "videoId": "HdP_sQOAvIU",
      "title": "사랑하는 자여 - 지선",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:43",
      "tag": "대표 찬양"
    },
    {
      "videoId": "jSt7anajbPM",
      "title": "사랑하는 자여 Beloved",
      "channel": "지선 Ji Sun - Topic",
      "duration": "4:45",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "ny2MdipKgB8",
      "title": "사랑하는 자여 - 손경민 곡 | 피아노 반주 MR",
      "channel": "Everyday Worship",
      "duration": "4:50",
      "tag": "반주·MR"
    }
  ],
  "37-1": [
    {
      "videoId": "iF4qzOionpQ",
      "title": "히즈윌 3집 '사랑은 주께 속한 것' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "4:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "QJJrQvfsI-Y",
      "title": "His Will (히즈윌) 3집 - 사랑은 주께 속한것 by 조서연, 김동욱",
      "channel": "Julie Cho “조서연” Official",
      "duration": "4:21",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "DDoqAw7kF6M",
      "title": "[CCM](반주)사랑은 주께 속한 것 - 히즈윌 3집 (가사) HISWILL MR  (MR)",
      "channel": "PRAISE G",
      "duration": "4:21",
      "tag": "반주·MR"
    }
  ],
  "37-2": [
    {
      "videoId": "QHIiXzvBNX4",
      "title": "사랑하셔서 오시었네 - 마커스워십 | Because He loved us | 심종호 인도",
      "channel": "MARKERS WORSHIP",
      "duration": "5:04",
      "tag": "대표 찬양"
    },
    {
      "videoId": "wDx2niL2jnU",
      "title": "마커스워십 - 사랑하셔서 오시었네 (심종호 인도)",
      "channel": "MARKERS WORSHIP",
      "duration": "5:59",
      "tag": "워십·라이브"
    },
    {
      "videoId": "KIyhnDZuXH4",
      "title": "[CCM 찬양 반주 MR]ㅣ사랑하셔서 오시었네(마커스)ㅣ고난주간ㅣ기도,묵상,찬양ㅣPiano로 듣는 찬양ㅣ작은 교회들을 위한 반주ㅣCovered by 피아블",
      "channel": "정인예",
      "duration": "4:52",
      "tag": "반주·MR"
    }
  ],
  "38-1": [
    {
      "videoId": "iOPMBub6b30",
      "title": "사랑합니다 나의 예수님",
      "channel": "Soriel - Topic",
      "duration": "4:53",
      "tag": "대표 찬양"
    },
    {
      "videoId": "tfAUDEsQ17Y",
      "title": "사랑합니다 나의 예수님",
      "channel": "Various Artists - Topic",
      "duration": "3:50",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "ScmUA7U9dg0",
      "title": "피아노MR / 사랑합니다 나의 예수님 F Key 반주 - 보컬 솔로를 위한 피아노 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:40",
      "tag": "반주·MR"
    }
  ],
  "38-2": [
    {
      "videoId": "B98H4CBuhgo",
      "title": "사랑하는 나의 아버지｜#Eunice #CCM #찬양 #커버 #사랑하는나의아버지",
      "channel": "전혜윤 찬양 (Jun Hyeyun Official) ",
      "duration": "3:51",
      "tag": "대표 찬양"
    },
    {
      "videoId": "qDk_yK3PSZ8",
      "title": "06. 사랑하는 나의 아버지  (Official Lyrics) | 어노인팅예배캠프2012",
      "channel": "ANOINTING",
      "duration": "5:42",
      "tag": "워십·라이브"
    },
    {
      "videoId": "gZIFU5FHt0Q",
      "title": "사랑하는 나의 아버지 (Bless Be The Lord God Almighty) - 헤븐피아노 실전 반주악보 6집 수록곡/ CCM 피아노 반주 악보는 헤븐피아노",
      "channel": "헤븐피아노_HeavenPiano",
      "duration": "3:13",
      "tag": "반주·MR"
    }
  ],
  "38-3": [
    {
      "videoId": "te4ww9KQxKw",
      "title": "11 사랑해요 목소리 높여 (Official Lyrics)  | 어노인팅 2집",
      "channel": "ANOINTING",
      "duration": "5:00",
      "tag": "대표 찬양"
    },
    {
      "videoId": "pKEQLtDnjOI",
      "title": "사랑해요 목소리 높여",
      "channel": "CCM for Choir - Topic",
      "duration": "3:44",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "-1JFmgGottQ",
      "title": "[예수드림] 복음성가 - 사랑해요 목소리 높여(MR)",
      "channel": "YesuDream CCMON",
      "duration": "2:06",
      "tag": "반주·MR"
    }
  ],
  "38-4": [
    {
      "videoId": "e_2QUFHj22U",
      "title": "사랑해요 아름다운 이름 The Beautiful Name I Love ＆ 주를 찬양 Praise the Lord ＆...",
      "channel": "The Potter - Topic",
      "duration": "4:22",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Tgi02iJsMMQ",
      "title": "[Official] 옹기장이20주년 콘서트 LIVE - Encore 사랑해요 아름다운 이름&주를 찬양&예수님을 사랑해&모든 것 되시는 예수",
      "channel": "옹기장이선교단 Official",
      "duration": "7:54",
      "tag": "워십·라이브"
    },
    {
      "videoId": "EgW24kVG7SQ",
      "title": "사랑해요 아름다운 이름 The Beautiful Name I Love (Instrumental)",
      "channel": "The Potter - Topic",
      "duration": "6:14",
      "tag": "반주·MR"
    }
  ],
  "39-1": [
    {
      "videoId": "HXMMePf2Cx0",
      "title": "[유빌라테 45집] 09. 장소은 - 사막에 샘이 넘쳐 흐르리라 (합창음원)",
      "channel": "유빌라테 TV",
      "duration": "2:32",
      "tag": "대표 찬양"
    },
    {
      "videoId": "vUKKOOrCAJ8",
      "title": "사막에 샘이 넘쳐 흐르리라 | 분당우리교회 3부 찬양대 | 2026-11-01",
      "channel": "분당우리교회",
      "duration": "2:41",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "_3pzh5jluPk",
      "title": "찬양 23 사막에 샘이 넘쳐 흐르리라(와이즈성가4집) MR",
      "channel": "와이즈뮤직TV",
      "duration": "3:12",
      "tag": "반주·MR"
    }
  ],
  "39-2": [
    {
      "videoId": "nrSSBRc-sAc",
      "title": "[악보&찬양]  '사명'   (한웅재 曲, 찬양)",
      "channel": "흰구름머무는곳",
      "duration": "5:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "nxY3GO7r_XE",
      "title": "그대 말보다 (사명)   한웅재 사,곡 -  권용석 아마데오 노래",
      "channel": "Yongseok Kwon",
      "duration": "5:35",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "AvZyhmKcXlg",
      "title": "[정의헌금주일] 사명 (한웅재) - 바리톤 김영민, 피아노 이정미 (Weekly Hymn #28)",
      "channel": "김영민 - Yeongmin Kim's channel",
      "duration": "5:23",
      "tag": "반주·MR"
    }
  ],
  "39-3": [
    {
      "videoId": "4DP_3wFjpf0",
      "title": "사명 使命 日本語 English Song 동방현주 Produced by 이권희",
      "channel": "Hi music 이권희",
      "duration": "4:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "dhL8G9qz_Ig",
      "title": "[Lyric Video] 동방현주(東方賢珠) - 사명  | 가사",
      "channel": "RIAK OFFICIAL",
      "duration": "4:23",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "K6Cu8TOMJ9k",
      "title": "[샬롬 My Dear] 사명_동방현주 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:22",
      "tag": "반주·MR"
    }
  ],
  "39-4": [
    {
      "videoId": "MuW-I8DSs-w",
      "title": "사슴이 시냇물을 (시편 42편)",
      "channel": "Jong Ho Park - Topic",
      "duration": "5:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "WRT330l0wQk",
      "title": "사슴이 시냇물을",
      "channel": "옥탑방과 천사들 - Topic",
      "duration": "4:55",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "jyGIR5QN_BE",
      "title": "사슴이 시냇물을 MR",
      "channel": "심형만",
      "duration": "4:26",
      "tag": "반주·MR"
    }
  ],
  "40-1": [
    {
      "videoId": "yaAZ-O3LqHA",
      "title": "3. 살아계신 주 (Official) | BECAUSE HE LIVES | 피아워십 EP ALBUM",
      "channel": "F.I.A",
      "duration": "5:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "tFIoS4kXYA0",
      "title": "[ArtTrack] 가스펠콰이어 - 살아계신 주(Because He lives)",
      "channel": "RIAK OFFICIAL",
      "duration": "3:04",
      "tag": "워십·라이브"
    },
    {
      "videoId": "IspuXlYB9x8",
      "title": "[Inst][반주MR/가사] 살아계신 주 | 주 하나님 독생자 예수 | Because He Lives | special worship | 수요찬양 [AOW편곡]",
      "channel": "수요찬양예배 여의도순복음교회",
      "duration": "7:08",
      "tag": "반주·MR"
    }
  ],
  "40-2": [
    {
      "videoId": "wTSKqEs4K5w",
      "title": "히즈윌 4집 '삶으로' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "4:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "1oyx78UIsHo",
      "title": "[CCM 커버&화음] 삶으로(HisWill - 히즈윌) - Cover by To.Ministry 투 미니스트리",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "4:40",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "EzTFP-fHP4o",
      "title": "[CCM](반주)삶으로 - 히즈윌 4집 (가사) HISWILL (MR)",
      "channel": "PRAISE G",
      "duration": "4:43",
      "tag": "반주·MR"
    }
  ],
  "40-3": [
    {
      "videoId": "pM3Wv8HY3nQ",
      "title": "[악보&찬양]  '새 영을 부어 주소서'  (하나님의 사람들)",
      "channel": "흰구름머무는곳",
      "duration": "5:54",
      "tag": "대표 찬양"
    },
    {
      "videoId": "hjkMVNhfakg",
      "title": "예수촌찬양집ㅣ새 영을 부어주소서(원인선)",
      "channel": "예수촌교회 새찬양",
      "duration": "3:48",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "X-mv2Rfs_V0",
      "title": "예수촌찬양 025. 새 영을 부어주소서",
      "channel": "예수촌교회",
      "duration": "3:48",
      "tag": "은혜 찬양"
    }
  ],
  "40-4": [
    {
      "videoId": "VcMdE64VX5c",
      "title": "새로운 계명을 The New Commandment | 제이어스 J-US | Official Lyric Video [Love Never Fails]",
      "channel": "J-US Ministry",
      "duration": "4:08",
      "tag": "대표 찬양"
    },
    {
      "videoId": "k2SCrHPcum0",
      "title": "[제이어스 CCM커버 학생찬양] 새로운 계명을 - Cover by 식스바틀스",
      "channel": "SIX bottles",
      "duration": "4:05",
      "tag": "워십·라이브"
    },
    {
      "videoId": "lSz_T5hWh3k",
      "title": "CCM PIANO | 제이어스 - 새로운 계명을 | Piano MR | play by SlowClock",
      "channel": "Slow Clock 9",
      "duration": "3:49",
      "tag": "반주·MR"
    }
  ],
  "42-1": [
    {
      "videoId": "buQeXNEejWg",
      "title": "생명 주께 있네+다와서 찬양해+주 우리 아버지+왕의 왕 주의 주+그리 아니하실지라도 - 피아워십",
      "channel": "F.I.A",
      "duration": "6:51",
      "tag": "대표 찬양"
    },
    {
      "videoId": "I9QSmtftOWY",
      "title": "생명 주께 있네",
      "channel": "Release - Topic",
      "duration": "4:02",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "v96gnJ-WQp4",
      "title": "생명 주께 있네 mr",
      "channel": "채림_Chaerim(채워가는 그림)",
      "duration": "2:59",
      "tag": "반주·MR"
    }
  ],
  "42-2": [
    {
      "videoId": "eoOxYjcXR3k",
      "title": "생명의 빛 (Feat. 조찬미)",
      "channel": "Yum Pyungahn - Topic",
      "duration": "4:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "rf577rMyN6c",
      "title": "생명의빛(feat.조찬미) - 염평안 Official Music Video",
      "channel": "HISKINGDOM MUSIC Official",
      "duration": "4:08",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "MbUUvVFWu1E",
      "title": "[CCM 반주] 생명의 빛(마커스워십_심종호) - CCM 반주법, 피아노 건반 반주",
      "channel": "반주하는 Samuel Park",
      "duration": "4:04",
      "tag": "반주·MR"
    }
  ],
  "42-3": [
    {
      "videoId": "prMaWb1JYvM",
      "title": "생명의 주님 - 마커스워십 | 곽현승 인도 | The Lord of Life | F Key",
      "channel": "MARKERS WORSHIP",
      "duration": "5:26",
      "tag": "대표 찬양"
    },
    {
      "videoId": "OU4lpi_95EE",
      "title": "생명의 주님 - 마커스 워십",
      "channel": "Psalms",
      "duration": "5:20",
      "tag": "워십·라이브"
    },
    {
      "videoId": "aV7yo-U9h3c",
      "title": "생명의 주님(마커스) - CCM 반주, 메인 건반 반주",
      "channel": "반주하는 Samuel Park",
      "duration": "2:14",
      "tag": "반주·MR"
    }
  ],
  "42-4": [
    {
      "videoId": "N4D0C44sQBU",
      "title": "[워십레코드 | 찬양커버] 선교사 ＆ 십자가를 질 수 있나",
      "channel": "HISTORY WORSHIP",
      "duration": "6:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "izNRnmG7FxA",
      "title": "선교사 + 십자가를 질 수 있나",
      "channel": "디사이플스 - Topic",
      "duration": "7:29",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "tj61OlizgcU",
      "title": "[방구석찬양] 선교사+십자가를 질 수 있나 COVER MR",
      "channel": "찬양의 캠퍼스",
      "duration": "5:39",
      "tag": "반주·MR"
    }
  ],
  "44-1": [
    {
      "videoId": "4zR5G3egE5o",
      "title": "선하신 목자 - 마커스워십 | 소진영 인도 | Shepherd of my soul",
      "channel": "MARKERS WORSHIP",
      "duration": "5:12",
      "tag": "대표 찬양"
    },
    {
      "videoId": "5XzLyVayRww",
      "title": "선하신 목자, 선한 목자되신 우리 주 - 갈보리교회 4부 찬양 l 최민우 목사 인도 l Shepherd of my soul, Saviou...",
      "channel": "순전한워십",
      "duration": "4:58",
      "tag": "워십·라이브"
    },
    {
      "videoId": "l1YtjAuemfU",
      "title": "선하신목자 - 피아노 반주 [CCM 피아노 반주 / 보사노바 피아노]",
      "channel": "CK Cecil 피아노",
      "duration": "3:33",
      "tag": "반주·MR"
    }
  ],
  "44-2": [
    {
      "videoId": "osYCh9mE3vQ",
      "title": "선한능력으로(Von guten Mächten), 본회퍼(Dietrich Bonhoeffer), 지그프리트 피에츠(Siegfried Fietz, 곡, Berleburg)",
      "channel": "김영걸채널 l 거리뮤직 (ystreet) l Official",
      "duration": "4:33",
      "tag": "대표 찬양"
    },
    {
      "videoId": "otImuTAybrI",
      "title": "선한 능력으로 (피아버전) / BY GENTLE POWERS (FIA.ver) - 피아워십",
      "channel": "F.I.A",
      "duration": "5:43",
      "tag": "워십·라이브"
    },
    {
      "videoId": "VX2LW4C-5Yk",
      "title": "선한능력으로 MR(F코드,피아노반주,노래하기편한MR,가사)",
      "channel": "Alicemusicbox",
      "duration": "3:33",
      "tag": "반주·MR"
    }
  ],
  "44-3": [
    {
      "videoId": "uGhVYBHuz_w",
      "title": "[강찬 3집] 섬김 (Official 강찬 CCM)",
      "channel": "강찬TV",
      "duration": "4:43",
      "tag": "대표 찬양"
    },
    {
      "videoId": "uy2CBgiE7Qo",
      "title": "[강찬3집] 섬김 (official MV)",
      "channel": "강찬TV",
      "duration": "5:19",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "jnYCWAGQTA0",
      "title": "[샬롬 My Dear] 섬김_강찬 Ver.MR (가사 포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:35",
      "tag": "반주·MR"
    }
  ],
  "44-4": [
    {
      "videoId": "2wXRjp5CL4o",
      "title": "Holy Spirit, come here (성령이여 임하소서)",
      "channel": "Ainos - Topic",
      "duration": "3:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "PYt2uyFNi8E",
      "title": "성령이여 임하소서 (Feat. 유은성)",
      "channel": "Release - Topic",
      "duration": "3:53",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "f9sDN0OiL8w",
      "title": "[MR] 성령이여 임하소서 MR l by 아이노스 ㅣ고음질반주ㅣ멜로디 제거ㅣ가사포함",
      "channel": "아이노스 (Ainos)",
      "duration": "3:28",
      "tag": "반주·MR"
    }
  ],
  "45-1": [
    {
      "videoId": "cSeoTN9ztRk",
      "title": "김도현 (Kim Do Hyun) - 성령이 오셨네 (The Holy Sprit Has Come) [Official Audio]",
      "channel": "김도현의 나비공장",
      "duration": "3:46",
      "tag": "대표 찬양"
    },
    {
      "videoId": "lYm801722Ek",
      "title": "성령이 오셨네",
      "channel": "Yang Dong-geun - Topic",
      "duration": "4:07",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "nVDyPWf2yPU",
      "title": "[특송/CCM MR] 성령이 오셨네 • B Key • 가사 lyrics",
      "channel": "MR. CCM",
      "duration": "3:25",
      "tag": "반주·MR"
    }
  ],
  "45-2": [
    {
      "videoId": "Q6Sxz-yR5mE",
      "title": "성령이여 내영혼을 Holy Spirit, Fill My Soul  | 이천 목사",
      "channel": "이천 Worship Official",
      "duration": "5:53",
      "tag": "대표 찬양"
    },
    {
      "videoId": "RLV-Ij4Bips",
      "title": "너를 떠나지 아니하리라 (이천 컬렉션2 - 성령이여 내영혼을)",
      "channel": "이천 Worship Official",
      "duration": "5:49",
      "tag": "워십·라이브"
    },
    {
      "videoId": "qwt76wJNwh8",
      "title": "성령이여 내 영혼을 MR/INSTㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "4:08",
      "tag": "반주·MR"
    }
  ],
  "45-3": [
    {
      "videoId": "lO6xoiun3uI",
      "title": "[CCM커버] 세 개의 못 Cover - 김종관 목사",
      "channel": "위져스(왕성한 교회)",
      "duration": "3:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "4lyIT_PfNk0",
      "title": "2. 세 개의 못 (그때 그 무리들이) by 호산나 싱어즈",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "3:00",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "IYcC6U8xShY",
      "title": "그때 그 무리들이 예수님 못 박았네 (세 개의 못) MR",
      "channel": "QUE Box",
      "duration": "5:29",
      "tag": "반주·MR"
    }
  ],
  "45-4": [
    {
      "videoId": "9JOPZ5UKYYw",
      "title": "세상 끝날까지 Until the End of the World",
      "channel": "The Potter - Topic",
      "duration": "4:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "O6etyJ1-KlI",
      "title": "이 세상 끝날까지 (447장) O Jesus, I Have Promised (447)",
      "channel": "다니엘 새찬송가 Daniel New Hymns - Topic",
      "duration": "3:21",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "II0DgtHPYbU",
      "title": "(새찬송가 447장)이 세상 끝날까지 오케스트라MR | O Jesus, I Have Promised orchestra instrumental",
      "channel": "CCM Library",
      "duration": "3:44",
      "tag": "반주·MR"
    }
  ],
  "46-1": [
    {
      "videoId": "8NlEEXf7hyU",
      "title": "세상을 이겼노라",
      "channel": "Soriel - Topic",
      "duration": "5:19",
      "tag": "대표 찬양"
    },
    {
      "videoId": "8hMc9ukUO5o",
      "title": "[예배용 / 악보] 세상을 이겼노라 (소리엘 6집 『Frontier』)",
      "channel": "돼지씨",
      "duration": "5:14",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "_Y06zvFtUWs",
      "title": "\"담대하라 내가 세상을 이겼노라\" - 환난 속에서 부르는 승리의 노래",
      "channel": "Worship with Jasmin",
      "duration": "2:53",
      "tag": "워십·라이브"
    }
  ],
  "46-2": [
    {
      "videoId": "VX6SbrKUHZ4",
      "title": "세상이 당신을 모른다 하여도 (선교사님 축복송)",
      "channel": "The Potter - Topic",
      "duration": "4:47",
      "tag": "대표 찬양"
    },
    {
      "videoId": "X7i4nA_4X1s",
      "title": "세상이 당신을 모른다 하여도",
      "channel": "이재윤, 박민우, Sorim - Topic",
      "duration": "4:47",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "pyv8kO8SdW0",
      "title": "[찬양MR] 세상이 당신을 모른다 하여도",
      "channel": "윤슬의 찬양MR",
      "duration": "4:20",
      "tag": "반주·MR"
    }
  ],
  "46-3": [
    {
      "videoId": "aH2x7e5oUHI",
      "title": "세상의 유혹 시험이 (주를 찬양)",
      "channel": "워십메이커스 WorshipMakers - Topic",
      "duration": "5:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "PwPXxH7JIv0",
      "title": "마커스워십 - 주를 찬양 (세상의 유혹 시험이) | 심종호 인도",
      "channel": "MARKERS WORSHIP",
      "duration": "4:15",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ofMtAssL3gE",
      "title": "세상의 유혹 시험이 MR/INST ㅣ기도음악ㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "4:22",
      "tag": "반주·MR"
    }
  ],
  "46-4": [
    {
      "videoId": "eeWEhBVop4w",
      "title": "🤲소리 높여(빛나는 주의 영광) 🤲수어찬양♡수화찬양 🤲주일11시예배 ",
      "channel": "연희 (수어찬양♡수화워십)",
      "duration": "3:51",
      "tag": "대표 찬양"
    },
    {
      "videoId": "PIIm1Zj3iso",
      "title": "소리높여 주 찬양",
      "channel": "Light of Praise - Topic",
      "duration": "4:10",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "_oikVeJwXbA",
      "title": "소리 높여(J-US) - CCM 반주, 피아노 건반 반주",
      "channel": "반주하는 Samuel Park",
      "duration": "2:58",
      "tag": "반주·MR"
    }
  ],
  "47-1": [
    {
      "videoId": "NBJ0O6srb3A",
      "title": "[악보&찬양]  '소명' 아침에 떠오르는  (홍성규 曲, 소리엘 찬양)",
      "channel": "흰구름머무는곳",
      "duration": "4:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "DLkSoGgOMa8",
      "title": "소명 I 소리엘 지명현",
      "channel": "소리엘 지명현 SORIEL",
      "duration": "4:20",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Df2O4OT56Vs",
      "title": "소리엘 - 소명   피아노  반주  MR",
      "channel": "디바인  Art & Culture",
      "duration": "3:55",
      "tag": "반주·MR"
    }
  ],
  "47-2": [
    {
      "videoId": "32-Ztcuu3fY",
      "title": "소원의 항구로 이끄시네 (feat. 이베니)",
      "channel": "유봉기 (Yoo bong gi) - Topic",
      "duration": "5:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "oOoWFdr13S4",
      "title": "Delight딜라이트 - 소원의 항구(feat.이영민)",
      "channel": "딜라이트 Delight_official",
      "duration": "5:06",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "qenji70cwLQ",
      "title": "'소원의 항구 찾아(반주 MR)' / 김용찬 작곡",
      "channel": "DongYub Lee",
      "duration": "3:06",
      "tag": "반주·MR"
    }
  ],
  "47-3": [
    {
      "videoId": "E2R6dpAKNJU",
      "title": "[전은주 1집] 05. 소원(One thing) (Official Lyrics)",
      "channel": "ANOINTING",
      "duration": "4:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Z8ZZdwKOmHs",
      "title": "소원 (삶의 작은일에도) | Wish (covered by Family Worship)",
      "channel": "패밀리워십 Family Worship",
      "duration": "4:38",
      "tag": "워십·라이브"
    },
    {
      "videoId": "lQE2dhvRDU4",
      "title": "[샬롬 My Dear] 소원_한웅재 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:20",
      "tag": "반주·MR"
    }
  ],
  "48-1": [
    {
      "videoId": "W8csrYybRxo",
      "title": "소중한 꿈",
      "channel": "찬양의 열매 - Topic",
      "duration": "5:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Yj1ZgwFPVfk",
      "title": "소중한 꿈",
      "channel": "Release - Topic",
      "duration": "2:01",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "mtZZmtGrFe8",
      "title": "[동요] 소중한 꿈 MR (가사O)ㅣ유치원 인기 동요",
      "channel": "시월(siwol)",
      "duration": "2:07",
      "tag": "반주·MR"
    }
  ],
  "48-2": [
    {
      "videoId": "qysmKwGBXEg",
      "title": "02 해 뜨는 데부터 / 03 손을 높이 들고 / 04 기뻐하며 왕께(Official Lyrics) | WLC2007",
      "channel": "ANOINTING",
      "duration": "6:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Ya7CgwBIXYk",
      "title": "[악보&찬양] '손을 높이 들고 주를 찬양'   어노인팅 찬양",
      "channel": "흰구름머무는곳",
      "duration": "2:29",
      "tag": "워십·라이브"
    },
    {
      "videoId": "eyFCa1MmlRg",
      "title": "손을높이들고 세련되면서 신나게 치는 찬양반주 만들기 셔플리듬은 이럴 때 쓰세요",
      "channel": "화평한 CCM",
      "duration": "5:07",
      "tag": "반주·MR"
    }
  ],
  "48-3": [
    {
      "videoId": "MB83DFD4XW0",
      "title": "01 손잡고 함께 가세  (Official Lyrics) | 어노인팅 11집",
      "channel": "ANOINTING",
      "duration": "6:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "lNQVZh1_10g",
      "title": "01 손잡고 함께 가세 (Official) | 어노인팅 11집",
      "channel": "ANOINTING",
      "duration": "6:44",
      "tag": "워십·라이브"
    },
    {
      "videoId": "zYc74cQEoTg",
      "title": "🎈손잡고 함께 가세/복음 찬송가👌Karaoke ,노래방, 악보.가사 🤷‍♂️MR ,songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "6:24",
      "tag": "반주·MR"
    }
  ],
  "49-1": [
    {
      "videoId": "83sZztYtZBk",
      "title": "송축해 내 영혼-할렐루야찬양대",
      "channel": "사랑의교회",
      "duration": "6:22",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ciWHJbkwGGI",
      "title": "송축해 내 영혼-예루살렘찬양대",
      "channel": "여의도순복음교회(Yoido Full Gospel Church)",
      "duration": "6:52",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "L0_nqgc8jvg",
      "title": "[반주/가사] 송축해 내 영혼 (10,000 Reasons) l 골디 스튜디오",
      "channel": "골디 스튜디오 / GOLDY STUDIO",
      "duration": "4:59",
      "tag": "반주·MR"
    }
  ],
  "49-2": [
    {
      "videoId": "yPSVSTMWYjI",
      "title": "수많은무리들줄지어  - 심형진 전도사 @얼바인온누리교회 (전 예수전도단 캠퍼스워십/화요모임)",
      "channel": "My Worship",
      "duration": "6:00",
      "tag": "대표 찬양"
    },
    {
      "videoId": "pkfR_iIvf0Y",
      "title": "수 많은 무리들 줄지어 (예수 이름 높이세) [청춘찬양단]",
      "channel": "청춘찬양단",
      "duration": "5:57",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Zk1WaIwkpVI",
      "title": "[찬양 가사/반주/MR/피아노/CCM] 예수 이름 높이세 (수많은 무리들 줄지어) Raise the name of Jesus - 최덕신 곡",
      "channel": "마음나음 - Healing piano worship",
      "duration": "4:01",
      "tag": "반주·MR"
    }
  ],
  "49-3": [
    {
      "videoId": "_1hj88sJjZU",
      "title": "순례자의 길",
      "channel": "Hosanna Singers - Topic",
      "duration": "4:56",
      "tag": "대표 찬양"
    },
    {
      "videoId": "48cFXMvADAo",
      "title": "순례자의 길",
      "channel": "구본진 - Topic",
      "duration": "5:06",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "vSu8wik9Mcg",
      "title": "[CCM 앰알/복음성가 반주]  \"순례자의 길\"",
      "channel": "마랑가뚜TV(marangatu TV)",
      "duration": "3:56",
      "tag": "반주·MR"
    }
  ],
  "49-4": [
    {
      "videoId": "UO_Ipn2FLPs",
      "title": "쉼터 (Live)",
      "channel": "Soriel - Topic",
      "duration": "4:14",
      "tag": "대표 찬양"
    },
    {
      "videoId": "KjWHhM8OnoI",
      "title": "쉼터",
      "channel": "Soriel - Topic",
      "duration": "4:16",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "2RjLzqiNoiQ",
      "title": "쉼터 (Inst.)",
      "channel": "Soriel - Topic",
      "duration": "4:19",
      "tag": "반주·MR"
    }
  ],
  "50-1": [
    {
      "videoId": "DVCieXB3AUQ",
      "title": "너의 하나님 여호와가 (스바냐 3장 17절)",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "3:32",
      "tag": "대표 찬양"
    },
    {
      "videoId": "L1NtfNnQaaU",
      "title": "너의 하나님 여호와가(Zephaniah / 스바냐 3:17) - 예수사람찬양단 @promisepeople7000",
      "channel": "My Worship",
      "duration": "6:07",
      "tag": "워십·라이브"
    },
    {
      "videoId": "wYCtO55tLiY",
      "title": "[요청] 너의 하나님 여호와가 [스바냐 3:17] MR,  (작곡 & 편곡 & Piano by 최재도)",
      "channel": "최재도 Jaedo Choi 📺",
      "duration": "5:24",
      "tag": "반주·MR"
    }
  ],
  "50-2": [
    {
      "videoId": "Ehs7hb8UDHc",
      "title": "순전한 믿음 - 손경민, 김정희 (원곡- 홍지승)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "fHp3Lc0MS88",
      "title": "순전한 믿음 Pure Faith",
      "channel": "홍지승 Hong Ji Seung - Topic",
      "duration": "4:30",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "WO8GwtyBYKo",
      "title": "순전한 믿음  4부합창 MR( 반주음악)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:36",
      "tag": "반주·MR"
    }
  ],
  "50-3": [
    {
      "videoId": "Pj9FzwjELk4",
      "title": "[악보&찬양] '시선'   김명선 曲, 예수전도단 찬양",
      "channel": "흰구름머무는곳",
      "duration": "4:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "xI920TT1fRY",
      "title": "마커스워십 - 시선 (심종호 인도)",
      "channel": "MARKERS WORSHIP",
      "duration": "5:35",
      "tag": "워십·라이브"
    },
    {
      "videoId": "-vp54oBJcaY",
      "title": "시선 | 반주 시리즈 | MR | Instrumental",
      "channel": "히스노트_His Note",
      "duration": "5:18",
      "tag": "반주·MR"
    }
  ],
  "50-4": [
    {
      "videoId": "A3lx2ttHvTA",
      "title": "여호와 우리 주여 (시편 8편)",
      "channel": "Kang Joong Hyun - Topic",
      "duration": "4:59",
      "tag": "대표 찬양"
    },
    {
      "videoId": "GkkLzqQX7rY",
      "title": "[온누리워십 순모임찬양] 여호와 우리 주여 (시편 8편)",
      "channel": "온누리워십",
      "duration": "5:22",
      "tag": "워십·라이브"
    },
    {
      "videoId": "upNgzdmML1k",
      "title": "[CCM] (반주) 시편 8편 Psalm 8 (인도 : 소진영) - 마커스 (가사자막) Markers (MR - A key)",
      "channel": "Ellie B",
      "duration": "5:31",
      "tag": "반주·MR"
    }
  ],
  "51-1": [
    {
      "videoId": "6DJxuu0jAqY",
      "title": "시편 19편-내 입술의 말과 (PSALM 19)",
      "channel": "The Potter - Topic",
      "duration": "3:57",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Q7onk9QbuIs",
      "title": "[악보&찬양]  '내 입술의 말과(시편19편)   by, 옹기장이 찬양",
      "channel": "흰구름머무는곳",
      "duration": "3:50",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "jifO3zLLfGM",
      "title": "[반주] 시편찬송 15장ㅣ시편 19편 7-14절ㅣ가사 포함",
      "channel": "크리스천 뮤직Christian Music",
      "duration": "4:46",
      "tag": "반주·MR"
    }
  ],
  "51-2": [
    {
      "videoId": "JS1Raap7k-w",
      "title": "아침에 주의 인자하심을 (시편 92편) (원곡: 좋은 씨앗) - 이현우",
      "channel": "이현우 TV / Hyunwoo Lee Official",
      "duration": "4:30",
      "tag": "대표 찬양"
    },
    {
      "videoId": "vqhUZ0DRuuU",
      "title": "아침에 주의 인자하심을 (시편92편) Mercy in Every Morning (Psalm 92)",
      "channel": "좋은씨앗 Good Seed - Topic",
      "duration": "5:14",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "dwHGU-ZxK7Q",
      "title": "아침에 주의 인자하심을 나타내시며 (시편 92편) MR",
      "channel": "QUE Box",
      "duration": "3:52",
      "tag": "반주·MR"
    }
  ],
  "51-3": [
    {
      "videoId": "mSa2snKHiP8",
      "title": "시편 23편",
      "channel": "Jong Ho Park - Topic",
      "duration": "4:27",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Gw_ScsDovtw",
      "title": "시편23편",
      "channel": "Hisplan - Topic",
      "duration": "3:31",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "bM1-Lw04fDA",
      "title": "[반주/가사] 시편23편 (Psalm 23) l 골디 스튜디오",
      "channel": "골디 스튜디오 / GOLDY STUDIO",
      "duration": "2:37",
      "tag": "반주·MR"
    }
  ],
  "52-1": [
    {
      "videoId": "osYWmizhM30",
      "title": "[찬양라이브] 시편 118편 - 블레스 블리스 블루 (CCM | Cover | One take | No tune | 원테이크 | 찬양커버 | 제이어스 | 주는 나의 하나님이시라)",
      "channel": "블블블",
      "duration": "3:21",
      "tag": "대표 찬양"
    },
    {
      "videoId": "lGY29tCwcSw",
      "title": "시편 118편(주는 나의 하나님이시라) Psalm 118(Lord, You are my God) | 제이어스 J-US | Live Worship [BREAKTHROUGH]",
      "channel": "J-US Ministry",
      "duration": "4:59",
      "tag": "워십·라이브"
    },
    {
      "videoId": "gYtdnWZKFZY",
      "title": "[반주/가사] 시편118편 (주는 나의 하나님이시라) - 제이어스 (J-US) 🎤 | MR | Instrumental",
      "channel": "GALPY MUSIC - 갈피 뮤직",
      "duration": "4:54",
      "tag": "반주·MR"
    }
  ],
  "52-2": [
    {
      "videoId": "uodfPXuTXvc",
      "title": "신실하게 진실하게 거룩하게",
      "channel": "ANM - Topic",
      "duration": "3:47",
      "tag": "대표 찬양"
    },
    {
      "videoId": "dzd3uP2XdYU",
      "title": "신실하게 진실하게 (4부성가)",
      "channel": "한국교회예배음악 - Topic",
      "duration": "4:14",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "8HeWoAz4eXs",
      "title": "피아노MR/ 신실하게 진실하게 D Key MR/ With All My Heart With All My Soul Track ㅡ 보컬 솔로를 위한 찬양 반주 (가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:48",
      "tag": "반주·MR"
    }
  ],
  "52-3": [
    {
      "videoId": "bqh_Ht2v1ic",
      "title": "시편40편 (하나님의 음성을)",
      "channel": "Release - Topic",
      "duration": "4:10",
      "tag": "대표 찬양"
    },
    {
      "videoId": "mVRTeab03lk",
      "title": "[CCM COVER] 하나님의 음성을(시편40편) covered by 진진희",
      "channel": "노래하는 교회 언니들 진진희",
      "duration": "4:15",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "QF8LUHFsUOc",
      "title": "하나님의 음성을 (시편40편) 피아노 MR | if I Pray hear The Voice Of God Piano instrumental",
      "channel": "CCM Library",
      "duration": "4:23",
      "tag": "반주·MR"
    }
  ],
  "52-4": [
    {
      "videoId": "6ZN09GOiMM4",
      "title": "실로암 (피아버전) / SILOAM (FIA.Ver) - 피아워십",
      "channel": "F.I.A",
      "duration": "5:44",
      "tag": "대표 찬양"
    },
    {
      "videoId": "dtdUwy2vWhA",
      "title": "F.I.A LIVE WORSHIP - 실로암 (피아버전) / SILOAM (FIA.ver)",
      "channel": "F.I.A",
      "duration": "5:49",
      "tag": "워십·라이브"
    },
    {
      "videoId": "7sbfOJzCMI0",
      "title": "실로암 [ 복음성가 가사 자막 반주 ]",
      "channel": "복음의나팔 TV",
      "duration": "2:31",
      "tag": "반주·MR"
    }
  ],
  "53-1": [
    {
      "videoId": "C3Vr2sVQyfg",
      "title": "심령이 가난한 자는",
      "channel": "찬양하는 사람들 - Topic",
      "duration": "4:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "pRC7SADYBNE",
      "title": "심령이 가난한 자는",
      "channel": "Jeon Yongdae - Topic",
      "duration": "3:53",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "66jZ1pGeZNE",
      "title": "피아노MR / 심령이 가난한 자는 C Key - 보컬 솔로를 위한 찬양MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "3:12",
      "tag": "반주·MR"
    }
  ],
  "53-2": [
    {
      "videoId": "L_dmZgGVIqY",
      "title": "십자가의 길 순교자의 삶 (The Way Of Cross The Life Of Martyr)",
      "channel": "모닝코러스 - Topic",
      "duration": "5:34",
      "tag": "대표 찬양"
    },
    {
      "videoId": "cnjSCs3EhKo",
      "title": "십자가의 길 순교자의 삶",
      "channel": "Park Jin Hee  - Topic",
      "duration": "5:18",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "vL5zP8LPNlg",
      "title": "십자가의 길 순교자의 삶 MR(내 마음에 주를 향한 사랑이) 피아노찬양",
      "channel": "모세 스튜디오[Moses Studio]",
      "duration": "3:45",
      "tag": "반주·MR"
    }
  ],
  "53-3": [
    {
      "videoId": "-CfVHNFCqlI",
      "title": "십자가로 갑니다",
      "channel": "The Potter - Topic",
      "duration": "4:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "aFvrfSlvJvg",
      "title": "십자가로 갑니다 240905 소집회 특송 (엘벧엘 합창단)",
      "channel": "JBCH 전주교회 찬양대",
      "duration": "4:01",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "aD-1g8FnHg8",
      "title": "십자가로 갑니다",
      "channel": "Release - Topic",
      "duration": "4:06",
      "tag": "은혜 찬양"
    }
  ],
  "53-4": [
    {
      "videoId": "VfNjmd-tF7w",
      "title": "[PPT 악보 & CCM] 십자가를 참으신  JESUS HAS ENDURED THE CROSS  -피아워십 F.I.A WORSHIP",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "WEQmBcFMNW8",
      "title": "십자가를 참으신 (피아버전) / JESUS HAS ENDURED THE CROSS (FIA.ver) - 피아워십",
      "channel": "F.I.A",
      "duration": "4:46",
      "tag": "워십·라이브"
    },
    {
      "videoId": "DsVwqVGgIWk",
      "title": "[MR]십자가를 참으신-피아노 반주 mr, 가사 있음 |#어노인팅 ,#ccm ,#피아노반주 ,#mr ,#피아노찬양 , #잔잔한찬양",
      "channel": "송주(songju’s piano)_official",
      "duration": "5:48",
      "tag": "반주·MR"
    }
  ],
  "54-1": [
    {
      "videoId": "evRpnoatNmg",
      "title": "Re;Praise '십자가' | 십자가의 전달자   Preaching the Cross - To. Ministry 투 미니스트리 | Official Video",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "4:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "CyhekZ7yeWQ",
      "title": "십자가의 전달자 / PREACHING THE CROSS - 피아워십",
      "channel": "F.I.A",
      "duration": "4:54",
      "tag": "워십·라이브"
    },
    {
      "videoId": "gZsRCbVmOBw",
      "title": "[찬양반주] 십자가의 전달자 MR 가사 화면",
      "channel": "신금교회 김정윤자매",
      "duration": "4:12",
      "tag": "반주·MR"
    }
  ],
  "54-2": [
    {
      "videoId": "TOpxqABky1w",
      "title": "아름다운 마음들이 모여서 / BEAUTIFUL HEARTS UNITE TOGETHER - 피아워십",
      "channel": "F.I.A",
      "duration": "4:29",
      "tag": "대표 찬양"
    },
    {
      "videoId": "IvIHUEZalwQ",
      "title": "아름다운 마음들이 모여서",
      "channel": "깨돌이와 찬양하는 아이들 - Topic",
      "duration": "1:14",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "mCIQaLIueuA",
      "title": "🎧찬양MRㅣ아름다운 마음들이 모여서ㅣ예람워십ㅣ카트라이더ㅣ엠알ㅣ가사ㅣlyrics videoㅣBeautiful hearts unite together MR",
      "channel": "YBABY와이베이비",
      "duration": "3:06",
      "tag": "반주·MR"
    }
  ],
  "54-3": [
    {
      "videoId": "jTDVBR_pRCI",
      "title": "아무것도 두려워말라 Don't Be Afraid - 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "5:36",
      "tag": "대표 찬양"
    },
    {
      "videoId": "S0IsVcwuyrc",
      "title": "아무것도 두려워 말라 Do Not Fear Anything - 마커스워십 𝑳𝒊𝒗𝒆 𝑪𝒍𝒊𝒑 | A Key",
      "channel": "MARKERS WORSHIP",
      "duration": "6:35",
      "tag": "워십·라이브"
    },
    {
      "videoId": "kXpG4TllJS0",
      "title": "피아노MR/아무것도 두려워 말라 A Key MR/아무것도 두려워 말라 반주 - 보컬 솔로를 위한 피아노 찬양 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "6:00",
      "tag": "반주·MR"
    }
  ],
  "54-4": [
    {
      "videoId": "rLBj7HcqO-c",
      "title": "[WLC2005] 14 아바 아버지 (Official Lyrics)",
      "channel": "ANOINTING",
      "duration": "6:14",
      "tag": "대표 찬양"
    },
    {
      "videoId": "i5Yaeme3YHw",
      "title": "아바 아버지",
      "channel": "Various Artists - Topic",
      "duration": "3:33",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "jiY9Vs8QlcE",
      "title": "아바 아버지 (멜로디ver.) - Abba Father/ CCM 피아노 반주 악보는 헤븐피아노",
      "channel": "헤븐피아노_HeavenPiano",
      "duration": "4:24",
      "tag": "반주·MR"
    }
  ],
  "55-1": [
    {
      "videoId": "i4zOSFhn1wU",
      "title": "#110 아버지 당신의 마음이 있는 곳에 나의 마음이 있기를 원해요 - Father Where your heart is I want to have my heart.",
      "channel": "WORSHIP ALWAYS",
      "duration": "4:22",
      "tag": "대표 찬양"
    },
    {
      "videoId": "S39NLmp3zDw",
      "title": "아버지 당신의 마음이",
      "channel": "즐노소",
      "duration": "4:22",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "bS39FD6IRuQ",
      "title": "【Best CCM MR】 하나님 아버지의 마음(부제 : 아버지 당신의 마음이)  C key  /  보컬, 피아노, 기타, 드럼 반주용 MR",
      "channel": "달란둥이TV",
      "duration": "4:08",
      "tag": "반주·MR"
    }
  ],
  "55-2": [
    {
      "videoId": "vGHN_fQ3NeI",
      "title": "[Official Audio] 아버지 집으로 | L.T.E.WORSHIP",
      "channel": "카이오스 CAIOS KOREA",
      "duration": "4:50",
      "tag": "대표 찬양"
    },
    {
      "videoId": "sM8KvuJBiRY",
      "title": "04_아버지 집으로 (유은성 3집)",
      "channel": "CCMHUB Official",
      "duration": "4:17",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "JyhhWRsoQ_Q",
      "title": "[생활성가]아버지 집으로 갑니다-EUM PIANO / 가톨릭피아노/ 가톨릭성가/ 가톨릭/Catholic music/ Catholic piano",
      "channel": "EUM PIANO",
      "duration": "4:42",
      "tag": "반주·MR"
    }
  ],
  "55-3": [
    {
      "videoId": "Zlk40ya20ww",
      "title": "아침 안개 눈 앞가리듯",
      "channel": "Various Artists - Topic",
      "duration": "4:25",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ONRVATuy1Xk",
      "title": "내가 너를 굳세게 붙들고 있단다/ 아침 안개 눈 앞 가리듯-김성은 사, 이유정 곡/위로의 찬양",
      "channel": "노래하는 기린",
      "duration": "3:54",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "JcZv1bk8K6c",
      "title": "[praise along] 함께 찬양해요 l 아침안개 눈앞 가리듯 (언제나 주님께 감사해), 피아노 반주, 가사 있음",
      "channel": "Pianist J.E.Y",
      "duration": "2:13",
      "tag": "반주·MR"
    }
  ],
  "55-4": [
    {
      "videoId": "7M_6H-lmFjk",
      "title": "야베스의 기도",
      "channel": "예수찬양 CCM - Topic",
      "duration": "4:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "G7lM_G7fxjg",
      "title": "야베스의 기도",
      "channel": "Release - Topic",
      "duration": "4:32",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "0eaGgCoC5js",
      "title": "야베스의 기도 피아노 & 첼로 연주곡 CCM 반주 찬양 (The Prayer of Jabez Piano & Cello Instrumental Music)",
      "channel": "Harry's World",
      "duration": "3:59",
      "tag": "반주·MR"
    }
  ],
  "56-1": [
    {
      "videoId": "Zd71xxH4TB8",
      "title": "야베스의 기도 작사/곡 설경욱",
      "channel": "Release - Topic",
      "duration": "4:57",
      "tag": "대표 찬양"
    },
    {
      "videoId": "TQ8BPvnc1NY",
      "title": "야베스의 기도 (내가 엄마 품 속에서)",
      "channel": "Heart Repair Shop - Topic",
      "duration": "3:35",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "o5c4yxk5wic",
      "title": "내가 엄마 품 속에서 (야베스의 기도) 설경욱 작사/곡 [복음성가 피아노연주곡]",
      "channel": "리빙 올리브",
      "duration": "4:55",
      "tag": "반주·MR"
    }
  ],
  "56-2": [
    {
      "videoId": "HlPUoqfypGc",
      "title": "약할때 강함 되시네",
      "channel": "회복21 (RECOVERY21) - Topic",
      "duration": "4:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "uLged4OnBPM",
      "title": "24 약할 때 강함되시네(Official Lyrics) | WLC2006",
      "channel": "ANOINTING",
      "duration": "4:37",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "ZJkXCbJysME",
      "title": "피아노MR/약할 때 강함 되시네(예수 어린양) F Key MR/You are My All in All MR - 보컬 솔로를 위한 피아노 찬양 MR(가사자막/Lyrics)",
      "channel": "Worship Flow 워십플로우",
      "duration": "3:36",
      "tag": "반주·MR"
    }
  ],
  "56-3": [
    {
      "videoId": "GUwg__5ERRg",
      "title": "약한 나로 강하게 (What the Lord has done in me)",
      "channel": "CBS - Topic",
      "duration": "4:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "A8ZM3laW_Kk",
      "title": "약한 나로 강하게",
      "channel": "Phil Dave, 정호규, JINO, 소림 - Topic",
      "duration": "3:11",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "NW33mP9rYXM",
      "title": "피아노MR/약한 나로 강하게 C Key MR / What the Lord Has Done in Me 반주 - 보컬 솔로를 위한 피아노 찬양 MR(가사자막/lyrics)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:06",
      "tag": "반주·MR"
    }
  ],
  "56-4": [
    {
      "videoId": "oIaLcyqW09E",
      "title": "15 어떤 말로도 (Official Lyrics) | 어노인팅 5집",
      "channel": "ANOINTING",
      "duration": "4:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "eSPnzN37Phk",
      "title": "어떤 말로도(No Words) - 어노인팅(Anointing) CCM/Lyrics/찬양/가사",
      "channel": "DailyHaul",
      "duration": "4:49",
      "tag": "워십·라이브"
    },
    {
      "videoId": "3TvzrPIQLUo",
      "title": "[어노인팅 MR] 311 어떤 말로도(Inst) [예수님찬양 새찬양]",
      "channel": "한결쌤TV",
      "duration": "4:49",
      "tag": "반주·MR"
    }
  ],
  "57-1": [
    {
      "videoId": "TeR4vXqUn0c",
      "title": "여호와 이스라엘의 구원자",
      "channel": "ANM - Topic",
      "duration": "4:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "f8ujzQ4IfPU",
      "title": "여호와 이스라엘의 구원자",
      "channel": "Release - Topic",
      "duration": "4:07",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "9emtuhe-P20",
      "title": "여호와 이스라엘의 구원자 (Instrumental)",
      "channel": "ANM - Topic",
      "duration": "4:10",
      "tag": "반주·MR"
    }
  ],
  "57-2": [
    {
      "videoId": "UpJsoogkaQw",
      "title": "얼마나 아프셨나",
      "channel": "CCM찬양 - Topic",
      "duration": "2:09",
      "tag": "대표 찬양"
    },
    {
      "videoId": "G3saJ27GFSw",
      "title": "614장 얼마나 아프셨나",
      "channel": "새 찬송가 - Topic",
      "duration": "3:24",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Sz9bi7Jz6kU",
      "title": "얼마나 아프셨나 (mr)가사포함",
      "channel": "문영희(새 희망)",
      "duration": "2:53",
      "tag": "반주·MR"
    }
  ],
  "57-3": [
    {
      "videoId": "2TZC4husVKA",
      "title": "에클레시아여 영원히",
      "channel": "주리 - Topic",
      "duration": "4:17",
      "tag": "대표 찬양"
    },
    {
      "videoId": "8x3EIp7nvfw",
      "title": "[CCM 커버] 에클레시아여 영원히 Cover by Sound of PRAISE(중창Ver.)",
      "channel": "사오프 Sound of PRAISE",
      "duration": "4:24",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "FZe44R2eSN0",
      "title": "🎈에클레시아여 영원히/복음 성가👌Karaoke ,노래방, 악보.가사 🤷‍♂️MR ,songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "4:16",
      "tag": "반주·MR"
    }
  ],
  "57-4": [
    {
      "videoId": "m-wG7teYuz8",
      "title": "염려하지 말라 -  손경민, 김정희 (원곡-지선)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "5:20",
      "tag": "대표 찬양"
    },
    {
      "videoId": "CWM7iCY2Sf8",
      "title": "염려하지 말라 -지선",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "5:10",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Ol7c6pMJ4yY",
      "title": "염려하지 말라 4부합창MR (반주음악) -손경민 성가곡집",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "5:21",
      "tag": "반주·MR"
    }
  ],
  "58-1": [
    {
      "videoId": "juaIMjHm5Iw",
      "title": "09.여호와 나의 목자/10.주와 같이 길 가는 것 (Official Lyrics) | 어노인팅예배캠프2013",
      "channel": "ANOINTING",
      "duration": "7:00",
      "tag": "대표 찬양"
    },
    {
      "videoId": "UqtdZcccKkE",
      "title": "여호와 나의 목자",
      "channel": "Five Sense - Topic",
      "duration": "4:20",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "if78nFD1byo",
      "title": "여호와 나의 목자, 미가엘반주",
      "channel": "예수님닮기",
      "duration": "2:51",
      "tag": "반주·MR"
    }
  ],
  "58-2": [
    {
      "videoId": "WBbJ_Q63XAA",
      "title": "03.여호와께 감사하라 (Official Lyrics)| 어노인팅예배캠프2013",
      "channel": "ANOINTING",
      "duration": "4:19",
      "tag": "대표 찬양"
    },
    {
      "videoId": "5wOcsRn0Bgs",
      "title": "여호와께 감사하라",
      "channel": "믿음의 사람들 - Topic",
      "duration": "4:59",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "yRxyQoN0qac",
      "title": "🎈여호와께 감사하라/복음성가*찬송가👌Karaoke ,노래방, 악보.가사 🤷‍♂️MR ,songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "4:13",
      "tag": "반주·MR"
    }
  ],
  "58-3": [
    {
      "videoId": "nmRHui3D6js",
      "title": "여호와 닛시 by 시와그림",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "vA_l8plBl_4",
      "title": "[악보/가사] 여호와 닛시 - 제이어스",
      "channel": "muu'praiz",
      "duration": "4:34",
      "tag": "워십·라이브"
    },
    {
      "videoId": "bBQMfJOagEE",
      "title": "[샬롬 My Dear] 여호와 닛시_제이어스 Ver. MR (가사 포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "5:21",
      "tag": "반주·MR"
    }
  ],
  "59-1": [
    {
      "videoId": "Xs1g4XLEX-Y",
      "title": "여호와의 유월절 인터콥 찬양팀",
      "channel": "한국메트로 (metropcs)",
      "duration": "7:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ljqaWy3f5GE",
      "title": "[악보&찬양]  '여호와의 유월절'  (조영준 曲, 시와그림 찬양)",
      "channel": "흰구름머무는곳",
      "duration": "5:48",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "uQxLPcQ6hvY",
      "title": "여호와의 유월절(지극히 높은 주님의) - 헤븐피아노 실전 반주악보 4집 수록곡/ 시와그림 CCM 반주",
      "channel": "헤븐피아노_HeavenPiano",
      "duration": "4:03",
      "tag": "반주·MR"
    }
  ],
  "59-2": [
    {
      "videoId": "x1GnSdiPHTA",
      "title": "[Praise] 영원한 사귐으로 / 찬양커버 / CCM cover by Eun Young Lim",
      "channel": "With Jane",
      "duration": "5:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "fbv6DVPJfMA",
      "title": "영원한 사귐으로(어노인팅)  - 리뉴얼워십(Renewal Worship)",
      "channel": "리뉴얼워십(RenewalWorship)",
      "duration": "4:58",
      "tag": "워십·라이브"
    },
    {
      "videoId": "lXIyOYvKF6Y",
      "title": "[MR] 영원한 사귐으로 (Into Eternal Fellowship), 어노인팅 11집 / C Key 피아노 반주",
      "channel": "지니고피아노샾 JiniGOpiano#",
      "duration": "5:12",
      "tag": "반주·MR"
    }
  ],
  "59-3": [
    {
      "videoId": "ggXXXkdh08Y",
      "title": "영원한 생명의 주님",
      "channel": "찬양의 열매 - Topic",
      "duration": "3:46",
      "tag": "대표 찬양"
    },
    {
      "videoId": "qe_ZFX9osUI",
      "title": "영원한 생명의 주님 (Through It All)",
      "channel": "찬양인도자학교 - Topic",
      "duration": "5:53",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "HB3pd_llAIc",
      "title": "영원한 생명의 주님MR",
      "channel": "이주영",
      "duration": "6:14",
      "tag": "반주·MR"
    }
  ],
  "59-4": [
    {
      "videoId": "HHupVXtnjRs",
      "title": "06_나는 예배자입니다 / 소원 (Official Lyrics) | 어노인팅예배캠프2016",
      "channel": "ANOINTING",
      "duration": "7:36",
      "tag": "대표 찬양"
    },
    {
      "videoId": "BDlYlHyx9c8",
      "title": "「예배자 (아무도 예배하지 않는) / 두 번 듣기」 *covered by 달밤찬양🌙",
      "channel": "달밤찬양",
      "duration": "5:40",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "mV1wLA8k_Tc",
      "title": "[CCM MR] 나는 예배자입니다 | F코드 | 가사포함",
      "channel": "피아노 프레이즈_Piano Praise",
      "duration": "3:04",
      "tag": "반주·MR"
    }
  ],
  "60-1": [
    {
      "videoId": "R2DxPXAjGFY",
      "title": "05. 예배합니다, 기도합니다 (Official) | I WORSHIP, I PRAY | F.I.A WORSHIP",
      "channel": "F.I.A",
      "duration": "4:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "3tS9GKBdqvU",
      "title": "05 예배합니다(Official Lyrics) | WLC2006",
      "channel": "ANOINTING",
      "duration": "6:36",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "49vbDIn4I7U",
      "title": "피아노MR / 예배합니다 D Key /I Will Worship You MR - 여자 보컬 솔로를 위한 피아노 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:36",
      "tag": "반주·MR"
    }
  ],
  "60-2": [
    {
      "videoId": "ybhZP-yRBFs",
      "title": "예수 가장 귀한 그이름 (Feat. 윤미나)",
      "channel": "Trinity - Topic",
      "duration": "4:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "KD80atWHqcQ",
      "title": "예수 가장 귀한 그 이름",
      "channel": "남궁송옥 NamgungSongOk Official",
      "duration": "3:29",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "0NYDA6ygalo",
      "title": "예수 가장 귀한 그이름 피아노 반주",
      "channel": "Jin_Piano",
      "duration": "2:23",
      "tag": "반주·MR"
    }
  ],
  "60-3": [
    {
      "videoId": "IDgjv3ljgIA",
      "title": "예배하는 이에게",
      "channel": "심정선 - Topic",
      "duration": "5:19",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Xb6gA1sbf34",
      "title": "예배하는 이에게 (To The Woshiper)",
      "channel": "김윤진 (KIM YUN JIN) - Topic",
      "duration": "2:51",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "4WBXRHaz45Q",
      "title": "[찬양 MR] 예배하는 이에게(To The Worshiper) / 반주 : 피움",
      "channel": "피움찬양",
      "duration": "5:14",
      "tag": "반주·MR"
    }
  ],
  "60-4": [
    {
      "videoId": "8hlbNVzfx5Q",
      "title": "예수 구원자 Jesus the Savior | 제이어스 J-US | Live Worship [Born Again]",
      "channel": "J-US Ministry",
      "duration": "5:27",
      "tag": "대표 찬양"
    },
    {
      "videoId": "bJItBb7A5NQ",
      "title": "예수 구원자 Jesus the Savior - 제이어스/J-US (찬양, CCM, 한국찬양, Korean Worship, 찬양듣기)",
      "channel": "ONLY BY FAITH",
      "duration": "4:33",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ibqlunXQlhk",
      "title": "Ccm반주영상 제이어스 - 예수 구원자. 정토리",
      "channel": "토리Jeong",
      "duration": "5:32",
      "tag": "반주·MR"
    }
  ],
  "61-1": [
    {
      "videoId": "4v0oHeJ8-2k",
      "title": "예수, 늘 함께 하시네 - 마커스워십 (Official) | Jesus, always with me",
      "channel": "MARKERS WORSHIP",
      "duration": "5:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "exUHDdnePXw",
      "title": "「예수 늘 함께 하시네 / 마커스워십」 *covered by 달밤찬양🌙",
      "channel": "달밤찬양",
      "duration": "3:43",
      "tag": "워십·라이브"
    },
    {
      "videoId": "sHUy_3bScZw",
      "title": "[찬양MR] 예수 늘 함께 하시네(마커스) D Key/예수 늘 함께 하시네 반주  (가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:08",
      "tag": "반주·MR"
    }
  ],
  "61-2": [
    {
      "videoId": "9hEr73nVxzk",
      "title": "예수 사랑해요 | 그 시절 은혜로 불렀던 경배와찬양 | 추억의 CCM 커버 찬양 | 예수님닮기",
      "channel": "예수님닮기",
      "duration": "3:03",
      "tag": "대표 찬양"
    },
    {
      "videoId": "29CNlm4xGWA",
      "title": "예수 사랑해요",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "2:57",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "sjpEQuj6tm8",
      "title": "예수 사랑해요 CCM 피아노 반주법",
      "channel": "반주하는 Samuel Park",
      "duration": "2:04",
      "tag": "반주·MR"
    }
  ],
  "61-3": [
    {
      "videoId": "iD8CaznuTNM",
      "title": "예수 믿으세요",
      "channel": "Release - Topic",
      "duration": "4:24",
      "tag": "대표 찬양"
    },
    {
      "videoId": "2t-dSCynxwQ",
      "title": "F.I.A LIVE WORSHIP - 예수 믿으세요 (피아버전) / BELIEVE IN JESUS (FIA.ver)",
      "channel": "F.I.A",
      "duration": "5:22",
      "tag": "워십·라이브"
    },
    {
      "videoId": "wHh1A8pf1HM",
      "title": "[찬양MR] 예수 믿으세요 (청춘찬양단)",
      "channel": "하늘소리",
      "duration": "4:13",
      "tag": "반주·MR"
    }
  ],
  "61-4": [
    {
      "videoId": "jTaefUNZ3-s",
      "title": "예수 열방의 소망",
      "channel": "예수전도단 캠퍼스워십 - Topic",
      "duration": "5:26",
      "tag": "대표 찬양"
    },
    {
      "videoId": "aCAyftWOCzw",
      "title": "11 예수 열방의 소망 (Official Lyrics) | 어노인팅 7집",
      "channel": "ANOINTING",
      "duration": "5:34",
      "tag": "워십·라이브"
    },
    {
      "videoId": "74C49eg_cHE",
      "title": "예수 열방의 소망 Hope Of The Nations MR/INST ㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "5:03",
      "tag": "반주·MR"
    }
  ],
  "62-1": [
    {
      "videoId": "Qjae3ncCfWY",
      "title": "예수 우리 왕이여",
      "channel": "CCM for Choir - Topic",
      "duration": "3:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "WTq9BTCpWAg",
      "title": "38장_예수 우리왕이여",
      "channel": "CTS - Topic",
      "duration": "2:44",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "e6D5T7pR3Ng",
      "title": "[MR] 예수 우리 왕이여 MR l by 아이노스 ㅣ고음질반주ㅣ멜로디 제거ㅣ가사포함",
      "channel": "아이노스 (Ainos)",
      "duration": "3:14",
      "tag": "반주·MR"
    }
  ],
  "62-2": [
    {
      "videoId": "bBsVACE3tkQ",
      "title": "10 예수 우리들의 밝은 빛 (Official Video)  | 어노인팅예배캠프 2021 - Ch.2",
      "channel": "ANOINTING",
      "duration": "7:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "IZ04tP76iTA",
      "title": "예수 우리들의 밝은 빛",
      "channel": "Park Sang Gyu - Topic",
      "duration": "5:57",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "AO2oaYYLi2c",
      "title": "[MR] 예수 우리들의 밝은 빛 / G key / PPT 배경, 가사 포함 /광고없음",
      "channel": "PIANO CONG_피아노 콩",
      "duration": "6:06",
      "tag": "반주·MR"
    }
  ],
  "62-3": [
    {
      "videoId": "T7Srvb0NQrg",
      "title": "18 예수 이름이 온 땅에 (Official Lyrics) | 어노인팅예배캠프2014",
      "channel": "ANOINTING",
      "duration": "4:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "7UbpzxNLT98",
      "title": "18 예수 이름이 온땅에 (Official) | 어노인팅예배캠프2014",
      "channel": "ANOINTING",
      "duration": "4:45",
      "tag": "워십·라이브"
    },
    {
      "videoId": "0i5rEtiFgPs",
      "title": "11_예수 이름이 온 땅에(MR+Chord) | 어노인팅 14집",
      "channel": "ANOINTING",
      "duration": "5:08",
      "tag": "반주·MR"
    }
  ],
  "62-4": [
    {
      "videoId": "AN1RCKGID0U",
      "title": "10 예수 주 승리하심 찬양해 (Official Lyrics) | 어노인팅 4집",
      "channel": "ANOINTING",
      "duration": "4:43",
      "tag": "대표 찬양"
    },
    {
      "videoId": "UjaOooiZSRQ",
      "title": "예수 주 승리하심 찬양해 | Jesus we celebrate Your victory(Live) | J-PEOPLE Worship",
      "channel": "제이피플워십",
      "duration": "4:32",
      "tag": "워십·라이브"
    },
    {
      "videoId": "L2vNUlo-6EU",
      "title": "[CCM ON] 예수 주 승리하심 찬양해(반주)",
      "channel": "YesuDream CCMON",
      "duration": "3:19",
      "tag": "반주·MR"
    }
  ],
  "63-1": [
    {
      "videoId": "N_AE4bkhwh8",
      "title": "09 예수 피밖에 / 10 주의 보혈 능력 있도다 (Official Lyrics) | 어노인팅 7집",
      "channel": "ANOINTING",
      "duration": "8:12",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Lp1p7P0YMic",
      "title": "09_예수 피밖에 / 10_죄에서 자유를(후렴) (Official) | 어노인팅 7집",
      "channel": "ANOINTING",
      "duration": "8:21",
      "tag": "워십·라이브"
    },
    {
      "videoId": "r046SDSQBLc",
      "title": "리빌드워십 - 예수피밖에 (보혈 세상의 모든) INST MR BGM 반주",
      "channel": "REBUILD WORSHIP ccm INST",
      "duration": "5:31",
      "tag": "반주·MR"
    }
  ],
  "63-2": [
    {
      "videoId": "cX09RRyhVns",
      "title": "예수 하나님의 공의 / THIS KINGDOM - 피아워십",
      "channel": "F.I.A",
      "duration": "6:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ux3khd_mqcE",
      "title": "[찬양 연습]다니엘기도회 · 2026 · 20일차 | 예수 하나님의 공의 - D Key | 원곡 싱크 악보",
      "channel": "자몽워십 Xamong Worship",
      "duration": "5:54",
      "tag": "워십·라이브"
    },
    {
      "videoId": "dq9ecRN2EgM",
      "title": "\"예수 하나님의 공의' 남자 D키 - 특송을 위한 MR버전 / #예수하나님의공의 #d키찬양 #남자특송곡 #찬양특송 #찬양MR #예수하나님의공의MR",
      "channel": "찬양 더하기_Grace Notes",
      "duration": "5:10",
      "tag": "반주·MR"
    }
  ],
  "63-3": [
    {
      "videoId": "czzQBtGzN-E",
      "title": "09 예수님 그의 희생 기억할 때 (Official Lyrics) | 어노인팅 6집",
      "channel": "ANOINTING",
      "duration": "5:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "E5nvWPGMqqw",
      "title": "예수님 그의 희생 기억할때 Once Again | 제이어스 J-US | Official Lyric Video [The Beginning]",
      "channel": "J-US Ministry",
      "duration": "5:10",
      "tag": "워십·라이브"
    },
    {
      "videoId": "2KwS-PB_wBk",
      "title": "예수님 그의 희생 기억할 때 (Gospel R&B Cover) | 보컬, 베이스, 드럼, 기타, 키보드 MR 트랙 포함",
      "channel": "DJesus 디제이 지저스",
      "duration": "4:47",
      "tag": "반주·MR"
    }
  ],
  "63-4": [
    {
      "videoId": "rOgD2J4rEZo",
      "title": "지미선 - 예수님처럼 (Official Video)",
      "channel": "지미선 | JIMISUN",
      "duration": "5:15",
      "tag": "대표 찬양"
    },
    {
      "videoId": "QvSe26Wdj60",
      "title": "예수님 처럼",
      "channel": "송승현 - Topic",
      "duration": "4:59",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "0mf4A_GUh-c",
      "title": "지미선 - 예수님처럼 (Official Instrumental)",
      "channel": "지미선 | JIMISUN",
      "duration": "5:19",
      "tag": "반주·MR"
    }
  ],
  "64-1": [
    {
      "videoId": "Xa7x9WLHuzA",
      "title": "예수보다 더 큰 사랑 (Live)",
      "channel": "GIFTED - Topic",
      "duration": "4:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "iJUdr0ILqtc",
      "title": "예수보다 더 큰 사랑",
      "channel": "Bridge Impact - Topic",
      "duration": "4:31",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "IFRgrVW9_VE",
      "title": "예수보다 더 큰 사랑 MR ㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "4:43",
      "tag": "반주·MR"
    }
  ],
  "64-2": [
    {
      "videoId": "U2mb_RvsxqU",
      "title": "[예수전도단 화요모임] 예수 안에 소망 있네 (Official Video)｜MERRY CHRISTMAS",
      "channel": "예수전도단 화요모임 YWAM Worship Korea",
      "duration": "5:27",
      "tag": "대표 찬양"
    },
    {
      "videoId": "zFGyoYp495A",
      "title": "[악보&찬양] '예수 안에 소망 있네'   어노인팅 찬양",
      "channel": "흰구름머무는곳",
      "duration": "5:05",
      "tag": "워십·라이브"
    },
    {
      "videoId": "eO52YvTv2Uk",
      "title": "예수 안에 소망 있네 Piano MR",
      "channel": "페이스 피아노 (FAITH PIANO)",
      "duration": "3:14",
      "tag": "반주·MR"
    }
  ],
  "64-3": [
    {
      "videoId": "5wXH53qIv4o",
      "title": "예수 예수/김도현」매일 찬양🎹",
      "channel": "나영환 Noah Official",
      "duration": "4:24",
      "tag": "대표 찬양"
    },
    {
      "videoId": "XFGml-3WmCQ",
      "title": "김도현  ㅡ 예수 예수",
      "channel": "나의찬양 내노래",
      "duration": "4:27",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "TKMTRitdLu8",
      "title": "[반주/가사] 예수 예수 | 슬픈 마음 있는 자 - 김도현 | Instrumental | MR",
      "channel": "GALPY MUSIC - 갈피 뮤직",
      "duration": "4:04",
      "tag": "반주·MR"
    }
  ],
  "65-1": [
    {
      "videoId": "beorIb7qOuY",
      "title": "예수의 이름으로 나는 일어서리라",
      "channel": "Release - Topic",
      "duration": "2:54",
      "tag": "대표 찬양"
    },
    {
      "videoId": "_Zewe4O3izs",
      "title": "예수의 이름으로",
      "channel": "Release - Topic",
      "duration": "2:57",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "5fESGNF77-w",
      "title": "89장 예수의 이름으로 피아노반주 MR [밀라노한마음교회찬양집 찬양의제사드리며] [Harpiano]",
      "channel": "Harpiano",
      "duration": "2:05",
      "tag": "반주·MR"
    }
  ],
  "65-2": [
    {
      "videoId": "biti29ATGnc",
      "title": "예수 피를 힘입어",
      "channel": "신승희 - Topic",
      "duration": "4:33",
      "tag": "대표 찬양"
    },
    {
      "videoId": "pjc-gqcAlPg",
      "title": "[CCM 커버&화음]예수 피를 힘입어(어노인팅) - Cover by To.Ministry",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "5:29",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ahSXm7LIKXU",
      "title": "피아노MR / 예수 피를 힘입어(어노인팅) G Key / 주의 보좌로 나아갈 때에 반주 - 보컬 솔로를 위한 피아노 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:40",
      "tag": "반주·MR"
    }
  ],
  "65-3": [
    {
      "videoId": "xmnqyCRBCGI",
      "title": "393장_오 신실하신 주",
      "channel": "CTS - Topic",
      "duration": "4:32",
      "tag": "대표 찬양"
    },
    {
      "videoId": "AVPjPl719mY",
      "title": "오 신실하신 주 (피아버전) / OH FAITHFUL LORD (FIA.Ver) - 피아워십",
      "channel": "F.I.A",
      "duration": "5:42",
      "tag": "워십·라이브"
    },
    {
      "videoId": "zXy55sZLRTQ",
      "title": "피아노MR/오 신실하신 주 C Key MR/Great is Thy Faithfulness MR ㅡ 보컬 솔로를 위한 찬양 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:39",
      "tag": "반주·MR"
    }
  ],
  "65-4": [
    {
      "videoId": "zvrAdnhi1xA",
      "title": "01 오늘 이 곳에 계신 성령님 (Official Lyrics) | 어노인팅예배캠프2017",
      "channel": "ANOINTING",
      "duration": "5:25",
      "tag": "대표 찬양"
    },
    {
      "videoId": "xTsZz-Aj8-8",
      "title": "01 오늘 이 곳에 계신 성령님 (Official) | 어노인팅예배캠프2017",
      "channel": "ANOINTING",
      "duration": "5:31",
      "tag": "워십·라이브"
    },
    {
      "videoId": "kBrr_6wfXWg",
      "title": "[어노인팅 예배캠프 2017★MR] 01 오늘 이곳에 계신 성령님",
      "channel": "ANOINTING",
      "duration": "5:25",
      "tag": "반주·MR"
    }
  ],
  "66-1": [
    {
      "videoId": "gsJpYHRiPqs",
      "title": "10 은보다 더 귀하신 주, 오 주여 나의 마음이 (official) | 어노인팅예배캠프2015",
      "channel": "ANOINTING",
      "duration": "6:44",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Lz2gemmFM9w",
      "title": "오 주여 나의 마음이 (Live)",
      "channel": "사랑의교회 - Topic",
      "duration": "3:45",
      "tag": "워십·라이브"
    },
    {
      "videoId": "MIslv4sKzv0",
      "title": "[Inst][반주MR/가사] 오 주여 나의마음이|시편57편|My Heart Is Steadfast|special worship|수요찬양 [Always On Worship ver.]",
      "channel": "수요찬양예배 여의도순복음교회",
      "duration": "5:12",
      "tag": "반주·MR"
    }
  ],
  "66-2": [
    {
      "videoId": "gfNH21Q9tOk",
      "title": "오직 예수뿐이네 - 마커스워십 (Official) | Only Jesus",
      "channel": "MARKERS WORSHIP",
      "duration": "5:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "9TM6Xqd3Iw4",
      "title": "[PPT 악보 & CCM] 오직 예수 뿐이네(Only Jesus)- 마커스워십 MARKERS WORSHIP",
      "channel": "찬양하라 내 영혼아",
      "duration": "6:14",
      "tag": "워십·라이브"
    },
    {
      "videoId": "HsUnsyAxXXE",
      "title": "피아노MR / 오직 예수 뿐이네(마커스) D Key / 은혜 아니면 살아갈 수가 없네 반주  - 보컬 솔로를 위한 피아노 찬양 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:09",
      "tag": "반주·MR"
    }
  ],
  "66-3": [
    {
      "videoId": "wtpAIZXtLws",
      "title": "03 오직 예수 (official) | 어노인팅예배캠프2024",
      "channel": "ANOINTING",
      "duration": "5:03",
      "tag": "대표 찬양"
    },
    {
      "videoId": "aH28jaCoPe8",
      "title": "오직예수",
      "channel": "Kim Myoung Shik - Topic",
      "duration": "3:53",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "SeNwccC343s",
      "title": "오직 예수 (MR) - 김명식 Ver. Inst. | 가사포함 (Lyric) | A Key",
      "channel": "왕같은제사장교회 Royalpriesthood",
      "duration": "3:55",
      "tag": "반주·MR"
    }
  ],
  "66-4": [
    {
      "videoId": "YpFMx1Q8HkI",
      "title": "04 온 땅과 만민들아 (Official Lyrics) | 어노인팅 3집",
      "channel": "ANOINTING",
      "duration": "3:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "g9Y-cc0RLIA",
      "title": "온 땅과 만민들아",
      "channel": "BROWN WORSHIP - Topic",
      "duration": "3:01",
      "tag": "워십·라이브"
    },
    {
      "videoId": "joX3xgaZV9w",
      "title": "온땅과 만민들아 mr",
      "channel": "부계정",
      "duration": "3:26",
      "tag": "반주·MR"
    }
  ],
  "67-1": [
    {
      "videoId": "hJYVU0LtLo8",
      "title": "모리아워십 오늘을 살게하는",
      "channel": "찬양콘티",
      "duration": "5:44",
      "tag": "대표 찬양"
    },
    {
      "videoId": "SbsckFzhrQQ",
      "title": "[악보&찬양]  '오늘을 살게하는'   (이혁진 曲, 모리아워십)",
      "channel": "흰구름머무는곳",
      "duration": "5:45",
      "tag": "워십·라이브"
    },
    {
      "videoId": "YnhOxrOMoOk",
      "title": "오늘을 살게하는 A (MR) | Team. RHEMA",
      "channel": "신동탄 지구촌교회 찬양",
      "duration": "3:33",
      "tag": "반주·MR"
    }
  ],
  "67-2": [
    {
      "videoId": "JOekVvmcm1o",
      "title": "온 땅의 주인",
      "channel": "Hisplan - Topic",
      "duration": "5:22",
      "tag": "대표 찬양"
    },
    {
      "videoId": "To9WjSWeDB0",
      "title": "온 땅의 주인 - 마커스워십 | 심종호 인도 | Who am I",
      "channel": "MARKERS WORSHIP",
      "duration": "6:15",
      "tag": "워십·라이브"
    },
    {
      "videoId": "jeK82KDwIh4",
      "title": "[CCM반주] 온 땅의 주인 MR | Lyric Video | 패이스워십 | FAITH WORSHIP",
      "channel": "FAITH WORSHIP",
      "duration": "4:25",
      "tag": "반주·MR"
    }
  ],
  "67-3": [
    {
      "videoId": "sys94M4qSoc",
      "title": "15 온전케 되리(Official Lyrics) | WLC2004",
      "channel": "ANOINTING",
      "duration": "6:21",
      "tag": "대표 찬양"
    },
    {
      "videoId": "RYKbLpBFeTg",
      "title": "온전케되리 (주앞에나와)",
      "channel": "Classic Choir  - Topic",
      "duration": "5:18",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "tH2eLrE0FUQ",
      "title": "[셀루랄라] 온전케 되리 MR / A key",
      "channel": "셀루랄라",
      "duration": "4:38",
      "tag": "반주·MR"
    }
  ],
  "68-1": [
    {
      "videoId": "TQZd9LexkNk",
      "title": "[찬양 연습]다니엘기도회 · 2026 · 5일차 | 왕의 왕 주의 주 - G Key | 원곡 싱크 악보",
      "channel": "자몽워십 Xamong Worship",
      "duration": "3:57",
      "tag": "대표 찬양"
    },
    {
      "videoId": "92UF8xi5e7g",
      "title": "생명 주께 있네 + 왕의 왕 주의 주  (피아버전) - 피아워십",
      "channel": "F.I.A",
      "duration": "5:16",
      "tag": "워십·라이브"
    },
    {
      "videoId": "AIwhlR7yVfg",
      "title": "[진짜반주] 왕의 왕 주의 주 (Lord of Lords King of Kings) | 반주악보 포함 | 삐른찬양에서 프로처럼 애드립하기 | CCM 건반, 예배반주 따라하기",
      "channel": "은성피아노 | SILVER PIANO",
      "duration": "3:06",
      "tag": "반주·MR"
    }
  ],
  "68-2": [
    {
      "videoId": "cjTWLRGpTuE",
      "title": "왕 되신 주께 감사하세 / FOREVER - 피아워십",
      "channel": "F.I.A",
      "duration": "4:15",
      "tag": "대표 찬양"
    },
    {
      "videoId": "iNb7D5W4gyA",
      "title": "왕 되신 주께 감사하세 (송은정) | 사랑의교회 할렐루야찬양대 | 하나님의 시선 7집",
      "channel": "교회합창의 모든 것 AABSCH",
      "duration": "2:33",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "zCvwnbOMhIs",
      "title": "왕 되신 주께 감사하세(Forever) CCM 피아노 반주법",
      "channel": "반주하는 Samuel Park",
      "duration": "2:48",
      "tag": "반주·MR"
    }
  ],
  "68-3": [
    {
      "videoId": "7-47NxeEjWE",
      "title": "왕이 오신다",
      "channel": "Poetry & Paintings - Topic",
      "duration": "5:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "OzsaNO3p-tQ",
      "title": "[중앙아트] 영광의 혼성 3부 찬양곡집 Vol. 1 11. 왕이 오신다 - 합창(VOCAL)",
      "channel": "중앙아트TV",
      "duration": "2:35",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Tf890QFaK6Y",
      "title": "[CCM ON] 왕이 오신다(반주)",
      "channel": "YesuDream CCMON",
      "duration": "3:37",
      "tag": "반주·MR"
    }
  ],
  "68-4": [
    {
      "videoId": "YxW_TQfxfkY",
      "title": "[Live Clip] 요게벳의 노래 - 같이걸어가기(염평안,조찬미,임성규)",
      "channel": "HISKINGDOM MUSIC Official",
      "duration": "6:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "N4tYBK6030I",
      "title": "요게벳의 노래 (Feat. 조찬미)",
      "channel": "Yum Pyungahn - Topic",
      "duration": "6:11",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "CKQ_MPO7RK4",
      "title": "요게벳의 노래 | CCM 피아노 반주 MR | 틀어놓고 부를 수 있는 특송 반주 | A → B♭ Key(가사)",
      "channel": "바이블리피아노 Biblee Piano",
      "duration": "4:46",
      "tag": "반주·MR"
    }
  ],
  "69-1": [
    {
      "videoId": "WciYGj8VaTo",
      "title": "욥의 기도 (Job’s Prayer) 🌿 고통 속에서도 기도하리라 | Quiet Faith in Suffering 🌙  | AI CCM | 위로와 믿음의 노래",
      "channel": "Alive Biblical Community",
      "duration": "3:06",
      "tag": "대표 찬양"
    },
    {
      "videoId": "X-mYc1CHCnk",
      "title": "[CCM]🎶욥의기도🎶 회복을 이끄는 찬양   |빛의 노래 CCM",
      "channel": "빛의 노래 CCM",
      "duration": "6:45",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "U6t0yBwNJ-c",
      "title": "[샬롬 My Dear] 욥의 기도_나무엔 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:27",
      "tag": "반주·MR"
    }
  ],
  "69-2": [
    {
      "videoId": "uii_ja95rQ8",
      "title": "우리 모두 함께 가자",
      "channel": "주리 - Topic",
      "duration": "4:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "L3e5x4_ymhQ",
      "title": "우리 모두 함께 가자 - 김수철d, 신효순s",
      "channel": "jbch sibc. Official",
      "duration": "3:48",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "fdMTOZDgxHE",
      "title": "[MR] 주리 - 우리 모두 함께 가자 - Instrumental",
      "channel": "프래이앤플 (Pray&Pl)",
      "duration": "4:04",
      "tag": "반주·MR"
    }
  ],
  "69-3": [
    {
      "videoId": "83miKnYs_lM",
      "title": "[악보&찬양] '비전 (우리 보좌 앞에 모였네)'   고형원 曲, 예수전도단 찬양",
      "channel": "흰구름머무는곳",
      "duration": "4:45",
      "tag": "대표 찬양"
    },
    {
      "videoId": "eYPkD_5j2RU",
      "title": "[CCM 커버&화음]비전(우리 보좌 앞에 모였네) - Cover by To.Ministry(투 미니스트리)",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "5:00",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Ik4BUT0IemY",
      "title": "[MR] 비전 MR l by 아이노스 ㅣ고음질반주 ㅣ멜로디제거ㅣ가사포함ㅣ( 우리 보좌 앞에 모였네 )",
      "channel": "아이노스 (Ainos)",
      "duration": "4:13",
      "tag": "반주·MR"
    }
  ],
  "69-4": [
    {
      "videoId": "UxbxSvqb3VQ",
      "title": "[Anointing 2집] 08 우리 죄 위해 죽으신 주 (Official Lyrics)",
      "channel": "ANOINTING",
      "duration": "4:45",
      "tag": "대표 찬양"
    },
    {
      "videoId": "yT1w7Cp6_F4",
      "title": "우리 죄 위해 죽으신 주 (우리 죄 위해 죽으신 주)",
      "channel": "JOSHUA - Topic",
      "duration": "4:02",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "MCHfMWAERwk",
      "title": "우리 죄 위해 죽으신 주(Thank you for the cross) - CCM 반주법",
      "channel": "반주하는 Samuel Park",
      "duration": "2:34",
      "tag": "반주·MR"
    }
  ],
  "70-1": [
    {
      "videoId": "ex-U3q_9brg",
      "title": "우리가 교회입니다 - 손경민",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "3:46",
      "tag": "대표 찬양"
    },
    {
      "videoId": "s9smVsDOUcE",
      "title": "우리가 교회입니다",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "3:46",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "YCsgzyPU2sI",
      "title": "[MR] 우리가 교회입니다",
      "channel": "CCM 반주와 가사",
      "duration": "3:47",
      "tag": "반주·MR"
    }
  ],
  "70-2": [
    {
      "videoId": "IEBTRN-txPU",
      "title": "03_우리가 의지하는 주의 사랑 (Official Lyrics) | 어노인팅예배캠프2016",
      "channel": "ANOINTING",
      "duration": "6:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "QgKJCDGwNm0",
      "title": "[한주의 찬양] 우리가 의지하는 주의 사랑 (어노인팅) - AllLive",
      "channel": "서문교회 중고등부",
      "duration": "6:29",
      "tag": "워십·라이브"
    },
    {
      "videoId": "pko5CfblzjA",
      "title": "🎈우리가 의지하는 주의 사랑/복음. 찬송가👌Karaoke ,노래방, 악보.가사 🤷‍♂️MR ,songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "6:36",
      "tag": "반주·MR"
    }
  ],
  "70-3": [
    {
      "videoId": "6F9NkifcxjI",
      "title": "우리는 주의 움직이는 교회 (피아버전) / WE ARE HIS MOVING CHURCH (FIA.ver) - 피아워십",
      "channel": "F.I.A",
      "duration": "5:00",
      "tag": "대표 찬양"
    },
    {
      "videoId": "yEhFZCkTb0c",
      "title": "우리는 주의 움직이는 교회 / WE ARE HIS MOVING CHURCH - 피아워십",
      "channel": "F.I.A",
      "duration": "5:17",
      "tag": "워십·라이브"
    },
    {
      "videoId": "TDK4mTqnyHA",
      "title": "[샬롬 My Dear] 우리는 주의 움직이는 교회_홀리원(feat.지미선) Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "5:05",
      "tag": "반주·MR"
    }
  ],
  "70-4": [
    {
      "videoId": "T0Vugyc-AD8",
      "title": "우릴 사용하소서",
      "channel": "Say & 김정석 - Topic",
      "duration": "5:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "5-ML-wa4Z8g",
      "title": "우릴 사용하소서",
      "channel": "Release - Topic",
      "duration": "5:39",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "5PsFlww_o7w",
      "title": "[PIANO MR반주]우릴 사용하소서 Ckey/우리에겐 소원이 하나있네/김영표 곡",
      "channel": "Ann piano 앤 피아노",
      "duration": "4:27",
      "tag": "반주·MR"
    }
  ],
  "71-1": [
    {
      "videoId": "e9jzn_OCOfA",
      "title": "02 우리 모여 노래하며 (Official Lyrics) | 어노인팅 11집",
      "channel": "ANOINTING",
      "duration": "7:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "-v5Z4sXSq9w",
      "title": "우리모여노래하며(As We Gather And Sing) - Alight 찬양팀 @reversecommunity꿈의교회",
      "channel": "My Worship",
      "duration": "6:14",
      "tag": "워십·라이브"
    },
    {
      "videoId": "4F_OBmBWSfc",
      "title": "우리 모여 노래하며 어노인팅  Guitarless l 기타 빠진 MR  ㅣBPM 106 l F key   HD 1080p",
      "channel": "찬양을 부탁해",
      "duration": "7:18",
      "tag": "반주·MR"
    }
  ],
  "71-2": [
    {
      "videoId": "JuGG9-xoTBU",
      "title": "Let us pray together (우리 함께 기도해)",
      "channel": "Ainos - Topic",
      "duration": "3:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "fYYiLp70gLY",
      "title": "[가사첨부] 우리 함께 기도해 - 예수전도단 (찬양, KOREAN GOSPEL, CCM)",
      "channel": "ONLY BY GRACE",
      "duration": "3:23",
      "tag": "워십·라이브"
    },
    {
      "videoId": "3W32As2wLww",
      "title": "[MR] 우리 함께 기도해 MR l by 아이노스ㅣ고음질반주ㅣ멜로디 제거ㅣ가사포함",
      "channel": "아이노스 (Ainos)",
      "duration": "3:39",
      "tag": "반주·MR"
    }
  ],
  "71-3": [
    {
      "videoId": "Z9Etb-iz1-0",
      "title": "10_우리의 기도 (Official Lyrics) | 어노인팅예배캠프2016",
      "channel": "ANOINTING",
      "duration": "6:32",
      "tag": "대표 찬양"
    },
    {
      "videoId": "YLrRe7y5Q8k",
      "title": "[Live Clip] 우리의 기도 - 이길승 사,곡 | O'Bed(김은주,정상원) 이길승 염평안",
      "channel": "HISKINGDOM MUSIC Official",
      "duration": "5:14",
      "tag": "워십·라이브"
    },
    {
      "videoId": "kJ2bvVACo4s",
      "title": "[어노인팅 예배캠프 2016★MR] 10 우리의 기도",
      "channel": "ANOINTING",
      "duration": "6:32",
      "tag": "반주·MR"
    }
  ],
  "71-4": [
    {
      "videoId": "-1o3UndYZSA",
      "title": "원하고 바라고 기도합니다",
      "channel": "Joong-Hyun Kang - Topic",
      "duration": "4:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "7yHVcB5bfWE",
      "title": "[찬양가사] 원하고 바라고 기도합니다-찬미워십",
      "channel": "Shelter Music Box",
      "duration": "5:14",
      "tag": "워십·라이브"
    },
    {
      "videoId": "C456A2znuCI",
      "title": "[MR] 원하고 바라고 기도합니다MR | By 아이노스 | 고음질 피아노반주 | 가사포함",
      "channel": "아이노스 (Ainos)",
      "duration": "4:58",
      "tag": "반주·MR"
    }
  ],
  "72-1": [
    {
      "videoId": "p3XKT12B-Lo",
      "title": "은밀한 곳 조용한 곳에",
      "channel": "Hosanna Singers - Topic",
      "duration": "4:25",
      "tag": "대표 찬양"
    },
    {
      "videoId": "X23kMiLsoDQ",
      "title": "06 은밀한 곳 조용한 곳에(Official Lyrics) | WLC2010",
      "channel": "ANOINTING",
      "duration": "8:32",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "oKv4Up3MmjA",
      "title": "[반주] 은밀한 곳 조용한 곳에 | instrument (2024.05.31)",
      "channel": "규빈반주 GYUBINMR",
      "duration": "4:13",
      "tag": "반주·MR"
    }
  ],
  "72-2": [
    {
      "videoId": "t9opmaaJ3Sw",
      "title": "은혜 Grace (feat. 지선 Ji Sun, 이윤화 Lee Yun Hwa, 하니 HANI, 강찬 Kang Chan &...",
      "channel": "손경민 Son Kyung Min - Topic",
      "duration": "4:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "pZuW2CV0mXY",
      "title": "은혜 - 손경민,  Grace - Son KyungMin  (햇살콩 일러스트 & 캘리)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:49",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "aTqAUU6s6O0",
      "title": "은혜 - MR (반주음악)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:49",
      "tag": "반주·MR"
    }
  ],
  "72-3": [
    {
      "videoId": "-VZxqkY-hbI",
      "title": "은혜로다 What An Amazing Grace | 제이어스 J-US | Official Lyric Video [The Beginning]",
      "channel": "J-US Ministry",
      "duration": "4:56",
      "tag": "대표 찬양"
    },
    {
      "videoId": "fBL03jpcQ7E",
      "title": "은혜로다 What an amazing grace | 제이어스 J-US | Live Worship [The Beginning]",
      "channel": "J-US Ministry",
      "duration": "4:57",
      "tag": "워십·라이브"
    },
    {
      "videoId": "u4Ofe-4LxY0",
      "title": "[샬롬 My Dear] 은혜로다_제이어스 Ver.MR (가사포함) #추천찬양",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:58",
      "tag": "반주·MR"
    }
  ],
  "72-4": [
    {
      "videoId": "1BHoN4kV-qY",
      "title": "[art 버전] 이곳에서 Here, Now(마커스워십) | cover by 윤정 | CCM Worship",
      "channel": "윤정 Yunjeong choi",
      "duration": "4:56",
      "tag": "대표 찬양"
    },
    {
      "videoId": "OL2iar4X0vU",
      "title": "이곳에서 Here, Now | 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "4:19",
      "tag": "워십·라이브"
    },
    {
      "videoId": "xEpcQaZAJl4",
      "title": "이곳에서 MR ㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "4:56",
      "tag": "반주·MR"
    }
  ],
  "74-1": [
    {
      "videoId": "UB1Toiix2N4",
      "title": "이렇게 좋은날",
      "channel": "찬양의 열매 - Topic",
      "duration": "4:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "uVXFpn_KLuk",
      "title": "이렇게 좋은날",
      "channel": "Hosanna Singers - Topic",
      "duration": "4:06",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "XbQBSZ7b7O4",
      "title": "[CCM] 이렇게 좋은 날 - 최택헌 | 피아노 연주 | Piano Inst | 묵상 | 가사 | 축복송 | 힐링",
      "channel": "Ellie B",
      "duration": "4:44",
      "tag": "반주·MR"
    }
  ],
  "74-2": [
    {
      "videoId": "JyLO_RvuQFY",
      "title": "이삭의 축복",
      "channel": "Classic Choir  - Topic",
      "duration": "4:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "lawHl2Q3vLQ",
      "title": "이삭의 축복",
      "channel": "김인식 - Topic",
      "duration": "4:25",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "DLahqET74Jg",
      "title": "[찬양반주]이삭의 축복(김인식曲) MR 가사포함 short ver. ",
      "channel": "신금교회 김정윤자매",
      "duration": "3:32",
      "tag": "반주·MR"
    }
  ],
  "74-3": [
    {
      "videoId": "Tj0E0IArhHY",
      "title": "[CCM커버] 이 시간 너의 맘속에 (cover by 노부부/노래하는 부부)",
      "channel": "노부부 워십",
      "duration": "4:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "u6nEkIHzbjE",
      "title": "이 시간 너의 맘속에",
      "channel": "Release - Topic",
      "duration": "4:34",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "ioAg6cMAM6k",
      "title": "[MR] 이 시간 너의 맘속에 피아노 MR.ver (G key)",
      "channel": "PIANO CONG_피아노 콩",
      "duration": "4:45",
      "tag": "반주·MR"
    }
  ],
  "74-4": [
    {
      "videoId": "Vgm31QhotlQ",
      "title": "[CCM]이제 역전되리라 - 시와그림 / 정샤론 ChungSharon (COVER)",
      "channel": "정샤론 ChungSharon",
      "duration": "4:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "0DpQsfpNC0s",
      "title": "[부전교회] 이제 역전되리라 | 엘림 찬양대 (지휘 김성배)",
      "channel": "스마트부전교회",
      "duration": "3:34",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "KKMtJjQ5ELM",
      "title": "[MR] 이제 역전되리라 (Don't stop praying) | 1키 낮춤 | 가사 영상(Lyric Video)",
      "channel": "RAMP W",
      "duration": "4:37",
      "tag": "반주·MR"
    }
  ],
  "75-1": [
    {
      "videoId": "2tSN0sQiLe4",
      "title": "일상 -  손경민 (with.아이빅밴드, 하니), (햇살콩 일러스트 &캘리)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "XwK9eq0h16U",
      "title": "일상 Daily Life (with 아이빅밴드 IBIG Band & 하니 HANI)",
      "channel": "손경민 Son Kyung Min - Topic",
      "duration": "4:19",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "33LMm7M8xfU",
      "title": "일상 (Day to day)_ 손경민 with 아이빅밴드, 하니 | 특송 MR | 한글 영어 자막",
      "channel": "크라이스트처치 로고스교회",
      "duration": "4:21",
      "tag": "반주·MR"
    }
  ],
  "75-2": [
    {
      "videoId": "bJEkHtWpUxw",
      "title": "인내 - 하니 (장한이), (햇살콩 캘리 & 일러스트)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "5rAIvkoNgbw",
      "title": "인내 - 손경민, 김정희",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:37",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "75wrHLy2Kw4",
      "title": "인내 - MR (반주음악)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:39",
      "tag": "반주·MR"
    }
  ],
  "75-3": [
    {
      "videoId": "4VNf2On3dw8",
      "title": "임재 / HIS PRESENCE - 피아워십",
      "channel": "F.I.A",
      "duration": "6:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "jk8KgyzvH-s",
      "title": "임재 - 마커스워십 | 곽현승 인도 | Come Holy Spirit | A Key",
      "channel": "MARKERS WORSHIP",
      "duration": "6:33",
      "tag": "워십·라이브"
    },
    {
      "videoId": "fRLZIojy9oc",
      "title": "하늘의 문을 여소서 | 임재 | 반주 시리즈 | MR | Instrumental",
      "channel": "히스노트_His Note",
      "duration": "4:37",
      "tag": "반주·MR"
    }
  ],
  "76-1": [
    {
      "videoId": "dKWqggPrL-E",
      "title": "잊을 수 없는 은혜",
      "channel": "신승희 - Topic",
      "duration": "4:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "2uwZFMVKW7E",
      "title": "잊을 수 없는 은혜",
      "channel": "신승희 - Topic",
      "duration": "4:22",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "p1DrcskN10I",
      "title": "피아노MR / 잊을 수 없는 은혜(Hatti Hamba) G Key - 보컬 솔로를 위한 피아노 찬양 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "5:56",
      "tag": "반주·MR"
    }
  ],
  "76-2": [
    {
      "videoId": "QbUo6F0soe0",
      "title": "전능하신 나의 주 하나님은 - 심종호 인도 | 마커스워십 | Nosso Deus é Poderoso",
      "channel": "MARKERS WORSHIP",
      "duration": "7:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "6h6YI-lJrVQ",
      "title": "10 전능하신 나의 주 하나님은(Official Lyrics) | WLC2004",
      "channel": "ANOINTING",
      "duration": "7:27",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "2voYzriovNs",
      "title": "피아노MR/전능하신 나의 주 하나님은 G Key MR/Deus Poderoso MR- 보컬 솔로를 위한 피아노 찬양 MR(가사자막/letra)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:44",
      "tag": "반주·MR"
    }
  ],
  "76-3": [
    {
      "videoId": "Sa-PicHCqcc",
      "title": "주님께 감사해 / 존귀한 어린양 (박애리) | 사랑의교회 할렐루야찬양대 | 하나님의 시선 7집",
      "channel": "교회합창의 모든 것 AABSCH",
      "duration": "3:44",
      "tag": "대표 찬양"
    },
    {
      "videoId": "zlBv9A294SU",
      "title": "[Lyrics/찬양가사] 할렐루야워십 - 존귀한 어린양",
      "channel": "할렐루야 프레이즈Hallelujah Praise",
      "duration": "4:19",
      "tag": "워십·라이브"
    },
    {
      "videoId": "_V6DX2MlZzg",
      "title": "3-5. 존귀한 어린양 (remaster) | Anointing Instrumental Series Vol.3",
      "channel": "ANOINTING",
      "duration": "5:31",
      "tag": "반주·MR"
    }
  ],
  "76-4": [
    {
      "videoId": "BjWNkPUYctM",
      "title": "영화 '신의악단' OST - 주 예수 나의 산 소망(Living Hope) ⚫지휘 이은성, 곡중솔로 : 소프라노 이은서(왕성교회 할렐루야 찬양대 2025년 4월 20일 주일찬양)",
      "channel": "이은성(Leeeunsung)",
      "duration": "6:50",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Hng3fLxtH6c",
      "title": "주 예수 나의 산 소망 (피아버전) / LIVING HOPE (FIA.ver) - 피아워십",
      "channel": "F.I.A",
      "duration": "7:37",
      "tag": "워십·라이브"
    },
    {
      "videoId": "i7DYH-XJ0YA",
      "title": "[반주/가사]  Living Hope | 주 예수 나의 산 소망 | 예수 나의 참 소망 | MR | Instrumental",
      "channel": "GALPY MUSIC - 갈피 뮤직",
      "duration": "5:06",
      "tag": "반주·MR"
    }
  ],
  "77-1": [
    {
      "videoId": "e-QFtEnQsdY",
      "title": "12_주 말씀 향하여 (Official) | 어노인팅 10집",
      "channel": "ANOINTING",
      "duration": "6:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "c4mhuniSkZA",
      "title": "주 말씀 향하여",
      "channel": "Release - Topic",
      "duration": "4:54",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "HFllLVCxMFc",
      "title": "[찬양 가사/반주/MR/피아노/CCM] 주 말씀 향하여 (하늘의 나는 새도) I Will Run to You",
      "channel": "마음나음 - Healing piano worship",
      "duration": "3:51",
      "tag": "반주·MR"
    }
  ],
  "77-2": [
    {
      "videoId": "yPedDlma2VM",
      "title": "주님 보좌 앞에 나아가(신실하신 하나님)  [4부 합창 Ver.] _ 편곡 윤창호 | 시온찬양대 2022. 8. 7 ver.2",
      "channel": "매화교회 시온찬양대",
      "duration": "3:36",
      "tag": "대표 찬양"
    },
    {
      "videoId": "DqJm2gh3eVo",
      "title": "[찬양 연습]다니엘기도회 · 2026 · 2일차 | 주님 보좌 앞에 나아가 - A Key | 원곡 싱크 악보",
      "channel": "자몽워십 Xamong Worship",
      "duration": "6:14",
      "tag": "워십·라이브"
    },
    {
      "videoId": "u51xFxULUwI",
      "title": "주님 보좌 앞에 나아가 MR ㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "5:28",
      "tag": "반주·MR"
    }
  ],
  "77-3": [
    {
      "videoId": "1wGZs53zMQU",
      "title": "입례송(비전+주 여호와는 광대하시도다+영광을 주님께) - 피아워십",
      "channel": "F.I.A",
      "duration": "4:47",
      "tag": "대표 찬양"
    },
    {
      "videoId": "CBRmZ3n2hYg",
      "title": "F.I.A LIVE WORSHIP - 주 여호와는 광대하시도다 (피아버전) | GREAT IS THE LORD(FIA.ver)",
      "channel": "F.I.A",
      "duration": "4:27",
      "tag": "워십·라이브"
    },
    {
      "videoId": "N_LGXxDKvuU",
      "title": "[샬롬 My Dear] 주 여호와는 광대하시도다_나얼 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "5:17",
      "tag": "반주·MR"
    }
  ],
  "77-4": [
    {
      "videoId": "8xME_svJc0I",
      "title": "08 주 사랑이 내게 들어와 (Official Lyrics) | 어노인팅예배캠프2019",
      "channel": "ANOINTING",
      "duration": "5:04",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ENneSf2qghw",
      "title": "주 사랑이 내게 들어와 Your Love Came Into Me | 제이어스 J-US | Official Lyric Video [Love Never Fails]",
      "channel": "J-US Ministry",
      "duration": "3:41",
      "tag": "워십·라이브"
    },
    {
      "videoId": "6DQK6mraBFk",
      "title": "[샬롬 My Dear] 주 사랑이 내게 들어와_어노인팅 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "5:03",
      "tag": "반주·MR"
    }
  ],
  "78-1": [
    {
      "videoId": "rqViDwDhBbM",
      "title": "주님이 인도하시리 (Feat. 윤채영, 박병민)",
      "channel": "진명환 - Topic",
      "duration": "3:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "DC2ztN1iHEc",
      "title": "[악보&찬양]  '주님이 인도하시리'   (진명환 曲, Feat  윤채영, 박병민)",
      "channel": "흰구름머무는곳",
      "duration": "3:42",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "xdJheTqLfTA",
      "title": "주님이 인도하시리 (Inst.)",
      "channel": "진명환 - Topic",
      "duration": "3:42",
      "tag": "반주·MR"
    }
  ],
  "78-2": [
    {
      "videoId": "mBS4Upfd4dA",
      "title": "[ CCM 커버 ] \"주가 사랑하는 자는 (주께 사랑 받는 자)\" _ Cover by James Kim(2021.04.07.)",
      "channel": "제임스김 선교사",
      "duration": "4:57",
      "tag": "대표 찬양"
    },
    {
      "videoId": "XTKtRfJheW8",
      "title": "[찬양ccm]주가 사랑 하는 자는..",
      "channel": "Martin Ju",
      "duration": "4:11",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "mjPM2Tpcq-I",
      "title": "[찬양] 주가 사랑하는 자는(주께 사랑받는 자)",
      "channel": "생각많은남자",
      "duration": "3:34",
      "tag": "은혜 찬양"
    }
  ],
  "78-3": [
    {
      "videoId": "GXB31GS2qYA",
      "title": "주가 일하시네",
      "channel": "Joong-Hyun Kang - Topic",
      "duration": "4:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "kwFW0zE80UU",
      "title": "주가 일하시네 (Official)  -  브라이언킴 | God's at Work by Brian Kim",
      "channel": "BrianKimWorship 브라이언킴 TV",
      "duration": "3:34",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ie2aO2d3-pc",
      "title": "[MR] 주가 일하시네MR | By 아이노스 | 고음질 피아노반주 | 가사포함",
      "channel": "아이노스 (Ainos)",
      "duration": "3:35",
      "tag": "반주·MR"
    }
  ],
  "78-4": [
    {
      "videoId": "4JdmyUEmT8Q",
      "title": "주께 가까이",
      "channel": "Five Sense - Topic",
      "duration": "4:13",
      "tag": "대표 찬양"
    },
    {
      "videoId": "PXo_-_BaY_E",
      "title": "01주께 가까이 (Official Lyrics) | 어노인팅 5집",
      "channel": "ANOINTING",
      "duration": "7:16",
      "tag": "워십·라이브"
    },
    {
      "videoId": "jCuT68DSu2U",
      "title": "주께 가까이 MR ㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "4:36",
      "tag": "반주·MR"
    }
  ],
  "79-1": [
    {
      "videoId": "-1XhN5M0KbM",
      "title": "주께 가오니 (Power of your love)",
      "channel": "The Potter - Topic",
      "duration": "4:12",
      "tag": "대표 찬양"
    },
    {
      "videoId": "rH_kLywbPZY",
      "title": "주께 가오니",
      "channel": "OnewaySingers - Topic",
      "duration": "5:07",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "UCb81t1IU4U",
      "title": "주께 가오니 (Power of Your Love) MR | CCM 반주 | 작은등불",
      "channel": "작은등불",
      "duration": "4:15",
      "tag": "반주·MR"
    }
  ],
  "79-2": [
    {
      "videoId": "aA5nWQmHDp0",
      "title": "주께서 높은 보좌에",
      "channel": "Park Jin Hee  - Topic",
      "duration": "4:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "-0M8PyAkklQ",
      "title": "주께서 높은 보좌에 | 예수전도단 화요모임",
      "channel": "찬양의 샘 신령한 노래  Spiritual Songs",
      "duration": "6:46",
      "tag": "워십·라이브"
    },
    {
      "videoId": "uAeH1aAIZsM",
      "title": "주께서 높은 보좌에 - 편곡, 건반 연주: 서은주 (CCM 반주법 고급 과정 텐션 보이싱 적용 예제)",
      "channel": "서은주-친절한 은주쌤의 CCM 반주법",
      "duration": "2:26",
      "tag": "반주·MR"
    }
  ],
  "79-3": [
    {
      "videoId": "UFKDIBtVons",
      "title": "주께 맡기는자",
      "channel": "Soriel - Topic",
      "duration": "5:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Co76Ep5mTgo",
      "title": "주께 맡기는 자",
      "channel": "Soriel - Topic",
      "duration": "5:26",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "-9U-De_vivM",
      "title": "주께 맡기는 자 (주를 사랑함으로) mr",
      "channel": "이은성",
      "duration": "5:29",
      "tag": "반주·MR"
    }
  ],
  "80-1": [
    {
      "videoId": "AwP5jETjtgU",
      "title": "주 사랑이 나를 숨쉬게 해",
      "channel": "디사이플스 - Topic",
      "duration": "6:24",
      "tag": "대표 찬양"
    },
    {
      "videoId": "dgaekV-sCow",
      "title": "[찬양] 강인선 - 주 사랑이 나를 숨 쉬게 해｜원곡 : 디사이플스(Disciples)｜갓쏭｜찬양｜ccm｜쏭스튜디오｜worship",
      "channel": "갓쏭 God's Song",
      "duration": "5:01",
      "tag": "워십·라이브"
    },
    {
      "videoId": "6X6QMHSsnI0",
      "title": "[MR] 주 사랑이 나를 숨쉬게 해 with 가사",
      "channel": "윤예배",
      "duration": "5:18",
      "tag": "반주·MR"
    }
  ],
  "80-2": [
    {
      "videoId": "pjtqG9-R5Mk",
      "title": "주는 토기장이 | 옹기장이 40주년 카운트다운 콘서트 2026",
      "channel": "옹기장이선교단 Official",
      "duration": "6:14",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ooQOe9CrOLo",
      "title": "주는 토기장이 You Are the Potter",
      "channel": "The Potter - Topic",
      "duration": "5:16",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "VBzd2fy9R84",
      "title": "주는 토기장이 피아노 ver 🎹 | ccm 피아노 찬양 연주",
      "channel": "옹기장이선교단 Official",
      "duration": "5:18",
      "tag": "반주·MR"
    }
  ],
  "80-3": [
    {
      "videoId": "60xg-ZonAgY",
      "title": "내 주님 같은 분 없네 (Bonus Track 1)",
      "channel": "Release - Topic",
      "duration": "3:59",
      "tag": "대표 찬양"
    },
    {
      "videoId": "-BmFEg3mrRs",
      "title": "주님 같은 분 없네-소리엘 There Is None Like You",
      "channel": "고형원의노래공방 SongStudio KOH",
      "duration": "3:59",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "vsPdUXO9-Oc",
      "title": "내 주님 같은 분 없네 - 갈보리교회 3부 찬양 | 최민우 목사 인도 | There Is None Like My God",
      "channel": "순전한워십",
      "duration": "3:59",
      "tag": "은혜 찬양"
    }
  ],
  "80-4": [
    {
      "videoId": "61mFSsNdW1k",
      "title": "[누가복음 9장] 주님을 따르리 ✝️ | 찬양 워십 CCM",
      "channel": "바이블멜로디",
      "duration": "4:10",
      "tag": "대표 찬양"
    },
    {
      "videoId": "qPUzb3vOoRQ",
      "title": "주님을 따르리 | 완전한 사랑 라이브",
      "channel": "완전한 사랑 예수",
      "duration": "4:49",
      "tag": "워십·라이브"
    },
    {
      "videoId": "YEOUjxRom3I",
      "title": "주님을 따르리 (Follow Me) MR (Music Recorded)",
      "channel": "페이스 피아노 (FAITH PIANO)",
      "duration": "5:03",
      "tag": "반주·MR"
    }
  ],
  "81-1": [
    {
      "videoId": "hZB1HRE5mMo",
      "title": "주님나를부르시니 (물위를걷는자) + 주가일하시네 - 워비스 찬양팀 (오현진전도사)  @happymaker.church",
      "channel": "My Worship",
      "duration": "6:58",
      "tag": "대표 찬양"
    },
    {
      "videoId": "gzSPKoYMOWs",
      "title": "주님 나를 부르시니 / 주일찬양 / 광주새순교회 / 듀나미스 찬양팀",
      "channel": "나형덕",
      "duration": "5:13",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "zXFe1DPpECU",
      "title": "물위를 걷는자 피아노 mr 조영준/arryBy홍지열 악보 가사|주님나를 부르시니 피아노반주 #음원 #반주",
      "channel": "sanco;SATB 파트연습실",
      "duration": "3:59",
      "tag": "반주·MR"
    }
  ],
  "81-2": [
    {
      "videoId": "2LoXR4y4VDg",
      "title": "주님 마음 내게 주소서",
      "channel": "OnewaySingers - Topic",
      "duration": "5:20",
      "tag": "대표 찬양"
    },
    {
      "videoId": "lGf3UW54DhY",
      "title": "주님 마음 내게 주소서 / GIVE ME A HEART THAT IS LIKE YOURS LORD - 피아워십",
      "channel": "F.I.A",
      "duration": "4:14",
      "tag": "워십·라이브"
    },
    {
      "videoId": "MGHuzTZDBug",
      "title": "[MR] 주님 마음 내게 주소서 with 가사",
      "channel": "윤예배",
      "duration": "4:27",
      "tag": "반주·MR"
    }
  ],
  "81-3": [
    {
      "videoId": "mmmrzWtw2yk",
      "title": "주님 한 분 만으로",
      "channel": "JOSHUA - Topic",
      "duration": "3:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "KYWC-HXqVDk",
      "title": "주님 한 분 만으로 By God alone",
      "channel": "이길승 Lee Kil Seung - Topic",
      "duration": "4:48",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "dr3PPgSKLM8",
      "title": "(재업) 주님 한 분만으로  MR ㅣ Instrumental  ㅣBPM 100  G key - 가사 자막 추가",
      "channel": "찬양을 부탁해",
      "duration": "3:10",
      "tag": "반주·MR"
    }
  ],
  "81-4": [
    {
      "videoId": "RoLvATyr-n8",
      "title": "주님 나를 택하사",
      "channel": "Hosanna Singers - Topic",
      "duration": "3:27",
      "tag": "대표 찬양"
    },
    {
      "videoId": "_yM4_-FWMiI",
      "title": "「주님 나를 택하사 (보내소서) / 올네이션스」 *covered by 달밤찬양🌙",
      "channel": "달밤찬양",
      "duration": "2:39",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "e5_r7JRkwHg",
      "title": "피아노MR /주님 나를 택하사 (보내소서) Ab Key MR / 반주 - 보컬 솔로를 위한 피아노 찬양 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "3:32",
      "tag": "반주·MR"
    }
  ],
  "82-1": [
    {
      "videoId": "K0ZyWwMMoDI",
      "title": "11 주님은 아시네 (Official Video) ㅣ 어노인팅예배캠프2022 #Chapter2",
      "channel": "ANOINTING",
      "duration": "5:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Sq6HyyRqFZI",
      "title": "16 주님은 아시네(Official Lyrics) | WLC2005",
      "channel": "ANOINTING",
      "duration": "4:12",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "e89OxBaIcBM",
      "title": "주님은 아시네(Inst) l 리바이벌 미니스트리 l CCM Inst",
      "channel": "리바이벌 미니스트리 Revival Ministry",
      "duration": "4:51",
      "tag": "반주·MR"
    }
  ],
  "82-2": [
    {
      "videoId": "Lhax7Zwxv5I",
      "title": "F.I.A LIVE WORSHIP - 주님과 같이 (피아버전) | There Is None Like You (FIA.ver)",
      "channel": "F.I.A",
      "duration": "4:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "GbqoZDvgzHE",
      "title": "주님과같이-경배와찬양",
      "channel": "나의찬양 내노래",
      "duration": "3:04",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "IKNEJx_IRpI",
      "title": "피아노MR/ 주님과 같이 G Key MR/ There is None like You Track ㅡ 보컬 솔로를 위한 찬양 반주 (가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:03",
      "tag": "반주·MR"
    }
  ],
  "82-3": [
    {
      "videoId": "CJKWdAgHY98",
      "title": "[COVER] 주님은 산 같아서- 마커스워십 (Cover by SELAH MUSIC) #coversong #ccm #마커스워십 #은혜의찬양 #worship",
      "channel": "SELAH MUSIC(셀라뮤직) - CCM 묵상, 제작 채널",
      "duration": "4:55",
      "tag": "대표 찬양"
    },
    {
      "videoId": "lD2D74vrlkE",
      "title": "주님은 산 같아서",
      "channel": "함부영 - Topic",
      "duration": "5:56",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "UQfRU9ZRtP4",
      "title": "[MR] 주님은 산 같아서MR | By 아이노스 | 고음질 피아노반주 | 가사포함",
      "channel": "아이노스 (Ainos)",
      "duration": "4:57",
      "tag": "반주·MR"
    }
  ],
  "82-4": [
    {
      "videoId": "odPcxLsKH5U",
      "title": "주님의 시선 l 온누리워십콰이어 l 25.05.25 #예람워십 #성가대합창 #CCM합창 #서빙고온누리교회 #주일특순 #찬양 #KoreanChuchChoir",
      "channel": "Daniel K.",
      "duration": "4:46",
      "tag": "대표 찬양"
    },
    {
      "videoId": "65L1MsS_-Ds",
      "title": "주님의 시선 주님의 마음 In His Eyes, With His Heart",
      "channel": "차진일 James Cha - Topic",
      "duration": "4:38",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "yaGVYU8jntg",
      "title": "[MR] 주님의 시선",
      "channel": "CCM 반주와 가사",
      "duration": "6:41",
      "tag": "반주·MR"
    }
  ],
  "83-1": [
    {
      "videoId": "a7OvAbgu0TI",
      "title": "마커스워십 - 주님을 보게 하소서 (심종호 인도)",
      "channel": "MARKERS WORSHIP",
      "duration": "6:55",
      "tag": "대표 찬양"
    },
    {
      "videoId": "c6s_y4HIR_4",
      "title": "마커스워십 - 주님을 보게 하소서 (소진영 인도)",
      "channel": "MARKERS WORSHIP",
      "duration": "6:23",
      "tag": "워십·라이브"
    },
    {
      "videoId": "IR3XcpYf5KA",
      "title": "주님을 보게 하소서 MR",
      "channel": "Bethel Studio / CCM MR 채널",
      "duration": "5:24",
      "tag": "반주·MR"
    }
  ],
  "83-2": [
    {
      "videoId": "CAdk40zzLT4",
      "title": "주님의 증인 (분당우리교회 1부찬양대, 2015 04 12)",
      "channel": "gsoh1130",
      "duration": "2:33",
      "tag": "대표 찬양"
    },
    {
      "videoId": "xN0C2NWc5Ww",
      "title": "우리는 모두 다 주님의 증인 | 내 증인이 되리라",
      "channel": "찬양의 샘 신령한 노래  Spiritual Songs",
      "duration": "2:34",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "zKYyEFOLoak",
      "title": "[찬양MR] 주님의 증인",
      "channel": "윤슬의 찬양MR",
      "duration": "2:30",
      "tag": "반주·MR"
    }
  ],
  "83-3": [
    {
      "videoId": "qfT_R3i--xU",
      "title": "주님의 멍에",
      "channel": "Soriel - Topic",
      "duration": "4:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "tQyl6IFLwUs",
      "title": "선민음악 주찬양13집 P1312 주님의 멍에는 가벼우니",
      "channel": "선민음악",
      "duration": "2:14",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "OekWMO3qYr8",
      "title": "[예배용 / 악보] 주님의 멍에 (소리엘 4집 『Relationship』)",
      "channel": "돼지씨",
      "duration": "4:35",
      "tag": "은혜 찬양"
    }
  ],
  "83-4": [
    {
      "videoId": "QjdhVldYHPg",
      "title": "주님 큰 영광 받으소서",
      "channel": "Release - Topic",
      "duration": "4:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "skZlPg7TB6I",
      "title": "주님 큰 영광 받으소서 / LORD, LET YOUR GLORY FALL - 피아워십",
      "channel": "F.I.A",
      "duration": "6:18",
      "tag": "워십·라이브"
    },
    {
      "videoId": "CKM_5iFQjcA",
      "title": "[CCM MR] 주님 큰 영광 받으소서 | A코드 | 가사포함",
      "channel": "피아노 프레이즈_Piano Praise",
      "duration": "4:38",
      "tag": "반주·MR"
    }
  ],
  "84-1": [
    {
      "videoId": "9keDVbGRfwM",
      "title": "주님의 숲",
      "channel": "사랑이야기 - Topic",
      "duration": "4:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "uPAnzUe8ckE",
      "title": "주님의 숲",
      "channel": "Release - Topic",
      "duration": "4:10",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "1ID8twJUCeA",
      "title": "주님의 숲 mr",
      "channel": "부계정",
      "duration": "4:35",
      "tag": "반주·MR"
    }
  ],
  "84-2": [
    {
      "videoId": "kbpEp0hpi14",
      "title": "전혜윤 - 주님의 아파하심으로｜#Eunice #CCM #찬양 #커버 #주님의아파하심으로",
      "channel": "전혜윤 찬양 (Jun Hyeyun Official) ",
      "duration": "4:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "QaWi9n-62CI",
      "title": "주님의 아파하심으로  ** 소프라노 최정원",
      "channel": "[소프라노 최정원 찬양 OFFICIAL] ",
      "duration": "5:29",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "zRhLpPs6vfw",
      "title": "[사순절 찬양]주님의 아파하심으로 피아노 반주 악보 & MR(F, G, A key) [AmazingPiano]",
      "channel": "어메이징피아노",
      "duration": "3:28",
      "tag": "반주·MR"
    }
  ],
  "84-3": [
    {
      "videoId": "9R7eZ7cxqrE",
      "title": "03_주님의 영광 나타나셨네_온누리워십",
      "channel": "CCMHUB Official",
      "duration": "3:03",
      "tag": "대표 찬양"
    },
    {
      "videoId": "aJ1KNCat8Ac",
      "title": "[MV, Chord Video] 주님의 영광 나타나셨네(The Lord Has Displayed His Glory)",
      "channel": "브라운워십BrownWorship Official",
      "duration": "3:47",
      "tag": "워십·라이브"
    },
    {
      "videoId": "9zxL_9de5as",
      "title": "주님의 영광 나타나셨네 (MR)",
      "channel": "마커스워십 Markers Worship - Topic",
      "duration": "4:41",
      "tag": "반주·MR"
    }
  ],
  "84-4": [
    {
      "videoId": "5jiq-tSSqQs",
      "title": "[연합찬양대] 주님 다시 오실 때까지 2017-11-26 [연세중앙교회 윤석전 목사]",
      "channel": "연세중앙교회 Yonsei Central Church",
      "duration": "4:50",
      "tag": "대표 찬양"
    },
    {
      "videoId": "HdtzcDZt7Vg",
      "title": "주님 다시 오실 때까지 | Rock Ballad Version | 허스키 보이스 찬양 커버",
      "channel": "은혜의 메아리",
      "duration": "4:24",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "vY8-Yh-S6is",
      "title": "[찬양MR] 주님 다시 오실 때까지(고형원) Bb Key/주님 다시 오실 때까지 반주 (가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "5:06",
      "tag": "반주·MR"
    }
  ],
  "85-1": [
    {
      "videoId": "GPOHcdpRBYk",
      "title": "주만 바라볼찌라",
      "channel": "Release - Topic",
      "duration": "4:52",
      "tag": "대표 찬양"
    },
    {
      "videoId": "1284SYCwnGg",
      "title": "주만 바라 볼찌라",
      "channel": "HIT CCM - Topic",
      "duration": "4:40",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "t9AcD9xBQ1g",
      "title": "[CCM piano] 주만 바라볼찌라 | A코드 | 가사포함 MR",
      "channel": "피아노 프레이즈_Piano Praise",
      "duration": "3:34",
      "tag": "반주·MR"
    }
  ],
  "85-2": [
    {
      "videoId": "WTFJk1Uzfn0",
      "title": "주를 위한 이곳에 (이주영) | 사랑의교회 할렐루야찬양대 | 하나님의 시선 7집",
      "channel": "교회합창의 모든 것 AABSCH",
      "duration": "5:09",
      "tag": "대표 찬양"
    },
    {
      "videoId": "nw2k8voTATM",
      "title": "주를 위한 이곳에 - 마커스워십 | 심종호 인도 | True worshipper",
      "channel": "MARKERS WORSHIP",
      "duration": "7:00",
      "tag": "워십·라이브"
    },
    {
      "videoId": "UFI2S3ED7k4",
      "title": "[찬양MR]주를 위한 이곳에(c키) | piano by 윤지영(가사포함)",
      "channel": "윤지영ccm🎤🎹",
      "duration": "3:59",
      "tag": "반주·MR"
    }
  ],
  "85-3": [
    {
      "videoId": "Dy82rJfUvNQ",
      "title": "주만 의지해 - 마커스워십 (Official) | Trust Him",
      "channel": "MARKERS WORSHIP",
      "duration": "6:00",
      "tag": "대표 찬양"
    },
    {
      "videoId": "p8KKHTbZXO4",
      "title": "주만 의지해 - 마커스워십 (Official) | Trust Him",
      "channel": "Melody of Vienna",
      "duration": "6:00",
      "tag": "워십·라이브"
    },
    {
      "videoId": "kLhF5N9eJaA",
      "title": "피아노MR/ 주만 의지해 A Key MR/ Trust Him Piano MR ㅡ 보컬 솔로를 위한 찬양 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:53",
      "tag": "반주·MR"
    }
  ],
  "86-1": [
    {
      "videoId": "SJr4h5AeJF8",
      "title": "주 보혈 찬양하리",
      "channel": "주리 - Topic",
      "duration": "3:57",
      "tag": "대표 찬양"
    },
    {
      "videoId": "5aBlkYPpapM",
      "title": "주보혈 찬양하리 by 주리 JURI [Produced 이권희]",
      "channel": "Hi music 이권희",
      "duration": "3:56",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "HK4dk0V5iic",
      "title": "주 보혈 찬양하리(주리) - 프뉴마 워십 #15",
      "channel": "Pneuma Worship",
      "duration": "4:02",
      "tag": "은혜 찬양"
    }
  ],
  "86-2": [
    {
      "videoId": "yWB0mPa7KIk",
      "title": "주와 함께 가리라-베들레헴찬양대",
      "channel": "여의도순복음교회 찬양",
      "duration": "4:25",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ZAKpYJ0rXsg",
      "title": "주와 함께 가리라-예루살렘찬양대",
      "channel": "여의도순복음교회 찬양",
      "duration": "4:35",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "ikKHdn5hv9o",
      "title": "[찬양MR] 주와 함께 가리라",
      "channel": "윤슬의 찬양MR",
      "duration": "5:09",
      "tag": "반주·MR"
    }
  ],
  "86-3": [
    {
      "videoId": "1dGIO1cW-2E",
      "title": "주의 은혜라 -지선",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "3:59",
      "tag": "대표 찬양"
    },
    {
      "videoId": "CoyZ-kVKABc",
      "title": "주의은혜라(손경민곡) -소프라노 최정원",
      "channel": "[소프라노 최정원 찬양 OFFICIAL] ",
      "duration": "4:07",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "ngw52qX9x5c",
      "title": "주의 은혜라 (손경민) 피아노 반주 mr, 가사 자막 [Harpiano]",
      "channel": "Harpiano",
      "duration": "3:56",
      "tag": "반주·MR"
    }
  ],
  "86-4": [
    {
      "videoId": "0d63hYjbDfQ",
      "title": "올네이션스 경배와찬양 - 주의 거룩하심 생각할 때 (Official Audio)",
      "channel": "revival of rotem",
      "duration": "5:10",
      "tag": "대표 찬양"
    },
    {
      "videoId": "-LH63em_Vvo",
      "title": "[MV, Chord Video] 주의 거룩하심 생각할 때(When I look into Your holiness)",
      "channel": "브라운워십BrownWorship Official",
      "duration": "3:56",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ZJm8dtibiyw",
      "title": "When I Look Into Your Holiness/ Piano Instrumental Cover with Lyrics/ 주의 거룩하심 생각할때",
      "channel": "Himelody Worship",
      "duration": "6:23",
      "tag": "반주·MR"
    }
  ],
  "87-1": [
    {
      "videoId": "ENZiqF6edEE",
      "title": "[CCM/커버]주의 나라 세우소서(마커스) - Cover by 규로리아",
      "channel": "규로리아",
      "duration": "5:04",
      "tag": "대표 찬양"
    },
    {
      "videoId": "qPAv8CS6Als",
      "title": "[악보&찬양]  '주의 나라 세우소서'   (송은정 曲,  마커스워십)",
      "channel": "흰구름머무는곳",
      "duration": "5:03",
      "tag": "워십·라이브"
    },
    {
      "videoId": "-8Rq_HQEDhg",
      "title": "그리스도의 계절 + 주의 나라 세우소서 MR 가사",
      "channel": "새울산 조이풀 중창단",
      "duration": "6:40",
      "tag": "반주·MR"
    }
  ],
  "87-2": [
    {
      "videoId": "ut-S-rC_pwM",
      "title": "주 안에 우린 하나 (기대) (Live)",
      "channel": "사랑의교회 - Topic",
      "duration": "4:45",
      "tag": "대표 찬양"
    },
    {
      "videoId": "9rmDWLPVYJg",
      "title": "주 안에 우린 하나 (기대)",
      "channel": "Release - Topic",
      "duration": "3:41",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "sbHXqBLrBAs",
      "title": "🎹낮은 키 [엠알] 주 안에 우린하나 [찬양] MR G key \"기대\" 가사포함",
      "channel": "ji.piano.12",
      "duration": "4:55",
      "tag": "반주·MR"
    }
  ],
  "87-3": [
    {
      "videoId": "kChcj5idcnU",
      "title": "05 주의 도를 (Official Lyrics) | 어노인팅 4집",
      "channel": "ANOINTING",
      "duration": "6:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "4l6gaAfpecY",
      "title": "주의 도를 (Purify my heart)",
      "channel": "CBS - Topic",
      "duration": "5:35",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "W3QnyFZbgzg",
      "title": "주의 도를 버리고(성령의 불로) CCM 피아노 반주법",
      "channel": "반주하는 Samuel Park",
      "duration": "4:13",
      "tag": "반주·MR"
    }
  ],
  "88-1": [
    {
      "videoId": "i3TScESCHo0",
      "title": "주의 도를 버리고ㅡ제자광성교회 크로스찬양대",
      "channel": "제자광성교회 크로스찬양대",
      "duration": "4:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "mhWK9pcXbqQ",
      "title": "[골방라이브] 주의 도를 버리고 (성령의 불로)",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "5:02",
      "tag": "워십·라이브"
    },
    {
      "videoId": "iYqhrT2JYMs",
      "title": "주의 도를 버리고 mr (가사) -이월영성교회 김지혜 집사",
      "channel": "이월영성교회",
      "duration": "3:33",
      "tag": "반주·MR"
    }
  ],
  "88-2": [
    {
      "videoId": "okK3PKBv9pw",
      "title": "주의 사랑을 주의 선하심을(Think About His Love) ⚫지휘 이은성, 곡중솔로 : 바리톤 김민종, 소프라노 유민아(왕성교회 할렐루야 찬양대 2025.12.28주일찬양)",
      "channel": "이은성(Leeeunsung)",
      "duration": "4:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Uudbob62500",
      "title": "F.I.A - 주의 사랑을 주의 선하심을 (피아버전) | Think about His love (FIA.ver)",
      "channel": "F.I.A",
      "duration": "4:42",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "fe8pT-ctNb0",
      "title": "주의 사랑을 주의 선하심을 - 오케스트라 Inst (가사 포함)  + Lyrics MR",
      "channel": "반주하는지혜",
      "duration": "3:28",
      "tag": "반주·MR"
    }
  ],
  "88-3": [
    {
      "videoId": "dge4RJQY-LU",
      "title": "주의 선하심과 인자하심을",
      "channel": "주리 - Topic",
      "duration": "5:25",
      "tag": "대표 찬양"
    },
    {
      "videoId": "fhQfceRgOfo",
      "title": "[CCM Album] 주리 - 주의 선하심과 인자하심을｜트리니티 BEST OF BEST COLLECTION(트리니티뮤직 9주년 기념 컬렉션)ㅣ묵상기도ㅣ고음질ㅣ찬양음악 베스트",
      "channel": "카이오스 - 빅밴드 은혜로운 CCM",
      "duration": "5:27",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Yv1yFo94YCk",
      "title": "[CCM Album] 주리 - 주의 선하심과 인자하심을｜JURI 1st(갚을 수 없는 사랑)｜Inspirational｜찬양음악｜찬송음악",
      "channel": "카이오스 - 빅밴드 은혜로운 CCM",
      "duration": "5:25",
      "tag": "은혜 찬양"
    }
  ],
  "88-4": [
    {
      "videoId": "DRvFIDGOryc",
      "title": "주의 손에 나의 손을 포개고｜#Eunice #CCM #찬양 #커버 #주의손에나의손을포개고",
      "channel": "전혜윤 찬양 (Jun Hyeyun Official) ",
      "duration": "2:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "5qO_oSXrsgE",
      "title": "소프라노 최정원의 주의 손에 나의 손을 포개고",
      "channel": "[소프라노 최정원 찬양 OFFICIAL] ",
      "duration": "4:10",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "6cTFHF65EuE",
      "title": "[CCM] 주의 손에 나의 손을 포개고 MR. 피아노로 듣는 찬양. 가사 자막. 가정 예배. Praise Song. Piano cover.",
      "channel": "당신의 노래Your Song",
      "duration": "5:34",
      "tag": "반주·MR"
    }
  ],
  "89-1": [
    {
      "videoId": "O_0rJo2TqSI",
      "title": "주의 신을 내가 떠나",
      "channel": "Soriel - Topic",
      "duration": "5:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "EEffuTI45ZA",
      "title": "주의 신을 내가 떠나",
      "channel": "Release - Topic",
      "duration": "4:31",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "UEI9ECSKUH4",
      "title": "[Piano MR] 주의신을 내가 떠나_반주MRㅣ 피아노엠알 by JIN Piano",
      "channel": "작은손가락 JIN Piano",
      "duration": "4:05",
      "tag": "반주·MR"
    }
  ],
  "89-2": [
    {
      "videoId": "vVD_voLmtm0",
      "title": "주의 옷자락 만지며",
      "channel": "Classic Choir  - Topic",
      "duration": "5:24",
      "tag": "대표 찬양"
    },
    {
      "videoId": "N3cIXab4qMM",
      "title": "[찬양] 주엔 - 주의 옷자락 만지며 (원곡 : 남미워십)｜#갓쏭 #hymn #CCM #찬양 #더가스펠 #주엔 #주의옷자락만지며 #나무엔",
      "channel": "갓쏭 God's Song",
      "duration": "4:11",
      "tag": "워십·라이브"
    },
    {
      "videoId": "v2u7o80owmM",
      "title": "[MR] LAMP - 주의 옷자락 만지며 with 가사",
      "channel": "윤예배",
      "duration": "5:08",
      "tag": "반주·MR"
    }
  ],
  "89-3": [
    {
      "videoId": "dcCXRBhz0L4",
      "title": "[CCM 커버&화음] 주 은혜임을 - 마커스(Cover.by.To.Ministry)",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "4:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "AgzMxtC8YL0",
      "title": "주 은혜임을 - 심종호 인도 | 마커스워십 | Living in Your grace",
      "channel": "MARKERS WORSHIP",
      "duration": "5:52",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Qtbj1nUFCeA",
      "title": "[찬양 MR] 주 은혜임을(마커스) F Key / 주 은혜임을 반주  (가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:11",
      "tag": "반주·MR"
    }
  ],
  "89-4": [
    {
      "videoId": "uWGEr398UN4",
      "title": "02 주의 이름 높이며 (Official) | 어노인팅예배캠프2018",
      "channel": "ANOINTING",
      "duration": "5:03",
      "tag": "대표 찬양"
    },
    {
      "videoId": "QZFXXe36I-M",
      "title": "주의 이름 높이며 (주의 이름 높이며)",
      "channel": "Shin Ji - Topic",
      "duration": "3:22",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "QaZcQERTxIQ",
      "title": "[샬롬 My Dear] 주의 이름 높이며_제이어스 Ver.MR (가사포함) #찬양mr",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:08",
      "tag": "반주·MR"
    }
  ],
  "90-1": [
    {
      "videoId": "O7asIEN1nlg",
      "title": "주의 전에 나 서 있을 때",
      "channel": "주리 - Topic",
      "duration": "4:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "SnCwEboe1Oc",
      "title": "주의 전에 나 서 있을 때 feat.주리 _트리니티 2014 워십어게인",
      "channel": "갓피플 찬양",
      "duration": "4:52",
      "tag": "워십·라이브"
    },
    {
      "videoId": "CiH4rWbt4AQ",
      "title": "대구 갈보리 교회 ONENESS 찬양대~ 주의 전에 나 서있을 때 [2017.11.19]",
      "channel": "하렘주선바울에스더",
      "duration": "3:51",
      "tag": "은혜 찬양"
    }
  ],
  "90-2": [
    {
      "videoId": "OYWITsLItDs",
      "title": "주는 완전합니다",
      "channel": "Joong-Hyun Kang - Topic",
      "duration": "4:53",
      "tag": "대표 찬양"
    },
    {
      "videoId": "6LC90e2YBR0",
      "title": "CCM페스티벌 '주는 완전합니다'[마커스] - 신예빈 학생찬양 [Cover by CCstory]",
      "channel": "CCstory",
      "duration": "5:46",
      "tag": "워십·라이브"
    },
    {
      "videoId": "iJa8Et5rGaE",
      "title": "[찬양 MR] 주는 완전합니다(마커스) A Key / 주는 완전합니다 반주 (가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:49",
      "tag": "반주·MR"
    }
  ],
  "90-3": [
    {
      "videoId": "v7cVSZbF-6Q",
      "title": "주의 인자하심이 생명보다",
      "channel": "Release - Topic",
      "duration": "3:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ZcgzXGWQndw",
      "title": "[❣일상 속 한 곡 찬양❣] 주의 인자하심이 생명보다 | The Lord's love is more than life | 옹기장이, 글로리아중창단",
      "channel": "abbapraise 아바프레이즈",
      "duration": "3:48",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "V93IDsOoSik",
      "title": "주의 인자하심이 생명보다 – CCM Piano MR | Jung Jong Won",
      "channel": "Jedidiah여디디야 피아노",
      "duration": "4:19",
      "tag": "반주·MR"
    }
  ],
  "90-4": [
    {
      "videoId": "xFJbnOpdoxE",
      "title": "06 주가 보이신 생명의 길 / 07 십자가(Official Lyrics) | WLC2006",
      "channel": "ANOINTING",
      "duration": "5:45",
      "tag": "대표 찬양"
    },
    {
      "videoId": "arFslIegbJs",
      "title": "주가 보이신 생명의 길",
      "channel": "Soriel - Topic",
      "duration": "5:15",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Mq2s_N0Unmc",
      "title": "[셀루랄라] 주가 보이신 생명의 길 MR / G key",
      "channel": "셀루랄라",
      "duration": "4:13",
      "tag": "반주·MR"
    }
  ],
  "91-1": [
    {
      "videoId": "O7asIEN1nlg",
      "title": "주의 전에 나 서 있을 때",
      "channel": "주리 - Topic",
      "duration": "4:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "CiH4rWbt4AQ",
      "title": "대구 갈보리 교회 ONENESS 찬양대~ 주의 전에 나 서있을 때 [2017.11.19]",
      "channel": "하렘주선바울에스더",
      "duration": "3:51",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "SnCwEboe1Oc",
      "title": "주의 전에 나 서 있을 때 feat.주리 _트리니티 2014 워십어게인",
      "channel": "갓피플 찬양",
      "duration": "4:52",
      "tag": "워십·라이브"
    }
  ],
  "91-2": [
    {
      "videoId": "w19F0JeVH3c",
      "title": "주 품에 품으소서 [2013년 7월 21일 분당우리교회 3부찬양대]",
      "channel": "woorichurch3",
      "duration": "5:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Lkhm7Q8UsJM",
      "title": "주 품에 품으소서 Still | cover by Gina",
      "channel": "Gina",
      "duration": "4:22",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Q5iXtYthZtY",
      "title": "Still 주 품에 품으소서 피아노 MR | CCM 반주 | 작은등불",
      "channel": "작은등불",
      "duration": "3:02",
      "tag": "반주·MR"
    }
  ],
  "91-3": [
    {
      "videoId": "Yi4upPJAIXU",
      "title": "지금은 엘리야 때처럼 (피아버전) / DAYS OF ELIJAH (FIA.ver) - 피아워십",
      "channel": "F.I.A",
      "duration": "5:20",
      "tag": "대표 찬양"
    },
    {
      "videoId": "QiJiKSxRODY",
      "title": "마커스워십 - 지금은 엘리야때처럼 (심종호 인도) Days of elijah",
      "channel": "MARKERS WORSHIP",
      "duration": "4:10",
      "tag": "워십·라이브"
    },
    {
      "videoId": "9zCQh2bLYxo",
      "title": "지금은 엘리야 때 처럼 (국악 Gospel Cover) | MR 트랙 포함",
      "channel": "DJesus 디제이 지저스",
      "duration": "4:11",
      "tag": "반주·MR"
    }
  ],
  "91-4": [
    {
      "videoId": "0y_rv9RFJvY",
      "title": "25 지존하신 주님 이름 앞에(Official Lyrics) | WLC2006",
      "channel": "ANOINTING",
      "duration": "6:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "JduJxr9zsig",
      "title": "지존하신 주님 이름 앞에 / JESUS, AT YOUR NAME - 피아워십",
      "channel": "F.I.A",
      "duration": "5:46",
      "tag": "워십·라이브"
    },
    {
      "videoId": "SOyKirB3KzE",
      "title": "[빛가운데 복음성가반주]지존하신 주님 이름앞에(원제 : Jesus at Your Name), MR",
      "channel": "빛가운데 인바이블",
      "duration": "3:38",
      "tag": "반주·MR"
    }
  ],
  "92-1": [
    {
      "videoId": "6COv4vwHuio",
      "title": "찬양하세",
      "channel": "MCAKCC - Topic",
      "duration": "2:21",
      "tag": "대표 찬양"
    },
    {
      "videoId": "r_tRz0x0HBE",
      "title": "찬양하세 / COME LET US SING - 피아워십",
      "channel": "F.I.A",
      "duration": "3:44",
      "tag": "워십·라이브"
    },
    {
      "videoId": "m6E_FP5Gadk",
      "title": "[율다우 반주] 찬양하세 피아노 반주 엠알 MR",
      "channel": "율다우CCM",
      "duration": "3:05",
      "tag": "반주·MR"
    }
  ],
  "92-2": [
    {
      "videoId": "ymtuqMbdABA",
      "title": "찬양의 제사드리며 (We bring the sacrifice of praise)",
      "channel": "The Potter - Topic",
      "duration": "3:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Ndms0N4sxgM",
      "title": "마커스워십 - 찬양의 제사 드리며 (심종호 인도) We bring the sacrifice of praise",
      "channel": "MARKERS WORSHIP",
      "duration": "5:07",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ng5lMghK_g8",
      "title": "[MR-Inst] 찬양의 제사 드리며 - 마커스 워십(MARKERS WORSHIP)[D Key, 멜로디 제거, 가사 버전] #mr #마커스 #마커스워십 #찬양 #예수님찬양 #음악",
      "channel": "바람(S.H)",
      "duration": "5:47",
      "tag": "반주·MR"
    }
  ],
  "92-3": [
    {
      "videoId": "pbIBMk6XYkU",
      "title": "창조의 아버지",
      "channel": "Release - Topic",
      "duration": "6:00",
      "tag": "대표 찬양"
    },
    {
      "videoId": "sn6w2VxtQx4",
      "title": "창조의 아버지 / LET YOUR GLORY FALL - 피아워십",
      "channel": "F.I.A",
      "duration": "7:36",
      "tag": "워십·라이브"
    },
    {
      "videoId": "W0VPsESxbtQ",
      "title": "[찬양MR] 창조의 아버지 MR | Worship Piano Accompaniment/ Piano Accompaniment / CCM Instrumental",
      "channel": "HMPC Praise",
      "duration": "3:37",
      "tag": "반주·MR"
    }
  ],
  "93-1": [
    {
      "videoId": "d4cnSMD-WEc",
      "title": "채우소서(내 영이 주를 구하고)",
      "channel": "찬양하는소연님",
      "duration": "3:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "WTEzrlMJ3yA",
      "title": "채우소서 (내영이주를구하고) - YES PRAISE  @SarangYES 남가주사랑의교회",
      "channel": "My Worship",
      "duration": "7:05",
      "tag": "워십·라이브"
    },
    {
      "videoId": "IAHQuzPOxv8",
      "title": "채우소서 (내 영이 주를 구하고 내 맘이 주를 향하네) || 피아노로 듣는 찬양 / Worship Piano",
      "channel": "매일의 호흡 Daily Breath",
      "duration": "5:03",
      "tag": "반주·MR"
    }
  ],
  "93-2": [
    {
      "videoId": "tea2kQ-jY7Q",
      "title": "예수전도단 - 처음과 나중 (The Beginning and the End) cover by 주희",
      "channel": "juhee_melody 주희멜로디 (주희)",
      "duration": "5:25",
      "tag": "대표 찬양"
    },
    {
      "videoId": "93DUDqxkiWM",
      "title": "[처음과나중 ] Track2_주님을 맞이하며(Here For You) / 예수전도단 서울화요모임",
      "channel": "예수전도단 화요모임 YWAM Worship Korea",
      "duration": "6:02",
      "tag": "워십·라이브"
    },
    {
      "videoId": "XQ9MLt2C-9o",
      "title": "[반주/가사] 처음과 나중(The Begining and the End) - 예수전도단 서울화요모임🎤 | MR | Instrumental",
      "channel": "GALPY MUSIC - 갈피 뮤직",
      "duration": "7:41",
      "tag": "반주·MR"
    }
  ],
  "93-3": [
    {
      "videoId": "WrwxD2o5hCg",
      "title": "천 번을 불러도  ** 소프라노 최정원",
      "channel": "[소프라노 최정원 찬양 OFFICIAL] ",
      "duration": "4:24",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Z1mxh9kzgK8",
      "title": "천 번을 불러도",
      "channel": "주리 - Topic",
      "duration": "4:04",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "WJcLd3zkEpk",
      "title": "[MR] 천 번을 불러도 (I have called a thousand times, but) | 가사 영상(Lyric Video)",
      "channel": "RAMP W",
      "duration": "3:59",
      "tag": "반주·MR"
    }
  ],
  "93-4": [
    {
      "videoId": "6Da7FiInK-g",
      "title": "천년이 두번 지나도",
      "channel": "러브 - Topic",
      "duration": "4:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "SUkXau6iq1A",
      "title": "천년이 두번 지나도",
      "channel": "Hosanna Singers - Topic",
      "duration": "3:43",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "aw3aBjC8jRc",
      "title": "[반주/가사] 천년이 두번 지나도 - WELOVE 🎤 MR",
      "channel": "GALPY MUSIC - 갈피 뮤직",
      "duration": "3:37",
      "tag": "반주·MR"
    }
  ],
  "94-1": [
    {
      "videoId": "m3pPRh9lTtw",
      "title": "염평안 - 천국이 내게 있네(feat.주리) Music Video(Lyrics)",
      "channel": "HISKINGDOM MUSIC Official",
      "duration": "5:29",
      "tag": "대표 찬양"
    },
    {
      "videoId": "qeEUiRsoCbk",
      "title": "천국이 내게 있네",
      "channel": "HISKINGDOM MUSIC Official",
      "duration": "5:53",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "uwMLn0vuNko",
      "title": "천국이 내게 있네 (MR)",
      "channel": "Yum Pyungahn - Topic",
      "duration": "5:23",
      "tag": "반주·MR"
    }
  ],
  "94-2": [
    {
      "videoId": "Xy8uUdy2Ci8",
      "title": "청년의 기도 - 손경민 (우혜림, 남궁정윤, 정다윗, 박시온, 배현미, 안혜연, 박한나), (햇살콩 캘리)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:32",
      "tag": "대표 찬양"
    },
    {
      "videoId": "DWbJs9fk-yU",
      "title": "청년의 기도 Pray of the Young (feat. 우혜림 Woo Hye Rim, 남궁정윤 Namgung Jeong...",
      "channel": "손경민 Son Kyung Min - Topic",
      "duration": "4:32",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "72f2U5GY9n8",
      "title": "청년의 기도 Pray of the Young (Instrumental)",
      "channel": "손경민 Son Kyung Min - Topic",
      "duration": "4:32",
      "tag": "반주·MR"
    }
  ],
  "94-3": [
    {
      "videoId": "m8UMa3G8LwM",
      "title": "[악보/찬양] 축복송 (때로는 너의 앞에) - 송정미",
      "channel": "찬양소리 Gospel",
      "duration": "4:09",
      "tag": "대표 찬양"
    },
    {
      "videoId": "8t0BnhOYBCs",
      "title": "축복송(때로는 너의 앞에) 찬양동영상 (송정미)",
      "channel": "남양주수동은혜교회",
      "duration": "4:09",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "cU5IacvEayc",
      "title": "[찬양MR] 축복송 ( 때로는 너의 앞에 ) 송정미",
      "channel": "윤슬의 찬양MR",
      "duration": "4:22",
      "tag": "반주·MR"
    }
  ],
  "94-4": [
    {
      "videoId": "Us6-moG1CeA",
      "title": "충만(무명이어도) Filled (covered by Family Worship)",
      "channel": "패밀리워십 Family Worship",
      "duration": "4:08",
      "tag": "대표 찬양"
    },
    {
      "videoId": "rMflpTyb97U",
      "title": "F.I.A - 충만 (피아버전) | Filled (FIA.ver)",
      "channel": "F.I.A",
      "duration": "4:11",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "0cx_vbKstis",
      "title": "[MR] 충만",
      "channel": "CCM 반주와 가사",
      "duration": "4:10",
      "tag": "반주·MR"
    }
  ],
  "95-1": [
    {
      "videoId": "TzTqKkWcSVM",
      "title": "03 크신 내 주님 (Official Lyrics) | 어노인팅예배캠프2018",
      "channel": "ANOINTING",
      "duration": "5:57",
      "tag": "대표 찬양"
    },
    {
      "videoId": "uqFpwMzKZ1c",
      "title": "03 크신 내 주님 (Official) | 어노인팅예배캠프2018",
      "channel": "ANOINTING",
      "duration": "6:07",
      "tag": "워십·라이브"
    },
    {
      "videoId": "tWCV9u33fu8",
      "title": "🎈크신 내 주님/복음. 찬송가👌Karaoke ,노래방, 악보.가사 🤷‍♂️MR ,songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "5:02",
      "tag": "반주·MR"
    }
  ],
  "95-2": [
    {
      "videoId": "-ahxDLmIr1A",
      "title": "[악보&찬양] '파송의 노래'   고형원 曲, 예수전도단 찬양",
      "channel": "흰구름머무는곳",
      "duration": "6:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "SrOOk0MpZyU",
      "title": "Manna Live [만나라이브] | 파송의 노래(A Song of Commission)",
      "channel": "Manna [만나]",
      "duration": "4:07",
      "tag": "워십·라이브"
    },
    {
      "videoId": "UF2-S5pZVqw",
      "title": "[파송의 노래] 성가반주 (가사포함)",
      "channel": "볼라 피아노",
      "duration": "5:37",
      "tag": "반주·MR"
    }
  ],
  "95-3": [
    {
      "videoId": "EJX_S68wGdc",
      "title": "평화의 노래",
      "channel": "Release - Topic",
      "duration": "4:36",
      "tag": "대표 찬양"
    },
    {
      "videoId": "bdabaKqY2y0",
      "title": "평화의 노래",
      "channel": "Soriel - Topic",
      "duration": "3:31",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "ZdIXZIC-Dm4",
      "title": "평화의 노래 MR",
      "channel": "Tommy blaise young Kim",
      "duration": "4:12",
      "tag": "반주·MR"
    }
  ],
  "95-4": [
    {
      "videoId": "ejhDbsoRqDI",
      "title": "12 풀은 마르고 (Official Lyrics) | 어노인팅 6집",
      "channel": "ANOINTING",
      "duration": "5:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "pE37486bH0s",
      "title": "풀은 마르고 (Live)",
      "channel": "GIFTED - Topic",
      "duration": "4:34",
      "tag": "워십·라이브"
    },
    {
      "videoId": "QhIX7-vPeOs",
      "title": "풀은 마르고 MR/INSTㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "4:46",
      "tag": "반주·MR"
    }
  ],
  "96-1": [
    {
      "videoId": "qoSWuEn7d6g",
      "title": "07 하나님 날 위해 (Official) | 어노인팅 8집",
      "channel": "ANOINTING",
      "duration": "3:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "uLQJucLLpbo",
      "title": "07 하나님 날 위해 (Official Lyrics) | 어노인팅 8집",
      "channel": "ANOINTING",
      "duration": "3:08",
      "tag": "워십·라이브"
    },
    {
      "videoId": "i33G8U7L0Ns",
      "title": "하나님 날 위해 God Has Prepared for Me   l Anointing CLIP l 22.0303",
      "channel": "ANOINTING",
      "duration": "5:08",
      "tag": "은혜 찬양"
    }
  ],
  "96-2": [
    {
      "videoId": "RXqk-EeAAbw",
      "title": "하나님 어린양 독생자 예수",
      "channel": "WIND WORSHIP - Topic",
      "duration": "6:17",
      "tag": "대표 찬양"
    },
    {
      "videoId": "GuUpEujREPw",
      "title": "하나님 어린양 독생자 예수(Lamb of God) - 이승윤 목사: 프로스퀴네오 워십 [19.10.11]",
      "channel": "한성교회 Happy People",
      "duration": "7:06",
      "tag": "워십·라이브"
    },
    {
      "videoId": "mnHgZcqdeMc",
      "title": "하나님 어린양 독생자 예수/송축하리라 (Lamb of God, Holy One) [INST]ㅣShiE K Ver.",
      "channel": "Team ShiE K",
      "duration": "6:09",
      "tag": "반주·MR"
    }
  ],
  "96-3": [
    {
      "videoId": "1Vf0sr5eNu8",
      "title": "하나님만이 Only God (feat. 별 Byul)",
      "channel": "유은성 You Eun Sung - Topic",
      "duration": "4:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "sD6djYZ3CQk",
      "title": "빛나라 [김석균성가합창곡집2] 21. 하나님만이 해답입니다(arr.백종현) -합창",
      "channel": "빛나라TV",
      "duration": "4:28",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "0YxZ5ZJU34s",
      "title": "좋은만남 워십자료 #49 오직 하나님만이",
      "channel": "새벽날개",
      "duration": "0:58",
      "tag": "워십·라이브"
    }
  ],
  "97-1": [
    {
      "videoId": "dARcELsz5EU",
      "title": "하나님께서 당신을 통해 - 예수전도단 캠퍼스워십 1집 (예배찬양/찬양영상/예배PPT/CCM)",
      "channel": "만능아빠",
      "duration": "3:03",
      "tag": "대표 찬양"
    },
    {
      "videoId": "RwbX8Es5zkE",
      "title": "[악보&찬양]  '하나님께서 당신을 통해'   (김영범 曲,  예수전도단)",
      "channel": "흰구름머무는곳",
      "duration": "3:05",
      "tag": "워십·라이브"
    },
    {
      "videoId": "5dfejP4zWmY",
      "title": "(쉬운 찬양반주) 하나님께서 당신을 통해 G / 나도 반주자다, 프로젝트♥",
      "channel": "솔라쌤 피아노 Solla Piano",
      "duration": "3:01",
      "tag": "반주·MR"
    }
  ],
  "97-2": [
    {
      "videoId": "uaCYFoGMeng",
      "title": "[Live Clip] 하나님의 그늘 아래 - 한성욱 사,곡 | 조찬미",
      "channel": "HISKINGDOM MUSIC Official",
      "duration": "2:40",
      "tag": "대표 찬양"
    },
    {
      "videoId": "3-_zgaCX6BY",
      "title": "하나님의 그늘 아래 | Ainos Worship",
      "channel": "AINOS Worship Official & Creative Team (아이노스)",
      "duration": "6:03",
      "tag": "워십·라이브"
    },
    {
      "videoId": "sRTHtSJQEQg",
      "title": "[셀루랄라] 하나님의 그늘 아래 MR / A key",
      "channel": "셀루랄라",
      "duration": "4:33",
      "tag": "반주·MR"
    }
  ],
  "97-3": [
    {
      "videoId": "G9OMG1bL5m8",
      "title": "하나님의 열심 - 우미쉘",
      "channel": "CCMHUB Official",
      "duration": "5:30",
      "tag": "대표 찬양"
    },
    {
      "videoId": "v3gggcv25Ks",
      "title": "하나님의 열심 Zeal of God | 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "5:50",
      "tag": "워십·라이브"
    },
    {
      "videoId": "no7ka8JZAwo",
      "title": "[샬롬 My Dear] 하나님의 열심_러빔 (Luvim) Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:13",
      "tag": "반주·MR"
    }
  ],
  "97-4": [
    {
      "videoId": "WU-AC5F0iEg",
      "title": "[3분찬양] 하나님은 실수하지 않으신다네(God makes no mistake) - FAITH WORSHIP | ENG SUB | Korean CCM | LIVE",
      "channel": "FAITH WORSHIP",
      "duration": "3:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "1qMbW5U3lUY",
      "title": "[가사첨부] 하나님은 실수하지 않으신다네 - 최용덕 (찬양, KOREAN GOSPEL, CCM)",
      "channel": "ONLY BY GRACE",
      "duration": "5:01",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "btS84EaOPP4",
      "title": "하나님은 실수하지 않으신다네 MR | 비컴퍼니 C key | vocal cut",
      "channel": "PT윤 미니스트리",
      "duration": "4:59",
      "tag": "반주·MR"
    }
  ],
  "98-1": [
    {
      "videoId": "v2WOHXgT1lA",
      "title": "하나님의 약속 The Promise of God - 옹기장이 / 축복의 찬양",
      "channel": "옹기장이선교단 Official",
      "duration": "4:54",
      "tag": "대표 찬양"
    },
    {
      "videoId": "crp8Pz6DkAc",
      "title": "하나님의 약속 (축복송)",
      "channel": "Release - Topic",
      "duration": "4:36",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "ht4E8Q-wPzk",
      "title": "CCM) 하나님의 약속(The Promise of God) |멜로디들리는피아노반주악보 / C, Bb, A key 악보링크",
      "channel": "JINPIANO",
      "duration": "2:32",
      "tag": "반주·MR"
    }
  ],
  "98-2": [
    {
      "videoId": "Yxl4BzGEDPQ",
      "title": "하나님의 은혜",
      "channel": "Jong Ho Park - Topic",
      "duration": "5:14",
      "tag": "대표 찬양"
    },
    {
      "videoId": "GQZepNyky6E",
      "title": "[가사비디오] 하나님의 은혜 by 소리엘",
      "channel": "Beecompany 비컴퍼니",
      "duration": "5:27",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "rFFQFSq0PRo",
      "title": "피아노MR / 하나님의 은혜 D Key /나를 지으신 이가 하나님 반주 -  보컬 솔로를 위한 피아노 찬양 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "6:04",
      "tag": "반주·MR"
    }
  ],
  "98-3": [
    {
      "videoId": "dzndd0Dgo_I",
      "title": "청춘찬양단 - 하늘의 해와 달들아 베이스 Bass cover",
      "channel": "ki du Jung정기두",
      "duration": "4:45",
      "tag": "대표 찬양"
    },
    {
      "videoId": "8wH7KXsC2eE",
      "title": "하늘의 해와 달들아 - 수원성교회 조이찬양팀 2022",
      "channel": "개그주현",
      "duration": "4:56",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "QJf85gmAsuQ",
      "title": "[CCM MR] \"하늘의 해와 달들아\" 피아노 반주 ",
      "channel": "Grace Fingers_은혜가락",
      "duration": "2:45",
      "tag": "반주·MR"
    }
  ],
  "98-4": [
    {
      "videoId": "Xiy8Ling714",
      "title": "하나님은 너를 지키시는 자, 그의 생각 - 마커스워십 | 소진영 인도 | The Lord is your protector, His thoughts",
      "channel": "MARKERS WORSHIP",
      "duration": "6:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "x-E-GE_uPZI",
      "title": "F.I.A LIVE WORSHIP - 하나님은 너를 지키시는 자 (피아버전) | The Lord Watches Over You (FIA.ver)",
      "channel": "F.I.A",
      "duration": "5:07",
      "tag": "워십·라이브"
    },
    {
      "videoId": "iCqxOGCnHtA",
      "title": "하나님은 너를 지키시는 자_Piano 반주_E, F",
      "channel": "Music도네이션",
      "duration": "4:15",
      "tag": "반주·MR"
    }
  ],
  "99-1": [
    {
      "videoId": "ng_mgGbQ7PE",
      "title": "05_하늘에 계신 우리 아버지(Official Lyrics) | 어노인팅예배캠프2016",
      "channel": "ANOINTING",
      "duration": "7:27",
      "tag": "대표 찬양"
    },
    {
      "videoId": "wIPtQ8EMg34",
      "title": "[중앙아트] ‘중앙성가 48집’ 30. 하늘에 계신 우리 아버지 - 합창",
      "channel": "중앙아트TV",
      "duration": "4:15",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "CT9WyqN9QmI",
      "title": "[중앙아트] ‘중앙성가 48집’ 30. 하늘에 계신 우리 아버지 - 반주",
      "channel": "중앙아트TV",
      "duration": "4:15",
      "tag": "반주·MR"
    }
  ],
  "99-2": [
    {
      "videoId": "oAch-uRXyQg",
      "title": "하늘을 바라 보라-유자매 Lift Your Eyes to Heaven",
      "channel": "JLCLUB (제이엘클럽) - Topic",
      "duration": "4:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "_lr3hJYPT0w",
      "title": "151115 유빌라테 콜렉션3집 2 하늘을 바라보라 00합창",
      "channel": "호산나찬양대 []영암교회[]",
      "duration": "3:30",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "0YI4Aws9kvA",
      "title": "#부부찬양 05_주님의 솜씨(하늘을 바라 보라) 무반주, 한국어 자막",
      "channel": " UDmission",
      "duration": "2:21",
      "tag": "반주·MR"
    }
  ],
  "99-3": [
    {
      "videoId": "9zRJ36iR4mQ",
      "title": "03 하늘 위에 주님밖에(Official Lyrics) | WLC2004",
      "channel": "ANOINTING",
      "duration": "6:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "XtUYy310NFw",
      "title": "하늘 위에 주님 밖에 (피아버전) / GOD IS THE STRENGTH OF MY HEART (FIA.ver) - 피아워십",
      "channel": "F.I.A",
      "duration": "4:27",
      "tag": "워십·라이브"
    },
    {
      "videoId": "k3UyD6ESxM4",
      "title": "[샬롬 My Dear] 하늘 위에 주님밖에_제이어스 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:09",
      "tag": "반주·MR"
    }
  ],
  "99-4": [
    {
      "videoId": "uu68Zn56jWA",
      "title": "하나님은 우리의 피난처가 되시며...",
      "channel": "정경주 Kay Werho - Topic",
      "duration": "4:26",
      "tag": "대표 찬양"
    },
    {
      "videoId": "RgHrJ3r-N4o",
      "title": "[온누리워십 순모임찬양] 하나님은 우리의 피난처가 되시며",
      "channel": "온누리워십",
      "duration": "4:12",
      "tag": "워십·라이브"
    },
    {
      "videoId": "exhZoNZ3PpA",
      "title": "[찬양MR] 하나님은 우리의 피난처가 되시며",
      "channel": "윤슬의 찬양MR",
      "duration": "3:31",
      "tag": "반주·MR"
    }
  ],
  "100-1": [
    {
      "videoId": "ovjWMKsks2Y",
      "title": "피아워십 정규앨범 2022 - 하나님의 부르심 (Official) | The Calling Of God (Official)",
      "channel": "F.I.A",
      "duration": "4:25",
      "tag": "대표 찬양"
    },
    {
      "videoId": "tl-ZLufM4gM",
      "title": "하나님의 부르심",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:22",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "nfyZRCRD0Dg",
      "title": "[MR] 하나님의 부르심",
      "channel": "CCM 반주와 가사",
      "duration": "4:30",
      "tag": "반주·MR"
    }
  ],
  "100-2": [
    {
      "videoId": "TA0qBWcDwZU",
      "title": "하나님의 세계 - WAYHOME (Official Audio)",
      "channel": "WAYHOME",
      "duration": "4:34",
      "tag": "대표 찬양"
    },
    {
      "videoId": "AMMSKHJC8OU",
      "title": "하나님의 세계 The World My Lord Resides | 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "3:58",
      "tag": "워십·라이브"
    },
    {
      "videoId": "wfG-x9GPeV4",
      "title": "피아노MR /하나님의 세계(홍이삭) C Key MR / 반주 - 여자 보컬 솔로를 위한 피아노 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "3:47",
      "tag": "반주·MR"
    }
  ],
  "100-3": [
    {
      "videoId": "gk5fEWkX8EU",
      "title": "주는 나의 (하나님이시여) - 소진영 인도 | 마커스워십",
      "channel": "MARKERS WORSHIP",
      "duration": "6:15",
      "tag": "대표 찬양"
    },
    {
      "videoId": "XuVSDCHV7lY",
      "title": "[악보&찬양] '하나님이시여'   유상렬 曲, 소리엘 찬양",
      "channel": "흰구름머무는곳",
      "duration": "4:16",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "k5cAYJYKh28",
      "title": "피아노MR/ 하나님이시여 Bb Key MR/ My God Track ㅡ 보컬 솔로를 위한 찬양 반주 (가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:49",
      "tag": "반주·MR"
    }
  ],
  "100-4": [
    {
      "videoId": "46EampIZ-FA",
      "title": "한사람 - 손경민, 김정희",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:47",
      "tag": "대표 찬양"
    },
    {
      "videoId": "8c4F0S2xxOM",
      "title": "한 사람",
      "channel": "Release - Topic",
      "duration": "4:32",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "18b-7IAOKuI",
      "title": "한 사람 - 아이노스 MR 가사",
      "channel": "새울산 조이풀 중창단",
      "duration": "4:04",
      "tag": "반주·MR"
    }
  ],
  "101-1": [
    {
      "videoId": "1svNf-7r-C8",
      "title": "항해자 Sailor- 밴드 나마스테 백석동성당 찬양 공동체 (Officiall_Music)",
      "channel": "밴드나마스테",
      "duration": "6:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Qvdt_gi0D70",
      "title": "25-2 15주차 주일찬양 항해자",
      "channel": "HD Chamber & Choir_official",
      "duration": "4:56",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "DdjA35MZNSo",
      "title": "[샬롬 My Dear] 항해자_시와 그림 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "5:15",
      "tag": "반주·MR"
    }
  ],
  "101-2": [
    {
      "videoId": "_nLgCzP6Rvs",
      "title": "[크크므] 해 뜨는 데부터 - 키모키모킴 | 날씨가 다 했다☀️ | 신두리해안사구 | ccm 커버 |",
      "channel": "키모키모킴 Official",
      "duration": "2:26",
      "tag": "대표 찬양"
    },
    {
      "videoId": "qysmKwGBXEg",
      "title": "02 해 뜨는 데부터 / 03 손을 높이 들고 / 04 기뻐하며 왕께(Official Lyrics) | WLC2007",
      "channel": "ANOINTING",
      "duration": "6:49",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "CQyR88KUBYM",
      "title": "[CCM피아노] 손을 높이 들고 + 해 뜨는 데 부터 피아노 반주 - YS MUSIC",
      "channel": "YS MUSIC",
      "duration": "2:48",
      "tag": "반주·MR"
    }
  ],
  "101-3": [
    {
      "videoId": "tqvaGtNJMo8",
      "title": "행복 -아이빅밴드(IBIG BAND),지선 (JI SUN)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:46",
      "tag": "대표 찬양"
    },
    {
      "videoId": "LCscWAAg-lg",
      "title": "행복 - 손경민(작사,작곡자) 목사, 김정희",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:30",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "m-rVZsvreGU",
      "title": "행복 | CCM 피아노 반주 MR | 틀어놓고 부를 수 있는 특송 반주 C → D Key (가사)",
      "channel": "바이블리피아노 Biblee Piano",
      "duration": "3:18",
      "tag": "반주·MR"
    }
  ],
  "101-4": [
    {
      "videoId": "rKRQXBz8wFQ",
      "title": "하나님의 어린 양 (보라 세상 죄를 지고 가는, 고형원) - 히스킹덤워십 with 조찬미 | 사순절찬양",
      "channel": "HISKINGDOM WORSHIP",
      "duration": "4:00",
      "tag": "대표 찬양"
    },
    {
      "videoId": "BWHszwsTrGE",
      "title": "[PPT 악보 & CCM] 하나님의 어린양 (보라 세상 죄를 지고 가는)-예수전도단",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:13",
      "tag": "워십·라이브"
    },
    {
      "videoId": "9mpChN9vLWM",
      "title": "하나님의 어린 양-반주음악 / The Lamb of God-Accompaniment",
      "channel": "고형원의노래공방 SongStudio KOH",
      "duration": "4:13",
      "tag": "반주·MR"
    }
  ],
  "102-1": [
    {
      "videoId": "q9Q3qzDlikw",
      "title": "할렐루야 찬양 예수 (예수전도단 화요모임)",
      "channel": "Faith Guide 더좋은소망",
      "duration": "3:54",
      "tag": "대표 찬양"
    },
    {
      "videoId": "1rgZiqTF_Pw",
      "title": "06. 할렐루야 찬양 예수 (Hallelujah Praise Jesus) | 예수전도단 화요모임 1집 | with. lyrics",
      "channel": "revival of rotem",
      "duration": "3:56",
      "tag": "워십·라이브"
    },
    {
      "videoId": "1vcrvJ0U_uY",
      "title": "할렐루야 찬양 예수 (미가엘복음성가반주 구.1665장)",
      "channel": "찬양소리 Gospel",
      "duration": "1:30",
      "tag": "반주·MR"
    }
  ],
  "102-2": [
    {
      "videoId": "nO40dp95g3g",
      "title": "옹기장이 라이브워십-할렐루야 전능하신 주께서 다스리네&우리 함께 기뻐해",
      "channel": "옹기장이선교단 Official",
      "duration": "6:33",
      "tag": "대표 찬양"
    },
    {
      "videoId": "grLJkrTxP0Y",
      "title": "할렐루야 전능하신 주께서 다스리네 Hallelujah Our God Reigns",
      "channel": "The Potter - Topic",
      "duration": "2:48",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "2vANRiVQ1Tk",
      "title": "할렐루야 전능하신 주께서 다스리네 Hallelujah Our God Reigns (Instrumental)",
      "channel": "The Potter - Topic",
      "duration": "2:46",
      "tag": "반주·MR"
    }
  ],
  "102-3": [
    {
      "videoId": "FNFUvrAO3VQ",
      "title": "01 희망의 노래 (Official Lyrics) | 어노인팅예배캠프2015",
      "channel": "ANOINTING",
      "duration": "4:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "gur3NIF1AzI",
      "title": "[악보&찬양]  '희망의 노래'   (한재호, 김민영 曲, 어노인팅)",
      "channel": "흰구름머무는곳",
      "duration": "4:26",
      "tag": "워십·라이브"
    },
    {
      "videoId": "KggBI5YbcWc",
      "title": "[샬롬 My Dear] 희망의 노래_어노인팅 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:35",
      "tag": "반주·MR"
    }
  ]
};

export function extractYouTubeVideoId(input) {
  const rawInput = String(input || '').trim();
  if (!rawInput) return null;
  if (/^[A-Za-z0-9_-]{11}$/.test(rawInput)) return rawInput;
  const match = rawInput.match(/(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=|live\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
}

export function normalizeYouTubeTrack(item, defaultTag = '직접 등록') {
  if (!item) return null;
  if (typeof item === 'string') {
    const videoId = extractYouTubeVideoId(item);
    if (!videoId) return null;
    return {
      videoId,
      title: '사용자 등록 찬양 영상',
      channel: '',
      duration: '',
      tag: defaultTag,
      url: `https://www.youtube.com/watch?v=${videoId}`,
      isCustom: true,
    };
  }
  const videoId = extractYouTubeVideoId(item.videoId || item.url || '');
  if (!videoId) return null;
  return {
    videoId,
    title: String(item.title || '찬양 영상').trim(),
    channel: String(item.channel || '').trim(),
    duration: String(item.duration || '').trim(),
    tag: String(item.tag || defaultTag).trim(),
    url: `https://www.youtube.com/watch?v=${videoId}`,
    isCustom: Boolean(item.isCustom),
  };
}

export function normalizeAudioTrack(item, fallbackTitle = '자체 음원 (MP3)') {
  if (!item) return null;
  const url = typeof item === 'string' ? item.trim() : String(item.url || '').trim();
  if (!url || !/^https?:\/\//i.test(url)) return null;
  return {
    url,
    title: typeof item === 'object' && item.title ? String(item.title).trim() : fallbackTitle,
    tag: typeof item === 'object' && item.tag ? String(item.tag).trim() : '자체 음원',
    duration: typeof item === 'object' && item.duration ? String(item.duration).trim() : '',
  };
}

export function buildYouTubeSearchUrl(title, suffix = '복음성가 찬양') {
  const clean = String(title || '').replace(/(?<=[가-힣])\s*[12]$/, '').trim();
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${clean} ${suffix}`.trim())}`;
}
