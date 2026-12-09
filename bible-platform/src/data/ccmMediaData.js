// 복음성가 382곡 유튜브 실매칭 데이터 & 하이브리드 미디어 유틸리티
// - 모든 videoId는 실제 YouTube 검색 + oEmbed 재생/임베드 검증을 통과한 항목입니다.
// - 자체 음원(Cloudflare R2/MP3/M4A) 및 추가 유튜브 링크는 Firestore bulletins/ccmLibrary/items 에서 실시간 병합됩니다.

export const CCM_YOUTUBE_LINKS = {
  "41": [
    {
      "videoId": "bMsUqOo_9Uw",
      "title": "새 하늘, 새 땅, 새 천년 - 하나님의 사람들 2집 Pour Outㅣ막그릇 선교사(목사) / 하나님의 사람들",
      "channel": "하나님의 사람들ㅣ생명의 행진 / LIFE MARCH",
      "duration": "5:21",
      "tag": "대표 찬양"
    },
    {
      "videoId": "iDnjP2_s_2w",
      "title": "[악보 찬양] 마라나타 (새하늘 새땅 새천년)",
      "channel": "남교회 MasanNamChurch",
      "duration": "5:13",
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
      "videoId": "Myn9fYlbYE4",
      "title": "은혜아니면 I Could Not Do Without Thy Grace / 로마연합교회",
      "channel": "Rome Korean Church로마연합교회",
      "duration": "4:45",
      "tag": "대표 찬양"
    },
    {
      "videoId": "efaOfUYd7Yo",
      "title": "은혜 아니면 - 조성은 | cover by Gina (Kor/ Eng Sub)",
      "channel": "Gina",
      "duration": "5:07",
      "tag": "은혜 찬양"
    }
  ],
  "1-1": [
    {
      "videoId": "mPT-ZywZHvE",
      "title": "[CCM 커버] 가장 빛난 별 -Cover by Sound of PRAISE",
      "channel": "사오프 Sound of PRAISE",
      "duration": "4:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ezf5RgsM3gI",
      "title": "히즈윌 2집 '가장 빛난 별' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "4:05",
      "tag": "은혜 찬양"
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
      "videoId": "yE2UlYdngHw",
      "title": "감사로 제사 드리는 자가 I 조이풀(한소망교회)",
      "channel": "한미소",
      "duration": "4:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "32qW4jJ6lKI",
      "title": "(찬양) 감사로 제사를",
      "channel": "리버사이드워십",
      "duration": "3:39",
      "tag": "워십·라이브"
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
      "videoId": "GciS7_5ARiw",
      "title": "워.리.커 in DAEGU | 감사함으로 | With Thanks",
      "channel": "워.리.커_워십리더 커뮤니티",
      "duration": "3:27",
      "tag": "대표 찬양"
    },
    {
      "videoId": "jm_fUziwymg",
      "title": "감사함으로 - 심종호 인도 | 마커스워십 | With thanks",
      "channel": "MARKERS WORSHIP",
      "duration": "5:36",
      "tag": "워십·라이브"
    }
  ],
  "2-1": [
    {
      "videoId": "tSI6S1EeIrU",
      "title": "걸어오라",
      "channel": "Poetry & Paintings - Topic",
      "duration": "6:56",
      "tag": "대표 찬양"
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
      "videoId": "sjMXX5j9h8w",
      "title": "왜 나를 깊은 어둠 속에 홀로 두시는지 | 가수 류지광 🎵 광야를 지나며 | CGNTV SOON CGN 컬처클립",
      "channel": "CGN SOON",
      "duration": "4:51",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Qvhcu7Eqr60",
      "title": "[CCM](반주)광야를 지나며 - 히즈윌 3집 (가사) HISWILL (MR)",
      "channel": "PRAISE G",
      "duration": "4:55",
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
      "videoId": "Egz2-QkabV8",
      "title": "디사이플스 라이브 7집 - 그 길 따라",
      "channel": "E-COVE MINISTRY",
      "duration": "5:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "6F_06yycgTo",
      "title": "Lord's Singer | 김윤진&정용환 - 그 길 따라 (Along the Way)",
      "channel": "Lord's Singer 김윤진",
      "duration": "7:26",
      "tag": "은혜 찬양"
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
      "videoId": "da5hayUBtTE",
      "title": "[러빔픽송] 그 얘기 들어봤니 (히즈윌) by. 러빔 | 크리스마스찬양",
      "channel": "러빔 Luvim ccm",
      "duration": "3:45",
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
      "videoId": "dZw3m4ysVsY",
      "title": "그 은혜로만_HisWill.wmv",
      "channel": "Daniel Kwon",
      "duration": "4:28",
      "tag": "대표 찬양"
    }
  ],
  "4-1": [
    {
      "videoId": "G0CYgSDYBBI",
      "title": "그가 내 안에 Christ In Me | 제이어스 J-US | Live Worship [Love Never Fails]",
      "channel": "J-US Ministry",
      "duration": "5:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "CylsVVMXWgA",
      "title": "[BTC 2021] 그가 내 안에 Christ in me | 제이어스 J-US",
      "channel": "J-US Ministry",
      "duration": "6:00",
      "tag": "워십·라이브"
    }
  ],
  "4-2": [
    {
      "videoId": "2kJ38fGuHSc",
      "title": "그럼에도 불구하고  by 시와그림 \" Despite All\" (ENG SUB)",
      "channel": "Beecompany 비컴퍼니",
      "duration": "5:17",
      "tag": "대표 찬양"
    },
    {
      "videoId": "PI9cv9J9DW0",
      "title": "그럼에도 불구하고 / DESPITE ALL - 피아워십",
      "channel": "F.I.A",
      "duration": "6:24",
      "tag": "워십·라이브"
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
      "videoId": "DtC1remjCCg",
      "title": "07 그 사랑이 내려와 (Official) | 어노인팅 11집",
      "channel": "ANOINTING",
      "duration": "11:09",
      "tag": "대표 찬양"
    },
    {
      "videoId": "NZveAvXMm3E",
      "title": "그 사랑이 내려와 by 오은",
      "channel": "Beecompany 비컴퍼니",
      "duration": "5:31",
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
      "videoId": "NS4kPhApDUs",
      "title": "[그리아니하실지라도] 감사 위에 감사 - To.Ministry (투미니스트리) (Ori.민호기)",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "3:30",
      "tag": "대표 찬양"
    },
    {
      "videoId": "9FCfYTLT8mg",
      "title": "그리 아니하실지라도 | 인사이드아웃",
      "channel": "만나워십",
      "duration": "3:17",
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
      "videoId": "n2eR1txsEng",
      "title": "그의 생각 by 김대환",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Xiy8Ling714",
      "title": "하나님은 너를 지키시는 자, 그의 생각 - 마커스워십 | 소진영 인도 | The Lord is your protector, His thoughts",
      "channel": "MARKERS WORSHIP",
      "duration": "6:07",
      "tag": "워십·라이브"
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
      "videoId": "0Eq3R4P_NdQ",
      "title": "꽃들도 - 소진영 인도 | 마커스워십 | 花も",
      "channel": "MARKERS WORSHIP",
      "duration": "6:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "o8Xb9YY3Ui4",
      "title": "꽃들도 (이곳에 생명샘 솟아나) 花も Yim Hane 임하네 선교사 (Produced by 이권희)",
      "channel": "Hi music 이권희",
      "duration": "5:17",
      "tag": "은혜 찬양"
    }
  ],
  "6-1": [
    {
      "videoId": "5TCmdeI3Bhs",
      "title": "나 오직 주님만을 by 시와그림",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "uSfKFiP1tn0",
      "title": "나 오직 주님만을 by 시와그림",
      "channel": "Beecompany 비컴퍼니",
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
      "videoId": "YSZXsRo9PsQ",
      "title": "나는 행복해요 / 이명옥 사모",
      "channel": "오직예수찬양마을",
      "duration": "5:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "JamUqET8RNI",
      "title": "[작곡스토리] 나는 행복해요 - 김석균",
      "channel": "김석균목사와 함께",
      "duration": "4:24",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "zi5uCy_sn3M",
      "title": "나는 행복해요 MR",
      "channel": "QUE Box",
      "duration": "3:19",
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
      "videoId": "GrB_B_aaXfE",
      "title": "[골방라이브] 짐니(JIMNI) - 나는 알아요",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "5:15",
      "tag": "대표 찬양"
    },
    {
      "videoId": "HITtlJvPRmk",
      "title": "[MV] 나는 알아요 (You Are Always There) | 내일을여는모임 LIVE by. 브라운워십 (BROWNWORSHIP)",
      "channel": "브라운워십BrownWorship Official",
      "duration": "5:48",
      "tag": "워십·라이브"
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
      "videoId": "s1eVuPRfRDc",
      "title": "나 주의 믿음 갖고 (I Just Keep Trusting The Lord) - Lael Worship 라엘워십 / 예배자 채널",
      "channel": "예배자 채널",
      "duration": "4:03",
      "tag": "대표 찬양"
    },
    {
      "videoId": "vEXTbhZFxDI",
      "title": "[주안의 찬양] 나 주의 믿음 갖고 + 나를 사랑하는 주님",
      "channel": "주안장로교회",
      "duration": "5:29",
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
      "videoId": "HHupVXtnjRs",
      "title": "06_나는 예배자입니다 / 소원 (Official Lyrics) | 어노인팅예배캠프2016",
      "channel": "ANOINTING",
      "duration": "7:36",
      "tag": "대표 찬양"
    },
    {
      "videoId": "L5N4hMbtas8",
      "title": "나는 예배자입니다 / 예배합니다 I Am Here to Worship / I will worship You | 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "6:01",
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
      "videoId": "ZXgdoPEpJtc",
      "title": "나를 받으옵소서 - 박종호. vol 2",
      "channel": "박종호 TV",
      "duration": "4:40",
      "tag": "대표 찬양"
    },
    {
      "videoId": "PB3JRDIKkyQ",
      "title": "[생활성가] 나를 받으옵소서(박종호)",
      "channel": "기도를 켜다 | Light a Prayer",
      "duration": "4:41",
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
      "videoId": "sqWCbWqEEGQ",
      "title": "나로부터 시작되리 It Will Start Right From Me | 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "4:00",
      "tag": "대표 찬양"
    },
    {
      "videoId": "-zwwaaCr7I4",
      "title": "F.I.A LIVE WORSHIP - 나로부터 시작되리 (피아버전) / LET IT BEGIN WITH ME (FIA.ver)",
      "channel": "F.I.A",
      "duration": "4:40",
      "tag": "워십·라이브"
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
      "videoId": "1N-diW0SMWM",
      "title": "나의 가는길 by 조현주",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:00",
      "tag": "대표 찬양"
    },
    {
      "videoId": "xhNv3oWvhj4",
      "title": "[골방라이브] 김상진 - 나의가는길 (God will make a way)",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "3:47",
      "tag": "워십·라이브"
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
      "videoId": "0zd4Wv5aBbA",
      "title": "#7 나보다 나를 잘 아시는 주님 (시편139편 ) -  Lord who knows me better than me ( Psalm 139)",
      "channel": "WORSHIP ALWAYS",
      "duration": "3:36",
      "tag": "대표 찬양"
    },
    {
      "videoId": "G6zgTh03NQE",
      "title": "[악보&찬양] '시편 139편 나보다 나를 잘 아시는 주님'   주민정 曲, 이고운 찬양",
      "channel": "흰구름머무는곳",
      "duration": "4:12",
      "tag": "은혜 찬양"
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
      "videoId": "meSgxAy3RbY",
      "title": "내구주예수님 (Shout To The Lord)  - 디사이플스 목요찬양예배 (DISCIPLES WORSHIP)",
      "channel": "My Worship",
      "duration": "6:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "v5Vdc-YR4DI",
      "title": "내 구주 예수님(Shout to the Lord) - POD Worship 이소리 간사 인도",
      "channel": "POD CHURCH(Parade of David)",
      "duration": "7:33",
      "tag": "워십·라이브"
    }
  ],
  "9-1": [
    {
      "videoId": "T4xUlJhmoEU",
      "title": "[골방라이브] 김상진 - 나 무엇과도 주님을 바꾸지 않으리",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "3:55",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Bhs9t-pP_44",
      "title": "마커스워십 - 나 무엇과도 주님을 (심종호 인도) Heart and soul",
      "channel": "MARKERS WORSHIP",
      "duration": "5:09",
      "tag": "워십·라이브"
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
      "videoId": "2yQKZnSBQBA",
      "title": "[처음과 나중] Track1_나의 눈 열어(Open My Eyes) / 예수전도단 서울화요모임",
      "channel": "예수전도단 화요모임 YWAM Worship Korea",
      "duration": "8:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ZbYU4_Qw77w",
      "title": "나의 눈 열어 Open My Eyes [Live at TLMW]",
      "channel": "Team Luke Worship [팀룩워십]",
      "duration": "5:01",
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
      "videoId": "sxmvTLUd--U",
      "title": "나의 백성이 Heal Our Land | 제이어스 J-US | Live Worship [The Beginning]",
      "channel": "J-US Ministry",
      "duration": "7:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "sBdF0JdbpU4",
      "title": "[골방라이브] 김상진 - 나의 백성이(Heal our land)",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "6:09",
      "tag": "워십·라이브"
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
      "videoId": "1cwXdz6HeBE",
      "title": "#10 주를 바라며 구한 모든 것 (나의 삶의 결이) - Everything you asked for (My life)",
      "channel": "WORSHIP ALWAYS",
      "duration": "4:19",
      "tag": "워십·라이브"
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
      "videoId": "Z3jhcpz9S2E",
      "title": "[시편 찬양] 오직 주만이_나의 영혼이 잠잠히_송정미_시편 62, 63편",
      "channel": "곰소니의 자료 맛집",
      "duration": "5:13",
      "tag": "대표 찬양"
    },
    {
      "videoId": "9P10OV1EXkQ",
      "title": "나의 영혼이 잠잠히(오직 주만이) | Truly my soul waiteth upon God (covered by Family Worship)",
      "channel": "패밀리워십 Family Worship",
      "duration": "6:02",
      "tag": "워십·라이브"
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
      "videoId": "7U6n-xgn8U8",
      "title": "나의 왕 나의 주 My King My Lord | 제이어스 J-US | Live Worship [The Beginning]",
      "channel": "J-US Ministry",
      "duration": "4:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "aNbOnUW6UHU",
      "title": "나의 왕 나의 주 My King My Lord | 제이어스 J-US | Official Lyric Video [The Beginning]",
      "channel": "J-US Ministry",
      "duration": "4:30",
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
      "videoId": "euDpQ-oXq1g",
      "title": "나를 통하여 by 노상신",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:54",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ZqXFKeTvFak",
      "title": "지금 서 있는 이곳에서 - 나를 통하여 (소명 OST)",
      "channel": "Samuel Lee",
      "duration": "4:22",
      "tag": "은혜 찬양"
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
      "videoId": "KhaUtwhQIf8",
      "title": "난 예수가 좋다오 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "--m2duml_eI",
      "title": "F.I.A LIVE WORSHIP - 난 예수가 좋다오 (피아버전) / YES, I LIKE MY JESUS (FIA.ver)",
      "channel": "F.I.A",
      "duration": "4:05",
      "tag": "워십·라이브"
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
      "videoId": "yotfz6mIABc",
      "title": "마커스(Markers) - 날 향한 계획",
      "channel": "JIN CHAE",
      "duration": "6:38",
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
      "videoId": "2qIUfDyGKfA",
      "title": "날 향한 계획(마커스워십, 김준영 사/임선호 곡) 건반연주 by 천정아",
      "channel": "천정아 Jeongah Keys",
      "duration": "7:03",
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
      "videoId": "V-No-RVDZMY",
      "title": "날 사랑하는 이/예수 사랑하심은 The one who loves me so/Jesus loves me | 제이어스 | Live Worship [Love Never Fails]",
      "channel": "J-US Ministry",
      "duration": "5:47",
      "tag": "대표 찬양"
    },
    {
      "videoId": "A_drAemgpYc",
      "title": "예수 사랑하심은 | Jesus Loves Me | \" THE GOSPEL \"(Part 2. 날 사랑하신 복음)",
      "channel": "아이자야씩스티원 Isaiah6tyOne",
      "duration": "6:32",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "7X9BURp702g",
      "title": "[찬송가 MR] 찬송가 예배 밴드 편곡 l 563장⎪예수사랑하심은 Jesus loves me⎪Inst⎪피아노 | 악보 [CHOCHOPIANO)",
      "channel": "초초피아노",
      "duration": "2:47",
      "tag": "반주·MR"
    }
  ],
  "12-3": [
    {
      "videoId": "UJpAaodT6Qg",
      "title": "마커스워십 - 낮은 자의 하나님 | 나의 가장 낮은 마음 (소진영 인도)",
      "channel": "MARKERS WORSHIP",
      "duration": "4:36",
      "tag": "대표 찬양"
    },
    {
      "videoId": "wphhsg7D5rM",
      "title": "낮은자의 하나님(나의 가장 낮은 마음) 모두의 마블 Ver. | 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "3:01",
      "tag": "워십·라이브"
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
      "videoId": "5ayJA3_N05s",
      "title": "내 갈급함 | 삶의 예배 | 아이자야 LIVE worship | \" THE MISSION \"(Part 3. 다시, 선교의 삶으로)",
      "channel": "아이자야씩스티원 Isaiah6tyOne",
      "duration": "4:36",
      "tag": "대표 찬양"
    },
    {
      "videoId": "UyYy3ZDWAKs",
      "title": "내 갈급함 I can not fill it with my hunger (covered by Family Worship)",
      "channel": "패밀리워십 Family Worship",
      "duration": "5:00",
      "tag": "워십·라이브"
    }
  ],
  "13-1": [
    {
      "videoId": "QD3ex76mnWQ",
      "title": "[온누리워십] 주께 가까이 날 이끄소서, 내 손을 주께 높이 듭니다",
      "channel": "온누리워십",
      "duration": "5:25",
      "tag": "대표 찬양"
    },
    {
      "videoId": "NdqFMwigp0g",
      "title": "[정규] REMAKE Vol.1 - 01. 내 손을 주께 높이 듭니다 (Official Music Video)",
      "channel": "FAITH WORSHIP",
      "duration": "4:11",
      "tag": "워십·라이브"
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
      "videoId": "gHhG9RKkw4s",
      "title": "내영이주를  - 프뉴마 워십 #3",
      "channel": "Pneuma Worship",
      "duration": "2:32",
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
      "videoId": "Pvw38de2cJE",
      "title": "내 영이 주를 찬양합니다 (셔플 Shuffle) - 헤븐피아노 실전 반주악보 2집 수록곡/ CCM 피아노 반주 악보",
      "channel": "헤븐피아노_HeavenPiano",
      "duration": "1:10",
      "tag": "반주·MR"
    }
  ],
  "13-3": [
    {
      "videoId": "LXftytyuGkg",
      "title": "12 내가 예수를 못 박았습니다 (Official) | 어노인팅예배캠프2018",
      "channel": "ANOINTING",
      "duration": "11:43",
      "tag": "대표 찬양"
    },
    {
      "videoId": "nnD6DkTqcO0",
      "title": "사순절 고난주간 찬양 | 내가 예수를 못 박았습니다  | To. Ministry (투 미니스트리)  | Official Video",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "5:26",
      "tag": "은혜 찬양"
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
      "videoId": "4DtPvPpEq5c",
      "title": "내가 주인 삼은 by 조수아",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "hLTuM4B_jOI",
      "title": "#22 내가 주인 삼은 모든 것 내려 놓고 내 주 되신 주 앞에 나가 -  I lay down everything I have made my master.",
      "channel": "WORSHIP ALWAYS",
      "duration": "4:24",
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
      "videoId": "lFRZiW0Cg1s",
      "title": "내려놓음 by 박상규",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:34",
      "tag": "대표 찬양"
    },
    {
      "videoId": "xJBVIO0Gpgk",
      "title": "CCM - \"내려놓음\" (Put down) Song 이윤화 (자막) (Produced by 이권희)",
      "channel": "Hi music 이권희",
      "duration": "4:32",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "KSt61PDp3DA",
      "title": "내려놓음 _ 피아노반주 mr (나를 버리고 그의 길을 가는 것)",
      "channel": "worship song (ccm) _ white piano",
      "duration": "2:05",
      "tag": "반주·MR"
    }
  ],
  "14-3": [
    {
      "videoId": "0cKTlQpb5eY",
      "title": "내면 가장 치열한 전쟁터 - 시와그림",
      "channel": "포도원교회",
      "duration": "4:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "dpZP6X4KV2Y",
      "title": "내면가장치열한전쟁터-시와그림",
      "channel": "JENNY JANG (JJ)",
      "duration": "4:41",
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
      "videoId": "v5Vdc-YR4DI",
      "title": "내 구주 예수님(Shout to the Lord) - POD Worship 이소리 간사 인도",
      "channel": "POD CHURCH(Parade of David)",
      "duration": "7:33",
      "tag": "대표 찬양"
    },
    {
      "videoId": "7zbJ3LkuS74",
      "title": "[나비워십 찬양 HD] 내 구주 예수님",
      "channel": "NaviWorship 나비워십",
      "duration": "9:01",
      "tag": "워십·라이브"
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
      "videoId": "RtJjs-hdGAw",
      "title": "너무 멀리 왔나요-소향 Too Far from You",
      "channel": "고형원의노래공방 SongStudio KOH",
      "duration": "4:45",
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
      "videoId": "Ge41y3GSoL0",
      "title": "높이 계신 주께 Lord, Most High | 제이어스 J-US | Live Worship [The Beginning]",
      "channel": "J-US Ministry",
      "duration": "3:54",
      "tag": "대표 찬양"
    },
    {
      "videoId": "QwaqtN6yfps",
      "title": "높이 계신 주께 Lord, Most High | 제이어스 J-US",
      "channel": "J-US Ministry",
      "duration": "4:21",
      "tag": "워십·라이브"
    }
  ],
  "16-2": [
    {
      "videoId": "DutFzRvp8aw",
      "title": "눈물로 대신한 마음",
      "channel": "이성철",
      "duration": "4:40",
      "tag": "대표 찬양"
    },
    {
      "videoId": "E86IryOzKNA",
      "title": "[악보&찬양]  '눈물로 대신 한 마음'  (조영준 曲, 시와 그림)",
      "channel": "흰구름머무는곳",
      "duration": "4:35",
      "tag": "은혜 찬양"
    }
  ],
  "16-3": [
    {
      "videoId": "mK3F-gbcbok",
      "title": "- 다시한번(2020version) (LIVE) E-COVE MINISTRY LIVE WORSHIP 2ND -",
      "channel": "E-COVE MINISTRY",
      "duration": "6:50",
      "tag": "대표 찬양"
    },
    {
      "videoId": "oqt2Hm3yuBk",
      "title": "다시 한번 / 디사이플스 라이브 6집",
      "channel": "E-COVE MINISTRY",
      "duration": "5:38",
      "tag": "워십·라이브"
    }
  ],
  "16-4": [
    {
      "videoId": "0G_Yrj7dZCw",
      "title": "다 지나가리라",
      "channel": "이성철",
      "duration": "5:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "eAkupM2oGiw",
      "title": "[CCM]다 지나가리라 - 히즈윌 2집 (가사) HISWILL",
      "channel": "PRAISE G",
      "duration": "5:02",
      "tag": "은혜 찬양"
    }
  ],
  "17-1": [
    {
      "videoId": "ssxjTPCRjq4",
      "title": "다 와서 주 영광을 보며 by 옹기장이",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:12",
      "tag": "대표 찬양"
    },
    {
      "videoId": "oELSpRXwPCA",
      "title": "다 와서 주 영광을 보며 (Come and see)",
      "channel": "The Potter - Topic",
      "duration": "4:12",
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
      "videoId": "og9YWNK4yvs",
      "title": "다 와서 찬양해(전하세 예수 6집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "3:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "MPB4xsJ0aK4",
      "title": "[가사첨부] 다와서 찬양해 - 예배한국 (가사첨부, 찬양, CCM)",
      "channel": "ONLY BY GRACE",
      "duration": "3:44",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "bafICvH1Bdg",
      "title": "다와서 찬양해 - 악보영상 Arr. by Julia & Eugene",
      "channel": "Julia & Eugene 의 CCM 반주 TV",
      "duration": "2:38",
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
      "videoId": "SdXINZZLm10",
      "title": "마커스워십 - 다윗의 노래 (심종호 인도) David's song",
      "channel": "MARKERS WORSHIP",
      "duration": "4:57",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Bcz2qSp_9A0",
      "title": "다윗의 노래, 마커스 / piano cover",
      "channel": "다미 KIMDAMI",
      "duration": "3:09",
      "tag": "반주·MR"
    }
  ],
  "17-4": [
    {
      "videoId": "Jjari-kYmog",
      "title": "담대하라 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:24",
      "tag": "대표 찬양"
    },
    {
      "videoId": "dNXHH9jqB0I",
      "title": "담대하라(다윗과 요나단)",
      "channel": "Simon Kang",
      "duration": "3:31",
      "tag": "은혜 찬양"
    }
  ],
  "18-1": [
    {
      "videoId": "atcE5IQXG9g",
      "title": "17.09.10_ 당신 참 바보 같군요",
      "channel": "한주창",
      "duration": "2:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "NSGMAKXwHm8",
      "title": "당신 참 바보같군요 (히즈윌) - 2019 민들레 합창제",
      "channel": "민들레학교 Dandelion Community School",
      "duration": "3:30",
      "tag": "은혜 찬양"
    }
  ],
  "18-2": [
    {
      "videoId": "nDYBOpD0EyE",
      "title": "하늘의 축복 (당신을 기뻐하는) - 가온누리 워십",
      "channel": "Gaonnuri worship",
      "duration": "2:01",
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
      "videoId": "jpZFyj2DAYQ",
      "title": "하늘의 축복 (당신을 기뻐하는 하나님) (미가엘복음성가반주 구.2165장)",
      "channel": "찬양소리 Gospel",
      "duration": "1:26",
      "tag": "반주·MR"
    }
  ],
  "18-3": [
    {
      "videoId": "NvAx-2fMCu8",
      "title": "당신을 지으신 하나님의 기쁨(by 조수아).wmv",
      "channel": "Yoonkyung",
      "duration": "4:29",
      "tag": "대표 찬양"
    }
  ],
  "18-4": [
    {
      "videoId": "gmBEmEny65Y",
      "title": "당신을 향한 노래 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:12",
      "tag": "대표 찬양"
    },
    {
      "videoId": "mptvPg1nBhQ",
      "title": "[사랑과 축복을 담아] 아주 먼 옛날 - To. Ministry 투 미니스트리",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "5:02",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "08JlvU-V9ZQ",
      "title": "[찬양MR] 당신을 향한 노래",
      "channel": "윤슬의 찬양MR",
      "duration": "3:53",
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
      "videoId": "pv0dVmha4bU",
      "title": "대단한 믿음 없어도 (His love leads me) _ 마커스 워십 (Markers) 일렉",
      "channel": "HISPLAN",
      "duration": "2:00",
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
      "videoId": "j4SFer95MBw",
      "title": "동행 4부 성가합창 - 손경민 성가음반",
      "channel": "손경민성가음반 Soli Deo gloria",
      "duration": "3:19",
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
      "videoId": "b77uuUJLtcY",
      "title": "[청소년 찬양] 들어보겠니 - cover by. 청송패밀리",
      "channel": "호프채널코리아 프레이즈_ HC Korea Praise",
      "duration": "3:30",
      "tag": "대표 찬양"
    }
  ],
  "20-1": [
    {
      "videoId": "2XPWXRIg4Ig",
      "title": "들어오라 지성소로 오라 (Feat. 김명선) | 영광의 주님 찬양하세 | 죄에서 자유를 얻게함은 | Worship Conference | BORN ZEAL",
      "channel": "아이자야씩스티원 Isaiah6tyOne",
      "duration": "10:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "4f3Ng1VeDMU",
      "title": "들어오라 지성소로 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:15",
      "tag": "은혜 찬양"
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
      "videoId": "q273A0QfGQ8",
      "title": "들어주소서 by 전진옥",
      "channel": "비컴TV",
      "duration": "3:21",
      "tag": "대표 찬양"
    },
    {
      "videoId": "dIKg3Oc9dbs",
      "title": "내기도 들어주소서",
      "channel": "강수정 - Topic",
      "duration": "5:31",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "pULEpw_NO9U",
      "title": "들어주소서(MR)",
      "channel": "아주좋은찬양",
      "duration": "2:35",
      "tag": "반주·MR"
    }
  ],
  "20-3": [
    {
      "videoId": "AHOozD28V_o",
      "title": "또하나의 열매를 바라시며 by 조수아",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:27",
      "tag": "대표 찬양"
    },
    {
      "videoId": "QndpcfaQXZ0",
      "title": "[찬양] 강인선 - 또 하나의 열매를 바라시며｜작곡 : 설경욱｜갓쏭｜쏭스튜디오｜ccm",
      "channel": "갓쏭 God's Song",
      "duration": "4:44",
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
      "videoId": "h62MbicYhMk",
      "title": "때를 얻든지 못 얻든지 - 주리",
      "channel": "that’s life",
      "duration": "4:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "nk4nQvFOLQQ",
      "title": "때를 얻든지 못 얻든지(주리)",
      "channel": "트리니티티비",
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
      "videoId": "O75vck-C4zk",
      "title": "마지막 날에 | 브리지임팩트 프레이즈 | Bridge impact Praise",
      "channel": "브리지임팩트 프레이즈",
      "duration": "4:32",
      "tag": "대표 찬양"
    },
    {
      "videoId": "JGbex6FOVfk",
      "title": "[가사첨부] 마지막 날에 - 예수전도단 (가사첨부, 찬양, CCM)",
      "channel": "ONLY BY GRACE",
      "duration": "5:42",
      "tag": "워십·라이브"
    }
  ],
  "21-3": [
    {
      "videoId": "j_tls3O4l4I",
      "title": "마라나타 (주예수여어서오시옵소서) - 심형진 전도사 @얼바인온누리교회 (전 예수전도단 캠퍼스워십/화요모임)",
      "channel": "My Worship",
      "duration": "7:10",
      "tag": "대표 찬양"
    },
    {
      "videoId": "xhGwENJWoXY",
      "title": "Maranatha Come Lord Jesus {마라나타 주 예수여 어서오시옵소서}",
      "channel": "Ellen Noh",
      "duration": "6:04",
      "tag": "은혜 찬양"
    }
  ],
  "21-4": [
    {
      "videoId": "uQtwUeuQ-3s",
      "title": "다시 복음 앞에 (많은 이들 말하고) 찬양커버🌿Korean praise cover/ccm cover",
      "channel": "집사의찬양",
      "duration": "4:19",
      "tag": "대표 찬양"
    },
    {
      "videoId": "rpNEJuPSo0A",
      "title": "다시 복음 앞에(많은 이들 말하고) | 181104 한밭제일교회 주일 청년부 예배",
      "channel": "조의현집사TV",
      "duration": "5:51",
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
      "videoId": "ujzXVF7jQqc",
      "title": "자유 주신 주 (매일 매일) | Lord, Set Me Free | 2026 Isaiah6tyOne Conference | Solus Christus: 예수 그리스도",
      "channel": "아이자야씩스티원 Isaiah6tyOne",
      "duration": "4:57",
      "tag": "대표 찬양"
    },
    {
      "videoId": "2l9vG8aJ1YE",
      "title": "매일매일 Every Single Day | 제이어스 J-US (KOR/ENG)",
      "channel": "J-US Ministry",
      "duration": "2:35",
      "tag": "워십·라이브"
    },
    {
      "videoId": "qSgbKJOcRhU",
      "title": "[TJ노래방] 매일매일기다려 - 우리동네음악대장 / TJ Karaoke",
      "channel": "TJ노래방 공식 유튜브채널",
      "duration": "3:41",
      "tag": "반주·MR"
    }
  ],
  "22-2": [
    {
      "videoId": "Qnz9ipvpsNs",
      "title": "WELOVE | 멈출 수 없네 (with 심형진 목사)",
      "channel": "WELOVE CREATIVE TEAM",
      "duration": "5:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "NsW8TucYmIs",
      "title": "멈출 수 없네",
      "channel": "Release - Topic",
      "duration": "4:45",
      "tag": "은혜 찬양"
    }
  ],
  "22-3": [
    {
      "videoId": "2q3WsQ3Xups",
      "title": "멈출 수 없는 사랑 by 찬양인도자학교",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:58",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Yk0hYsmz_d0",
      "title": "멈출 수 없는 사랑",
      "channel": "찬양인도자학교 - Topic",
      "duration": "5:00",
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
      "videoId": "jG4Qv4ORHNs",
      "title": "메마른 우리마음",
      "channel": "이성철",
      "duration": "6:34",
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
      "videoId": "UrAUQCOt01E",
      "title": "모든 민족과 방언들 가운데 | Hallelujah to The Lamb | THE GRACE | OPEN WORSHIP",
      "channel": "아이자야씩스티원 Isaiah6tyOne",
      "duration": "6:59",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Z4SFqlbCjoI",
      "title": "모든 민족과 방언들 가운데 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "5:01",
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
      "videoId": "SL7ZNJcTSrw",
      "title": "모든 민족에게 by 김대환",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "5BiPii_uKdQ",
      "title": "14 모든 민족에게 (Official Lyrics) | 어노인팅 7집",
      "channel": "ANOINTING",
      "duration": "5:01",
      "tag": "워십·라이브"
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
      "videoId": "PlTLOqOmcBk",
      "title": "37 모든 영광 존귀 능력을 주께 / 베이스",
      "channel": "미완성뮤직(미완성출판사)",
      "duration": "2:34",
      "tag": "은혜 찬양"
    }
  ],
  "24-3": [
    {
      "videoId": "ele4YXY84lY",
      "title": "05 목마른 사슴이 (Official Video) ㅣ 어노인팅예배캠프2022 #Chapter1",
      "channel": "ANOINTING",
      "duration": "7:52",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Vjvzg7DOWCE",
      "title": "05 목마른 사슴이 (Lyrics Video) ㅣ 어노인팅예배캠프2022 #Chapter1",
      "channel": "ANOINTING",
      "duration": "7:50",
      "tag": "워십·라이브"
    }
  ],
  "24-4": [
    {
      "videoId": "RgCL9lzSWoM",
      "title": "[WLC2010_DVD] 01 목마른 자들 (Official)",
      "channel": "ANOINTING",
      "duration": "5:58",
      "tag": "대표 찬양"
    },
    {
      "videoId": "-vLwfcuGnks",
      "title": "목마른 자들 All Who Are Thirsty - [뉴 크리에이션 워십 2017 스튜디오 음반 프로젝트]",
      "channel": "뉴 크리에이션 워십New Creation Worship",
      "duration": "4:57",
      "tag": "워십·라이브"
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
      "videoId": "Hi1qgxPCr4c",
      "title": "물 가운데 지날 때에도 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:19",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Cq2lmoaFa3w",
      "title": "물 가운데 지날 때에도",
      "channel": "정유성 - Topic",
      "duration": "5:35",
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
      "videoId": "9-EzcNipR-U",
      "title": "#126 세상 모든 민족이 구원을 얻기까지 (물이 바다 덮음 같이) - Until all the nations of the world are saved",
      "channel": "WORSHIP ALWAYS",
      "duration": "5:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "jZG7FZiQRlc",
      "title": "물이 바다 덮음 같이 As the Water Cover the Sea | 제이어스 J-US | Overflow2024 (KOR/ENG)",
      "channel": "J-US Ministry",
      "duration": "5:40",
      "tag": "워십·라이브"
    }
  ],
  "25-4": [
    {
      "videoId": "_dp8oF70e8M",
      "title": "그리스도의 계절 (민족의 가슴마다) - 만나교회",
      "channel": "만나워십",
      "duration": "5:22",
      "tag": "대표 찬양"
    },
    {
      "videoId": "cttEJs_GrU8",
      "title": "대구 대흥교회 | 그리스도의 계절(민족의 가슴마다) + 주의 나라 세우소서 ㅣ 제자비전 아카데미 특송 [4K]",
      "channel": "대구 대흥교회",
      "duration": "7:00",
      "tag": "은혜 찬양"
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
      "videoId": "tXi3FktiUTQ",
      "title": "믿는다면",
      "channel": "이성철",
      "duration": "4:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "rDnYdfU4oSI",
      "title": "믿는다면",
      "channel": "김경진",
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
      "videoId": "FkX2rpGlJhA",
      "title": "[살아내는 믿음] 믿음과 삶 - To.Ministry (투미니스트리)",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "5:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "MvKU9TvgXf8",
      "title": "마커스워십 - 믿음과 삶 (심종호 인도) Faith and Life",
      "channel": "MARKERS WORSHIP",
      "duration": "5:37",
      "tag": "워십·라이브"
    },
    {
      "videoId": "T9iXrPOyszg",
      "title": "[셀루랄라] 믿음과 삶 MR / G key",
      "channel": "셀루랄라",
      "duration": "4:16",
      "tag": "반주·MR"
    }
  ],
  "26-3": [
    {
      "videoId": "nHh6JZ0GAkc",
      "title": "믿음의 가정 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:10",
      "tag": "대표 찬양"
    },
    {
      "videoId": "6X7WtBrW8YE",
      "title": "믿음의가정",
      "channel": "Kim Myoung Shik - Topic",
      "duration": "3:29",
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
      "videoId": "hXv1WVigC7U",
      "title": "믿음이 없이는 | 박하루 박하니 박하린",
      "channel": "박하대디 워쉽",
      "duration": "4:26",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Y0Uiss0-ukc",
      "title": "히즈윌 5집 '믿음이 없이는' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "4:16",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "dUbRIPT8fP4",
      "title": "[MR] 믿음이 없이는 | 가사 영상(Lyric Video)",
      "channel": "RAMP W",
      "duration": "4:16",
      "tag": "반주·MR"
    }
  ],
  "27-1": [
    {
      "videoId": "6LsDZGpGbz8",
      "title": "믿음의 세대",
      "channel": "리조이스 Rejoice",
      "duration": "3:29",
      "tag": "대표 찬양"
    },
    {
      "videoId": "28YJ0ss7-54",
      "title": "국제윙윙스쿨_믿음의 세대",
      "channel": "CCMHUB Official",
      "duration": "3:19",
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
      "videoId": "8oKEDZhzdJ8",
      "title": "밀알 The Wheat",
      "channel": "천관웅 Cheon Kwan Woong - Topic",
      "duration": "6:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "L2QueVJKGRY",
      "title": "밀알 - 천관웅 (공식 가사 비디오) [OFFICIAL LYRIC VIDEO]",
      "channel": "[OFFICIAL] 천관웅 CHEON KWAN WOONG",
      "duration": "6:01",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "xfdd25mMh0Q",
      "title": "밀알  / piano cover",
      "channel": "다미 KIMDAMI",
      "duration": "2:41",
      "tag": "반주·MR"
    }
  ],
  "27-3": [
    {
      "videoId": "spp3CTyn3NM",
      "title": "바다같은 주의 사랑 - 예수전도단 캠퍼스워십 7집",
      "channel": "큐리",
      "duration": "6:26",
      "tag": "대표 찬양"
    },
    {
      "videoId": "kaoxvIVrY_4",
      "title": "예수전도단 - 바다같은 주의 사랑 (Here Is Love)",
      "channel": "Kworship onandon",
      "duration": "6:35",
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
      "videoId": "jZG7FZiQRlc",
      "title": "물이 바다 덮음 같이 As the Water Cover the Sea | 제이어스 J-US | Overflow2024 (KOR/ENG)",
      "channel": "J-US Ministry",
      "duration": "5:40",
      "tag": "대표 찬양"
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
      "videoId": "HfCXt73keDI",
      "title": "[러빔라디오] 바람을 따라서 - 시와그림  (114번째 신청곡) by. 러빔",
      "channel": "러빔 Luvim ccm",
      "duration": "3:32",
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
      "videoId": "wYhs5zH5nuI",
      "title": "[나비워십] 바람처럼 불처럼",
      "channel": "NaviWorship 나비워십",
      "duration": "8:43",
      "tag": "대표 찬양"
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
      "videoId": "3f3-s8tynE0",
      "title": "바다에 뜨는 별_최용덕",
      "channel": "장항진 목사의 소금창고",
      "duration": "5:29",
      "tag": "대표 찬양"
    },
    {
      "videoId": "eve9_u0QN08",
      "title": "부셔져야하리 바다에뜨는별",
      "channel": "조명현",
      "duration": "5:44",
      "tag": "은혜 찬양"
    }
  ],
  "29-3": [
    {
      "videoId": "6KsPT_1I8EU",
      "title": "조준모 (JunMo Cho) - 보리떡 다섯개 물고기 두마리 (Fish and Bread)",
      "channel": "조준모 (JunMo Cho)",
      "duration": "5:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "wAB1sFqcROw",
      "title": "송정미 - 보리떡 다섯개 물고기 두 마리 [Official Audio]",
      "channel": "송정미 songjungmee Official",
      "duration": "3:06",
      "tag": "은혜 찬양"
    }
  ],
  "29-4": [
    {
      "videoId": "opCAoa0Bce8",
      "title": "베드로의 고백 + 주가 보이신 생명의 길 (피아버전)  / PETER’S CONFESSION (FIA.ver) - 피아워십",
      "channel": "F.I.A",
      "duration": "9:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "5x4rf_XGquI",
      "title": "[At The Basement] 베드로의 고백 Peter’s Confession (ENG SUBS)",
      "channel": "Team Luke Worship [팀룩워십]",
      "duration": "4:03",
      "tag": "워십·라이브"
    }
  ],
  "30-1": [
    {
      "videoId": "xi6fmxoVTe8",
      "title": "보혈을 지나 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "5:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "XM5B6j4EY1Q",
      "title": "[골방라이브] 김상진 - 보혈을 지나( passing through the blood) COVER",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "4:26",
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
      "videoId": "SF0Rj0R15gE",
      "title": "볼찌어다 by 김지현, 김기석 (1990)",
      "channel": "CCM Magazine",
      "duration": "3:57",
      "tag": "대표 찬양"
    },
    {
      "videoId": "MRqrJ0RVq38",
      "title": "볼찌어다 - 김지현, 김지석 [김지현]",
      "channel": "GoodFriendChurch",
      "duration": "4:23",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "E6lK-aH9el0",
      "title": "[윤슬찬양] 볼찌어다",
      "channel": "윤슬의 찬양MR",
      "duration": "4:10",
      "tag": "반주·MR"
    }
  ],
  "30-4": [
    {
      "videoId": "zOiQiRbP_eg",
      "title": "부르신 곳에서 by 조수아",
      "channel": "Beecompany 비컴퍼니",
      "duration": "5:07",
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
      "videoId": "TK_42FATj5U",
      "title": "부르신 곳에서 - 간주 일렉 솔로 MR (E, bpm=62) 10분 연속 재생 In the Place You Have Called - EG Backing Track",
      "channel": "Worship Solo",
      "duration": "10:24",
      "tag": "반주·MR"
    }
  ],
  "31-1": [
    {
      "videoId": "AcraOerUKi0",
      "title": "부르심 - Song 주리 (JuRi) [The Call] Produced by 이권희",
      "channel": "Hi music 이권희",
      "duration": "5:13",
      "tag": "대표 찬양"
    },
    {
      "videoId": "2DNIne6E0uk",
      "title": "부르심 (feat.주리) - 성령2",
      "channel": "붉은심장",
      "duration": "5:16",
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
      "videoId": "aPFx6M1Ts3M",
      "title": "불을 내려주소서 (피아버전) / GIVE ME YOUR FIRE (FIA.ver) - 피아워십",
      "channel": "F.I.A",
      "duration": "4:32",
      "tag": "워십·라이브"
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
      "videoId": "GJ4cYvjgwvg",
      "title": "불어오소서 by 시와그림",
      "channel": "Beecompany 비컴퍼니",
      "duration": "6:07",
      "tag": "대표 찬양"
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
      "videoId": "MFmCYzDaKD8",
      "title": "부흥 2000 (오소서 진리의 성령님) + 여호와의 소리가 (Live)ㅣ예수전도단 화요모임",
      "channel": "예수전도단 화요모임 YWAM Worship Korea",
      "duration": "10:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "tVILDCbyoFY",
      "title": "[타오르게 하소서] 부흥 2000 (오소서 진리의 성령님) - To. Ministry 투 미니스트리",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "5:09",
      "tag": "은혜 찬양"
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
      "videoId": "Gz2fH4huRMc",
      "title": "주님 당신은 사랑의 빛(비추소서)(전하세 예수 6집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "4:56",
      "tag": "대표 찬양"
    },
    {
      "videoId": "CSL_f-sW01c",
      "title": "[PK] 비추소서 (주님당신은사랑의빛) Shine, Jesus, Shine -Promise Keepers Worship Dance (praise and worship songs)",
      "channel": "PKdance장광우(CCD,CCM,Worship)",
      "duration": "4:55",
      "tag": "워십·라이브"
    }
  ],
  "32-3": [
    {
      "videoId": "uGkQimNYVC8",
      "title": "12 빛 되신 주 (Official Lyrics) | 어노인팅 2집",
      "channel": "ANOINTING",
      "duration": "5:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "2PMQ4pdxXKw",
      "title": "[예수전도단 화요모임] 빛 되신 주 HERE I AM TO WORSHIP",
      "channel": "예수전도단 화요모임 YWAM Worship Korea",
      "duration": "9:46",
      "tag": "워십·라이브"
    },
    {
      "videoId": "CaXlAlbBPe8",
      "title": "빛 되신 주 + 예수 예수 예수 | Here I Am to Worship + Jesus Jesus | 시온의대로 Worship - Elijah Han, 최혜진(Jinny Choi)",
      "channel": "Road to Zion 시온의 대로",
      "duration": "11:37",
      "tag": "반주·MR"
    }
  ],
  "32-4": [
    {
      "videoId": "Z9SscP4UGc0",
      "title": "[악보&찬양] '주 예수 나의 당신이여' (빛이 없어도)  김석균 曲, 김덕자 찬양",
      "channel": "흰구름머무는곳",
      "duration": "4:13",
      "tag": "대표 찬양"
    },
    {
      "videoId": "SVq0eRnxggY",
      "title": "주 예수 나의 당신이여 (빛이 없어도) [청춘찬양단]",
      "channel": "청춘찬양단",
      "duration": "5:18",
      "tag": "은혜 찬양"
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
      "videoId": "rnVX8djP1c8",
      "title": "빛으로 부르신 (주님이 우리를) (미가엘복음성가반주 구.1770장)",
      "channel": "찬양소리 Gospel",
      "duration": "1:34",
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
      "videoId": "NofJgBcYoHw",
      "title": "히즈윌 2집 '사람을 살리는 어부' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "4:39",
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
      "videoId": "tOAh8OHFxYM",
      "title": "히즈윌 '사랑 그 좁은 길'｜다음세움 찬양콘서트",
      "channel": "CBSJOY",
      "duration": "3:52",
      "tag": "대표 찬양"
    },
    {
      "videoId": "pHq5SOBr4Qk",
      "title": "[악보&찬양] '사랑 그 좁은 길'   장진숙 曲, 히즈윌 찬양",
      "channel": "흰구름머무는곳",
      "duration": "3:49",
      "tag": "은혜 찬양"
    }
  ],
  "33-4": [
    {
      "videoId": "9LU_rz3N_VQ",
      "title": "사랑의 종소리(주께 두 손 모아 비나니) - 알토(음성녹음)",
      "channel": "알토쟁이",
      "duration": "3:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "oXQGdLjwQr0",
      "title": "사랑의 종소리// 노래(손영진 윤형주)작사.곡(김석균) 성구(고전13:13)",
      "channel": " Eshel's Song (에셀 쉼터)",
      "duration": "4:14",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "ck5RaxNr1Z8",
      "title": "사랑의 종소리 MR",
      "channel": "QUE Box",
      "duration": "4:26",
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
      "videoId": "QYk-oeM3tck",
      "title": "조찬미 - 사랑엔 거짓이 없나니(염평안 사,곡) Official Music Video",
      "channel": "HISKINGDOM MUSIC Official",
      "duration": "2:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "6tnoiQwvjPw",
      "title": "사랑엔 거짓이 없나니",
      "channel": "Cho ChanMee - Topic",
      "duration": "2:42",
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
      "videoId": "XOwfnixUssw",
      "title": "사랑이 오셨네 Love Came Down",
      "channel": "심형진 Hyungjin Sim - Topic",
      "duration": "7:42",
      "tag": "대표 찬양"
    },
    {
      "videoId": "2hmAJ92ZChU",
      "title": "사랑이 오셨네 | Love Came Down | 악보문의 | stonegatemusic.ca@gmail.com",
      "channel": "Stonegate Music 스톤게이트 뮤직",
      "duration": "7:41",
      "tag": "은혜 찬양"
    }
  ],
  "35-1": [
    {
      "videoId": "AjPWXJDlkEk",
      "title": "사랑의 기 높이 들고 PPT 찬양동영상(전하세 예수 7집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "2:29",
      "tag": "대표 찬양"
    },
    {
      "videoId": "vuYo32K3k0k",
      "title": "사랑의 기 높이 들고",
      "channel": "ANM - Topic",
      "duration": "2:35",
      "tag": "은혜 찬양"
    }
  ],
  "35-2": [
    {
      "videoId": "mRHCl-kDITU",
      "title": "사랑의 노래 되리",
      "channel": "마커스워십 Markers Worship - Topic",
      "duration": "5:31",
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
      "videoId": "I5_p4cfRCWA",
      "title": "사랑의 노래 드리네 by 조혜리",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:26",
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
      "videoId": "ajmsw4vytzc",
      "title": "[악보&찬양] '사랑의 송가(천사의 말을 하는 사람도)'   디나 베니테즈曲, 혜은이 찬양",
      "channel": "흰구름머무는곳",
      "duration": "5:09",
      "tag": "대표 찬양"
    },
    {
      "videoId": "feUpzReBqVE",
      "title": "천사의 말을 하는 사람도(은혜찬송가 171장) 사랑의 송가",
      "channel": "하늘 소망",
      "duration": "4:09",
      "tag": "은혜 찬양"
    }
  ],
  "36-1": [
    {
      "videoId": "YEsN_vXDQh0",
      "title": "사랑의 열매 가사 - 마커스 - CCM",
      "channel": "Ludia Lee",
      "duration": "2:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "kSGLyYv6PnE",
      "title": "사랑의 열매",
      "channel": "마커스워십 Markers Worship - Topic",
      "duration": "2:39",
      "tag": "워십·라이브"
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
      "videoId": "Q2NpAPUJuSw",
      "title": "[CCM]사랑하는 자여 - 소리엘 7집",
      "channel": "PRAISE G",
      "duration": "4:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "zNRee6gd4sA",
      "title": "[❣일상 속 한 곡 찬양❣] 사랑하는 자여 네 영혼이 | My Love, as if your soul were well | 옹기장이, 글로리아중창단",
      "channel": "abbapraise 아바프레이즈",
      "duration": "5:20",
      "tag": "은혜 찬양"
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
      "videoId": "9Eg5lOBhdb0",
      "title": "주의 사랑을 입어 / 사랑합니다 나의 예수님 | 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "5:40",
      "tag": "대표 찬양"
    },
    {
      "videoId": "wvZ_szBPaJ8",
      "title": "사랑합니다 나의 예수님 by 조수아",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:28",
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
      "videoId": "sUCgPE8IjAI",
      "title": "사랑하는 나의 아버지 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:04",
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
      "videoId": "AM-c1nk7s4w",
      "title": "I Love You Lord / What A Beautiful Name(Hillsong) | 사랑해요 목소리 높여 / 그 이름 아름답도다 - 예람워십 | 수련회찬양",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "7:24",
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
      "videoId": "hGORXVRGpdA",
      "title": "사랑해요 아름다운 이름 The Beautiful Name I Love",
      "channel": "The Potter - Topic",
      "duration": "5:26",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Pi5_jKrILN8",
      "title": "사랑해요아름다운이름 예수그리스도_옹기장이",
      "channel": "Bennie (배은희)",
      "duration": "5:25",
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
      "videoId": "QVVB0p5QfFc",
      "title": "사막에 샘이 넘쳐 흐르리라",
      "channel": "Various Artists - Topic",
      "duration": "2:07",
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
      "videoId": "Tm3sYvhA-FA",
      "title": "사명 by 김대환 & 클래식콰이어",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:43",
      "tag": "대표 찬양"
    },
    {
      "videoId": "TrDGzqubODA",
      "title": "/CCM/생활성가/ 사명 - 4부 합창 (Cover by 노래해주리🎵)",
      "channel": "노래해주리 JooriSong",
      "duration": "4:33",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "2pVRJVgqq4Q",
      "title": "[찬양MR] 사명",
      "channel": "윤슬의 찬양MR",
      "duration": "4:07",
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
      "videoId": "L-DyKJUcfHo",
      "title": "사명 이권희곡 안산시립합창단 Mission Lee Kwon-Hee Ansan City Choir",
      "channel": "bpmcpg",
      "duration": "4:07",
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
      "videoId": "ZxEY1p_KlUs",
      "title": "박종호 - 사슴이 시냇물을 (Psalm 42)",
      "channel": "Paul Sohn",
      "duration": "5:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "mVTm1ogg0ss",
      "title": "사슴이 시냇물을 - 박종호 vol.9",
      "channel": "박종호 TV",
      "duration": "5:05",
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
      "videoId": "8wIUUuFwqPE",
      "title": "[나비워십] 살아계신 주 (주 하나님 독생자 예수) (Eng Sub)",
      "channel": "NaviWorship 나비워십",
      "duration": "7:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Hm8s2eh9YIM",
      "title": "주 하나님 독생자 예수 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:04",
      "tag": "은혜 찬양"
    }
  ],
  "40-2": [
    {
      "videoId": "gU4do32SrLg",
      "title": "[CCM]삶으로 - 히즈윌 4집 (가사) HISWILL",
      "channel": "PRAISE G",
      "duration": "4:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "wTSKqEs4K5w",
      "title": "히즈윌 4집 '삶으로' (가사)",
      "channel": "히즈윌 HisWill Official",
      "duration": "4:41",
      "tag": "은혜 찬양"
    }
  ],
  "40-3": [
    {
      "videoId": "c1GrpnXa98k",
      "title": "새 영을 부어주소서 - 하나님의 사람들 2집 Pour Out ㅣ 막그릇 선교사(목사) / 하나님의 사람들",
      "channel": "하나님의 사람들ㅣ생명의 행진 / LIFE MARCH",
      "duration": "6:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "pM3Wv8HY3nQ",
      "title": "[악보&찬양]  '새 영을 부어 주소서'  (하나님의 사람들)",
      "channel": "흰구름머무는곳",
      "duration": "5:54",
      "tag": "은혜 찬양"
    }
  ],
  "40-4": [
    {
      "videoId": "6C77mg0SlPM",
      "title": "새로운 계명을 The New Commandment | 제이어스 J-US | Live Worship [Love Never Fails]",
      "channel": "J-US Ministry",
      "duration": "6:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "VcMdE64VX5c",
      "title": "새로운 계명을 The New Commandment | 제이어스 J-US | Official Lyric Video [Love Never Fails]",
      "channel": "J-US Ministry",
      "duration": "4:08",
      "tag": "워십·라이브"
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
      "videoId": "XnVrTOVfnAY",
      "title": "생명 주께 있네 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:28",
      "tag": "은혜 찬양"
    }
  ],
  "42-2": [
    {
      "videoId": "y_v9I7tnJLA",
      "title": "그 길, 그 진리, 그 생명의 빛 The Way, the Truth, the Light of Life",
      "channel": "World Missions Convention",
      "duration": "4:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "2j55LSg3SJI",
      "title": "생명의 빛 (The Light of Life) English Lyric",
      "channel": "Heavenly Pop",
      "duration": "3:54",
      "tag": "은혜 찬양"
    }
  ],
  "42-3": [
    {
      "videoId": "tkToHUcwod4",
      "title": "마커스 - 생명의 주님, 방기",
      "channel": "TLiW",
      "duration": "5:19",
      "tag": "대표 찬양"
    },
    {
      "videoId": "prMaWb1JYvM",
      "title": "생명의 주님 - 마커스워십 | 곽현승 인도 | The Lord of Life | F Key",
      "channel": "MARKERS WORSHIP",
      "duration": "5:26",
      "tag": "워십·라이브"
    }
  ],
  "42-4": [
    {
      "videoId": "Q-iIt4RvsHg",
      "title": "선교사 - 마커스워십 | 소진영 인도 | The missionary",
      "channel": "MARKERS WORSHIP",
      "duration": "6:55",
      "tag": "대표 찬양"
    },
    {
      "videoId": "BiYXwfbr0js",
      "title": "선교사 -마커스워십 | 소진영 인도 | The missionary",
      "channel": "MARKERS WORSHIP",
      "duration": "5:33",
      "tag": "워십·라이브"
    }
  ],
  "44-1": [
    {
      "videoId": "e6jS8cmERPI",
      "title": "선하신목자 조수아(Shepherd of my soul)",
      "channel": "주님과 로맨스(Romans)",
      "duration": "3:45",
      "tag": "대표 찬양"
    },
    {
      "videoId": "4zR5G3egE5o",
      "title": "선하신 목자 - 마커스워십 | 소진영 인도 | Shepherd of my soul",
      "channel": "MARKERS WORSHIP",
      "duration": "5:12",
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
      "videoId": "I_qSx2URLKc",
      "title": "선한 능력으로 Von guten Mächten | 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "4:59",
      "tag": "워십·라이브"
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
      "videoId": "6TnEXyNl6s8",
      "title": "성령이여 임하소서 by 김지훈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:27",
      "tag": "대표 찬양"
    },
    {
      "videoId": "F4EV0_yRbdg",
      "title": "성령이여 임하소서 / HOLY SPIRIT, COME TO THIS PLACE - 피아워십",
      "channel": "F.I.A",
      "duration": "3:31",
      "tag": "워십·라이브"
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
      "videoId": "HZ14cVdJeBE",
      "title": "성령이여 내 영혼을 / 마커스워십 예배실황 / 이천 사, 곡 by 천정아",
      "channel": "천정아 Jeongah Keys",
      "duration": "5:56",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Ea04-dNHU5s",
      "title": "성령이여 내 영혼을 | YKDC | OPEN WORSHIP",
      "channel": "아이자야씩스티원 Isaiah6tyOne",
      "duration": "5:18",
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
      "videoId": "f-6MGZJqLOg",
      "title": "그때 그 무리들이 / 정일헌(丁一憲, Ilhun Jung)",
      "channel": "SCENT OF CHRIST",
      "duration": "3:47",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ZNTCIM1m0AI",
      "title": "그 때 그 무리들이 (세개의 못)",
      "channel": "녹산교회",
      "duration": "4:34",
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
      "videoId": "nrp8M2k48Gw",
      "title": "[새찬송가] 447장 이 세상 끝날까지",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:28",
      "tag": "대표 찬양"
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
    }
  ],
  "46-2": [
    {
      "videoId": "YR_HvBd3FlQ",
      "title": "세상이 당신을 모른다 하여도 by 박상규",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:30",
      "tag": "대표 찬양"
    },
    {
      "videoId": "SrlG99pNFZI",
      "title": "세상이당신을모른다하여도 - 예수전도단 화요모임 (윤주형 목사님) YWAM Worship",
      "channel": "My Worship",
      "duration": "6:35",
      "tag": "워십·라이브"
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
      "videoId": "Du44I5hSMyQ",
      "title": "소리 높여 Lift Up Your Voice | 제이어스 J-US | New Song Project",
      "channel": "J-US Ministry",
      "duration": "3:51",
      "tag": "대표 찬양"
    },
    {
      "videoId": "7wC70AsWgiM",
      "title": "소리 높여 Lift up your voice | 제이어스 J-US | Live Worship [Born Again]",
      "channel": "J-US Ministry",
      "duration": "4:01",
      "tag": "워십·라이브"
    }
  ],
  "47-1": [
    {
      "videoId": "WbfWboDgLvM",
      "title": "소명-지선",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:24",
      "tag": "대표 찬양"
    },
    {
      "videoId": "nZOUChJH6xo",
      "title": "CCM \"소명\" - 내가 살아도 주를 위해 Song 향기로운나무",
      "channel": "Hi music 이권희",
      "duration": "4:03",
      "tag": "은혜 찬양"
    }
  ],
  "47-2": [
    {
      "videoId": "SMf_zyeCgcE",
      "title": "소원의 항구 by 시와 그림",
      "channel": "찬양나라Praise Country",
      "duration": "4:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "bASk-ACrepo",
      "title": "소원의 항구 (String Version) by 못된 연필",
      "channel": "S Han",
      "duration": "4:55",
      "tag": "은혜 찬양"
    }
  ],
  "47-3": [
    {
      "videoId": "d4cwlVQaQ-I",
      "title": "소원(One Thing) - 전은주 [어노인팅]",
      "channel": "100만 크리스천이 사랑하는 CCM 전문채널",
      "duration": "4:50",
      "tag": "대표 찬양"
    },
    {
      "videoId": "frrKB7OZFE4",
      "title": "주님 내가 주의 장막을 사모합니다 | 찬양사역자 전은주 🎵소원 | CGNTV SOON CGN 컬처클립",
      "channel": "CGN SOON",
      "duration": "4:19",
      "tag": "은혜 찬양"
    }
  ],
  "48-1": [
    {
      "videoId": "Yj1ZgwFPVfk",
      "title": "소중한 꿈",
      "channel": "Release - Topic",
      "duration": "2:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "kmK2Y-Kf9h0",
      "title": "소중한 꿈 by Various Artists",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:22",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "8saPR75VOrc",
      "title": "소중한 꿈 (Instrumental)",
      "channel": "Release - Topic",
      "duration": "2:01",
      "tag": "반주·MR"
    }
  ],
  "48-2": [
    {
      "videoId": "Ya7CgwBIXYk",
      "title": "[악보&찬양] '손을 높이 들고 주를 찬양'   어노인팅 찬양",
      "channel": "흰구름머무는곳",
      "duration": "2:29",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ot19K3qhFuw",
      "title": "손을 높이들고 주를 찬양 (인도; 윤주형 목사)",
      "channel": "TIMS",
      "duration": "2:24",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "9IELo8a4WTM",
      "title": "\"손을 높이 들고(Praise Him on the Trumpet)\" The Drummer CCM - Drums MR.(대전 더드러머 드럼스쿨 박준용 대표)",
      "channel": "The Drummer Drumschool [박준용]",
      "duration": "3:01",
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
      "videoId": "RJcyHXdzMpU",
      "title": "알리- 송축해 내 영혼(10,000 Reasons)ㅣ #GOLDY #골디 #ccm",
      "channel": "골디 스튜디오 / GOLDY STUDIO",
      "duration": "4:43",
      "tag": "대표 찬양"
    },
    {
      "videoId": "IToU4fzyIBo",
      "title": "[만유의 주재] Track07_송축해 내 영혼(10,000 REASONS) / 예수전도단 서울화요모임",
      "channel": "예수전도단 화요모임 YWAM Worship Korea",
      "duration": "6:42",
      "tag": "워십·라이브"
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
      "videoId": "vXTHeygFWuE",
      "title": "순례자의 길 (찬양 다윗과 요나단)",
      "channel": "sang woo Lee",
      "duration": "4:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "jigPQ1tY9C4",
      "title": "[악보&찬양] '순례자의 길'   신현배 曲, 김덕자 찬양드림",
      "channel": "흰구름머무는곳",
      "duration": "5:18",
      "tag": "은혜 찬양"
    }
  ],
  "49-4": [
    {
      "videoId": "IaawEW8ZiA8",
      "title": "쉼터 [소리엘 4집]",
      "channel": "찬양 24",
      "duration": "4:15",
      "tag": "대표 찬양"
    },
    {
      "videoId": "9nx--iLPKjY",
      "title": "[CCM Album] 소리엘 20주년 베스트 (SORIEL BEST)  - 쉼터 Shelter｜소리엘 ｜찬양음악｜Inspirationalㅣ찬송가ㅣ묵상기도ㅣ가정예배음악",
      "channel": "카이오스 - 빅밴드 은혜로운 CCM",
      "duration": "4:20",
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
      "videoId": "60ZaOG82_B4",
      "title": "「시선 / 예수전도단」 *covered by 달밤찬양🌙",
      "channel": "달밤찬양",
      "duration": "2:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "7tN-Fuaa_MQ",
      "title": "예수전도단 - 시선",
      "channel": "Kworship onandon",
      "duration": "9:30",
      "tag": "워십·라이브"
    }
  ],
  "50-4": [
    {
      "videoId": "RodsZguc5OI",
      "title": "시편 8편 | 커피소년&제이레빗 혜선 | 부부천재",
      "channel": "부부천재",
      "duration": "3:44",
      "tag": "대표 찬양"
    },
    {
      "videoId": "l9p8esuT5uI",
      "title": "시편 8편   (여호와 우리 주여)-최덕신 곡 -박종호와 친구들 Concert",
      "channel": "박종호 TV",
      "duration": "5:01",
      "tag": "은혜 찬양"
    }
  ],
  "51-1": [
    {
      "videoId": "r2swfLMvBAE",
      "title": "시편 19편(내 입술의 말과) by 옹기장이",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:56",
      "tag": "대표 찬양"
    },
    {
      "videoId": "6DJxuu0jAqY",
      "title": "시편 19편-내 입술의 말과 (PSALM 19)",
      "channel": "The Potter - Topic",
      "duration": "3:57",
      "tag": "은혜 찬양"
    }
  ],
  "51-2": [
    {
      "videoId": "xoQ3DCGv9-I",
      "title": "[악보&찬양]  '아침에 주의 인자하심을시편92편'   (이유정 曲, 마커스)",
      "channel": "흰구름머무는곳",
      "duration": "6:26",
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
      "videoId": "muIMP1V-j7k",
      "title": "시편 23편 - 박종호",
      "channel": "예수 친구",
      "duration": "4:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "HNCtg1uit7Y",
      "title": "시편 23편 여호와는 나의 목자니 (시편23편) - 나무엔",
      "channel": "나무엔",
      "duration": "4:10",
      "tag": "은혜 찬양"
    }
  ],
  "52-1": [
    {
      "videoId": "lGY29tCwcSw",
      "title": "시편 118편(주는 나의 하나님이시라) Psalm 118(Lord, You are my God) | 제이어스 J-US | Live Worship [BREAKTHROUGH]",
      "channel": "J-US Ministry",
      "duration": "4:59",
      "tag": "대표 찬양"
    },
    {
      "videoId": "jBb4Oqljpsc",
      "title": "시편 118편(주는 나의 하나님이시라) Psalm 118(Lord, You are my God) | 제이어스 J-US | Online Worship",
      "channel": "J-US Ministry",
      "duration": "5:11",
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
      "videoId": "0VWF9GkoJbQ",
      "title": "[골방라이브] 짐니 - 신실하게 진실하게",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "5:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "wJT6JfSf3SM",
      "title": "마커스워십 - 신실하게 진실하게 (소진영 인도)",
      "channel": "MARKERS WORSHIP",
      "duration": "7:34",
      "tag": "워십·라이브"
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
      "videoId": "brR5ieHfD3I",
      "title": "하나님의 음성을(시편40편) & 그 크신 하나님의 사랑 | Psalms 40 (coverd by Family Worship)",
      "channel": "패밀리워십 Family Worship",
      "duration": "5:10",
      "tag": "대표 찬양"
    },
    {
      "videoId": "eqysL10WPR0",
      "title": "[찬양,찬송] 하나님의 음성을 시편40편 ccm",
      "channel": "찬양의 샘",
      "duration": "4:07",
      "tag": "은혜 찬양"
    }
  ],
  "52-4": [
    {
      "videoId": "QRSE1maaGU4",
      "title": "실로암(어두운 밤에 캄캄한 밤에)",
      "channel": "QUE Box",
      "duration": "3:32",
      "tag": "대표 찬양"
    },
    {
      "videoId": "rCsX-Pj5yOM",
      "title": "[악보&찬양] '실로암'   신상근 曲, 윤도현",
      "channel": "흰구름머무는곳",
      "duration": "4:03",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "5bXwRtaDuXY",
      "title": "실로암 (어두운 밤에 캄캄한 밤에)",
      "channel": "Julia & Eugene 의 CCM 반주 TV",
      "duration": "4:26",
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
      "videoId": "ZNAYLbYynlI",
      "title": "심령이 가난한 자는",
      "channel": "로엘뮤직Roel Music",
      "duration": "4:21",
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
      "videoId": "CZBpciduxoQ",
      "title": "마커스워십 - 십자가의 길, 순교자의 삶 (소진영 인도)",
      "channel": "MARKERS WORSHIP",
      "duration": "7:50",
      "tag": "대표 찬양"
    },
    {
      "videoId": "XS949hzzfso",
      "title": "십자가의 길 순교자의 삶",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:45",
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
      "videoId": "_JGvCitA39o",
      "title": "십자가로 갑니다 by 호산나싱어즈(with 한웅재)",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:05",
      "tag": "대표 찬양"
    },
    {
      "videoId": "-CfVHNFCqlI",
      "title": "십자가로 갑니다",
      "channel": "The Potter - Topic",
      "duration": "4:05",
      "tag": "은혜 찬양"
    }
  ],
  "53-4": [
    {
      "videoId": "Uka3qC9eCQM",
      "title": "십자가를 참으신 - 어노인팅 (찬양 가사/자막)",
      "channel": "ForeverLovingJesus",
      "duration": "8:04",
      "tag": "대표 찬양"
    },
    {
      "videoId": "t0q6NC2c3oY",
      "title": "WELOVE - 십자가를 참으신 / 더 원합니다",
      "channel": "WELOVE CREATIVE TEAM",
      "duration": "11:11",
      "tag": "은혜 찬양"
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
      "videoId": "hTrpI5sbMS8",
      "title": "내 이름 아시죠 (나를 지으신 주님), 아바 아버지  He knows my name, Abba My Father (covered by Family Worship)",
      "channel": "패밀리워십 Family Worship",
      "duration": "7:36",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ku54XKLoBZg",
      "title": "#57 아바 아버지 아바 아버지 나를 안으시고 바라보시는 아바 아버지 - Abba Father Abba Father",
      "channel": "WORSHIP ALWAYS",
      "duration": "4:01",
      "tag": "워십·라이브"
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
      "videoId": "mswUWvFUr-4",
      "title": "#2024 #하나님아버지의마음 #아버지의마음 #아버지당신의마음이 #박용주 #설경욱 #예수전도단 #위러브 #마커스워십 #어노인팅 #dreamshifu @DREAMSHIFU",
      "channel": "DREAM SHIFU",
      "duration": "4:24",
      "tag": "워십·라이브"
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
      "videoId": "zJ4pNMx2ovE",
      "title": "[한덕훈 스테파노 신부와 함께하는 제이팸 성가 Live Clip Season.3] 나의 의지를 & 아버지 집으로 갑니다 - J Fam (글,곡 김현주)",
      "channel": "제이팸 (Jesus Family)",
      "duration": "7:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "qkhlPACTNCs",
      "title": "[생활성가] 아버지 집으로 갑니다 - J Fam (글,곡 김현주)",
      "channel": "제이팸 (Jesus Family)",
      "duration": "4:36",
      "tag": "은혜 찬양"
    }
  ],
  "55-3": [
    {
      "videoId": "QTF5euV0NpA",
      "title": "[골방라이브] 아침 안개 눈 앞 가리듯",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "6:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "-4jxVBOnWUw",
      "title": "아침 안개 눈 앞 가리듯 - 마커스워십 | 소진영 인도 | As morning mist covers the eyes",
      "channel": "MARKERS WORSHIP",
      "duration": "9:53",
      "tag": "워십·라이브"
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
      "videoId": "vAdH1PCSE74",
      "title": "야베스의 기도 Prayer of Jabez",
      "channel": "lovelyshana",
      "duration": "4:32",
      "tag": "대표 찬양"
    },
    {
      "videoId": "jiq8SRYfAp0",
      "title": "F.I.A - 야베스의 기도 (피아버전) | The Prayer of Jabez (FIA. ver)",
      "channel": "F.I.A",
      "duration": "4:58",
      "tag": "은혜 찬양"
    }
  ],
  "56-1": [
    {
      "videoId": "i7rYEtXzXjg",
      "title": "#58 내가 엄마 품속에서 고통 중에 태어났지만 (야베스의 기도) -  I was born in pain in my mother's arms. (Prayer of Jabez)",
      "channel": "WORSHIP ALWAYS",
      "duration": "4:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "HW1AdQiLGrk",
      "title": "야베스의 기도(설경욱)-소프라노 김나래",
      "channel": "날개튜브",
      "duration": "3:22",
      "tag": "은혜 찬양"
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
      "videoId": "yps7OO8Z8vc",
      "title": "약한나로 강하게-소리엘",
      "channel": "jannyKim",
      "duration": "4:33",
      "tag": "대표 찬양"
    },
    {
      "videoId": "tLOOySh0PpE",
      "title": "약한 나로 강하게 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:38",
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
      "videoId": "--Jcb8L83GI",
      "title": "어떤 말로도 No Words",
      "channel": "어노인팅 Anointing - Topic",
      "duration": "4:49",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "A9ua4fWwsKw",
      "title": "[How to Play] 어떤 말로도 / 어노인팅예배캠프2021​ / 메인건반 연주",
      "channel": "진실한피아노",
      "duration": "4:51",
      "tag": "반주·MR"
    }
  ],
  "57-1": [
    {
      "videoId": "nrrcocxdyQQ",
      "title": "여호와 이스라엘의 구원자 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "LLZJJaNeQFA",
      "title": "[ALL DAY CCM] 여호와 이스라엘의 구원자 (Isaiah 49) - 호산나싱어즈",
      "channel": "BEE on the CCM 비온더씨씨엠",
      "duration": "4:06",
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
      "videoId": "Ys4y7rWr07M",
      "title": "얼마나 아프셨나 by 김정석& 클래식콰이어",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:33",
      "tag": "대표 찬양"
    },
    {
      "videoId": "NKX74PFnlzY",
      "title": "[새찬송가] 614장 얼마나 아프셨나",
      "channel": "Beecompany 비컴퍼니",
      "duration": "2:52",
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
      "videoId": "y3pHHW2zqz0",
      "title": "트리니티2010 주리   에클레시아여 영원히",
      "channel": "DH K",
      "duration": "4:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "OEnywXXgXkY",
      "title": "에클레시아여 영원히 by 주리 JURI [Produced 이권희]",
      "channel": "Hi music 이권희",
      "duration": "4:16",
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
      "videoId": "wlWjrBG2g-M",
      "title": "여호와 나의 목자 - 어노인팅 예배캠프 2013",
      "channel": "hsieflao",
      "duration": "5:30",
      "tag": "워십·라이브"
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
      "videoId": "6dRRMzTEp8Y",
      "title": "여호와 닛시 Jehovah-Nissi | 제이어스 J-US | Live Worship [BREAKTHROUGH]",
      "channel": "J-US Ministry",
      "duration": "5:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "DlQuYLIXVjA",
      "title": "[BTC 2021] 여호와 닛시 Jehovah-Nissi | 제이어스 J-US",
      "channel": "J-US Ministry",
      "duration": "5:21",
      "tag": "워십·라이브"
    },
    {
      "videoId": "LgDmfQpPp8Q",
      "title": "[제이어스 MR] 404 여호와 닛시(Inst) [예수님찬양 새찬양]",
      "channel": "한결쌤TV",
      "duration": "5:22",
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
      "videoId": "fbv6DVPJfMA",
      "title": "영원한 사귐으로(어노인팅)  - 리뉴얼워십(Renewal Worship)",
      "channel": "리뉴얼워십(RenewalWorship)",
      "duration": "4:58",
      "tag": "대표 찬양"
    },
    {
      "videoId": "znfCCfoZs0s",
      "title": "[화음] 영원한 사귐으로 - 어노인팅 11집 (Anointing) | 골방찬양🖤",
      "channel": "브림오버brimover",
      "duration": "5:41",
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
      "videoId": "SM74NnRRh3w",
      "title": "마커스워십 - 영원한 생명의 주님 (심종호 인도) Through it all",
      "channel": "MARKERS WORSHIP",
      "duration": "6:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "mBehkzzZuwM",
      "title": "영원한 생명의 주님 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:47",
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
      "videoId": "BDlYlHyx9c8",
      "title": "「예배자 (아무도 예배하지 않는) / 두 번 듣기」 *covered by 달밤찬양🌙",
      "channel": "달밤찬양",
      "duration": "5:40",
      "tag": "대표 찬양"
    },
    {
      "videoId": "v8kba1-dpC4",
      "title": "예배자 by 김종섭",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:20",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "rFb9VAIZRoc",
      "title": "예배자(설경욱 사/곡) 건반연주 by 천정아",
      "channel": "천정아 Jeongah Keys",
      "duration": "2:41",
      "tag": "반주·MR"
    }
  ],
  "60-1": [
    {
      "videoId": "GURk9mSIMc4",
      "title": "예배합니다 | 부르신 곳에서 | 아이자야 LIVE Worship | \" THE MISSION \"(Part 3. 다시, 선교의 삶으로)",
      "channel": "아이자야씩스티원 Isaiah6tyOne",
      "duration": "5:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "vt5mir1oXU4",
      "title": "#65 완전하신 나의 주 의의 길로 날 인도하소서 (예배합니다) -  My perfect Lord Lead me in the path of righteousness",
      "channel": "WORSHIP ALWAYS",
      "duration": "4:06",
      "tag": "워십·라이브"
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
      "videoId": "t0AqHgHXf0Y",
      "title": "[골방라이브] 김상진 - 예수 가장 귀한 그 이름",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "2:56",
      "tag": "대표 찬양"
    },
    {
      "videoId": "1Urguulu8wU",
      "title": "「예수 가장 귀한 그 이름 / 어노인팅」 *covered by 달밤찬양🌙",
      "channel": "달밤찬양",
      "duration": "2:09",
      "tag": "워십·라이브"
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
      "videoId": "UNwcggOETPc",
      "title": "예수 구원자 Jesus the Savior | 제이어스 J-US | New Song Project",
      "channel": "J-US Ministry",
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
      "videoId": "qCbn2fRSvMQ",
      "title": "예수 사랑해요(할렐루야) by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:29",
      "tag": "대표 찬양"
    },
    {
      "videoId": "cxYF4wSZI-I",
      "title": "예수사랑해요",
      "channel": "holysound2me",
      "duration": "4:22",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "saS2TcHEJlI",
      "title": "[악보집 수록곡] 04. 예수 사랑해요(Alleluia) 건반연주 by 천정아",
      "channel": "천정아 Jeongah Keys",
      "duration": "3:22",
      "tag": "반주·MR"
    }
  ],
  "61-3": [
    {
      "videoId": "jWQJ4YEiIZE",
      "title": "예수 믿으세요(당신은 지금 어디로 가나요) by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:26",
      "tag": "대표 찬양"
    },
    {
      "videoId": "EIwRti6nIEI",
      "title": "예수 믿으세요 (당신은 지금 어디로)",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "2:47",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "Ta3q5FdDWsE",
      "title": "예수 믿으세요.(당신은 지금 어디로 가나요), 미가엘반주",
      "channel": "예수님닮기",
      "duration": "3:57",
      "tag": "반주·MR"
    }
  ],
  "61-4": [
    {
      "videoId": "QOI-kywg2yA",
      "title": "마커스워십 - 예수 열방의 소망 (심종호 인도) Hope of the nations",
      "channel": "MARKERS WORSHIP",
      "duration": "4:54",
      "tag": "대표 찬양"
    },
    {
      "videoId": "WDb7Ehb50oI",
      "title": "[THE LIGHT] 예수 열방의 소망ㅣ제이어스 J-USㅣCHRISTMAS ONLINE WORSHIP CONCERT",
      "channel": "J-US Ministry",
      "duration": "6:04",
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
      "videoId": "M6MzmzXe7gQ",
      "title": "[BTC 2021] 예수 우리 왕이여/예배합니다 Jesus we enthrone You/I will worship You | 제이어스 J-US",
      "channel": "J-US Ministry",
      "duration": "9:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "eX-KRtn8Dnc",
      "title": "마커스워십 - 예수 우리 왕이여 (소진영 인도) Jesus we enthrone You",
      "channel": "MARKERS WORSHIP",
      "duration": "7:40",
      "tag": "워십·라이브"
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
      "videoId": "u1b-EArHnI0",
      "title": "예수 주 승리하심 찬양해 Jesus, We Celebrate Your Victory (TLMW 04 2024) (ENG SUB)",
      "channel": "Team Luke Worship [팀룩워십]",
      "duration": "4:36",
      "tag": "대표 찬양"
    },
    {
      "videoId": "AN1RCKGID0U",
      "title": "10 예수 주 승리하심 찬양해 (Official Lyrics) | 어노인팅 4집",
      "channel": "ANOINTING",
      "duration": "4:43",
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
      "videoId": "uOuI0zvGpWU",
      "title": "예수 피 밖에(Nothing But The Blood) - POD Worship 원유경 목사 인도",
      "channel": "POD CHURCH(Parade of David)",
      "duration": "8:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "N_AE4bkhwh8",
      "title": "09 예수 피밖에 / 10 주의 보혈 능력 있도다 (Official Lyrics) | 어노인팅 7집",
      "channel": "ANOINTING",
      "duration": "8:12",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Q7017qxwBwo",
      "title": "예수 피 밖에 Nothing But The Blood / piano cover",
      "channel": "다미 KIMDAMI",
      "duration": "5:28",
      "tag": "반주·MR"
    }
  ],
  "63-2": [
    {
      "videoId": "PNfbZIAiEuI",
      "title": "예수 하나님의 공의 | 나의 하나님 | SOLA SCRIPTURA | OPEN WORSHIP",
      "channel": "아이자야씩스티원 Isaiah6tyOne",
      "duration": "10:44",
      "tag": "대표 찬양"
    },
    {
      "videoId": "9m9_TZU2Mtw",
      "title": "예수 하나님의 공의 by 김정석",
      "channel": "Beecompany 비컴퍼니",
      "duration": "5:54",
      "tag": "은혜 찬양"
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
      "videoId": "Z2KikcB_VZ4",
      "title": "예수님처럼",
      "channel": "Ki Bbum Lee",
      "duration": "5:19",
      "tag": "은혜 찬양"
    }
  ],
  "64-1": [
    {
      "videoId": "yF0ZaQaNEO8",
      "title": "예수보다 더 큰 사랑 No Greater Love",
      "channel": "마커스워십 Markers Worship - Topic",
      "duration": "4:29",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Xa7x9WLHuzA",
      "title": "예수보다 더 큰 사랑 (Live)",
      "channel": "GIFTED - Topic",
      "duration": "4:38",
      "tag": "워십·라이브"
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
      "videoId": "I6zEuEteBKI",
      "title": "예수 예수 / 슬픈 마음 있는 사람 - 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "6:30",
      "tag": "대표 찬양"
    },
    {
      "videoId": "R6thChChUiU",
      "title": "김도현 3집 예수 예수",
      "channel": "cosmos_sermon",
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
      "videoId": "hYjTikHKLeU",
      "title": "예수의 이름으로 by 김대환",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:45",
      "tag": "대표 찬양"
    },
    {
      "videoId": "VL09LzvJodo",
      "title": "[골방라이브] 김상진 - 예수의 이름으로 (I will stand)",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "3:27",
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
      "videoId": "eQ7Jlu2UxhA",
      "title": "#140 하나님 한번도 나를 실망시킨적 없으시고 (오 신실하신 주) - God never let me down. (O faithful Lord)",
      "channel": "WORSHIP ALWAYS",
      "duration": "4:33",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Ceilnv98oNA",
      "title": "마커스워십 - 오 신실하신 주 | 하나님 한 번도 나를 (소진영 인도)",
      "channel": "MARKERS WORSHIP",
      "duration": "6:46",
      "tag": "워십·라이브"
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
      "videoId": "7fP72wod6dg",
      "title": "오 주여 나의 마음이 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:24",
      "tag": "대표 찬양"
    },
    {
      "videoId": "gsJpYHRiPqs",
      "title": "10 은보다 더 귀하신 주, 오 주여 나의 마음이 (official) | 어노인팅예배캠프2015",
      "channel": "ANOINTING",
      "duration": "6:44",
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
      "videoId": "d6Nn5RhCidg",
      "title": "오직 예수 뿐이네 Only Jesus",
      "channel": "Release - Topic",
      "duration": "5:48",
      "tag": "은혜 찬양"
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
      "videoId": "fvnRuggYWoE",
      "title": "내 영혼에 햇빛 비치니/오직 예수 다른 이름은 없네...-쉐키나찬양단",
      "channel": "사랑의교회",
      "duration": "15:15",
      "tag": "대표 찬양"
    },
    {
      "videoId": "0vKVneoX2tY",
      "title": "오직 예수 다른 이름은 없네 by 김정석",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:44",
      "tag": "워십·라이브"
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
      "videoId": "pc2KUVyOCxw",
      "title": "오늘을살게하는",
      "channel": "salvation0691",
      "duration": "3:35",
      "tag": "은혜 찬양"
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
      "videoId": "XGh9oO5qqmk",
      "title": "온전케되리 (Complete) - 심형진 전도사 @얼바인온누리교회 (전 예수전도단 캠퍼스워십/화요모임)",
      "channel": "My Worship",
      "duration": "7:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "6YIA2vGmIUs",
      "title": "[악보&찬양] '온전케 되리'   Andrew Ulugia曲, 호산나싱어즈 찬양",
      "channel": "흰구름머무는곳",
      "duration": "5:15",
      "tag": "은혜 찬양"
    }
  ],
  "68-1": [
    {
      "videoId": "buQeXNEejWg",
      "title": "생명 주께 있네+다와서 찬양해+주 우리 아버지+왕의 왕 주의 주+그리 아니하실지라도 - 피아워십",
      "channel": "F.I.A",
      "duration": "6:51",
      "tag": "대표 찬양"
    },
    {
      "videoId": "sBcJ7mLzuUw",
      "title": "왕의 왕 주의 주",
      "channel": "마커스워십 Markers Worship - Topic",
      "duration": "2:08",
      "tag": "워십·라이브"
    }
  ],
  "68-2": [
    {
      "videoId": "QhzJS484xvY",
      "title": "마커스워십 - 왕 되신 주께 감사하세 (심종호 인도) Forever",
      "channel": "MARKERS WORSHIP",
      "duration": "4:52",
      "tag": "대표 찬양"
    },
    {
      "videoId": "00WSA1hpPOA",
      "title": "[예수전도단 화요모임] 왕 되신 주께 감사하세 FOREVER",
      "channel": "예수전도단 화요모임 YWAM Worship Korea",
      "duration": "5:32",
      "tag": "워십·라이브"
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
      "videoId": "aAucN7J6Des",
      "title": "[CCM]왕이 오신다 - 시와 그림 7집",
      "channel": "PRAISE G",
      "duration": "5:17",
      "tag": "대표 찬양"
    }
  ],
  "68-4": [
    {
      "videoId": "knI6bsXeg2U",
      "title": "염평안 - 요게벳의 노래(feat.조찬미) Official Music Video",
      "channel": "HISKINGDOM MUSIC Official",
      "duration": "6:19",
      "tag": "대표 찬양"
    },
    {
      "videoId": "cAmq9LH46Xg",
      "title": "요게벳의 노래 (Feat. 조찬미) - 염평안 2집(IN THE BIBLE)",
      "channel": "ACTS PAUL",
      "duration": "6:11",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "PiYt6MuuE_w",
      "title": "요게벳의 노래 MR - 염평안",
      "channel": "Bethel Studio / CCM MR 채널",
      "duration": "6:13",
      "tag": "반주·MR"
    }
  ],
  "69-1": [
    {
      "videoId": "bBQGe-L7dJI",
      "title": "나무엔 욥의기도 - 작은 숲 콘서트 '청주'",
      "channel": "나무엔",
      "duration": "4:31",
      "tag": "대표 찬양"
    },
    {
      "videoId": "nP9m5TLChzg",
      "title": "나무엔 - 욥의 기도 (욥기42장4절-6절)",
      "channel": "나무엔",
      "duration": "4:35",
      "tag": "은혜 찬양"
    }
  ],
  "69-2": [
    {
      "videoId": "xWaSpas4FNo",
      "title": "우리모두 함께가자 (나의사랑) - Juri",
      "channel": "jessiemelody1",
      "duration": "3:59",
      "tag": "대표 찬양"
    },
    {
      "videoId": "uii_ja95rQ8",
      "title": "우리 모두 함께 가자",
      "channel": "주리 - Topic",
      "duration": "4:01",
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
      "videoId": "x5eG0TmSw4I",
      "title": "마커스워십 - 우리 죄 위해 죽으신 주 (심종호 인도) Thank you for the cross",
      "channel": "MARKERS WORSHIP",
      "duration": "4:37",
      "tag": "대표 찬양"
    },
    {
      "videoId": "UxbxSvqb3VQ",
      "title": "[Anointing 2집] 08 우리 죄 위해 죽으신 주 (Official Lyrics)",
      "channel": "ANOINTING",
      "duration": "4:45",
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
      "videoId": "yqtpnWX3D_o",
      "title": "[온라인예배 솔루션] 어노인팅 - 우리가 의지하는 주의 사랑",
      "channel": "Yamaha Music Korea",
      "duration": "4:03",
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
      "videoId": "5Jszxryelu0",
      "title": "우릴 사용하소서 by 김정석 & Say",
      "channel": "Beecompany 비컴퍼니",
      "duration": "5:40",
      "tag": "대표 찬양"
    },
    {
      "videoId": "_v3uWWlWIE0",
      "title": "F.I.A - 우릴 사용하소서 (피아버전) | Use Us Lord (FIA.ver)",
      "channel": "F.I.A",
      "duration": "4:33",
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
      "videoId": "4-1OUXrzQgo",
      "title": "[어노인팅_How To Play] 우리 모여 노래하며(E.Guitar)",
      "channel": "ANOINTING",
      "duration": "7:34",
      "tag": "워십·라이브"
    },
    {
      "videoId": "RqavIbRw870",
      "title": "[어노인팅_How To Play] 우리 모여 노래하며(Piano)",
      "channel": "ANOINTING",
      "duration": "7:34",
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
      "videoId": "cIAj9jB3i3c",
      "title": "오늘 이 자리에 모인 우리, 주님 주시는 은혜와 평안 가득 가득하세요^^",
      "channel": "눈부신그날",
      "duration": "9:33",
      "tag": "대표 찬양"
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
      "videoId": "X23kMiLsoDQ",
      "title": "06 은밀한 곳 조용한 곳에(Official Lyrics) | WLC2010",
      "channel": "ANOINTING",
      "duration": "8:32",
      "tag": "대표 찬양"
    },
    {
      "videoId": "F9ex4bOVaFw",
      "title": "은밀한 곳 조용한 곳에 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:26",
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
      "videoId": "D3lwm18SLUo",
      "title": "은혜 (내가 누려왔던 모든 것들이) | 노래:강찬",
      "channel": "강찬TV",
      "duration": "4:44",
      "tag": "대표 찬양"
    },
    {
      "videoId": "g7YQ9S24A9s",
      "title": "은혜 (손경민) 쉬운2중창 편곡 by 한빛 | 손경민 | 내가 누려왔던 모든 것들이",
      "channel": "보컬한빛 - 쉬운2중창",
      "duration": "4:23",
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
      "videoId": "kVOZp4GEdbg",
      "title": "마커스워십 - 이곳에서 (심종호 인도) Here, now",
      "channel": "MARKERS WORSHIP",
      "duration": "5:13",
      "tag": "대표 찬양"
    },
    {
      "videoId": "sIw4crTCkfc",
      "title": "이곳에서 - 소진영 인도 | 마커스워십 | Here, now",
      "channel": "MARKERS WORSHIP",
      "duration": "5:42",
      "tag": "워십·라이브"
    }
  ],
  "74-1": [
    {
      "videoId": "zfdE3qbPL34",
      "title": "이렇게 좋은 날 by 호산나싱어즈",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:07",
      "tag": "대표 찬양"
    },
    {
      "videoId": "BYh8XpeTJ3w",
      "title": "창문 2집 이렇게 좋은날",
      "channel": "cosmos_sermon",
      "duration": "5:09",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "q-fvVGnAqsM",
      "title": "[악보집 수록곡] 01. 이렇게 좋은 날 건반연주 by 천정아",
      "channel": "천정아 Jeongah Keys",
      "duration": "3:36",
      "tag": "반주·MR"
    }
  ],
  "74-2": [
    {
      "videoId": "97poGh6jiyo",
      "title": "이삭의 축복 by 클래식콰이어",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:03",
      "tag": "대표 찬양"
    },
    {
      "videoId": "w1ZR5MVJMxc",
      "title": "[CCM축가] 이삭의 축복 - To. Ministry 투 미니스트리",
      "channel": "To. Ministry 투 미니스트리",
      "duration": "3:34",
      "tag": "은혜 찬양"
    }
  ],
  "74-3": [
    {
      "videoId": "aWA0NBXDILU",
      "title": "이 시간 너의 맘 속에 by 조수진",
      "channel": "Beecompany 비컴퍼니",
      "duration": "3:28",
      "tag": "대표 찬양"
    },
    {
      "videoId": "w2kO9QiWXGI",
      "title": "[골방라이브] 짐니 - 이 시간 너의 맘 속에",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "4:16",
      "tag": "워십·라이브"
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
      "videoId": "B7YylIK9Mgc",
      "title": "이제 역전되리라 by 시와그림",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Vgm31QhotlQ",
      "title": "[CCM]이제 역전되리라 - 시와그림 / 정샤론 ChungSharon (COVER)",
      "channel": "정샤론 ChungSharon",
      "duration": "4:37",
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
      "videoId": "14RdV2EugIU",
      "title": "일상-손경민 (with 아이빅밴드, 하니) ㅣ손으로 쓰는CCMㅣ나의 일상을 통해 하나님께 영광을",
      "channel": "하쁨habbum",
      "duration": "4:14",
      "tag": "대표 찬양"
    },
    {
      "videoId": "2tSN0sQiLe4",
      "title": "일상 -  손경민 (with.아이빅밴드, 하니), (햇살콩 일러스트 &캘리)",
      "channel": "손경민 김정희Son Kyungmin Official",
      "duration": "4:16",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "DfClgo_w6_c",
      "title": "일상 -MR (반주음악)",
      "channel": "손경민 김정희Son Kyungmin Official",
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
      "videoId": "_BGJDXu-v8c",
      "title": "#113 하늘의 문을 여소서 이곳을 주목하소서 (임재) - Open the door of heaven Pay attention to this place.(presence)",
      "channel": "WORSHIP ALWAYS",
      "duration": "4:34",
      "tag": "대표 찬양"
    },
    {
      "videoId": "mRuE0P-M9EM",
      "title": "임재 (하늘의 문을 여소서) by 시와그림 Come Holy Spirit Poem & Painting (Eng Sub)",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:44",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "EUFNwnD7AoE",
      "title": "시와그림   임재 MR",
      "channel": "건널목 crossing5110",
      "duration": "4:40",
      "tag": "반주·MR"
    }
  ],
  "76-1": [
    {
      "videoId": "Omv-xQY3LRQ",
      "title": "잊을 수 없는 은혜 by 신승희",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:22",
      "tag": "대표 찬양"
    },
    {
      "videoId": "dKWqggPrL-E",
      "title": "잊을 수 없는 은혜",
      "channel": "신승희 - Topic",
      "duration": "4:23",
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
      "videoId": "cqOWhWYNb8w",
      "title": "존귀한 어린 양 (주님께 감사해) | Worthy Is The Lamb | 2026 Isaiah6tyOne Conference | Solus Christus: 예수 그리스도",
      "channel": "아이자야씩스티원 Isaiah6tyOne",
      "duration": "7:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "RQPvpqGKwP4",
      "title": "[2014 온누리워십 라이브] 존귀한 어린양 (2014 Onnuri Worship)",
      "channel": "CGN",
      "duration": "6:54",
      "tag": "워십·라이브"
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
      "videoId": "-waKRxLgEo0",
      "title": "#87 하늘의 나는 새도 주 손길 돌보시네 (주 말씀 향하여) - The birds of heaven are taking care of the Lord.",
      "channel": "WORSHIP ALWAYS",
      "duration": "8:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "54MPXRlKRYU",
      "title": "하늘의 나는 새도 I Will Run To You",
      "channel": "어노인팅 Anointing - Topic",
      "duration": "6:01",
      "tag": "은혜 찬양"
    }
  ],
  "77-2": [
    {
      "videoId": "jhq_xEp5W34",
      "title": "[어노인팅] 신실하신 하나님 (주님 보좌 앞에 나아가)",
      "channel": "ANOINTING",
      "duration": "4:13",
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
      "videoId": "6531vS3SA5c",
      "title": "주님이 인도하시리_진명환(Feat. 윤채영)",
      "channel": "진명환",
      "duration": "3:44",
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
      "videoId": "_gUuwBgN7uo",
      "title": "주가 사랑하는 자는-서남교회 청년부",
      "channel": "정선용",
      "duration": "3:56",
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
      "videoId": "XXEdDeQrH-U",
      "title": "주께 가까이 날 이끄소서 by 김대환",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:03",
      "tag": "대표 찬양"
    },
    {
      "videoId": "xA_n_PnRKMc",
      "title": "주께 가까이 날 이끄소서 Lord, draw me closer to You | cover by Gina",
      "channel": "Gina",
      "duration": "4:01",
      "tag": "은혜 찬양"
    }
  ],
  "79-1": [
    {
      "videoId": "t6dbWjjgBu0",
      "title": "주께 가오니 by 옹기장이",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:12",
      "tag": "대표 찬양"
    },
    {
      "videoId": "q3eemQqUE8g",
      "title": "F.I.A LIVE WORSHIP - 주께 가오니 (피아버전) | Lord, I Come To You (FIA.ver)",
      "channel": "F.I.A",
      "duration": "5:53",
      "tag": "워십·라이브"
    },
    {
      "videoId": "jCFhdj_u-cI",
      "title": "주께 가오니 건반연주 / The Power of your love / Geoff Bullock 사, 곡 by 천정아",
      "channel": "천정아 Jeongah Keys",
      "duration": "3:19",
      "tag": "반주·MR"
    }
  ],
  "79-2": [
    {
      "videoId": "qOedN8s3iCY",
      "title": "[온누리워십] 주께서 높은 보좌에_The Lord sat on a high throne (Feat.손수연 사모)",
      "channel": "온누리워십",
      "duration": "5:43",
      "tag": "대표 찬양"
    },
    {
      "videoId": "6vsh2MChBYA",
      "title": "주께서 높은 보좌에 (예수전도단 화요모임 3집 수록곡)",
      "channel": "TIMS",
      "duration": "5:38",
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
      "videoId": "IitGfvLccms",
      "title": "주께 맡기는 자 (주를 사랑함으로)  - 프뉴마 워십 #12",
      "channel": "Pneuma Worship",
      "duration": "5:43",
      "tag": "대표 찬양"
    }
  ],
  "80-1": [
    {
      "videoId": "jXJI_jMv_Qw",
      "title": "[골방라이브] 김상진 - 주 사랑이 나를 숨쉬게 해 (The Love of God gives me the air I breathe)",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "6:17",
      "tag": "대표 찬양"
    },
    {
      "videoId": "kVs65EbxuU4",
      "title": "주 사랑이 나를 숨쉬게 해 - 어노인팅",
      "channel": "예수 친구",
      "duration": "10:37",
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
      "videoId": "LkP76N081WU",
      "title": "[유빌라테 46집] 14. Arr. Stewart Harris - 주는 토기장이 (합창음원)",
      "channel": "유빌라테 TV",
      "duration": "4:06",
      "tag": "은혜 찬양"
    }
  ],
  "80-3": [
    {
      "videoId": "OAzCnbWPWzY",
      "title": "내주님같은분없네-수영로교회  금요철야 2015년 3월20일 Jesus' Way",
      "channel": "Jesus' Way Ministry",
      "duration": "4:58",
      "tag": "대표 찬양"
    }
  ],
  "80-4": [
    {
      "videoId": "uyOITu3GGEE",
      "title": "Anywhere I go (부제:주님을 따르리) I 데이빗밴드 Build the Church Live Album",
      "channel": "데이빗밴드 Daybeatband",
      "duration": "5:40",
      "tag": "대표 찬양"
    },
    {
      "videoId": "cRexPkL6IpI",
      "title": "주님을 따르리_I will follow the Lord",
      "channel": "Jubilee Entertainment",
      "duration": "4:52",
      "tag": "은혜 찬양"
    }
  ],
  "81-1": [
    {
      "videoId": "CuEKj_mz-YA",
      "title": "[합창] 물 위를 걷는 자(조영준작곡, 홍지열편곡) / 주님 나를 부르시니",
      "channel": "홀리프레이즈",
      "duration": "3:58",
      "tag": "대표 찬양"
    },
    {
      "videoId": "2eKoZYeVqeo",
      "title": "[악보&찬양]  '물 위를 걷는 자'  (조영준 曲, 시와그림 )",
      "channel": "흰구름머무는곳",
      "duration": "5:24",
      "tag": "은혜 찬양"
    }
  ],
  "81-2": [
    {
      "videoId": "grSBg-0V9Vo",
      "title": "[골방라이브] 짐니 - 주님 마음 내게 주소서 (Lord, please give me Your heart of Love)",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "4:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "wixo4tsUk1I",
      "title": "마커스워십 - 주님 마음 내게 주소서 (심종호 인도)",
      "channel": "MARKERS WORSHIP",
      "duration": "6:58",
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
      "videoId": "cfbnY5v_6NI",
      "title": "주님 한 분 만으로 Only One Lord",
      "channel": "어노인팅 Anointing - Topic",
      "duration": "2:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "yF4dQ4k5Cjk",
      "title": "[골방라이브] 김상진 - 주님 한분만으로 (Satisfied with only Jesus)",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "3:10",
      "tag": "워십·라이브"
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
      "videoId": "_yM4_-FWMiI",
      "title": "「주님 나를 택하사 (보내소서) / 올네이션스」 *covered by 달밤찬양🌙",
      "channel": "달밤찬양",
      "duration": "2:39",
      "tag": "대표 찬양"
    },
    {
      "videoId": "F2_UtWcTJX4",
      "title": "[악보&찬양] '보내소서' (주님나를 택하사 )  하스데반 曲, 올네이션스 찬양",
      "channel": "흰구름머무는곳",
      "duration": "3:14",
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
      "videoId": "0gbxutEDm0M",
      "title": "주님은 아시네 King Of Majesty | 제이어스 J-US | Live Worship [The Beginning]",
      "channel": "J-US Ministry",
      "duration": "3:49",
      "tag": "대표 찬양"
    },
    {
      "videoId": "K0ZyWwMMoDI",
      "title": "11 주님은 아시네 (Official Video) ㅣ 어노인팅예배캠프2022 #Chapter2",
      "channel": "ANOINTING",
      "duration": "5:05",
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
      "videoId": "Uz9xvo_fmfs",
      "title": "[골방라이브] 김상진 - 주님과 같이 ( There is none like you )",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "5:20",
      "tag": "대표 찬양"
    },
    {
      "videoId": "ZZSU5J66qq4",
      "title": "주님과 같이/주님은 내 호흡 There is none like you/Breathe | 제이어스 J-US | WorshipRoom",
      "channel": "J-US Ministry",
      "duration": "6:46",
      "tag": "워십·라이브"
    },
    {
      "videoId": "QcNlQJRUncU",
      "title": "주님과 같이 (There is none like you) - 헤븐피아노 실전 반주악보 6집 수록곡/ CCM 피아노 반주 악보는 헤븐피아노",
      "channel": "헤븐피아노_HeavenPiano",
      "duration": "3:01",
      "tag": "반주·MR"
    }
  ],
  "82-3": [
    {
      "videoId": "fCGkj6KBkt4",
      "title": "마커스워십 - 주님은 산 같아서 (심종호 인도)",
      "channel": "MARKERS WORSHIP",
      "duration": "5:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "lNtKfdo6Q40",
      "title": "주님은 산 같아서 by 심정선",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:02",
      "tag": "은혜 찬양"
    }
  ],
  "82-4": [
    {
      "videoId": "mcC-Dp1x-o4",
      "title": "주님의 시선 (부제 : 나는 38년 된 병자입니다) - 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "6:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "qq3sloi-hL8",
      "title": "[월드비전 x 예람투어 in SEOUL] 주님의 시선 Wait On You | 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "6:37",
      "tag": "워십·라이브"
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
      "videoId": "SahyQQ-jmeo",
      "title": "주님의 멍에_The Lord's yoke",
      "channel": "Jubilee Entertainment",
      "duration": "6:15",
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
      "videoId": "1NSflvdmG6s",
      "title": "주님의 숲 by 김대환",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:00",
      "tag": "대표 찬양"
    },
    {
      "videoId": "lFWfWN9lP10",
      "title": "주님의 숲  by. 사랑이야기 [CCM]",
      "channel": "격공",
      "duration": "4:14",
      "tag": "은혜 찬양"
    }
  ],
  "84-2": [
    {
      "videoId": "rZaW9eupCoo",
      "title": "[악보&찬양]  '주님을 예배하는 것'  (주민정 曲, 제이어스 J-US)",
      "channel": "흰구름머무는곳",
      "duration": "5:22",
      "tag": "대표 찬양"
    },
    {
      "videoId": "tJNAg7b91Eg",
      "title": "주님을 예배하는 것(My Only Hope) | 제이어스 J-US | Live Worship",
      "channel": "J-US Ministry",
      "duration": "5:20",
      "tag": "워십·라이브"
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
      "videoId": "nRP4lxWo2bU",
      "title": "[악보 찬양] 주만 의지해 (의지했던 모든 것 변해가고)",
      "channel": "남교회 MasanNamChurch",
      "duration": "4:48",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Dy82rJfUvNQ",
      "title": "주만 의지해 - 마커스워십 (Official) | Trust Him",
      "channel": "MARKERS WORSHIP",
      "duration": "6:00",
      "tag": "워십·라이브"
    },
    {
      "videoId": "Ce2TNn8D9dk",
      "title": "주만 의지해 MR/INST ㅣ기도음악ㅣ마커스워십ver.",
      "channel": "감사가넘치는교회",
      "duration": "6:24",
      "tag": "반주·MR"
    }
  ],
  "86-1": [
    {
      "videoId": "AIVgZGlWqcQ",
      "title": "트리니티 - 주 보혈 찬양하리",
      "channel": "Rogerio Park",
      "duration": "3:59",
      "tag": "대표 찬양"
    },
    {
      "videoId": "HK4dk0V5iic",
      "title": "주 보혈 찬양하리(주리) - 프뉴마 워십 #15",
      "channel": "Pneuma Worship",
      "duration": "4:02",
      "tag": "워십·라이브"
    }
  ],
  "86-2": [
    {
      "videoId": "RvMDOo7EIbQ",
      "title": "13_주와 함께 가리라 / 14_어린양을 따르리 (Official Lyrics) | 어노인팅예배캠프2015",
      "channel": "ANOINTING",
      "duration": "12:00",
      "tag": "대표 찬양"
    },
    {
      "videoId": "D8ADZTsI8OU",
      "title": "주와 함께 가리라 20230226 광주교회 주일찬양",
      "channel": "Sound of LIFE",
      "duration": "5:12",
      "tag": "은혜 찬양"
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
      "videoId": "wtH7mBP8xwo",
      "title": "주의 거룩하심 생각할때 by 클래식콰이어",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:29",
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
      "videoId": "7I824TYwTGc",
      "title": "주의 나라 세우소서",
      "channel": "마커스워십 Markers Worship - Topic",
      "duration": "5:04",
      "tag": "대표 찬양"
    },
    {
      "videoId": "-EJuwFqBSvM",
      "title": "(분당우리교회 교역자) - 주의 나라 세우소서 ♫",
      "channel": "EJ 행복한사역 (EJ Happy Ministry)",
      "duration": "4:16",
      "tag": "은혜 찬양"
    }
  ],
  "87-2": [
    {
      "videoId": "uOUpjKfqQOY",
      "title": "WELOVE - 기대 [주 안에 우린 하나] (with 천강수/기대 원작자)",
      "channel": "WELOVE CREATIVE TEAM",
      "duration": "5:18",
      "tag": "대표 찬양"
    },
    {
      "videoId": "5P6iasr60iI",
      "title": "기대 (주 안에 우린 하나)",
      "channel": "luna charis",
      "duration": "4:57",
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
      "videoId": "Ooe3h5k4Oa8",
      "title": "주의 도를 by 김정석",
      "channel": "Beecompany 비컴퍼니",
      "duration": "5:36",
      "tag": "대표 찬양"
    },
    {
      "videoId": "w822qGiC7nk",
      "title": "마커스워십 - 주의 도를 Purify my heart (심종호 인도)",
      "channel": "MARKERS WORSHIP",
      "duration": "7:31",
      "tag": "워십·라이브"
    }
  ],
  "88-1": [
    {
      "videoId": "mhWK9pcXbqQ",
      "title": "[골방라이브] 주의 도를 버리고 (성령의 불로)",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "5:02",
      "tag": "대표 찬양"
    },
    {
      "videoId": "N0yDrUCYEi4",
      "title": "[온누리워십] 주의 도를 버리고",
      "channel": "온누리워십",
      "duration": "4:20",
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
      "videoId": "T8NspjZNctA",
      "title": "주의 사랑을 주의 선하심을 | Think About His Love | 2025 SOLA FIDE Conference",
      "channel": "아이자야씩스티원 Isaiah6tyOne",
      "duration": "5:41",
      "tag": "대표 찬양"
    },
    {
      "videoId": "4kIpNxlQGMM",
      "title": "[골방라이브] 짐니(JIMNI) - 주의 사랑을 주의 선하심을",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "5:13",
      "tag": "워십·라이브"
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
      "videoId": "vKKKNKr8Tlk",
      "title": "주의 선하심과 인자하심을 (주리1집)",
      "channel": "트리니티티비",
      "duration": "5:21",
      "tag": "은혜 찬양"
    }
  ],
  "88-4": [
    {
      "videoId": "A018qr6KlgM",
      "title": "주의 손에 나의 손을 포개고  by 강중현",
      "channel": "Beecompany 비컴퍼니",
      "duration": "5:24",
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
      "videoId": "w8kKRGDxAeI",
      "title": "주의 신을 내가 떠나 - 소리엘",
      "channel": "손채형",
      "duration": "5:09",
      "tag": "대표 찬양"
    },
    {
      "videoId": "yW5NmK5MxmI",
      "title": "주의 신을 내가 떠나 Psalm 139:7-14",
      "channel": "어노인팅 Anointing - Topic",
      "duration": "10:25",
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
      "videoId": "veCyU0oUa2c",
      "title": "[작은등불] 주 발 앞에 무릎 꿇고 (주의 옷자락 만지며) / by 신선미",
      "channel": "작은등불",
      "duration": "4:25",
      "tag": "대표 찬양"
    },
    {
      "videoId": "V5E2t4qutFo",
      "title": "[2014 온누리워십 라이브] 주발앞에 무릎꿇고 (2014 Onnuri Worship)",
      "channel": "CGN",
      "duration": "5:53",
      "tag": "워십·라이브"
    }
  ],
  "89-3": [
    {
      "videoId": "TSAI54Yz-9U",
      "title": "주 은혜임을 - 정선경/소진영",
      "channel": "리빙 올리브",
      "duration": "4:06",
      "tag": "대표 찬양"
    },
    {
      "videoId": "7kuBu5Qa3PA",
      "title": "주 은혜임을 - 소진영 인도 | 마커스워십 | Living in Your grace",
      "channel": "MARKERS WORSHIP",
      "duration": "9:00",
      "tag": "워십·라이브"
    },
    {
      "videoId": "rD9sjBBzFiQ",
      "title": "[찬양MR] 주 은혜임을 ( 주 나의 모습 보네 )",
      "channel": "윤슬의 찬양MR",
      "duration": "3:42",
      "tag": "반주·MR"
    }
  ],
  "89-4": [
    {
      "videoId": "11dXtAT_CO8",
      "title": "#104 주의 이름 높이며 주를 찬양하나이다 - The name of the LORD is high",
      "channel": "WORSHIP ALWAYS",
      "duration": "3:08",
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
      "videoId": "YkYD1CKwnYo",
      "title": "주의 이름 높이며 (Rhythm Section & Fill In) - 헤븐피아노 실전 반주악보 6집 수록곡/ Lord I Lift Your Name On High",
      "channel": "헤븐피아노_HeavenPiano",
      "duration": "1:46",
      "tag": "반주·MR"
    }
  ],
  "90-1": [
    {
      "videoId": "SnCwEboe1Oc",
      "title": "주의 전에 나 서 있을 때 feat.주리 _트리니티 2014 워십어게인",
      "channel": "갓피플 찬양",
      "duration": "4:52",
      "tag": "대표 찬양"
    },
    {
      "videoId": "O7asIEN1nlg",
      "title": "주의 전에 나 서 있을 때",
      "channel": "주리 - Topic",
      "duration": "4:49",
      "tag": "은혜 찬양"
    }
  ],
  "90-2": [
    {
      "videoId": "NM0L5Bx3gf0",
      "title": "주는 완전합니다 - 소진영 인도 | 마커스워십 | You are the only one",
      "channel": "MARKERS WORSHIP",
      "duration": "7:08",
      "tag": "대표 찬양"
    },
    {
      "videoId": "GMPE7PU3q2k",
      "title": "주는 완전합니다 - 함은진 작사/소진영 작곡",
      "channel": "리빙 올리브",
      "duration": "5:36",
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
      "videoId": "pBjGMt4TWBA",
      "title": "주님 한분만으로 + 주의 인자하심이 생명보다 나으므로  - 박지현 [17.05.26]",
      "channel": "한성교회 Happy People",
      "duration": "8:09",
      "tag": "대표 찬양"
    },
    {
      "videoId": "zqIJOhVlcfA",
      "title": "찬양 편곡 / 주의 인자하심이 생명보다 나으므로 (숭실대 CCM 전공 앙상블 수업)",
      "channel": "숭실대 CCM 앙상블",
      "duration": "4:47",
      "tag": "은혜 찬양"
    }
  ],
  "90-4": [
    {
      "videoId": "OFKCLS1v4Jw",
      "title": "전능하신 나의 주 하나님은 / 주가 보이신 생명의 길 | 예람워십",
      "channel": "YERAM WORSHIP [편곡자 NAM D]",
      "duration": "5:56",
      "tag": "대표 찬양"
    },
    {
      "videoId": "uAzsv0rnAMk",
      "title": "주가 보이신 생명의 길 | ONEDAY CONFERENCE LIVE | SOLA SCRIPTURA | 아이자야씩스티원 | 전주",
      "channel": "아이자야씩스티원 Isaiah6tyOne",
      "duration": "5:58",
      "tag": "워십·라이브"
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
      "videoId": "_uEkfvEwMpk",
      "title": "CTS기독교방송 - 주성민 목사의 찬양의기도 \"주의 이름 송축하리\"",
      "channel": "JUTV2",
      "duration": "7:23",
      "tag": "대표 찬양"
    },
    {
      "videoId": "D5o6i41USwI",
      "title": "주의 이름 송축하리",
      "channel": "사랑의교회",
      "duration": "4:15",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "LqaJTAmfTRQ",
      "title": "#예배를 위한 CCM 반주&연주곡집 #주의 이름 송축하리 #예배 반주를 위한 피아노 3단 악보",
      "channel": "음악세계",
      "duration": "1:56",
      "tag": "반주·MR"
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
      "videoId": "2h3NUvCikYo",
      "title": "찬양하세 찬양하세 왕께 소리 높여 찬양드리세 (CCM 찬양듣기, 가사포함)",
      "channel": "찬양의불꽃",
      "duration": "3:25",
      "tag": "대표 찬양"
    },
    {
      "videoId": "zpOif_y_qzw",
      "title": "찬양하세 찬양하세 PPT 찬양동영상(전하세 예수5집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "4:24",
      "tag": "워십·라이브"
    },
    {
      "videoId": "0FrmzTmTsMo",
      "title": "찬양하세 (Come let us sing) -  헤븐피아노 실전 반주악보 6집 수록곡/ CCM 피아노 반주 악보는 헤븐피아노 (www.heavenpiano.com)",
      "channel": "헤븐피아노_HeavenPiano",
      "duration": "1:13",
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
      "videoId": "G87_IA4cEKw",
      "title": "창조의 아버지 PPT 찬양동영상(전하세 예수 12집)(올네이션스 경배와 찬양 All Nations Worship & Praise)",
      "channel": "남양주수동은혜교회",
      "duration": "4:08",
      "tag": "대표 찬양"
    },
    {
      "videoId": "GQIpjl5BMgM",
      "title": "창조의 아버지-사랑의교회",
      "channel": "사랑의교회",
      "duration": "4:42",
      "tag": "은혜 찬양"
    }
  ],
  "93-1": [
    {
      "videoId": "F7mruJ8oYa4",
      "title": "채우소서 by 박진희",
      "channel": "Beecompany 비컴퍼니",
      "duration": "4:33",
      "tag": "대표 찬양"
    },
    {
      "videoId": "9S0XmXUsNB4",
      "title": "채우소서  Fill It Up, Please l Anointing CLIP l 22.0224 (재업로드)",
      "channel": "ANOINTING",
      "duration": "7:00",
      "tag": "은혜 찬양"
    }
  ],
  "93-2": [
    {
      "videoId": "rJanHSJwSo8",
      "title": "[처음과나중] SongStory_처음과나중(The beginning and The end)",
      "channel": "예수전도단 화요모임 YWAM Worship Korea",
      "duration": "2:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "2yQKZnSBQBA",
      "title": "[처음과 나중] Track1_나의 눈 열어(Open My Eyes) / 예수전도단 서울화요모임",
      "channel": "예수전도단 화요모임 YWAM Worship Korea",
      "duration": "8:16",
      "tag": "워십·라이브"
    }
  ],
  "93-3": [
    {
      "videoId": "285nWZYxa_Q",
      "title": "천번을 불러도 by 주리 JURI [Produced 이권희]",
      "channel": "Hi music 이권희",
      "duration": "4:01",
      "tag": "대표 찬양"
    },
    {
      "videoId": "WrwxD2o5hCg",
      "title": "천 번을 불러도  ** 소프라노 최정원",
      "channel": "[소프라노 최정원 찬양 OFFICIAL] ",
      "duration": "4:24",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "X79G4v80U_U",
      "title": "천번을 불러도[뮤비+MR]",
      "channel": "최용원",
      "duration": "4:01",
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
      "videoId": "BnIqANp_WYM",
      "title": "천국이 내게 있네 (feat. 주리)",
      "channel": "Yum Pyungahn - Topic",
      "duration": "5:24",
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
      "videoId": "2yCAQZTswy8",
      "title": "때로는 너의 앞에 (축복송 - 송정미) by.러빔 | Bless you 수록곡",
      "channel": "러빔 Luvim ccm",
      "duration": "3:40",
      "tag": "대표 찬양"
    },
    {
      "videoId": "jsBzgpfD8wk",
      "title": "CCM 축복송 송정미",
      "channel": "Kwon Hee's music collection",
      "duration": "4:15",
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
      "videoId": "rMflpTyb97U",
      "title": "F.I.A - 충만 (피아버전) | Filled (FIA.ver)",
      "channel": "F.I.A",
      "duration": "4:11",
      "tag": "대표 찬양"
    },
    {
      "videoId": "feHJe8uG0eA",
      "title": "🎶난 예수로 예수로 예수로 충만하네❤️ 충만 / 이세준 👉 찬양테이블",
      "channel": "CGN SOON",
      "duration": "2:51",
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
      "videoId": "YEuuN_5stFY",
      "title": "Our GOD 크신 내 주님ㅣNameless Camp (ENG POR SPA SUBS)",
      "channel": "Team Luke Worship [팀룩워십]",
      "duration": "4:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "TzTqKkWcSVM",
      "title": "03 크신 내 주님 (Official Lyrics) | 어노인팅예배캠프2018",
      "channel": "ANOINTING",
      "duration": "5:57",
      "tag": "워십·라이브"
    }
  ],
  "95-2": [
    {
      "videoId": "RWwxdmuWC78",
      "title": "파송의노래 ||너의가는길에 주의평강 있으리||#소프라노임청화",
      "channel": "임청화티브이tv",
      "duration": "4:06",
      "tag": "대표 찬양"
    },
    {
      "videoId": "dP68y-5tSq8",
      "title": "파송의 노래 - 고형원 인도, 부흥한국 Sending Songㅣ2017 부흥 20주년 콘서트",
      "channel": "고형원의노래공방 SongStudio KOH",
      "duration": "4:41",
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
      "videoId": "t2WcVsYDHT8",
      "title": "평화의 노래 - 노문환 160422 반야월교회 CTS WEEK 헌신예배",
      "channel": "반야월교회",
      "duration": "4:59",
      "tag": "대표 찬양"
    },
    {
      "videoId": "tFtnbDYhQaI",
      "title": "평화의 노래 (나 어느날 괴로워서..)",
      "channel": "Kyle Park",
      "duration": "4:17",
      "tag": "은혜 찬양"
    }
  ],
  "95-4": [
    {
      "videoId": "pWv41AS52po",
      "title": "에레즈2집 [풀은 마르고 꽃은 시드나] 뮤직비디오!",
      "channel": "안서경",
      "duration": "5:47",
      "tag": "대표 찬양"
    },
    {
      "videoId": "PgVN3tAMjCc",
      "title": "[CCM커버]풀은 마르고 꽃은 시드나 - Cover by Sound of PRAISE",
      "channel": "사오프 Sound of PRAISE",
      "duration": "5:31",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "3JG8hPTxRYU",
      "title": "마커스워십 - 풀은 마르고 (Piano / 정지영 연주)",
      "channel": "MARKERS WORSHIP",
      "duration": "6:37",
      "tag": "반주·MR"
    }
  ],
  "96-1": [
    {
      "videoId": "i33G8U7L0Ns",
      "title": "하나님 날 위해 God Has Prepared for Me   l Anointing CLIP l 22.0303",
      "channel": "ANOINTING",
      "duration": "5:08",
      "tag": "대표 찬양"
    }
  ],
  "96-2": [
    {
      "videoId": "GuUpEujREPw",
      "title": "하나님 어린양 독생자 예수(Lamb of God) - 이승윤 목사: 프로스퀴네오 워십 [19.10.11]",
      "channel": "한성교회 Happy People",
      "duration": "7:06",
      "tag": "대표 찬양"
    },
    {
      "videoId": "rODBLH_6-qw",
      "title": "#111 하나님 어린양 독생자 예수 날 위해 죽으신 주님 - Jesus the Lamb The Lord who died for me",
      "channel": "WORSHIP ALWAYS",
      "duration": "7:41",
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
      "videoId": "OZ5rsH4_cXY",
      "title": "[MV] 유은성 - 하나님만이",
      "channel": "미디어스코프Mediascope",
      "duration": "4:50",
      "tag": "은혜 찬양"
    }
  ],
  "97-1": [
    {
      "videoId": "k9gQsTLaCCc",
      "title": "하나님께서 당신을 통해 - 예수전도단 캠퍼스워십 1집",
      "channel": "큐리",
      "duration": "3:06",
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
      "videoId": "BqDz7o8S7DI",
      "title": "06 하나님의 그늘 아래  (Official Lyrics) | 어노인팅예배캠프2017",
      "channel": "ANOINTING",
      "duration": "7:30",
      "tag": "대표 찬양"
    },
    {
      "videoId": "RaK6yLr1CW0",
      "title": "[골방라이브] 김상진 - 하나님의 그늘 아래 (under the shadow of the almighty)",
      "channel": "달빛마을 (Moonlight Village)",
      "duration": "4:54",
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
      "videoId": "uRsorIufY4s",
      "title": "하나님의 은혜 by 소리엘  \"The Grace of God\" (ENG SUB)",
      "channel": "Beecompany 비컴퍼니",
      "duration": "5:30",
      "tag": "대표 찬양"
    },
    {
      "videoId": "K0Tf0U4fe6E",
      "title": "하나님의 은혜 - 박종호 vol.9",
      "channel": "박종호 TV",
      "duration": "5:13",
      "tag": "은혜 찬양"
    }
  ],
  "98-3": [
    {
      "videoId": "-Vrkzs1TRww",
      "title": "주의 자비가 내려와, 하늘의 해와 달들아 - Just Jesus Worship | 다와요 @7:14",
      "channel": "Just Jesus 저스트 지저스",
      "duration": "7:15",
      "tag": "대표 찬양"
    },
    {
      "videoId": "Up3ZpkI8KQg",
      "title": "하늘의 해와 달들아 [청춘찬양단]",
      "channel": "청춘찬양단",
      "duration": "4:26",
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
      "videoId": "68gxdC3ZpDg",
      "title": "주님의 솜씨(하늘을 바라보라)",
      "channel": "루리집 워십",
      "duration": "4:06",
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
      "videoId": "nUTvfKu7q3c",
      "title": "WELOVE - 하나님의 세계 (with 홍이삭)",
      "channel": "WELOVE CREATIVE TEAM",
      "duration": "4:16",
      "tag": "대표 찬양"
    },
    {
      "videoId": "K9caQYMhaC4",
      "title": "‘하나님의 세계’ by 홍이삭 (Worship Insight: Rushing Water #016)",
      "channel": "Kingdomstation by FRETOE",
      "duration": "3:57",
      "tag": "워십·라이브"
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
      "videoId": "Nx-fUDzEYJM",
      "title": "한 사람 4부 성가합창 - 손경민 성가음반",
      "channel": "손경민성가음반 Soli Deo gloria",
      "duration": "4:56",
      "tag": "은혜 찬양"
    }
  ],
  "101-1": [
    {
      "videoId": "_B0G3W-SJbo",
      "title": "[ UncleYoungber ] 항해자_바리톤 김영재",
      "channel": "UncleYoungber [엉클영버]",
      "duration": "6:04",
      "tag": "대표 찬양"
    },
    {
      "videoId": "zk4ntEY7-O4",
      "title": "항해자,  2025.04.27,  선한목자교회 할렐루야 찬양대,  지휘 신은혜 집사",
      "channel": "선한목자교회 할렐루야 찬양대",
      "duration": "4:50",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "z-iWJuWpT3Q",
      "title": "[MR] 시와그림 - 항해자 with 가사",
      "channel": "윤예배",
      "duration": "5:15",
      "tag": "반주·MR"
    }
  ],
  "101-2": [
    {
      "videoId": "LvfSMit7kJ0",
      "title": "[어노인팅 예배캠프 2015] 12_해가 뜨는 데부터 (Official Lyrics)",
      "channel": "ANOINTING",
      "duration": "8:26",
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
      "videoId": "_uxwYwTBjks",
      "title": "[How to Play] 해가 뜨는 데부터 / 어노인팅 예배캠프 2015 / 메인건반",
      "channel": "진실한피아노",
      "duration": "8:25",
      "tag": "반주·MR"
    }
  ],
  "101-3": [
    {
      "videoId": "GW0a-2iK6eI",
      "title": "행복 (화려하지 않아도 정결하게 사는 삶) | 박하루",
      "channel": "박하대디 워쉽",
      "duration": "4:35",
      "tag": "대표 찬양"
    },
    {
      "videoId": "X_fsGFDZE1o",
      "title": "행복 -   화려하지 않아도 정결하게 사는 삶",
      "channel": "하와이행복한교회 찬양 (이남수 목사)",
      "duration": "4:16",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "qHoJeF694G4",
      "title": "[찬양MR] 행복 D ( 화려하지 않아도 )",
      "channel": "윤슬의 찬양MR",
      "duration": "4:09",
      "tag": "반주·MR"
    }
  ],
  "101-4": [
    {
      "videoId": "Ku3Vh9mzKGM",
      "title": "F.I.A x 나요한 - 하나님의 어린양 (콜라보/피아버전) | Agnus Dei (Collaboration/FIA.ver)",
      "channel": "F.I.A",
      "duration": "4:52",
      "tag": "대표 찬양"
    },
    {
      "videoId": "bDy6Xmcn--0",
      "title": "예수전도단 8집 05 하나님의어린양 (보라세상죄를지고가는)",
      "channel": "My Worship",
      "duration": "4:15",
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
      "videoId": "J22K6aXeGGE",
      "title": "할렐루야 찬양 예수",
      "channel": "Gloria TV",
      "duration": "3:12",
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
      "videoId": "cKqsG1mydBw",
      "title": "할렐루야 전능하신 주께서 다스리네/ 우리 함께 기뻐해 - 옹기장이",
      "channel": "CBSJOY",
      "duration": "5:52",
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
      "videoId": "FNFUvrAO3VQ",
      "title": "01 희망의 노래 (Official Lyrics) | 어노인팅예배캠프2015",
      "channel": "ANOINTING",
      "duration": "4:38",
      "tag": "대표 찬양"
    },
    {
      "videoId": "hiIo8MhKz04",
      "title": "희망의 노래ㅣAnointing CLIP ㅣ24.0509",
      "channel": "ANOINTING",
      "duration": "4:29",
      "tag": "은혜 찬양"
    },
    {
      "videoId": "GVmngG_rhRI",
      "title": "[어노인팅_How To Play] 희망의 노래(Piano)",
      "channel": "ANOINTING",
      "duration": "4:53",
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
