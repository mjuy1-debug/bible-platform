// 복음성가 382곡 유튜브 실매칭 데이터 & 하이브리드 미디어 유틸리티
// - 모든 videoId는 실제 YouTube 검색 + oEmbed 재생/임베드 검증을 통과한 항목입니다.
// - 자체 음원(Cloudflare R2/MP3/M4A) 및 추가 유튜브 링크는 Firestore bulletins/ccmLibrary/items 에서 실시간 병합됩니다.

export const CCM_YOUTUBE_LINKS = {
  "41": [
    {
      "videoId": "iDnjP2_s_2w",
      "title": "[악보 찬양] 마라나타 (새하늘 새땅 새천년)",
      "channel": "남교회 MasanNamChurch",
      "duration": "5:13",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Pe9nu-07wpk",
      "title": "30장 새 하늘과 새땅.#새하늘새땅, #찬양, #CCM, #worship, #기독교음악, #요한계시록, #영원한소망, #천국, #주님의영광, #할렐루야, #찬송가, #복음성가,",
      "channel": "하늘소리찬양",
      "duration": "3:19",
      "tag": "워십·라이브"
    },
    {
      "videoId": "bMsUqOo_9Uw",
      "title": "새 하늘, 새 땅, 새 천년 - 하나님의 사람들 2집 Pour Outㅣ막그릇 선교사(목사) / 하나님의 사람들",
      "channel": "하나님의 사람들ㅣ생명의 행진 / LIFE MARCH",
      "duration": "5:21",
      "tag": "은혜 찬양"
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
      "videoId": "Dfw0u0O5ETo",
      "title": "샬롬(김도현) cover",
      "channel": "WAYHOME",
      "duration": "4:57",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "iyp-KWKyBJ8",
      "title": "샬롬 (Shalom) ㅣPiano coverㅣ김도현ㅣ내니 두려워 말아라",
      "channel": "진희뮤직(珍熹)",
      "duration": "3:56",
      "tag": "반주·MR"
    }
  ],
  "73": [
    {
      "videoId": "7a8Yt-UmvdE",
      "title": "은혜 아니면(복음성가,CCM, Gospel song) - 악보 . 엘프 MR. 노래연습 💙Alto Saxophone 앨토색소폰 💙",
      "channel": "백현미 meeTV",
      "duration": "5:10",
      "tag": "대표 찬양"
    },
    {
      "videoId": "nmafBfCphMA",
      "title": "은혜 아니면 by 김대환  \"Could Not Do Without Thy Grace\" (Eng Sub)",
      "channel": "Beecompany 비컴퍼니",
      "duration": "5:08",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "NK8TOhhb2LY",
      "title": "[ccm반주] 은혜 아니면 MR | 조성은 | lyric video",
      "channel": "유디mr 팩토리",
      "duration": "4:50",
      "tag": "반주·MR"
    }
  ],
  "1-1": [
    {
      "videoId": "IP6m9_lwpGg",
      "title": "[CCM커버] 가장 빛난 별ㅣ히즈윌 (매일찬송가&주희 Ver.)",
      "channel": "매일찬송가365일",
      "duration": "4:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "u8lPEaCyhpQ",
      "title": "[악보&찬양]  '가장 빛난 별'  (장진숙 曲, 히즈윌   정향란,김성민)",
      "channel": "흰구름머무는곳",
      "duration": "4:00",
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
      "videoId": "OF9sNHd45TM",
      "title": "감사(손경민)-CCM 복음성가 - CCM찬양praise of grace 악보score. MR. 노래연습 singing practice.가사.계이름표기💙Alto Saxophone💙",
      "channel": "백현미 meeTV",
      "duration": "4:03",
      "tag": "대표 찬양"
    },
    {
      "videoId": "HzLhlbCZ0M0",
      "title": "[찬양MR]감사(손경민)| piano by 지영",
      "channel": "윤지영ccm🎤🎹",
      "duration": "3:14",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "HEZp27kTGuU",
      "title": "감사(Thanks) - 손경민ㅣCCM 피아노 반주/악보",
      "channel": "늄뉴미쌤의 피아노 Yums_piano",
      "duration": "4:32",
      "tag": "반주·MR"
    }
  ],
  "1-3": [
    {
      "videoId": "32qW4jJ6lKI",
      "title": "(찬양) 감사로 제사를",
      "channel": "리버사이드워십",
      "duration": "3:39",
      "tag": "워십·라이브"
    },
    {
      "videoId": "LZjd5v5zgnw",
      "title": "감사로 제사를 드리는 자가 나를 영화롭게 하나니",
      "channel": "Jong Ho Park - Topic",
      "duration": "3:47",
      "tag": "대표 찬양"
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
      "videoId": "NJosl4F9Svw",
      "title": "[PPT 악보 & CCM] 감사함으로-마커스워십 Markers Worship",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:17",
      "tag": "워십·라이브"
    },
    {
      "videoId": "0kPTuHEhtnk",
      "title": "[샬롬 My Dear] 감사함으로_마커스워십 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:22",
      "tag": "워십·라이브"
    },
    {
      "videoId": "8ij1875Jt8U",
      "title": "[진짜반주] 감사함으로 (With Thanks) | 마커스 | 반주악보 포함 | 감사함으로 반주는 이 영상으로 종결 | 재즈보이싱으로 반주하기 | CCM 건반, 예배반주 따라하기",
      "channel": "은성피아노 | SILVER PIANO",
      "duration": "4:18",
      "tag": "반주·MR"
    }
  ],
  "2-1": [
    {
      "videoId": "W7xZS7Ps4TU",
      "title": "[PPT 악보] 물 위를 걸어오라 - 시와 그림",
      "channel": "삶은 힘이다(Psalms = Hymns)",
      "duration": "4:56",
      "tag": "대표 찬양"
    },
    {
      "videoId": "rSmegHVf0gM",
      "title": "[악보&찬양]  '걸어오라'   (by - 지혜로운소리   자작곡)",
      "channel": "흰구름머무는곳",
      "duration": "5:19",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "a2hmSw7sPfc",
      "title": "🚙물 위를 걸어오라/ 복음 성가*찬송가    ✨ MR* 노래방, 악보.가사 👍Karaoke songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "4:53",
      "tag": "반주·MR"
    }
  ],
  "2-2": [
    {
      "videoId": "Za-JUKlF60M",
      "title": "[어린이 CCM 찬양] 거룩하신 하나님 주께 감사 드리세 (악보) - 열두광주리",
      "channel": "Grace Moon Gospel",
      "duration": "4:43",
      "tag": "대표 찬양"
    },
    {
      "videoId": "n8KBNnKc0Cw",
      "title": "거룩하신 하나님 주께 감사드리세",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "3:43",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "e1A188Joeec",
      "title": "💿찬양MR💿「거룩하신 하나님」 by 지혜로운소리ㅣEb keyㅣbpm 70ㅣGive ThanksㅣccmMRㅣ성가대곡ㅣ피아노반주ㅣccm반주ㅣccmMRㅣ여자찬양",
      "channel": "지혜로운소리",
      "duration": "5:12",
      "tag": "반주·MR"
    }
  ],
  "2-3": [
    {
      "videoId": "c022sE5v8W8",
      "title": "[PPT 악보 & CCM] 거친 길 위를 걸어갈 때도 Even when I walk on rough roads-마커스워십",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:10",
      "tag": "워십·라이브"
    },
    {
      "videoId": "MHFUrc-kKw8",
      "title": "[찬양] 강인선 - 거친 길 위를 걸어갈 때도｜원곡 : 마커스워십｜갓쏭｜쏭스튜디오｜ccm｜찬양",
      "channel": "갓쏭 God's Song",
      "duration": "4:33",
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
      "videoId": "uMMS2JuqiFQ",
      "title": "광야를 지나며 (히즈윌) - 헤븐피아노 CCM 워십악보 1집 수록곡",
      "channel": "헤븐피아노_HeavenPiano",
      "duration": "4:53",
      "tag": "워십·라이브"
    },
    {
      "videoId": "vyNatQw06w8",
      "title": "히즈윌 3집 '광야를 지나며' (MR, 가사, Eng. Sub.)",
      "channel": "히즈윌 HisWill Official",
      "duration": "4:56",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ii-f419k4AE",
      "title": "[CCM] (반주) 광야를 지나며 - 히즈윌 3집 (가사자막) HISWILL (MR - Db(C#) key)",
      "channel": "Ellie B",
      "duration": "4:54",
      "tag": "반주·MR"
    }
  ],
  "3-1": [
    {
      "videoId": "Wmva5-aXOkg",
      "title": "[악보&찬양] '교회여 일어나라'   전은주 曲, 노수미&호산나싱어즈",
      "channel": "흰구름머무는곳",
      "duration": "4:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "x9EXBcvPecU",
      "title": "[PPT 악보] 교회여 일어나라 - 노수미&호산나싱어즈",
      "channel": "삶은 힘이다(Psalms = Hymns)",
      "duration": "4:19",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "sjCuzcAHA4I",
      "title": "[CCM 반주] 교회여 일어나라(어노인팅 10집) - CCM 반주법, 피아노 건반 반주",
      "channel": "반주하는 Samuel Park",
      "duration": "3:56",
      "tag": "반주·MR"
    }
  ],
  "3-2": [
    {
      "videoId": "pXArFoowWxI",
      "title": "[찬양 가사] 그 길 따라가요 - 애드(Add)",
      "channel": "Shelter Music Box",
      "duration": "5:03",
      "tag": "대표 찬양"
    },
    {
      "videoId": "GeALFnbjNWc",
      "title": "그 길 따라 MR",
      "channel": "디사이플스 - Topic",
      "duration": "5:38",
      "tag": "반주·MR"
    },
    {
      "videoId": "c6xhlRKMGgo",
      "title": "[악보&찬양] '그 길 따라'   정신호 曲, 찬양,디사이플스",
      "channel": "흰구름머무는곳",
      "duration": "5:34",
      "tag": "은혜 찬양"
    }
  ],
  "3-3": [
    {
      "videoId": "nDLb1RBmWwA",
      "title": "🎵그 얘기 들어봤니[피아노MR]간단버전-악보-히즈윌(🎹Bb키)",
      "channel": "지니워십 JINI WORSHIP",
      "duration": "3:12",
      "tag": "워십·라이브"
    },
    {
      "videoId": "U-_mWv9ahbY",
      "title": "[샬롬 My Dear] 그 얘기 들어봤니_히즈윌 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "3:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "CUYvZQNEDU4",
      "title": "[CCM 피아노] 그 얘기 들어봤니 Ckey 피아노 반주 | 찬양 코드 반주 악보",
      "channel": "건반자매",
      "duration": "2:50",
      "tag": "반주·MR"
    }
  ],
  "3-4": [
    {
      "videoId": "7WlnwmVH7HI",
      "title": "[CCM]그 은혜로만 - 히즈윌 2집 (가사) HISWILL",
      "channel": "PRAISE G",
      "duration": "4:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "7A-XVnQyOLE",
      "title": "[CCM ON] 그 은혜로만 - 나의 나 된 것은 오직 주님의 은혜",
      "channel": "CCM ON | 오늘도 찬양 ON",
      "duration": "3:29",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "YkzfzJedHL8",
      "title": "[히즈윌 MR] 108 그 은혜로만(Inst) [예수님찬양 새찬양]",
      "channel": "한결쌤TV",
      "duration": "4:24",
      "tag": "반주·MR"
    }
  ],
  "4-1": [
    {
      "videoId": "1330aUGZ2Mk",
      "title": "그가 내 안에, 내가 그 안에 - asher CCM/LYRICS/찬양/가사",
      "channel": "DailyHaul",
      "duration": "4:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "dst_k7tbFvk",
      "title": "[악보&찬양] '제이어스 그가 내 안에'",
      "channel": "흰구름머무는곳",
      "duration": "5:31",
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
      "videoId": "ccSzafFIk3E",
      "title": "[가사첨부] 그럼에도불구하고 - 시와 그림 (가사첨부, 찬양, CCM)",
      "channel": "ONLY BY GRACE",
      "duration": "5:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "f4mNUEynLtY",
      "title": "[악보&찬양]  '그럼에도 불구하고'   조영준 曲, 시와그림 찬양",
      "channel": "흰구름머무는곳",
      "duration": "5:14",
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
      "videoId": "LHdw9pAWJcQ",
      "title": "[찬양] 권한나 - 그 사랑이 내려와 (원곡 : Jeremy Edwardson, Ian McIntosh)｜#갓쏭 #CCM #찬양 #더가스펠 #권한나 #그사랑이내려와 #어노인팅",
      "channel": "갓쏭 God's Song",
      "duration": "4:15",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ggDIM9enfvU",
      "title": "[3분찬양] 그 사랑이 내려와(That love comes down) - FAITH WORSHIP | ENG SUB | Korean CCM | LIVE",
      "channel": "FAITH WORSHIP",
      "duration": "3:38",
      "tag": "워십·라이브"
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
      "videoId": "X2TpugtLb_k",
      "title": "그리 아니하실지라도  #ccm #악보찬양 #무간주 #예배찬양 #ppt찬양",
      "channel": "양산행복한교회",
      "duration": "2:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "PaZgmrwMoc0",
      "title": "복음성가[CCM]-그리 아니 하실지라도- [색소폰찬양 : 박종우]",
      "channel": "박종우",
      "duration": "3:35",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "rGWXq7KtcjQ",
      "title": "[교회반주 꿀팁] '그리 아니하실지라도' 반주영상 | CCM 반주법, 찬양반주 영상",
      "channel": "재즈피아노 와이준 YJOON",
      "duration": "2:39",
      "tag": "반주·MR"
    }
  ],
  "5-1": [
    {
      "videoId": "62D2Rz2N0-0",
      "title": "[찬양] 박혜선 - 그의 생각 (작곡 : 조준모)｜#갓쏭 #hymn #CCM #찬양 #더가스펠 #어노인팅 #그의생각",
      "channel": "갓쏭 God's Song",
      "duration": "4:51",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Xiy8Ling714",
      "title": "하나님은 너를 지키시는 자, 그의 생각 - 마커스워십 | 소진영 인도 | The Lord is your protector, His thoughts",
      "channel": "MARKERS WORSHIP",
      "duration": "6:07",
      "tag": "워십·라이브"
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
      "videoId": "2-S6xUm52j0",
      "title": "[악보형 찬양] 기뻐하며 승리의 노래 by 다노워십",
      "channel": "새찬송가 & 찬양 악보 동영상 (PPT 예배용)",
      "duration": "3:20",
      "tag": "워십·라이브"
    },
    {
      "videoId": "RcPkCWqL2Qo",
      "title": "기뻐하며승리의노래 - 더원워십 (윤주형 목사님) The One Worship @수영로교회",
      "channel": "My Worship",
      "duration": "3:04",
      "tag": "워십·라이브"
    },
    {
      "videoId": "8dqvfFofivs",
      "title": "7장 기뻐하며 승리의 노래 부르리 피아노반주 MR [밀라노한마음교회찬양집 찬양의제사드리며] [Harpiano]",
      "channel": "Harpiano",
      "duration": "2:32",
      "tag": "반주·MR"
    }
  ],
  "5-3": [
    {
      "videoId": "T438KPMVnYY",
      "title": "[CCM] 기쁨의 날 주시네 - 마커스워십 (cover by FAITH WORSHIP)",
      "channel": "FAITH WORSHIP",
      "duration": "4:01",
      "tag": "워십·라이브"
    },
    {
      "videoId": "NYXYRRUZcFg",
      "title": "[악보&찬양]  '기쁨의 날 주시네'   (임선호 曲, 마커스워십)",
      "channel": "흰구름머무는곳",
      "duration": "6:13",
      "tag": "워십·라이브"
    },
    {
      "videoId": "z6PeYnkbljI",
      "title": "[CCM반주] 기쁨의 날 주시네 MR | Lyric Video | 패이스워십 | FAITH WORSHIP",
      "channel": "FAITH WORSHIP",
      "duration": "4:04",
      "tag": "반주·MR"
    }
  ],
  "5-4": [
    {
      "videoId": "a1GPa6e-HvE",
      "title": "[찬양가사] 제이워십 (JWorship) - 꽃들도 (Feat. 한재호)",
      "channel": "CksDid 찬양 플레이리스트",
      "duration": "6:00",
      "tag": "워십·라이브"
    },
    {
      "videoId": "McBpoY6va0E",
      "title": "피아노MR / 꽃들도(J Worship)  D Key - 여자 보컬 솔로를 위한 피아노 찬양 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:40",
      "tag": "워십·라이브"
    },
    {
      "videoId": "dtt_66dgKMY",
      "title": "[CCM반주] 꽃들도 MR | Lyric Video | 패이스워십 | FAITH WORSHIP",
      "channel": "FAITH WORSHIP",
      "duration": "4:09",
      "tag": "반주·MR"
    }
  ],
  "6-1": [
    {
      "videoId": "KbXZ7gEtUVE",
      "title": "나 오직 주님만을 - 시와 그림 (찬양, CCM, 한국찬양, Korean Worship, Hillsong)",
      "channel": "ONLY BY FAITH",
      "duration": "4:49",
      "tag": "워십·라이브"
    },
    {
      "videoId": "sXska7MgATE",
      "title": "[찬양MR] 나 오직 주님만을 - 시와그림",
      "channel": "윤슬의 찬양MR",
      "duration": "4:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "PEA9hUmOdWo",
      "title": "나 오직 주님만을ㅣ2026.12.6ㅣ주일특송(강성교회 드림찬양대)",
      "channel": "강성교회 - KS Church",
      "duration": "4:37",
      "tag": "은혜 찬양"
    }
  ],
  "6-2": [
    {
      "videoId": "b29AFnss3TU",
      "title": "나는 행복해요✨ (주님 한 분 밖에는)",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "4:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "YzbZPsdywbk",
      "title": "[ALL DAY CCM] 나는 행복해요 - 가스펠콰이어",
      "channel": "BEE on the CCM 비온더씨씨엠",
      "duration": "4:20",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "NzFX2ghqGSE",
      "title": "[CCM 앰알/복음성가 반주]  나는 행복해요",
      "channel": "마랑가뚜TV(marangatu TV)",
      "duration": "2:47",
      "tag": "반주·MR"
    }
  ],
  "6-3": [
    {
      "videoId": "JbtXuCU3rMs",
      "title": "나는 주를 섬기는 것에 후회가 없습니다 ( 손경민 ) / Bass  #성가합창  #CCM편곡  #헌신예배  #새해특송",
      "channel": "여나힘 (Yunah Hymn)",
      "duration": "3:59",
      "tag": "대표 찬양"
    },
    {
      "videoId": "nofud8_pvq8",
      "title": "[악보&찬양]  '나는 주를 섬기는 것에 후회가 없습니다'  (손경민 曲, 피아워십)",
      "channel": "흰구름머무는곳",
      "duration": "4:25",
      "tag": "워십·라이브"
    },
    {
      "videoId": "IfltpKt88TY",
      "title": "✝️ 나는 주를 섬기는 것에 후회가 없습니다 | 성가2부 + 피아노 반주 | 소프라노, 테너 | 찬양 연습 | 악보 ✝️",
      "channel": "GraceJIN",
      "duration": "4:06",
      "tag": "반주·MR"
    }
  ],
  "6-4": [
    {
      "videoId": "HheO64F6fuo",
      "title": "나는 알아요 - CCM Piano performance worship",
      "channel": "피아노 치는 목회자",
      "duration": "4:51",
      "tag": "워십·라이브"
    },
    {
      "videoId": "doD7w_4ZVng",
      "title": "[CCM Lyric Video] 나는 알아요 - 브라운 워십",
      "channel": "Shelter Music Box",
      "duration": "5:49",
      "tag": "워십·라이브"
    },
    {
      "videoId": "vbz1vL9xBnw",
      "title": "[ 나는 알아요 나 기도할때 (You are always there) ] CCM 피아노 반주 악보 편곡",
      "channel": "생명의건반 life_piano",
      "duration": "5:04",
      "tag": "반주·MR"
    }
  ],
  "7-1": [
    {
      "videoId": "IUq11nVf3Gg",
      "title": "나 주의 믿음 갖고(은혜로운복음성가)-찬양/마음과마음(임석범,채유정)",
      "channel": "마음과마음의 은혜로운찬송가",
      "duration": "3:30",
      "tag": "대표 찬양"
    },
    {
      "videoId": "-etbshjD7fc",
      "title": "[주일특송] 2022년 4월 24일  | 나 주의 믿음 갖고 |  글로리아 찬양단",
      "channel": "울산성광교회",
      "duration": "3:43",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "AxgZomwm3ok",
      "title": "[CCM 앰알/복음성가 반주]  나 주의 믿음 갖고",
      "channel": "마랑가뚜TV(marangatu TV)",
      "duration": "2:39",
      "tag": "반주·MR"
    }
  ],
  "7-2": [
    {
      "videoId": "9N094y_R5IM",
      "title": "나는 예배자입니다 (나는 하나님을 예배하는)",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "3:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "0u180zWEXg4",
      "title": "나는 예배자입니다+예배합니다(완전하신 나의 주): 악보와 함께 부르는 ccm #13",
      "channel": "민피아",
      "duration": "3:43",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "cT0bKIxLzRY",
      "title": "나는 예배자입니다 (재즈발라드 간주) - 헤븐피아노 실전 반주악보 2집 수록곡/ CCM 코드 반주",
      "channel": "헤븐피아노_HeavenPiano",
      "duration": "2:57",
      "tag": "반주·MR"
    }
  ],
  "7-3": [
    {
      "videoId": "-6k2qTYO334",
      "title": "[찬양MR] 주님 내가 여기 있사오니(부제: 나를 받으옵소서) / 편곡: 한찬희피아노",
      "channel": "한찬희피아노",
      "duration": "4:27",
      "tag": "대표 찬양"
    },
    {
      "videoId": "PNPLa1AC_p8",
      "title": "주님 내가 여기 있사오니(나를 받으옵소서)",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "4:49",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "bjzMSEehNj4",
      "title": "[CCM 피아노] 주님 내가 여기 있사오니 (나를 받으옵소서) 피아노 반주 악보 Please, Accept Me",
      "channel": "건반자매",
      "duration": "4:28",
      "tag": "반주·MR"
    }
  ],
  "7-4": [
    {
      "videoId": "6qORC1Nrtdw",
      "title": "나로부터 시작되리 - 마커스워십 | 메인 건반 커버 | 피아노/리드시트 악보 | It starts from me",
      "channel": "담담피아노",
      "duration": "4:34",
      "tag": "워십·라이브"
    },
    {
      "videoId": "QER6bFc6S-g",
      "title": "[Lyrics/찬양가사] 할렐루야워십 - 나로부터 시작되리",
      "channel": "할렐루야 프레이즈Hallelujah Praise",
      "duration": "2:50",
      "tag": "워십·라이브"
    },
    {
      "videoId": "COYGgClkL0c",
      "title": "[CCM 앰알/복음성가 반주]  나로부터 시작되리",
      "channel": "마랑가뚜TV(marangatu TV)",
      "duration": "3:48",
      "tag": "반주·MR"
    }
  ],
  "8-1": [
    {
      "videoId": "3dFmc1tpFW0",
      "title": "나의 가는 길 MR/INST ㅣ기도음악ㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "6:09",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Phzu2MtZ0kk",
      "title": "나의 가는 길 - 마커스워십 ON Vol.3 | 메인 건반 커버 | 리드시트 악보 | God will make a way",
      "channel": "담담피아노",
      "duration": "5:06",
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
      "videoId": "AzjxaI_qJ2o",
      "title": "[PPT 악보 & CCM] 나를 향한 주의 사랑 I Could Sing of Your Love Forever  -제이어스 J US",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:32",
      "tag": "워십·라이브"
    },
    {
      "videoId": "h17tP1tvbxU",
      "title": "나를 향한 주의 사랑 - 찬양듣기(가사포함)",
      "channel": "샴페인 주님의 교회 찬양팀",
      "duration": "3:52",
      "tag": "대표 찬양"
    },
    {
      "videoId": "0-aoBRzGjbY",
      "title": "나를 향한 주의 사랑 MR | 마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "4:19",
      "tag": "반주·MR"
    }
  ],
  "8-3": [
    {
      "videoId": "6YkvAaVtFfU",
      "title": "나보다 나를 잘 아시는 주님 /시편139편 /  Inmost Worship / 호산나교회 / 젊은이예배 / 인모스트/ 주일찬양",
      "channel": "WithusTV",
      "duration": "4:17",
      "tag": "워십·라이브"
    },
    {
      "videoId": "fzZqjbBsEDs",
      "title": "[악보/찬양] 시편 139편 (나보다 나를 잘 아시는 주님) - 제이어스 (J-US)",
      "channel": "찬양소리 Gospel",
      "duration": "3:47",
      "tag": "워십·라이브"
    },
    {
      "videoId": "uY0_m5t4l7Q",
      "title": "CCM 피아노 반주곡집 vol.2] 3. 시편 139편(나보다 나를 잘 아시는 주님)_제이어스(J-US) - 건반 연주: 서은주",
      "channel": "서은주-친절한 은주쌤의 CCM 반주법",
      "duration": "4:03",
      "tag": "반주·MR"
    }
  ],
  "8-4": [
    {
      "videoId": "ezcT6BVQoe4",
      "title": "[어린이 CCM 찬양] 내 구주 예수님 (악보) - 열두광주리",
      "channel": "Grace Moon Gospel",
      "duration": "5:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "xuiNVqnGmcE",
      "title": "[예수드림] 복음성가 - 내 구주 예수님(AR)",
      "channel": "YesuDream CCMON",
      "duration": "1:48",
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
      "videoId": "dfUfUemDvUw",
      "title": "[예수드림] 복음성가 - 나 무엇과도 주님을(AR)",
      "channel": "YesuDream CCMON",
      "duration": "2:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "40pNpfCJvMk",
      "title": "[은혜로운성가] 나 무엇과도 주님을(가사자막있음) I 아미쿠스 찬미단 I 전삼용 요셉 신부 집전 성시간, 찬양미사 I 매월 첫 목요일 저녁7시 30분~ 수원교구 조원동 주교좌성당",
      "channel": "가톨릭스튜디오",
      "duration": "3:48",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "xiB-WCFwdmo",
      "title": "CCM 반주 | 나 무엇과도 주님을 MR",
      "channel": "프롬러브 FROMLOVE",
      "duration": "3:54",
      "tag": "반주·MR"
    }
  ],
  "9-2": [
    {
      "videoId": "0jZYF7FtxkU",
      "title": "나의 눈 열어 (나 주님만 원하네) || 피아노로 듣는 찬양 / Worship Piano",
      "channel": "매일의 호흡 Daily Breath",
      "duration": "7:46",
      "tag": "워십·라이브"
    },
    {
      "videoId": "2MXkCKQCnu0",
      "title": "나의 눈 열어 (나 주님만 원하네) || 피아노로 듣는 찬양 / Worship Piano",
      "channel": "매일의 호흡 Daily Breath",
      "duration": "7:05",
      "tag": "워십·라이브"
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
      "videoId": "TzwtasWLsuk",
      "title": "나의 반석이신 하나님 by 올네이션스 워쉽 찬양 (가사) God my Rock by All nations Worship",
      "channel": "Praise God 𓏢",
      "duration": "3:20",
      "tag": "워십·라이브"
    },
    {
      "videoId": "YSGpqPkkEAs",
      "title": "나의 반석이신 하나님 PPT 찬양동영상(전하세 예수2집 올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "3:16",
      "tag": "워십·라이브"
    },
    {
      "videoId": "pwfgVMKO31w",
      "title": "따라 치기 쉬운 '나의 반석이신 하나님' 피아노 반주 (블로그 악보 링크)",
      "channel": "Young Jin Park",
      "duration": "2:58",
      "tag": "반주·MR"
    }
  ],
  "9-4": [
    {
      "videoId": "NYawg-kltIQ",
      "title": "나의 백성이 (Heal our land) / 피아노찬양 / Piano Worship / Piano CCM / Prayers",
      "channel": "Glory by Piano 손끝으로 주를찬양",
      "duration": "5:43",
      "tag": "워십·라이브"
    },
    {
      "videoId": "EW7cV7NGFq4",
      "title": "나의 백성이 다 겸비하여(이 땅 고치소서)(전하세 예수 6집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "6:32",
      "tag": "워십·라이브"
    },
    {
      "videoId": "VPT4ILpNkLE",
      "title": "나의 백성이 피아노 반주 CCM MR PIANO",
      "channel": "Trombonist Hojun Kim",
      "duration": "5:35",
      "tag": "반주·MR"
    }
  ],
  "10-1": [
    {
      "videoId": "308pG9i668c",
      "title": "[가사, 찬양]  나의 삶의 결이  [작사 : 이영 /작곡 : 소진영  by 마커스워십]",
      "channel": "NCP",
      "duration": "5:03",
      "tag": "워십·라이브"
    },
    {
      "videoId": "VD6vxPakFwg",
      "title": "나의 삶의 결이(마커스워십) - CCM 반주, 피아노 건반 반주",
      "channel": "반주하는 Samuel Park",
      "duration": "4:53",
      "tag": "반주·MR"
    },
    {
      "videoId": "DrLKfTRPrnI",
      "title": "나의 삶의 결이(마커스워십) - CCM 반주, 피아노 건반(String) 반주",
      "channel": "반주하는 Samuel Park",
      "duration": "4:53",
      "tag": "반주·MR"
    }
  ],
  "10-2": [
    {
      "videoId": "cwQZPNF6iUg",
      "title": "[PPT 악보 & CCM] 나의 안에 거하라 -달빛마을(Vocal 김상진)",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:27",
      "tag": "대표 찬양"
    },
    {
      "videoId": "j2_O-Ifbtc0",
      "title": "나의 안에 거하라-호산나 싱어즈.  복음성가:가사자막",
      "channel": "킴's 추억의 팝송교실",
      "duration": "4:15",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Ho5oywybIJ8",
      "title": "나의 안에 거하라 (Remain in me) / 피아노찬양 / Piano worship instrumental / Piano CCM",
      "channel": "Glory by Piano 손끝으로 주를찬양",
      "duration": "3:16",
      "tag": "반주·MR"
    }
  ],
  "10-3": [
    {
      "videoId": "k-bLYqi68O8",
      "title": "[찬양] 염동언 - 오직 주만이(나의 영혼이 잠잠히) (원곡 : 이유정)｜#갓쏭 #hymn #CCM #찬양 #더가스펠 #오직주만이",
      "channel": "갓쏭 God's Song",
      "duration": "5:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "9z8_3W4Gd28",
      "title": "[CCM] 나의 영혼이 잠잠히 MR. 피아노로 듣는 찬양.",
      "channel": "당신의 노래Your Song",
      "duration": "4:37",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "I9YDGBfCIFQ",
      "title": "🎹. CCM반주법 ' 오직 주만이(나의 영혼이 잠잠히) ' 피아노악보 by 제이온비 (J ON B)",
      "channel": "J ON B /제이온비",
      "duration": "3:09",
      "tag": "반주·MR"
    }
  ],
  "10-4": [
    {
      "videoId": "-Iu8eWd3bvM",
      "title": "[찬양가사] 제이어스 (J-Us) - 나의 왕 나의 주",
      "channel": "CksDid 찬양 플레이리스트",
      "duration": "4:30",
      "tag": "워십·라이브"
    },
    {
      "videoId": "tMVpwmTdS24",
      "title": "나의왕나의주 (My King My Lord) - 뉴라이프 워십  @WangSungChurch  왕성교회",
      "channel": "My Worship",
      "duration": "4:09",
      "tag": "워십·라이브"
    },
    {
      "videoId": "CNKEm81hLBU",
      "title": "나의 왕 나의 주 | CCM Piano Cover(악보) | 제이어스(J-US)",
      "channel": "Jedidiah여디디야 피아노",
      "duration": "4:17",
      "tag": "반주·MR"
    }
  ],
  "11-1": [
    {
      "videoId": "aXjnn6XVz6I",
      "title": "[찬양] 강인선X권성근 - 나를 통하여 (원곡 : 남궁송옥)｜#갓쏭 #hymn #CCM #찬양 #더가스펠",
      "channel": "갓쏭 God's Song",
      "duration": "5:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "LqaOzx3Kfh4",
      "title": "나를 통하여[피아노+멜로디 Ver.]악보(ccm 특송, 헌금송)_편곡 윤창호",
      "channel": "윤창호",
      "duration": "4:15",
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
      "videoId": "IZMzkTTnsPQ",
      "title": "나의 주 나의 하나님이여 by ANM",
      "channel": "Lee's 찬양 & CCM",
      "duration": "3:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "IPQE9t3gJ3Q",
      "title": "[찬양MR] 나의 주 나의 하나님이여",
      "channel": "KuKuDAC",
      "duration": "3:31",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "gDpSWKP7jDE",
      "title": "[빛가운데 복음성가반주]나의 주 나의 하나님이여(하스데반 곡), MR",
      "channel": "빛가운데 인바이블",
      "duration": "3:55",
      "tag": "반주·MR"
    }
  ],
  "11-3": [
    {
      "videoId": "OWLhJItewSE",
      "title": "[PPT 악보 & CCM] 난 예수가 좋다오- 원웨이싱어즈(Oneway)",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "5e_gIQtEbsw",
      "title": "[#한국경배교회복음성가] 005, 난 예수가 좋다오(많은 사람들 참된 진리를 모른채), 악보 및 기타 코드, 한글 큰 가사 제공, 엘프윈",
      "channel": "한국경배교회",
      "duration": "3:40",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "hPSkcAz1BVs",
      "title": "[7080찬양노래방] 난 예수가 좋다오 - 피아노 반주 | PIANO | OLD | CCM",
      "channel": "10분기도",
      "duration": "3:40",
      "tag": "반주·MR"
    }
  ],
  "11-4": [
    {
      "videoId": "9rTILWDzo7o",
      "title": "[PPT 악보 & CCM] 날 향한 계획 -마커스워십",
      "channel": "찬양하라 내 영혼아",
      "duration": "6:40",
      "tag": "워십·라이브"
    },
    {
      "videoId": "kG4RtIF42HM",
      "title": "🐲 날 향한 계획/ 찬송* 복음성가👌MR,가라오케 .Sheet music karaoke lyrics",
      "channel": "한은파**haunfa",
      "duration": "6:51",
      "tag": "대표 찬양"
    },
    {
      "videoId": "sWqj-6CoLwg",
      "title": "✝️ 날 향한 계획 | 성가2부 + 피아노 반주 | 소프라노, 테너 | 찬양 연습 | 악보 ✝️",
      "channel": "GraceJIN",
      "duration": "4:10",
      "tag": "반주·MR"
    }
  ],
  "12-1": [
    {
      "videoId": "obzZs09cKVk",
      "title": "(복음성가) 날마다 숨쉬는 순간마다",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "3:10",
      "tag": "대표 찬양"
    },
    {
      "videoId": "0t97Ftq2Law",
      "title": "날마다 숨쉬는 순간마다(조수아) #ccm #악보찬양 #조수아",
      "channel": "양산행복한교회",
      "duration": "2:23",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "mNQXHn3sJjc",
      "title": "날마다 숨쉬는 순간마다 보컬용 MR(D키)(악보) - CCM 복음성가 예배찬양을 위한 반주",
      "channel": "지니워십 JINI WORSHIP",
      "duration": "3:44",
      "tag": "반주·MR"
    }
  ],
  "12-2": [
    {
      "videoId": "YeSdtLDRDZ4",
      "title": "[악보&찬양] '제이어스 날 사랑하는 이'",
      "channel": "흰구름머무는곳",
      "duration": "3:31",
      "tag": "워십·라이브"
    },
    {
      "videoId": "V-No-RVDZMY",
      "title": "날 사랑하는 이/예수 사랑하심은 The one who loves me so/Jesus loves me | 제이어스 | Live Worship [Love Never Fails]",
      "channel": "J-US Ministry",
      "duration": "5:47",
      "tag": "워십·라이브"
    },
    {
      "videoId": "w1GS3Acs4fg",
      "title": "날 사랑하는 이 The One Who Loves Me So | 제이어스 J-US | Official Lyric Video [Love Never Fails]",
      "channel": "J-US Ministry",
      "duration": "3:32",
      "tag": "워십·라이브"
    }
  ],
  "12-3": [
    {
      "videoId": "-uKpFyt_Mz4",
      "title": "[가사첨부] 낮은자의하나님-소리엘 (가사첨부, 찬양)",
      "channel": "ONLY BY GRACE",
      "duration": "4:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "fNuclyuKBJc",
      "title": "[PPT 악보 & CCM] 낮은 자의 하나님 (나의 가장 낮은 마음) -마커스워십  MARKERS WORSHIP (소진영 인도)",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:46",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ep3opjv3yWk",
      "title": "[어린이 CCM 찬양] 나의 가장 낮은 마음 (낮은 자의 하나님) (악보) - 열두광주리",
      "channel": "Grace Moon Gospel",
      "duration": "3:59",
      "tag": "은혜 찬양"
    }
  ],
  "12-4": [
    {
      "videoId": "Z-7kk2zxrIQ",
      "title": "[CCM] 내 갈급함 MR. 피아노로 듣는 찬양. 온라인예배. 가정예배. QT",
      "channel": "당신의 노래Your Song",
      "duration": "4:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ppDprjUoGOA",
      "title": "[가사첨부] 내갈급함 - 소리엘 (가사 첨부, 찬양)",
      "channel": "ONLY BY GRACE",
      "duration": "5:13",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "a20ppXz5g4A",
      "title": "[피아노반주/편곡/악보] 내 갈급함 | 반주법 입문 레벨 [LV1]  ★☆☆☆☆ _ 코드 피아노 독학 ccm 예배 반주",
      "channel": "다락별 darakbyul piano",
      "duration": "2:39",
      "tag": "반주·MR"
    }
  ],
  "13-1": [
    {
      "videoId": "mAp4OGF3CfM",
      "title": "경배와 찬양 CCM: 내손을 주께 높이 듭니다 (찬송의 옷을 주셨네)",
      "channel": "Hope Worship & Praise",
      "duration": "2:03",
      "tag": "워십·라이브"
    },
    {
      "videoId": "CBnR6bhs-Eo",
      "title": "[PPT 악보 & CCM] 내 손을 주께 높이 듭니다 -페이스워십 FAITH WORSHIP",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:06",
      "tag": "워십·라이브"
    },
    {
      "videoId": "JIr8d8Jsop4",
      "title": "[악보/찬양] 내 손을 주께 높이 듭니다 (찬송의 옷을 주셨네)",
      "channel": "찬양소리 Gospel",
      "duration": "3:14",
      "tag": "대표 찬양"
    }
  ],
  "13-2": [
    {
      "videoId": "I1BEoqhCHxM",
      "title": "오래된 찬양에 재즈 한 스푼!👩🏻‍🍳 내 영이 주를 찬양합니다",
      "channel": "이츠유어씨씨엠 itsyourccm",
      "duration": "1:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "qiEu2vwpwiY",
      "title": "내 영이 주를 찬양합니다 피아노 악보 + MR",
      "channel": "하울피아노 Haul Piano",
      "duration": "2:07",
      "tag": "반주·MR"
    },
    {
      "videoId": "Pvw38de2cJE",
      "title": "내 영이 주를 찬양합니다 (셔플 Shuffle) - 헤븐피아노 실전 반주악보 2집 수록곡/ CCM 피아노 반주 악보",
      "channel": "헤븐피아노_HeavenPiano",
      "duration": "1:10",
      "tag": "반주·MR"
    }
  ],
  "13-3": [
    {
      "videoId": "2VJ-dLQ3WRc",
      "title": "[사순절 / 부활절 특별 찬양] 내가 예수를 못 박았습니다 with. Faith Worship ㅣ 인기 추천 찬양 CCM ㅣ 가사비디오 ㅣ CCM가사영상 ㅣ 특별찬양 ㅣ 추천특송",
      "channel": "GoodBible1004",
      "duration": "3:52",
      "tag": "워십·라이브"
    },
    {
      "videoId": "nkxuzMKxky4",
      "title": "CCM 8 어노인팅 - 내가 예수를 못 박았습니다 (제록이 피아노)",
      "channel": "제록이 피아노",
      "duration": "4:41",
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
      "videoId": "4rDEpmJLxqI",
      "title": "내가 주인 삼은 (복음성가,CCM, Gospel song) - 악보 .엘프 MR.노래연습💙Alto Saxophone 앨토색소폰 💙",
      "channel": "백현미 meeTV",
      "duration": "4:15",
      "tag": "대표 찬양"
    },
    {
      "videoId": "3WmxshaNOvc",
      "title": "[PPT 악보 & CCM] 내가 주인 삼은 -어노인팅",
      "channel": "찬양하라 내 영혼아",
      "duration": "6:53",
      "tag": "워십·라이브"
    },
    {
      "videoId": "K1s8N6TAeUU",
      "title": "내가 주인 삼은/ 헤븐피아노 실전 반주악보 2집 수록곡/ CCM 피아노 코드 반주 악보",
      "channel": "헤븐피아노_HeavenPiano",
      "duration": "2:19",
      "tag": "반주·MR"
    }
  ],
  "14-1": [
    {
      "videoId": "0IRDc0wM-zA",
      "title": "[찬양MR] 내 눈 주의 영광을 보네",
      "channel": "KuKuDAC",
      "duration": "5:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "5Gd2L5KVl4c",
      "title": "[찬양MR] 내 눈 주의 영광을 보네",
      "channel": "윤슬의 찬양MR",
      "duration": "2:33",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "w2UxTgDZ-eg",
      "title": "내 눈 주의 영광을 보네 (모든 열방 주 볼 때까지) CCM 피아노 악보 | 찬양 피아노 반주 | 반주 MR",
      "channel": "건반자매",
      "duration": "3:21",
      "tag": "반주·MR"
    }
  ],
  "14-2": [
    {
      "videoId": "HAG7eRr5tsk",
      "title": "[찬양] 내려놓음 - 김은서 (악보 링크) [리마스터링] [ASY CCM Cover]",
      "channel": "양수혁 [ASY] WORSHIP",
      "duration": "4:17",
      "tag": "워십·라이브"
    },
    {
      "videoId": "DpheSP9rlyM",
      "title": "[CCM]내려 놓음 - 히즈윌 1집 (가사) HISWILL '(320k)고음질'",
      "channel": "PRAISE G",
      "duration": "4:59",
      "tag": "대표 찬양"
    },
    {
      "videoId": "_UU4-RZb36Q",
      "title": "히즈윌 1집 '내려놓음' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "4:55",
      "tag": "은혜 찬양"
    }
  ],
  "14-3": [
    {
      "videoId": "NW7LZkVVyDE",
      "title": "2016 09 18 4부예배특송 김준태 내면 가장 치열한 전쟁터",
      "channel": "서울시민교회",
      "duration": "4:36",
      "tag": "대표 찬양"
    },
    {
      "videoId": "0cKTlQpb5eY",
      "title": "내면 가장 치열한 전쟁터 - 시와그림",
      "channel": "포도원교회",
      "duration": "4:41",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "_jvo2TMlRLA",
      "title": "🚙내면 가장 치열한 전쟁터/복음성가*찬송가  ✨ MR* 노래방, 악보.가사 👍Karaoke songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "4:41",
      "tag": "반주·MR"
    }
  ],
  "14-4": [
    {
      "videoId": "ezcT6BVQoe4",
      "title": "[어린이 CCM 찬양] 내 구주 예수님 (악보) - 열두광주리",
      "channel": "Grace Moon Gospel",
      "duration": "5:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "42rFh1Y3NOY",
      "title": "[악보&찬양]  '내 구주 예수님'   바람같은 자유 인도김성배",
      "channel": "흰구름머무는곳",
      "duration": "4:19",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "UzhhSzckohs",
      "title": "Shout To The Lord 내 구주 예수님 - 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "4:56",
      "tag": "워십·라이브"
    }
  ],
  "15-1": [
    {
      "videoId": "Dj2lcVgOH5A",
      "title": "[PPT 악보 & CCM] 너는 내 아들이라  -김정석",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:46",
      "tag": "대표 찬양"
    },
    {
      "videoId": "IikhXGf9NNA",
      "title": "너는내아들이라C복음성가하모니카 숫자악보 영상",
      "channel": "모닝스타하모니카채널",
      "duration": "4:26",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "DVBo3G4qx2I",
      "title": "[PPT 악보 & CCM] 너는 내 아들이라  -마커스워십  MARKERS WORSHIP",
      "channel": "찬양하라 내 영혼아",
      "duration": "7:22",
      "tag": "워십·라이브"
    }
  ],
  "15-2": [
    {
      "videoId": "8jBT2LHkHBk",
      "title": "너는 시냇가에 심은 나무라",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "3:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "gDdRRZIqtJI",
      "title": "[결혼식연주 웨딩연주 클래식콘서트] CCM 너는  시냇가에 심은 나무라 피아노3중주 ♬",
      "channel": "웨딩연주 클래식콘서트",
      "duration": "1:32",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "LSziEkR43qo",
      "title": "[악보] 쉼이 있는 CCM 피아노 연주 \"너는 시냇가에 심은 나무라\"",
      "channel": "피아니스트 송근영 Pianist Keunyoung Song",
      "duration": "3:57",
      "tag": "반주·MR"
    }
  ],
  "15-3": [
    {
      "videoId": "gXe3tq9zFpA",
      "title": "[복음성가 피아노]  너는 크게 자유를 외치라 / You Cry Out Loud the Freedom ( (피아노 찬양)",
      "channel": "톤피아노",
      "duration": "2:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "tm2MLvTVikM",
      "title": "[예배용 / 악보] 너는 크게 자유를 외쳐라 (송정미 4집 『Here & Now』)",
      "channel": "돼지씨",
      "duration": "3:46",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "tS3wQMjpNPM",
      "title": "🚙너는 크게 자유를 외쳐라/ 찬송가 *복음성가 ✨ MR* 노래방, 악보.가사 👍Karaoke songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "3:48",
      "tag": "반주·MR"
    }
  ],
  "15-4": [
    {
      "videoId": "36hrenymsdU",
      "title": "[찬양MR] 너무 멀리왔나요 Eb",
      "channel": "윤슬의 찬양MR",
      "duration": "4:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ocBGPyOwkXQ",
      "title": "[찬양MR] 너무 멀리왔나요 ( 너무 늦은건가요 ) Bb",
      "channel": "윤슬의 찬양MR",
      "duration": "4:27",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "ZWmbjUHhBbc",
      "title": "너무 멀리 왔나요 MR & 악보 | CCM 피아노 반주 | 작은등불",
      "channel": "작은등불",
      "duration": "5:03",
      "tag": "반주·MR"
    }
  ],
  "16-1": [
    {
      "videoId": "6cpvuGYC9po",
      "title": "높이 계신 주께(Lord, Most High) 제이어스(J-US) 메인+세컨 건반 Piano",
      "channel": "SIMBAPIANO심바피아노",
      "duration": "4:11",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Ge41y3GSoL0",
      "title": "높이 계신 주께 Lord, Most High | 제이어스 J-US | Live Worship [The Beginning]",
      "channel": "J-US Ministry",
      "duration": "3:54",
      "tag": "워십·라이브"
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
      "videoId": "brieOs7tiQY",
      "title": "[CCM ON] 눈물로 대신한 마음 하나님의 크신 사랑",
      "channel": "CCM ON | 오늘도 찬양 ON",
      "duration": "3:26",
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
      "videoId": "VdLNh-UoxH8",
      "title": "[샬롬 My Dear] 다시 한번_디사이플스 Ver.MR (가사포함) #찬양mr",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "5:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "l0J79svhieg",
      "title": "다시 한번-MR",
      "channel": "디사이플스 - Topic",
      "duration": "5:41",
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
      "videoId": "eAkupM2oGiw",
      "title": "[CCM]다 지나가리라 - 히즈윌 2집 (가사) HISWILL",
      "channel": "PRAISE G",
      "duration": "5:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Qv5ZDZhyntI",
      "title": "히즈윌 2집 '다 지나가리라' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "5:01",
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
      "videoId": "_KDXgKq1gO8",
      "title": "다와서 주 영광을 보며 / Joy to the world 2022년 12월 25일 주일예배 성가대 찬양",
      "channel": "크라이스트처치 한인장로교회",
      "duration": "6:12",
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
      "videoId": "MPB4xsJ0aK4",
      "title": "[가사첨부] 다와서 찬양해 - 예배한국 (가사첨부, 찬양, CCM)",
      "channel": "ONLY BY GRACE",
      "duration": "3:44",
      "tag": "대표 찬양"
    },
    {
      "videoId": "eXFa3IyeJvI",
      "title": "[예수드림] 복음성가 - 다 와서 찬양해(AR)",
      "channel": "YesuDream CCMON",
      "duration": "3:23",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "MyysCp8jV18",
      "title": "[예수드림] 복음성가 - 다 와서 찬양해(MR)",
      "channel": "YesuDream CCMON",
      "duration": "2:28",
      "tag": "반주·MR"
    }
  ],
  "17-3": [
    {
      "videoId": "FZo8LpFG-rA",
      "title": "[찬양] 유하진 - 다윗의 노래｜원곡 : 마커스워십｜갓쏭｜찬양｜ccm｜쏭스튜디오",
      "channel": "갓쏭 God's Song",
      "duration": "4:58",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Jeb5lUqrAgg",
      "title": "[PPT 악보 & CCM] 다윗의 노래  - 마커스워십 MARKERS WORSHIP(인도 소진영)",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:42",
      "tag": "워십·라이브"
    },
    {
      "videoId": "hGNQxL5OiDk",
      "title": "[CCM 느린 찬양 반주 MR] ㅣ 다윗의 노래 ㅣ 마커스워십 ㅣ 기도,묵상,친양 ㅣ 피아노로 듣는 CCM ㅣ 작은 교회들을 위한 반주 ㅣ Covered by 피아블",
      "channel": "정인예",
      "duration": "5:08",
      "tag": "반주·MR"
    }
  ],
  "17-4": [
    {
      "videoId": "h-nO9aSYo4M",
      "title": "◈05. 담대하라 (담대하라) (Take Courage) | 은혜로운 복음성가 36선(2004.11.30) | with. lyrics",
      "channel": "revival of rotem",
      "duration": "4:24",
      "tag": "대표 찬양"
    },
    {
      "videoId": "QeFXGjxFR4w",
      "title": "2024년7월7일 베를린 선한목자교회 주일예배 특송 “담대하라“ - 남성중창단",
      "channel": "베를린 선한목자교회- BERLIN SEONHAN MOGZA",
      "duration": "4:44",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "5_J2AHv6Zhs",
      "title": "[악보&찬양]  '담대하라'   (손경민 曲, 손경민 , 김정희)",
      "channel": "흰구름머무는곳",
      "duration": "4:06",
      "tag": "은혜 찬양"
    }
  ],
  "18-1": [
    {
      "videoId": "g4C7W-Xi6hI",
      "title": "당신 참 바보 같군요_뉴저지 시온성교회_11회 성결가족 찬양제_12월 1일 2019년",
      "channel": "At that time at NYKEC ",
      "duration": "3:58",
      "tag": "대표 찬양"
    },
    {
      "videoId": "7WF13awxF10",
      "title": "20230415 학생부 - 당신 참 바보 같군요",
      "channel": "참예수교회 부산",
      "duration": "2:59",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "odG5AjhDdm8",
      "title": "CCM) 히즈윌 - 나도 바보처럼 살래요 | 보컬 & 피아노반주 by JINPIANO",
      "channel": "JINPIANO",
      "duration": "2:44",
      "tag": "반주·MR"
    }
  ],
  "18-2": [
    {
      "videoId": "G5jvYLGuBTs",
      "title": "[악보 찬양] 하늘의 축복(당신을 기뻐하는 하나님)",
      "channel": "남교회 MasanNamChurch",
      "duration": "2:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "gG5x0Bxz-Xw",
      "title": "하늘의축복 당신을기뻐하는",
      "channel": "나의찬양 내노래",
      "duration": "3:13",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "K0K8ru0inB4",
      "title": "당신을 기뻐하는 하나님 (하늘의 축복) [CCM 피아노/반주/건반 by 제이위드제이]",
      "channel": "제이 위드피아노",
      "duration": "1:19",
      "tag": "반주·MR"
    }
  ],
  "18-3": [
    {
      "videoId": "NFGNwHp5gxs",
      "title": "[집회특송] 당신을 지으신 (25.11.20)",
      "channel": "생명의말씀선교회 천안교회 찬양대",
      "duration": "4:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "LJN_GdMl9I8",
      "title": "[집회특송] 당신을 지으신 (23.09.05)",
      "channel": "생명의말씀선교회 천안교회 찬양대",
      "duration": "4:04",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "epTxBhCw75A",
      "title": "당신을 지으신, 원명식 | CCM | 교회반주 | 피아노",
      "channel": "joyfulove",
      "duration": "2:02",
      "tag": "반주·MR"
    }
  ],
  "18-4": [
    {
      "videoId": "xt8mHDMqtfU",
      "title": "당신을 향한 노래(아주 먼 옛날) _ 피아노 worship song piano",
      "channel": "worship song (ccm) _ white piano",
      "duration": "2:01",
      "tag": "워십·라이브"
    },
    {
      "videoId": "78wZ-yJAHyE",
      "title": "아주 먼 옛날 ✨보사노바 ver. (악보) 피아노 Live | 한성교회 정승환강도사 | 당신을 향한 노래 | Pianoyum 김유미",
      "channel": "Pianoyum 김유미",
      "duration": "6:02",
      "tag": "워십·라이브"
    },
    {
      "videoId": "mJbMveUAX9Y",
      "title": "[CCM 앰알/복음성가 반주]  당신을 향한 노래",
      "channel": "마랑가뚜TV(marangatu TV)",
      "duration": "4:12",
      "tag": "반주·MR"
    }
  ],
  "19-1": [
    {
      "videoId": "LOvb_SLEU74",
      "title": "(CCM,하루찬양) 대단한 믿음 없어도-마커스",
      "channel": "AsongAday하루찬양",
      "duration": "3:10",
      "tag": "워십·라이브"
    },
    {
      "videoId": "MEe7PZFszXg",
      "title": "대단한 믿음 없어도 - 마커스워십 (Official) | His love leads me",
      "channel": "MARKERS WORSHIP",
      "duration": "5:18",
      "tag": "워십·라이브"
    },
    {
      "videoId": "MT2Joh707W4",
      "title": "마커스워십 - 대단한 믿음 없어도 | Acoustic Ver. (소진영 인도) His love leads me",
      "channel": "MARKERS WORSHIP",
      "duration": "5:22",
      "tag": "워십·라이브"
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
      "videoId": "h_HGcEkN6pg",
      "title": "(복음성가) 두손 들고 찬양합니다.",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "3:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Q85TrXQaWYc",
      "title": "[가사첨부] 두손 들고 찬양합니다 - 예수전도단 (찬양, KOREAN GOSPEL, CCM)",
      "channel": "ONLY BY GRACE",
      "duration": "5:27",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "SHrrOgrZnME",
      "title": "두손들고 찬양합니다",
      "channel": "HIT CCM - Topic",
      "duration": "4:04",
      "tag": "은혜 찬양"
    }
  ],
  "19-4": [
    {
      "videoId": "Hd-bKrXL0Kg",
      "title": "[CCM Album] 소리엘 20주년 베스트 (SORIEL BEST) -들어보겠니 Do you want to enter ｜소리엘 ｜찬양음악｜Inspirationalㅣ찬송가ㅣ묵상기도",
      "channel": "카이오스 - 빅밴드 은혜로운 CCM",
      "duration": "3:25",
      "tag": "대표 찬양"
    },
    {
      "videoId": "73z8LemwFcE",
      "title": "[예배용 / 악보] 들어보겠니 (소리엘 3집 『이제는…일어나야할때』)",
      "channel": "돼지씨",
      "duration": "3:23",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "xMpXc02l4zI",
      "title": "들어보겠니 (Inst.)",
      "channel": "Soriel - Topic",
      "duration": "3:25",
      "tag": "반주·MR"
    }
  ],
  "20-1": [
    {
      "videoId": "ypdzo_RZsvU",
      "title": "[윈드워십] 들어오라 지성소로 오라 | 위례 예배인IN교회 (인도 이성재 목사)",
      "channel": "예배인IN교회",
      "duration": "6:16",
      "tag": "워십·라이브"
    },
    {
      "videoId": "BGBW9S5JAes",
      "title": "들어오라 지성소로 - 갈보리교회 3부 찬양 | 최민우 목사 인도 | Come into the Holy of Holies",
      "channel": "순전한워십",
      "duration": "5:57",
      "tag": "워십·라이브"
    },
    {
      "videoId": "kBsY7Z2fbBU",
      "title": "[예수드림] 복음성가 - 들어오라 지성소로 오라(MR)",
      "channel": "YesuDream CCMON",
      "duration": "3:26",
      "tag": "반주·MR"
    }
  ],
  "20-2": [
    {
      "videoId": "jcD-qJlnWKY",
      "title": "[PPT 악보 & CCM] 내 기도 들어주소서  -강수정",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:30",
      "tag": "대표 찬양"
    },
    {
      "videoId": "hzAstJZ0IUo",
      "title": "[하우스 워십] 들어주소서 (Solo. 장미)",
      "channel": "CCM House",
      "duration": "4:05",
      "tag": "워십·라이브"
    },
    {
      "videoId": "1M6kfuTOhaQ",
      "title": "[CCM ON] 내 기도 들어주소서(반주)",
      "channel": "YesuDream CCMON",
      "duration": "3:26",
      "tag": "반주·MR"
    }
  ],
  "20-3": [
    {
      "videoId": "g6Kf482YklU",
      "title": "[찬양] 강인선X권성근 - 또 하나의 열매를 바라시며 (원곡 : 조수아)｜#갓쏭 #hymn #CCM #찬양 #더가스펠 #또하나의열매를바라시며 #주님여이손을꼭잡고가소서",
      "channel": "갓쏭 God's Song",
      "duration": "4:47",
      "tag": "대표 찬양"
    },
    {
      "videoId": "nbW92IMhqrs",
      "title": "또 하나의 열매를 바라시며 (은혜찬양 / CCM / 복음성가)",
      "channel": "로엘뮤직Roel Music",
      "duration": "4:25",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "JFT5NIU8N8s",
      "title": "또 하나의 열매를 바라시며 (설경욱)/ CCM 피아노 코드 반주 MR by 로라 반주",
      "channel": "로라반주laura banju",
      "duration": "4:01",
      "tag": "반주·MR"
    }
  ],
  "20-4": [
    {
      "videoId": "Whtn8vrDJkw",
      "title": "[악보 찬양] 때를 얻든지 못 얻든지(하나님의 눈물과 예수님의 심장과)",
      "channel": "남교회 MasanNamChurch",
      "duration": "4:24",
      "tag": "대표 찬양"
    },
    {
      "videoId": "9OCOX-unI0w",
      "title": "때를 얻든지 못 얻든지 주리 워십댄스 예배무용 worship dance praise Gospel 한국무용 선교",
      "channel": "Lordship 로드십 예배무용 ",
      "duration": "4:10",
      "tag": "워십·라이브"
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
      "videoId": "O1DWK3Wb-hs",
      "title": "여호와께 돌아가자(제이어스)_영상MR_Love never fails [Candy's Pick_Candy's Song]",
      "channel": "Candy's Pick K",
      "duration": "4:52",
      "tag": "워십·라이브"
    },
    {
      "videoId": "BuElNQISWXQ",
      "title": "🎻여호와께 돌아가자 (Love Never Fails)_ 오케스트라 ver.",
      "channel": "택피아노 | TAEK PIANO",
      "duration": "4:57",
      "tag": "대표 찬양"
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
      "videoId": "JGbex6FOVfk",
      "title": "[가사첨부] 마지막 날에 - 예수전도단 (가사첨부, 찬양, CCM)",
      "channel": "ONLY BY GRACE",
      "duration": "5:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "AiEBbUHee0M",
      "title": "마지막 날에-예수전도단 찬양 CCM, 가사",
      "channel": "위로",
      "duration": "5:49",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "JDuxG6Hi_rk",
      "title": "마지막날에 mr /ccm/mr/마지막날에/예수전도단/한성교회/김윤진간사/찬양/찬양mr/마지막날에mr",
      "channel": "달달한기타~",
      "duration": "4:47",
      "tag": "반주·MR"
    }
  ],
  "21-3": [
    {
      "videoId": "JbxUCCd1XNA",
      "title": "[찬양가사] 피난처 되시는 주 예수 - 마라나타워십",
      "channel": "Shelter Music Box",
      "duration": "6:00",
      "tag": "워십·라이브"
    },
    {
      "videoId": "KpYGxTOzmHU",
      "title": "마라나타 (소향 / 부흥한국 - 고형원 사,곡) | CCM 피아노 찬양 묵상 연주 (Piano Worship) by 미니뮤직",
      "channel": "mini Music 미니뮤직",
      "duration": "5:31",
      "tag": "워십·라이브"
    },
    {
      "videoId": "AjXA8wjX54k",
      "title": "[복음성가] 노엘반주기 37650장 마라나타(소향), 우리 같이 찬양해요! 🕊️🎶 #찬양 #CCM #마라나타 #소향",
      "channel": "Noel 찬양 예배 플레이어 (Noel Worship Player)",
      "duration": "6:05",
      "tag": "반주·MR"
    }
  ],
  "21-4": [
    {
      "videoId": "W1E-PBvS9rg",
      "title": "많은 이들 말하고 | 다시 복음 앞에 | 묵상찬양 | 피아노찬양 | piano by Joy Kim",
      "channel": "유강침례교회",
      "duration": "5:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "VhjyS_4Wy9I",
      "title": "악보영상찬양-다시 복음 앞에(많은이들 말하고)-디사이플스-작사,작곡:김영표",
      "channel": "주재만 목사",
      "duration": "6:44",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "YUFWv-DJZfs",
      "title": "다시 복음 앞에 (많은 이들 말하고) || 피아노로 듣는 찬양 / 기도음악 / 묵상반주 / Worship Piano",
      "channel": "매일의 호흡 Daily Breath",
      "duration": "4:54",
      "tag": "반주·MR"
    }
  ],
  "22-1": [
    {
      "videoId": "2uWvPWNX1FU",
      "title": "[러빔피아노] 매일매일 (어노인팅)  피아노 악보/연주법/MR",
      "channel": "러빔 Luvim ccm",
      "duration": "3:48",
      "tag": "워십·라이브"
    },
    {
      "videoId": "YlZVXBHKeoY",
      "title": "[가사] 매일 매일-어노인팅 (간주삭제)",
      "channel": "muu'praiz",
      "duration": "4:38",
      "tag": "워십·라이브"
    },
    {
      "videoId": "7Ny30Gs5Y98",
      "title": "[반주MR] 매일매일 (어노인팅) Covered by 나무밴드",
      "channel": "나무밴드 워쉽 Namu Band Worship",
      "duration": "2:12",
      "tag": "반주·MR"
    }
  ],
  "22-2": [
    {
      "videoId": "ha4hIRFBMRQ",
      "title": "[PPT 악보 & CCM] 멈출 수 없네 -예수전도단",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:43",
      "tag": "대표 찬양"
    },
    {
      "videoId": "KK-LWvhVEC0",
      "title": "멈출 수 없네 & 오직 예수 - Just Jesus Worship (with 헤세드 뮤지컬찬양팀) | 2024 논산훈련소 연무대교회 찬양",
      "channel": "Just Jesus 저스트 지저스",
      "duration": "9:05",
      "tag": "워십·라이브"
    },
    {
      "videoId": "GpB-zXWV8WE",
      "title": "멈출 수 없네 Can’t Stop Praising | 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "3:40",
      "tag": "워십·라이브"
    }
  ],
  "22-3": [
    {
      "videoId": "YCdSg2VvsD0",
      "title": "[ ccm 피아노찬양 ] 멈출 수 없는 사랑 주소서 ㅣ 찬양인도자학교 ㅣ piano worship",
      "channel": "허스키쌤 healingpiano",
      "duration": "4:48",
      "tag": "워십·라이브"
    },
    {
      "videoId": "yf6qCZR_n14",
      "title": "[PPT 악보]멈출 수 없는 사랑 - by 찬양인도자학교",
      "channel": "삶은 힘이다(Psalms = Hymns)",
      "duration": "4:54",
      "tag": "대표 찬양"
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
      "tag": "워십·라이브"
    },
    {
      "videoId": "tPTIuZHFPi0",
      "title": "메마른 우리 마음",
      "channel": "ANM - Topic",
      "duration": "2:44",
      "tag": "대표 찬양"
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
      "videoId": "9Vy9uCsKjNA",
      "title": "모든 민족과 방언들 가운데 PPT 찬양동영상(전하세 예수 13집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "4:21",
      "tag": "워십·라이브"
    },
    {
      "videoId": "yszOlDCrpGk",
      "title": "모든 민족과 방언들 가운데 - 마커스워십 | Hallelujah to the lamb | 심종호 인도",
      "channel": "MARKERS WORSHIP",
      "duration": "4:06",
      "tag": "워십·라이브"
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
      "videoId": "69pv1oyByHE",
      "title": "모든 민족에게 PPT 찬양동영상(전하세 예수 10집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "4:27",
      "tag": "워십·라이브"
    },
    {
      "videoId": "UGGsY80FemU",
      "title": "[예배곡 Classics] 모든 민족에게 (어노인팅 7집) 피아노 cover",
      "channel": "제이피아노 jPiano",
      "duration": "4:54",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ocWn4kygHPg",
      "title": "#예배를 위한 CCM 반주&연주곡집 #모든 민족에게 #예배 반주를 위한 피아노 3단 악보",
      "channel": "음악세계",
      "duration": "2:06",
      "tag": "반주·MR"
    }
  ],
  "23-3": [
    {
      "videoId": "Xzl3px99_x4",
      "title": "모든 상황 속에서 MR/INST ㅣ기도음악ㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "5:14",
      "tag": "워십·라이브"
    },
    {
      "videoId": "x5zpD_fyk8o",
      "title": "[찬양MR] 모든 상황 속에서",
      "channel": "KuKuDAC",
      "duration": "5:09",
      "tag": "대표 찬양"
    },
    {
      "videoId": "tWZOLbDXtms",
      "title": "모든 상황 속에서 피아노 반주 (MR) ccm mr",
      "channel": "Trombonist Hojun Kim",
      "duration": "5:28",
      "tag": "반주·MR"
    }
  ],
  "23-4": [
    {
      "videoId": "4t0rBDuiyZk",
      "title": "모든 것 아시는 주님 | 램넌트워십 Remnant Worship | 2026.3.1오륜교회 5부 주일예배",
      "channel": "REMNANT WORSHIP 램넌트워십 ",
      "duration": "5:53",
      "tag": "워십·라이브"
    },
    {
      "videoId": "qOguvaMlp7U",
      "title": "나의 모든 것 아시는 주님 (조혜영) | 서울코랄랩 | 내리 새 찬양",
      "channel": "교회합창의 모든 것 AABSCH",
      "duration": "4:57",
      "tag": "대표 찬양"
    },
    {
      "videoId": "NQ9FsLUlr-U",
      "title": "2026년 1월 25일 찬양 |  나의 모든 것 아시는 주님 | 조혜영",
      "channel": "영락교회 호산나찬양대",
      "duration": "4:27",
      "tag": "은혜 찬양"
    }
  ],
  "24-1": [
    {
      "videoId": "U8eBP23fMzM",
      "title": "[ 모든 이름 위에 뛰어난 이름 ] CCM 피아노 악보 편곡",
      "channel": "생명의건반 life_piano",
      "duration": "2:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "A3OkTNIxOco",
      "title": "[목요영성집회 Song] 모든 이름 위에 뛰어난 이름_영광의 주께_221027_안산동산교회_목요영성집회_예배인도자_김은혜 전도사",
      "channel": "김은혜Official",
      "duration": "6:35",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "0zBgmcXDd9E",
      "title": "[복음성가] 노엘반주기 37809장 모든 이름위에 뛰어난 이름, 예수 그리스도! 🕊️🎶 #찬양 #CCM #모든이름위에뛰어난이름",
      "channel": "Noel 찬양 예배 플레이어 (Noel Worship Player)",
      "duration": "2:23",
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
      "videoId": "CKM_5iFQjcA",
      "title": "[CCM MR] 주님 큰 영광 받으소서 | A코드 | 가사포함",
      "channel": "피아노 프레이즈_Piano Praise",
      "duration": "4:38",
      "tag": "반주·MR"
    }
  ],
  "24-3": [
    {
      "videoId": "anPJ-EaG_Sk",
      "title": "[AR] 목마른 사슴이 - 어노인팅[E-F Key, 가사 버전]#ar #어노인팅 #목마른사슴 #찬양 #주님과의 #소통 #노래 #주님의사랑 #좋은찬양 #가사자막",
      "channel": "바람(S.H)",
      "duration": "7:49",
      "tag": "워십·라이브"
    },
    {
      "videoId": "YovOCAIAm_0",
      "title": "[PPT 악보 & CCM] 목마른 사슴이 -어노인팅  ANOINTING",
      "channel": "찬양하라 내 영혼아",
      "duration": "7:51",
      "tag": "워십·라이브"
    },
    {
      "videoId": "E5eEpAlRHzU",
      "title": "목마른 사슴이 | 악보 + 계이름 + 가사 | 찬양 복음성가 반주 MR",
      "channel": "찬양악보반주",
      "duration": "2:18",
      "tag": "반주·MR"
    }
  ],
  "24-4": [
    {
      "videoId": "X81847YNiUI",
      "title": "목마른 자들아/526장 (Come,Ye Disconsolate)-찬양/마음과마음",
      "channel": "마음과마음의 은혜로운찬송가",
      "duration": "3:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "YToWQN1kG4c",
      "title": "새찬송가 526장(통316) 목마른 자들아",
      "channel": "방주의 은혜",
      "duration": "3:37",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "ojQ_Kq8NEFA",
      "title": "찬송가 526장 목마른 자들아ㅣ피아노 반주ㅣ한영 가사ㅣHymn \"Come, Ye Disconsolate\"",
      "channel": "말씀과찬양",
      "duration": "3:13",
      "tag": "반주·MR"
    }
  ],
  "25-1": [
    {
      "videoId": "ZEAef4USU4U",
      "title": "마커스워십 - 문들아 머리 들어라 (소진영 인도)",
      "channel": "MARKERS WORSHIP",
      "duration": "5:23",
      "tag": "워십·라이브"
    },
    {
      "videoId": "D927Kk5IehA",
      "title": "악보영상찬양 - 문들아 머리 들어라 - 어노인팅",
      "channel": "주재만 목사",
      "duration": "5:22",
      "tag": "워십·라이브"
    },
    {
      "videoId": "wSEsLO3hQjo",
      "title": "문들아 머리 들어라 (마커스워십 편곡 ver.) | 권미성 | 반주 𝗛𝗢𝗪 𝗧𝗢 𝗣𝗟𝗔𝗬",
      "channel": "MISUNG PIANO 미성 피아노",
      "duration": "5:04",
      "tag": "반주·MR"
    }
  ],
  "25-2": [
    {
      "videoId": "3HlrOmCv9zw",
      "title": "물 가운데 지날 때에도 - 피아노찬양",
      "channel": "힐링로드ccm",
      "duration": "4:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "S5BD4RpNXms",
      "title": "[악보&찬양]  '물 가운데 지날 때에도'   (정유성 曲, 찬양)",
      "channel": "흰구름머무는곳",
      "duration": "5:32",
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
      "videoId": "J2cv_2o9kxY",
      "title": "[찬양] 트리니티(Trinity) - 물이 바다 덮음 같이｜원곡 : 고형원(예수전도단)｜갓쏭｜쏭스튜디오｜ccm",
      "channel": "갓쏭 God's Song",
      "duration": "4:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "z529EiD9zPY",
      "title": "[악보&찬양] '물이 바다 덮음 같이'   고형원 曲, 찬양선교워십",
      "channel": "흰구름머무는곳",
      "duration": "5:45",
      "tag": "워십·라이브"
    },
    {
      "videoId": "LWXvJvOvqnI",
      "title": "[빛가운데 복음성가반주]물이 바다 덮음같이(고형원 곡), MR",
      "channel": "빛가운데 인바이블",
      "duration": "4:30",
      "tag": "반주·MR"
    }
  ],
  "25-4": [
    {
      "videoId": "IL2asC9-fPo",
      "title": "[예수드림] 복음성가 - 민족의 가슴마다(AR)",
      "channel": "YesuDream CCMON",
      "duration": "2:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Xi-dxC7cZd4",
      "title": "[복음성가 피아노] 민족의 가슴마다 / Season of Christ (피아노 찬양)",
      "channel": "톤피아노",
      "duration": "4:27",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Bl39rrnyGtw",
      "title": "[예수드림] 복음성가 - 민족의 가슴마다(MR)",
      "channel": "YesuDream CCMON",
      "duration": "5:30",
      "tag": "반주·MR"
    }
  ],
  "26-1": [
    {
      "videoId": "_pM_kgNslGU",
      "title": "믿는다면, #찬양, #교회, #예배, #기도, #찬송, #찬양대, #성화, #선교, #작은 교회, #부흥, #외지선교, #외딴 섬, #목사, #색소폰, #복음송",
      "channel": "섬목사 색소폰 찬양 ",
      "duration": "4:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "xdveN12jFxw",
      "title": "찬양 MV ＜하나님 믿는다면 하나님께 마음을 맡겨야 한다＞",
      "channel": "전능하신 하나님 교회",
      "duration": "3:50",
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
      "videoId": "QUcne5QIPEU",
      "title": "[악보&찬양]  '믿음과 삶'   (이민영 曲, 마커스워십)",
      "channel": "흰구름머무는곳",
      "duration": "5:34",
      "tag": "워십·라이브"
    },
    {
      "videoId": "MkDZ0KnW1-s",
      "title": "[PPT 악보] 믿음과 삶 | Faith and Life -마커스워십",
      "channel": "삶은 힘이다(Psalms = Hymns)",
      "duration": "5:33",
      "tag": "워십·라이브"
    },
    {
      "videoId": "DsDJp_twC-Q",
      "title": "[3분찬양] 믿음과 삶(Faith and Life) - FAITH WORSHIP | ENG SUB | Korean CCM | LIVE",
      "channel": "FAITH WORSHIP",
      "duration": "3:10",
      "tag": "워십·라이브"
    }
  ],
  "26-3": [
    {
      "videoId": "Q515Tx_L4EE",
      "title": "믿음의 가정 - 만나교회 | 교육국 | 예배시리즈 | 찬양 | 미취학부 | 취학부 | 어린이 찬양",
      "channel": "예뚜",
      "duration": "2:17",
      "tag": "대표 찬양"
    },
    {
      "videoId": "2T-7ErkWJkM",
      "title": "[찬양MR] 믿음의 가정 - 김명식",
      "channel": "윤슬의 찬양MR",
      "duration": "2:53",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Q4-LyJU_P4s",
      "title": "믿음의 가정 피아노 악보(Household of faith piano, F, G key 반주ver. / 가정의달찬양)  [AmazingPiano]",
      "channel": "어메이징피아노",
      "duration": "3:23",
      "tag": "반주·MR"
    }
  ],
  "26-4": [
    {
      "videoId": "msxJv7VgoKs",
      "title": "[PPT 악보 & CCM] 믿음이 없이는-히즈윌 HisWill (Feat  김동욱, 강지은, 조서연, 조성범)",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "57TFA3QBcI8",
      "title": "믿음이 없이는 - 마커스워십 | 메인 건반 커버 | 피아노/리드시트 악보 | Without faith",
      "channel": "담담피아노",
      "duration": "5:32",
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
      "videoId": "X6ZHUqcjWq4",
      "title": "[PK워프 시즌2]♬믿음의 세대 -CCD워십댄스 배우기영상 Promise Keepers Worship Dance Project 어린이찬양율동 키즈",
      "channel": "PKdance장광우(CCD,CCM,Worship)",
      "duration": "3:54",
      "tag": "워십·라이브"
    },
    {
      "videoId": "5PPgVBtAwcM",
      "title": "[악보&찬양]  '믿음의 세대'  (이진숙 曲, 국제윙윙스쿨)",
      "channel": "흰구름머무는곳",
      "duration": "3:20",
      "tag": "대표 찬양"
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
      "videoId": "7YQD4Vvq1UA",
      "title": "[PPT 악보 & CCM] 밀알-예람워십",
      "channel": "찬양하라 내 영혼아",
      "duration": "6:10",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Cdcq7puzIAc",
      "title": "\"밀알\" (복음성가)  -  D코드, 가사, 악보, 영상 앰알",
      "channel": "마랑가뚜TV(marangatu TV)",
      "duration": "6:09",
      "tag": "대표 찬양"
    },
    {
      "videoId": "o9wJ3GNTBuk",
      "title": "밀알 - 천관웅  | 피아노 악보 | 피아노 CCM 반주 | 코드 반주 악보",
      "channel": "건반자매",
      "duration": "3:47",
      "tag": "반주·MR"
    }
  ],
  "27-3": [
    {
      "videoId": "YrfKDPHw4V0",
      "title": "바다 같은 주의 사랑 / Here Is Love / 피아노 찬양 / 가사",
      "channel": "Hymntasia",
      "duration": "3:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "1j1lutn6kQI",
      "title": "[PPT 악보 & CCM] 바다 같은 주의 사랑 -김대환",
      "channel": "찬양하라 내 영혼아",
      "duration": "3:36",
      "tag": "은혜 찬양"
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
      "videoId": "2_ETOoKVE2g",
      "title": "만족함이 없었네 (사람을 보며 세상을 볼 땐) - 마커스워십 | 소진영 인도",
      "channel": "MARKERS WORSHIP",
      "duration": "5:25",
      "tag": "워십·라이브"
    },
    {
      "videoId": "RJL6b0XirUE",
      "title": "추억의 복음성가 \"사람을 보며 세상을 볼 땐\"",
      "channel": "다윗과 요나단 TV",
      "duration": "3:50",
      "tag": "대표 찬양"
    },
    {
      "videoId": "WXCe6kEJQuQ",
      "title": "(ccm피아노커버)#사람을보며 세상을볼땐 #기도찬양 #찬양반주 #특송반주 #MR",
      "channel": "마산피아노의숲",
      "duration": "2:27",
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
      "videoId": "du-M0B936zw",
      "title": "[악보&찬양]  '바다'   (이권희 曲, 주리 찬양)",
      "channel": "흰구름머무는곳",
      "duration": "4:50",
      "tag": "은혜 찬양"
    }
  ],
  "28-2": [
    {
      "videoId": "9B16BPbukUQ",
      "title": "여성 솔로 소프라노 교회 특송 찬양 ccm 바람을 따라서 시와 그림 - 월롱교회 원미현 사모",
      "channel": "월롱댁(백돌하우스)",
      "duration": "3:33",
      "tag": "대표 찬양"
    },
    {
      "videoId": "uSOI-YJumt0",
      "title": "[샬롬 ☁️ CCM] 바람을 따라서_시와 그림 Ver.AR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "3:52",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "tN1g1HcOQvM",
      "title": "바람 따라서 (MR)",
      "channel": "이하나 - Topic",
      "duration": "3:45",
      "tag": "반주·MR"
    }
  ],
  "28-3": [
    {
      "videoId": "GDmGNoP4Ay4",
      "title": "[그시절 은혜로운 CCM] 끝이 아닌 사랑 | 바람처럼 왔다 사라지는 인생길에서 (찬양 가사/고백)",
      "channel": "영광찬양",
      "duration": "3:27",
      "tag": "대표 찬양"
    },
    {
      "videoId": "agYvK6emYD8",
      "title": "주님의 은혜가 바람처럼... 내 영혼을 감싸는 평안의 찬양 🌿 | 주님의 은혜가 바람처럼 #은혜로운찬양 #성가",
      "channel": "은혜로운 찬양",
      "duration": "3:49",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "vbVGY2TID94",
      "title": "불처럼 바람처럼 (Catch on the fire) (inst.)",
      "channel": "Omega Worship (오메가 워십) - Topic",
      "duration": "6:01",
      "tag": "반주·MR"
    }
  ],
  "29-1": [
    {
      "videoId": "x4yO4g-KmBg",
      "title": "[PPT 악보 & CCM] 반드시 내가 너를 축복하리라 - 호산나싱어즈",
      "channel": "찬양하라 내 영혼아",
      "duration": "2:24",
      "tag": "대표 찬양"
    },
    {
      "videoId": "DiP9RaWgzXY",
      "title": "[악보&찬양] '반드시 내가 너를 축복하리라'   박이순 曲, 호산나 싱어즈 찬양",
      "channel": "흰구름머무는곳",
      "duration": "2:22",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "yIwykCSWqog",
      "title": "[가사자막] 반드시 | 복음성가 1288장 | 은혜로운 피아노 찬양 | 찬송가 반주 | 묵상, 예배용 예도사랑의트로트",
      "channel": "예도사랑",
      "duration": "2:02",
      "tag": "반주·MR"
    }
  ],
  "29-2": [
    {
      "videoId": "rIJ4cvlSrhw",
      "title": "바다에 뜨는 별 #gospel #worshipguitar #은혜찬양 #복음성가 #praisethelord",
      "channel": "필그림기타 PILGRIM GUITAR ",
      "duration": "5:02",
      "tag": "워십·라이브"
    },
    {
      "videoId": "DlwR1CYdC78",
      "title": "[PPT 악보] 놓치기엔 너무 아까운 옛 CCM(3): 바다에 뜨는 별 - 호산나싱어즈",
      "channel": "삶은 힘이다(Psalms = Hymns)",
      "duration": "5:40",
      "tag": "대표 찬양"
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
      "videoId": "dsWhzgFJk44",
      "title": "보리떡 다섯 개, 물고기 두 마리 | 감사 기도가 시작되자 열두 바구니가 남았습니다 | 열두 바구니의 감사 (오병이어의 기적) [감동 발라드 CCM]",
      "channel": "은혜의 트롯찬양 ",
      "duration": "3:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "US0qWOBkTgE",
      "title": "[악보&찬양]  '보리떡 다섯 개 물고기 두 마리'  (조준모 曲, 송정미 찬양)",
      "channel": "흰구름머무는곳",
      "duration": "3:06",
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
      "videoId": "yC9_QtfNxbA",
      "title": "[PPT 악보] 회개 찬양 추천(1) 베드로의 고백( Peter’s Confession) - 팀룩워십",
      "channel": "삶은 힘이다(Psalms = Hymns)",
      "duration": "3:59",
      "tag": "워십·라이브"
    },
    {
      "videoId": "lbfYU4_S2ng",
      "title": "베드로의 고백 (Peter’s Confession) - 아가파오워십 | 피아노 반주 악보 | 밴드 악보 | CCM 코드 반주 Fkey",
      "channel": "건반자매",
      "duration": "6:25",
      "tag": "반주·MR"
    },
    {
      "videoId": "zsm7uVPM7I8",
      "title": "[MR] 베드로의 고백 Peter's Confession 피아노 반주 by Chanyang-i 차냥이워십",
      "channel": "차냥이워십 Chanyang-i Worship",
      "duration": "6:39",
      "tag": "반주·MR"
    }
  ],
  "30-1": [
    {
      "videoId": "Pfo_SjvlM4k",
      "title": "[한글.영어 가사 자막] 보혈을 지나 By the blood of Jesus",
      "channel": "언제나찬양 always praise",
      "duration": "4:03",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Uqb7JF8PsPU",
      "title": "[샬롬 My Dear] 보혈을 지나_서은주 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "3:53",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "CwjaEmY-eZg",
      "title": "보혈을 지나 | 피아노 반주 악보 | CCM 코드 반주 | Gkey",
      "channel": "건반자매",
      "duration": "4:27",
      "tag": "반주·MR"
    }
  ],
  "30-2": [
    {
      "videoId": "v8AxTBJCaeQ",
      "title": "복음밖에 없습니다 / 손경민 작사, 작곡 / 피아노 찬양 / 가사",
      "channel": "Hymntasia",
      "duration": "4:52",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ANzsBs9XHfs",
      "title": "[PPT악보&CCM]복음밖에 없습니다-손경민(Feat. 지선, 이윤화, 아이빅밴드)",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:39",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "sorjpoAefsU",
      "title": "[CCM 반주] 피아노와 마음으로 드리는 찬양ㅣ복음밖에 없습니다ㅣ손경민작곡ㅣ지선찬양ㅣ피아노반주커버",
      "channel": "크리스천 뮤직Christian Music",
      "duration": "4:22",
      "tag": "반주·MR"
    }
  ],
  "30-3": [
    {
      "videoId": "E6lK-aH9el0",
      "title": "[윤슬찬양] 볼찌어다",
      "channel": "윤슬의 찬양MR",
      "duration": "4:10",
      "tag": "대표 찬양"
    },
    {
      "videoId": "zXp39F_ngas",
      "title": "[찬양MR] 볼찌어다",
      "channel": "윤슬의 찬양MR",
      "duration": "4:04",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "OS9EeMARGxo",
      "title": "볼찌어다 Piano MR (Music Recorded)",
      "channel": "페이스 피아노 (FAITH PIANO)",
      "duration": "3:46",
      "tag": "반주·MR"
    }
  ],
  "30-4": [
    {
      "videoId": "oMUrlVWs2W4",
      "title": "부르신곳에서 (은혜찬양 / CCM / 복음성가)",
      "channel": "로엘뮤직Roel Music",
      "duration": "4:26",
      "tag": "대표 찬양"
    },
    {
      "videoId": "OAwZL4r7q0I",
      "title": "부르신 곳에서(마커스) 영어 가사 버전 Korean Worship and Praise song in English | 브라이언 + 티나 [KGospel for you Ep-1]",
      "channel": "Third Base 써드베이스 (KGospel)",
      "duration": "3:43",
      "tag": "워십·라이브"
    },
    {
      "videoId": "bjneShy2dbc",
      "title": "[CCM반주] 부르신 곳에서 MR | Lyric Video | 패이스워십 | FAITH WORSHIP",
      "channel": "FAITH WORSHIP",
      "duration": "4:32",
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
      "videoId": "AcraOerUKi0",
      "title": "부르심 - Song 주리 (JuRi) [The Call] Produced by 이권희",
      "channel": "Hi music 이권희",
      "duration": "5:13",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "l4KdwdcmuTs",
      "title": "[CCM] MR 부르심_주리 (반주) 성령2집 Produced by 이권희",
      "channel": "Hi music 이권희",
      "duration": "5:14",
      "tag": "반주·MR"
    }
  ],
  "31-2": [
    {
      "videoId": "J0UIgaMHz70",
      "title": "[예수드림] 복음성가 -  불을 내려주소서",
      "channel": "YesuDream CCMON",
      "duration": "4:54",
      "tag": "대표 찬양"
    },
    {
      "videoId": "V3B3ZtPeP28",
      "title": "불을 내려주소서 | 뉴제너레이션워십 | NEWGEN WORSHIP | 천관웅 I 20230401 예배 I 한 곡 영상",
      "channel": "뉴제너레이션워십",
      "duration": "4:43",
      "tag": "워십·라이브"
    },
    {
      "videoId": "4TZuXGf2MoA",
      "title": "불을 내려주소서 🔥 mr /뉴젠/뉴젠워십/ccm/mr/worship/찬양/찬양mr",
      "channel": "달달한기타~",
      "duration": "3:59",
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
      "videoId": "8eH0vBVaTP4",
      "title": "성령의 새 바람 불어오소서 🌬️ 부흥을 위한 찬양 | Today's Worship",
      "channel": "아하뮤직",
      "duration": "3:55",
      "tag": "워십·라이브"
    },
    {
      "videoId": "xzzq4RDYmS8",
      "title": "불어오소서 by 시와그림",
      "channel": "Beecompany 비컴퍼니",
      "duration": "6:09",
      "tag": "은혜 찬양"
    }
  ],
  "31-4": [
    {
      "videoId": "ArV8YLhGfVk",
      "title": "[PPT 악보 & CCM] 부흥 2000 (오소서 진리의 성령님) - 부흥한국싱어즈",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:36",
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
      "videoId": "7BCiTe8w4nI",
      "title": "오소서 진리의 성령님(부흥2000) | A키 찬양| 찬양 피아노 반주 악보",
      "channel": "건반자매",
      "duration": "2:20",
      "tag": "반주·MR"
    }
  ],
  "32-1": [
    {
      "videoId": "dcjFDep3tS4",
      "title": "[PPT악보&CCM]비 준비하시니(Psalm 147) -예람워십",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:55",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Om15u01K0TA",
      "title": "비 준비하시니 (Psalm 147) / 심형진  작사, 작곡 / Stonegate Music / 피아노 찬양 / 가사",
      "channel": "Hymntasia",
      "duration": "4:17",
      "tag": "대표 찬양"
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
      "videoId": "__lCwmBzcjQ",
      "title": "비추소서 / Shine Jesus Shine / Graham Kendrick / 피아노 찬양 / 가사",
      "channel": "Hymntasia",
      "duration": "3:13",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Gz2fH4huRMc",
      "title": "주님 당신은 사랑의 빛(비추소서)(전하세 예수 6집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "4:56",
      "tag": "워십·라이브"
    },
    {
      "videoId": "tGOaXAb9FnU",
      "title": "🚙빛을 비추소서/복음성가  ✨ MR* 노래방, 악보.가사 👍Karaoke songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "5:02",
      "tag": "반주·MR"
    }
  ],
  "32-3": [
    {
      "videoId": "PEndeTpNQ0I",
      "title": "[#한국경배교회복음성가] 009.  빛이 없어도 환하게 다가오시는 주예수 나의 당신이여, 악보 및 기타 코드, 한글 큰 가사 제공, 엘프윈",
      "channel": "한국경배교회",
      "duration": "2:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "xDb9iY1ZnqA",
      "title": "[악보 찬양] 주 예수 나의 당신이여(빛이 없어도)",
      "channel": "남교회 MasanNamChurch",
      "duration": "2:27",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "gAUH89BhqqA",
      "title": "[예수드림] 복음성가 - 빛이 없어도 환하게(MR)",
      "channel": "YesuDream CCMON",
      "duration": "2:22",
      "tag": "반주·MR"
    }
  ],
  "32-4": [
    {
      "videoId": "WKyNvKffQwU",
      "title": "📌 [CCM/찬양] 우리는 세상의 빛과 소금 (마태복음 5:14-16) | 은혜로운 찬양 가사 영상",
      "channel": "Day of Grace",
      "duration": "2:55",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Mr0_e9VGOuo",
      "title": "빛과 소금 되어-에벤에셀찬양대",
      "channel": "여의도순복음교회(Yoido Full Gospel Church)",
      "duration": "3:36",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "QqZr3RAaVas",
      "title": "원필(DAY6) - 내 곁에서 떠나가지 말아요 (빛과 소금cover) 피아노 반주 악보 | MR | 피아노 악보 | piano sheet | piano cover | k-pop",
      "channel": "피아노정류장",
      "duration": "4:11",
      "tag": "반주·MR"
    }
  ],
  "33-1": [
    {
      "videoId": "B4_SLhYEhl8",
      "title": "[악보] 주님이 우리를 (원제: 빛으로 부르신) - 예수전도단",
      "channel": "Grace Moon Gospel",
      "duration": "4:16",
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
      "videoId": "LWiird3eE5U",
      "title": "빛으로 비추시네(Shine Your Light) _아이자야 씩스티원 | 피아노 반주 악보 | 코드 CCM 반주",
      "channel": "건반자매",
      "duration": "5:17",
      "tag": "반주·MR"
    }
  ],
  "33-2": [
    {
      "videoId": "5BsQUteikYA",
      "title": "[CCM]사람을 살리는 어부 - 히즈윌 2집 (가사) HISWILL '(320k)고음질'",
      "channel": "PRAISE G",
      "duration": "4:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "p7CxBcliMNA",
      "title": "[샬롬 My Dear] 사람을 살리는 어부_히즈윌 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:40",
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
      "videoId": "PX_2A1AVvAg",
      "title": "찬양AR 사랑 그 좁은 길 by히즈윌 예배용",
      "channel": "교회학교특별프로그램",
      "duration": "3:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "gNBOxpaNWM4",
      "title": "[찬양가사] 히즈윌 (HisWill) - 사랑 그 좁은 길",
      "channel": "CksDid 찬양 플레이리스트",
      "duration": "3:51",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "XZ6uiGK3QYY",
      "title": "[히즈윌 MR] 135 사랑 그 좁은 길(Inst) [예수님찬양 새찬양]",
      "channel": "한결쌤TV",
      "duration": "3:46",
      "tag": "반주·MR"
    }
  ],
  "33-4": [
    {
      "videoId": "uMPW1IOQnn4",
      "title": "사랑의 종소리(손영진 윤형주)  #ccm #악보찬양 #무간주 #예배찬양 ppt찬양",
      "channel": "양산행복한교회",
      "duration": "3:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ZNcDXPMjtSc",
      "title": "사랑의 종소리 (복음성가) C key....CCM 복음성가 alto saxophone 앨토색소폰 계명 악보 AR. MR. 은혜로운 CCM 찬양 . 쉬운악보 I 신청곡",
      "channel": "백현미 meeTV",
      "duration": "3:22",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "fPzkirSUka0",
      "title": "사랑의 종소리 ( 주께 두손모아 비나니 ) 피아노 반주 _ 특송 ccm piano",
      "channel": "worship song (ccm) _ white piano",
      "duration": "2:06",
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
      "videoId": "NpH5RVNrvPI",
      "title": "[CCM](반주)사랑 - 히즈윌 2집 (가사) HISWILL  (MR)",
      "channel": "PRAISE G",
      "duration": "5:12",
      "tag": "반주·MR"
    }
  ],
  "34-2": [
    {
      "videoId": "6tnoiQwvjPw",
      "title": "사랑엔 거짓이 없나니",
      "channel": "Cho ChanMee - Topic",
      "duration": "2:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "DDGskJy4QOM",
      "title": "사랑엔 거짓이 없나니 (instrumental Version)",
      "channel": "Cho ChanMee - Topic",
      "duration": "2:42",
      "tag": "반주·MR"
    },
    {
      "videoId": "rG-EHWI3k-Y",
      "title": "사랑엔 거짓이 없나니",
      "channel": "Gracenote - Topic",
      "duration": "3:47",
      "tag": "은혜 찬양"
    }
  ],
  "34-3": [
    {
      "videoId": "vytIbt-W9vA",
      "title": "사랑스런 주님 음성_ccm피아노워십_Rodempianoworship",
      "channel": "Rodem pianoworship",
      "duration": "4:24",
      "tag": "워십·라이브"
    },
    {
      "videoId": "GBn-yj5exzk",
      "title": "사랑스런 주님 음성 - 갈보리교회 4부 찬양 l 김신애 전도사 인도 l Jesus you're my good shepherd",
      "channel": "순전한워십",
      "duration": "4:22",
      "tag": "워십·라이브"
    },
    {
      "videoId": "BDeRg93y9OY",
      "title": "사랑스런 주님 음성 by ONENAME / CCM 찬양 피아노 연주",
      "channel": "ONENAME원네임",
      "duration": "3:56",
      "tag": "반주·MR"
    }
  ],
  "34-4": [
    {
      "videoId": "SAiy1hMjhmE",
      "title": "💿찬양MR💿「사랑이 오셨네 -스톤게이트뮤직 」 by 지혜로운소리ㅣA keyㅣbpm 70ㅣLove Came DownㅣccmMRㅣ심형진ㅣpiano찬양연주ㅣChristmasㅣ성탄절특송",
      "channel": "지혜로운소리",
      "duration": "5:59",
      "tag": "대표 찬양"
    },
    {
      "videoId": "usyRX1EFcOs",
      "title": "사랑이 오셨네 (Love Came Down) / Stonegate Music / 성탄 / 피아노 찬양 / 가사",
      "channel": "Hymntasia",
      "duration": "6:57",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "7a0IFz2bcyE",
      "title": "사랑이오셨네 반주영상",
      "channel": "Cy Park",
      "duration": "6:51",
      "tag": "반주·MR"
    }
  ],
  "35-1": [
    {
      "videoId": "AjPWXJDlkEk",
      "title": "사랑의 기 높이 들고 PPT 찬양동영상(전하세 예수 7집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "2:29",
      "tag": "워십·라이브"
    },
    {
      "videoId": "gTxgpFJAvxQ",
      "title": "사랑의 기 높이들고 찬송가 [가사자막]",
      "channel": "찬양모음",
      "duration": "3:29",
      "tag": "대표 찬양"
    },
    {
      "videoId": "mqyB-Pu0864",
      "title": "🚙 사랑의 기 높이 들고/찬송가*복음성가   ✨ MR* 노래방, 악보.가사 👍Karaoke songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "2:32",
      "tag": "반주·MR"
    }
  ],
  "35-2": [
    {
      "videoId": "ORIzsKqTO5Y",
      "title": "[악보&찬양]  '사랑의 노래 되리'   ( by - 마커스워십 )",
      "channel": "흰구름머무는곳",
      "duration": "5:15",
      "tag": "워십·라이브"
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
      "videoId": "lb_JZztWfz0",
      "title": "[사랑의 노래 드리네 arms of love] 가사 cover by찬양부부",
      "channel": "플랜팅워십 [Planting Worship]",
      "duration": "6:22",
      "tag": "워십·라이브"
    },
    {
      "videoId": "yuwIdXzSFrw",
      "title": "[예배곡 Classics] 사랑의 노래 드리네 (어노인팅 5집) 피아노 cover",
      "channel": "제이피아노 jPiano",
      "duration": "6:05",
      "tag": "워십·라이브"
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
      "videoId": "AxkmUcDdecY",
      "title": "사랑의송가(찬송가)하모니카연주 C,C# 은혜찬양 Hymn of Love (Praise) Harmonica Performance",
      "channel": "하모닝harmonicamorning",
      "duration": "4:09",
      "tag": "대표 찬양"
    },
    {
      "videoId": "_55Boct6zvc",
      "title": "추억의 복음성가 \"사랑의 송가\"",
      "channel": "다윗과 요나단 TV",
      "duration": "4:07",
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
      "videoId": "PNjsiEzuGBw",
      "title": "2023.7.9 주일 낮 예배 성가대 찬양 ''사랑의 열매''",
      "channel": "동해제일침례교회",
      "duration": "3:43",
      "tag": "대표 찬양"
    },
    {
      "videoId": "MoTuz_SJiho",
      "title": "[2023-01-01 | 주일1부예배 특송] 사랑의 열매 / 권사회 중창단(피아노 : 황미영 사모)",
      "channel": "호산나교회 공식 유튜브 채널",
      "duration": "3:32",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "UgqKsJJ1nhg",
      "title": "[피아노 묵상]사랑의 열매(마커스 축복송) Markers Blessing Song/D-E key/Piano COVER/gospel/ccm",
      "channel": "Little Bird",
      "duration": "3:59",
      "tag": "반주·MR"
    }
  ],
  "36-2": [
    {
      "videoId": "clBN1X3PpRA",
      "title": "사랑은 언제나 오래참고 (C key) ....CCM 복음성가 tenor saxophone 테너색소폰 계명 악보 AR. MR. 은혜로운 CCM 찬양 . 쉬운악보 I 신청곡",
      "channel": "백현미 meeTV",
      "duration": "5:01",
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
      "videoId": "2MzJwOj9ssA",
      "title": "사랑은 언제나 오래참고 mr / 복음성가 피아노 찬양 연주",
      "channel": "로이 피아노반주",
      "duration": "2:30",
      "tag": "반주·MR"
    }
  ],
  "36-3": [
    {
      "videoId": "XK3M0mpfyEE",
      "title": "[PPT 악보 & CCM] 사랑하는 자여 네 영혼이 잘 됨 같이- 원웨이싱어즈(Oneway)",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "CdCCjLL_tgQ",
      "title": "사랑하는자여 소리엘 CCM찬양 CCM다운로드 ccm듣기 ccm토렌트.flv",
      "channel": "ccm19797979111",
      "duration": "4:18",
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
      "videoId": "rwPRwZW8coc",
      "title": "찬양AR 사랑은 주께 속한 것 by히즈윌3집 예배용",
      "channel": "교회학교특별프로그램",
      "duration": "4:17",
      "tag": "대표 찬양"
    },
    {
      "videoId": "NcSs2C8jx2I",
      "title": "[찬양가사] 히즈윌 (HisWill) - 사랑은 주께 속한 것",
      "channel": "CksDid 찬양 플레이리스트",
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
      "videoId": "wcRqB7_oPY0",
      "title": "[찬양] 염동언 - 사랑하셔서 오시었네 (원곡 : 마커스워십)｜#갓쏭 #hymn #CCM #찬양 #더가스펠 #마커스 #마커스워십",
      "channel": "갓쏭 God's Song",
      "duration": "3:17",
      "tag": "워십·라이브"
    },
    {
      "videoId": "GtRSOWqTEtc",
      "title": "사랑하셔서 오시었네 / 피아노찬양 / CCM / Piano",
      "channel": "Glory by Piano 손끝으로 주를찬양",
      "duration": "3:34",
      "tag": "대표 찬양"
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
      "videoId": "Y-A8Fe1ICFE",
      "title": "/CCM/생활성가/ 사랑합니다 나의 예수님 (Cover by 노래해주리♪)",
      "channel": "노래해주리 JooriSong",
      "duration": "4:36",
      "tag": "대표 찬양"
    },
    {
      "videoId": "qlag7q5UuwE",
      "title": "[샬롬 My Dear] 사랑합니다 나의 예수님_온맘다혜 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "3:17",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "ESo-MOFMqDc",
      "title": "사랑합니다 나의 예수님 / CCM 피아노 코드 반주 MR by 로라 반주",
      "channel": "로라반주laura banju",
      "duration": "3:14",
      "tag": "반주·MR"
    }
  ],
  "38-2": [
    {
      "videoId": "PC8ji4n3Kjg",
      "title": "사랑하는 나의 아버지 PPT 찬양동영상(전하세 예수 2집 올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "3:07",
      "tag": "워십·라이브"
    },
    {
      "videoId": "PeqyrPRYbJk",
      "title": "사랑하는 나의 아버지 ✨편곡악보 | 피아노 Live | Blessed Be the Lord God Almighty 한성교회 정승환간사 | Pianoyum 김유미",
      "channel": "Pianoyum 김유미",
      "duration": "5:50",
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
      "videoId": "1Aw_NK4sMR8",
      "title": "사랑해요 목소리 높여 / I Love You Lord / 피아노 찬양 / 가사",
      "channel": "Hymntasia",
      "duration": "3:06",
      "tag": "대표 찬양"
    },
    {
      "videoId": "G04sbDPrL7o",
      "title": "사랑해요 목소리 높여 - 온누리교회 Onnuri Worship (경배와 찬양)",
      "channel": "ForeverLovingJesus",
      "duration": "2:50",
      "tag": "워십·라이브"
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
      "videoId": "8PN5nZI7IOs",
      "title": "2015 광음교회 찬양의밤_09 호산나성가대 - 사랑해요 아름다운 이름",
      "channel": "광음교회",
      "duration": "3:51",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Qw04HebIy0s",
      "title": "ysw - 사랑해요 아름다운 이름 (성가찬양팀) - 조암제일교회",
      "channel": "sungwoo yang",
      "duration": "4:00",
      "tag": "은혜 찬양"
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
      "videoId": "1S51_cCDRzo",
      "title": "사막에 샘이 넘쳐 흐르리라 _ 가사 | CCM 찬양 | AI Cover",
      "channel": "세드제이",
      "duration": "3:25",
      "tag": "대표 찬양"
    },
    {
      "videoId": "NrqTVaRE9_g",
      "title": "사막에 샘이 넘쳐 흐르리라 - 한국인의 CCM (은혜로운 찬양)",
      "channel": "revival of rotem",
      "duration": "2:56",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "disS14zv7Rk",
      "title": "사막에 샘이 넘쳐 흐르리라_찬양 반주 | ccm 악보",
      "channel": "건반자매",
      "duration": "1:08",
      "tag": "반주·MR"
    }
  ],
  "39-2": [
    {
      "videoId": "AOkUGiHUJ88",
      "title": "사명 [2nd Step] 한웅재 1집 for Mpak",
      "channel": "한웅재 공식 유튜브",
      "duration": "5:40",
      "tag": "대표 찬양"
    },
    {
      "videoId": "nrSSBRc-sAc",
      "title": "[악보&찬양]  '사명'   (한웅재 曲, 찬양)",
      "channel": "흰구름머무는곳",
      "duration": "5:35",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "fB06Zje9D6I",
      "title": "사명 - 피아노 반주 MR / Piano Accompaniment",
      "channel": "반주맛집",
      "duration": "3:57",
      "tag": "반주·MR"
    }
  ],
  "39-3": [
    {
      "videoId": "VVJacRQ6FWU",
      "title": "[PPT 악보 & CCM] 사명-동방현주",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:21",
      "tag": "대표 찬양"
    },
    {
      "videoId": "CqSQnwhJD8I",
      "title": "[찬양] 배다해 with 물결(onda) - 사명 (원곡 : 동방현주)｜#갓쏭 #hymn #CCM #찬양 #더가스펠 #사명 #동방현주 #배다해 #배다해찬양",
      "channel": "갓쏭 God's Song",
      "duration": "4:52",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "hG1tXkdjeGc",
      "title": "사명 (실전 반주악보 3집 수록곡) - CCM 피아노 반주 악보는 헤븐피아노 (www.heavenpiano.com)",
      "channel": "헤븐피아노_HeavenPiano",
      "duration": "3:29",
      "tag": "반주·MR"
    }
  ],
  "39-4": [
    {
      "videoId": "RlQq5muOSGg",
      "title": "사슴이 시냇물을 20240630 광주교회 주일찬양",
      "channel": "Sound of LIFE",
      "duration": "4:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Z0jR_IKTmQg",
      "title": "사슴이 시냇물을  -20180325 광주교회주일찬양_",
      "channel": "Sound of LIFE",
      "duration": "4:17",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "1GOmXwg8fx4",
      "title": "[예수드림] 복음성가 - 사슴이 시냇물을(MR)",
      "channel": "YesuDream CCMON",
      "duration": "2:53",
      "tag": "반주·MR"
    }
  ],
  "40-1": [
    {
      "videoId": "kkXSCu18G0o",
      "title": "(은혜로운 복음성가) 살아계신 주-찬양/마음과마음(임석범,채유정) #마음과마음찬양 #은혜로운찬송가 #복음성가 #살아계신주",
      "channel": "마음과마음의 은혜로운찬송가",
      "duration": "4:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "rBuiJaq5SpM",
      "title": "살아계신 주(G key)....초보자를 위한 복음성가 CCM 앨토색소폰 악보 AR",
      "channel": "백현미 meeTV",
      "duration": "3:37",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "BN4FoPbDpLI",
      "title": "[CCM piano] 살아계신 주(주 하나님 독생자 예수) | A코드 | 가사포함 MR",
      "channel": "피아노 프레이즈_Piano Praise",
      "duration": "3:22",
      "tag": "반주·MR"
    }
  ],
  "40-2": [
    {
      "videoId": "WoNwvDVMTUU",
      "title": "[PPT 악보 & CCM] 삶으로 -히즈윌 (Feat  강지은, 김동욱, 조서연, 조성범)",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ovGafwkIdd0",
      "title": "[샬롬 My Dear] 삶으로_히즈윌 Ver.MR (가사포함) #찬양mr ",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:41",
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
      "videoId": "c1GrpnXa98k",
      "title": "새 영을 부어주소서 - 하나님의 사람들 2집 Pour Out ㅣ 막그릇 선교사(목사) / 하나님의 사람들",
      "channel": "하나님의 사람들ㅣ생명의 행진 / LIFE MARCH",
      "duration": "6:05",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "qfwyxvRHe4M",
      "title": "🚙내 안에 부어 주소서/ 복음성가*찬송가  ✨ MR* 노래방, 악보.가사 👍Karaoke songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "3:19",
      "tag": "반주·MR"
    }
  ],
  "40-4": [
    {
      "videoId": "pMhcokGeVik",
      "title": "새로운 계명을 The New Commandment - 제이어스/J-US (찬양, CCM, 한국찬양, Korean Worship, 찬양듣기)",
      "channel": "ONLY BY FAITH",
      "duration": "6:48",
      "tag": "워십·라이브"
    },
    {
      "videoId": "AZYVXQY34Wc",
      "title": "[CCM] 제이어스(J-US) - 새로운 계명을(The New Commandment) 베이스 Bass cover",
      "channel": "ki du Jung정기두",
      "duration": "4:05",
      "tag": "워십·라이브"
    },
    {
      "videoId": "jY7ORWWnnqk",
      "title": "새로운 계명을 | CCM Piano Cover (악보) |  제이어스",
      "channel": "Jedidiah여디디야 피아노",
      "duration": "6:27",
      "tag": "반주·MR"
    }
  ],
  "42-1": [
    {
      "videoId": "LMY6slj6gl0",
      "title": "[PPT 악보 & CCM] 생명 주께 있네 -원웨이싱어즈(Oneway)",
      "channel": "찬양하라 내 영혼아",
      "duration": "3:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "50L8EzQSXJE",
      "title": "(복음성가) 생명 주께 있네",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "1:47",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "XiX8cLDd4p8",
      "title": "[빛가운데 복음성가반주]생명 주께 있네(원제 : My Life Is In You, Lord), 호산나싱어즈, MR",
      "channel": "빛가운데 인바이블",
      "duration": "3:47",
      "tag": "반주·MR"
    }
  ],
  "42-2": [
    {
      "videoId": "Un5jvScm9Pg",
      "title": "(찬양)생명의 빛,영원하신 말씀#복음성가#찬송",
      "channel": "보라",
      "duration": "4:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "MbUUvVFWu1E",
      "title": "[CCM 반주] 생명의 빛(마커스워십_심종호) - CCM 반주법, 피아노 건반 반주",
      "channel": "반주하는 Samuel Park",
      "duration": "4:04",
      "tag": "반주·MR"
    },
    {
      "videoId": "xsr1zJ-9x9c",
      "title": "생명의 빛 (마커스워십) 건반연주 | CCM 피아노 연주 |  | piano instrumental worship [Harpiano]",
      "channel": "Harpiano",
      "duration": "5:12",
      "tag": "반주·MR"
    }
  ],
  "42-3": [
    {
      "videoId": "Qm6He1DRifY",
      "title": "[CCM Piano] 영원한 생명의 주님 (Through It All) | CCM 피아노 | 찬양 피아노 악보 | 잠잠 피아노 | 피아노 찬양 |",
      "channel": "잠잠",
      "duration": "5:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "prMaWb1JYvM",
      "title": "생명의 주님 - 마커스워십 | 곽현승 인도 | The Lord of Life | F Key",
      "channel": "MARKERS WORSHIP",
      "duration": "5:26",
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
      "tag": "워십·라이브"
    },
    {
      "videoId": "l9OAoWnGLgs",
      "title": "찬송가 461장 십자가를 질 수 있나 | 결단 / 헌신에 어울리는 피아노 찬양 - Are Ye Able, Said the Master (가사포함)",
      "channel": "ALL THAT HYMNㅣ올댓힘",
      "duration": "4:19",
      "tag": "대표 찬양"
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
      "videoId": "v1Xindd_ZsQ",
      "title": "선하신 목자 / Shepherd of My Soul / 피아노 찬양 / 가사",
      "channel": "Hymntasia",
      "duration": "2:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "HvLG8JPcC28",
      "title": "선하신 목자 - 마커스워십 | 메인 건반 커버 | 리드시트 악보 | Shepherd of my soul",
      "channel": "담담피아노",
      "duration": "5:14",
      "tag": "워십·라이브"
    },
    {
      "videoId": "4N-X2yhx8Gw",
      "title": "61장 선하신 목자 피아노반주 MR [밀라노한마음교회찬양집 찬양의제사드리며] [Harpiano]",
      "channel": "Harpiano",
      "duration": "3:09",
      "tag": "반주·MR"
    }
  ],
  "44-2": [
    {
      "videoId": "vG_E39ZYAjs",
      "title": "선한 능력으로 - 소진영 인도 | 마커스워십 |  Von guten Mächten",
      "channel": "MARKERS WORSHIP",
      "duration": "6:20",
      "tag": "워십·라이브"
    },
    {
      "videoId": "pe30QioWMTY",
      "title": "[찬양MR] 선한 능력으로(Von guten Mächten) / FULL BAND",
      "channel": "한찬희피아노",
      "duration": "4:13",
      "tag": "대표 찬양"
    },
    {
      "videoId": "4GKH0RK4UmU",
      "title": "[찬양MR] 선한 능력으로 MR | Worship Piano Accompaniment/ Piano Accompaniment / CCM Instrumental",
      "channel": "HMPC Praise",
      "duration": "4:17",
      "tag": "반주·MR"
    }
  ],
  "44-3": [
    {
      "videoId": "-uGSkvtMRuY",
      "title": "🎹(강찬) 섬김(하늘의 영광을 다 버리고) ccm 피아노 piano - HobinWorks 호빈웍스",
      "channel": "호빈웍스 HobinWorks Music",
      "duration": "4:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "PoiXKVM3kcE",
      "title": "[강찬 3집] 섬김 (가사MV)",
      "channel": "강찬TV",
      "duration": "4:44",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "uGhVYBHuz_w",
      "title": "[강찬 3집] 섬김 (Official 강찬 CCM)",
      "channel": "강찬TV",
      "duration": "4:43",
      "tag": "은혜 찬양"
    }
  ],
  "44-4": [
    {
      "videoId": "jGR7KYVrxI0",
      "title": "성령이여 임하소서mr /ccm/mr/찬양/찬양mr/경배와찬양/예수전도단/worship",
      "channel": "달달한기타~",
      "duration": "4:49",
      "tag": "워십·라이브"
    },
    {
      "videoId": "FrPDQvPz1Kw",
      "title": "[PPT 악보 & CCM] 성령이여 임하소서 Holy Spirit, come here - 아이노스",
      "channel": "찬양하라 내 영혼아",
      "duration": "3:29",
      "tag": "대표 찬양"
    },
    {
      "videoId": "2eGS584A0gA",
      "title": "[율다우 반주] 성령이여 임하소서 피아노 반주 엠알 MR",
      "channel": "율다우CCM",
      "duration": "3:00",
      "tag": "반주·MR"
    }
  ],
  "45-1": [
    {
      "videoId": "PElATRMbVfY",
      "title": "[PPT 악보 & CCM] 성령이 오셨네-어노인팅",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:55",
      "tag": "워십·라이브"
    },
    {
      "videoId": "os0vSWhlMVs",
      "title": "성령이 오셨네(조수아) #성령 #악보찬양 #조수아",
      "channel": "양산행복한교회",
      "duration": "3:41",
      "tag": "대표 찬양"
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
      "videoId": "jGR7KYVrxI0",
      "title": "성령이여 임하소서mr /ccm/mr/찬양/찬양mr/경배와찬양/예수전도단/worship",
      "channel": "달달한기타~",
      "duration": "4:49",
      "tag": "워십·라이브"
    },
    {
      "videoId": "qwt76wJNwh8",
      "title": "성령이여 내 영혼을 MR/INSTㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "4:08",
      "tag": "워십·라이브"
    },
    {
      "videoId": "2eGS584A0gA",
      "title": "[율다우 반주] 성령이여 임하소서 피아노 반주 엠알 MR",
      "channel": "율다우CCM",
      "duration": "3:00",
      "tag": "반주·MR"
    }
  ],
  "45-3": [
    {
      "videoId": "4wRPYpa-MK4",
      "title": "[PPT 악보 & CCM] 세 개의 못 (그때 그 무리들이) -호산나싱어즈",
      "channel": "찬양하라 내 영혼아",
      "duration": "3:30",
      "tag": "대표 찬양"
    },
    {
      "videoId": "lSfcXOyqoMI",
      "title": "[추억의 복음성가] 그 때 그 무리들이 (세 개의 못,three nails)   📖누가복음 23장 21절 ♡Luke 23:21",
      "channel": "두손찬양(Dooson chanyang)",
      "duration": "4:05",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "lC2m9XH07NA",
      "title": "(반주/ccm) 세개의 못",
      "channel": "단칸방피아노",
      "duration": "2:51",
      "tag": "반주·MR"
    }
  ],
  "45-4": [
    {
      "videoId": "gEoyrRaH3kU",
      "title": "[간주없는 악보형 새찬송가] 447장 이 세상 끝날까지",
      "channel": "새찬송가 & 찬양 악보 동영상 (PPT 예배용)",
      "duration": "3:04",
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
      "videoId": "RGbCfI8g874",
      "title": "이 세상 끝날까지 / 찬송가 447장 / 예배용 찬송가 피아노 반주 가사",
      "channel": "힐링찬양 평안한 하루",
      "duration": "3:34",
      "tag": "반주·MR"
    }
  ],
  "46-1": [
    {
      "videoId": "8hMc9ukUO5o",
      "title": "[예배용 / 악보] 세상을 이겼노라 (소리엘 6집 『Frontier』)",
      "channel": "돼지씨",
      "duration": "5:14",
      "tag": "대표 찬양"
    },
    {
      "videoId": "8NlEEXf7hyU",
      "title": "세상을 이겼노라",
      "channel": "Soriel - Topic",
      "duration": "5:19",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "zT7yctwhsww",
      "title": "[CCM반주] 하나님께서 세상을 사랑하사 MR - 투미니스트리 버전(To.Ministry)",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "4:46",
      "tag": "반주·MR"
    }
  ],
  "46-2": [
    {
      "videoId": "D7sEw71o1-w",
      "title": "[ 세상이 당신을 모른다 하여도 ] CCM 피아노 편곡 악보",
      "channel": "생명의건반 life_piano",
      "duration": "2:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "LnjD8YX9w8k",
      "title": "[악보 찬양] 세상이 당신을 모른다 하여도",
      "channel": "남교회 MasanNamChurch",
      "duration": "3:00",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "iBI7o9aD3S8",
      "title": "세상이 당신을 모른다 하여도 - CCM 반주, 피아노 건반 반주",
      "channel": "반주하는 Samuel Park",
      "duration": "2:41",
      "tag": "반주·MR"
    }
  ],
  "46-3": [
    {
      "videoId": "ML3Cr4FinPg",
      "title": "찬양 '세상의 유혹 시험이' 우미쉘 목사 찬양 예배 가사 Worship(lyrics) 묵상 기도 명상",
      "channel": "문득 찬양",
      "duration": "4:29",
      "tag": "워십·라이브"
    },
    {
      "videoId": "PwPXxH7JIv0",
      "title": "마커스워십 - 주를 찬양 (세상의 유혹 시험이) | 심종호 인도",
      "channel": "MARKERS WORSHIP",
      "duration": "4:15",
      "tag": "워십·라이브"
    },
    {
      "videoId": "IqdnzRPZWkg",
      "title": "주를 찬양(세상의 유혹 시험이), 미가엘복음성가 반주기",
      "channel": "명철한 청년 신앙인",
      "duration": "4:00",
      "tag": "반주·MR"
    }
  ],
  "46-4": [
    {
      "videoId": "2h3NUvCikYo",
      "title": "찬양하세 찬양하세 왕께 소리 높여 찬양드리세 (CCM 찬양듣기, 가사포함)",
      "channel": "찬양의불꽃",
      "duration": "3:25",
      "tag": "대표 찬양"
    },
    {
      "videoId": "xCrNqr8iN8g",
      "title": "[예수드림] 복음성가 - 찬양 찬양 소리 높여(AR)",
      "channel": "YesuDream CCMON",
      "duration": "1:27",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "aITkcfZnpvI",
      "title": "실황 | 중앙성가 44집 03. 기쁨의 소리 높여 - 최규현 | 성가대 합창 반주 악보 가사",
      "channel": "ARTRUE MUSIC score",
      "duration": "3:16",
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
      "videoId": "SS8IBev6oZ8",
      "title": "[악보&찬양]  '소원의 항구'   (이소영 曲  찬양)",
      "channel": "흰구름머무는곳",
      "duration": "4:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "2QznO2ObmRY",
      "title": "소원의 항구 / To My Desired Haven - 하나님의 사람들 (새 찬양)ㅣ막그릇 선교사(목사)",
      "channel": "하나님의 사람들ㅣ생명의 행진 / LIFE MARCH",
      "duration": "4:22",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "s7lkcnJjsdk",
      "title": "소원의 항구 - 피아노 반주 [CCM 피아노 반주 / 클래식 왈츠]",
      "channel": "CK Cecil 피아노",
      "duration": "9:00",
      "tag": "반주·MR"
    }
  ],
  "47-3": [
    {
      "videoId": "7f01uvvs9Bw",
      "title": "[CCM Piano] 소원 - 한웅재  | CCM 피아노 | 찬양 피아노 악보 | 잠잠 피아노 | 피아노 찬양 |",
      "channel": "잠잠",
      "duration": "4:32",
      "tag": "대표 찬양"
    },
    {
      "videoId": "3_ibuLg5pAY",
      "title": "[PPT 악보 & CCM] 소원 - 꿈이 있는 자유",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:23",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "XpsynfeTG3E",
      "title": "소원 - 한웅재ㅣ피아노반주 x 피아노악보ㅣccm pianoㅣ찬양반주ㅣ찬양팀건반",
      "channel": "올피 CCM",
      "duration": "4:32",
      "tag": "반주·MR"
    }
  ],
  "48-1": [
    {
      "videoId": "09G4ax22lAE",
      "title": "소중한 꿈 | 동요 | 큰 글씨 | 가사 | 유초등 수업용",
      "channel": "도담도담 포켓스쿨",
      "duration": "2:02",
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
      "videoId": "s3e9TkWAAKg",
      "title": "(복음성가) 손을 높이 들고 주를 찬양",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "2:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "4VRrVRipwYM",
      "title": "[예수드림] 복음성가 - 손을 높이 들고(AR)",
      "channel": "YesuDream CCMON",
      "duration": "2:19",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "OcYmuxKVi8Q",
      "title": "손을 높이 들고 주를 찬양 / 밴드 반주 [복음성가/찬송가]",
      "channel": "힐링찬양 평안한 하루",
      "duration": "3:04",
      "tag": "반주·MR"
    }
  ],
  "48-3": [
    {
      "videoId": "qZRXHY1l1PQ",
      "title": "[악보&찬양]  '손잡고 함께 가세'    (전은주 曲, 어노인팅)",
      "channel": "흰구름머무는곳",
      "duration": "6:34",
      "tag": "워십·라이브"
    },
    {
      "videoId": "9uMwpKy3fyM",
      "title": "손잡고 함께가세 l 수영로교회 l 금요철야 l 디바인워십손잡고 함께 가세",
      "channel": "Divine Worship(디바인 워십)_수영로교회",
      "duration": "6:01",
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
      "videoId": "CbXBR7GImVg",
      "title": "송축해 내영혼 미가엘 복음성가 2378장  구독 좋아요 눌러주시면 제게 큰힘이 됩니다",
      "channel": "peaceTV 비전스타트",
      "duration": "5:10",
      "tag": "대표 찬양"
    },
    {
      "videoId": "47_9OcbaywU",
      "title": "[PPT 악보] 송축해 내 영혼 - 강중현",
      "channel": "삶은 힘이다(Psalms = Hymns)",
      "duration": "5:15",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "8N7TzvI146s",
      "title": "[CCM]송축해 내영혼 피아노연주(악보)",
      "channel": "마인드피아노 MIND PIANO",
      "duration": "3:08",
      "tag": "반주·MR"
    }
  ],
  "49-2": [
    {
      "videoId": "PD1P4phayIA",
      "title": "[PPT 악보 & CCM] 예수 이름 높이세 (수많은 무리들 줄지어) -호산나싱어즈",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "7FTPyFufLtw",
      "title": "[예수드림] 복음성가 - 수많은 무리들 줄지어(AR)",
      "channel": "YesuDream CCMON",
      "duration": "4:06",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "vOOsK9kdS2M",
      "title": "[예수드림] 복음성가 - 수 많은 무리들 줄지어(MR)",
      "channel": "YesuDream CCMON",
      "duration": "3:13",
      "tag": "반주·MR"
    }
  ],
  "49-3": [
    {
      "videoId": "jigPQ1tY9C4",
      "title": "[악보&찬양] '순례자의 길'   신현배 曲, 김덕자 찬양드림",
      "channel": "흰구름머무는곳",
      "duration": "5:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "CiaBn1Frb5Y",
      "title": "손미경 찬양 순례자의 길",
      "channel": "손미경 Gospel",
      "duration": "4:33",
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
      "videoId": "9nx--iLPKjY",
      "title": "[CCM Album] 소리엘 20주년 베스트 (SORIEL BEST)  - 쉼터 Shelter｜소리엘 ｜찬양음악｜Inspirationalㅣ찬송가ㅣ묵상기도ㅣ가정예배음악",
      "channel": "카이오스 - 빅밴드 은혜로운 CCM",
      "duration": "4:20",
      "tag": "대표 찬양"
    },
    {
      "videoId": "JEh0Nshs_iw",
      "title": "🤷‍♂️ 쉼터//찬송,복음성가 😊 karaoke, 가라오케",
      "channel": "한은파**haunfa",
      "duration": "4:20",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "jUKpymMYFmE",
      "title": "쉼터 Instrumental",
      "channel": "Release - Topic",
      "duration": "3:43",
      "tag": "반주·MR"
    }
  ],
  "50-1": [
    {
      "videoId": "GE1abTfZKhI",
      "title": "복음성가 \"나를 사랑하는 주님, 너의 하나님 여호와가 (스바냐 3:11)\"  찬양하는 사역자 (김일형, 이모세, 김석종) 문정란(Keyboard)",
      "channel": "새생명오아시스 미니스트리New Life Oasis Ministry",
      "duration": "5:58",
      "tag": "대표 찬양"
    },
    {
      "videoId": "6D171dAiKFU",
      "title": "[PPT 악보 & CCM] 너의 하나님 여호와가 (스바냐3:17) -호산나싱어즈",
      "channel": "찬양하라 내 영혼아",
      "duration": "3:48",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "pfppkA83Sic",
      "title": "너의 하나님 여호와가/ 찬양 피아노 연주[반주하는언니]",
      "channel": "반주하는언니 (Accompaniment Sister)",
      "duration": "6:58",
      "tag": "반주·MR"
    }
  ],
  "50-2": [
    {
      "videoId": "zcTdE-qoe6c",
      "title": "순전한 믿음 #전체파트 #ccm성가 #악보공유 #특송추천 #파트연습 #성가합창 #성가악보 #손경민 #조예린",
      "channel": "Linda Company",
      "duration": "4:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "l8aXWJfS72g",
      "title": "순전한 믿음 ( 손경민 ) / Alto  #CCM합창 #CCM편곡 #특송 #성가합창",
      "channel": "여나힘 (Yunah Hymn)",
      "duration": "4:28",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "yh_LHSFMbAw",
      "title": "순전한 믿음 #피아노반주 #ccm성가 #악보공유 #특송추천 #파트연습 #성가합창 #성가악보 #손경민 #조예린",
      "channel": "Linda Company",
      "duration": "4:18",
      "tag": "반주·MR"
    }
  ],
  "50-3": [
    {
      "videoId": "A45kRJzN1ww",
      "title": "[PPT 악보 & CCM] 시선-마커스워십(MARKERS WORSHIP)",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:34",
      "tag": "워십·라이브"
    },
    {
      "videoId": "S-GDHHKfou8",
      "title": "[CCM Piano] 시선 (내게로 부터 눈을 들어 ) | CCM 피아노 | 찬양 피아노 악보 | 잠잠 피아노 |",
      "channel": "잠잠",
      "duration": "5:27",
      "tag": "대표 찬양"
    },
    {
      "videoId": "NZCXKpCf7ZY",
      "title": "시선 | Piano MR & 악보 | CCM 피아노 반주 | 작은등불",
      "channel": "작은등불",
      "duration": "4:06",
      "tag": "반주·MR"
    }
  ],
  "50-4": [
    {
      "videoId": "bFLAZj-4Wyc",
      "title": "[Play] 여호와 우리 주여 (시편 8편) l Psalm 8 l 시편찬양 l 기도찬양 l CCM",
      "channel": "MINION PIANO",
      "duration": "3:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "XYs2o0PH3VA",
      "title": "[악보&찬양] '여호와 우리 주여(시편8편)   최덕신 曲, 손영진 찬양",
      "channel": "흰구름머무는곳",
      "duration": "5:32",
      "tag": "은혜 찬양"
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
      "videoId": "QqFE7HK5bWc",
      "title": "내 입술의 말과 (시편 19편 ) / May the Words of My Mouth / 피아노 찬양 / 가사",
      "channel": "Hymntasia",
      "duration": "2:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "m7hSV-hkLTs",
      "title": "[시편찬송MR] 시편찬송 44장 / 주의 율법 완전하여 / 시편 19편 / 피아노 반주 / 밝고따뜻한교회 / 크리스천 르네상스",
      "channel": "밝고따뜻한교회",
      "duration": "3:22",
      "tag": "반주·MR"
    },
    {
      "videoId": "fYAIXOrBj9o",
      "title": "CCM피아노묵상찬양/마커스워십/내 입술의 말과(시편 19편)/찬양MR/Covered by 효니건반",
      "channel": "효니건반",
      "duration": "3:06",
      "tag": "워십·라이브"
    }
  ],
  "51-2": [
    {
      "videoId": "Fl-6PH8X5i4",
      "title": "[감사로 드리는 찬양] 안식일의 찬송시 | 시편92편 찬양 | 범사에감사 | 매일찬양 | 말씀묵상 | 하나님 사랑 | 시편묵상 | CCM",
      "channel": "범사에 감사",
      "duration": "3:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "3MET9iyYzJ0",
      "title": "아침에 주의 인자하심을 - 마커스워십 | 메인 건반 커버 | 리드시트 악보 | 시편 92편 | Psalm 92",
      "channel": "담담피아노",
      "duration": "6:28",
      "tag": "워십·라이브"
    },
    {
      "videoId": "M1gwvqNXCRA",
      "title": "시편 92편 아침에 주의 인자하심을, 미가엘반주",
      "channel": "예수님닮기",
      "duration": "4:39",
      "tag": "반주·MR"
    }
  ],
  "51-3": [
    {
      "videoId": "V_XA1Fed5Y8",
      "title": "2026년9월20일 Auenkirche 시편23편 음악예배 성가대 찬양ㅣ시편23편 (노용진 곡)ㅣ베를린선한목자교회",
      "channel": "베를린 선한목자교회- BERLIN SEONHAN MOGZA",
      "duration": "5:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "lS8beWsT5Vo",
      "title": "[PPT 악보 & CCM] 여호와는 나의 목자시니(시편 23편) - 김수진",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:07",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "4D5jBSxK4fY",
      "title": "시편23편MR/찬양MR/찬양반주/노용진작곡",
      "channel": "라니피아노 찬양반주MR",
      "duration": "5:03",
      "tag": "반주·MR"
    }
  ],
  "52-1": [
    {
      "videoId": "0_FFSSLQqq0",
      "title": "[찬양가사] 제이어스 (J-Us) - 시편 118편 (부제: 주는 나의 하나님이시라)",
      "channel": "CksDid 찬양 플레이리스트",
      "duration": "4:59",
      "tag": "워십·라이브"
    },
    {
      "videoId": "lGY29tCwcSw",
      "title": "시편 118편(주는 나의 하나님이시라) Psalm 118(Lord, You are my God) | 제이어스 J-US | Live Worship [BREAKTHROUGH]",
      "channel": "J-US Ministry",
      "duration": "4:59",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Kms4BXDMnO8",
      "title": "시편 118편 (여호와는 선하시며)｜미가엘복음성가반주 구.2289장",
      "channel": "찬양소리 Gospel",
      "duration": "4:49",
      "tag": "반주·MR"
    }
  ],
  "52-2": [
    {
      "videoId": "dzd3uP2XdYU",
      "title": "신실하게 진실하게 (4부성가)",
      "channel": "한국교회예배음악 - Topic",
      "duration": "4:14",
      "tag": "대표 찬양"
    },
    {
      "videoId": "4t_Rv4nsdiE",
      "title": "[PPT 악보 & CCM] 신실하게 진실하게 -호산나싱어즈",
      "channel": "찬양하라 내 영혼아",
      "duration": "3:50",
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
      "videoId": "D1TXrGlHhoQ",
      "title": "하나님의 음성을(복음성가), 목사님과 함께 부르는 힐링과 평안이 되는 찬송한곡, 오늘은 '시편40편' 가사 그대로 작곡된 '하나님의 음성을' 부릅니다.",
      "channel": "원창묵목사TV",
      "duration": "4:27",
      "tag": "대표 찬양"
    },
    {
      "videoId": "eqysL10WPR0",
      "title": "[찬양,찬송] 하나님의 음성을 시편40편 ccm",
      "channel": "찬양의 샘",
      "duration": "4:07",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "QGvDYKFCh00",
      "title": "[CCM피아노] 하나님의 음성을 (시편 40편) 피아노 반주 | YS MUSIC",
      "channel": "YS MUSIC",
      "duration": "4:17",
      "tag": "반주·MR"
    }
  ],
  "52-4": [
    {
      "videoId": "AaWWaQax9iE",
      "title": "[PPT 악보 & CCM] 실로암  SILOAM  -피아워십  F.I.A WORSHIP",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:53",
      "tag": "워십·라이브"
    },
    {
      "videoId": "fMk7pG60E4o",
      "title": "(은혜로운 복음성가) 실로암-찬양/마음과마음(임석범,채유정)#마음과마음찬양 #실로암 #은혜로운찬송가",
      "channel": "마음과마음의 은혜로운찬송가",
      "duration": "4:08",
      "tag": "대표 찬양"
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
      "videoId": "66jZ1pGeZNE",
      "title": "피아노MR / 심령이 가난한 자는 C Key - 보컬 솔로를 위한 찬양MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "3:12",
      "tag": "워십·라이브"
    },
    {
      "videoId": "8Xdd4__Qeb0",
      "title": "[3분찬양] 심령이 가난한 자는(Blessed are the poor in spirit) - FAITH WORSHIP | ENG SUB | Korean CCM | LIVE",
      "channel": "FAITH WORSHIP",
      "duration": "2:56",
      "tag": "워십·라이브"
    },
    {
      "videoId": "yNhaxWk26Q4",
      "title": "[빛가운데 복음성가반주]심령이 가난한 자(여명현 곡), MR",
      "channel": "빛가운데 인바이블",
      "duration": "4:02",
      "tag": "반주·MR"
    }
  ],
  "53-2": [
    {
      "videoId": "xTBNOibXMEo",
      "title": "십자가의 길 순교자의 삶 (은혜찬양 / CCM / 복음성가)",
      "channel": "로엘뮤직Roel Music",
      "duration": "3:56",
      "tag": "대표 찬양"
    },
    {
      "videoId": "jg5XiMykAII",
      "title": "[찬양 연습]다니엘기도회 · 2026 · 19일차 | 십자가의 길 순교자의 삶 - F-G Key | 원곡 싱크 악보",
      "channel": "자몽워십 Xamong Worship",
      "duration": "5:05",
      "tag": "워십·라이브"
    },
    {
      "videoId": "8gWlWwgb3Es",
      "title": "십자가의 길 순교자의 삶 (내 마음에 주를 향한 사랑이/ The way of cross, the life of martyr) - CCM 피아노 반주 악보는 헤븐피아노",
      "channel": "헤븐피아노_HeavenPiano",
      "duration": "2:01",
      "tag": "반주·MR"
    }
  ],
  "53-3": [
    {
      "videoId": "0jEDriQEEy8",
      "title": "찬양AR 십자가로 갑니다 by호산나싱어즈 예배용",
      "channel": "교회학교특별프로그램",
      "duration": "4:08",
      "tag": "대표 찬양"
    },
    {
      "videoId": "1QjoaYCMYF8",
      "title": "[광고 없음]CCM 찬양 십자가로 갑니다-호산나싱어즈",
      "channel": "johannes",
      "duration": "4:05",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "RuAYw04Lv-8",
      "title": "[CCM 앰알/복음성가 반주]  갑니다 이 길을",
      "channel": "마랑가뚜TV(marangatu TV)",
      "duration": "4:28",
      "tag": "반주·MR"
    }
  ],
  "53-4": [
    {
      "videoId": "VfNjmd-tF7w",
      "title": "[PPT 악보 & CCM] 십자가를 참으신  JESUS HAS ENDURED THE CROSS  -피아워십 F.I.A WORSHIP",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:49",
      "tag": "워십·라이브"
    },
    {
      "videoId": "zekyXVaA4pk",
      "title": "[악보 찬양] 십자가를 참으신 [고난주간]",
      "channel": "남교회 MasanNamChurch",
      "duration": "5:07",
      "tag": "대표 찬양"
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
      "videoId": "XEacUG0dVhw",
      "title": "[악보&찬양] '십자가의 전달자'   전영훈 曲, 조혜리 찬양",
      "channel": "흰구름머무는곳",
      "duration": "4:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "w_iyD-7MsAA",
      "title": "[PPT 악보]십자가의  전달자 - 조혜리",
      "channel": "삶은 힘이다(Psalms = Hymns)",
      "duration": "4:17",
      "tag": "은혜 찬양"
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
      "videoId": "leVj6UJ-YSk",
      "title": "[ 아름다운 마음들이 모여서 ] CCM 피아노 편곡 악보",
      "channel": "생명의건반 life_piano",
      "duration": "1:10",
      "tag": "대표 찬양"
    },
    {
      "videoId": "2QnqKOtT0rQ",
      "title": "아름다운 마음들이 모여서",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "2:44",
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
      "videoId": "k9Xzs0p7CMw",
      "title": "아무것도 두려워 말라 - 마커스워십 | 메인 건반 커버 | 리드시트 악보 | Do not fear anything",
      "channel": "담담피아노",
      "duration": "5:41",
      "tag": "워십·라이브"
    },
    {
      "videoId": "S0IsVcwuyrc",
      "title": "아무것도 두려워 말라 Do Not Fear Anything - 마커스워십 𝑳𝒊𝒗𝒆 𝑪𝒍𝒊𝒑 | A Key",
      "channel": "MARKERS WORSHIP",
      "duration": "6:35",
      "tag": "워십·라이브"
    },
    {
      "videoId": "0wOqfmwtJ0o",
      "title": "[CCM반주] 아무것도 두려워 말라 MR | Lyric Video | 패이스워십 | FAITH WORSHIP",
      "channel": "FAITH WORSHIP",
      "duration": "4:07",
      "tag": "반주·MR"
    }
  ],
  "54-4": [
    {
      "videoId": "C3dJ55dmVhk",
      "title": "[찬양,찬송] 아바 아버지 (가사첨부) CCM, Worship Song, Hillsong,YOUTUBE BEST CCM",
      "channel": "찬양의 샘",
      "duration": "4:09",
      "tag": "워십·라이브"
    },
    {
      "videoId": "XP6apqWc-t0",
      "title": "[악보형 찬양] 아바 아버지 by 호산나싱어즈",
      "channel": "새찬송가 & 찬양 악보 동영상 (PPT 예배용)",
      "duration": "3:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "v6mSlga1a_A",
      "title": "[CCM 악보]  아바 아버지  찬양 악보 | CCM반주하기",
      "channel": "건반자매",
      "duration": "2:47",
      "tag": "반주·MR"
    }
  ],
  "55-1": [
    {
      "videoId": "9MXqk7BLmmQ",
      "title": "[ 아버지 당신의 마음이 ] CCM 피아노 편곡 악보",
      "channel": "생명의건반 life_piano",
      "duration": "3:44",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Ij8WzbG7-xQ",
      "title": "[찬양MR] 하나님 아버지의 마음 ( 아버지 당신의 마음이 )",
      "channel": "윤슬의 찬양MR",
      "duration": "4:15",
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
      "videoId": "StBKAWrUfVE",
      "title": "아버지 집으로",
      "channel": "L.T.E.WORSHIP - Topic",
      "duration": "4:50",
      "tag": "워십·라이브"
    },
    {
      "videoId": "JyhhWRsoQ_Q",
      "title": "[생활성가]아버지 집으로 갑니다-EUM PIANO / 가톨릭피아노/ 가톨릭성가/ 가톨릭/Catholic music/ Catholic piano",
      "channel": "EUM PIANO",
      "duration": "4:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "sk2Lu5NZSrA",
      "title": "내 아버지 집에는 기쁨이 넘쳐나네 - 피아노반주 x 팀룩워십 x with ARㅣ피아노악보ㅣccm피아노",
      "channel": "올피 CCM",
      "duration": "3:39",
      "tag": "반주·MR"
    }
  ],
  "55-3": [
    {
      "videoId": "7Exk1i7rRU8",
      "title": "아침 안개 눈앞 가리듯 (은혜찬양 / CCM / 복음성가)",
      "channel": "로엘뮤직Roel Music",
      "duration": "4:25",
      "tag": "대표 찬양"
    },
    {
      "videoId": "YzynXqMN0Yo",
      "title": "아침 안개 눈 앞 가리듯 / 피아노 찬양 / 가사",
      "channel": "Hymntasia",
      "duration": "4:19",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "94xclNkMu9w",
      "title": "[CCM 앰알/복음성가 반주]  \"아침 안개 눈앞 가리듯\"",
      "channel": "마랑가뚜TV(marangatu TV)",
      "duration": "4:00",
      "tag": "반주·MR"
    }
  ],
  "55-4": [
    {
      "videoId": "JQ5Q_qABM-A",
      "title": "[PPT 악보 & CCM] 야베스의  기도  THE PRAYER OF JABEZ  -피아워십",
      "channel": "찬양하라 내 영혼아",
      "duration": "6:26",
      "tag": "워십·라이브"
    },
    {
      "videoId": "0eaGgCoC5js",
      "title": "야베스의 기도 피아노 & 첼로 연주곡 CCM 반주 찬양 (The Prayer of Jabez Piano & Cello Instrumental Music)",
      "channel": "Harry's World",
      "duration": "3:59",
      "tag": "반주·MR"
    },
    {
      "videoId": "SvcgioNA3TM",
      "title": "야베스의 기도 (은혜찬양 / CCM / 복음성가)",
      "channel": "로엘뮤직Roel Music",
      "duration": "4:57",
      "tag": "대표 찬양"
    }
  ],
  "56-1": [
    {
      "videoId": "fv4kHVW1A0Y",
      "title": "[새문안교회] 새온찬양대 독창 - 야베스의 기도(설경욱) / 2021. 08. 22.",
      "channel": "새온찬양대",
      "duration": "4:30",
      "tag": "대표 찬양"
    },
    {
      "videoId": "5JqYjhiv70E",
      "title": "야베스의 기도 - 설경욱 20190804 일산장로교회 할렐루야성가대",
      "channel": "일산장로교회할렐루야성가대",
      "duration": "3:59",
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
      "videoId": "MZTlFHTyx6s",
      "title": "약할 때 강함되시네 MR/INST ㅣ기도음악ㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "4:11",
      "tag": "워십·라이브"
    },
    {
      "videoId": "IVZ9emukA5s",
      "title": "약할때강함되시네 (예수 어린양) : 악보와 함께 부르는 ccm #17  바이올린 특주",
      "channel": "민피아",
      "duration": "3:51",
      "tag": "대표 찬양"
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
      "videoId": "eYCoEUqvptI",
      "title": "(복음성가) 약한 나로 강하게",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "3:59",
      "tag": "대표 찬양"
    },
    {
      "videoId": "1uQrFXin85M",
      "title": "[찬양,찬송] 약한나로 강하게  (가사첨부) CCM, Worship Song, Hillsong",
      "channel": "찬양의 샘",
      "duration": "6:37",
      "tag": "워십·라이브"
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
      "videoId": "3TvzrPIQLUo",
      "title": "[어노인팅 MR] 311 어떤 말로도(Inst) [예수님찬양 새찬양]",
      "channel": "한결쌤TV",
      "duration": "4:49",
      "tag": "반주·MR"
    },
    {
      "videoId": "PRX3S9kQFDY",
      "title": "어떤말로도_반주",
      "channel": "Andrew S (Jay)",
      "duration": "1:42",
      "tag": "반주·MR"
    },
    {
      "videoId": "yp0AwdD8N1w",
      "title": "[반주 MR]어떤 모습입니까 C-D키 60bpm | Looking At The Lord",
      "channel": "낮춘음피아노",
      "duration": "4:21",
      "tag": "반주·MR"
    }
  ],
  "57-1": [
    {
      "videoId": "1w9Hc039dSs",
      "title": "[CCM ON] 여호와 이스라엘의 구원자",
      "channel": "CCM ON | 오늘도 찬양 ON",
      "duration": "3:08",
      "tag": "대표 찬양"
    },
    {
      "videoId": "pW_hT44GKQQ",
      "title": "82장 여호와 이스라엘의 구원자 피아노반주 MR [밀라노한마음교회찬양집 찬양의제사드리며] [Harpiano]",
      "channel": "Harpiano",
      "duration": "3:09",
      "tag": "반주·MR"
    },
    {
      "videoId": "-QAefJv3zN4",
      "title": "여호와 이스라엘의 구원자 (미가엘복음성가반주 구.1932장)",
      "channel": "찬양소리 Gospel",
      "duration": "1:30",
      "tag": "반주·MR"
    }
  ],
  "57-2": [
    {
      "videoId": "7TgUsRG1EDA",
      "title": "(복음성가)(찬양) 조용기목사 찬송가 (찬 614장 얼마나 아프셨나) /  故 조용기목사작사 (故김성혜총장 작곡)",
      "channel": "은혜의방주기도원TV",
      "duration": "2:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "1Q60u9hbcHI",
      "title": "[새찬송가 614장] 얼마나 아프셨나 | 악보·가사 | Ordinary CCM",
      "channel": "Ordinary CCM",
      "duration": "2:29",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "w5T9EB9MSLg",
      "title": "[예수드림] 복음성가 - 얼마나 아프셨나(MR)",
      "channel": "YesuDream CCMON",
      "duration": "2:12",
      "tag": "반주·MR"
    }
  ],
  "57-3": [
    {
      "videoId": "W9VRUUDNok0",
      "title": "에클레시아여 영원히 - 에덴 경찬팀 (160828 4부 비전 예배 헌금송)",
      "channel": "하늘비전교회",
      "duration": "4:01",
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
      "videoId": "xMmBcpsNUZw",
      "title": "[악보&찬양]  '염려하지 말라'   (손경민 曲, 지선 찬양)",
      "channel": "흰구름머무는곳",
      "duration": "5:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "bi6_YQywl20",
      "title": "염려하지 말라 20241208 광주교회 주일찬양",
      "channel": "Sound of LIFE",
      "duration": "5:03",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "JtCiaW0_UiY",
      "title": "염려하지 말라 (손경민 곡) 피아노 반주 MR.",
      "channel": "Everyday Worship",
      "duration": "5:10",
      "tag": "반주·MR"
    }
  ],
  "58-1": [
    {
      "videoId": "vmCeXnT3Esk",
      "title": "[악보 찬양] 여호와 나의 목자 (김영기 곡)",
      "channel": "남교회 MasanNamChurch",
      "duration": "3:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "NOcI4swB4O4",
      "title": "[악보&찬양] '여호와 나의 목자'   김영기 曲, 김예정 찬양",
      "channel": "흰구름머무는곳",
      "duration": "3:41",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Ww5kJM_TuFs",
      "title": "[예수드림] 복음성가 - 여호와 나의 목자(MR)",
      "channel": "YesuDream CCMON",
      "duration": "3:37",
      "tag": "반주·MR"
    }
  ],
  "58-2": [
    {
      "videoId": "tT-5ohXAHx0",
      "title": "[악보/찬양] 여호와께 감사하라 - 에클레시아",
      "channel": "찬양소리 Gospel",
      "duration": "3:20",
      "tag": "대표 찬양"
    },
    {
      "videoId": "CYB0pW_9oFo",
      "title": "여호와께 감사하라 _ 어노인팅 예배캠프 2013 LIVE영상",
      "channel": "갓피플 찬양",
      "duration": "4:09",
      "tag": "워십·라이브"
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
      "videoId": "yy3fTG2m0rI",
      "title": "[악보 찬양] 여호와 닛시의 주님(최용덕)",
      "channel": "남교회 MasanNamChurch",
      "duration": "4:04",
      "tag": "대표 찬양"
    },
    {
      "videoId": "jYogpJpAomQ",
      "title": "[러빔피아노] 여호와 닛시 (제이어스) 밴드버전을 어쿠스틱버전으로 찰떡같이 바꿔보기 MR/악보",
      "channel": "러빔 Luvim ccm",
      "duration": "3:18",
      "tag": "워십·라이브"
    },
    {
      "videoId": "5XNfNec_2v0",
      "title": "🎈여호와 닛시/복음성가*찬송가👌Karaoke ,노래방, 악보.가사 🤷‍♂️MR ,songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "4:16",
      "tag": "반주·MR"
    }
  ],
  "59-1": [
    {
      "videoId": "IRuyv7927-I",
      "title": "[ 여호와의 유월절 ] CCM 피아노 편곡 악보",
      "channel": "생명의건반 life_piano",
      "duration": "2:07",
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
      "videoId": "YTuxkOykvIg",
      "title": "영원한 사귐으로 (성령이여 우리를 예수께로) || 피아노로 듣는 찬양 / Worship Piano",
      "channel": "매일의 호흡 Daily Breath",
      "duration": "5:19",
      "tag": "워십·라이브"
    },
    {
      "videoId": "fbv6DVPJfMA",
      "title": "영원한 사귐으로(어노인팅)  - 리뉴얼워십(Renewal Worship)",
      "channel": "리뉴얼워십(RenewalWorship)",
      "duration": "4:58",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Lt4CjQBk7CQ",
      "title": "영원한 사귐으로 피아노/피아노찬양/ccm피아노연주/찬양피아노/ccm/ccm피아노/기도피아노반주/기도음악/묵상음악/기도묵상음악/worshipmusic/어노인팅/피아노연주/찬송가피아노",
      "channel": "기쁨의 숲 forest of joy",
      "duration": "5:18",
      "tag": "반주·MR"
    }
  ],
  "59-3": [
    {
      "videoId": "Qm6He1DRifY",
      "title": "[CCM Piano] 영원한 생명의 주님 (Through It All) | CCM 피아노 | 찬양 피아노 악보 | 잠잠 피아노 | 피아노 찬양 |",
      "channel": "잠잠",
      "duration": "5:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "SM74NnRRh3w",
      "title": "마커스워십 - 영원한 생명의 주님 (심종호 인도) Through it all",
      "channel": "MARKERS WORSHIP",
      "duration": "6:02",
      "tag": "워십·라이브"
    },
    {
      "videoId": "K4PgrdbapEQ",
      "title": "[CCM 피아노 연주] Through It All (영원한 생명의 주님)",
      "channel": "Praise Forever",
      "duration": "4:59",
      "tag": "반주·MR"
    }
  ],
  "59-4": [
    {
      "videoId": "WB1SEN1u5VY",
      "title": "예배자 (Worshiper) - 삶의 모든 순간이 예배가 되는 찬양 (CCM/가사)",
      "channel": "신대건 Worship",
      "duration": "4:44",
      "tag": "워십·라이브"
    },
    {
      "videoId": "vZyzGSP37XE",
      "title": "예배자 (가사) | CCM 찬양 워십 - 김하은",
      "channel": "[김하은]  CCM 힐링 교회음악,찬송가",
      "duration": "3:19",
      "tag": "워십·라이브"
    },
    {
      "videoId": "4MEb53NiqfY",
      "title": "🚙예배자/복음성가*찬송가 ✨ MR* 노래방, 악보.가사 👍Karaoke songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "4:12",
      "tag": "반주·MR"
    }
  ],
  "60-1": [
    {
      "videoId": "0mYPHCq0tSI",
      "title": "\"예배합니다\" (복음성가)  -  D코드, 가사, 악보, 엘프 영상",
      "channel": "마랑가뚜TV(marangatu TV)",
      "duration": "3:08",
      "tag": "대표 찬양"
    },
    {
      "videoId": "68jrawxDZvE",
      "title": "[악보&찬양]  '예배합니다'   (by _ 조수아)",
      "channel": "흰구름머무는곳",
      "duration": "3:12",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "jigHfTU1MAM",
      "title": "예배합니다 (완전하신 나의 주, I will worship you) -  CCM 피아노 반주는 헤븐피아노 (www.heavenpiano.com)",
      "channel": "헤븐피아노_HeavenPiano",
      "duration": "2:31",
      "tag": "반주·MR"
    }
  ],
  "60-2": [
    {
      "videoId": "P046OQPt2b0",
      "title": "예수 가장 귀한 그 이름 / The Sweetest Name of All (Tommy Coomes) / 피아노 찬양 / 가사",
      "channel": "Hymntasia",
      "duration": "2:20",
      "tag": "대표 찬양"
    },
    {
      "videoId": "FZI9ON_K-EE",
      "title": "예수 가장 귀한 그 이름 ㅣ 한 여름밤의 찬미예수",
      "channel": "NaviWorship 나비워십",
      "duration": "5:45",
      "tag": "워십·라이브"
    },
    {
      "videoId": "gy5SBzfOKPg",
      "title": "예수 가장귀한 그이름(Jesus, you’re the sweetest name of all), piano mr - 에피러브 찬양 / piano cover",
      "channel": "에피러브의 피아노 찬양",
      "duration": "5:18",
      "tag": "반주·MR"
    }
  ],
  "60-3": [
    {
      "videoId": "wCZrhoTPUDU",
      "title": "[찬양] 박혜선 - 예배하는 이에게 (원곡 : 김윤진)｜#갓쏭 #hymn #CCM #찬양 #더가스펠 #김윤진 #예배하는이에게 #박혜선",
      "channel": "갓쏭 God's Song",
      "duration": "3:55",
      "tag": "대표 찬양"
    },
    {
      "videoId": "fx_Fa3OQ4ic",
      "title": "[악보 찬양] 예배하는 이에게(주님만이 나를 아시네)",
      "channel": "남교회 MasanNamChurch",
      "duration": "5:09",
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
      "videoId": "msnq4sL0Suw",
      "title": "[찬양가사] 제이어스 (J-Us) - 예수 구원자",
      "channel": "CksDid 찬양 플레이리스트",
      "duration": "5:21",
      "tag": "워십·라이브"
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
      "videoId": "7cPy8uXj3-I",
      "title": "[악보 찬양] 예수 늘 함께 계시네 (고단한 인생길 힘겨운 오늘도)",
      "channel": "남교회 MasanNamChurch",
      "duration": "4:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "iEOjA540a90",
      "title": "[PPT 악보 & CCM] 예수, 늘 함께 하시네(Jesus, Always With Me)- 마커스워십 MARKERS WORSHIP(인도  소진영)",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:47",
      "tag": "워십·라이브"
    },
    {
      "videoId": "h9aKFol7s0c",
      "title": "예수 늘 함께하시네 MR(고단한 인생 길)(C키-D키) - CCM 찬송 피아노 연주곡",
      "channel": "지니워십 JINI WORSHIP",
      "duration": "4:08",
      "tag": "반주·MR"
    }
  ],
  "61-2": [
    {
      "videoId": "z35I454KyTs",
      "title": "\"예수 사랑해요\" (복음성가)  -  A코드, 가사, 악보, 엘프 영상",
      "channel": "마랑가뚜TV(marangatu TV)",
      "duration": "2:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "x_BVWM_9vxc",
      "title": "예수 사랑해요 PPT 찬양동영상(전하세 예수 12집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "3:45",
      "tag": "워십·라이브"
    },
    {
      "videoId": "sE0HgSN3tXM",
      "title": "[비디오악보] 예수사랑해요 - 복음성가, C키용 반주",
      "channel": "악보, 반주는 오카리나마을",
      "duration": "2:40",
      "tag": "반주·MR"
    }
  ],
  "61-3": [
    {
      "videoId": "FMq079iebKc",
      "title": "예수 믿으세요 (당신은 지금 어디로 가나요/CCM/찬양듣기/가사포함)",
      "channel": "찬양의불꽃",
      "duration": "4:51",
      "tag": "대표 찬양"
    },
    {
      "videoId": "W-Tn-VqbB7I",
      "title": "[PPT 악보 & CCM] 예수 믿으세요 -호산나싱어즈",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:31",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "qY65ble8AJs",
      "title": "[CCM 앰알/복음성가 반주] 예수 믿으세요",
      "channel": "마랑가뚜TV(marangatu TV)",
      "duration": "3:51",
      "tag": "반주·MR"
    }
  ],
  "61-4": [
    {
      "videoId": "lpxZei3Kv6U",
      "title": "\"예수 열방의 소망\" (복음성가)  -  G코드, 가사, 악보, 엘프 영상",
      "channel": "마랑가뚜TV(marangatu TV)",
      "duration": "5:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "XjlYB_hiuIs",
      "title": "[Lyrics/찬양가사] 할렐루야워십 - 예수 열방의 소망",
      "channel": "할렐루야 프레이즈Hallelujah Praise",
      "duration": "3:07",
      "tag": "워십·라이브"
    },
    {
      "videoId": "SYih9IRfGDA",
      "title": "🚙 예수 열방의 소망/ 복음 성가 .찬송가  ✨ MR* 노래방, 악보.가사 👍Karaoke songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "5:30",
      "tag": "반주·MR"
    }
  ],
  "62-1": [
    {
      "videoId": "R8G3wBJC3Y8",
      "title": "[예수 우리 왕이여 (Jesus, We enthrone You)] CCM 피아노 편곡 악보",
      "channel": "생명의건반 life_piano",
      "duration": "2:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "UGaj2ryzyL0",
      "title": "[PPT 악보 & 새찬송가] 38장 예수 우리 왕이여  Lord, Jesus We Enthrone You",
      "channel": "찬양하라 내 영혼아",
      "duration": "2:09",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "1zgUY_U3-8s",
      "title": "예수 우리 왕이여 피아노 반주 (MR) ccm mr",
      "channel": "Trombonist Hojun Kim",
      "duration": "4:03",
      "tag": "반주·MR"
    }
  ],
  "62-2": [
    {
      "videoId": "oL4d55T7RqE",
      "title": "어노인팅 - 예수 우리들의 밝은 빛 (MR, 가사영상)",
      "channel": "목동인지교회",
      "duration": "5:41",
      "tag": "워십·라이브"
    },
    {
      "videoId": "mPTHe0nk2WE",
      "title": "[악보&찬양]  '예수 우리들의 밝은 빛'   (by-어노인팅)",
      "channel": "흰구름머무는곳",
      "duration": "5:47",
      "tag": "워십·라이브"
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
      "videoId": "H8WzDa_tWbs",
      "title": "[어린이 CCM 찬양] 예수 이름이 온 땅에 (악보) - 열두광주리",
      "channel": "Grace Moon Gospel",
      "duration": "2:40",
      "tag": "대표 찬양"
    },
    {
      "videoId": "b4-xjavHGoI",
      "title": "[PPT 악보 & CCM] 예수 이름이 온 땅에  -어노인팅예배캠프2014",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:24",
      "tag": "워십·라이브"
    },
    {
      "videoId": "zB3Wcp6afHQ",
      "title": "예수 이름이 온땅에 악보 MR _ 어노인팅 2014캠프 버젼",
      "channel": "Flora's Praise",
      "duration": "4:04",
      "tag": "반주·MR"
    }
  ],
  "62-4": [
    {
      "videoId": "hjiH47V58lo",
      "title": "[악보&찬양] '예수 주 승리하심 찬양해'   어노인팅 찬양",
      "channel": "흰구름머무는곳",
      "duration": "4:28",
      "tag": "워십·라이브"
    },
    {
      "videoId": "u1b-EArHnI0",
      "title": "예수 주 승리하심 찬양해 Jesus, We Celebrate Your Victory (TLMW 04 2024) (ENG SUB)",
      "channel": "Team Luke Worship [팀룩워십]",
      "duration": "4:36",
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
      "videoId": "R0HOz_L2glA",
      "title": "[찬양 커버] 예수 피 밖에 Matt Redman #58 (PW - Daily Worship) feat. 다미",
      "channel": "Worship Room",
      "duration": "5:35",
      "tag": "워십·라이브"
    },
    {
      "videoId": "nNMmAam-SGw",
      "title": "[예배곡 Classics] 예수 피밖에, 주의 보혈 능력있도다(어노인팅 7집) 피아노 cover",
      "channel": "제이피아노 jPiano",
      "duration": "7:43",
      "tag": "워십·라이브"
    },
    {
      "videoId": "0U7tbGt6ZjA",
      "title": "예수 피 밖에 │ 보혈 세상의 모든 │ 피아노 │ 보혈 찬양 │ ccm 피아노 연주",
      "channel": "나비Nahbi",
      "duration": "6:49",
      "tag": "반주·MR"
    }
  ],
  "63-2": [
    {
      "videoId": "UA_XWVWgBeI",
      "title": "예수 하나님의 공의 PPT 찬양동영상(전하세 예수 12집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "4:58",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ZOEJdgg_mMM",
      "title": "예수 하나님의 공의 - 마커스워십 | 곽현승 인도 | This kingdom | D Key",
      "channel": "MARKERS WORSHIP",
      "duration": "6:31",
      "tag": "워십·라이브"
    },
    {
      "videoId": "8kpkx5mEPFI",
      "title": "[빛가운데 복음성가반주]예수 하나님의 공의(Geoff Bullock 곡), MR",
      "channel": "빛가운데 인바이블",
      "duration": "4:40",
      "tag": "반주·MR"
    }
  ],
  "63-3": [
    {
      "videoId": "zMUF0tneEAc",
      "title": "[찬양가사] 제이어스 (J-Us) - 예수님 그의 희생 기억할 때",
      "channel": "CksDid 찬양 플레이리스트",
      "duration": "5:09",
      "tag": "워십·라이브"
    },
    {
      "videoId": "_CBzZzqhpi4",
      "title": "[악보&찬양] '제이어스 예수님 그의 희생 기억 할 때'",
      "channel": "흰구름머무는곳",
      "duration": "5:11",
      "tag": "워십·라이브"
    },
    {
      "videoId": "K3eXMZNe56w",
      "title": "예수님 그의 희생 기억할 때 (Once Again) | CCM Piano Cover (악보) | 제이어스",
      "channel": "Jedidiah여디디야 피아노",
      "duration": "5:12",
      "tag": "반주·MR"
    }
  ],
  "63-4": [
    {
      "videoId": "6tiQs5vPDEI",
      "title": "[악보&찬양]  '예수님 처럼'  (유은성 曲, 찬양)",
      "channel": "흰구름머무는곳",
      "duration": "5:08",
      "tag": "대표 찬양"
    },
    {
      "videoId": "eMaNlpqNHKo",
      "title": "예수님처럼MR",
      "channel": "주님과 로맨스(Romans)",
      "duration": "5:11",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "V5gY2Dhk3Ec",
      "title": "[CCM 반주] 예수님처럼(inst)  - Sound of PRAISE",
      "channel": "사오프 Sound of PRAISE",
      "duration": "5:13",
      "tag": "반주·MR"
    }
  ],
  "64-1": [
    {
      "videoId": "0WY3-pnWbbo",
      "title": "[악보&찬양]  '예수보다 더 큰 사랑'   (by - 마커스워십)",
      "channel": "흰구름머무는곳",
      "duration": "4:26",
      "tag": "워십·라이브"
    },
    {
      "videoId": "yFAw2X01rR4",
      "title": "예수보다 더 큰 사랑 - 마커스워십 | 소진영 인도 | No greater love",
      "channel": "MARKERS WORSHIP",
      "duration": "4:48",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Y7eN_kGtRz0",
      "title": "예수보다 더 큰 사랑 l 피아노 반주- GIFTED, 한밤의 프레이즈  l CCM 연주+악보",
      "channel": "혜피반주",
      "duration": "4:37",
      "tag": "반주·MR"
    }
  ],
  "64-2": [
    {
      "videoId": "fGwM69r9BEA",
      "title": "예수 안에 소망 있네 / In Christ Alone / 피아노 찬양 / 가사",
      "channel": "Hymntasia",
      "duration": "4:12",
      "tag": "대표 찬양"
    },
    {
      "videoId": "SzeVZ5D-XHY",
      "title": "[ 예수 안에 소망 있네 (In Christ Alone)] CCM 피아노 악보 편곡",
      "channel": "생명의건반 life_piano",
      "duration": "2:04",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "8jXmLumlb90",
      "title": "[MR] 예수 안에 소망 있네 In Christ Alone piano 피아노 by Chanyang-i 차냥이워십",
      "channel": "차냥이워십 Chanyang-i Worship",
      "duration": "4:03",
      "tag": "반주·MR"
    }
  ],
  "64-3": [
    {
      "videoId": "YiV_nAUdrjU",
      "title": "[PPT 악보 & CCM] 예수 예수 +  슬픈 마음 있는 사람  -예람워십",
      "channel": "찬양하라 내 영혼아",
      "duration": "6:33",
      "tag": "워십·라이브"
    },
    {
      "videoId": "2cWK7Wcv2Jc",
      "title": "마커스워십 - 예수, 예수 (소진영 인도) Jesus, Jesus",
      "channel": "MARKERS WORSHIP",
      "duration": "5:14",
      "tag": "워십·라이브"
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
      "videoId": "FQWyfi62f4Q",
      "title": "2021년 첫 찬양 예수의 이름으로 by 정아, 상연 :: CCM 찬양 연주",
      "channel": "언덕위에 피아노",
      "duration": "2:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Y-n886EhOqk",
      "title": "[악보&찬양] '예수의 이름으로'   Maori drigin 曲, 트리티니워십 코러스",
      "channel": "흰구름머무는곳",
      "duration": "2:49",
      "tag": "워십·라이브"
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
      "videoId": "5_D5iM8zp9Y",
      "title": "복음성가 - 예수 피를 힘입어(주의 보좌로 나아갈 때에)",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "4:00",
      "tag": "대표 찬양"
    },
    {
      "videoId": "dOYB6nmIxp4",
      "title": "[악보&찬양] '제이어스 예수 피를 힘입어'",
      "channel": "흰구름머무는곳",
      "duration": "4:42",
      "tag": "워십·라이브"
    },
    {
      "videoId": "QHqhOjSvnwk",
      "title": "[예배피아노반주MR] 예수 피를 힘입어 CCM Piano / Worship / Pray / Healing /",
      "channel": "방구석도레미",
      "duration": "4:18",
      "tag": "반주·MR"
    }
  ],
  "65-3": [
    {
      "videoId": "siLFG-Z64N4",
      "title": "오 신실하신 주 (하나님 한 번도 나를)",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "3:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "9CLiEAZxndc",
      "title": "오 신실하신 주 (하나님 한 번도 나를) - 마커스워십 | 소진영 인도 | Oh faithful Lord",
      "channel": "MARKERS WORSHIP",
      "duration": "8:50",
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
      "videoId": "Z3UgsbarIXE",
      "title": "[PPT 악보 & CCM] 오늘 이 곳에 계신 성령님  Oh, Holy Spirit teach us - 예람워십",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:28",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Gner4s2vwn8",
      "title": "[PPT 악보 & CCM] 오늘 이 곳에 계신 성령님 -어노인팅  Anointing",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:26",
      "tag": "워십·라이브"
    },
    {
      "videoId": "yd6A4ryiI1M",
      "title": "[CCM반주] 오늘 이 곳에 계신 성령님 MR | Lyric Video | 패이스워십 | FAITH WORSHIP",
      "channel": "FAITH WORSHIP",
      "duration": "4:09",
      "tag": "반주·MR"
    }
  ],
  "66-1": [
    {
      "videoId": "cTh6djP-n_k",
      "title": "(복음성가) 오 주여 나의 마음이",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "3:20",
      "tag": "대표 찬양"
    },
    {
      "videoId": "gkpMNbF9j2U",
      "title": "[예배실황] 오 주여 나의 마음이 분당우리교회 Ver. l 드러머 이충현 l 드럼악보 l CCM Drum Cover",
      "channel": "두둥탁",
      "duration": "3:09",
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
      "videoId": "9TM6Xqd3Iw4",
      "title": "[PPT 악보 & CCM] 오직 예수 뿐이네(Only Jesus)- 마커스워십 MARKERS WORSHIP",
      "channel": "찬양하라 내 영혼아",
      "duration": "6:14",
      "tag": "워십·라이브"
    },
    {
      "videoId": "wzabzdOyQpE",
      "title": "[샬롬 My Dear] 오직 예수 뿐이네_마커스 Ver.AR (가사포함) #마커스워십",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:23",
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
      "videoId": "-hN9rBJzEdE",
      "title": "[PPT 악보 & CCM] 오직 예수(주 발 앞에 나 엎드려) ONE WAY - 어노인팅 ANOINTING",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:02",
      "tag": "워십·라이브"
    },
    {
      "videoId": "9TM6Xqd3Iw4",
      "title": "[PPT 악보 & CCM] 오직 예수 뿐이네(Only Jesus)- 마커스워십 MARKERS WORSHIP",
      "channel": "찬양하라 내 영혼아",
      "duration": "6:14",
      "tag": "워십·라이브"
    },
    {
      "videoId": "0Sprb2NfmFc",
      "title": "[MR] 박세욱 - 오직 예수 (In Christ Alone)｜원곡 : 김명식｜갓쏭｜쏭스튜디오｜ccm｜instrumental｜반주",
      "channel": "갓쏭 God's Song",
      "duration": "4:21",
      "tag": "반주·MR"
    }
  ],
  "66-4": [
    {
      "videoId": "X5AFlyoIows",
      "title": "[예수드림] 복음성가 - 온 땅과 만민들아(AR)",
      "channel": "YesuDream CCMON",
      "duration": "2:20",
      "tag": "대표 찬양"
    },
    {
      "videoId": "BMkqXS4J-HI",
      "title": "온 땅과 만민들아 / Let All The Earth (Graham Kendrick) / 피아노 찬양 / 가사",
      "channel": "Hymntasia",
      "duration": "3:29",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "mdPGLoqQ8p4",
      "title": "[예수드림] 복음성가 - 온 땅과 만민들아(MR)",
      "channel": "YesuDream CCMON",
      "duration": "2:19",
      "tag": "반주·MR"
    }
  ],
  "67-1": [
    {
      "videoId": "hRslNxfC7gc",
      "title": "[찬양MR] 오늘을 살게 하는 A코드",
      "channel": "럽럽JE",
      "duration": "2:27",
      "tag": "대표 찬양"
    },
    {
      "videoId": "hk3IhvCx1lQ",
      "title": "[CCM] 오늘을 살아갑니다 | 평범한 하루를 주님과 함께 걷는 찬양🎶 | ABRAHAMS 아브라함스",
      "channel": "아브라함스(ABRAHAMS)",
      "duration": "4:25",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "pIz-vqPYeMI",
      "title": "[반주/가사] 나는 오늘을 살리 (I Will Live Today) -WELOVE 🎤 | MR | Instrumental",
      "channel": "GALPY MUSIC - 갈피 뮤직",
      "duration": "4:40",
      "tag": "반주·MR"
    }
  ],
  "67-2": [
    {
      "videoId": "XTfHfqGGh1U",
      "title": "온 땅의 주인 / 피아노찬양 / Piano CCM / Piano Worship / Prayer",
      "channel": "Glory by Piano 손끝으로 주를찬양",
      "duration": "4:01",
      "tag": "워십·라이브"
    },
    {
      "videoId": "iGP3xnA764E",
      "title": "[PPT 악보 & CCM] 온 땅의 주인 (Who Am I) -어노인팅(Anointing)",
      "channel": "찬양하라 내 영혼아",
      "duration": "7:01",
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
      "videoId": "yF1sOqfNG3g",
      "title": "[PPT 악보 & CCM] 온전케 되리 -어노인팅 ANOINTING",
      "channel": "찬양하라 내 영혼아",
      "duration": "6:21",
      "tag": "워십·라이브"
    },
    {
      "videoId": "i1L841apW5s",
      "title": "CCM피아노묵상찬양/온전케 되리/효니건반/찬양MR",
      "channel": "효니건반",
      "duration": "4:06",
      "tag": "대표 찬양"
    },
    {
      "videoId": "N4KBqDKLhqU",
      "title": "[예배피아노반주MR] 온전케 되리 /Complete /  CCM Piano / Worship / Pray / Healing /",
      "channel": "방구석도레미",
      "duration": "4:23",
      "tag": "반주·MR"
    }
  ],
  "68-1": [
    {
      "videoId": "DQbvVcdfbeU",
      "title": "왕의 왕 주의 주 PPT 찬양동영상(전하세 예수 9집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "2:52",
      "tag": "워십·라이브"
    },
    {
      "videoId": "TQZd9LexkNk",
      "title": "[찬양 연습]다니엘기도회 · 2026 · 5일차 | 왕의 왕 주의 주 - G Key | 원곡 싱크 악보",
      "channel": "자몽워십 Xamong Worship",
      "duration": "3:57",
      "tag": "워십·라이브"
    },
    {
      "videoId": "5XpwnNAejBY",
      "title": "[빛가운데 복음성가반주]왕의 왕, 주의 주(원제 : King of Kings, Lord of Lords), Bill Gaither곡, 크리스마스 캐롤, 성찬절 MR",
      "channel": "빛가운데 인바이블",
      "duration": "3:19",
      "tag": "반주·MR"
    }
  ],
  "68-2": [
    {
      "videoId": "QhzJS484xvY",
      "title": "마커스워십 - 왕 되신 주께 감사하세 (심종호 인도) Forever",
      "channel": "MARKERS WORSHIP",
      "duration": "4:52",
      "tag": "워십·라이브"
    },
    {
      "videoId": "iNb7D5W4gyA",
      "title": "왕 되신 주께 감사하세 (송은정) | 사랑의교회 할렐루야찬양대 | 하나님의 시선 7집",
      "channel": "교회합창의 모든 것 AABSCH",
      "duration": "2:33",
      "tag": "대표 찬양"
    },
    {
      "videoId": "8gFm7wpa4ds",
      "title": "[피아노 MR] 왕 되신 주께 감사하세ㅣ피아노반주 x 예수전도단 화요모임ㅣ피아노악보ㅣ건반악보ㅣccm피아노",
      "channel": "올피 CCM",
      "duration": "5:13",
      "tag": "반주·MR"
    }
  ],
  "68-3": [
    {
      "videoId": "CvG-JoXrcx8",
      "title": "영광의 왕이 오신다 | 재림을 기다리는 신부의 노래 #영광의왕이오신다 #재림 #주오시네 #신부의노래 #예배찬양 #KCCM #한국찬양 #예수님 #거룩한행실 #경건함 #성령충만 #찬양",
      "channel": "주찬양",
      "duration": "5:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "w7rnYpuP79g",
      "title": "왕이 오신다 (마라나타) | 다시 오실 주님을 기다리는 찬양 (가사)",
      "channel": "Grace Haven Music",
      "duration": "4:12",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "6UrkFFfdnLI",
      "title": "시온의 왕이 오신다(CCM/복음성가)자작곡 국혁제",
      "channel": "음악의땅",
      "duration": "5:47",
      "tag": "은혜 찬양"
    }
  ],
  "68-4": [
    {
      "videoId": "1w8vzp4AbBI",
      "title": "피아노MR /요게벳의 노래(염평안) G Key - 여자 보컬 솔로를 위한 피아노 찬양 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "6:14",
      "tag": "워십·라이브"
    },
    {
      "videoId": "8Gn4zbYxIx0",
      "title": "[샬롬 My dear] 요게벳의 노래_조찬미 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "6:03",
      "tag": "대표 찬양"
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
      "videoId": "JXy2v_BJkQY",
      "title": "욥의 기도(JOB'S PRAYER)–류시아 RYU SIA #욥기 #CCM #복음성가 #은혜찬양 #기도찬양 #고난과믿음 #순금같이 #CCM록발라드 #Christian Worship",
      "channel": "LOGOS MUSIC 류시아 · RYU SIA",
      "duration": "3:54",
      "tag": "워십·라이브"
    },
    {
      "videoId": "SEmbbxmJi8U",
      "title": "[악보영상] \"욥의 기도\" 조수정 작사 작곡, 김희영찬양 CCM 복을짓는사람들찬양",
      "channel": "복을 짓는 사람들 (찬양)",
      "duration": "4:40",
      "tag": "대표 찬양"
    },
    {
      "videoId": "1gasdYJ0TXk",
      "title": "피아노MR/ 욥의 고백 G Key MR/ Job's Confession MR ㅡ 보컬 솔로를 위한 찬양 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:38",
      "tag": "반주·MR"
    }
  ],
  "69-2": [
    {
      "videoId": "-ljvKNSgGRk",
      "title": "우리 모두 함께 가자 (by 김주은)피아노:Ann piano",
      "channel": "김주은(주님의 은혜)",
      "duration": "4:10",
      "tag": "대표 찬양"
    },
    {
      "videoId": "aFvi6TH6VPE",
      "title": "우리모두 함께가자 Dkey/주리/CCM PIANO COVER MR",
      "channel": "Ann piano 앤 피아노",
      "duration": "4:08",
      "tag": "반주·MR"
    },
    {
      "videoId": "23ZJu_XM8Po",
      "title": "우리 모두 함께 가자_대구교회 주일찬양 240317",
      "channel": "Praise the LORD",
      "duration": "3:59",
      "tag": "은혜 찬양"
    }
  ],
  "69-3": [
    {
      "videoId": "06vgVlnyado",
      "title": "[PPT 악보 & CCM] 비전 Vision(우리 보좌 앞에 모였네) - 지나 Gina",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:52",
      "tag": "대표 찬양"
    },
    {
      "videoId": "83miKnYs_lM",
      "title": "[악보&찬양] '비전 (우리 보좌 앞에 모였네)'   고형원 曲, 예수전도단 찬양",
      "channel": "흰구름머무는곳",
      "duration": "4:45",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "BU2O-K5m3pg",
      "title": "[빛가운데 복음성가반주]비젼(우리 보좌 앞에 모였네), MR",
      "channel": "빛가운데 인바이블",
      "duration": "4:15",
      "tag": "반주·MR"
    }
  ],
  "69-4": [
    {
      "videoId": "EpCIXuZzsXo",
      "title": "우리 죄 위해 죽으신 주_ccm 피아노워십_Rodempianoworship",
      "channel": "Rodem pianoworship",
      "duration": "3:50",
      "tag": "워십·라이브"
    },
    {
      "videoId": "tiHrcv2GMog",
      "title": "[Lyrics/찬양가사] 할렐루야워십 - 우리 죄 위해 죽으신 주 | 낮아지신 예수 | 여호와 이스라엘",
      "channel": "할렐루야 프레이즈Hallelujah Praise",
      "duration": "9:51",
      "tag": "워십·라이브"
    },
    {
      "videoId": "15RxLAKYqCw",
      "title": "[🎹찬양반주MR] 마커스-우리 죄 위해 죽으신 주 #효니건반 #ccm반주 #마커스워십 #우리죄위해죽으신주 #찬양mr #피아노반주 #사순절찬양 #markersworship",
      "channel": "효니건반",
      "duration": "5:22",
      "tag": "반주·MR"
    }
  ],
  "70-1": [
    {
      "videoId": "fwqHVtTYee4",
      "title": "[PPT 악보 & CCM] 우리가 교회입니다-손경민",
      "channel": "찬양하라 내 영혼아",
      "duration": "3:47",
      "tag": "대표 찬양"
    },
    {
      "videoId": "7H_59DF58BI",
      "title": "CCM) 우리가 교회입니다-손경민/피아노 악보",
      "channel": "JINPIANO",
      "duration": "3:45",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "S0VIWAdFwOQ",
      "title": "[🎹반주MR]우리가 교회입니다 #손경민 #우리가교회입니다 #효니건반 #ccm반주 #피아노반주 #반주MR",
      "channel": "효니건반",
      "duration": "3:42",
      "tag": "반주·MR"
    }
  ],
  "70-2": [
    {
      "videoId": "Db8eFJ5-nRk",
      "title": "WOOLLIM WORSHIP | 우리가 의지하는 주의 사랑(어노인팅) | 울림워십",
      "channel": "WOOLLIM",
      "duration": "5:59",
      "tag": "워십·라이브"
    },
    {
      "videoId": "-0oJIilMRN8",
      "title": "우리가 의지하는 주의 사랑 - 갈보리교회 3부 찬양 | 최민우 목사 인도 | We Depend on Your Love",
      "channel": "순전한워십",
      "duration": "6:45",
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
      "videoId": "A3UthgdpQ4Y",
      "title": "우리는 주의 움직이는 교회 ᴡᴇ ᴀʀᴇ ᴛʜᴇ ᴍᴏᴠɪɴɢ ᴄʜᴜʀᴄʜᴇs - 예수전도단 (가사,자막)",
      "channel": "안나워십365",
      "duration": "4:58",
      "tag": "워십·라이브"
    },
    {
      "videoId": "dCl4NBpZEcs",
      "title": "우리는 주의 움직이는 교회 (We are the moving churches) / 피아노찬양 / Piano worship / Piano CCM / Prayers",
      "channel": "Glory by Piano 손끝으로 주를찬양",
      "duration": "4:10",
      "tag": "워십·라이브"
    },
    {
      "videoId": "PihmhNbkZl4",
      "title": "[CCM반주] 우리는 주의 움직이는 교회MR- 투미니스트리 버전(To.Ministry)",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "4:20",
      "tag": "반주·MR"
    }
  ],
  "70-4": [
    {
      "videoId": "Cy2BdmcuUj8",
      "title": "[3분찬양] 우릴 사용하소서(Use us, Lord) - 패이스워십 | FAITH WORSHIP | ENG SUB | Korean CCM | LIVE",
      "channel": "FAITH WORSHIP",
      "duration": "3:13",
      "tag": "워십·라이브"
    },
    {
      "videoId": "uX2MvoYbUIY",
      "title": "[악보형 찬양] 우릴 사용하소서 by 김영표 & Say",
      "channel": "새찬송가 & 찬양 악보 동영상 (PPT 예배용)",
      "duration": "5:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "MjEnDkoPOKY",
      "title": "[CCM 피아노] 우릴 사용하소서 (우리에겐 소원이 하나 있네)  피아노 악보 | CCM 반주",
      "channel": "건반자매",
      "duration": "2:49",
      "tag": "반주·MR"
    }
  ],
  "71-1": [
    {
      "videoId": "-v5Z4sXSq9w",
      "title": "우리모여노래하며(As We Gather And Sing) - Alight 찬양팀 @reversecommunity꿈의교회",
      "channel": "My Worship",
      "duration": "6:14",
      "tag": "워십·라이브"
    },
    {
      "videoId": "UlFrl8oMsL4",
      "title": "[예배와 찬양] 우리 모여 노래하며 2026.05.13. 동안교회 수요영성집회",
      "channel": "dreaming _spiral",
      "duration": "5:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "OicXYAld2b4",
      "title": "우리 모여 노래하며 어노인팅  Drumless l 드럼 빠진 MR ㅣBPM 106 l F key   HD 1080p",
      "channel": "찬양을 부탁해",
      "duration": "7:18",
      "tag": "반주·MR"
    }
  ],
  "71-2": [
    {
      "videoId": "fYYiLp70gLY",
      "title": "[가사첨부] 우리 함께 기도해 - 예수전도단 (찬양, KOREAN GOSPEL, CCM)",
      "channel": "ONLY BY GRACE",
      "duration": "3:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "yXRCYF5mrNc",
      "title": "[악보&찬양] '우리 함께 기도해'   고형원 曲, 예수 전도단",
      "channel": "흰구름머무는곳",
      "duration": "3:24",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "L0we53FNYsA",
      "title": "ccm 우리 함께 기도해 _ 피아노 반주 mr",
      "channel": "worship song (ccm) _ white piano",
      "duration": "3:04",
      "tag": "반주·MR"
    }
  ],
  "71-3": [
    {
      "videoId": "wNWZBrVZogM",
      "title": "[악보&찬양]  '우리의 기도'   (이길승 曲, 어노인팅)",
      "channel": "흰구름머무는곳",
      "duration": "6:07",
      "tag": "워십·라이브"
    },
    {
      "videoId": "kJ2bvVACo4s",
      "title": "[어노인팅 예배캠프 2016★MR] 10 우리의 기도",
      "channel": "ANOINTING",
      "duration": "6:32",
      "tag": "워십·라이브"
    },
    {
      "videoId": "8YfbvXC-GSs",
      "title": "[🎹반주MR] 마커스워십-우리의 기도 #마커스 #마커스워십 #어노인팅 #효니건반 #우리의기도 #찬양mr #찬양커버 #피아노반주 #markersworship #ccm반주",
      "channel": "효니건반",
      "duration": "7:11",
      "tag": "반주·MR"
    }
  ],
  "71-4": [
    {
      "videoId": "SIB8CBwbcOw",
      "title": "[PPT 악보 & CCM] 원하고 바라고 기도합니다 -찬미워십",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:06",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ENeHSxLTA8Y",
      "title": "원하고 바라고 기도합니다 MR/INST ㅣ기도음악ㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "4:51",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ZEhKZBWtxkY",
      "title": "원하고 바라고 기도합니다 | 멜로디 포함 피아노 반주 MR | CCM 특송 찬양 반주",
      "channel": "바이블리피아노 Biblee Piano",
      "duration": "3:56",
      "tag": "반주·MR"
    }
  ],
  "72-1": [
    {
      "videoId": "ytMBKO1es3k",
      "title": "[가사비디오] 은밀한 곳 조용한 곳에 by 조수아",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:25",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ZyEpr3KSQNk",
      "title": "[ALL DAY CCM] 은밀한 곳 조용한 곳에 - 조수아",
      "channel": "BEE on the CCM 비온더씨씨엠",
      "duration": "4:25",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "pAVGa2lyezE",
      "title": "은밀한 곳 조용한 곳에/CCM 피아노 연주",
      "channel": "쉬르",
      "duration": "4:40",
      "tag": "반주·MR"
    }
  ],
  "72-2": [
    {
      "videoId": "JPMiCRk46K0",
      "title": "은혜 (내가 누려왔던 모든 것들이)",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "4:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "AXCuHNnHRRM",
      "title": "은혜 - 마커스워십 | Grace | 소진영 인도",
      "channel": "MARKERS WORSHIP",
      "duration": "5:12",
      "tag": "워십·라이브"
    },
    {
      "videoId": "fN-9fqKbU0U",
      "title": "은혜 (손경민) CCM  복음성가 - 악보 .엘프MR. 반주. 노래연습💙오카리나 Ocarina .휘슬 Whistle .리코더 Recorder. 바이올린 violin.텅드럼연습💙",
      "channel": "백현미 meeTV",
      "duration": "4:53",
      "tag": "반주·MR"
    }
  ],
  "72-3": [
    {
      "videoId": "C2_lANEeSjk",
      "title": "[Lyrics/찬양가사] 할렐루야워십 - 은혜로다",
      "channel": "할렐루야 프레이즈Hallelujah Praise",
      "duration": "3:59",
      "tag": "워십·라이브"
    },
    {
      "videoId": "q3ANlj3eCwk",
      "title": "[PPT 악보 & CCM] 은혜로다-  예수전도단 캠퍼스워십",
      "channel": "찬양하라 내 영혼아",
      "duration": "6:18",
      "tag": "워십·라이브"
    },
    {
      "videoId": "J3sweX49fqw",
      "title": "[CCM MR] 은혜로다 피아노 반주",
      "channel": "Grace Fingers_은혜가락",
      "duration": "3:07",
      "tag": "반주·MR"
    }
  ],
  "72-4": [
    {
      "videoId": "_j818cEwPnc",
      "title": "마커스워십 - 이곳에서 (Piano / 권미성 연주)",
      "channel": "MARKERS WORSHIP",
      "duration": "5:02",
      "tag": "워십·라이브"
    },
    {
      "videoId": "mIeCVe7ZOZM",
      "title": "마커스워십 - 이곳에서 (Piano / 정지영 연주) Here, now",
      "channel": "MARKERS WORSHIP",
      "duration": "4:36",
      "tag": "워십·라이브"
    },
    {
      "videoId": "DbRqNXUpy-Q",
      "title": "[이곳에서(Here, now) - 연주 by 정지영 피아노] ccm piano | 피아노 찬양 반주 | 마커스워십 정지영",
      "channel": "정지영 피아노 JungJiyoung Piano",
      "duration": "4:50",
      "tag": "반주·MR"
    }
  ],
  "74-1": [
    {
      "videoId": "8Syr_hkt9FQ",
      "title": "[악보 찬양] 이렇게 좋은 날",
      "channel": "남교회 MasanNamChurch",
      "duration": "3:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "vCry4SJjMJ4",
      "title": "이렇게좋은날 (Such a Good Day) | ccm-YBM기획 Grace(은혜) | 창문 (Changmun) | with. lyrics",
      "channel": "revival of rotem",
      "duration": "5:17",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "jKi8dICpTtk",
      "title": "[예수드림] 복음성가 - 이렇게 좋은 날(MR)",
      "channel": "YesuDream CCMON",
      "duration": "2:46",
      "tag": "반주·MR"
    }
  ],
  "74-2": [
    {
      "videoId": "LCUJgOWAgSg",
      "title": "[예수드림] 복음성가 - 이삭의 축복",
      "channel": "YesuDream CCMON",
      "duration": "4:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "qxF090tYbnU",
      "title": "[악보 찬양] 이삭의 축복(나의 사랑하는 자여)",
      "channel": "남교회 MasanNamChurch",
      "duration": "3:54",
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
      "videoId": "2Xgf-j4LjRI",
      "title": "[PPT 악보 & CCM] 이 시간 너의 맘속에 - 원웨이싱어즈(Oneway)",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:22",
      "tag": "대표 찬양"
    },
    {
      "videoId": "pzP9r8uZmS0",
      "title": "[가사첨부] 이시간 너의 맘속에 - 김수지 (가사 첨부, 한국찬양)",
      "channel": "ONLY BY GRACE",
      "duration": "4:40",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "BxDa2KHqnAo",
      "title": "이 시간 너의 맘속에 피아노 MR | CCM 반주 | 작은등불",
      "channel": "작은등불",
      "duration": "4:24",
      "tag": "반주·MR"
    }
  ],
  "74-4": [
    {
      "videoId": "UW8r6DhRxc0",
      "title": "[PPT 악보 & CCM] 이제 역전되리라- 시와그림",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "EnWt_g4ysxE",
      "title": "[악보형 찬양] 이제 역전되리라 by 시와그림",
      "channel": "새찬송가 & 찬양 악보 동영상 (PPT 예배용)",
      "duration": "4:38",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "toF3PL5URJY",
      "title": "[쉬운 피아노] 이제 역전되리라 - 시와 그림(C Key) ㅣ 초보 반주자를 위한 CCM 편곡",
      "channel": "지니워십 JINI WORSHIP",
      "duration": "5:35",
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
      "videoId": "qdBNXG6hs7o",
      "title": "[MR] 일상 - 손경민 (with.아이빅밴드, 하니), (햇살콩 일러스트 &캘리) - Thường nhật - beat",
      "channel": "Bui Ngoc Anh Vu",
      "duration": "4:17",
      "tag": "반주·MR"
    }
  ],
  "75-2": [
    {
      "videoId": "428xw3tX9UE",
      "title": "인내 (손경민) / 위로의 찬양 / 소프라노 찬양/ 은혜의 찬양 / ccm",
      "channel": "그나데워쉽-Gnade worship",
      "duration": "4:27",
      "tag": "워십·라이브"
    },
    {
      "videoId": "AnAXi5mqQJE",
      "title": "인내 - The Worship Able (더 워십 에이블) (가사/Lyrics) #CCM",
      "channel": "DailyHaul",
      "duration": "4:26",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Zg48BFIhLQg",
      "title": "[PPT 악보]인내(MR ) - 작사,곡 손경민",
      "channel": "삶은 힘이다(Psalms = Hymns)",
      "duration": "4:35",
      "tag": "반주·MR"
    }
  ],
  "75-3": [
    {
      "videoId": "Qk5CwNlTQvg",
      "title": "[가사첨부] 임재 - 시와그림  (찬양, KOREAN GOSPEL, CCM)",
      "channel": "ONLY BY GRACE",
      "duration": "4:44",
      "tag": "대표 찬양"
    },
    {
      "videoId": "IGXdlr6nk7I",
      "title": "[PPT 악보 & CCM] 주님의 임재 앞에서 - 어노인팅 ANOINTING",
      "channel": "찬양하라 내 영혼아",
      "duration": "6:42",
      "tag": "워십·라이브"
    },
    {
      "videoId": "uxWbuSaHMAc",
      "title": "하늘의 문을 여소서 (임재) CCM 피아노 반주 악보 | Akey",
      "channel": "건반자매",
      "duration": "4:47",
      "tag": "반주·MR"
    }
  ],
  "76-1": [
    {
      "videoId": "p1DrcskN10I",
      "title": "피아노MR / 잊을 수 없는 은혜(Hatti Hamba) G Key - 보컬 솔로를 위한 피아노 찬양 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "5:56",
      "tag": "워십·라이브"
    },
    {
      "videoId": "tsK11EsWsMM",
      "title": "CCM리하모니/ 잊을 수 없는 은혜 어노인팅 피아노 커버",
      "channel": "안젤라비_청춘건반PIANO",
      "duration": "3:18",
      "tag": "워십·라이브"
    },
    {
      "videoId": "hDXUkO7fmFk",
      "title": "잊을 수 없는 은혜 - CCM 반주(건반 반주 - 박사무엘)",
      "channel": "반주하는 Samuel Park",
      "duration": "2:22",
      "tag": "반주·MR"
    }
  ],
  "76-2": [
    {
      "videoId": "2voYzriovNs",
      "title": "피아노MR/전능하신 나의 주 하나님은 G Key MR/Deus Poderoso MR- 보컬 솔로를 위한 피아노 찬양 MR(가사자막/letra)",
      "channel": "Worship Flow 워십플로우",
      "duration": "4:44",
      "tag": "워십·라이브"
    },
    {
      "videoId": "NsAGfCJ0gAU",
      "title": "[샬롬 My Dear] 전능하신 나의 주 하나님은_워십 플로우 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:41",
      "tag": "워십·라이브"
    },
    {
      "videoId": "jQzD1PdaOT8",
      "title": "[CCM piano] 전능하신 나의 주 하나님 | A코드 | 가사포함 MR",
      "channel": "피아노 프레이즈_Piano Praise",
      "duration": "4:06",
      "tag": "반주·MR"
    }
  ],
  "76-3": [
    {
      "videoId": "cHmzH2jf7Tg",
      "title": "존귀한 어린 양 / Worthy is The Lamb (Thank you for the cross, Lord) / 피아노 찬양 / 가사",
      "channel": "Hymntasia",
      "duration": "4:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "3N4WtxpL6hA",
      "title": "존귀한 어린 양 | 이음교회 주일예배 2부 찬양대 | 2026-11-22 성가대",
      "channel": "이음교회_판교_금곡",
      "duration": "4:13",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Rf4K-GmVzYU",
      "title": "존귀한 어린양 - CCM 반주, 메인 건반",
      "channel": "반주하는 Samuel Park",
      "duration": "5:49",
      "tag": "반주·MR"
    }
  ],
  "76-4": [
    {
      "videoId": "X-b4w1eQ52c",
      "title": "주 예수, 나의 산 소망 - 피아워십 | 메인 건반 커버 | 피아노/리드시트 악보 | 주 예수 내 산 소망 | Living Hope",
      "channel": "담담피아노",
      "duration": "6:17",
      "tag": "워십·라이브"
    },
    {
      "videoId": "42IvBOdpJfk",
      "title": "[악보&찬양]  '주 예수 나의 산 소망'   (by _ 레위지파",
      "channel": "흰구름머무는곳",
      "duration": "5:55",
      "tag": "대표 찬양"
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
      "videoId": "KmxV5qMu1UU",
      "title": "[악보 찬양] 주 말씀 향하여 (하늘의 나는 새도)",
      "channel": "남교회 MasanNamChurch",
      "duration": "3:04",
      "tag": "대표 찬양"
    },
    {
      "videoId": "OzNzC8Kp69Q",
      "title": "[CCM피아노] 주 말씀 향하여 피아노 커버 I Will Run To You Piano - YS MUSIC",
      "channel": "YS MUSIC",
      "duration": "3:46",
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
      "videoId": "1MUx3EST_vk",
      "title": "주님 보좌앞에 나아가 #ccm #찬양악보 #ppt 찬양",
      "channel": "양산행복한교회",
      "duration": "2:50",
      "tag": "대표 찬양"
    },
    {
      "videoId": "qDFVxlCp5Bs",
      "title": "마커스워십 - 주님 보좌 앞에 나아가 (심종호 인도) What a faithful God",
      "channel": "MARKERS WORSHIP",
      "duration": "6:14",
      "tag": "워십·라이브"
    },
    {
      "videoId": "8GXzcJnmte4",
      "title": "[교회반주 꿀팁] '주님 보좌 앞에 나아가' 반주영상 | CCM 반주법, 찬양반주",
      "channel": "재즈피아노 와이준 YJOON",
      "duration": "3:11",
      "tag": "반주·MR"
    }
  ],
  "77-3": [
    {
      "videoId": "qizdZQpyfPM",
      "title": "주 여호와는 광대하시도다 PPT 찬양동영상(전하세 예수 4집 올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "4:06",
      "tag": "워십·라이브"
    },
    {
      "videoId": "vTM-MBdiHLE",
      "title": "[PPT 악보 & CCM] 주 여호와는 광대하시도다 -호산나싱어즈",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:20",
      "tag": "대표 찬양"
    },
    {
      "videoId": "FF7cgTIz4q8",
      "title": "112장 주 여호와는 광대하시도다 피아노반주 MR [밀라노한마음교회찬양집 찬양의제사드리며] [Harpiano]",
      "channel": "Harpiano",
      "duration": "3:16",
      "tag": "반주·MR"
    }
  ],
  "77-4": [
    {
      "videoId": "HuwWlAjFYUw",
      "title": "주 사랑이 내게 들어와 (악보) 피아노 Live | 제이어스 Your Love Came Into Me | 한성교회 정승환간사 | Pianoyum 김유미",
      "channel": "Pianoyum 김유미",
      "duration": "4:18",
      "tag": "워십·라이브"
    },
    {
      "videoId": "6DQK6mraBFk",
      "title": "[샬롬 My Dear] 주 사랑이 내게 들어와_어노인팅 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "5:03",
      "tag": "워십·라이브"
    },
    {
      "videoId": "nnERfVl3RXA",
      "title": "ccm 빠른곡  반주 /제이어스 (J - US)  주사랑이  내게  들어와 /피아노  코드반주",
      "channel": "디바인  Art & Culture",
      "duration": "4:21",
      "tag": "반주·MR"
    }
  ],
  "78-1": [
    {
      "videoId": "DC2ztN1iHEc",
      "title": "[악보&찬양]  '주님이 인도하시리'   (진명환 曲, Feat  윤채영, 박병민)",
      "channel": "흰구름머무는곳",
      "duration": "3:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "rqViDwDhBbM",
      "title": "주님이 인도하시리 (Feat. 윤채영, 박병민)",
      "channel": "진명환 - Topic",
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
      "videoId": "XTKtRfJheW8",
      "title": "[찬양ccm]주가 사랑 하는 자는..",
      "channel": "Martin Ju",
      "duration": "4:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "mjPM2Tpcq-I",
      "title": "[찬양] 주가 사랑하는 자는(주께 사랑받는 자)",
      "channel": "생각많은남자",
      "duration": "3:34",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "n-cAM0rFwio",
      "title": "[CCM반주] 주가 일하시네 MR | Lyric Video | 패이스워십 | FAITH WORSHIP",
      "channel": "FAITH WORSHIP",
      "duration": "3:14",
      "tag": "반주·MR"
    }
  ],
  "78-3": [
    {
      "videoId": "F4Zj8DMTdOI",
      "title": "[PPT 악보 & CCM] 주가 일하시네 (God's at Work)- 예람워십",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:20",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ELTPUXRWpfo",
      "title": "[악보 찬양] 주가 일하시네",
      "channel": "남교회 MasanNamChurch",
      "duration": "3:21",
      "tag": "대표 찬양"
    },
    {
      "videoId": "n-cAM0rFwio",
      "title": "[CCM반주] 주가 일하시네 MR | Lyric Video | 패이스워십 | FAITH WORSHIP",
      "channel": "FAITH WORSHIP",
      "duration": "3:14",
      "tag": "반주·MR"
    }
  ],
  "78-4": [
    {
      "videoId": "XDlx1NuxoLg",
      "title": "주께 가까이 날 이끄소서 | 피아노 CCM | Draw Me Close To The Lord | Piano Worship",
      "channel": "Sunny Piano,TX",
      "duration": "4:15",
      "tag": "워십·라이브"
    },
    {
      "videoId": "dfRadMNBEr8",
      "title": "주께 가까이 - 마커스워십 | 심종호 인도 | Bem Perto Está",
      "channel": "MARKERS WORSHIP",
      "duration": "5:16",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Qo0LAhTdzjY",
      "title": "🚙 주께 가까이/  복음 성가 .찬송가 ✨ MR* 노래방, 악보.가사 👍Karaoke songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "4:41",
      "tag": "반주·MR"
    }
  ],
  "79-1": [
    {
      "videoId": "TsOAZbUHUqc",
      "title": "[어린이 CCM 찬양] 주께 가오니 (악보) - 열두광주리",
      "channel": "Grace Moon Gospel",
      "duration": "4:47",
      "tag": "대표 찬양"
    },
    {
      "videoId": "3_vWLQpOIPU",
      "title": "주께 가오니  PPT 찬양동영상(전하세 예수 11집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "대구승리교회",
      "duration": "5:40",
      "tag": "워십·라이브"
    },
    {
      "videoId": "NQPD9jAhxO4",
      "title": "[예수드림] 복음성가 - 주께 가오니(MR)",
      "channel": "YesuDream CCMON",
      "duration": "3:19",
      "tag": "반주·MR"
    }
  ],
  "79-2": [
    {
      "videoId": "mWVGeLr-6iE",
      "title": "주께서 높은 보좌에 | Holy Holy Holy | CCM 피아노 찬양 | 가사/자막 | 피아노 by Rina",
      "channel": "Piano by Rina ",
      "duration": "5:50",
      "tag": "대표 찬양"
    },
    {
      "videoId": "V6zpdfx292I",
      "title": "주께서 높은 보좌에_ccm피아노워십_Rodempianoworship",
      "channel": "Rodem pianoworship",
      "duration": "3:47",
      "tag": "워십·라이브"
    },
    {
      "videoId": "uH_5I-lp84A",
      "title": "[포도나무CCM ] 주께서 높은 보좌에 | 피아노 | 묵상 찬양 | Piano worship | 피아노 반주",
      "channel": "건포도",
      "duration": "6:44",
      "tag": "반주·MR"
    }
  ],
  "79-3": [
    {
      "videoId": "H4Ibv3SFA0M",
      "title": "[CCM Album] 소리엘 20주년 베스트 (SORIEL BEST)-주께 맡기는 자 Entrust to the Lord｜소리엘 ｜찬양음악｜Inspirationalㅣ찬송가ㅣ묵상기도",
      "channel": "카이오스 - 빅밴드 은혜로운 CCM",
      "duration": "5:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "6tDvACDfBy4",
      "title": "[예배용 / 악보] 주께 맡기는 자 (소리엘 6집 『Frontier』)",
      "channel": "돼지씨",
      "duration": "5:24",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "1sk77Lw28Zg",
      "title": "[CCM ON] 주께 맡기는 자(반주)",
      "channel": "YesuDream CCMON",
      "duration": "3:41",
      "tag": "반주·MR"
    }
  ],
  "80-1": [
    {
      "videoId": "hTz1Qrq0PfY",
      "title": "주 사랑이 나를 숨쉬게 해 (God's Love the Air I Breathe) / 피아노찬양 / Piano Worship / Piano CCM / Prayers",
      "channel": "Glory by Piano 손끝으로 주를찬양",
      "duration": "4:46",
      "tag": "워십·라이브"
    },
    {
      "videoId": "dgaekV-sCow",
      "title": "[찬양] 강인선 - 주 사랑이 나를 숨 쉬게 해｜원곡 : 디사이플스(Disciples)｜갓쏭｜찬양｜ccm｜쏭스튜디오｜worship",
      "channel": "갓쏭 God's Song",
      "duration": "5:01",
      "tag": "워십·라이브"
    },
    {
      "videoId": "QMlMol5YWjM",
      "title": "🎹. CCM반주법 '주 사랑이 나를 숨쉬게 해 ' 피아노악보 by 제이온비 (J ON B)",
      "channel": "J ON B /제이온비",
      "duration": "2:55",
      "tag": "반주·MR"
    }
  ],
  "80-2": [
    {
      "videoId": "VBzd2fy9R84",
      "title": "주는 토기장이 피아노 ver 🎹 | ccm 피아노 찬양 연주",
      "channel": "옹기장이선교단 Official",
      "duration": "5:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "PFcprlQbpaw",
      "title": "[예배용 / 악보] 주는 토기장이 (옹기장이 7집 『오 아름다와』)",
      "channel": "돼지씨",
      "duration": "5:12",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "RCq666MC7Xo",
      "title": "토기장이 피아노 반주 MR악보(F키) -디지털 음원 with 피티윤 미니스트리",
      "channel": "지니워십 JINI WORSHIP",
      "duration": "4:30",
      "tag": "반주·MR"
    }
  ],
  "80-3": [
    {
      "videoId": "Em0YPxagPFU",
      "title": "주님 같은 분 없네",
      "channel": "Chanmi Worship - Topic",
      "duration": "4:38",
      "tag": "워십·라이브"
    },
    {
      "videoId": "iPEfkzshHEg",
      "title": "주님과 같은 분 없네 | 눈물이 찬양이 되는 은혜 | 영어 CCM (한영 자막)",
      "channel": "넥스투원 | 글로리엘 찬양 [Gloriel Worship]",
      "duration": "4:35",
      "tag": "워십·라이브"
    },
    {
      "videoId": "o3ovTioPef8",
      "title": "[찬양 MR] 내 주 같은 분 없네 D Key / There's No One Like You MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "5:30",
      "tag": "반주·MR"
    }
  ],
  "80-4": [
    {
      "videoId": "aSN8dkpEZBk",
      "title": "[악보&찬양]  '주님을 따르리'   (by - 데이빗밴드)",
      "channel": "흰구름머무는곳",
      "duration": "5:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "6DAQNlDqfds",
      "title": "주님을 따르리",
      "channel": "찬양TV",
      "duration": "5:32",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "-cmFGHbHoAg",
      "title": "주님을 따르리_Follow Me [반주: 페이스 피아노]",
      "channel": "BHHwang_황병혁(QT&찬송)",
      "duration": "5:04",
      "tag": "반주·MR"
    }
  ],
  "81-1": [
    {
      "videoId": "8C8sBbsgnMo",
      "title": "[CCM/엠알] 물 위를 걷는자 (부제: 주님 나를 부르시니)",
      "channel": "한찬희피아노",
      "duration": "5:03",
      "tag": "대표 찬양"
    },
    {
      "videoId": "hZB1HRE5mMo",
      "title": "주님나를부르시니 (물위를걷는자) + 주가일하시네 - 워비스 찬양팀 (오현진전도사)  @happymaker.church",
      "channel": "My Worship",
      "duration": "6:58",
      "tag": "워십·라이브"
    },
    {
      "videoId": "HQs3gDRNUhY",
      "title": "CCM 노래방 - 물 위를 걷는 자 (주님 나를 부르시니) - 피아노 반주 (자체 제작) MR",
      "channel": "행복티처_투데이",
      "duration": "3:54",
      "tag": "반주·MR"
    }
  ],
  "81-2": [
    {
      "videoId": "SFt0GpAU9dQ",
      "title": "[PPT 악보 & CCM] 주님 마음 내게 주소서- 원웨이싱어즈(Oneway)",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:19",
      "tag": "대표 찬양"
    },
    {
      "videoId": "0Wc9yaiOvjg",
      "title": "[PPT 악보 & CCM] 주님 마음 내게 주소서 -마커스워십",
      "channel": "찬양하라 내 영혼아",
      "duration": "7:46",
      "tag": "워십·라이브"
    },
    {
      "videoId": "PHVCM7CaruM",
      "title": "[진짜반주] 주님 마음 내게 주소서(Se Te Olhares, Senhor)| 마커스 | 반주악보 포함 | 60년대 팝 느낌으로 CCM 편곡하기 | CCM 건반, 예배반주 따라하기",
      "channel": "은성피아노 | SILVER PIANO",
      "duration": "4:58",
      "tag": "반주·MR"
    }
  ],
  "81-3": [
    {
      "videoId": "G_j0KZfS3xk",
      "title": "[예수드림] 복음성가 - 주님 한 분만으로(AR)",
      "channel": "YesuDream CCMON",
      "duration": "2:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "3GnwZ-4I1Jw",
      "title": "주님 한 분만으로  Pianoless l 피아노용 MRㅣBPM 100  G key",
      "channel": "찬양을 부탁해",
      "duration": "3:10",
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
      "videoId": "3--PFE5EHb8",
      "title": "주님나를 택하사(보내소서)(PPT 찬양동영상)",
      "channel": "남양주수동은혜교회",
      "duration": "3:10",
      "tag": "대표 찬양"
    },
    {
      "videoId": "tvnpfY63GGU",
      "title": "[러빔피아노] 보내소서 (주님 나를 택하사 ) 악보/연주법/MR | Send Me",
      "channel": "러빔 Luvim ccm",
      "duration": "4:11",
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
      "videoId": "zztOGarkJCo",
      "title": "[찬양가사] 제이어스 (J-Us) - 주님은 아시네",
      "channel": "CksDid 찬양 플레이리스트",
      "duration": "3:48",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Dhod8q4U4Ag",
      "title": "[악보&찬양]  '주님은 아시네'   (by-피아워십)",
      "channel": "흰구름머무는곳",
      "duration": "4:25",
      "tag": "워십·라이브"
    },
    {
      "videoId": "tlVjy2zTPX8",
      "title": "주님은 아시네 (King of Majesty) | CCM Piano Cover (악보) | 어노인팅",
      "channel": "Jedidiah여디디야 피아노",
      "duration": "5:00",
      "tag": "반주·MR"
    }
  ],
  "82-2": [
    {
      "videoId": "McZ00e82E-c",
      "title": "[악보&찬양] '주님과 같이'   Lcnny LcBlanc曲, 호산나싱어즈 찬양",
      "channel": "흰구름머무는곳",
      "duration": "4:00",
      "tag": "대표 찬양"
    },
    {
      "videoId": "cvqj_rU9pGs",
      "title": "빛나라 [The은혜론성가8] 02. 주님과 같이/사랑해요 -합창",
      "channel": "빛나라TV",
      "duration": "3:15",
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
      "videoId": "gTdnTV3vo5o",
      "title": "[PPT 악보 & CCM] 주님은 산 같아서  - 마커스워십 MARKERS WORSHIP",
      "channel": "찬양하라 내 영혼아",
      "duration": "6:41",
      "tag": "워십·라이브"
    },
    {
      "videoId": "X9YQ0xxhiqM",
      "title": "[주님을 노래하는 풍경] 주님은 산 같아서, 심정선, 복음성가, 찬양, 찬송, CCM, 은혜, 위로, 기도, TWINMOTION",
      "channel": "주노풍경(주님을 노래하는 풍경)",
      "duration": "4:06",
      "tag": "대표 찬양"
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
      "tag": "워십·라이브"
    },
    {
      "videoId": "kD9_oYmHzYM",
      "title": "[PPT 악보 & CCM] 주님의 시선(부제-나는 38년 된 병자입니다)-예람워십 Wait On You",
      "channel": "찬양하라 내 영혼아",
      "duration": "6:41",
      "tag": "워십·라이브"
    },
    {
      "videoId": "q23_FUcLjns",
      "title": "💿찬양MR💿「주님의 시선 (부제 : 나는 38년 된 병자입니다」 by 지혜로운소리ㅣF keyㅣbpm 80ㅣ피아노반주ㅣccm반주ㅣccmMRㅣ예람워십ㅣpiano찬양연주ㅣ특송MR",
      "channel": "지혜로운소리",
      "duration": "6:23",
      "tag": "반주·MR"
    }
  ],
  "83-1": [
    {
      "videoId": "A5r-FsWTeys",
      "title": "[CCM Piano] 주님을 보게 하소서 (Let us see you Lord ) | 찬양 피아노 악보 | 잠잠 피아노 |피아노 찬양 |",
      "channel": "잠잠",
      "duration": "6:03",
      "tag": "대표 찬양"
    },
    {
      "videoId": "a7OvAbgu0TI",
      "title": "마커스워십 - 주님을 보게 하소서 (심종호 인도)",
      "channel": "MARKERS WORSHIP",
      "duration": "6:55",
      "tag": "워십·라이브"
    },
    {
      "videoId": "XCwkbAKLr-o",
      "title": "주님을 보게 하소서 ｜[MR]｜(Lyric)｜CCM｜찬양",
      "channel": "간단한찬양MR",
      "duration": "3:25",
      "tag": "반주·MR"
    }
  ],
  "83-2": [
    {
      "videoId": "C2TUiCP7VTA",
      "title": "주님의 증인 | UpDream 업드림 (2021.09.12)",
      "channel": "GBC Worship 강남중앙침례교회 찬양",
      "duration": "4:15",
      "tag": "워십·라이브"
    },
    {
      "videoId": "g_R_g-G2950",
      "title": "주님의 증인 / 부활절 / 칸타타 / EFNOTE5 / 예배 / 찬양 / 강남중앙침례교회 - 드럼광TV",
      "channel": "드럼광 TV",
      "duration": "2:40",
      "tag": "대표 찬양"
    },
    {
      "videoId": "e89ryVBIvT8",
      "title": "[제이피아트] ccm _ 우리는 모두다 (주님의 증인) 피아노 코드 반주",
      "channel": "제이피아트tv",
      "duration": "1:03",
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
      "videoId": "_1pa50hZxvU",
      "title": "새찬송가 272장 '고통의 멍에 벗으려고' | 지친 영혼에 자유와 참된 회복을 | 깊은 울림의 찬양 (가사 포함)ㅣ예수님생각 Ver",
      "channel": "Worship Channel 예수님생각 [Thinking of Jesus]",
      "duration": "5:21",
      "tag": "워십·라이브"
    },
    {
      "videoId": "xUSaug5L8HQ",
      "title": "[반주MR] 찬송가 272장 고통의 멍에 벗으려고 MR (가사 포함)ㅣGb keyㅣ신의 악단 수록곡ㅣJesus, I Come",
      "channel": "ALL THAT HYMNㅣ올댓힘",
      "duration": "5:37",
      "tag": "반주·MR"
    }
  ],
  "83-4": [
    {
      "videoId": "UiuoI5vnPak",
      "title": "🎹피아노로듣는 CCM묵상찬양/주님 큰 영광 받으소서/Covered by 효니건반 #찬양mr #주님큰영광받으소서",
      "channel": "효니건반",
      "duration": "4:04",
      "tag": "대표 찬양"
    },
    {
      "videoId": "rbaZL6s4XXk",
      "title": "[찬양MR] 주님 큰 영광 받으소서 (피아워십)",
      "channel": "하늘소리",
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
      "videoId": "GZz27OVEpT8",
      "title": "주님의 숲  (은혜찬양 / CCM / 복음성가)",
      "channel": "로엘뮤직Roel Music",
      "duration": "4:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "-DLhXLq8JE8",
      "title": "[찬양 가사] 주님의 숲 - 사랑이야기",
      "channel": "Shelter Music Box",
      "duration": "4:26",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "tvdPxmHrWho",
      "title": "주님의 숲 _ 피아노 반주 worship song piano",
      "channel": "worship song (ccm) _ white piano",
      "duration": "3:25",
      "tag": "반주·MR"
    }
  ],
  "84-2": [
    {
      "videoId": "rmBadLfQ7JM",
      "title": "[PPT 악보 & CCM] 주님의 아파하심으로(주님이 흘린 눈물은)- 소리엘",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:10",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Efdg2wu_Aqc",
      "title": "[PPT 악보 & CCM] 주님의 아파하심으로(소리엘) -covered by 나영환",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:35",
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
      "videoId": "LwHcF14U6bc",
      "title": "주님의 영광 나타나셨네 PPT 찬양동영상(전하세 예수 1집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "3:08",
      "tag": "워십·라이브"
    },
    {
      "videoId": "tLaHL0I8AEg",
      "title": "주님의 영광 나타나셨네 + 찬양하세 | Just Jesus Worship | 다와요@7:14",
      "channel": "Just Jesus Worship 저스트 지저스 예배",
      "duration": "6:29",
      "tag": "워십·라이브"
    },
    {
      "videoId": "qerlaqS2rSk",
      "title": "주님의 영광 나타나셨네(Lord Has Displayed His Glory) 피아워십ver. | 피아노 반주 악보 | 코드 반주 |  Gkey",
      "channel": "건반자매",
      "duration": "4:11",
      "tag": "반주·MR"
    }
  ],
  "84-4": [
    {
      "videoId": "CHZXhAucMyo",
      "title": "주님 다시 오실 때까지 (G key)....CCM 복음성가 alto saxophone 앨토색소폰 악보 AR. MR. 은혜로운 찬양",
      "channel": "백현미 meeTV",
      "duration": "5:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "hNvDJ697Plo",
      "title": "주님 다시 오실 때까지 Until The Lord Returns... CCM 복음성가 / 테너 Saxophone - 신청곡",
      "channel": "백현미 meeTV",
      "duration": "5:37",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "SPgC9n3Fa4k",
      "title": "주님 다시 오실 때까지 / CCM 피아노 반주 / MR (piano ver.) / 묵상 음악",
      "channel": "조성윤",
      "duration": "5:43",
      "tag": "반주·MR"
    }
  ],
  "85-1": [
    {
      "videoId": "GVk2dIfD-qI",
      "title": "[PPT 악보 & CCM] 주만 바라볼찌라(주만 바라볼지라)- 원웨이싱어즈(Oneway)",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:40",
      "tag": "대표 찬양"
    },
    {
      "videoId": "WaX4utgQ_yI",
      "title": "[찬양,찬송] 주만 바라볼찌라  ccm",
      "channel": "찬양의 샘",
      "duration": "4:49",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "oSvHEzR9vs4",
      "title": "피아노MR/주만 바라볼찌라 A Key MR/주만 바라볼찌라 반주 - 보컬 솔로를 위한 피아노 찬양 MR(가사자막)",
      "channel": "Worship Flow 워십플로우",
      "duration": "5:03",
      "tag": "반주·MR"
    }
  ],
  "85-2": [
    {
      "videoId": "UFI2S3ED7k4",
      "title": "[찬양MR]주를 위한 이곳에(c키) | piano by 윤지영(가사포함)",
      "channel": "윤지영ccm🎤🎹",
      "duration": "3:59",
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
      "videoId": "nWUkWKF1NQQ",
      "title": "주를 위한 이 곳에 | 피아노 반주 악보 | CCM 코드 반주 |  Dkey",
      "channel": "건반자매",
      "duration": "3:01",
      "tag": "반주·MR"
    }
  ],
  "85-3": [
    {
      "videoId": "9t0AV1zpCZ4",
      "title": "[MR-Inst] 주만 의지해 - 마커스 워십(MARKERS WORSHIP)[A Key, 멜로디 제거, 가사 버전] #mr #마커스워십 #markers #찬양 #주만의지해",
      "channel": "바람(S.H)",
      "duration": "6:01",
      "tag": "워십·라이브"
    },
    {
      "videoId": "FdReBdnmk0w",
      "title": "[PPT 악보]주만 의지해 -  마커스워십",
      "channel": "삶은 힘이다(Psalms = Hymns)",
      "duration": "5:02",
      "tag": "워십·라이브"
    },
    {
      "videoId": "GFQTYdD7TmA",
      "title": "[CCM반주] 주만 의지해 (MR) - FAITH WORSHIP",
      "channel": "FAITH WORSHIP",
      "duration": "4:59",
      "tag": "반주·MR"
    }
  ],
  "86-1": [
    {
      "videoId": "w4oVSBIhZwE",
      "title": "[CCM Album] 주리 (JURI) - 주 보혈 찬양하리｜트리니티2010 주리2집-천번을불러도ㅣCCMㅣ찬양음악ㅣ묵상기도ㅣ찬송가",
      "channel": "카이오스 - 빅밴드 은혜로운 CCM",
      "duration": "3:58",
      "tag": "대표 찬양"
    },
    {
      "videoId": "HK4dk0V5iic",
      "title": "주 보혈 찬양하리(주리) - 프뉴마 워십 #15",
      "channel": "Pneuma Worship",
      "duration": "4:02",
      "tag": "워십·라이브"
    },
    {
      "videoId": "SvvqPQrF9i0",
      "title": "[Lv.2-8] \"주 보혈 찬양하리-주리\" [도서] 미치도록 쉬운드럼 (CCM편)-삼호ETM",
      "channel": "DRUMMATE",
      "duration": "3:57",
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
      "videoId": "jNR7EpnRVyU",
      "title": "[MR] 주와 함께 가리라 piano 피아노 반주 부분만",
      "channel": "콩나물공장 ScoresWorkshop",
      "duration": "5:14",
      "tag": "반주·MR"
    }
  ],
  "86-3": [
    {
      "videoId": "eSbBUa_usmo",
      "title": "[PPT 악보 & CCM] 주의 은혜라 - 손경민, 김정희",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:32",
      "tag": "대표 찬양"
    },
    {
      "videoId": "gwDEC-XRJKc",
      "title": "[PPT 악보]주의 은혜라 - 작사,곡 손경민, 찬양 지선",
      "channel": "삶은 힘이다(Psalms = Hymns)",
      "duration": "3:58",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "jlvvlrXW6lA",
      "title": "[ccm반주] 주의 은혜라 MR | 손경민 | lyric video",
      "channel": "유디mr 팩토리",
      "duration": "4:29",
      "tag": "반주·MR"
    }
  ],
  "86-4": [
    {
      "videoId": "AsMFITr8Kxc",
      "title": "01 18 2026 주일예배 성가곡 \"주의 거룩하심 생각할 때\"",
      "channel": "새생명오아시스교회 New Life Oasis Church",
      "duration": "4:24",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Feb146fyz_Y",
      "title": "주의 거룩하심 생각할 때(When I look into Your holiness) CCM Cover, piano castle 피아노 캐슬",
      "channel": "PianoCastle",
      "duration": "4:52",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "N9IDGLtbjGw",
      "title": "[CCM 오르간 반주] 주의 거룩하심 생각할 때  l When I Look Into Your Holiness l CCM 오르간 악보 l Organ CCM",
      "channel": "GOSPEL ORGAN STUDIO",
      "duration": "2:17",
      "tag": "반주·MR"
    }
  ],
  "87-1": [
    {
      "videoId": "0fxzpaGudLk",
      "title": "악보영상찬양 - 주의 나라 세우소서(어두운세상에한줄기빛) - 심형진, 심종호 ,강명식, 민호기, 함부영, 박철순, 가사 :김준영, 작곡: 송은정",
      "channel": "주재만 목사",
      "duration": "5:03",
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
      "videoId": "8sIfKqs6kVQ",
      "title": "주의 나라 세우소서 (마커스)/ 피아노 반주, 피아노 연주, 피아노 묵상 찬양 (가사 포함)  [편곡, 연주 by 콜링워터 ]",
      "channel": "콜링워터 Piano Lab",
      "duration": "5:41",
      "tag": "반주·MR"
    }
  ],
  "87-2": [
    {
      "videoId": "RzyFs_w8vnE",
      "title": "#90 주 안에 우린 하나 모습은 달라도 예수님 한 분만 바라네 (기대) -  In the Lord we look different I only want one Jesus.",
      "channel": "WORSHIP ALWAYS",
      "duration": "5:00",
      "tag": "워십·라이브"
    },
    {
      "videoId": "IKG8jqGdmUU",
      "title": "기대 (주 안에 우린 하나)",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "3:24",
      "tag": "대표 찬양"
    },
    {
      "videoId": "tWWFaehq_A0",
      "title": "기대 [주 안에 우린하나] MR피아노반주악보(A키) - CCM 복음성가 예배찬양을 위한 반주",
      "channel": "지니워십 JINI WORSHIP",
      "duration": "3:19",
      "tag": "반주·MR"
    }
  ],
  "87-3": [
    {
      "videoId": "ffRBDqUTEuE",
      "title": "[악보/찬양] 주의 도를 (주의 도를 내게 알리소서) Purify My Heart - 김정석",
      "channel": "찬양소리 Gospel",
      "duration": "5:32",
      "tag": "대표 찬양"
    },
    {
      "videoId": "lLgfKhEeJLQ",
      "title": "주의 도를 버리고 PPT 찬양동영상",
      "channel": "남양주수동은혜교회",
      "duration": "3:05",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "QUZFCBhWelk",
      "title": "[예수드림] 복음성가 - 주의 도를 버리고(MR)",
      "channel": "YesuDream CCMON",
      "duration": "3:45",
      "tag": "반주·MR"
    }
  ],
  "88-1": [
    {
      "videoId": "V57M-xpqctw",
      "title": "주의 도를 버리고 (성령의 불로) / 하스데반 (Stephen Hah) 작사, 작곡 / 피아노 찬양 / 가사",
      "channel": "Hymntasia",
      "duration": "4:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "exyoHKTdI5Q",
      "title": "[은혜찬양]주의 도를 버리고(찬양-한연순) CCM 복음성가",
      "channel": "나는 소리요TV",
      "duration": "3:54",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "uOY4uwrx7pA",
      "title": "[주의 도를 버리고] CCM 피아노 반주 악보 편곡",
      "channel": "생명의건반 life_piano",
      "duration": "3:42",
      "tag": "반주·MR"
    }
  ],
  "88-2": [
    {
      "videoId": "WhIrvbhd-nA",
      "title": "주의 사랑을 주의 선하심을 MR/INST ㅣ기도음악ㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "4:46",
      "tag": "워십·라이브"
    },
    {
      "videoId": "NEFRgd0-rGg",
      "title": "[러빔피아노] 주의 사랑을 주의 선하심을  악보/연주법/MR | Think About His Love piano",
      "channel": "러빔 Luvim ccm",
      "duration": "4:12",
      "tag": "대표 찬양"
    },
    {
      "videoId": "dVKTXxkC8Ms",
      "title": "주의 사랑을 주의 선하심을 MR ㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "5:15",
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
      "videoId": "dVKTXxkC8Ms",
      "title": "주의 사랑을 주의 선하심을 MR ㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "5:15",
      "tag": "반주·MR"
    },
    {
      "videoId": "_-Nkh7e5Q5Y",
      "title": "[CCM] 주의 인자하신 그 사랑이 l 반주 MR",
      "channel": "찰스티나 Charles&Tina",
      "duration": "4:24",
      "tag": "반주·MR"
    }
  ],
  "88-4": [
    {
      "videoId": "0LKft2kyqQ4",
      "title": "주의 손에 나의 손을 포개고(주 보혈 날 정결케 하고) 찬양동영상",
      "channel": "남양주수동은혜교회TV",
      "duration": "4:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "9Ekx38pnT34",
      "title": "[PPT 악보 & CCM] 주의 손에 나의 손을 포개고 -유은성(Feat. 박요한)",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:48",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "744Mv2lBePY",
      "title": "[CCMPiano반주] 주의 손에 나의 손을  포개고 |  피아노 반주| CCM피아노반주 | 찬양반주악보 | 주의 손에 나의 손을  포개고 MR |",
      "channel": "잠잠",
      "duration": "4:23",
      "tag": "반주·MR"
    }
  ],
  "89-1": [
    {
      "videoId": "tfYECkUqQ2o",
      "title": "[CCM피아노로 듣는 묵상찬양] 마커스워십/주의 신을 내가 떠나/Covered by 효니건반 #찬양mr #markersworship  #주의신을내가떠나",
      "channel": "효니건반",
      "duration": "3:44",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Uf9GGGWCpjc",
      "title": "[Lyrics/찬양가사] 할렐루야워십 - 주의 신을 내가 떠나",
      "channel": "할렐루야 프레이즈Hallelujah Praise",
      "duration": "5:18",
      "tag": "워십·라이브"
    },
    {
      "videoId": "6EV9KtYEAoU",
      "title": "[CCM반주 MR] ㅣ 주의신을내가떠나 ㅣ 진우리워십 목사님과 콜라보 ㅣ 기도,묵상,찬양 ㅣ 피아노 독학 ㅣ Covered by 피아블",
      "channel": "정인예",
      "duration": "5:22",
      "tag": "반주·MR"
    }
  ],
  "89-2": [
    {
      "videoId": "c2thCaVZNsA",
      "title": "주의 옷자락 만지며 (가사)- LAMP (CCM)",
      "channel": "Soo-Kyung Kim",
      "duration": "5:08",
      "tag": "대표 찬양"
    },
    {
      "videoId": "xdvE0G5Lzrs",
      "title": "[악보&찬양] '주의 옷자락 만지며'   LAMP, 클래식콰이어 찬양",
      "channel": "흰구름머무는곳",
      "duration": "5:24",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "oo5OinwhwaU",
      "title": "[CCM반주] 주의 옷자락 만지며 MR | Lyric Video | 패이스워십 | FAITH WORSHIP",
      "channel": "FAITH WORSHIP",
      "duration": "4:35",
      "tag": "반주·MR"
    }
  ],
  "89-3": [
    {
      "videoId": "1djoBxY5y9M",
      "title": "[악보&찬양]  '주 은혜임을'    (소진영 曲, 마커스)",
      "channel": "흰구름머무는곳",
      "duration": "4:05",
      "tag": "워십·라이브"
    },
    {
      "videoId": "AgzMxtC8YL0",
      "title": "주 은혜임을 - 심종호 인도 | 마커스워십 | Living in Your grace",
      "channel": "MARKERS WORSHIP",
      "duration": "5:52",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Mjmq_M4-asY",
      "title": "[ CCM PIANO MR ]  주 은혜임을 | 주 나의 모습 보네 | Living in Your Grace | 마커스워십 | MARKERS WORSHIP | PIANO MR",
      "channel": "YUJIEUN PIANO",
      "duration": "4:38",
      "tag": "반주·MR"
    }
  ],
  "89-4": [
    {
      "videoId": "Bo4wyzoEtvc",
      "title": "[PPT 악보 & CCM] 주의 이름 높이며 Lord I lift Your name on high -제이어스 J US",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:15",
      "tag": "워십·라이브"
    },
    {
      "videoId": "QaZcQERTxIQ",
      "title": "[샬롬 My Dear] 주의 이름 높이며_제이어스 Ver.MR (가사포함) #찬양mr",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:08",
      "tag": "워십·라이브"
    },
    {
      "videoId": "W59d-eBl9Sg",
      "title": "CCM 반주법] 주의 이름 높이며 - 제이어스 ver [교회언니]",
      "channel": "교회언니",
      "duration": "2:32",
      "tag": "반주·MR"
    }
  ],
  "90-1": [
    {
      "videoId": "SnCwEboe1Oc",
      "title": "주의 전에 나 서 있을 때 feat.주리 _트리니티 2014 워십어게인",
      "channel": "갓피플 찬양",
      "duration": "4:52",
      "tag": "워십·라이브"
    },
    {
      "videoId": "O7asIEN1nlg",
      "title": "주의 전에 나 서 있을 때",
      "channel": "주리 - Topic",
      "duration": "4:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "oo5OinwhwaU",
      "title": "[CCM반주] 주의 옷자락 만지며 MR | Lyric Video | 패이스워십 | FAITH WORSHIP",
      "channel": "FAITH WORSHIP",
      "duration": "4:35",
      "tag": "반주·MR"
    }
  ],
  "90-2": [
    {
      "videoId": "kcWHAPIFpYQ",
      "title": "주는 완전합니다. #ccm #악보찬양 #ppt 찬양",
      "channel": "양산행복한교회",
      "duration": "4:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ZOXMZMVMiTM",
      "title": "PIANO MR/주는 완전합니다/Father,You're perfect/주여 우린연약합니다/CCM COVER",
      "channel": "Ann piano 앤 피아노",
      "duration": "3:52",
      "tag": "은혜 찬양"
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
      "videoId": "fjjal3npeLM",
      "title": "[노아 CCM] 은혜의 찬양 ✨4.주의 인자하심이 생명보다 나으므로!✨",
      "channel": "노아의 방주 선교회",
      "duration": "5:54",
      "tag": "대표 찬양"
    },
    {
      "videoId": "K6ci8qfW7l0",
      "title": "[예배곡 Classics] 주의 인자하심이 생명보다 나으므로 (어노인팅 3집) 피아노 cover",
      "channel": "제이피아노 jPiano",
      "duration": "2:50",
      "tag": "워십·라이브"
    },
    {
      "videoId": "RissCUlThho",
      "title": "주의 인자하심이 생명보다/ 빠른찬양 리듬패턴으로 쉽게 치기/ ccm 피아노반주",
      "channel": "로이 피아노반주",
      "duration": "4:25",
      "tag": "반주·MR"
    }
  ],
  "90-4": [
    {
      "videoId": "vG3pLWAOOXo",
      "title": "[PPT 악보 & CCM] 주가 보이신 생명의 길  -마커스워십 MARKERS WORSHIP(인도 소진영)",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:45",
      "tag": "워십·라이브"
    },
    {
      "videoId": "JeiiuWGU7Xk",
      "title": "[PPT 악보 & CCM] 주가 보이신 생명의 길 + 십자가 - 어노인팅  ANOINTING",
      "channel": "찬양하라 내 영혼아",
      "duration": "5:48",
      "tag": "워십·라이브"
    },
    {
      "videoId": "M7P3tWD9zY8",
      "title": "[예배피아노반주MR] 주가 보이신 생명의 길  CCM Piano / Worship / Pray / Healing /",
      "channel": "방구석도레미",
      "duration": "3:27",
      "tag": "반주·MR"
    }
  ],
  "91-1": [
    {
      "videoId": "SnCwEboe1Oc",
      "title": "주의 전에 나 서 있을 때 feat.주리 _트리니티 2014 워십어게인",
      "channel": "갓피플 찬양",
      "duration": "4:52",
      "tag": "워십·라이브"
    },
    {
      "videoId": "O7asIEN1nlg",
      "title": "주의 전에 나 서 있을 때",
      "channel": "주리 - Topic",
      "duration": "4:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "oo5OinwhwaU",
      "title": "[CCM반주] 주의 옷자락 만지며 MR | Lyric Video | 패이스워십 | FAITH WORSHIP",
      "channel": "FAITH WORSHIP",
      "duration": "4:35",
      "tag": "반주·MR"
    }
  ],
  "91-2": [
    {
      "videoId": "iGWg7rC2gIA",
      "title": "주 품에 품으소서 (은혜찬양 / CCM / 복음성가)",
      "channel": "로엘뮤직Roel Music",
      "duration": "3:29",
      "tag": "대표 찬양"
    },
    {
      "videoId": "hv4LSJ8XQy0",
      "title": "[PPT 악보 & CCM] 주 품에(주 품에 품으소서) - 원웨이싱어즈(Oneway)",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:39",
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
      "videoId": "SmtF0vcRx0w",
      "title": "[악보/찬양] 지금은 엘리야 때처럼 - 옹기장이",
      "channel": "찬양소리 Gospel",
      "duration": "3:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "O48s0lZ0ho8",
      "title": "지금은 엘리야 때처럼 - 마커스워십 ON Vol.5 | 메인 건반 커버 | 리드시트 악보 | Days of Elijah",
      "channel": "담담피아노",
      "duration": "4:21",
      "tag": "워십·라이브"
    },
    {
      "videoId": "xZbgrudXAYY",
      "title": "✝️ 지금은 엘리야 때 처럼 | 성가2부 + 피아노 반주 | 소프라노, 테너 | 찬양 연습 | 악보 ✝️",
      "channel": "GraceJIN",
      "duration": "4:56",
      "tag": "반주·MR"
    }
  ],
  "91-4": [
    {
      "videoId": "gAlYG-LbdpM",
      "title": "지존하신 주님 이름 앞에 (복음성가)  D key....CCM 복음성가 alto saxophone 앨토색소폰 계명 악보 AR. MR. 은혜로운 CCM 찬양 . 쉬운악보 I 신청곡",
      "channel": "백현미 meeTV",
      "duration": "2:15",
      "tag": "대표 찬양"
    },
    {
      "videoId": "yWn0B8WMg_g",
      "title": "[지존하신 주님 이름앞에 (Jesus at your name)] CCM 피아노 편곡 악보",
      "channel": "생명의건반 life_piano",
      "duration": "2:25",
      "tag": "은혜 찬양"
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
      "videoId": "zpOif_y_qzw",
      "title": "찬양하세 찬양하세 PPT 찬양동영상(전하세 예수5집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "4:24",
      "tag": "워십·라이브"
    },
    {
      "videoId": "2h3NUvCikYo",
      "title": "찬양하세 찬양하세 왕께 소리 높여 찬양드리세 (CCM 찬양듣기, 가사포함)",
      "channel": "찬양의불꽃",
      "duration": "3:25",
      "tag": "대표 찬양"
    },
    {
      "videoId": "dapU48lggyo",
      "title": "🚙 우리 모두 찬양하세/  복음 성가*찬송가 ✨ MR* 노래방, 악보.가사 👍Karaoke songs with lyrics",
      "channel": "윤카라(Yoonkara)",
      "duration": "2:12",
      "tag": "반주·MR"
    }
  ],
  "92-2": [
    {
      "videoId": "ng5lMghK_g8",
      "title": "[MR-Inst] 찬양의 제사 드리며 - 마커스 워십(MARKERS WORSHIP)[D Key, 멜로디 제거, 가사 버전] #mr #마커스 #마커스워십 #찬양 #예수님찬양 #음악",
      "channel": "바람(S.H)",
      "duration": "5:47",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Ndms0N4sxgM",
      "title": "마커스워십 - 찬양의 제사 드리며 (심종호 인도) We bring the sacrifice of praise",
      "channel": "MARKERS WORSHIP",
      "duration": "5:07",
      "tag": "워십·라이브"
    },
    {
      "videoId": "bfvVY4x6SIY",
      "title": "찬양의 제사 드리며 (WE BRING THE SACRIFICE OF PRAISE) 피아노 반주 악보 | CCM 코드 반주",
      "channel": "건반자매",
      "duration": "4:36",
      "tag": "반주·MR"
    }
  ],
  "92-3": [
    {
      "videoId": "G87_IA4cEKw",
      "title": "창조의 아버지 PPT 찬양동영상(전하세 예수 12집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "4:08",
      "tag": "워십·라이브"
    },
    {
      "videoId": "E9QBTaMrSa4",
      "title": "[PPT악보] 창조의 아버지 & 영광송 - 사랑의교회 쉐키나찬양단",
      "channel": "말씀대로BibleWay",
      "duration": "3:45",
      "tag": "대표 찬양"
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
      "videoId": "mj2FO9JyaHU",
      "title": "채우소서, CCM, 기도찬양, 어쩌다 틀었는데 마음을 울리는 벅찬 찬양",
      "channel": "김장로의은혜의말씀과찬양",
      "duration": "5:03",
      "tag": "대표 찬양"
    },
    {
      "videoId": "JRJDFOJYw5U",
      "title": "히즈윌 3집 '나의 잔을 채우소서' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "4:13",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "PGuQAMEhMk4",
      "title": "[히즈윌 MR] 116 나의 잔을 채우소서(Inst) [예수님찬양 새찬양]",
      "channel": "한결쌤TV",
      "duration": "4:08",
      "tag": "반주·MR"
    }
  ],
  "93-2": [
    {
      "videoId": "qwv4YHLA2js",
      "title": "[처음과 나중] Track8 _ 처음과나중(The Begining and the End) / 예수전도단 서울화요모임",
      "channel": "예수전도단 화요모임 YWAM Worship Korea",
      "duration": "8:03",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Yn3Rma0lmf0",
      "title": "[예수전도단 화요모임] 처음과 나중 THE BEGINING AND THE END",
      "channel": "예수전도단 화요모임 YWAM Worship Korea",
      "duration": "9:09",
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
      "videoId": "wKwhL-RSZ_o",
      "title": "천번을 불러도(주리) MV",
      "channel": "Jesus Centered Church 예수중심교회",
      "duration": "4:03",
      "tag": "대표 찬양"
    },
    {
      "videoId": "hlpt4c04zRs",
      "title": "[악보&찬양] '천번을 불러도'   이권희 曲, 주리 찬양",
      "channel": "흰구름머무는곳",
      "duration": "4:01",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "gmSN36pZGhs",
      "title": "천번을 불러도 - 주리,복음성가 CCM 악보 반주 가사 play along MR (오카리나, 리코더,팬플룻, 하모니카, 바이올린)",
      "channel": "오카리나인",
      "duration": "4:01",
      "tag": "반주·MR"
    }
  ],
  "93-4": [
    {
      "videoId": "LVGWJzRvevg",
      "title": "천년이두번지나도 (은혜찬양 / CCM / 복음성가)",
      "channel": "로엘뮤직Roel Music",
      "duration": "4:13",
      "tag": "대표 찬양"
    },
    {
      "videoId": "AoxL0I-STiQ",
      "title": "[PPT 악보 & CCM] 천년이 두 번 지나도 -러브(Love)",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:32",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "X5FGi2Fsfbw",
      "title": "[비디오악보] 천년이두번지나도 - 복음성가, C키용 반주",
      "channel": "악보, 반주는 오카리나마을",
      "duration": "4:18",
      "tag": "반주·MR"
    }
  ],
  "94-1": [
    {
      "videoId": "xaaiK6AZq1M",
      "title": "천국이 내게 있네 - 염평안 사,곡 (feat.주리)(찬양, CCM, 한국찬양, Korean Worship, 찬양듣기)",
      "channel": "ONLY BY FAITH",
      "duration": "5:29",
      "tag": "워십·라이브"
    },
    {
      "videoId": "fFNVFyOcDFc",
      "title": "CCM 피아노 004  천국이 내게 있네",
      "channel": "한미소",
      "duration": "3:50",
      "tag": "대표 찬양"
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
      "videoId": "-X5k3nSvfvs",
      "title": "[악보&찬양]  '청년의 기도'  (손경민 曲, 우혜림,남궁정윤,정다윗,박신온,배현미,안혜연)",
      "channel": "흰구름머무는곳",
      "duration": "4:33",
      "tag": "대표 찬양"
    },
    {
      "videoId": "6QUbZj7DAyY",
      "title": "2022-10-30 청년주일 특송 - 청년의 기도 | 분당우리교회",
      "channel": "분당우리교회",
      "duration": "5:20",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "iw5eDIrmUIk",
      "title": "💿찬양MR💿「청년의 기도」 by 지혜로운소리ㅣEbkeyㅣbpm 62ㅣccmMRㅣ피아노반주ㅣ손경민ㅣ청년부 헌신예배 특송ㅣ여자찬양특송|Pray of the Youth",
      "channel": "지혜로운소리",
      "duration": "5:10",
      "tag": "반주·MR"
    }
  ],
  "94-3": [
    {
      "videoId": "jsBzgpfD8wk",
      "title": "CCM 축복송 송정미",
      "channel": "Kwon Hee's music collection",
      "duration": "4:15",
      "tag": "대표 찬양"
    },
    {
      "videoId": "kTFDNwBLpPg",
      "title": "축복송",
      "channel": "송정미 - Topic",
      "duration": "4:12",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "GMR9ZHxAX4s",
      "title": "송정미 ㅡ 축복송 (때로는   너의앞에)  피아노반주 MR",
      "channel": "디바인  Art & Culture",
      "duration": "3:19",
      "tag": "반주·MR"
    }
  ],
  "94-4": [
    {
      "videoId": "feHJe8uG0eA",
      "title": "🎶난 예수로 예수로 예수로 충만하네❤️ 충만 / 이세준 👉 찬양테이블",
      "channel": "CGN SOON",
      "duration": "2:51",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Us6-moG1CeA",
      "title": "충만(무명이어도) Filled (covered by Family Worship)",
      "channel": "패밀리워십 Family Worship",
      "duration": "4:08",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ojowKRCa8SE",
      "title": "[반주 MR]충만 F키 (Live worship) 62 bpm | | Filled",
      "channel": "낮춘음피아노",
      "duration": "3:44",
      "tag": "반주·MR"
    }
  ],
  "95-1": [
    {
      "videoId": "Y5CIC08Bs70",
      "title": "[PPT 악보 & CCM] 크신 내 주님  Our GOD  -팀룩워십 Team Luke Worship",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:38",
      "tag": "워십·라이브"
    },
    {
      "videoId": "DqxQ81Xtg5I",
      "title": "크신 내 주님 - 마커스워십 | 심종호 인도 | Our God | G Key",
      "channel": "MARKERS WORSHIP",
      "duration": "5:01",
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
      "videoId": "GHi0e0jQlWI",
      "title": "\"파송의 노래\"(KM찬양팀 ver.) 복음성가 / 제창악보 #악보PPT",
      "channel": "Asaph Score - 아삽악보 [찬양]",
      "duration": "4:14",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ys09gA2q2lA",
      "title": "파송의 노래🌷너의 가는길에 주의 평강 있으리🌷찬양청지 피아노mr",
      "channel": "찬양 청지기",
      "duration": "4:05",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "R0MfNQ1y6oo",
      "title": "[파송의 노래]라고 쓰고, [축복송]이라 읽는다. (너의 가는 길에 주의 평강있으리) - 헤븐피아노 실전 반주악보 5집 수록곡/ CCM 코드 반주",
      "channel": "헤븐피아노_HeavenPiano",
      "duration": "4:16",
      "tag": "반주·MR"
    }
  ],
  "95-3": [
    {
      "videoId": "u6abVIZD228",
      "title": "[예배특송-찬양] 평화의 노래 - 최준휘 2017-01-30 [연세중앙교회 윤석전 목사]",
      "channel": "연세중앙교회 Yonsei Central Church",
      "duration": "3:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Afh3-Xs99IY",
      "title": "평화의노래 전주교회 주일찬양(2020-5-17)",
      "channel": "오직 너 하나님의 사람아!",
      "duration": "4:05",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "BJiWbIrVqdA",
      "title": "평화의 노래 (Inst.)",
      "channel": "Release - Topic",
      "duration": "5:03",
      "tag": "반주·MR"
    }
  ],
  "95-4": [
    {
      "videoId": "QhIX7-vPeOs",
      "title": "풀은 마르고 MR/INSTㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "4:46",
      "tag": "워십·라이브"
    },
    {
      "videoId": "BAWMJVmGljE",
      "title": "풀은 마르고 - 마커스워십 ON Vol.9 | 메인 건반 커버 | 리드시트 악보 | The word of God stands forever",
      "channel": "담담피아노",
      "duration": "6:37",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Q9Nfs1hjSVg",
      "title": "풀은 마르고 TAB |  CCM 찬양 반주",
      "channel": "Worship Guitar(워십기타)",
      "duration": "5:07",
      "tag": "반주·MR"
    }
  ],
  "96-1": [
    {
      "videoId": "Gf60Xbf4LSA",
      "title": "주 하나님 날위해",
      "channel": "Seoul firstbaptist Church . 서울제일침례교회",
      "duration": "3:52",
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
      "videoId": "ODa0HfEZVMk",
      "title": "하나님의 부르심(손경민) - 피아노MR | G key | ccm반주",
      "channel": "플로예나 floyena",
      "duration": "4:36",
      "tag": "반주·MR"
    }
  ],
  "96-2": [
    {
      "videoId": "IMprJWWBDhY",
      "title": "하나님 어린 양 독생자 예수 PPT 찬양동영상(전하세 예수5집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "5:31",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ATw8e9Q0nNU",
      "title": "| Lamb of God | 하나님 어린양 독생자 예수 | music by Chris A.Bowater | arr. AelimLee",
      "channel": "Love Hymns",
      "duration": "5:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "BsLW0s_rego",
      "title": "[ 하나님 어린양 독생자 예수 (Lamb of God)] CCM 피아노 연주 악보 편곡",
      "channel": "생명의건반 life_piano",
      "duration": "5:21",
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
      "videoId": "L_s9ST35VZI",
      "title": "하나님만이",
      "channel": "Park Ju Ok - Topic",
      "duration": "4:19",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "sD6djYZ3CQk",
      "title": "빛나라 [김석균성가합창곡집2] 21. 하나님만이 해답입니다(arr.백종현) -합창",
      "channel": "빛나라TV",
      "duration": "4:28",
      "tag": "은혜 찬양"
    }
  ],
  "97-1": [
    {
      "videoId": "dARcELsz5EU",
      "title": "하나님께서 당신을 통해 - 예수전도단 캠퍼스워십 1집 (예배찬양/찬양영상/예배PPT/CCM)",
      "channel": "만능아빠",
      "duration": "3:03",
      "tag": "워십·라이브"
    },
    {
      "videoId": "WHt6vEleKUA",
      "title": "[PPT 악보 & CCM] 하나님께서 당신을 통해 -예수전도단",
      "channel": "찬양하라 내 영혼아",
      "duration": "3:06",
      "tag": "대표 찬양"
    },
    {
      "videoId": "zgrgNPq8te4",
      "title": "[ ccm 연주 ]  하나님께서 당신을 통해 | May the Love of God spring Up in your Soul | 축복송 | 예배송 | 잔잔한 피아노연주",
      "channel": "YUJIEUN PIANO",
      "duration": "2:40",
      "tag": "반주·MR"
    }
  ],
  "97-2": [
    {
      "videoId": "b02g8A4XC6g",
      "title": "[찬양MR] 하나님의 그늘아래 + 두려워 말라 | Worship Piano Accompaniment/ Piano Accompaniment / Piano CCM",
      "channel": "HMPC Praise",
      "duration": "6:14",
      "tag": "워십·라이브"
    },
    {
      "videoId": "OIWUTUBqlzk",
      "title": "[CCM Piano] 하나님의 그늘 아래  | 찬양 피아노 악보 | 잠잠 피아노 |",
      "channel": "잠잠",
      "duration": "4:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "nBv4JreSLxs",
      "title": "[러빔피아노] 하나님의 그늘 아래 MR / 연주법 /악보",
      "channel": "러빔 Luvim ccm",
      "duration": "4:03",
      "tag": "반주·MR"
    }
  ],
  "97-3": [
    {
      "videoId": "3j0D5UfsmMM",
      "title": "[찬양] 배다해 - 하나님의 열심(Zeal of God)｜원곡 : 러빔(Luvim)｜갓쏭｜쏭스튜디오｜ccm",
      "channel": "갓쏭 God's Song",
      "duration": "5:19",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ma7eonuIa18",
      "title": "하나님의 열심 Zeal of GOD 가사가 정말 정말 아름다운 찬양 with English subtitles(Turn on CC) 러빔원곡",
      "channel": "CCstory",
      "duration": "4:32",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "nRmgvTG3iK0",
      "title": "💿찬양MR💿「하나님의 열심」 by 지혜로운소리ㅣAb keyㅣbpm 60ㅣccmMRㅣ피아노반주ㅣccmMRㅣ러빔 LUVIMㅣ여자찬양특송",
      "channel": "지혜로운소리",
      "duration": "4:25",
      "tag": "반주·MR"
    }
  ],
  "97-4": [
    {
      "videoId": "WU-AC5F0iEg",
      "title": "[3분찬양] 하나님은 실수하지 않으신다네(God makes no mistake) - FAITH WORSHIP | ENG SUB | Korean CCM | LIVE",
      "channel": "FAITH WORSHIP",
      "duration": "3:07",
      "tag": "워십·라이브"
    },
    {
      "videoId": "1qMbW5U3lUY",
      "title": "[가사첨부] 하나님은 실수하지 않으신다네 - 최용덕 (찬양, KOREAN GOSPEL, CCM)",
      "channel": "ONLY BY GRACE",
      "duration": "5:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "SrTid_D7k34",
      "title": "[CCM반주] 하나님은 실수하지 않으신다네 MR | Lyric Video | 패이스워십 | FAITH WORSHIP",
      "channel": "FAITH WORSHIP",
      "duration": "3:00",
      "tag": "반주·MR"
    }
  ],
  "98-1": [
    {
      "videoId": "OKO2AOy_Emc",
      "title": "\"하나님의 약속\" (복음성가) - A코드, 가사, 악보, 영상 앰알",
      "channel": "마랑가뚜TV(marangatu TV)",
      "duration": "4:24",
      "tag": "대표 찬양"
    },
    {
      "videoId": "IJ8FWR1VKlM",
      "title": "[악보&찬양] '하나님의 약속'   김석균 曲, 김정석시와그림찬양",
      "channel": "흰구름머무는곳",
      "duration": "4:34",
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
      "videoId": "GQZepNyky6E",
      "title": "[가사비디오] 하나님의 은혜 by 소리엘",
      "channel": "Beecompany 비컴퍼니",
      "duration": "5:27",
      "tag": "대표 찬양"
    },
    {
      "videoId": "rQtCYGcezKY",
      "title": "CCM_하나님의 은혜MR  (편곡_천은진)",
      "channel": "만금진",
      "duration": "3:36",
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
      "videoId": "ohOBn1gmCdE",
      "title": "[은혜찬송 78장] 하늘의 해와 달들아 | 가사 포함 | 온 세상 찬양",
      "channel": "엘림찬양",
      "duration": "2:46",
      "tag": "대표 찬양"
    },
    {
      "videoId": "E72vjQM0GZc",
      "title": "[주일예배찬양] 하늘의 해와 달들아/piano/ccm/worship",
      "channel": "손가락찬양",
      "duration": "4:28",
      "tag": "워십·라이브"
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
      "videoId": "3_koW7QHNkI",
      "title": "하나님은 너를 지키시는 자 / 정성실 / 피아노 찬양 / 가사",
      "channel": "Hymntasia",
      "duration": "2:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "dDq_KTIgpoQ",
      "title": "[PPT 악보 & CCM] 하나님은 너를 지키시는 자  -꿈이 있는 자유",
      "channel": "찬양하라 내 영혼아",
      "duration": "2:56",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "3abFTNUw1t4",
      "title": "#예배를 위한 CCM 반주&연주곡집 #하나님은 너를 지키시는 자 #예배 연주를 위한 피아노 2단 악보",
      "channel": "음악세계",
      "duration": "2:03",
      "tag": "반주·MR"
    }
  ],
  "99-1": [
    {
      "videoId": "LvbdzBHBPpo",
      "title": "하늘에 계신 우리 아버지ㅣ#예배찬양ㅣ거룩히 여김을 받기 마땅하신 우리의 창조주 하나님",
      "channel": "Table of Worship",
      "duration": "3:59",
      "tag": "워십·라이브"
    },
    {
      "videoId": "xQatZjybkPg",
      "title": "주기도문 (부제 / 하늘에 계신 우리 아버지)",
      "channel": "하나님을 찬양하는 용 (AI WORSHIP)",
      "duration": "3:48",
      "tag": "워십·라이브"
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
      "videoId": "ArP4DSFJAXE",
      "title": "하늘을 바라보라  주님의솜씨   #ccm #은혜찬양",
      "channel": "NURIMTV",
      "duration": "5:04",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ROfipIKcR0I",
      "title": "[예수드림] 복음성가 - 하늘을 바라보라(AR)",
      "channel": "YesuDream CCMON",
      "duration": "4:15",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "nqHWMjDn1Sk",
      "title": "[예수드림] 복음성가 - 하늘을 바라보라(MR)",
      "channel": "YesuDream CCMON",
      "duration": "4:34",
      "tag": "반주·MR"
    }
  ],
  "99-3": [
    {
      "videoId": "7mkcpAHbWtI",
      "title": "[PPT 악보 & CCM] 하늘 위에 주님밖에  God is the strength of my heart - 제이어스 (J US)",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:06",
      "tag": "워십·라이브"
    },
    {
      "videoId": "9xaCoINuxrY",
      "title": "[찬양가사] 제이어스 (J-Us) - 하늘 위에 주님밖에",
      "channel": "CksDid 찬양 플레이리스트",
      "duration": "4:08",
      "tag": "워십·라이브"
    },
    {
      "videoId": "PCirjvljMOg",
      "title": "하늘 위에 주님밖에 mr / ccm mr / 마커스 / 마커스워십",
      "channel": "달달한기타~",
      "duration": "3:31",
      "tag": "반주·MR"
    }
  ],
  "99-4": [
    {
      "videoId": "YaYp35twYPw",
      "title": "시편프로젝트] psalm 46 하나님은 우리의 피난처가 되시며 (사, 곡 하스데반) 피아노 커버 | CCM 찬양 피아노",
      "channel": "Harpiano",
      "duration": "3:08",
      "tag": "대표 찬양"
    },
    {
      "videoId": "s0U3zbkk9bY",
      "title": "하나님은 우리의 피난처가 되시며 PPT(찬양동영상)",
      "channel": "남양주수동은혜교회",
      "duration": "4:47",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "8KLfCwzako4",
      "title": "[예수드림] 복음성가 - 하나님은 우리의 피난처(MR)",
      "channel": "YesuDream CCMON",
      "duration": "2:48",
      "tag": "반주·MR"
    }
  ],
  "100-1": [
    {
      "videoId": "fCtYBRer3lU",
      "title": "[PPT 악보 & CCM] 하나님의 부르심 -손경민 김정희",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:22",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ZYBXMSwBwtI",
      "title": "[찬양] 강인선 - 하나님의 부르심 (원곡 : F.I.A WORSHIP)｜#갓쏭 #hymn #CCM #찬양 #더가스펠",
      "channel": "갓쏭 God's Song",
      "duration": "5:18",
      "tag": "워십·라이브"
    },
    {
      "videoId": "ODa0HfEZVMk",
      "title": "하나님의 부르심(손경민) - 피아노MR | G key | ccm반주",
      "channel": "플로예나 floyena",
      "duration": "4:36",
      "tag": "반주·MR"
    }
  ],
  "100-2": [
    {
      "videoId": "Ev2TTHgBW1A",
      "title": "[찬양] 강인선 - 하나님의 세계 (원곡 : 홍이삭)｜#갓쏭 #hymn #CCM #찬양 #더가스펠 #홍이삭 #하나님의세계",
      "channel": "갓쏭 God's Song",
      "duration": "4:54",
      "tag": "대표 찬양"
    },
    {
      "videoId": "UEN9VPF_52c",
      "title": "[PPT악보&CCM]하나님의 세계-홍이삭",
      "channel": "찬양하라 내 영혼아",
      "duration": "3:56",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "dz7IdVAZWis",
      "title": "[CCM반주] 하나님의 세계 MR | Lyric Video | 패이스워십 | FAITH WORSHIP",
      "channel": "FAITH WORSHIP",
      "duration": "3:15",
      "tag": "반주·MR"
    }
  ],
  "100-3": [
    {
      "videoId": "D-lSeG9E5r0",
      "title": "[PPT 악보 & CCM] 주는 나의 (하나님이시여)  -소리엘",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:19",
      "tag": "대표 찬양"
    },
    {
      "videoId": "6HgSGdjucs8",
      "title": "[복음송] 하나님이시여 – 소리엘 (가사 & 악보 포함)",
      "channel": "Key One Choi",
      "duration": "4:14",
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
      "videoId": "esDnIaAp2NE",
      "title": "[PPT 악보 & CCM] 한사람(시대마다 하나님은) - 손경민, 김정희",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "qCwZLg2LdTE",
      "title": "2025년1월12일 주일예배 성가대 찬양ㅣ한 사람 (손경민 곡)ㅣ베를린선한목자교회",
      "channel": "베를린 선한목자교회- BERLIN SEONHAN MOGZA",
      "duration": "4:49",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "PnlMDEp2fH4",
      "title": "[러빔피아노] 한사람 (아이자야 씩스티원) 피아노 연주법 / 악보 / MR",
      "channel": "러빔 Luvim ccm",
      "duration": "4:29",
      "tag": "반주·MR"
    }
  ],
  "101-1": [
    {
      "videoId": "2ICQdh3it30",
      "title": "[예수드림] 복음성가 - 항해자",
      "channel": "YesuDream CCMON",
      "duration": "5:22",
      "tag": "대표 찬양"
    },
    {
      "videoId": "DsLGxTFLl4Y",
      "title": "\"항해자\" (복음성가) -  F코드, 가사, 악보, 영상 앰알",
      "channel": "마랑가뚜TV(marangatu TV)",
      "duration": "5:18",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "cXakxHsPZmY",
      "title": "[비디오악보] 항해자 - 복음성가, C키용 반주",
      "channel": "악보, 반주는 오카리나마을",
      "duration": "5:24",
      "tag": "반주·MR"
    }
  ],
  "101-2": [
    {
      "videoId": "Kfa0wKiBiAg",
      "title": "해 뜨는데부터 (D key)....CCM 복음성가 alto saxophone 앨토색소폰 악보 AR. MR. 은혜로운 찬양",
      "channel": "백현미 meeTV",
      "duration": "2:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "hoajeWVV-A0",
      "title": "(Praise the Lord) 해 뜨는데 부터 #5 (1881, 가사자막) [배목새벽복음성가]",
      "channel": "달려라33 부광bmh1123",
      "duration": "2:21",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "r3LHKp8POso",
      "title": "[예수드림] 복음성가 - 해 뜨는데 부터(MR)",
      "channel": "YesuDream CCMON",
      "duration": "2:25",
      "tag": "반주·MR"
    }
  ],
  "101-3": [
    {
      "videoId": "afX03_kGLiY",
      "title": "행복 - 손경민 (예배찬양/찬양영상/예배PPT/CCM)",
      "channel": "만능아빠",
      "duration": "4:15",
      "tag": "대표 찬양"
    },
    {
      "videoId": "HsfKN-hOfWY",
      "title": "[PPT 악보 & CCM] 행복 -아이빅밴드 IBIG BAND, 지선 JI SUN(손경민 작사/작곡)",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:47",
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
      "videoId": "BWHszwsTrGE",
      "title": "[PPT 악보 & CCM] 하나님의 어린양 (보라 세상 죄를 지고 가는)-예수전도단",
      "channel": "찬양하라 내 영혼아",
      "duration": "4:13",
      "tag": "대표 찬양"
    },
    {
      "videoId": "YQxh13BCT1U",
      "title": "하나님의 어린 양 / 쉽고 은혜로운 찬양 2집",
      "channel": "미완성뮤직(미완성출판사)",
      "duration": "2:56",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "WUeg6XYePgA",
      "title": "[사순절/고난찬양]하나님의 어린양 피아노 반주 MR & 악보(D, E, F key) [Amazing Piano]",
      "channel": "어메이징피아노",
      "duration": "4:17",
      "tag": "반주·MR"
    }
  ],
  "102-1": [
    {
      "videoId": "J22K6aXeGGE",
      "title": "할렐루야 찬양 예수",
      "channel": "Gloria TV",
      "duration": "3:12",
      "tag": "대표 찬양"
    },
    {
      "videoId": "CqaCff1wA24",
      "title": "[유빌라테 48집] 02. 김수진 - 할렐루야 예수님 찬양 Alto (MIDI)",
      "channel": "유빌라테 TV",
      "duration": "2:58",
      "tag": "은혜 찬양"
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
      "videoId": "0MkwKJHG1fI",
      "title": "[예수드림] 복음성가 - 할렐루야 전능하신 주께서(AR)",
      "channel": "YesuDream CCMON",
      "duration": "0:56",
      "tag": "대표 찬양"
    },
    {
      "videoId": "nO40dp95g3g",
      "title": "옹기장이 라이브워십-할렐루야 전능하신 주께서 다스리네&우리 함께 기뻐해",
      "channel": "옹기장이선교단 Official",
      "duration": "6:33",
      "tag": "워십·라이브"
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
      "videoId": "KggBI5YbcWc",
      "title": "[샬롬 My Dear] 희망의 노래_어노인팅 Ver.MR (가사포함)",
      "channel": "Shalom My Dear 샬롬마이디어",
      "duration": "4:35",
      "tag": "워십·라이브"
    },
    {
      "videoId": "gur3NIF1AzI",
      "title": "[악보&찬양]  '희망의 노래'   (한재호, 김민영 曲, 어노인팅)",
      "channel": "흰구름머무는곳",
      "duration": "4:26",
      "tag": "워십·라이브"
    },
    {
      "videoId": "svYjoQ7Sbpg",
      "title": "희망의 노래(어노인팅 Ver.) / 저는 연주할 때 이런 식으로 분석해요! / CCM 일렉기타, 예배 기타반주 따라하기",
      "channel": "모두의 기타리스트",
      "duration": "4:17",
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
