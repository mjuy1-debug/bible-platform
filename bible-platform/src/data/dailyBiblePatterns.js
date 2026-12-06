// src/data/dailyBiblePatterns.js
// '하루 1패턴' 영어 성경 묵상 데이터베이스 (전 365개 고유 구절 100% 맞춤 수록) & 구문 분석 엔진

export const DAILY_BIBLE_PATTERNS = [
  {
    "id": "pat_hos_0606",
    "ref": "호세아 6:6",
    "korVerse": "나는 인애를 원하고 제사를 원치 아니하며 번제보다 하나님을 아는 것을 원하노라",
    "engVerse": "For I desire mercy, not sacrifice, and acknowledgment of God rather than burnt offerings.",
    "pattern": "[주어] + desire [A], not [B], and [C] rather than [D]",
    "meaning": "B보다 A를 원하고, D라기보다는 차라리 C를 원한다 (대조와 본질 강조)",
    "explanation": "\"rather than\"은 두 대상 중 덜 중요한 것을 뒤로하고 본질적인 것을 선택할 때 쓰이는 핵심 비교 표현입니다. 겉치레 의식(제사, 번제)보다 내면의 진실한 긍휼과 하나님을 깊이 아는 친밀함을 하나님이 기뻐하심을 역설합니다.",
    "exampleSentence": "God desires sincere humility rather than outward religious displays.",
    "exampleMeaning": "하나님은 외적인 종교적 과시보다 진실한 겸손을 원하신다.",
    "keyWords": [
      {
        "word": "desire",
        "meaning": "원하고 사모하다"
      },
      {
        "word": "mercy / sacrifice",
        "meaning": "인애(긍휼) / 형식적 제사"
      },
      {
        "word": "rather than",
        "meaning": "~라기보다는 차라리"
      }
    ]
  },
  {
    "id": "pat_psa_02301",
    "ref": "시편 23:1",
    "korVerse": "여호와는 나의 목자시니 내가 부족함이 없으리로다",
    "engVerse": "The Lord is my shepherd, I lack nothing.",
    "pattern": "[주어] is my [역할], I lack [아무것도 부족함 없음]",
    "meaning": "주님은 나의 ~이시니, 내게 부족함이 전혀 없다 (완전한 신뢰와 자족)",
    "explanation": "\"lack nothing\"은 단순히 가진 것이 많다는 뜻이 아니라, 목자 되신 하나님 한 분만으로 영적·삶의 모든 필요가 채워져 완전한 자족과 평안을 누린다는 절대 신뢰의 선포 구문입니다.",
    "exampleSentence": "When Christ is our guide, we lack no good thing in life.",
    "exampleMeaning": "그리스도께서 우리의 인도자이실 때, 우리는 삶에서 어떤 좋은 것도 부족함이 없다.",
    "keyWords": [
      {
        "word": "shepherd",
        "meaning": "목자"
      },
      {
        "word": "lack nothing",
        "meaning": "부족함이 전혀 없다"
      }
    ]
  },
  {
    "id": "pat_psa_119105",
    "ref": "시편 119:105",
    "korVerse": "주의 말씀은 내 발에 등이요 내 길에 빛이니이다",
    "engVerse": "Your word is a lamp for my feet, a light on my path.",
    "pattern": "[A] is a lamp for [B], a light on [C]",
    "meaning": "A는 B를 비추는 등불이요, C를 밝히는 빛이다 (은유적 인도 패턴)",
    "explanation": "어두운 밤길에 발 바로 앞을 비추는 등불처럼, 하나님의 말씀이 매 순간 신자의 걸음과 인생 행로를 실족하지 않게 인도함을 비유적으로 찬양하는 대표 패턴입니다.",
    "exampleSentence": "God’s wisdom is a true compass for my decisions and a light on my future.",
    "exampleMeaning": "하나님의 지혜는 내 결정의 참된 나침반이며 내 미래를 비추는 빛이다.",
    "keyWords": [
      {
        "word": "lamp for my feet",
        "meaning": "내 발의 등불"
      },
      {
        "word": "light on my path",
        "meaning": "내 길의 밝은 빛"
      }
    ]
  },
  {
    "id": "pat_psa_12101",
    "ref": "시편 121:1-2",
    "korVerse": "내가 산을 향하여 눈을 들리라 나의 도움이 어디서 올꼬 나의 도움이 천지를 지으신 여호와에게서로다",
    "engVerse": "I lift up my eyes to the mountains — where does my help come from? My help comes from the Lord, the Maker of heaven and earth.",
    "pattern": "Where does [A] come from? My [A] comes from [공급원]",
    "meaning": "나의 ~가 어디서 오는가? 나의 ~는 바로 ...에게서 온다 (문답식 신앙 고백)",
    "explanation": "질문과 답변 형식을 통해 인간적인 해결책을 넘어 천지를 지으신 창조주 하나님만이 유일하고 절대적인 도움의 원천임을 확고히 선언하는 시적 수사 패턴입니다.",
    "exampleSentence": "Where does our true peace come from? Our peace comes from the Prince of Peace.",
    "exampleMeaning": "우리의 참된 평안은 어디서 오는가? 우리의 평안은 평강의 왕에게서 온다.",
    "keyWords": [
      {
        "word": "lift up my eyes",
        "meaning": "눈을 들어 바라보다"
      },
      {
        "word": "Maker of heaven and earth",
        "meaning": "천지를 지으신 여호와"
      }
    ]
  },
  {
    "id": "pat_psa_03704",
    "ref": "시편 37:4",
    "korVerse": "또 여호와를 기뻐하라 저가 네 마음의 소원을 이루어 주시리로다",
    "engVerse": "Take delight in the Lord, and he will give you the desires of your heart.",
    "pattern": "Take delight in [대상], and [주어] will give you [선물] (명령문 + and)",
    "meaning": "~ 안에서 기뻐하라, 그리하면 그분이 ~를 너에게 주실 것이다",
    "explanation": "\"Take delight in\"은 감정의 문제를 넘어 하나님과의 교제 자체를 최고의 기쁨으로 삼는 능동적 결단을 뜻합니다. 명령문 뒤의 \"and\"는 \"~하라, 그러면 축복이 임하리라\"는 언약적 인과관계를 나타냅니다.",
    "exampleSentence": "Take delight in God’s holy presence, and He will fill your soul with joy.",
    "exampleMeaning": "하나님의 거룩한 임재 안에서 기뻐하라, 그리하면 그분이 네 영혼을 기쁨으로 채우실 것이다.",
    "keyWords": [
      {
        "word": "take delight in",
        "meaning": "~을 깊이 기뻐하고 즐거워하다"
      },
      {
        "word": "desires of your heart",
        "meaning": "네 마음의 소원"
      }
    ]
  },
  {
    "id": "pat_psa_04205",
    "ref": "시편 42:5",
    "korVerse": "내 영혼아 네가 어찌하여 낙망하며 어찌하여 내 속에서 불안하여 하는고 너는 하나님을 바라라",
    "engVerse": "Why, my soul, are you downcast? Why so disturbed within me? Put your hope in God, for I will yet praise him, my Savior and my God.",
    "pattern": "Why are you [부정적 감정]? Put your hope in [대상], for [확신의 찬양]",
    "meaning": "어찌하여 낙심하는가? 하나님께 소망을 두어라, 왜냐하면 내가 여전히 그분을 찬양할 것이기 때문이다",
    "explanation": "자신의 흔들리는 마음에 직접 영적인 질문을 던지며 하나님께 소망을 두도록 결단하는 자기 권면(Self-Exhortation) 패턴입니다. \"Put your hope in\"은 적극적인 신뢰의 위탁을 뜻합니다.",
    "exampleSentence": "Why be afraid of tomorrow? Put your hope in Jesus, for He holds all eternity.",
    "exampleMeaning": "어찌하여 내일을 두려워하는가? 예수님께 소망을 두라, 그분이 모든 영원을 붙들고 계시기 때문이다.",
    "keyWords": [
      {
        "word": "downcast / disturbed",
        "meaning": "낙망한 / 속에서 불안해하는"
      },
      {
        "word": "put your hope in",
        "meaning": "~에게 소망을 두다"
      },
      {
        "word": "yet praise him",
        "meaning": "오히려 주를 찬송하다"
      }
    ]
  },
  {
    "id": "pat_psa_02701",
    "ref": "시편 27:1",
    "korVerse": "여호와는 나의 빛이요 나의 구원이시니 내가 누구를 두려워하리요",
    "engVerse": "The Lord is my light and my salvation — whom shall I fear? The Lord is the stronghold of my life — of whom shall I be afraid?",
    "pattern": "[주어] is my [방패/구원] — whom shall I [두려워하다]?",
    "meaning": "주님이 나의 ~이시니, 내가 누구를 두려워하겠는가? (반어적 담대함)",
    "explanation": "하나님이 빛과 구원, 생명의 요새이심을 고백한 후 \"내가 누구를 무서워하리요?\"라는 반어 의문문(Rhetorical Question)을 통해 어떤 대적이나 위협 앞에서도 두려움이 없음을 강력하게 선언합니다.",
    "exampleSentence": "Christ is our eternal protector — of what circumstance shall we be afraid?",
    "exampleMeaning": "그리스도께서 우리의 영원한 보호자이시니, 우리가 어떤 상황을 무서워하겠는가?",
    "keyWords": [
      {
        "word": "stronghold of my life",
        "meaning": "내 생명의 능력(요새)"
      },
      {
        "word": "whom shall I fear",
        "meaning": "내가 누구를 두려워하리요"
      }
    ]
  },
  {
    "id": "pat_psa_06303",
    "ref": "시편 63:3",
    "korVerse": "주의 인자가 생명보다 나으므로 내 입술이 주를 찬양할 것이라",
    "engVerse": "Because your love is better than life, my lips will glorify you.",
    "pattern": "Because [A] is better than [B], [주어] will [행동]",
    "meaning": "A가 B보다 더 낫기 때문에, 나는 ~할 것이다 (가치 비교와 찬양 결단)",
    "explanation": "\"better than\"은 비교급 구문으로, 세상에서 가장 귀한 육신의 목숨(life)보다 하나님의 변함없는 언약적 사랑(Covenant Love)이 훨씬 더 값지고 영원함을 고백하는 최상급 가치관을 보여줍니다.",
    "exampleSentence": "Because God’s grace is sweeter than worldly success, my heart rejoices in Him.",
    "exampleMeaning": "하나님의 은혜가 세상의 성공보다 달콤하기에, 내 마음은 주님 안에서 기뻐한다.",
    "keyWords": [
      {
        "word": "better than life",
        "meaning": "육신의 생명보다 더 나은"
      },
      {
        "word": "glorify",
        "meaning": "찬양하며 영광 돌리다"
      }
    ]
  },
  {
    "id": "pat_pro_00305",
    "ref": "잠언 3:5-6",
    "korVerse": "너는 마음을 다하여 여호와를 의뢰하고 네 명철을 의지하지 말라",
    "engVerse": "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
    "pattern": "Trust in [대상] and lean not on [자기 확신]; submit to [대상], and [결과]",
    "meaning": "온 마음으로 ~를 신뢰하고 네 자신의 명철에 기대지 말라. 모든 길에서 그분을 인정하라, 그리하면 네 길을 곧게 펴시리라",
    "explanation": "\"lean not on\"은 스스로의 지혜나 계산에 기대지 말라는 엄중한 경고이며, \"make your paths straight\"는 장애물을 치우고 하나님이 기뻐하시는 형통과 의의 길로 인도하신다는 축복의 관용구입니다.",
    "exampleSentence": "Trust in the Father in all decisions, and He will guide your future securely.",
    "exampleMeaning": "모든 결정 속에서 아버지를 신뢰하라, 그리하면 그분이 네 미래를 안전하게 인도하실 것이다.",
    "keyWords": [
      {
        "word": "lean not on",
        "meaning": "의지하여 기대지 말라"
      },
      {
        "word": "submit to",
        "meaning": "모든 길에서 인정하고 맡기다"
      },
      {
        "word": "make ~ straight",
        "meaning": "네 길을 곧고 평탄케 하시다"
      }
    ]
  },
  {
    "id": "pat_jhn_00316",
    "ref": "요한복음 3:16",
    "korVerse": "하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니 이는 저를 믿는 자마다 멸망치 않고 영생을 얻게 하려 하심이니라",
    "engVerse": "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
    "pattern": "God so [동사] that [결과절], that whoever [조건] shall not [A] but [B]",
    "meaning": "너무나도 ~하여 그 결과 ...하셨으니, 누구든지 ~하는 자는 A하지 않고 B를 얻으리라",
    "explanation": "영어 구문의 정수인 \"so... that (너무 ~해서 ...하다)\" 강조 원인-결과절과 \"not A but B (A가 아니라 B)\" 대조 구조가 결합되어 복음의 절대적인 사랑과 구원의 약속을 선포합니다.",
    "exampleSentence": "Jesus so loved us that He gave His life, that whoever follows Him shall walk in light.",
    "exampleMeaning": "예수님이 우리를 너무나 사랑하사 목숨을 주셨으니, 누구든지 그분을 따르는 자는 빛 가운데 걸을 것이다.",
    "keyWords": [
      {
        "word": "so ~ that",
        "meaning": "이처럼 너무 ~하시어 그 결과"
      },
      {
        "word": "perish",
        "meaning": "멸망하다"
      },
      {
        "word": "eternal life",
        "meaning": "영생"
      }
    ]
  },
  {
    "id": "pat_jhn_01427",
    "ref": "요한복음 14:27",
    "korVerse": "평안을 너희에게 끼치노니 곧 나의 평안을 너희에게 주노라 내가 너희에게 주는 것은 세상이 주는 것 같지 아니하니라 너희는 마음에 근심도 말고 두려워하지도 말라",
    "engVerse": "Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.",
    "pattern": "I do not [동사] as [비교 대상] does. Do not let your heart be [형용사]",
    "meaning": "세상이 주는 방식과 같이 주지 아니하노라. 너희 마음이 근심하지 않게 하라",
    "explanation": "\"as the world gives\"는 세상의 일시적이고 조건적인 평안과 그리스도께서 주시는 영원하고 무조건적인 평강의 질적 차이를 대조하며, \"Do not let your hearts be troubled\"는 마음에 평안을 지키라는 명령적 권면입니다.",
    "exampleSentence": "Christ loves us not as the world loves, but with an unfailing and eternal bond.",
    "exampleMeaning": "그리스도께서는 세상이 사랑하는 방식이 아니라, 결코 끊어지지 않는 영원한 끈으로 우리를 사랑하신다.",
    "keyWords": [
      {
        "word": "as the world gives",
        "meaning": "세상이 주는 것 같이"
      },
      {
        "word": "let ~ be troubled",
        "meaning": "마음이 근심하게 내버려 두다"
      }
    ]
  },
  {
    "id": "pat_php_00413",
    "ref": "빌립보서 4:13",
    "korVerse": "내게 능력 주시는 자 안에서 내가 모든 것을 할 수 있느니라",
    "engVerse": "I can do all this through him who gives me strength.",
    "pattern": "I can do [모든 일] through [대상] who gives me [필요한 은혜]",
    "meaning": "나에게 ~를 주시는 그분을 통하여 나는 이 모든 것을 감당할 수 있다",
    "explanation": "\"through him who...\"는 신자의 능력이 스스로에게서 나오는 것이 아니라 은혜와 능력을 끊임없이 부어주시는 그리스도를 통로로 삼을 때 어떤 환경에서도 자족하고 이겨낼 수 있음을 고백하는 관계사 수식 패턴입니다.",
    "exampleSentence": "We can overcome every trial through the Savior who loves us unconditionally.",
    "exampleMeaning": "우리를 무조건적으로 사랑하시는 구주를 통하여 우리는 모든 시련을 이겨낼 수 있다.",
    "keyWords": [
      {
        "word": "do all this",
        "meaning": "모든 형편을 감당해 내다"
      },
      {
        "word": "through him who",
        "meaning": "능력 주시는 그분 안에서"
      }
    ]
  },
  {
    "id": "pat_php_00406",
    "ref": "빌립보서 4:6-7",
    "korVerse": "아무 것도 염려하지 말고 오직 모든 일에 기도와 간구로, 너희 구할 것을 감사함으로 하나님께 아뢰라",
    "engVerse": "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.",
    "pattern": "Do not be anxious about [A], but in every situation, by [기도] with thanksgiving, present [요구] to God",
    "meaning": "어떤 것도 염려하지 말고, 모든 상황에서 감사함과 기도로 너희의 간구를 하나님께 올려드리라",
    "explanation": "\"Do not... but...\"의 완벽한 대조 구조입니다. 염려(Anxiety)를 기도로 전환하되 불평이 아닌 이미 받은 은혜에 대한 \"감사(with thanksgiving)\"를 동반하여 하나님께 아뢰는 영적 승리의 공식입니다.",
    "exampleSentence": "Do not worry about the unknown future, but in deep prayer, place your burdens before the Lord.",
    "exampleMeaning": "알지 못하는 미래에 대해 걱정하지 말고, 깊은 기도 가운데 네 모든 짐을 주님 앞에 내려놓으라.",
    "keyWords": [
      {
        "word": "be anxious about",
        "meaning": "~에 대해 염려하다"
      },
      {
        "word": "with thanksgiving",
        "meaning": "감사함으로 아뢰다"
      },
      {
        "word": "present ~ to God",
        "meaning": "간구를 하나님께 올려 드리다"
      }
    ]
  },
  {
    "id": "pat_rom_00828",
    "ref": "로마서 8:28",
    "korVerse": "우리가 알거니와 하나님을 사랑하는 자들에게는 모든 것이 합력하여 선을 이루느니라",
    "engVerse": "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.",
    "pattern": "We know that in all things God works for the good of those who [조건절]",
    "meaning": "우리는 모든 일 속에서 하나님이 ~하는 자들의 유익(선)을 위하여 역사하심을 확신한다",
    "explanation": "\"work for the good of...\"는 현재 겪는 고난과 시련까지도 합력하여 궁극적인 영적 승리와 구원의 선을 이루어내시는 하나님의 절대 주권과 섭리를 굳게 믿는 지식과 확신의 고백입니다.",
    "exampleSentence": "We know that through every storm, God is preparing a greater blessing for His faithful children.",
    "exampleMeaning": "우리는 모든 폭풍을 통하여, 하나님께서 신실한 자녀들을 위해 더 큰 축복을 준비하고 계심을 알고 있다.",
    "keyWords": [
      {
        "word": "in all things",
        "meaning": "모든 일 가운데서"
      },
      {
        "word": "work for the good",
        "meaning": "합력하여 선을 이루시다"
      },
      {
        "word": "according to his purpose",
        "meaning": "그분의 뜻(부르심)대로"
      }
    ]
  },
  {
    "id": "pat_isa_04110",
    "ref": "이사야 41:10",
    "korVerse": "두려워 말라 내가 너와 함께 함이니라 놀라지 말라 나는 네 하나님이 됨이니라",
    "engVerse": "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.",
    "pattern": "Do not fear, for I am with you; I will [도우심1] and [도우심2]; I will uphold you with [수단]",
    "meaning": "두려워하지 마라, 내가 너와 함께함이라. 내가 너를 강하게 하고 도울 것이며 나의 오른손으로 너를 붙들리라",
    "explanation": "이유를 나타내는 \"for\"절과 하나님의 신실한 약속을 나타내는 3중 \"I will\" 선포가 결합되어, 신자가 어떤 절망 속에서도 결코 혼자가 아니며 하나님의 전능하신 손에 붙들려 있음을 보증합니다.",
    "exampleSentence": "Do not lose heart in the dark, for the Lord will strengthen your spirit and guide your steps.",
    "exampleMeaning": "어둠 속에서 낙심하지 말라, 주께서 네 영혼을 강건케 하시고 네 걸음을 인도하실 것이기 때문이다.",
    "keyWords": [
      {
        "word": "be dismayed",
        "meaning": "놀라고 기가 꺾이다"
      },
      {
        "word": "strengthen and help",
        "meaning": "굳세게 하고 도와주다"
      },
      {
        "word": "uphold",
        "meaning": "의로운 손으로 꼭 붙들어 주다"
      }
    ]
  },
  {
    "id": "pat_mic_00608",
    "ref": "미가 6:8",
    "korVerse": "사람아 주께서 선한 것이 무엇임을 네게 보이셨나니 여호와께서 네게 구하시는 것이 오직 공의를 행하며 인자를 사랑하며 겸손히 네 하나님과 함께 행하는 것이 아니냐",
    "engVerse": "He has shown you, O mortal, what is good. And what does the Lord require of you? To act justly and to love mercy and to walk humbly with your God.",
    "pattern": "What does [주어] require of you? To [행동1], to [행동2], and to [행동3]",
    "meaning": "주님께서 너에게 요구하시는 것이 무엇인가? 바로 공의를 행하고, 긍휼을 사랑하며, 겸손히 동행하는 것이다",
    "explanation": "수사의문문 뒤에 3개의 to 부정사 병렬구조(To act... to love... to walk...)를 사용하여, 하나님과의 올바른 관계에서 흘러나오는 신앙의 3대 핵심 실천 덕목을 선명하게 제시합니다.",
    "exampleSentence": "What does true love require of us? To forgive patiently and to serve others with a pure heart.",
    "exampleMeaning": "참된 사랑이 우리에게 요구하는 것은 무엇인가? 오래 참고 용서하며 순전한 마음으로 이웃을 섬기는 것이다.",
    "keyWords": [
      {
        "word": "require of",
        "meaning": "네게 구하시고 원하시다"
      },
      {
        "word": "act justly / love mercy",
        "meaning": "공의를 행함 / 인자를 사랑함"
      },
      {
        "word": "walk humbly with",
        "meaning": "겸손히 ~와 함께 동행하다"
      }
    ]
  },
  {
    "id": "pat_gal_00220",
    "ref": "갈라디아서 2:20",
    "korVerse": "내가 그리스도와 함께 십자가에 못 박혔나니 그런즉 이제는 내가 산 것이 아니요 오직 내 안에 그리스도께서 사신 것이라",
    "engVerse": "I have been crucified with Christ and I no longer live, but Christ lives in me. The life I now live in the body, I live by faith in the Son of God, who loved me and gave himself for me.",
    "pattern": "I no longer [동사1], but [주어] lives in me. The life I now live, I live by faith in [대상]",
    "meaning": "이제는 내가 사는 것이 아니요 오직 내 안에 ~께서 사시는 것이라. 내가 이제 사는 삶은 ~를 믿는 믿음 안에서 사는 것이라",
    "explanation": "\"no longer A, but B (더 이상 A가 아니라 B이다)\" 대조 구문과 \"live by faith in (~을 믿는 믿음으로 살아가다)\" 표현을 통해 옛 자아의 죽음과 부활하신 그리스도와 연합된 새로운 생명의 정체성을 선포합니다.",
    "exampleSentence": "We no longer walk in darkness, but Christ shines through our lives every day.",
    "exampleMeaning": "우리는 더 이상 어둠 속을 걷지 아니하며, 오직 그리스도께서 매일 우리의 삶을 통해 빛을 비추신다.",
    "keyWords": [
      {
        "word": "be crucified with",
        "meaning": "~와 함께 십자가에 못 박히다"
      },
      {
        "word": "no longer live",
        "meaning": "이제는 내가 산 것이 아니다"
      },
      {
        "word": "live by faith in",
        "meaning": "~을 믿는 믿음 안에서 살다"
      }
    ]
  },
  {
    "id": "pat_mat_01128",
    "ref": "마태복음 11:28",
    "korVerse": "수고하고 무거운 짐진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라",
    "engVerse": "Come to me, all you who are weary and burdened, and I will give you rest.",
    "pattern": "Come to [초대자], all you who are [형용사/분사], and I will give you [선물]",
    "meaning": "~하여 지치고 짐 진 자들아 모두 내게로 오라, 그리하면 내가 너희에게 참된 쉼을 주리라",
    "explanation": "\"Come to me... and I will...\"은 예수님의 가장 따뜻한 초대의 패턴입니다. 관계대명사절 \"all you who are...\"가 지치고 곤고한 모든 영혼을 부르시는 주님의 무조건적인 자비를 나타냅니다.",
    "exampleSentence": "Come to the Savior, all you who thirst for righteousness, and He will satisfy your heart.",
    "exampleMeaning": "의에 주리고 목마른 자들아 모두 구주께 나아오라, 그리하면 그분이 네 마음을 만족케 하시리라.",
    "keyWords": [
      {
        "word": "weary and burdened",
        "meaning": "수고하고 무거운 짐 진"
      },
      {
        "word": "give you rest",
        "meaning": "너희를 편히 쉬게 하리라"
      }
    ]
  },
  {
    "id": "pat_1co_01304",
    "ref": "고린도전서 13:4",
    "korVerse": "사랑은 오래 참고 사랑은 온유하며 투기하는 자가 되지 아니하며",
    "engVerse": "Love is patient, love is kind. It does not envy, it does not boast, it is not proud.",
    "pattern": "Love is [긍정적 성품], it does not [부정적 행위]",
    "meaning": "사랑은 ~하고 ~하다. 사랑은 결코 ~하지 아니한다 (사랑의 본질 정의)",
    "explanation": "단순한 be동사 서술어와 부정 조동사(does not, is not)의 리드미컬한 반복을 통해 아가페 사랑의 본질을 가장 명확하고 웅장하게 규정하는 성경 최고의 문학적 패턴입니다.",
    "exampleSentence": "True kindness is selfless; it does not seek personal recognition or reward.",
    "exampleMeaning": "참된 친절은 이타적이며, 개인적인 인정이나 보상을 구하지 않는다.",
    "keyWords": [
      {
        "word": "patient / kind",
        "meaning": "오래 참고 / 온유한"
      },
      {
        "word": "envy / boast",
        "meaning": "투기하다 / 자랑하다"
      }
    ]
  },
  {
    "id": "pat_gen_00101",
    "ref": "창세기 1:1",
    "korVerse": "태초에 하나님이 천지를 창조하시니라",
    "engVerse": "In the beginning God created the heavens and the earth.",
    "pattern": "In the beginning [주어] created [목적어]",
    "meaning": "태초에 ~께서 온 세상을 창조하셨느니라 (기원과 창조의 대선언)",
    "explanation": "\"In the beginning\"은 성경 전체의 문을 여는 시공간의 기원 구문이며, 하나님(God)이 모든 존재하는 것들의 유일한 시작이자 절대 창조주이심을 선포하는 장엄한 패턴입니다.",
    "exampleSentence": "In the beginning of every single day, dedicate your thoughts to God.",
    "exampleMeaning": "매일의 시작마다 네 모든 생각을 하나님께 구별하여 올려드리라.",
    "keyWords": [
      {
        "word": "in the beginning",
        "meaning": "태초에"
      },
      {
        "word": "created",
        "meaning": "말씀으로 창조하셨다"
      },
      {
        "word": "heavens and the earth",
        "meaning": "하늘과 땅 (온 천지)"
      }
    ]
  },
  {
    "id": "pat_ecc_01213",
    "ref": "전도서 12:13",
    "korVerse": "일의 결국을 다 들었으니 하나님을 경외하고 그의 명령들을 지킬지어다 이것이 모든 사람의 본분이니라",
    "engVerse": "Fear God and keep his commandments, for this is the duty of all mankind.",
    "pattern": "Fear [A] and keep [B], for this is [C] (인생 본분 선포)",
    "meaning": "A를 경외하고 B를 지키라, 왜냐하면 이것이 C이기 때문이다",
    "explanation": "전도서 전체의 최종 결론으로, 명령문 뒤에 \"for(왜냐하면)\" 이유 부사절이 결합되어 하나님을 경외하고 순종하는 삶이야말로 인간 존재의 가장 본질적인 사명이자 마땅한 도리임을 선포하는 장엄한 패턴입니다.",
    "exampleSentence": "Love the Lord and walk in His truth, for this is the true joy of believers.",
    "exampleMeaning": "주님을 사랑하고 그분의 진리 안에서 걸으라, 왜냐하면 이것이 성도의 참된 기쁨이기 때문이다.",
    "keyWords": [
      {
        "word": "fear God",
        "meaning": "하나님을 경외하다"
      },
      {
        "word": "duty of all mankind",
        "meaning": "모든 사람의 본분"
      }
    ]
  },
  {
    "id": "pat_ecc_01201",
    "ref": "전도서 12:1",
    "korVerse": "너는 청년의 때 곧 곤고한 날이 이르기 전, 나는 아무 낙이 없다고 할 해가 가깝기 전에 너의 창조자를 기억하라",
    "engVerse": "Remember your Creator in the days of your youth, before the days of trouble come.",
    "pattern": "Remember [A] in [때/시절], before [환난/노년의 날] come (인생의 우선순위)",
    "meaning": "어려움과 곤고한 날이 이르기 전에, 가장 젊고 귀한 시절에 네 창조주를 기억하라",
    "explanation": "\"Remember ~ before ...\" 패턴은 세월이 흘러 힘을 잃고 후회하기 전, 인생의 가장 밝고 활동적인 시기에 하나님을 삶의 첫 자리에 모시라는 엄숙하고 따뜻한 지혜자의 권면입니다.",
    "exampleSentence": "Remember the Lord in your daily youth, before the storms of life arrive.",
    "exampleMeaning": "인생의 거센 폭풍이 닥치기 전에, 매일의 젊음 속에서 주님을 기억하라.",
    "keyWords": [
      {
        "word": "in the days of your youth",
        "meaning": "청년의 때에"
      },
      {
        "word": "days of trouble",
        "meaning": "곤고한 날"
      }
    ]
  },
  {
    "id": "pat_v_001",
    "ref": "이사야 40:31",
    "korVerse": "오직 여호와를 앙망하는 자는 새 힘을 얻으리니 독수리의 날개치며 올라감 같을 것이요 달음박질하여도 곤비치 아니하겠고 걸어가도 피곤치 아니하리로다",
    "engVerse": "But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.",
    "pattern": "those who [동사] will [동사원형] (~하는 이들은 …하리라)",
    "meaning": "~하는 자들은 반드시 …할 것이다 (대상 특정 + 미래 확신)",
    "explanation": "복수 선행사 'those who'로 여호와를 앙망하는 믿음의 사람들을 콕 짚어 준 뒤, 네 개의 'will + 동사'를 겹쳐 지치지 않는 새 힘의 약속을 웅장하게 노래합니다.",
    "exampleSentence": "Those who wait upon the Lord in quiet prayer will renew their tired hearts.",
    "exampleMeaning": "고요한 기도 가운데 주님을 기다리는 이들은 지친 마음을 새롭게 회복할 것이다.",
    "keyWords": [
      {
        "word": "hope in ~",
        "meaning": "~을 소망하며 의지하다"
      },
      {
        "word": "renew",
        "meaning": "새롭게 하다, 회복시키다"
      },
      {
        "word": "grow weary",
        "meaning": "지치다, 곤비해지다"
      }
    ]
  },
  {
    "id": "pat_v_002",
    "ref": "히브리서 11:1",
    "korVerse": "믿음은 바라는 것들의 실상이요 보지 못하는 것들의 증거니",
    "engVerse": "Now faith is confidence in what we hope for and assurance about what we do not see.",
    "pattern": "confidence in what [주어+동사] (~에 대한 확신)",
    "meaning": "우리가 ~하는 것에 대한 흔들림 없는 확신",
    "explanation": "관계대명사 'what(우리가 바라는 것들)' 앞에 전치사 'in / about'을 나란히 세워, 믿음이 막연한 감정이 아니라 보이지 않는 실재에 근거한 확증임을 선명하게 정의합니다.",
    "exampleSentence": "Faith gives us quiet confidence in what God has faithfully promised ahead.",
    "exampleMeaning": "믿음은 하나님께서 앞으로 신실히 약속하신 일에 대한 고요한 확신을 우리에게 준다.",
    "keyWords": [
      {
        "word": "confidence in",
        "meaning": "~에 대한 확신"
      },
      {
        "word": "hope for",
        "meaning": "~을 소망하다"
      },
      {
        "word": "assurance",
        "meaning": "보증, 확실한 증거"
      }
    ]
  },
  {
    "id": "pat_v_003",
    "ref": "마태복음 6:33",
    "korVerse": "너희는 먼저 그의 나라와 그의 의를 구하라 그리하면 이 모든 것을 너희에게 더하시리라",
    "engVerse": "But seek first his kingdom and his righteousness, and all these things will be given to you as well.",
    "pattern": "seek first [목적어], and [결과절] (먼저 ~을 구하라, 그리하면)",
    "meaning": "무엇보다 먼저 ~을 구하라, 그러면 나머지도 더하여 주실 것이다",
    "explanation": "명령문 바로 뒤에 'first'를 놓아 삶의 최우선 순위를 못 박고, 등위접속사 'and'로 먼저 하나님 나라를 구한 자에게 따라오는 아버지의 공급을 약속합니다.",
    "exampleSentence": "Seek first a gentle spirit each morning, and peace will follow your steps.",
    "exampleMeaning": "매일 아침 온유한 영을 먼저 구하라, 그리하면 평강이 네 걸음을 따를 것이다.",
    "keyWords": [
      {
        "word": "seek first",
        "meaning": "가장 먼저 구하다, 우선시하다"
      },
      {
        "word": "righteousness",
        "meaning": "의로움, 하나님의 의"
      },
      {
        "word": "as well",
        "meaning": "또한, 덤으로 함께"
      }
    ]
  },
  {
    "id": "pat_v_004",
    "ref": "잠언 16:9",
    "korVerse": "사람이 마음으로 자기의 길을 계획할지라도 그 걸음을 인도하는 자는 여호와시니라",
    "engVerse": "In their hearts humans plan their course, but the Lord establishes their steps.",
    "pattern": "In [소유격] hearts [주어+동사], but [반전절] (마음으로는 ~하나, 그러나)",
    "meaning": "사람이 속으로 ~을 계획할지라도, 결국 ~하시는 분은 주님이시다",
    "explanation": "앞절에서 인간이 할 수 있는 계획('plan')을 인정하면서도 역접 접속사 'but'을 통해 최종 걸음을 세우고 확정하시는 분('establishes')은 여호와이심을 대비합니다.",
    "exampleSentence": "We often sketch out our dreams, but God establishes the safest road for us.",
    "exampleMeaning": "우리는 종종 우리의 꿈을 그려 보지만, 하나님께서 가장 안전한 길을 세워 주신다.",
    "keyWords": [
      {
        "word": "plan one's course",
        "meaning": "자신의 행로를 계획하다"
      },
      {
        "word": "establish",
        "meaning": "굳게 세우다, 인도해 확정하다"
      },
      {
        "word": "steps",
        "meaning": "발걸음, 행보"
      }
    ]
  },
  {
    "id": "pat_v_005",
    "ref": "야고보서 1:5",
    "korVerse": "너희 중에 누구든지 지혜가 부족하거든 모든 사람에게 후히 주시고 꾸짖지 아니하시는 하나님께 구하라 그리하면 주시리라",
    "engVerse": "If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault, and it will be given to you.",
    "pattern": "If any of you [동사], you should [명령/조언] (누구든지 ~한다면)",
    "meaning": "너희 중 누구라도 ~이 부족하다면, ~께 구해야 한다",
    "explanation": "조건절 'If any of you~'로 예외 없는 모든 성도를 부르고, 계속적 용법의 관계절 'who gives generously without ~'로 꾸짖지 않고 베푸시는 하나님 성품을 묘사합니다.",
    "exampleSentence": "If any of us feels lost today, we should turn to God who listens without blame.",
    "exampleMeaning": "오늘 우리 중 누구든 길을 잃은 듯하다면, 책망 없이 들으시는 하나님께로 돌이켜야 한다.",
    "keyWords": [
      {
        "word": "lack wisdom",
        "meaning": "지혜가 부족하다"
      },
      {
        "word": "generously",
        "meaning": "후하게, 아낌없이"
      },
      {
        "word": "without finding fault",
        "meaning": "꾸짖거나 탓하지 않고"
      }
    ]
  },
  {
    "id": "pat_v_006",
    "ref": "여호수아 1:9",
    "korVerse": "내가 네게 명한 것이 아니냐 마음을 강하게 하고 담대히 하라 두려워 말며 놀라지 말라 네가 어디로 가든지 네 하나님 여호와가 너와 함께 하느니라 하시니라",
    "engVerse": "Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
    "pattern": "[주어] will be with you wherever you go (어디로 가든지 함께하리라)",
    "meaning": "네가 어느 곳으로 가든지 주께서 항상 너와 함께 계실 것이다",
    "explanation": "'Be strong / Do not be afraid'라는 격려의 명령 뒤에 복합관계부사 'wherever you go'를 붙여, 장소와 상황의 제한 없이 동행하시는 임재의 약속을 완성합니다.",
    "exampleSentence": "Do not shrink back in fear, for God's mercy goes with you wherever you travel.",
    "exampleMeaning": "두려움에 움츠러들지 말라, 네가 어디를 여행하든 하나님의 자비가 함께 가시기 때문이다.",
    "keyWords": [
      {
        "word": "courageous",
        "meaning": "담대한, 용기 있는"
      },
      {
        "word": "be discouraged",
        "meaning": "낙심하다, 기가 꺾이다"
      },
      {
        "word": "wherever",
        "meaning": "~하는 어디든지"
      }
    ]
  },
  {
    "id": "pat_v_007",
    "ref": "예레미야 29:11",
    "korVerse": "나 여호와가 말하노라 너희를 향한 나의 생각은 내가 아나니 재앙이 아니라 곧 평안이요 너희 장래에 소망을 주려하는 생각이라",
    "engVerse": "\"For I know the plans I have for you,\" declares the Lord, \"plans to prosper you and not to harm you, plans to give you hope and a future.\"",
    "pattern": "plans to [동사1] and not to [동사2] (~이 아니라 ~하려는 계획)",
    "meaning": "너를 해하려는 것이 아니라 번영과 소망을 주시려는 계획",
    "explanation": "핵심 명사 'plans'를 'to prosper', 'not to harm', 'to give' 세 개의 to부정사가 잇달아 수식하며 우리 미래를 향한 하나님의 선한 의도를 입체적으로 펼쳐 보입니다.",
    "exampleSentence": "Our Father holds plans to heal our wounds and to build a hopeful tomorrow.",
    "exampleMeaning": "우리 아버지께서는 우리의 상처를 치유하고 소망찬 내일을 세우실 계획을 품고 계신다.",
    "keyWords": [
      {
        "word": "prosper",
        "meaning": "번영하게 하다, 평안으로 잘되게 하다"
      },
      {
        "word": "harm",
        "meaning": "해를 입히다, 상하게 하다"
      },
      {
        "word": "hope and a future",
        "meaning": "소망과 장래"
      }
    ]
  },
  {
    "id": "pat_v_008",
    "ref": "잠언 4:23",
    "korVerse": "무릇 지킬만한 것보다 더욱 네 마음을 지키라 생명의 근원이 이에서 남이니라",
    "engVerse": "Above all else, guard your heart, for everything you do flows from it.",
    "pattern": "Above all else, [명령문], for [이유] (무엇보다도 ~하라)",
    "meaning": "다른 모든 것보다 최우선으로 ~하라, 왜냐하면 그곳에서 모든 삶이 흘러나오기 때문이다",
    "explanation": "문두 강조구 'Above all else'로 중요도를 최상위로 끌어올리고, 'flow from it'이라는 물줄기 비유로 마음이 삶의 근원임을 설명합니다.",
    "exampleSentence": "Above all else, protect your inner peace, for your words and deeds flow from it.",
    "exampleMeaning": "무엇보다도 네 내면의 평강을 지키라, 네 말과 행동이 그곳에서 흘러나오기 때문이다.",
    "keyWords": [
      {
        "word": "above all else",
        "meaning": "무엇보다도, 지킬 만한 것보다 더욱"
      },
      {
        "word": "guard your heart",
        "meaning": "네 마음을 굳게 지키다"
      },
      {
        "word": "flow from",
        "meaning": "~에서 흘러나오다"
      }
    ]
  },
  {
    "id": "pat_v_009",
    "ref": "베드로전서 5:7",
    "korVerse": "너희 염려를 다 주께 맡겨 버리라 이는 저가 너희를 권고하심이니라",
    "engVerse": "Cast all your anxiety on him because he cares for you.",
    "pattern": "Cast [목적어] on [대상] because [이유] (~을 그분께 던져 맡기라)",
    "meaning": "그분께서 너를 친히 돌보시기 때문에 네 모든 염려를 맡겨 버리라",
    "explanation": "힘껏 던져 넘긴다는 동사 'Cast ~ on'과 인격적 돌봄을 뜻하는 'care for'가 만나, 혼자 끙끙 앓는 불안을 하나님께 통째로 넘기는 신뢰의 몸짓을 보여줍니다.",
    "exampleSentence": "Cast every heavy worry on the Lord today because He genuinely cares for you.",
    "exampleMeaning": "주님께서 너를 진실히 돌보시기에 오늘 무거운 걱정 모두를 주께 맡겨 드리라.",
    "keyWords": [
      {
        "word": "cast ~ on",
        "meaning": "~을 …에게 던져 맡기다"
      },
      {
        "word": "anxiety",
        "meaning": "염려, 불안"
      },
      {
        "word": "care for",
        "meaning": "~을 소중히 돌보다, 권고하다"
      }
    ]
  },
  {
    "id": "pat_v_010",
    "ref": "신명기 6:4-5",
    "korVerse": "이스라엘아 들으라 우리 하나님 여호와는 오직 하나인 여호와시니 너는 마음을 다하고 성품을 다하고 힘을 다하여 네 하나님 여호와를 사랑하라",
    "engVerse": "Hear, O Israel: The Lord our God, the Lord is one. Love the Lord your God with all your heart and with all your soul and with all your strength.",
    "pattern": "with all your [1] and with all your [2] and with all your [3]",
    "meaning": "온 마음과 온 영혼과 온 힘을 다하여",
    "explanation": "전치사구 'with all your ~'를 세 번 겹쳐 반복하는 점층 구조로, 삶의 일부가 아닌 전 존재를 다해 드리는 사랑의 온전함을 강조합니다.",
    "exampleSentence": "Serve your family and neighbors with all your heart, with all your time, and with all your grace.",
    "exampleMeaning": "온 마음과 온 시간과 온 은혜를 다하여 가족과 이웃을 섬기라.",
    "keyWords": [
      {
        "word": "Hear",
        "meaning": "귀 기울여 들으라"
      },
      {
        "word": "soul",
        "meaning": "영혼, 목숨, 성품"
      },
      {
        "word": "strength",
        "meaning": "힘, 능력"
      }
    ]
  },
  {
    "id": "pat_v_011",
    "ref": "요한복음 14:6",
    "korVerse": "예수께서 가라사대 내가 곧 길이요 진리요 생명이니 나로 말미암지 않고는 아버지께로 올 자가 없느니라",
    "engVerse": "Jesus answered, \"I am the way and the truth and the life. No one comes to the Father except through me.\"",
    "pattern": "No one [동사] except through [유일한 통로] (~을 통하지 않고는 아무도)",
    "meaning": "~를 말미암지 않고서는 결코 아무도 ~할 수 없다",
    "explanation": "전체 부정 주어 'No one'과 예외 전치사구 'except through'가 결합해, 예수 그리스도만이 하나님 아버지께로 나아가는 유일하고 완전한 길임을 단호히 밝힙니다.",
    "exampleSentence": "No one finds lasting peace except through the grace of Jesus Christ.",
    "exampleMeaning": "예수 그리스도의 은혜를 통하지 않고서는 아무도 영원한 평안을 찾을 수 없다.",
    "keyWords": [
      {
        "word": "the way",
        "meaning": "유일한 길"
      },
      {
        "word": "except through",
        "meaning": "~을 통하지 않고서는"
      },
      {
        "word": "no one",
        "meaning": "아무도 ~않다"
      }
    ]
  },
  {
    "id": "pat_v_012",
    "ref": "에베소서 2:8",
    "korVerse": "너희가 그 은혜를 인하여 믿음으로 말미암아 구원을 얻었나니 이것이 너희에게서 난 것이 아니요 하나님의 선물이라",
    "engVerse": "For it is by grace you have been saved, through faith — and this is not from yourselves, it is the gift of God.",
    "pattern": "It is by [은혜] that you have been [수동태] (오직 ~로 말미암아)",
    "meaning": "바로 ~를 통하여 너희가 구원을 얻었나니",
    "explanation": "'It is by grace ~' 강조 구문과 현재완료 수동태 'have been saved'를 결합해 구원이 인간의 행위가 아닌 이미 완수된 하나님의 선물임을 선포합니다.",
    "exampleSentence": "It is by pure mercy that our broken lives have been restored today.",
    "exampleMeaning": "오늘 우리의 깨어진 삶이 회복된 것은 오직 순전한 자비 덕분이다.",
    "keyWords": [
      {
        "word": "by grace",
        "meaning": "은혜로 말미암아"
      },
      {
        "word": "be saved",
        "meaning": "구원을 얻다"
      },
      {
        "word": "the gift of God",
        "meaning": "하나님의 값없는 선물"
      }
    ]
  },
  {
    "id": "pat_v_013",
    "ref": "이사야 43:19",
    "korVerse": "보라 내가 새 일을 행하리니 이제 나타낼 것이라 너희가 그것을 알지 못하겠느냐 정녕히 내가 광야에 길과 사막에 강을 내리니",
    "engVerse": "See, I am doing a new thing! Now it springs up; do you not perceive it? I am making a way in the wilderness and streams in the wasteland.",
    "pattern": "See, I am doing [목적어]! Do you not [질문]? (보라, 내가 지금)",
    "meaning": "보라, 내가 새 일을 행하고 있노라! 너희가 그것을 깨닫지 못하느냐?",
    "explanation": "감탄사 'See!'와 현재진행형 'am doing'으로 하나님의 역사가 먼 미래가 아니라 지금 당장 싹트고('spring up') 있음을 생동감 있게 일깨웁니다.",
    "exampleSentence": "Look closely, God is making a fresh stream in the dry desert of your wait.",
    "exampleMeaning": "가까이 보라, 하나님께서 네 기다림의 메마른 사막 한가운데 새 시내를 내고 계신다.",
    "keyWords": [
      {
        "word": "spring up",
        "meaning": "싹트다, 솟아오르다"
      },
      {
        "word": "perceive",
        "meaning": "깨닫다, 알아차리다"
      },
      {
        "word": "wilderness / wasteland",
        "meaning": "광야 / 황무한 사막"
      }
    ]
  },
  {
    "id": "pat_v_014",
    "ref": "잠언 17:22",
    "korVerse": "마음의 즐거움은 양약이라도 심령의 근심은 뼈로 마르게 하느니라",
    "engVerse": "A cheerful heart is good medicine, but a crushed spirit dries up the bones.",
    "pattern": "[A] is good medicine, but [B] dries up ~ (A는 좋은 약이지만 B는)",
    "meaning": "A는 몸과 마음을 살리는 양약이나, B는 기력을 마르게 한다",
    "explanation": "은유 'is good medicine'과 구동사 'dry up(바짝 마르게 하다)'을 대조해, 마음의 기쁨과 근심이 육체 건강과 직결됨을 시적으로 그려냅니다.",
    "exampleSentence": "A grateful word is good medicine, but bitter envy dries up inner joy.",
    "exampleMeaning": "감사하는 말 한마디는 좋은 보약이지만, 쓰디쓴 시기는 내면의 기쁨을 마르게 한다.",
    "keyWords": [
      {
        "word": "cheerful heart",
        "meaning": "즐겁고 기쁜 마음"
      },
      {
        "word": "crushed spirit",
        "meaning": "상하고 꺾인 심령"
      },
      {
        "word": "dry up",
        "meaning": "바짝 마르게 하다"
      }
    ]
  },
  {
    "id": "pat_v_015",
    "ref": "요한일서 4:19",
    "korVerse": "우리가 사랑함은 그가 먼저 우리를 사랑하셨음이라",
    "engVerse": "We love because he first loved us.",
    "pattern": "We [동사] because he first [과거동사] (우리가 ~함은 그가 먼저)",
    "meaning": "우리가 ~할 수 있는 이유는 주님께서 먼저 우리를 ~하셨기 때문이다",
    "explanation": "단 7단어로 이루어진 간결한 문장에서 'first'라는 부사 하나가 사랑의 주도권과 근원이 오직 하나님께 있음을 명쾌하게 밝힙니다.",
    "exampleSentence": "We forgive others freely because Christ first forgave our deepest sins.",
    "exampleMeaning": "우리가 다른 이들을 기꺼이 용서할 수 있음은 그리스도께서 먼저 우리의 깊은 죄를 사하셨기 때문이다.",
    "keyWords": [
      {
        "word": "first",
        "meaning": "먼저, 최초로"
      },
      {
        "word": "because",
        "meaning": "~하기 때문에 (근거)"
      },
      {
        "word": "loved us",
        "meaning": "우리를 사랑하셨다"
      }
    ]
  },
  {
    "id": "pat_v_016",
    "ref": "출애굽기 14:14",
    "korVerse": "여호와께서 너희를 위하여 싸우시리니 너희는 가만히 있을지니라",
    "engVerse": "The Lord will fight for you; you need only to be still.",
    "pattern": "[주어] will fight for [대상]; you need only to [동사원형]",
    "meaning": "~께서 너를 대신해 싸우시리니, 너희는 그저 ~하기만 하면 된다",
    "explanation": "'need only to be still'은 아무것도 못 하는 무력함이 아니라, 하나님이 앞서 싸우심을 믿고 불필요한 동요를 멈추어 잠잠히 서 있으라는 신뢰의 표현입니다.",
    "exampleSentence": "God will fight for your peace; you need only to stay calm and trust His timing.",
    "exampleMeaning": "하나님께서 네 평강을 위해 싸우시리니, 너는 그저 평온히 주님의 때를 믿기만 하면 된다.",
    "keyWords": [
      {
        "word": "fight for",
        "meaning": "~을 대신하여 싸우다"
      },
      {
        "word": "need only to ~",
        "meaning": "단지 ~하기만 하면 되다"
      },
      {
        "word": "be still",
        "meaning": "잠잠히 있다, 동요하지 않다"
      }
    ]
  },
  {
    "id": "pat_v_017",
    "ref": "마태복음 28:20",
    "korVerse": "내가 너희에게 분부한 모든 것을 가르쳐 지키게 하라 볼지어다 내가 세상 끝날까지 너희와 항상 함께 있으리라 하시니라",
    "engVerse": "And teaching them to obey everything I have commanded you. And surely I am with you always, to the very end of the age.",
    "pattern": "surely I am with you always, to [끝 시점] (반드시 끝날까지 항상)",
    "meaning": "볼지어다, 내가 세상 끝날까지 언제나 너희 곁에 있노라",
    "explanation": "확신 부사 'surely'와 'always, to the very end of the age'를 짝지어, 단 하루의 공백도 없이 이어지는 주님의 영원한 동행을 보증합니다.",
    "exampleSentence": "Surely Christ walks beside you always, to the very last mile of your journey.",
    "exampleMeaning": "분명히 그리스도께서 네 순례길의 마지막 한 걸음까지 항상 곁에서 동행하신다.",
    "keyWords": [
      {
        "word": "obey",
        "meaning": "순종하다, 지켜 행하다"
      },
      {
        "word": "surely",
        "meaning": "분명히, 볼지어다"
      },
      {
        "word": "to the very end",
        "meaning": "끝날까지 온전히"
      }
    ]
  },
  {
    "id": "pat_v_018",
    "ref": "시편 119:114",
    "korVerse": "주는 나의 은신처요 방패시라 내가 주의 말씀을 바라나이다",
    "engVerse": "You are my refuge and my shield; I have put my hope in your word.",
    "pattern": "You are my [피난처]; I have put my hope in [대상]",
    "meaning": "주님은 나의 피난처이시기에, 내가 ~에 내 소망을 두었나이다",
    "explanation": "현재완료 'have put my hope in'은 과거에 한 번 소망을 둔 것이 지금 이 순간까지도 흔들림 없이 계속 이어지고 있음을 강조합니다.",
    "exampleSentence": "You are my quiet shelter; I have put my hope in your unchanging promises.",
    "exampleMeaning": "주님은 나의 고요한 쉼터이시니, 제가 변치 않는 주의 약속에 소망을 두었나이다.",
    "keyWords": [
      {
        "word": "refuge",
        "meaning": "은신처, 피난처"
      },
      {
        "word": "shield",
        "meaning": "방패, 보호막"
      },
      {
        "word": "put one's hope in",
        "meaning": "~에 소망을 두다"
      }
    ]
  },
  {
    "id": "pat_v_019",
    "ref": "로마서 12:2",
    "korVerse": "너희는 이 세대를 본받지 말고 오직 마음을 새롭게 함으로 변화를 받아 하나님의 선하시고 기뻐하시고 온전하신 뜻이 무엇인지 분별하도록 하라",
    "engVerse": "Do not conform to the pattern of this world, but be transformed by the renewing of your mind. Then you will be able to test and approve what God's will is — his good, pleasing and perfect will.",
    "pattern": "be transformed by the renewing of [목적어] (~의 새로워짐으로 변화받다)",
    "meaning": "~이 날마다 새로워짐을 통해 완전히 변화되라",
    "explanation": "명령형 수동태 'be transformed'와 수단 전치사구 'by the renewing of'를 통해, 내 힘으로 겉만 고치는 것이 아니라 성령께서 생각을 새롭게 하실 때 진짜 변화가 일어남을 가르칩니다.",
    "exampleSentence": "Be transformed by the renewing of your perspective through daily scripture reading.",
    "exampleMeaning": "매일 성경을 읽으며 네 시선이 새로워짐을 통해 삶의 변화를 입으라.",
    "keyWords": [
      {
        "word": "conform to",
        "meaning": "~을 본받다, 세상에 맞추다"
      },
      {
        "word": "be transformed",
        "meaning": "변화를 받다, 탈바꿈하다"
      },
      {
        "word": "approve",
        "meaning": "옳다고 분별해 인정하다"
      }
    ]
  },
  {
    "id": "pat_v_020",
    "ref": "예레미야 33:3",
    "korVerse": "너는 내게 부르짖으라 내가 네게 응답하겠고 네가 알지 못하는 크고 비밀한 일을 네게 보이리라",
    "engVerse": "Call to me and I will answer you and tell you great and unsearchable things you do not know.",
    "pattern": "Call to [대상] and I will [응답1] and [응답2] (~에게 부르짖으라, 그러면)",
    "meaning": "나를 향해 부르짖으라, 그리하면 내가 대답하고 비밀한 일을 보이리라",
    "explanation": "'Call to me' 뒤에 두 개의 약속 동사 'answer'와 'tell'을 연결하고, 관계대명사가 생략된 'things you do not know'로 인간의 예상을 넘는 하나님의 응답을 예고합니다.",
    "exampleSentence": "Call to the Lord tonight, and He will answer you and reveal paths you never imagined.",
    "exampleMeaning": "오늘 밤 주님께 부르짖으라, 그리하면 네가 상상도 못 한 길을 보이시며 응답하시리라.",
    "keyWords": [
      {
        "word": "call to",
        "meaning": "~에게 부르짖어 기도하다"
      },
      {
        "word": "unsearchable",
        "meaning": "측량할 수 없는, 크고 비밀한"
      },
      {
        "word": "answer",
        "meaning": "대답하다, 응답하다"
      }
    ]
  },
  {
    "id": "pat_v_021",
    "ref": "욥기 23:10",
    "korVerse": "나의 가는 길을 오직 그가 아시나니 그가 나를 단련하신 후에는 내가 정금 같이 나오리라",
    "engVerse": "But he knows the way that I take; when he has tested me, I will come forth as gold.",
    "pattern": "when [주어] has tested [목적어], I will come forth as [결과]",
    "meaning": "그분께서 나를 연단하신 뒤에는 내가 ~처럼 빛나며 나오리라",
    "explanation": "시간 부사절의 현재완료 'has tested'는 시련이 끝나고 통과한 직후의 시점을 가리키며, 'come forth as gold'는 제련을 마친 정금처럼 순결히 드러남을 뜻합니다.",
    "exampleSentence": "When winter has passed over the garden, new blossoms will come forth in beauty.",
    "exampleMeaning": "정원의 겨울이 지나가고 나면, 새 꽃들이 아름답게 피어 나올 것이다.",
    "keyWords": [
      {
        "word": "the way that I take",
        "meaning": "내가 걸어가는 길"
      },
      {
        "word": "test",
        "meaning": "단련하다, 시험해 제련하다"
      },
      {
        "word": "come forth as gold",
        "meaning": "정금 같이 나오다"
      }
    ]
  },
  {
    "id": "pat_v_022",
    "ref": "히브리서 12:2",
    "korVerse": "믿음의 주요 또 온전케 하시는 이인 예수를 바라보자 저는 그 앞에 있는 즐거움을 위하여 십자가를 참으사 부끄러움을 개의치 아니하시더니 하나님 보좌 우편에 앉으셨느니라",
    "engVerse": "Fixing our eyes on Jesus, the pioneer and perfecter of faith.",
    "pattern": "Fixing our eyes on [대상], the [동격 명사] (~께 시선을 고정하며)",
    "meaning": "~의 시작이자 완성자이신 예수님께 우리 눈을 고정하자",
    "explanation": "분사구문 'Fixing our eyes on'은 경주자가 좌우를 두리번거리지 않고 오직 결승선의 한 점만 뚫어지게 바라보는 영적 집중력을 뜻합니다.",
    "exampleSentence": "Fixing our eyes on Christ keeps us steady even when the wind rises around us.",
    "exampleMeaning": "그리스도께 시선을 고정할 때 주변에 거센 바람이 불어도 우리는 흔들리지 않는다.",
    "keyWords": [
      {
        "word": "fix one's eyes on",
        "meaning": "~에게 시선을 고정하다"
      },
      {
        "word": "pioneer",
        "meaning": "창시자, 믿음의 주(개척자)"
      },
      {
        "word": "perfecter",
        "meaning": "온전케 하시는 이, 완성자"
      }
    ]
  },
  {
    "id": "pat_v_023",
    "ref": "창세기 12:1-2",
    "korVerse": "여호와께서 아브람에게 이르시되 너는 너의 본토 친척 아비 집을 떠나 내가 네게 지시할 땅으로 가라 내가 너로 큰 민족을 이루고 네게 복을 주어 네 이름을 창대케 하리니 너는 복의 근원이 될지라",
    "engVerse": "The Lord had said to Abram, \"Go from your country, your people and your father's household to the land I will show you. I will make you into a great nation, and I will bless you; I will make your name great, and you will be a blessing.\"",
    "pattern": "Go from [떠날 곳] to [향할 곳]; I will make you [복의 정체성]",
    "meaning": "익숙한 곳을 떠나 내가 지시할 곳으로 가라; 내가 너를 ~로 세우리라",
    "explanation": "'from A to B' 구조로 안락함을 떠나는 순종의 이동을 먼저 요청하고, 'and you will be a blessing'으로 나 혼자 누리는 복을 넘어 흘려보내는 존재 자체로의 축복을 선언합니다.",
    "exampleSentence": "Step out from old fears into God's calling, and your life will become a blessing to others.",
    "exampleMeaning": "오랜 두려움에서 벗어나 하나님의 부르심으로 나아가라, 네 삶이 이웃에게 복이 될 것이다.",
    "keyWords": [
      {
        "word": "household",
        "meaning": "아비의 집, 가문"
      },
      {
        "word": "make ~ great",
        "meaning": "~을 창대하게 만들다"
      },
      {
        "word": "be a blessing",
        "meaning": "복의 근원(통로)이 되다"
      }
    ]
  },
  {
    "id": "pat_v_024",
    "ref": "요한복음 1:12",
    "korVerse": "영접하는 자 곧 그 이름을 믿는 자들에게는 하나님의 자녀가 되는 권세를 주셨으니",
    "engVerse": "Yet to all who did receive him, to those who believed in his name, he gave the right to become children of God.",
    "pattern": "to all who [조건], he gave the right to become [신분]",
    "meaning": "~하는 모든 사람들에게, 그분은 ~이 되는 권세를 주셨다",
    "explanation": "수여대상 'to all who ~'를 문장 앞쪽에 먼저 세워, 혈통이나 공로 없이 누구든 예수님을 영접하기만 하면 하나님의 자녀라는 법적·영적 권세('the right')가 주어짐을 선포합니다.",
    "exampleSentence": "To all who open their hearts in trust, God gives the joy to live as His beloved children.",
    "exampleMeaning": "신뢰로 마음을 여는 모든 이들에게 하나님은 사랑받는 자녀로 살아갈 기쁨을 주신다.",
    "keyWords": [
      {
        "word": "receive",
        "meaning": "영접하다, 모셔 들이다"
      },
      {
        "word": "the right to become",
        "meaning": "~이 되는 권세, 자격"
      },
      {
        "word": "children of God",
        "meaning": "하나님의 자녀들"
      }
    ]
  },
  {
    "id": "pat_v_025",
    "ref": "시편 130:1",
    "korVerse": "여호와여 내가 깊은 데서 주께 부르짖었나이다",
    "engVerse": "Out of the depths I cry to you, Lord.",
    "pattern": "Out of [장소/상황] I [동사] to you (~의 한복판에서 주께 부르짖나이다)",
    "meaning": "깊은 심연 속에서조차 내가 주님을 향해 외칩니다",
    "explanation": "전치사구 'Out of the depths'를 문두로 끌어내 도치함으로써, 발이 닿지 않는 절망의 밑바닥에서 터져 나오는 다급하고 정직한 기도의 절실함을 극대화합니다.",
    "exampleSentence": "Out of quiet loneliness I lift my voice to you, my faithful Shepherd.",
    "exampleMeaning": "고요한 외로움 속에서 제가 신실하신 목자 주님께 목소리를 높여 부르짖습니다.",
    "keyWords": [
      {
        "word": "out of ~",
        "meaning": "~의 안에서부터, ~을 벗어나려"
      },
      {
        "word": "the depths",
        "meaning": "깊은 곳, 절망의 심연"
      },
      {
        "word": "cry to",
        "meaning": "~에게 간절히 부르짖다"
      }
    ]
  },
  {
    "id": "pat_v_026",
    "ref": "고린도전서 13:13",
    "korVerse": "그런즉 믿음, 소망, 사랑, 이 세가지는 항상 있을 것인데 그 중에 제일은 사랑이라",
    "engVerse": "And now these three remain: faith, hope and love. But the greatest of these is love.",
    "pattern": "these [숫자] remain: [A, B, C]. But the greatest of these is [C]",
    "meaning": "이 세 가지는 항상 남을 것이지만, 그중에서 가장 위대한 것은 ~이다",
    "explanation": "자동사 'remain(사라지지 않고 영원히 남다)'과 최상급 명사화 표현 'the greatest of these'가 어우러져 신앙 덕목들의 우선순위를 단숨에 정리합니다.",
    "exampleSentence": "Many tasks fade away, but the greatest gift we leave behind is sincere love.",
    "exampleMeaning": "많은 일들이 사라지지만, 우리가 남기는 가장 위대한 선물은 진실한 사랑이다.",
    "keyWords": [
      {
        "word": "remain",
        "meaning": "항상 남아 있다, 영속하다"
      },
      {
        "word": "these three",
        "meaning": "믿음·소망·사랑 이 세 가지"
      },
      {
        "word": "the greatest",
        "meaning": "가장 위대한 것, 제일"
      }
    ]
  },
  {
    "id": "pat_v_027",
    "ref": "전도서 3:11",
    "korVerse": "하나님이 모든 것을 지으시되 때를 따라 아름답게 하셨고 또 사람에게 영원을 사모하는 마음을 주셨느니라 그러나 하나님의 하시는 일의 시종을 사람으로 측량할 수 없게 하셨도다",
    "engVerse": "He has made everything beautiful in its time. He has also set eternity in the human heart; yet no one can fathom what God has done from beginning to end.",
    "pattern": "[주어] has made [목적어] [형용사] in its time (~을 때에 맞게 아름답게)",
    "meaning": "각각의 고유한 때에 따라 모든 것을 아름답게 빚으셨다",
    "explanation": "5형식 'made everything beautiful' 뒤에 'in its time'을 붙여, 지금 당장이 아니라 하나님이 정하신 제때에 모든 일이 조화를 이룸을 말합니다.",
    "exampleSentence": "God makes even quiet seasons fruitful in their proper time.",
    "exampleMeaning": "하나님은 고요한 기다림의 계절조차 그 합당한 때에 열매 맺게 하신다.",
    "keyWords": [
      {
        "word": "in its time",
        "meaning": "제때에, 때를 따라"
      },
      {
        "word": "eternity",
        "meaning": "영원, 영원을 사모하는 마음"
      },
      {
        "word": "fathom",
        "meaning": "헤아리다, 깊이 측량하다"
      }
    ]
  },
  {
    "id": "pat_v_028",
    "ref": "야고보서 2:17",
    "korVerse": "이와 같이 행함이 없는 믿음은 그 자체가 죽은 것이라",
    "engVerse": "In the same way, faith by itself, if it is not accompanied by action, is dead.",
    "pattern": "by itself, if it is not accompanied by [요소], is [형용사]",
    "meaning": "그 자체만으로는, 만일 ~이 뒤따르지 않는다면 생명이 없는 것이다",
    "explanation": "'by itself(홀로 떨어져서)'와 수동 구문 'accompanied by(동반되다)'를 통해 믿음과 삶 속의 행함이 결코 분리될 수 없는 한 몸임을 선명히 보여줍니다.",
    "exampleSentence": "Kind intention by itself, if not accompanied by caring action, brings little comfort.",
    "exampleMeaning": "선한 의도 그 자체만으로는, 돌보는 행동이 뒤따르지 않을 때 큰 위로를 주지 못한다.",
    "keyWords": [
      {
        "word": "by itself",
        "meaning": "그 자체만으로, 홀로"
      },
      {
        "word": "be accompanied by",
        "meaning": "~이 동반되다, 수반되다"
      },
      {
        "word": "action",
        "meaning": "실제 행함, 실천"
      }
    ]
  },
  {
    "id": "pat_v_029",
    "ref": "민수기 6:24-26",
    "korVerse": "여호와는 네게 복을 주시고 너를 지키시기를 원하며 여호와는 그 얼굴로 네게 비취사 은혜 베푸시기를 원하며 여호와는 그 얼굴을 네게로 향하여 드사 평강주시기를 원하노라 할지니라 하라",
    "engVerse": "The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you; the Lord turn his face toward you and give you peace.",
    "pattern": "The Lord make [대상] [동사원형] on you (~께서 네게 얼굴을 비추시길)",
    "meaning": "주님께서 그분의 얼굴을 네게 환히 비추시기를 원하노라 (기원문)",
    "explanation": "기원/축복을 나타내는 가정법 현재 'make + 목적어 + 동사원형(make his face shine)'과 'turn ~ toward'가 어우러져 하나님의 은총과 평강을 비는 제사장 축복문을 이룹니다.",
    "exampleSentence": "May the Lord make His peace rest upon your household throughout this week.",
    "exampleMeaning": "이번 한 주 동안 주님께서 그분의 평강이 너희 가정 위에 머물게 하시기를 원하노라.",
    "keyWords": [
      {
        "word": "keep",
        "meaning": "지키다, 안전히 보호하다"
      },
      {
        "word": "make ~ shine on",
        "meaning": "~이 … 위에 빛나게 하시다"
      },
      {
        "word": "be gracious to",
        "meaning": "~에게 은혜를 베푸시다"
      }
    ]
  },
  {
    "id": "pat_v_030",
    "ref": "마태복음 5:3-4",
    "korVerse": "심령이 가난한 자는 복이 있나니 천국이 저희 것임이요 애통하는 자는 복이 있나니 저희가 위로를 받을 것임이요",
    "engVerse": "Blessed are the poor in spirit, for theirs is the kingdom of heaven. Blessed are those who mourn, for they will be comforted.",
    "pattern": "Blessed are [대상], for [이유/약속] (~하는 자는 복이 있나니)",
    "meaning": "~하는 사람들이 복되다, 왜냐하면 그들에게 ~이 주어질 것이기 때문이다",
    "explanation": "형용사 'Blessed'를 문장 맨 앞에 배치한 도치 구문으로, 천국의 참된 행복이 조건의 풍요가 아니라 하나님을 갈망하는 심령 위에 있음을 선포합니다.",
    "exampleSentence": "Blessed are the humble in spirit, for their hearts remain open to daily grace.",
    "exampleMeaning": "마음이 겸손한 자들은 복이 있나니, 매일의 은혜를 향해 그들의 마음이 열려 있기 때문이다.",
    "keyWords": [
      {
        "word": "blessed",
        "meaning": "참으로 복이 있는"
      },
      {
        "word": "poor in spirit",
        "meaning": "심령이 가난한"
      },
      {
        "word": "mourn / be comforted",
        "meaning": "애통하다 / 위로를 받다"
      }
    ]
  },
  {
    "id": "pat_v_031",
    "ref": "스바냐 3:17",
    "korVerse": "너의 하나님 여호와가 너의 가운데 계시니 그는 구원을 베푸실 전능자시라 그가 너로 인하여 기쁨을 이기지 못하여 하시며 너를 잠잠히 사랑하시며 너로 인하여 즐거이 부르며 기뻐하시리라 하리라",
    "engVerse": "The Lord your God is with you, the Mighty Warrior who saves. He will take great delight in you; in his love he will no longer rebuke you, but will rejoice over you with singing.",
    "pattern": "[주어] will take great delight in [대상] (~을 인하여 크게 기뻐하시리라)",
    "meaning": "주께서 너로 말미암아 기쁨을 이기지 못하실 것이다",
    "explanation": "'take great delight in'은 억지 미소가 아니라 가슴 벅찬 사랑의 환희를 뜻하며, 'rejoice over ~ with singing'이 하나님께서 당신의 자녀를 보며 노래하시는 장면을 그립니다.",
    "exampleSentence": "A loving Father takes great delight in every small step His children take toward Him.",
    "exampleMeaning": "사랑 많은 아버지는 자녀가 주님께 다가가는 작은 발걸음 하나에도 크게 기뻐하신다.",
    "keyWords": [
      {
        "word": "Mighty Warrior",
        "meaning": "구원을 베푸실 전능한 용사"
      },
      {
        "word": "take delight in",
        "meaning": "~을 크게 기뻐하다"
      },
      {
        "word": "rebuke",
        "meaning": "책망하다, 꾸짖다"
      }
    ]
  },
  {
    "id": "pat_v_032",
    "ref": "잠언 16:3",
    "korVerse": "너의 행사를 여호와께 맡기라 그리하면 너의 경영하는 것이 이루리라",
    "engVerse": "Commit to the Lord whatever you do, and he will establish your plans.",
    "pattern": "Commit to the Lord whatever you do, and [결과] (무엇을 하든 맡기라)",
    "meaning": "네가 행하는 무엇이든지 여호와께 위탁하라, 그러면 계획을 세워 주시리라",
    "explanation": "명령 동사 'Commit ~ to'와 복합관계대명사 'whatever you do'의 결합으로, 크고 작은 일의 구분 없이 모든 수고를 주님 손에 맡길 때 이루어짐을 약속합니다.",
    "exampleSentence": "Commit to God whatever lies ahead this morning, and He will steady your hands.",
    "exampleMeaning": "오늘 아침 앞에 놓인 무엇이든 하나님께 맡기라, 그분이 네 손을 든든히 붙드실 것이다.",
    "keyWords": [
      {
        "word": "commit to",
        "meaning": "~에게 온전히 맡기다, 위탁하다"
      },
      {
        "word": "whatever",
        "meaning": "~하는 무엇이든지"
      },
      {
        "word": "establish one's plans",
        "meaning": "경영하는 계획을 이루어 세우다"
      }
    ]
  },
  {
    "id": "pat_v_033",
    "ref": "베드로전서 2:9",
    "korVerse": "오직 너희는 택하신 족속이요 왕같은 제사장들이요 거룩한 나라요 그의 소유된 백성이니 이는 너희를 어두운 데서 불러내어 그의 기이한 빛에 들어가게 하신 자의 아름다운 덕을 선전하게 하려 하심이라",
    "engVerse": "But you are a chosen people, a royal priesthood, a holy nation, God's special possession, that you may declare the praises of him who called you out of darkness into his wonderful light.",
    "pattern": "that you may declare [목적어] of him who [관계절] (~을 선전하게 하려)",
    "meaning": "우리를 빛으로 불러내신 분의 아름다운 덕을 선포하게 하려 하심이라",
    "explanation": "목적 접속사 'that you may~'가 우리가 택하신 족속, 왕 같은 제사장이 된 궁극적 이유—우리를 어둠에서 기이한 빛으로 부르신 주님의 찬양을 세상에 전함—를 밝힙니다.",
    "exampleSentence": "God calls us into peace that we may show His kindness to a weary world.",
    "exampleMeaning": "하나님께서 우리를 평안으로 부르심은 지친 세상에 그분의 선하심을 드러내려 하심이다.",
    "keyWords": [
      {
        "word": "royal priesthood",
        "meaning": "왕 같은 제사장"
      },
      {
        "word": "declare the praises",
        "meaning": "아름다운 덕(찬송)을 선전하다"
      },
      {
        "word": "out of darkness",
        "meaning": "어두운 데에서 나와"
      }
    ]
  },
  {
    "id": "pat_v_034",
    "ref": "여호수아 1:8",
    "korVerse": "이 율법책을 네 입에서 떠나지 말게 하며 주야로 그것을 묵상하여 그 가운데 기록한대로 다 지켜 행하라 그리하면 네 길이 평탄하게 될 것이라 네가 형통하리라",
    "engVerse": "Keep this Book of the Law always on your lips; meditate on it day and night, so that you may be careful to do everything written in it. Then you will be prosperous and successful.",
    "pattern": "so that you may be careful to [행동] (주의 깊게 지켜 행하도록)",
    "meaning": "기록된 모든 것을 조심스럽게 다 지켜 행할 수 있도록 늘 묵상하라",
    "explanation": "동사구 'meditate on ~ day and night' 뒤에 목적절 'so that you may be careful to do~'를 붙여, 말씀 묵상의 진짜 목적이 삶 속의 정직한 순종에 있음을 보여줍니다.",
    "exampleSentence": "Meditate on Scripture quietly so that you may be careful to speak with wisdom today.",
    "exampleMeaning": "오늘 지혜롭게 말할 수 있도록 말씀을 조용히 깊이 묵상하라.",
    "keyWords": [
      {
        "word": "meditate on",
        "meaning": "~을 깊이 묵상하다, 읊조리다"
      },
      {
        "word": "be careful to ~",
        "meaning": "주의하여 ~하다"
      },
      {
        "word": "prosperous",
        "meaning": "길이 평탄하고 형통한"
      }
    ]
  },
  {
    "id": "pat_v_035",
    "ref": "시편 42:1",
    "korVerse": "하나님이여 사슴이 시냇물을 찾기에 갈급함 같이 내 영혼이 주를 찾기에 갈급하니이다",
    "engVerse": "As the deer pants for streams of water, so my soul pants for you, my God.",
    "pattern": "As [비교 주절], so [상응 주절] (~이 ...하듯이, 내 영혼도 그렇게)",
    "meaning": "마치 ~가 …을 갈망하듯, 내 영혼도 주님을 그토록 갈망합니다",
    "explanation": "'As ~, so ...' 상관접속사 비유 구문으로, 목마른 사슴('pants for')이 시냇물을 찾아 헐떡이는 생생한 모습을 주님을 향한 영적 갈급함에 겹쳐 놓습니다.",
    "exampleSentence": "As morning flowers open to sunlight, so my weary soul opens to your grace.",
    "exampleMeaning": "아침 꽃이 햇살을 향해 피어나듯, 제 지친 영혼도 주의 은혜를 향해 열리나이다.",
    "keyWords": [
      {
        "word": "pant for",
        "meaning": "~을 갈급하여 헐떡이다"
      },
      {
        "word": "streams of water",
        "meaning": "흐르는 시냇물"
      },
      {
        "word": "As ~, so ...",
        "meaning": "~하듯이, 마찬가지로 …하다"
      }
    ]
  },
  {
    "id": "pat_v_036",
    "ref": "로마서 8:38-39",
    "korVerse": "내가 확신하노니 사망이나 생명이나 천사들이나 권세자들이나 현재 일이나 장래 일이나 능력이나 높음이나 깊음이나 다른 아무 피조물이라도 우리를 우리 주 그리스도 예수 안에 있는 하나님의 사랑에서 끊을 수 없으리라",
    "engVerse": "For I am convinced that neither death nor life, neither angels nor demons, neither the present nor the future, nor any powers, neither height nor depth, nor anything else in all creation, will be able to separate us from the love of God that is in Christ Jesus our Lord.",
    "pattern": "neither [A] nor [B]... will be able to separate [목적어] from [근원]",
    "meaning": "A도, B도 그 무엇도 우리를 하나님의 사랑에서 끊을 수 없을 것이다",
    "explanation": "'neither A nor B'를 짝지어 열거한 뒤 'will be able to separate ~ from'으로 매듭지어, 우주 어떤 피조물도 그리스도 안의 사랑과 우리 사이를 갈라놓지 못함을 선언합니다.",
    "exampleSentence": "Neither failure nor sorrow will ever be able to separate us from the Father's mercy.",
    "exampleMeaning": "실패도 슬픔도 우리를 아버지의 자비에서 결코 떼어놓을 수 없을 것이다.",
    "keyWords": [
      {
        "word": "be convinced",
        "meaning": "굳게 확신하다"
      },
      {
        "word": "separate ~ from",
        "meaning": "~을 …로부터 떼어놓다, 끊다"
      },
      {
        "word": "in all creation",
        "meaning": "온 피조물 가운데"
      }
    ]
  },
  {
    "id": "pat_v_037",
    "ref": "예레미야애가 3:22-23",
    "korVerse": "여호와의 자비와 긍휼이 무궁하시므로 우리가 진멸되지 아니함이니이다 이것이 아침마다 새로우니 주의 성실이 크도소이다",
    "engVerse": "Because of the Lord's great love we are not consumed, for his compassions never fail. They are new every morning; great is your faithfulness.",
    "pattern": "Because of [원인], [결과]; they are [상태] every morning",
    "meaning": "~의 크신 사랑 때문에 우리가 멸망치 않으며, 그 긍휼이 아침마다 새롭다",
    "explanation": "전치사구 'Because of~'로 살아남음의 이유를 먼저 고백하고, 'are new every morning'으로 어제 동이 나지 않고 매일 새로 돋는 주님의 성실하심을 노래합니다.",
    "exampleSentence": "Because of God's patience, we receive a fresh start every single morning.",
    "exampleMeaning": "하나님의 오래 참으심 덕분에 우리는 매일 아침 새로운 출발을 선물받는다.",
    "keyWords": [
      {
        "word": "be consumed",
        "meaning": "진멸되다, 완전히 사라지다"
      },
      {
        "word": "compassion",
        "meaning": "긍휼, 불쌍히 여기는 사랑"
      },
      {
        "word": "faithfulness",
        "meaning": "성실하심, 변치 않는 신실함"
      }
    ]
  },
  {
    "id": "pat_v_038",
    "ref": "잠언 24:16",
    "korVerse": "대저 의인은 일곱 번 넘어질지라도 다시 일어나려니와 악인은 재앙으로 인하여 엎드러지느니라",
    "engVerse": "For though the righteous fall seven times, they rise again, but the wicked stumble when calamity strikes.",
    "pattern": "though [양보절], [주어+동사] again (비록 ~할지라도, 다시)",
    "meaning": "비록 일곱 번 넘어질지라도 다시 일어선다",
    "explanation": "양보 접속사 'though'가 시련과 실패의 현실을 인정하면서도, 구동사 'rise again'으로 끝내 다시 세우시는 하나님의 은혜를 선명히 대조합니다.",
    "exampleSentence": "Though heavy setbacks test your courage, faithful hearts rise again in grace.",
    "exampleMeaning": "큰 좌절이 네 용기를 시험할지라도, 신실한 마음은 은혜 안에서 다시 일어선다.",
    "keyWords": [
      {
        "word": "righteous",
        "meaning": "의인, 주를 의지하는 의로운 자"
      },
      {
        "word": "rise again",
        "meaning": "다시 일어나다"
      },
      {
        "word": "stumble",
        "meaning": "걸려 넘어지다, 엎드러지다"
      }
    ]
  },
  {
    "id": "pat_v_039",
    "ref": "요한일서 1:9",
    "korVerse": "만일 우리가 우리 죄를 자백하면 저는 미쁘시고 의로우사 우리 죄를 사하시며 모든 불의에서 우리를 깨끗케 하실 것이요",
    "engVerse": "If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness.",
    "pattern": "If we [조건], he is [성품] and will [약속1] and [약속2]",
    "meaning": "만일 우리가 ~하면, 주님은 ~하시므로 우리를 …하고 깨끗케 하실 것이다",
    "explanation": "조건절 'If we confess' 뒤에 주님의 성품 두 가지('faithful and just')를 밝히고, 그 성품에서 따라 나오는 두 가지 약속('forgive'·'purify')을 연결한 복음 공식입니다.",
    "exampleSentence": "If we bring our honest regrets before God, He is faithful and will cleanse our hearts.",
    "exampleMeaning": "우리가 정직한 후회를 하나님 앞에 가져오면, 주님은 미쁘시기에 마음을 정결케 하실 것이다.",
    "keyWords": [
      {
        "word": "confess",
        "meaning": "숨김없이 자백하다"
      },
      {
        "word": "faithful and just",
        "meaning": "미쁘시고 의로우신"
      },
      {
        "word": "purify ~ from",
        "meaning": "~을 …에서 깨끗하게 씻어 내다"
      }
    ]
  },
  {
    "id": "pat_v_040",
    "ref": "사무엘상 16:7",
    "korVerse": "여호와께서 사무엘에게 이르시되 그 용모와 신장을 보지 말라 내가 이미 그를 버렸노라 나의 보는 것은 사람과 같지 아니하니 사람은 외모를 보거니와 나 여호와는 중심을 보느니라",
    "engVerse": "The Lord does not look at the things people look at. People look at the outward appearance, but the Lord looks at the heart.",
    "pattern": "[주어1] look at [기준A], but [주어2] looks at [기준B]",
    "meaning": "사람은 겉모습을 보지만, 여호와께서는 중심(마음)을 보신다",
    "explanation": "구동사 'look at'을 똑같이 쓰면서 목적어 'outward appearance'와 'the heart'를 날카롭게 맞세워 인간과 하나님의 평가 기준 차이를 한눈에 보여줍니다.",
    "exampleSentence": "The world often looks at flashy titles, but the Lord looks at hidden faithfulness.",
    "exampleMeaning": "세상은 종종 화려한 직함을 보지만, 주님은 보이지 않는 신실함을 살피신다.",
    "keyWords": [
      {
        "word": "outward appearance",
        "meaning": "겉모습, 용모와 외양"
      },
      {
        "word": "the heart",
        "meaning": "중심, 속마음"
      },
      {
        "word": "look at",
        "meaning": "주목해 바라보다"
      }
    ]
  },
  {
    "id": "pat_v_041",
    "ref": "마가복음 9:23",
    "korVerse": "예수께서 이르시되 할 수 있거든이 무슨 말이냐 믿는 자에게는 능치 못할 일이 없느니라 하시니",
    "engVerse": "\"If you can'?\" said Jesus. \"Everything is possible for one who believes.\"",
    "pattern": "Everything is possible for [대상] who [관계절] (믿는 자에게는 모든 것이)",
    "meaning": "믿음을 붙드는 사람에게는 불가능한 일이 없다",
    "explanation": "추상 주어 'Everything'에 보어 'possible'을 두고 전치사 'for one who believes'로 그 능력이 작동하는 유일한 자리—주님을 믿는 신뢰—를 가리킵니다.",
    "exampleSentence": "Fresh renewal is possible for anyone who opens a weary heart to Jesus.",
    "exampleMeaning": "지친 마음을 예수님께 여는 누구에게나 새로운 회복이 가능하다.",
    "keyWords": [
      {
        "word": "possible",
        "meaning": "가능한, 능히 이룰 수 있는"
      },
      {
        "word": "one who believes",
        "meaning": "믿는 사람"
      },
      {
        "word": "If you can",
        "meaning": "할 수 있거든 (의심의 말)"
      }
    ]
  },
  {
    "id": "pat_v_042",
    "ref": "고린도후서 5:17",
    "korVerse": "그런즉 누구든지 그리스도 안에 있으면 새로운 피조물이라 이전 것은 지나갔으니 보라 새 것이 되었도다",
    "engVerse": "Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!",
    "pattern": "if anyone is in [위치], [결과] has come (그리스도 안에 있으면)",
    "meaning": "누구든지 그리스도 안에 거하면 새 창조가 이미 임한 것이다",
    "explanation": "조건절 'if anyone is in Christ'와 현재완료 'has come / has gone'을 나란히 세워, 새 피조물 됨이 미래 숙제가 아니라 이미 완료된 현재 현실임을 선포합니다.",
    "exampleSentence": "If anyone walks in Christ today, old shame has gone and fresh grace is here.",
    "exampleMeaning": "오늘 누구든지 그리스도 안에서 걷는다면, 옛 부끄러움은 지나갔고 새 은혜가 여기 있다.",
    "keyWords": [
      {
        "word": "in Christ",
        "meaning": "그리스도 안에서 (연합)"
      },
      {
        "word": "new creation",
        "meaning": "새로운 피조물, 새 창조"
      },
      {
        "word": "has passed away / is here",
        "meaning": "지나갔으니 / 여기 도래했도다"
      }
    ]
  },
  {
    "id": "pat_v_043",
    "ref": "하박국 3:17-18",
    "korVerse": "비록 무화과나무가 무성치 못하며 포도나무에 열매가 없으며 감람나무에 소출이 없으며 밭에 식물이 없으며 우리에 양이 없으며 외양간에 소가 없을지라도 나는 여호와를 인하여 즐거워하며 나의 구원의 하나님을 인하여 기뻐하리로다",
    "engVerse": "Though the fig tree does not bud and there are no grapes on the vines, though the olive crop fails and the fields produce no food, yet I will rejoice in the Lord, I will be joyful in God my Savior.",
    "pattern": "Though [결핍의 상황], yet I will [믿음의 결단] (비록 ~없을지라도, 나는)",
    "meaning": "비록 아무 열매도 양식도 없을지라도, 그럼에도 나는 주를 기뻐하리라",
    "explanation": "여섯 가지 절망을 쏟아낸 'Though'절을 반전 접속부사 'yet' 단 한 단어로 뒤집으며, 조건과 상관없이 구원의 하나님을 기뻐하는 결단을 담았습니다.",
    "exampleSentence": "Though answers seem slow to arrive, yet I will rejoice in God's steady care.",
    "exampleMeaning": "응답이 더디 오는 것처럼 보여도, 그럼에도 나는 하나님의 변함없는 돌보심을 기뻐하리라.",
    "keyWords": [
      {
        "word": "bud / yield",
        "meaning": "싹이 돋다 / 열매를 맺다"
      },
      {
        "word": "yet",
        "meaning": "그럼에도 불구하고"
      },
      {
        "word": "rejoice in",
        "meaning": "~을 인하여 기뻐하다"
      }
    ]
  },
  {
    "id": "pat_v_044",
    "ref": "요한계시록 3:20",
    "korVerse": "볼지어다 내가 문 밖에 서서 두드리노니 누구든지 내 음성을 듣고 문을 열면 내가 그에게로 들어가 그로 더불어 먹고 그는 나로 더불어 먹으리라",
    "engVerse": "Here I am! I stand at the door and knock. If anyone hears my voice and opens the door, I will come in and eat with that person, and they with me.",
    "pattern": "If anyone hears [명사] and opens [명사], I will [약속]",
    "meaning": "누구든지 내 음성을 듣고 문을 열면 내가 들어가 함께 먹으리라",
    "explanation": "'stand at the door and knock'으로 주님의 인격적 기다림을 그린 뒤, 'hear ~ and open'의 두 조건에 'come in and eat with'라는 친밀한 식탁 교제로 응답하십니다.",
    "exampleSentence": "If anyone hears God's gentle whisper and opens the heart, true friendship begins.",
    "exampleMeaning": "누구든지 하나님의 세미한 음성을 듣고 마음을 열면, 참된 사귐이 시작된다.",
    "keyWords": [
      {
        "word": "knock",
        "meaning": "문을 두드리다"
      },
      {
        "word": "hear my voice",
        "meaning": "내 음성을 듣다"
      },
      {
        "word": "eat with",
        "meaning": "~와 더불어 식탁 교제를 나누다"
      }
    ]
  },
  {
    "id": "pat_v_045",
    "ref": "역대하 7:14",
    "korVerse": "내 이름으로 일컫는 내 백성이 그 악한 길에서 떠나 스스로 겸비하고 기도하여 내 얼굴을 구하면 내가 하늘에서 듣고 그 죄를 사하고 그 땅을 고칠지라",
    "engVerse": "If my people, who are called by my name, will humble themselves and pray and seek my face and turn from their wicked ways, then I will hear from heaven, and I will forgive their sin and will heal their land.",
    "pattern": "If [주어] will humble themselves and pray..., then I will [응답]",
    "meaning": "만일 내 백성이 스스로 낮추고 기도하면, 내가 하늘에서 듣고 고치리라",
    "explanation": "겸손(humble), 기도(pray), 얼굴 구함(seek), 회개(turn)라는 네 가지 동사가 'then I will hear / forgive / heal' 세 가지 회복의 응답으로 정확히 이어집니다.",
    "exampleSentence": "If we humble ourselves and seek peace, then God will hear and heal our homes.",
    "exampleMeaning": "우리가 스스로 낮추고 화평을 구하면, 하나님이 들으시고 우리 가정을 고치실 것이다.",
    "keyWords": [
      {
        "word": "humble oneself",
        "meaning": "스스로 겸비하다, 낮추다"
      },
      {
        "word": "seek one's face",
        "meaning": "주의 얼굴(임재)을 구하다"
      },
      {
        "word": "heal their land",
        "meaning": "그 땅을 고치시다"
      }
    ]
  },
  {
    "id": "pat_v_046",
    "ref": "누가복음 1:37",
    "korVerse": "대저 하나님의 모든 말씀은 능치 못하심이 없느니라",
    "engVerse": "For no word from God will ever fail.",
    "pattern": "For no [주어] from [근원] will ever fail (~으로부터 온 어떤 말씀도 헛되지 않으리라)",
    "meaning": "하나님께로부터 나온 말씀은 단 하나도 이루어지지 못함이 없을 것이다",
    "explanation": "단호한 전체 부정 주어 'no word'와 강조 부사 'ever'의 결합으로, 하나님 말씀 안에 스스로를 성취하는 능력이 깃들어 있음을 짧고 강렬하게 선포합니다.",
    "exampleSentence": "No promise spoken by our faithful Father will ever fall empty to the ground.",
    "exampleMeaning": "신실하신 아버지께서 하신 약속은 단 하나도 땅에 공허히 떨어지지 않을 것이다.",
    "keyWords": [
      {
        "word": "no word",
        "meaning": "어떠한 말씀도 ~않다"
      },
      {
        "word": "from God",
        "meaning": "하나님께로부터 나온"
      },
      {
        "word": "fail",
        "meaning": "무효가 되다, 능치 못하다"
      }
    ]
  },
  {
    "id": "pat_v_047",
    "ref": "갈라디아서 5:22-23",
    "korVerse": "오직 성령의 열매는 사랑과 희락과 화평과 오래 참음과 자비와 양선과 충성과 온유와 절제니 이같은 것을 금지할 법이 없느니라",
    "engVerse": "But the fruit of the Spirit is love, joy, peace, forbearance, kindness, goodness, faithfulness, gentleness and self-control. Against such things there is no law.",
    "pattern": "Against such things there is no [제약] (이런 것들을 막을 법은 없느니라)",
    "meaning": "이 같은 성령의 열매를 금지하거나 막아설 어떠한 법도 없다",
    "explanation": "아홉 가지 덕목을 단수 'the fruit'로 묶어 소개한 뒤 'Against such things'를 문두에 세워, 성령의 성품이 세상의 어떤 규율도 막을 수 없는 자유로운 생명력임을 선언합니다.",
    "exampleSentence": "Against sincere kindness and patience, there is no barrier that can hold them back.",
    "exampleMeaning": "진실한 친절과 오래 참음을 가로막아 설 수 있는 장벽은 어디에도 없다.",
    "keyWords": [
      {
        "word": "fruit of the Spirit",
        "meaning": "성령의 열매 (단수)"
      },
      {
        "word": "forbearance / gentleness",
        "meaning": "오래 참음 / 온유함"
      },
      {
        "word": "self-control",
        "meaning": "절제"
      }
    ]
  },
  {
    "id": "pat_v_048",
    "ref": "이사야 53:5",
    "korVerse": "그가 찔림은 우리의 허물을 인함이요 그가 상함은 우리의 죄악을 인함이라 그가 징계를 받음으로 우리가 평화를 누리고 그가 채찍에 맞음으로 우리가 나음을 입었도다",
    "engVerse": "But he was pierced for our transgressions, he was crushed for our iniquities; the punishment that brought us peace was on him, and by his wounds we are healed.",
    "pattern": "by [고난/희생] we are [구원/회복의 수동태] (~로 말미암아 우리가 나음을 입었도다)",
    "meaning": "그분이 대신 상처 입으심으로써 우리가 온전한 치유를 얻었도다",
    "explanation": "대신 당하심을 뜻하는 'for our ~'와 결과를 뜻하는 수단 전치사 'by his wounds'가 대조되어, 그리스도의 대속이 우리에게 화평과 치유를 가져다준 복음을 빚어냅니다.",
    "exampleSentence": "By His sacrificial love on the cross, we are welcomed into lasting peace.",
    "exampleMeaning": "십자가 위의 대속적 사랑으로 말미암아 우리가 영원한 화평으로 초대받았다.",
    "keyWords": [
      {
        "word": "be pierced / crushed",
        "meaning": "찔리다 / 상하다"
      },
      {
        "word": "transgressions",
        "meaning": "허물과 죄과"
      },
      {
        "word": "by his wounds",
        "meaning": "그가 채찍에 맞아 상하심으로"
      }
    ]
  },
  {
    "id": "pat_v_049",
    "ref": "잠언 15:1",
    "korVerse": "유순한 대답은 분노를 쉬게 하여도 과격한 말은 노를 격동하느니라",
    "engVerse": "A gentle answer turns away wrath, but a harsh word stirs up anger.",
    "pattern": "[온유한 주어] turns away [A], but [거친 주어] stirs up [B]",
    "meaning": "부드러운 것은 ~을 잠재우지만, 거친 것은 ~을 격동시킨다",
    "explanation": "방향을 돌려 가라앉힌다는 'turn away'와 불씨를 휘저어 키운다는 'stir up' 두 구동사의 대비가 말 한마디의 폭발적인 영향력을 선명하게 보여줍니다.",
    "exampleSentence": "A patient smile turns away tension, while sharp criticism stirs up needless hurt.",
    "exampleMeaning": "여유 있는 미소는 긴장을 누그러뜨리지만, 날 선 비난은 불필요한 상처를 키운다.",
    "keyWords": [
      {
        "word": "gentle answer",
        "meaning": "유순하고 부드러운 대답"
      },
      {
        "word": "turn away wrath",
        "meaning": "분노를 잠재워 돌이키다"
      },
      {
        "word": "stir up",
        "meaning": "격동시키다, 불러일으키다"
      }
    ]
  },
  {
    "id": "pat_v_050",
    "ref": "히브리서 4:12",
    "korVerse": "하나님의 말씀은 살았고 운동력이 있어 죄우에 날선 어떤 검보다도 예리하여 혼과 영과 및 관절과 골수를 찔러 쪼개기까지 하며 또 마음의 생각과 뜻을 감찰하나니",
    "engVerse": "For the word of God is alive and active. Sharper than any double-edged sword, it penetrates even to dividing soul and spirit, joints and marrow; it judges the thoughts and attitudes of the heart.",
    "pattern": "Sharper than [비교 대상], it penetrates even to [범위] (~보다 더 예리하여)",
    "meaning": "세상 어떤 것보다 예리하여 보이지 않는 ~까지도 깊이 파고든다",
    "explanation": "비교급 분사구문 'Sharper than any ~'로 말씀의 영적 예리함을 앞세우고, 'even to ~ing'를 통해 말씀이 생각과 태도의 깊은 동기를 감찰함을 생생히 전합니다.",
    "exampleSentence": "Clearer than any mirror, Scripture penetrates even to our hidden motives of the heart.",
    "exampleMeaning": "어느 거울보다 맑게, 성경 말씀은 우리 마음속 숨은 동기까지 깊이 파고든다.",
    "keyWords": [
      {
        "word": "alive and active",
        "meaning": "살아 있고 운동력이 있는"
      },
      {
        "word": "double-edged sword",
        "meaning": "좌우에 날선 검"
      },
      {
        "word": "penetrate",
        "meaning": "뚫고 들어가 찔러 쪼개다"
      }
    ]
  },
  {
    "id": "pat_v_051",
    "ref": "신명기 31:6",
    "korVerse": "너는 마음을 강하게 하고 담대히 하라 그들을 두려워 말라 그들 앞에서 떨지 말라 이는 네 하나님 여호와 그가 너와 함께 행하실 것임이라 반드시 너를 떠나지 아니하시며 버리지 아니하시리라 하고",
    "engVerse": "Be strong and courageous. Do not be afraid or terrified because of them, for the Lord your God goes with you; he will never leave you nor forsake you.",
    "pattern": "he will never [부정1] nor [부정2] (결코 떠나지도 버리지도 아니하시리라)",
    "meaning": "하나님께서는 절대 너를 떠나지 않으시고 또한 버리지 않으실 것이다",
    "explanation": "'never ~ nor ~' 이중 부정 약속이 'goes with you(함께 행하심)'라는 현재 확신과 어우러져, 어떤 두려움도 이기는 동행의 안전감을 줍니다.",
    "exampleSentence": "Even when friends grow distant, the Lord will never leave you nor overlook your tears.",
    "exampleMeaning": "친한 이들조차 멀어질 때에도, 주님은 결코 너를 떠나거나 네 눈물을 외면하지 않으실 것이다.",
    "keyWords": [
      {
        "word": "be terrified",
        "meaning": "두려워 떨다"
      },
      {
        "word": "go with",
        "meaning": "~와 함께 동행하다"
      },
      {
        "word": "forsake",
        "meaning": "버리다, 저버리다"
      }
    ]
  },
  {
    "id": "pat_v_052",
    "ref": "사도행전 1:8",
    "korVerse": "오직 성령이 너희에게 임하시면 너희가 권능을 받고 예루살렘과 온 유대와 사마리아와 땅 끝까지 이르러 내 증인이 되리라 하시니라",
    "engVerse": "But you will receive power when the Holy Spirit comes on you; and you will be my witnesses in Jerusalem, and in all Judea and Samaria, and to the ends of the earth.",
    "pattern": "you will receive [능력] when [조건절]; and you will be [사명]",
    "meaning": "~할 때에 너희가 권능을 받을 것이요, 그리하여 나의 증인이 되리라",
    "explanation": "시간 접속사 'when'이 성령 강림을 능력 수여의 선결 조건으로 못 박고, 그 결과로 예루살렘에서 땅 끝까지 이어지는 증인('witnesses')의 정체성이 완성됩니다.",
    "exampleSentence": "You will discover fresh boldness when God's Spirit fills your heart with compassion.",
    "exampleMeaning": "하나님의 성령이 네 마음에 긍휼을 채우실 때 너는 새로운 담대함을 얻게 될 것이다.",
    "keyWords": [
      {
        "word": "receive power",
        "meaning": "권능을 받다"
      },
      {
        "word": "witness",
        "meaning": "증인"
      },
      {
        "word": "to the ends of the earth",
        "meaning": "땅 끝까지 이르러"
      }
    ]
  },
  {
    "id": "pat_v_053",
    "ref": "시편 111:10",
    "korVerse": "여호와를 경외함이 곧 지혜의 근본이라 그 계명을 지키는 자는 다 좋은 지각이 있나니 여호와를 찬송함이 영원히 있으리로다",
    "engVerse": "The fear of the Lord is the beginning of wisdom; all who follow his precepts have good understanding.",
    "pattern": "The [명사] of [대상] is the beginning of [열매] (~이 곧 …의 근본이라)",
    "meaning": "주님을 경외하는 것이 곧 참된 지혜가 시작되는 출발점이다",
    "explanation": "'is the beginning of'로 삶의 올바른 첫 단추를 정의한 뒤, 세미콜론(;) 이하에서 그 지혜가 추상 관념이 아니라 'follow his precepts(계명을 따름)'로 증명됨을 밝힙니다.",
    "exampleSentence": "Respect for God's truth is the beginning of steady peace in a noisy world.",
    "exampleMeaning": "하나님 진리를 경외하는 것이 시끄러운 세상 속에서 흔들리지 않는 평안의 시작이다.",
    "keyWords": [
      {
        "word": "the fear of the Lord",
        "meaning": "여호와를 경외함"
      },
      {
        "word": "follow his precepts",
        "meaning": "주의 계명(법도)을 지키다"
      },
      {
        "word": "good understanding",
        "meaning": "좋은 지각, 바른 통찰"
      }
    ]
  },
  {
    "id": "pat_v_054",
    "ref": "데살로니가전서 5:16-18",
    "korVerse": "항상 기뻐하라 쉬지 말고 기도하라 범사에 감사하라 이는 그리스도 예수 안에서 너희를 향하신 하나님의 뜻이니라",
    "engVerse": "Rejoice always, pray continually, give thanks in all circumstances; for this is God's will for you in Christ Jesus.",
    "pattern": "[동사1] always, [동사2] continually, [동사3] in all circumstances",
    "meaning": "언제나, 쉬지 않고, 모든 환경 속에서 ~하라 (시간·상황 초월 순종)",
    "explanation": "'always / continually / in all circumstances' 세 부사구가 나란히 서서 기쁨·기도·감사가 기분 좋은 날만의 옵션이 아님을 전하며 'for this is God's will'로 매듭짓습니다.",
    "exampleSentence": "Listen carefully, forgive quickly, and give thanks even in ordinary routines.",
    "exampleMeaning": "주의 깊게 듣고, 빠르게 용서하며, 평범한 일상 속에서도 감사하라.",
    "keyWords": [
      {
        "word": "rejoice always",
        "meaning": "항상 기뻐하다"
      },
      {
        "word": "continually",
        "meaning": "쉬지 않고 꾸준히"
      },
      {
        "word": "in all circumstances",
        "meaning": "모든 상황(범사) 속에서"
      }
    ]
  },
  {
    "id": "pat_v_055",
    "ref": "욥기 42:2",
    "korVerse": "주께서는 무소불능하시오며 무슨 경영이든지 못 이루실 것이 없는 줄 아오니",
    "engVerse": "I know that you can do all things; no purpose of yours can be thwarted.",
    "pattern": "no purpose of [소유격] can be thwarted (~의 어떤 계획도 꺾일 수 없다)",
    "meaning": "주님께서 세우신 그 어떤 뜻과 경영도 가로막히거나 좌절될 수 없다",
    "explanation": "전체 부정 주어 'no purpose'와 수동태 'be thwarted(방해받아 무산되다)'가 만나 하나님의 전능하신 주권 앞에서 고개 숙이는 욥의 고백을 힘 있게 표현합니다.",
    "exampleSentence": "No promise of the Almighty can be blocked by temporary human weakness.",
    "exampleMeaning": "전능하신 분의 어떠한 약속도 일시적인 인간의 연약함에 가로막힐 수 없다.",
    "keyWords": [
      {
        "word": "all things",
        "meaning": "모든 일 (무소불능)"
      },
      {
        "word": "purpose",
        "meaning": "목적, 경영하신 뜻"
      },
      {
        "word": "be thwarted",
        "meaning": "좌절되다, 방해받아 못 이루다"
      }
    ]
  },
  {
    "id": "pat_v_056",
    "ref": "야고보서 1:2-3",
    "korVerse": "내 형제들아 너희가 여러 가지 시험을 만나거든 온전히 기쁘게 여기라 이는 너희 믿음의 시련이 인내를 만들어 내는 줄 너희가 앎이라",
    "engVerse": "Consider it pure joy, my brothers and sisters, whenever you face trials of many kinds, because you know that the testing of your faith produces perseverance.",
    "pattern": "Consider it [명사], whenever [시련], because you know [진리]",
    "meaning": "어려움이 닥칠 때마다 그것을 ~으로 여기라, 왜냐하면 그 열매를 알기 때문이다",
    "explanation": "5형식 'Consider it pure joy'는 감정이 아니라 믿음의 시선 전환 명령이며, 'produces perseverance'가 시련이 만들어 내는 단단한 인내의 열매를 보여줍니다.",
    "exampleSentence": "Consider waiting a quiet blessing, because you know patience deepens your roots.",
    "exampleMeaning": "기다림을 조용한 복으로 여기라, 인내가 네 뿌리를 깊게 내림을 알기 때문이다.",
    "keyWords": [
      {
        "word": "consider ~ joy",
        "meaning": "~을 기쁨으로 여기다"
      },
      {
        "word": "testing of faith",
        "meaning": "믿음의 시련"
      },
      {
        "word": "perseverance",
        "meaning": "인내, 끝까지 견뎌냄"
      }
    ]
  },
  {
    "id": "pat_v_057",
    "ref": "느헤미야 8:10",
    "korVerse": "느헤미야가 또 이르기를 너희는 가서 살찐 것을 먹고 단 것을 마시되 예비치 못한 자에게는 너희가 나누어 주라 이 날은 우리 주의 성일이니 근심하지 말라 여호와를 기뻐하는 것이 너희의 힘이니라 하고",
    "engVerse": "Do not grieve, for the joy of the Lord is your strength.",
    "pattern": "Do not [부정감정], for the joy of [대상] is your [힘] (~이 너의 힘이라)",
    "meaning": "근심하지 말라, 왜냐하면 주님을 기뻐하는 것이 너희의 능력이기 때문이다",
    "explanation": "죄책감의 눈물을 멈추게 하는 'Do not grieve' 뒤에 전치사 'for'를 붙여, 주 안에서 누리는 구원의 기쁨 자체가 성도를 살게 하는 힘의 원천임을 선포합니다.",
    "exampleSentence": "Do not dwell in yesterday's regret, for the mercy of Jesus is your strength today.",
    "exampleMeaning": "어제의 후회 속에 머물지 말라, 예수님의 자비가 오늘 너의 힘이기 때문이다.",
    "keyWords": [
      {
        "word": "grieve",
        "meaning": "깊이 근심하고 슬퍼하다"
      },
      {
        "word": "joy of the Lord",
        "meaning": "여호와로 인한 기쁨"
      },
      {
        "word": "strength",
        "meaning": "힘, 능력, 요새"
      }
    ]
  },
  {
    "id": "pat_v_058",
    "ref": "요한복음 8:32",
    "korVerse": "진리를 알지니 진리가 너희를 자유케 하리라",
    "engVerse": "Then you will know the truth, and the truth will set you free.",
    "pattern": "you will know [진리], and [진리] will set you free (~이 너를 자유케 하리라)",
    "meaning": "참 진리를 깨달아 알면, 바로 그 진리가 너희를 매임에서 풀어 줄 것이다",
    "explanation": "관용구 'set ~ free(해방시켜 자유롭게 하다)'와 미래 'will'이 연결되어, 죄와 두려움의 사슬을 끊는 열쇠가 오직 복음의 진리를 아는 데 있음을 짧고 힘 있게 선언합니다.",
    "exampleSentence": "You will know peace in Christ, and His love will set your anxious mind free.",
    "exampleMeaning": "네가 그리스도 안에서 평안을 알면, 그 사랑이 불안한 네 마음을 자유케 할 것이다.",
    "keyWords": [
      {
        "word": "the truth",
        "meaning": "참된 진리 (예수님과 말씀)"
      },
      {
        "word": "set ~ free",
        "meaning": "~을 자유롭게 해방하다"
      },
      {
        "word": "know",
        "meaning": "체험적으로 깊이 알다"
      }
    ]
  },
  {
    "id": "pat_v_059",
    "ref": "시편 127:1",
    "korVerse": "여호와께서 집을 세우지 아니하시면 세우는 자의 수고가 헛되며 여호와께서 성을 지키지 아니하시면 파수꾼의 경성함이 허사로다",
    "engVerse": "Unless the Lord builds the house, the builders labor in vain. Unless the Lord watches over the city, the guards stand watch in vain.",
    "pattern": "Unless [주어+동사], [노력하는 주체] labor/watch in vain (~하지 않으면 헛되다)",
    "meaning": "주님께서 친히 ~하지 않으시면, 사람의 수고는 모두 허사로다",
    "explanation": "조건 접속사 'Unless(~하지 않으면)'와 관용구 'in vain(헛되이)'을 두 문장 연속 병렬로 세워, 건축과 경계의 진정한 성공이 하나님의 돌보심에 달려 있음을 노래합니다.",
    "exampleSentence": "Unless God blesses our daily efforts, restless ambition ends in vain.",
    "exampleMeaning": "하나님께서 매일의 수고를 복 주시지 않으면, 분주한 야망은 헛되이 끝나고 만다.",
    "keyWords": [
      {
        "word": "unless",
        "meaning": "만일 ~하지 않는다면"
      },
      {
        "word": "labor in vain",
        "meaning": "헛되이 수고하다"
      },
      {
        "word": "watch over",
        "meaning": "지켜보고 돌보다"
      }
    ]
  },
  {
    "id": "pat_v_060",
    "ref": "에베소서 6:10-11",
    "korVerse": "종말로 너희가 주 안에서와 그 힘의 능력으로 강건하여지고 마귀의 궤계를 능히 대적하기 위하여 하나님의 전신 갑주를 입으라",
    "engVerse": "Finally, be strong in the Lord and in his mighty power. Put on the full armor of God, so that you can take your stand against the devil's schemes.",
    "pattern": "Put on [영적 무장], so that you can take your stand against [대적]",
    "meaning": "~에 맞서 굳건히 설 수 있도록 하나님의 전신 갑주를 입으라",
    "explanation": "'Put on ~'으로 영적 전투 준비를 명하고, 'take your stand against(대항하여 흔들리지 않고 서다)'를 통해 악한 궤계를 이기는 방어와 승리의 자세를 가르칩니다.",
    "exampleSentence": "Put on daily humility and truth, so that you can stand firm against anxious thoughts.",
    "exampleMeaning": "불안한 생각들에 맞서 굳건히 설 수 있도록 매일 겸손과 진리를 덧입으라.",
    "keyWords": [
      {
        "word": "full armor of God",
        "meaning": "하나님의 전신 갑주"
      },
      {
        "word": "take one's stand",
        "meaning": "물러서지 않고 굳게 서다"
      },
      {
        "word": "schemes",
        "meaning": "교묘한 궤계, 속임수"
      }
    ]
  },
  {
    "id": "pat_v_061",
    "ref": "이사야 55:8-9",
    "korVerse": "여호와의 말씀에 내 생각은 너희 생각과 다르며 내 길은 너희 길과 달라서 하늘이 땅보다 높음 같이 내 길은 너희 길보다 높으며 내 생각은 너희 생각보다 높으니라",
    "engVerse": "\"For my thoughts are not your thoughts, neither are your ways my ways,\" declares the Lord. \"As the heavens are higher than the earth, so are my ways higher than your ways and my thoughts than your thoughts.\"",
    "pattern": "As [자연 비교] are higher than [땅], so are [주님의 뜻] higher than [내 생각]",
    "meaning": "하늘이 땅보다 높음 같이 내 길과 생각도 너희보다 훨씬 높으니라",
    "explanation": "비교 접속사 'As ~, so ~'와 도치 동사 'are'가 결합하여 피조물인 인간의 짧은 계산과 창조주의 광대한 경륜 사이의 압도적인 차이를 선포합니다.",
    "exampleSentence": "As the ocean is deeper than a cup, so is God's wisdom deeper than our plans.",
    "exampleMeaning": "바다가 작은 잔보다 깊듯이, 하나님의 지혜도 우리의 계획보다 훨씬 깊다.",
    "keyWords": [
      {
        "word": "neither ~ nor",
        "meaning": "~도 아니고 ~도 아니다"
      },
      {
        "word": "ways",
        "meaning": "행하시는 길, 경륜"
      },
      {
        "word": "higher than",
        "meaning": "~보다 더 높은"
      }
    ]
  },
  {
    "id": "pat_v_062",
    "ref": "잠언 19:21",
    "korVerse": "사람의 마음에는 많은 계획이 있어도 오직 여호와의 뜻이 완전히 서리라",
    "engVerse": "Many are the plans in a person's heart, but it is the Lord's purpose that prevails.",
    "pattern": "Many are [인간의 계획], but it is [주님의 뜻] that prevails",
    "meaning": "사람 마음에 계획이 많으나, 끝내 이기고 서는 것은 오직 주의 뜻이다",
    "explanation": "도치구문 'Many are~'로 인간 계획의 분주함을 먼저 보여주고, 'it is ~ that' 강조구문과 동사 'prevails(이기고 완전히 서다)'로 하나님의 주권에 방점을 찍습니다.",
    "exampleSentence": "Many are the worries in our minds, but it is God's quiet promise that prevails.",
    "exampleMeaning": "마음속 걱정은 많지만, 끝내 이기고 서는 것은 하나님의 고요한 약속이다.",
    "keyWords": [
      {
        "word": "many are ~",
        "meaning": "수없이 많다 (강조 도치)"
      },
      {
        "word": "purpose",
        "meaning": "뜻, 선하신 목적"
      },
      {
        "word": "prevail",
        "meaning": "이기고 완전히 서다, 승리하다"
      }
    ]
  },
  {
    "id": "pat_v_063",
    "ref": "베드로전서 1:24-25",
    "korVerse": "그러므로 모든 육체는 풀과 같고 그 모든 영광이 풀의 꽃과 같으니 풀은 마르고 꽃은 떨어지되 오직 주의 말씀은 세세토록 있도다 하였으니 너희에게 전한 복음이 곧 이 말씀이니라",
    "engVerse": "For, \"All people are like grass, and all their glory is like the flowers of the field; the grass withers and the flowers fall, but the word of the Lord endures forever.\"",
    "pattern": "the [일시적 것] withers and falls, but [영원한 것] endures forever",
    "meaning": "풀과 꽃은 금세 시들어 떨어지나, 오직 주의 말씀은 영원토록 서 있다",
    "explanation": "'wither / fall(시들어 떨어짐)'이라는 소멸의 동사들과 'endure forever(영원히 견디어 남다)'를 대비시켜 영원한 가치인 복음 위에 삶을 세우도록 권면합니다.",
    "exampleSentence": "Worldly applause fades and falls, but Christ's faithful word endures forever.",
    "exampleMeaning": "세상의 박수는 바래고 떨어지지만, 그리스도의 신실한 말씀은 영원토록 서 있다.",
    "keyWords": [
      {
        "word": "wither",
        "meaning": "마르다, 시들다"
      },
      {
        "word": "glory",
        "meaning": "영광, 화려함"
      },
      {
        "word": "endure forever",
        "meaning": "세세토록 영원히 남다"
      }
    ]
  },
  {
    "id": "pat_v_064",
    "ref": "창세기 28:15",
    "korVerse": "내가 너와 함께 있어 네가 어디로 가든지 너를 지키며 너를 이끌어 이 땅으로 돌아오게 할지라 내가 네게 허락한 것을 다 이루기까지 너를 떠나지 아니하리라 하신지라",
    "engVerse": "I am with you and will watch over you wherever you go, and I will bring you back to this land. I will not leave you until I have done what I have promised you.",
    "pattern": "I will not [포기하다] until I have done what I promised (~까지 떠나지 않으리라)",
    "meaning": "네게 약속한 모든 것을 다 이룰 때까지 결코 너를 떠나지 않겠다",
    "explanation": "'until + 현재완료(have done)' 구문으로 단순한 일시 동행이 아니라 하나님이 약속하신 구원 계획이 완수되는 날까지 책임지시는 끝없는 언약을 보증합니다.",
    "exampleSentence": "God will not pause His care until He has completed every good work in your life.",
    "exampleMeaning": "하나님께서는 네 삶에 선한 일을 다 이루실 때까지 돌보심을 멈추지 않으실 것이다.",
    "keyWords": [
      {
        "word": "watch over",
        "meaning": "눈여겨 지켜보고 보호하다"
      },
      {
        "word": "until",
        "meaning": "~할 때까지 계속"
      },
      {
        "word": "promise",
        "meaning": "약속하다, 허락하다"
      }
    ]
  },
  {
    "id": "pat_v_065",
    "ref": "마태복음 7:7",
    "korVerse": "구하라 그러면 너희에게 주실 것이요 찾으라 그러면 찾을 것이요 문을 두드리라 그러면 너희에게 열릴 것이니",
    "engVerse": "Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.",
    "pattern": "[명령] and it will be [수동태 결과] (~하라, 그리하면 열리고 주어지리라)",
    "meaning": "구하고 찾고 두드리라, 그러면 주어지고 찾게 되고 열릴 것이다",
    "explanation": "능동 명령형('Ask / seek / knock') 세 동사가 수동태 약속('be given / find / be opened') 세 가지로 1:1 응답되며 멈추지 않는 기도의 확신을 일깨웁니다.",
    "exampleSentence": "Ask with childlike trust, and quiet wisdom will be given to your heart today.",
    "exampleMeaning": "어린아이 같은 신뢰로 구하라, 그리하면 오늘 네 마음에 고요한 지혜가 주어질 것이다.",
    "keyWords": [
      {
        "word": "ask / seek / knock",
        "meaning": "구하라 / 찾으라 / 문을 두드리라"
      },
      {
        "word": "be given",
        "meaning": "선물로 주어지다"
      },
      {
        "word": "be opened",
        "meaning": "열리게 되다"
      }
    ]
  },
  {
    "id": "pat_v_066",
    "ref": "시편 46:1",
    "korVerse": "하나님은 우리의 피난처시요 힘이시니 환난 중에 만날 큰 도움이시라",
    "engVerse": "God is our refuge and strength, an ever-present help in trouble.",
    "pattern": "God is our [보호], an ever-present help in [위기] (환난 중 늘 계신 도움)",
    "meaning": "하나님은 우리의 피난처시며 환난 속에서 언제나 가까이 만날 큰 도움이시다",
    "explanation": "하이픈 형용사 'ever-present(어느 때나 변함없이 현존하시는)'가 하나님을 먼 하늘의 방관자가 아닌 위기 현장 바로 곁의 도우심으로 생생히 그려냅니다.",
    "exampleSentence": "Our Lord is a steady anchor, an ever-present help in seasons of uncertainty.",
    "exampleMeaning": "우리 주님은 흔들리지 않는 닻이시며 불확실한 계절에도 늘 곁에 계신 큰 도움이시다.",
    "keyWords": [
      {
        "word": "refuge and strength",
        "meaning": "피난처와 힘"
      },
      {
        "word": "ever-present",
        "meaning": "언제나 곁에 현존하시는"
      },
      {
        "word": "in trouble",
        "meaning": "환난과 어려움 중에"
      }
    ]
  },
  {
    "id": "pat_v_067",
    "ref": "골로새서 3:14",
    "korVerse": "이 모든 것 위에 사랑을 더하라 이는 온전하게 매는 띠니라",
    "engVerse": "And over all these virtues put on love, which binds them all together in perfect unity.",
    "pattern": "over all these [덕목들] put on [사랑], which binds ~ in [조화]",
    "meaning": "이 모든 성품 위에 사랑을 덧입으라, 이는 모든 것을 온전히 묶어 매는 띠다",
    "explanation": "'over all these virtues'로 앞서 말한 긍휼·겸손·용서를 총괄하고, 계속적 관계사 'which binds them all together'로 사랑이 공동체를 묶는 허리띠임을 비유합니다.",
    "exampleSentence": "Over all your daily tasks put on patience, which holds peace together in your home.",
    "exampleMeaning": "모든 일상 일들 위에 오래 참음을 더하라, 그것이 가정의 화평을 하나로 묶어 준다.",
    "keyWords": [
      {
        "word": "virtues",
        "meaning": "아름다운 성품과 덕목들"
      },
      {
        "word": "put on",
        "meaning": "옷처럼 덧입다, 더하다"
      },
      {
        "word": "perfect unity",
        "meaning": "온전한 하나 됨, 연합"
      }
    ]
  },
  {
    "id": "pat_v_068",
    "ref": "다니엘 12:3",
    "korVerse": "지혜 있는 자는 궁창의 빛과 같이 빛날 것이요 많은 사람을 옳은 데로 돌아오게 한 자는 별과 같이 영원토록 비취리라",
    "engVerse": "Those who are wise will shine like the brightness of the heavens, and those who lead many to righteousness, like the stars for ever and ever.",
    "pattern": "those who [역할] will shine like [빛] for ever and ever (영원토록 빛나리라)",
    "meaning": "많은 사람을 옳은 데로 이끈 지혜자들은 하늘 별처럼 영원토록 빛나리라",
    "explanation": "'lead many to righteousness'로 참된 영적 영향력이 무엇인지 밝히고, 'like the brightness / like the stars' 이중 직유로 영원한 영광의 상급을 노래합니다.",
    "exampleSentence": "Those who gently guide others toward hope will shine like warm lamps in dark nights.",
    "exampleMeaning": "이웃을 소망으로 따뜻이 이끄는 이들은 어두운 밤에 환한 등불처럼 빛날 것이다.",
    "keyWords": [
      {
        "word": "brightness of the heavens",
        "meaning": "궁창의 밝은 빛"
      },
      {
        "word": "lead ~ to righteousness",
        "meaning": "~을 옳은 데(의)로 이끌다"
      },
      {
        "word": "for ever and ever",
        "meaning": "세세토록 영원히"
      }
    ]
  },
  {
    "id": "pat_v_069",
    "ref": "요한일서 3:18",
    "korVerse": "자녀들아 우리가 말과 혀로만 사랑하지 말고 오직 행함과 진실함으로 하자",
    "engVerse": "Dear children, let us not love with words or speech but with actions and in truth.",
    "pattern": "let us not [행위] with [말] only, but with [실천] and in [진실]",
    "meaning": "말과 혀로만 사랑하지 말고 오직 행함과 진실함으로 사랑하자",
    "explanation": "청유형 부정 'let us not ~ with ... but with' 구조를 써서, 사랑이 입술의 수사가 아니라 구체적인 행동('actions')과 진실한 태도('truth')로 드러나야 함을 호소합니다.",
    "exampleSentence": "Let us not care with polite greetings only, but with thoughtful actions and in truth.",
    "exampleMeaning": "겉치레 인사말로만 관심 갖지 말고, 사려 깊은 행동과 진실함으로 서로를 돌보자.",
    "keyWords": [
      {
        "word": "words or speech",
        "meaning": "입술의 말과 혀"
      },
      {
        "word": "with actions",
        "meaning": "실제 행함으로"
      },
      {
        "word": "in truth",
        "meaning": "거짓 없는 진실함으로"
      }
    ]
  },
  {
    "id": "pat_v_070",
    "ref": "출애굽기 3:14",
    "korVerse": "하나님이 모세에게 이르시되 나는 스스로 있는 자니라 또 이르시되 너는 이스라엘 자손에게 이같이 이르기를 스스로 있는 자가 나를 너희에게 보내셨다 하라",
    "engVerse": "God said to Moses, \"I AM WHO I AM. This is what you are to say to the Israelites: 'I AM has sent me to you.'\"",
    "pattern": "I AM WHO I AM ('스스로 계신 분'이라는 영원한 이름 선포)",
    "meaning": "나는 어떤 피조 조건에도 의존하지 않고 영원히 스스로 존재하는 자이다",
    "explanation": "동일 동사 'be'를 대명사 'WHO'로 되받아 대문자로 선언함으로써, 과거·현재·미래를 초월해 변치 않고 백성 곁에 실존하시는 유일한 하나님 이름을 계시합니다.",
    "exampleSentence": "When plans collapse around us, the unchanging 'I AM' remains steady beside us.",
    "exampleMeaning": "주변의 계획이 무너질 때에도 변치 않으시는 '스스로 계신 주님'은 우리 곁에 견고히 서 계신다.",
    "keyWords": [
      {
        "word": "I AM WHO I AM",
        "meaning": "나는 스스로 있는 자니라"
      },
      {
        "word": "send ~ to",
        "meaning": "~에게 사명으로 보내다"
      },
      {
        "word": "Israelites",
        "meaning": "이스라엘 자손들"
      }
    ]
  },
  {
    "id": "pat_v_071",
    "ref": "요한복음 15:5",
    "korVerse": "나는 포도나무요 너희는 가지니 저가 내 안에, 내가 저 안에 있으면 이 사람은 과실을 많이 맺나니 나를 떠나서는 너희가 아무 것도 할 수 (없음)이라",
    "engVerse": "I am the vine; you are the branches. If you remain in me and I in you, you will bear much fruit; apart from me you can do nothing.",
    "pattern": "If you remain in [근원], you will [열매]; apart from [근원] you can do nothing",
    "meaning": "내 안에 거하면 많은 열매를 맺지만, 나를 떠나서는 아무것도 할 수 없다",
    "explanation": "조건절 'If you remain in me'와 분리 전치사구 'apart from me(~을 떠나서는)'를 대조하여, 신앙 열매의 비결이 내 노력이 아니라 예수님과의 연결에 있음을 가르칩니다.",
    "exampleSentence": "If we remain connected to Christ each day, apart from rush we bear gentle fruit.",
    "exampleMeaning": "우리가 매일 그리스도께 연결되어 머문다면, 조급함을 떠나 온유한 열매를 맺는다.",
    "keyWords": [
      {
        "word": "vine / branches",
        "meaning": "포도나무 / 가지"
      },
      {
        "word": "remain in",
        "meaning": "~안에 거하다, 머물다"
      },
      {
        "word": "apart from",
        "meaning": "~을 떠나서는, ~와 분리되어"
      }
    ]
  },
  {
    "id": "pat_v_072",
    "ref": "시편 18:2",
    "korVerse": "여호와는 나의 반석이시요 나의 요새시요 나를 건지시는 자시요 나의 하나님이시요 나의 피할 바위시요 나의 방패시요 나의 구원의 뿔이시요 나의 산성이시로다",
    "engVerse": "The Lord is my rock, my fortress and my deliverer; my God is my rock, in whom I take refuge, my shield and the horn of my salvation, my stronghold.",
    "pattern": "my [명사], in whom I take refuge (내가 그분께 피하는 나의 바위)",
    "meaning": "내가 그 안에 몸을 숨겨 피하는 나의 하나님, 나의 반석이시로다",
    "explanation": "전치사+관계대명사 'in whom I take refuge'와 'rock·fortress·deliverer·shield·stronghold'의 연속 나열이 위험 속에서 주님 품으로 피하는 다윗의 안도감을 전합니다.",
    "exampleSentence": "Christ is our quiet fortress, in whom weary travelers take safe refuge.",
    "exampleMeaning": "그리스도는 지친 순례자들이 안전히 피난처를 얻는 우리의 고요한 요새이시다.",
    "keyWords": [
      {
        "word": "fortress / stronghold",
        "meaning": "요새 / 난공불락의 산성"
      },
      {
        "word": "deliverer",
        "meaning": "건지시는 구원자"
      },
      {
        "word": "take refuge in",
        "meaning": "~에게 피하다, 은신하다"
      }
    ]
  },
  {
    "id": "pat_v_073",
    "ref": "로마서 5:8",
    "korVerse": "우리가 아직 죄인 되었을 때에 그리스도께서 우리를 위하여 죽으심으로 하나님께서 우리에게 대한 자기의 사랑을 확증하셨느니라",
    "engVerse": "But God demonstrates his own love for us in this: While we were still sinners, Christ died for us.",
    "pattern": "God demonstrates [성품] in this: While we were still [상태], [희생]",
    "meaning": "하나님이 당신의 사랑을 이렇게 확증하셨으니, 곧 우리가 아직 ~일 때에",
    "explanation": "콜론(:)과 시간절 'While we were still sinners(아직 죄인 되었을 때에)'가 만나, 우리가 자격 갖추기를 기다리지 않고 먼저 죽어 주신 무조건적 십자가 사랑을 증명합니다.",
    "exampleSentence": "God demonstrates His patience in this: While we were still doubtful, He stayed faithful.",
    "exampleMeaning": "우리가 아직 의심하던 때에도 신실히 기다려 주심으로 하나님은 인내를 확증하신다.",
    "keyWords": [
      {
        "word": "demonstrate",
        "meaning": "분명히 증명하고 확증하다"
      },
      {
        "word": "while ~ still",
        "meaning": "아직 ~한 상태였을 때에"
      },
      {
        "word": "for us",
        "meaning": "우리를 위하여 (대속)"
      }
    ]
  },
  {
    "id": "pat_v_074",
    "ref": "요엘 2:28",
    "korVerse": "그 후에 내가 내 신을 만민에게 부어 주리니 너희 자녀들이 장래일을 말할 것이며 너희 늙은이는 꿈을 꾸며 너희 젊은이는 이상을 볼 것이며",
    "engVerse": "And afterward, I will pour out my Spirit on all people. Your sons and daughters will prophesy, your old men will dream dreams, your young men will see visions.",
    "pattern": "I will pour out [대상] on all people (만민에게 부어 주리라)",
    "meaning": "내가 내 영을 차별 없이 모든 사람 위에 폭포수처럼 부어 주겠다",
    "explanation": "충만히 쏟아 붓는다는 'pour out ~ on'과 'sons and daughters / old men / young men'의 세대 망라 표현이 성령 시대의 보편적 부흥을 노래합니다.",
    "exampleSentence": "God promises to pour out fresh hope on every generation that seeks His face.",
    "exampleMeaning": "하나님께서는 주의 얼굴을 구하는 모든 세대 위에 새로운 소망을 부어 주시겠다고 약속하신다.",
    "keyWords": [
      {
        "word": "pour out",
        "meaning": "아낌없이 쏟아 부어 주다"
      },
      {
        "word": "prophesy",
        "meaning": "말씀을 대언하다, 예언하다"
      },
      {
        "word": "see visions",
        "meaning": "거룩한 이상(비전)을 보다"
      }
    ]
  },
  {
    "id": "pat_v_075",
    "ref": "잠언 1:7",
    "korVerse": "여호와를 경외하는 것이 지식의 근본이어늘 미련한 자는 지혜와 훈계를 멸시하느니라",
    "engVerse": "The fear of the Lord is the beginning of knowledge, but fools despise wisdom and instruction.",
    "pattern": "[지혜 태도] is the beginning of [열매], but fools despise [훈계]",
    "meaning": "여호와를 경외함이 지식의 시작이나, 미련한 자는 지혜와 훈계를 업신여긴다",
    "explanation": "서로 맞서는 두 인물—창조주를 경외하며 배우는 자와 교훈을 멸시하는 어리석은 자('fools despise')—을 'but'으로 날카롭게 대조하며 지혜의 출발점을 짚어줍니다.",
    "exampleSentence": "Listening humbly is the beginning of growth, while pride despises gentle advice.",
    "exampleMeaning": "겸손히 경청하는 것이 성장의 시작이지만, 교만은 부드러운 조언조차 업신여긴다.",
    "keyWords": [
      {
        "word": "beginning of knowledge",
        "meaning": "참된 지식의 근본"
      },
      {
        "word": "despise",
        "meaning": "업신여기다, 멸시하다"
      },
      {
        "word": "instruction",
        "meaning": "훈계, 바른 가르침"
      }
    ]
  },
  {
    "id": "pat_v_076",
    "ref": "히브리서 13:8",
    "korVerse": "예수 그리스도는 어제나 오늘이나 영원토록 동일하시니라",
    "engVerse": "Jesus Christ is the same yesterday and today and forever.",
    "pattern": "[주어] is the same yesterday and today and forever (어제나 오늘이나 영원토록 동일)",
    "meaning": "시간의 흐름과 상관없이 어제도, 오늘도, 영원히 한결같이 같으시다",
    "explanation": "과거·현재·미래를 묶는 세 시간 부사('yesterday / today / forever')와 'the same'이 결합하여 세상이 변해도 변치 않는 예수 그리스도의 영원성을 장엄하게 선포합니다.",
    "exampleSentence": "Human moods shift quickly, yet God's compassion is the same yesterday and today and forever.",
    "exampleMeaning": "사람의 마음은 금세 변하지만, 하나님의 긍휼은 어제나 오늘이나 영원히 동일하시다.",
    "keyWords": [
      {
        "word": "the same",
        "meaning": "변함없이 동일한"
      },
      {
        "word": "yesterday and today",
        "meaning": "어제나 오늘이나"
      },
      {
        "word": "forever",
        "meaning": "영원토록"
      }
    ]
  },
  {
    "id": "pat_v_077",
    "ref": "여호수아 24:15",
    "korVerse": "만일 여호와를 섬기는 것이 너희에게 좋지 않게 보이거든 너희 열조가 강 저편에서 섬기던 신이든지 혹 너희의 거하는 땅 아모리 사람의 신이든지 너희 섬길 자를 오늘날 택하라 오직 나와 내 집은 여호와를 섬기겠노라",
    "engVerse": "But if serving the Lord seems undesirable to you, then choose for yourselves this day whom you will serve... But as for me and my household, we will serve the Lord.",
    "pattern": "choose for yourselves this day [대상]... But as for me and [가족], we will [결단]",
    "meaning": "오늘 너희 섬길 자를 스스로 선택하라... 그러나 나와 내 집은 여호와를 섬기겠노라",
    "explanation": "'choose for yourselves this day'로 결단을 촉구한 뒤, 대비 표현 'as for me and my household(~에 관한 한)'를 통해 세상 흐름과 상관없이 가정을 지켜 내는 신앙 고백을 선언합니다.",
    "exampleSentence": "Choose for yourself what values guide you today; as for our family, we will honor grace.",
    "exampleMeaning": "오늘 무엇을 따를지 스스로 택하라; 우리 가정은 은혜를 귀히 여기는 길을 가겠노라.",
    "keyWords": [
      {
        "word": "undesirable",
        "meaning": "좋지 않아 보이는, 꺼려지는"
      },
      {
        "word": "choose for yourselves",
        "meaning": "너희를 위해 오늘 택하라"
      },
      {
        "word": "as for ~",
        "meaning": "~에 관해서라면 (강조 대조)"
      }
    ]
  },
  {
    "id": "pat_v_078",
    "ref": "사도행전 16:31",
    "korVerse": "가로되 주 예수를 믿으라 그리하면 너와 네 집이 구원을 얻으리라 하고",
    "engVerse": "They replied, \"Believe in the Lord Jesus, and you will be saved — you and your household.\"",
    "pattern": "Believe in [대상], and you will be saved—[범위] (~을 믿으라, 그리하면 구원받으리라)",
    "meaning": "주 예수님을 신뢰하고 의지하라, 그리하면 너와 네 온 집이 구원을 얻으리라",
    "explanation": "'Believe in'은 단순한 사실 동의가 아니라 인격적으로 몸을 맡기는 신뢰이며, 대시(—) 뒤 'you and your household'가 한 사람의 믿음이 온 가정을 복음으로 이끔을 보여줍니다.",
    "exampleSentence": "Trust in Christ's faithfulness, and peace will visit you and your entire household.",
    "exampleMeaning": "그리스도의 신실하심을 믿으라, 그리하면 평강이 너와 네 온 집안에 임할 것이다.",
    "keyWords": [
      {
        "word": "believe in",
        "meaning": "~을 인격적으로 믿고 의지하다"
      },
      {
        "word": "be saved",
        "meaning": "구원을 얻다"
      },
      {
        "word": "household",
        "meaning": "가족, 온 집안"
      }
    ]
  },
  {
    "id": "pat_v_079",
    "ref": "시편 100:4",
    "korVerse": "감사함으로 그 문에 들어가며 찬송함으로 그 궁정에 들어가서 그에게 감사하며 그 이름을 송축할지어다",
    "engVerse": "Enter his gates with thanksgiving and his courts with praise; give thanks to him and praise his name.",
    "pattern": "Enter [장소] with [태도]; give thanks to [대상] and praise [이름]",
    "meaning": "감사함과 찬송을 안고 주님의 문과 궁정으로 들어가 그분을 송축하라",
    "explanation": "장소를 뜻하는 목적어('gates / courts')와 동반 전치사 'with thanksgiving / with praise'가 짝을 이루어 예배자의 문턱을 넘는 가장 아름다운 마음가짐을 가르칩니다.",
    "exampleSentence": "Begin every morning with gratitude, and approach each challenge with quiet praise.",
    "exampleMeaning": "매일 아침을 감사함으로 시작하고, 모든 과제를 고요한 찬송으로 맞이하라.",
    "keyWords": [
      {
        "word": "gates / courts",
        "meaning": "성전 문 / 주님의 궁정"
      },
      {
        "word": "thanksgiving",
        "meaning": "감사함"
      },
      {
        "word": "praise his name",
        "meaning": "주의 이름을 송축하다"
      }
    ]
  },
  {
    "id": "pat_v_080",
    "ref": "고린도후서 12:9",
    "korVerse": "내게 이르시기를 내 은혜가 네게 족하도다 이는 내 능력이 약한 데서 온전하여짐이라 하신지라 이러므로 도리어 크게 기뻐함으로 나의 여러 약한 것들에 대하여 자랑하리니 이는 그리스도의 능력으로 내게 머물게 하려 함이라",
    "engVerse": "But he said to me, \"My grace is sufficient for you, for my power is made perfect in weakness.\"",
    "pattern": "My [은혜] is sufficient for you, for my power is made perfect in [약함]",
    "meaning": "내 은혜가 네게 족하도다, 왜냐하면 내 능력이 약함 속에서 온전해지기 때문이다",
    "explanation": "수동 구문 'is made perfect in weakness'는 인간이 스스로 약함을 인정하는 바로 그 빈 틈에서 하나님의 능력이 완전한 모양으로 드러난다는 복음의 역설을 전합니다.",
    "exampleSentence": "God's strength is made visible in our limits, so we need not pretend to be invincible.",
    "exampleMeaning": "하나님의 능력은 우리의 한계 속에서 선명히 드러나므로, 우리가 스스로 강한 척할 필요가 없다.",
    "keyWords": [
      {
        "word": "sufficient for",
        "meaning": "~에게 충분한, 족한"
      },
      {
        "word": "be made perfect",
        "meaning": "온전하게 완성되다"
      },
      {
        "word": "weakness",
        "meaning": "약한 데, 연약함"
      }
    ]
  },
  {
    "id": "pat_v_081",
    "ref": "이사야 26:3",
    "korVerse": "주께서 심지가 견고한 자를 평강에 평강으로 지키시리니 이는 그가 주를 의뢰함이니이다",
    "engVerse": "You will keep in perfect peace those whose minds are steadfast, because they trust in you.",
    "pattern": "keep in perfect peace those whose [명사] are [형용사] (심지가 견고한 자를 지키시리라)",
    "meaning": "마음이 주께 고정되어 흔들리지 않는 이들을 완전한 평강으로 지키신다",
    "explanation": "소유격 관계대명사 'those whose minds are steadfast'로 마음의 중심을 주님께 기대어 붙든 사람들을 묘사하고, 'in perfect peace'라는 완전한 샬롬을 약속합니다.",
    "exampleSentence": "God keeps in calm assurance those whose thoughts remain anchored in His promises.",
    "exampleMeaning": "생각이 주의 약속에 닻을 내린 사람들을 하나님은 흔들리지 않는 평안으로 지키신다.",
    "keyWords": [
      {
        "word": "perfect peace",
        "meaning": "평강에 평강, 완전한 샬롬"
      },
      {
        "word": "steadfast",
        "meaning": "심지가 견고한, 흔들림 없는"
      },
      {
        "word": "trust in",
        "meaning": "~을 의뢰하다"
      }
    ]
  },
  {
    "id": "pat_v_082",
    "ref": "잠언 18:10",
    "korVerse": "여호와의 이름은 견고한 망대라 의인은 그리로 달려가서 안전함을 얻느니라",
    "engVerse": "The name of the Lord is a fortified tower; the righteous run to it and are safe.",
    "pattern": "The [이름] of [주님] is a [견고한 비유]; the righteous run to it and are safe",
    "meaning": "여호와의 이름은 견고한 망대라 의인이 그리로 달려가 안전함을 얻는다",
    "explanation": "'fortified tower(튼튼히 무장된 성루)'라는 은유와 역동적인 동사 'run to it'이 결합해, 위기가 닥칠 때 지체 없이 주님께 피하는 성도의 발걸음을 그립니다.",
    "exampleSentence": "Prayer is a quiet shelter; anxious hearts run to it and find steady safety.",
    "exampleMeaning": "기도는 고요한 피난처라, 불안한 마음들이 그리로 달려가 든든한 안전함을 얻는다.",
    "keyWords": [
      {
        "word": "fortified tower",
        "meaning": "견고한 망대, 요새"
      },
      {
        "word": "run to ~",
        "meaning": "~로 재빨리 달려가 피하다"
      },
      {
        "word": "safe",
        "meaning": "안전한, 보호받는"
      }
    ]
  },
  {
    "id": "pat_v_083",
    "ref": "요한계시록 21:4",
    "korVerse": "모든 눈물을 그 눈에서 씻기시매 다시 사망이 없고 애통하는 것이나 곡하는 것이나 아픈 것이 다시 있지 아니하리니 처음 것들이 다 지나갔음이러라",
    "engVerse": "'He will wipe every tear from their eyes. There will be no more death' or mourning or crying or pain, for the old order of things has passed away.",
    "pattern": "He will wipe every [슬픔] from [눈]... for the old order has passed away",
    "meaning": "눈에서 모든 눈물을 친히 닦아 주시리니, 이전 것들이 다 지나갔기 때문이다",
    "explanation": "'wipe ~ from'이라는 다정한 손길 동사 뒤에 'no more death / mourning / crying'으로 아픔이 영구히 끝남을 선포하며 새 하늘과 새 땅의 위로를 전합니다.",
    "exampleSentence": "Christ will wipe every hidden sorrow from our hearts when His eternal morning dawns.",
    "exampleMeaning": "영원한 아침이 밝아 올 때, 그리스도께서 우리 마음의 모든 숨은 슬픔을 닦아 주실 것이다.",
    "keyWords": [
      {
        "word": "wipe ~ from",
        "meaning": "~을 …에서 친히 닦아내다"
      },
      {
        "word": "mourning / crying",
        "meaning": "애통함 / 곡하는 울음"
      },
      {
        "word": "pass away",
        "meaning": "완전히 지나가 사라지다"
      }
    ]
  },
  {
    "id": "pat_v_084",
    "ref": "사무엘상 12:24",
    "korVerse": "너희는 여호와께서 너희를 위하여 행하신 그 큰 일을 생각하여 오직 그를 경외하며 너희의 마음을 다하여 진실히 섬기라",
    "engVerse": "Be sure to fear the Lord and serve him faithfully with all your heart; consider what great things he has done for you.",
    "pattern": "Be sure to [동사1] and [동사2]; consider what great things [주어] has done",
    "meaning": "반드시 여호와를 경외해 진실히 섬기라; 그분이 행하신 큰 일을 깊이 생각하라",
    "explanation": "강조 명령 'Be sure to(반드시 ~하라)'와 간접의문문 'consider what great things he has done'이 어우러져, 과거의 은혜를 기억함이 오늘 충성의 힘임을 일깨웁니다.",
    "exampleSentence": "Be sure to stay grateful each evening; consider what gentle mercies God has shown today.",
    "exampleMeaning": "매일 저녁 반드시 감사하라; 오늘 하루 하나님이 베푸신 자비를 깊이 헤아려 보라.",
    "keyWords": [
      {
        "word": "be sure to ~",
        "meaning": "틀림없이 ~하다"
      },
      {
        "word": "faithfully",
        "meaning": "신실하고 진실하게"
      },
      {
        "word": "great things",
        "meaning": "행하신 크고 놀라운 일들"
      }
    ]
  },
  {
    "id": "pat_v_085",
    "ref": "마태복음 5:16",
    "korVerse": "이같이 너희 빛을 사람 앞에 비취게 하여 저희로 너희 착한 행실을 보고 하늘에 계신 너희 아버지께 영광을 돌리게 하라",
    "engVerse": "In the same way, let your light shine before others, that they may see your good deeds and glorify your Father in heaven.",
    "pattern": "let your [빛] shine before [사람들], that they may [반응1] and [반응2]",
    "meaning": "사람들 앞에서 네 빛을 비추게 하여, 그들이 착한 행실을 보고 하나님께 영광 돌리게 하라",
    "explanation": "사역동사 'let ~ shine'과 목적절 'that they may see ~ and glorify'를 연결해, 성도의 선행이 자기 자랑이 아니라 하늘 아버지께 영광이 돌아가는 통로임을 밝힙니다.",
    "exampleSentence": "Let your patient kindness shine at work, that people may see God's warmth in you.",
    "exampleMeaning": "일터에서 네 인내 어린 친절이 빛나게 하여, 사람들이 네 안에서 하나님의 따뜻함을 보게 하라.",
    "keyWords": [
      {
        "word": "let ~ shine",
        "meaning": "~이 비추게 하다"
      },
      {
        "word": "good deeds",
        "meaning": "착한 행실, 선행"
      },
      {
        "word": "glorify",
        "meaning": "영광을 돌리다"
      }
    ]
  },
  {
    "id": "pat_v_086",
    "ref": "시편 86:5",
    "korVerse": "주는 선하사 사유하기를 즐기시며 주께 부르짖는 자에게 인자함이 후하심이니이다",
    "engVerse": "You, Lord, are forgiving and good, abounding in love to all who call to you.",
    "pattern": "You are [성품1] and [성품2], abounding in [은혜] to all who [간구]",
    "meaning": "주님은 용서하시며 선하시고, 부르짖는 모든 자에게 사랑이 한없이 풍성하시다",
    "explanation": "분사구 'abounding in love to(~에게 사랑이 철철 넘치는)'가 'forgiving and good'과 연결되어, 회개하며 부르는 누구도 내치지 않으시는 주님의 너른 품을 노래합니다.",
    "exampleSentence": "The Shepherd is gentle and patient, abounding in grace toward everyone who returns home.",
    "exampleMeaning": "목자는 온유하고 오래 참으시며, 집으로 돌아오는 모든 이에게 은혜가 풍성하시다.",
    "keyWords": [
      {
        "word": "forgiving",
        "meaning": "사유하기를 즐기시는, 용서하시는"
      },
      {
        "word": "abounding in ~",
        "meaning": "~이 한없이 풍부한"
      },
      {
        "word": "call to",
        "meaning": "~에게 간절히 부르짖다"
      }
    ]
  },
  {
    "id": "pat_v_087",
    "ref": "디모데후서 1:7",
    "korVerse": "하나님이 우리에게 주신 것은 두려워하는 마음이 아니요 오직 능력과 사랑과 근신하는 마음이니",
    "engVerse": "For the Spirit God gave us does not make us timid, but gives us power, love and self-discipline.",
    "pattern": "[주어] does not make us [두려움], but gives us [선물1, 2, 3]",
    "meaning": "하나님이 주신 영은 우리를 겁쟁이로 만들지 않고 능력과 사랑과 절제를 주신다",
    "explanation": "'make us timid(두려워 움츠리게 함)'와 'gives us power, love and self-discipline'을 'not ~ but'으로 대조해 성령 충만한 삶의 세 가지 균형을 제시합니다.",
    "exampleSentence": "Faith does not make us harsh, but gives us calm courage, warmth, and wise balance.",
    "exampleMeaning": "믿음은 우리를 거칠게 만들지 않고, 오히려 고요한 용기와 따뜻함, 지혜로운 절제를 준다.",
    "keyWords": [
      {
        "word": "timid",
        "meaning": "소심하게 두려워하는"
      },
      {
        "word": "power / love",
        "meaning": "능력 / 사랑"
      },
      {
        "word": "self-discipline",
        "meaning": "근신하는 마음, 절제력"
      }
    ]
  },
  {
    "id": "pat_v_088",
    "ref": "스가랴 4:6",
    "korVerse": "그가 내게 일러 가로되 여호와께서 스룹바벨에게 하신 말씀이 이러하니라 만군의 여호와께서 말씀하시되 이는 힘으로 되지 아니하며 능으로 되지 아니하고 오직 나의 신으로 되느니라",
    "engVerse": "So he said to me, \"This is the word of the Lord to Zerubbabel: 'Not by might nor by power, but by my Spirit,' says the Lord Almighty.\"",
    "pattern": "Not by [수단1] nor by [수단2], but by [참된 근원] (~도 아니요 ~도 아니며 오직)",
    "meaning": "인간의 힘으로도 능으로도 되지 않고 오직 여호와의 영으로 이루어진다",
    "explanation": "'Not by A nor by B, but by C'라는 명쾌한 부정·긍정 병렬 패턴을 통해 인간의 외적 세력('might')과 개인 능력('power')을 내려놓고 성령('my Spirit')을 의지하게 합니다.",
    "exampleSentence": "True peace comes not by loud arguments nor by control, but by humble surrender to God.",
    "exampleMeaning": "참된 화평은 목소리 큰 논쟁이나 통제가 아니라, 하나님께 겸손히 맡김으로써 임한다.",
    "keyWords": [
      {
        "word": "might",
        "meaning": "집단의 힘, 군사력·세력"
      },
      {
        "word": "power",
        "meaning": "개인의 능력과 재주"
      },
      {
        "word": "by my Spirit",
        "meaning": "오직 나의 신(성령)으로"
      }
    ]
  },
  {
    "id": "pat_v_089",
    "ref": "아가 8:7",
    "korVerse": "이 사랑은 많은 물이 꺼치지 못하겠고 홍수라도 엄몰하지 못하나니 사람이 그 온 가산을 다 주고 사랑과 바꾸려 할지라도 오히려 멸시를 받으리라",
    "engVerse": "Many waters cannot quench love; rivers cannot sweep it away.",
    "pattern": "Many [시련] cannot quench [대상]; [강물] cannot sweep it away",
    "meaning": "수많은 물도 이 사랑을 끌 수 없고 홍수라도 쓸어 내려 보내지 못한다",
    "explanation": "'quench(불을 끄다)'와 'sweep ~ away(휩쓸어 없애다)'라는 파괴적 동사 앞에 'cannot'을 세워 어떠한 역경도 참된 사랑의 불꽃을 소멸시킬 수 없음을 노래합니다.",
    "exampleSentence": "Long distances cannot quench true love; busy seasons cannot sweep devotion away.",
    "exampleMeaning": "먼 거리도 참된 사랑을 식히지 못하고, 바쁜 계절도 헌신을 휩쓸어 가지 못한다.",
    "keyWords": [
      {
        "word": "quench",
        "meaning": "불이나 사랑을 꺼뜨리다"
      },
      {
        "word": "rivers / waters",
        "meaning": "큰 강물과 홍수"
      },
      {
        "word": "sweep away",
        "meaning": "쓸어 가다, 엄몰하다"
      }
    ]
  },
  {
    "id": "pat_v_090",
    "ref": "야고보서 5:16",
    "korVerse": "이러므로 너희 죄를 서로 고하며 병 낫기를 위하여 서로 기도하라 의인의 간구는 역사하는 힘이 많으니라",
    "engVerse": "Therefore confess your sins to each other and pray for each other so that you may be healed. The prayer of a righteous person is powerful and effective.",
    "pattern": "[동사1] to each other and [동사2] for each other so that [목적] (서로 ~하라)",
    "meaning": "치유받기 위하여 서로의 연약함을 고백하고 서로를 위해 기도하라",
    "explanation": "상호 대명사 'each other'의 반복이 혼자 숨지 않고 공동체 안에서 서로 손을 맞잡는 기도의 연대를 보여주며, 'effective(실제 역사를 이루는)'로 기도의 능력을 보증합니다.",
    "exampleSentence": "Listen to each other and pray for each other so that burdened hearts may be lifted.",
    "exampleMeaning": "무거운 마음이 다시 일어설 수 있도록 서로의 이야기에 귀 기울이고 서로를 위해 기도하라.",
    "keyWords": [
      {
        "word": "confess ~ to each other",
        "meaning": "서로 죄와 약함을 고백하다"
      },
      {
        "word": "be healed",
        "meaning": "치유를 받다, 회복되다"
      },
      {
        "word": "powerful and effective",
        "meaning": "역사하는 힘이 많은"
      }
    ]
  },
  {
    "id": "pat_v_091",
    "ref": "신명기 8:3",
    "korVerse": "너를 낮추시며 너로 주리게 하시며 또 너도 알지 못하며 네 열조도 알지 못하던 만나를 네게 먹이신 것은 사람이 떡으로만 사는 것이 아니요 여호와의 입에서 나오는 모든 말씀으로 사는 줄을 너로 알게 하려 하심이니라",
    "engVerse": "He humbled you, causing you to hunger and then feeding you with manna, which neither you nor your ancestors had known, to teach you that man does not live on bread alone but on every word that comes from the mouth of the Lord.",
    "pattern": "[대상] does not live on [빵] alone but on [참된 양식] (~으로만 사는 것이 아니요)",
    "meaning": "사람이 눈에 보이는 떡으로만 사는 것이 아니라 하나님의 모든 말씀으로 산다",
    "explanation": "'not ~ alone but on' 구문은 떡의 필요성을 부정하지 않으면서도 생명의 궁극적인 양식이 창조주의 입에서 나오는 말씀임을 짚어주는 신앙의 기본 원리입니다.",
    "exampleSentence": "Our spirit does not live on praise alone, but on every truth spoken by the Father.",
    "exampleMeaning": "우리 영혼은 사람의 칭찬만으로 살지 않고, 아버지께서 주시는 모든 진리로 살아간다.",
    "keyWords": [
      {
        "word": "bread alone",
        "meaning": "육신의 떡만으로"
      },
      {
        "word": "manna",
        "meaning": "광야의 하늘 양식 만나"
      },
      {
        "word": "mouth of the Lord",
        "meaning": "여호와의 입"
      }
    ]
  },
  {
    "id": "pat_v_092",
    "ref": "요한복음 10:10",
    "korVerse": "도적이 오는 것은 도적질하고 죽이고 멸망시키려는 것뿐이요 내가 온 것은 양으로 생명을 얻게 하고 더 풍성히 얻게 하려는 것이라",
    "engVerse": "The thief comes only to steal and kill and destroy; I have come that they may have life, and have it to the full.",
    "pattern": "I have come that they may have [생명], and have it to [최고 수준]",
    "meaning": "내가 온 것은 양들로 생명을 얻고 더욱 풍성히 누리게 하려는 것이다",
    "explanation": "도적의 'comes only to(오직 ~하려)'와 예수님의 'have come that ~ may have ~ to the full'을 대조하여 구원받은 성도에게 열린 넘치는 생명의 기쁨을 선포합니다.",
    "exampleSentence": "Jesus calls us that we may experience joy, and live each day to the full.",
    "exampleMeaning": "예수님은 우리가 참 기쁨을 누리고 매일의 삶을 충만하게 살도록 우리를 부르신다.",
    "keyWords": [
      {
        "word": "steal and destroy",
        "meaning": "도적질하고 멸망시키다"
      },
      {
        "word": "have life",
        "meaning": "참 생명을 얻다"
      },
      {
        "word": "to the full",
        "meaning": "더욱 풍성하고 넘치도록"
      }
    ]
  },
  {
    "id": "pat_v_093",
    "ref": "시편 1:1-2",
    "korVerse": "복 있는 사람은 악인의 꾀를 좇지 아니하며 죄인의 길에 서지 아니하며 오만한 자의 자리에 앉지 아니하고 오직 여호와의 율법을 즐거워하여 그 율법을 주야로 묵상하는 자로다",
    "engVerse": "Blessed is the one who does not walk in step with the wicked or stand in the way that sinners take or sit in the company of mockers, but whose delight is in the law of the Lord.",
    "pattern": "does not [1] or [2] or [3], but whose delight is in [즐거움]",
    "meaning": "악한 길로 걷거나 서거나 앉지 않고 오직 주의 율법을 즐거워하는 자로다",
    "explanation": "'walk in step with / stand in the way / sit in the company' 세 단계 거부를 넘어 관계사 'whose delight is in(기쁨이 ~에 있는)'으로 복 있는 삶의 중심을 밝힙니다.",
    "exampleSentence": "Peaceful is the believer who does not follow envy, but whose delight is in God's grace.",
    "exampleMeaning": "시기를 따라 걷지 않고 하나님의 은혜 안에서 기쁨을 누리는 성도는 평안하도다.",
    "keyWords": [
      {
        "word": "walk in step with",
        "meaning": "보폭을 맞추어 따르다"
      },
      {
        "word": "mockers",
        "meaning": "오만한 자, 비웃는 자"
      },
      {
        "word": "delight in the law",
        "meaning": "주의 말씀을 즐거워함"
      }
    ]
  },
  {
    "id": "pat_v_094",
    "ref": "빌립보서 4:19",
    "korVerse": "나의 하나님이 그리스도 예수 안에서 영광 가운게 그 풍성한 대로 너희 모든 쓸 것을 채우시리라",
    "engVerse": "And my God will meet all your needs according to the riches of his glory in Christ Jesus.",
    "pattern": "[주어] will meet all your needs according to [기준] (~에 따라 모든 쓸 것을 채우시리라)",
    "meaning": "그분의 영광 가운데 풍성하신 분량에 따라 너희의 모든 필요를 채우실 것이다",
    "explanation": "전치사구 'according to(~의 비례·기준에 따라)'가 포인트입니다. 하나님은 내 좁은 형편('out of')이 아니라 당신의 영광의 부요함('according to the riches')대로 채우십니다.",
    "exampleSentence": "Our Father will supply your daily strength according to the riches of His mercy.",
    "exampleMeaning": "우리 아버지께서는 그 자비의 풍성하신 분량에 따라 네 매일의 힘을 공급하실 것이다.",
    "keyWords": [
      {
        "word": "meet one's needs",
        "meaning": "필요한 쓸 것을 채우다"
      },
      {
        "word": "according to",
        "meaning": "~의 풍성한 기준에 따라"
      },
      {
        "word": "riches of his glory",
        "meaning": "영광 가운데 풍성함"
      }
    ]
  },
  {
    "id": "pat_v_095",
    "ref": "아모스 5:24",
    "korVerse": "오직 공법을 물 같이, 정의를 하수 같이 흘릴지로다",
    "engVerse": "But let justice roll on like a river, righteousness like a never-failing stream!",
    "pattern": "let [가치1] roll on like [비유1], [가치2] like [비유2] (~가 강물처럼 흐르게 하라)",
    "meaning": "공법이 강물처럼, 정의가 마르지 않는 시내처럼 힘차게 흘러가게 하라",
    "explanation": "허용·선포 명령 'let ~ roll on'에 'like a river / like a never-failing stream' 직유를 연결하여, 잠깐 비 오다 마르는 물이 아니라 쉼 없이 흐르는 일상의 정의를 촉구합니다.",
    "exampleSentence": "Let honesty roll on like a clear stream through every conversation today.",
    "exampleMeaning": "오늘 나누는 모든 대화 속에 정직함이 맑은 시냇물처럼 흘러가게 하라.",
    "keyWords": [
      {
        "word": "roll on",
        "meaning": "세차게 굴러 흐르다"
      },
      {
        "word": "justice / righteousness",
        "meaning": "공법 / 공의와 정의"
      },
      {
        "word": "never-failing stream",
        "meaning": "마르지 않고 흐르는 하수"
      }
    ]
  },
  {
    "id": "pat_v_096",
    "ref": "욥기 1:21",
    "korVerse": "가로되 내가 모태에서 적신이 나왔사온즉 또한 적신이 그리로 돌아가올지라 주신 자도 여호와시요 취하신 자도 여호와시오니 여호와의 이름이 찬송을 받으실지니이다 하고",
    "engVerse": "\"Naked I came from my mother's womb, and naked I will depart. The Lord gave and the Lord has taken away; may the name of the Lord be praised.\"",
    "pattern": "[주어] gave and [주어] has taken away; may [대상] be praised",
    "meaning": "주신 분도 주님이시요 거두신 분도 주님이시니 그 이름이 찬송받으시기를",
    "explanation": "'gave'와 'has taken away'를 나란히 둔 뒤 기원 조동사 'may ~ be praised'를 세워, 소유와 상실 모든 경계를 초월해 주권을 인정하는 욥의 경배를 담았습니다.",
    "exampleSentence": "God gave every breath we enjoy; may His faithful name be praised in every season.",
    "exampleMeaning": "우리가 누리는 모든 호흡을 하나님이 주셨으니, 어느 계절에나 그 신실한 이름이 찬송받으시기를.",
    "keyWords": [
      {
        "word": "naked",
        "meaning": "아무것도 가진 것 없는 적신"
      },
      {
        "word": "take away",
        "meaning": "도로 취하시다, 거두시다"
      },
      {
        "word": "be praised",
        "meaning": "찬송과 영광을 받으시다"
      }
    ]
  },
  {
    "id": "pat_v_097",
    "ref": "베드로전서 3:15",
    "korVerse": "너희 마음에 그리스도를 주로 삼아 거룩하게 하고 너희 속에 있는 소망에 관한 이유를 묻는 자에게는 대답할 것을 항상 예비하되 온유와 두려움으로 하고",
    "engVerse": "But in your hearts revere Christ as Lord. Always be prepared to give an answer to everyone who asks you to give the reason for the hope that you have.",
    "pattern": "Always be prepared to give an answer to everyone who asks (~할 준비를 갖추라)",
    "meaning": "네 안의 소망 이유를 묻는 누구에게나 대답할 말을 항상 예비하고 있으라",
    "explanation": "'be prepared to give an answer'로 복음 변증의 준비성을 강조하되, 16절의 'with gentleness and respect(온유와 두려움으로)'가 대답의 따뜻한 태도를 완성합니다.",
    "exampleSentence": "Always be prepared to share a calm reason for the quiet peace inside your heart.",
    "exampleMeaning": "네 마음속 고요한 평안에 대한 차분한 이유를 언제든 나눌 준비를 갖추라.",
    "keyWords": [
      {
        "word": "revere ~ as Lord",
        "meaning": "~을 주님으로 모셔 거룩히 여기다"
      },
      {
        "word": "be prepared to",
        "meaning": "~할 준비가 늘 되어 있다"
      },
      {
        "word": "reason for the hope",
        "meaning": "소망에 관한 이유"
      }
    ]
  },
  {
    "id": "pat_v_098",
    "ref": "열왕기상 8:56",
    "korVerse": "여호와를 찬송할지로다 저가 무릇 허하신 대로 그 백성 이스라엘에게 태평을 주셨으니 그 종 모세를 빙자하여 무릇 허하신 그 선한 말씀이 하나도 이루지 않음이 없도다",
    "engVerse": "Praise be to the Lord, who has given rest to his people Israel just as he promised. Not one word has failed of all the good promises he gave through his servant Moses.",
    "pattern": "Not one [단수명사] has failed of all [약속들] (단 한 마디도 헛되지 않았도다)",
    "meaning": "주께서 허락하신 그 수많은 선한 약속 중 단 하나도 이루지 않음이 없다",
    "explanation": "강한 부정 주어 'Not one word'와 'all the good promises'를 연결해, 오랜 세월이 걸렸어도 하나님의 말씀은 백 퍼센트 그대로 성취됨을 감격스럽게 증언합니다.",
    "exampleSentence": "Not one blessing has failed of all the mercies God spoke over our journey.",
    "exampleMeaning": "하나님께서 우리 여정에 말씀하신 모든 자비 중 단 한 가지도 어그러짐이 없다.",
    "keyWords": [
      {
        "word": "give rest to",
        "meaning": "~에게 태평과 안식을 주시다"
      },
      {
        "word": "not one word",
        "meaning": "단 한 마디 말씀도 ~않다"
      },
      {
        "word": "good promises",
        "meaning": "선하신 약속들"
      }
    ]
  },
  {
    "id": "pat_v_099",
    "ref": "마가복음 11:24",
    "korVerse": "그러므로 내가 너희에게 말하노니 무엇이든지 기도하고 구하는 것은 받은 줄로 믿으라 그리하면 너희에게 그대로 되리라",
    "engVerse": "Therefore I tell you, whatever you ask for in prayer, believe that you have received it, and it will be yours.",
    "pattern": "believe that you have received it, and it will be yours (이미 받은 줄로 믿으라)",
    "meaning": "구하는 것을 이미 받았다고 신뢰하라, 그리하면 네 것이 될 것이다",
    "explanation": "기도하는 현재 시점에서 'have received(이미 받았다)'라는 완료 시제를 믿음의 눈으로 먼저 선취하는 자세—신실하신 아버지에 대한 전폭적 신뢰—를 가르칩니다.",
    "exampleSentence": "Believe that God has already heard your whisper, and rest calmly in His answer.",
    "exampleMeaning": "하나님께서 이미 네 작은 기도를 들으셨음을 믿고, 그분의 응답 안에 평안히 쉬라.",
    "keyWords": [
      {
        "word": "whatever you ask",
        "meaning": "구하는 것이 무엇이든지"
      },
      {
        "word": "have received",
        "meaning": "이미 받은 줄로 (완료)"
      },
      {
        "word": "be yours",
        "meaning": "네게 그대로 이루어지다"
      }
    ]
  },
  {
    "id": "pat_v_100",
    "ref": "시편 103:8",
    "korVerse": "여호와는 자비로우시며 은혜로우시며 노하기를 더디하시며 인자하심이 풍부하시도다",
    "engVerse": "The Lord is compassionate and gracious, slow to anger, abounding in love.",
    "pattern": "[주어] is [형용사], slow to [분노], abounding in [사랑] (~하기를 더디하시고)",
    "meaning": "주님은 은혜로우시고, 노하기를 더디하시며, 인자하심이 풍성하시다",
    "explanation": "구약 성경 전체에 울려 퍼지는 하나님의 4대 성품 고백으로, 'slow to anger(화는 한없이 느리고)'와 'abounding in love(사랑은 넘치심)'가 극적인 대조를 이룹니다.",
    "exampleSentence": "A wise parent stays slow to anger and quick to cover mistakes with patient grace.",
    "exampleMeaning": "지혜로운 부모는 화내기를 더디하고 실수를 인내 어린 은혜로 감싸는 데 빠르다.",
    "keyWords": [
      {
        "word": "compassionate",
        "meaning": "자비롭고 불쌍히 여기시는"
      },
      {
        "word": "slow to anger",
        "meaning": "노하기를 더디하시는"
      },
      {
        "word": "gracious",
        "meaning": "은혜로우신"
      }
    ]
  },
  {
    "id": "pat_v_101",
    "ref": "로마서 10:17",
    "korVerse": "그러므로 믿음은 들음에서 나며 들음은 그리스도의 말씀으로 말미암았느니라",
    "engVerse": "Consequently, faith comes from hearing the message, and the message is heard through the word about Christ.",
    "pattern": "[결과] comes from [경로], and [경로] is heard through [근원] (~에서 나며)",
    "meaning": "믿음은 들음으로부터 시작되고, 그 들음은 그리스도의 말씀을 통해 이루어진다",
    "explanation": "전치사 'from(출발점)'과 수동태 'is heard through(매개 통로)'가 사슬처럼 맞물려, 믿음을 키우는 가장 정직한 길이 말씀을 듣는 자리임을 명쾌히 설명합니다.",
    "exampleSentence": "Steady peace comes from daily prayer, and prayer is guided through God's living word.",
    "exampleMeaning": "흔들리지 않는 평안은 매일의 기도에서 오고, 기도는 살아있는 하나님의 말씀을 통해 인도받는다.",
    "keyWords": [
      {
        "word": "consequently",
        "meaning": "그러므로, 따라서"
      },
      {
        "word": "comes from hearing",
        "meaning": "들음에서 나오다"
      },
      {
        "word": "word about Christ",
        "meaning": "그리스도에 관한 복음의 말씀"
      }
    ]
  },
  {
    "id": "pat_v_102",
    "ref": "이사야 60:1",
    "korVerse": "일어나라 빛을 발하라 이는 네 빛이 이르렀고 여호와의 영광이 네 위에 임하였음이니라",
    "engVerse": "Arise, shine, for your light has come, and the glory of the Lord rises upon you.",
    "pattern": "[명령1], [명령2], for your [빛] has come, and [영광] rises upon you",
    "meaning": "일어나 빛을 발하라, 이는 네 빛이 이미 왔고 주님의 영광이 네 위에 떠올랐기 때문이다",
    "explanation": "어둠 속에서 주저앉아 있지 말라는 두 동사 'Arise, shine' 뒤에 현재완료 'has come'과 현재진행형에 가까운 'rises upon you'로 이미 임한 영광을 선포합니다.",
    "exampleSentence": "Rise and smile with fresh hope, for new morning grace shines gently upon you.",
    "exampleMeaning": "새로운 소망을 품고 일어나 웃으라, 새 아침의 은혜가 네 위에 따스히 비추고 있기 때문이다.",
    "keyWords": [
      {
        "word": "arise / shine",
        "meaning": "일어나라 / 빛을 발하라"
      },
      {
        "word": "glory of the Lord",
        "meaning": "여호와의 영광"
      },
      {
        "word": "rise upon",
        "meaning": "~위에 해처럼 떠오르다"
      }
    ]
  },
  {
    "id": "pat_v_103",
    "ref": "잠언 22:1",
    "korVerse": "많은 재물보다 명예를 택할 것이요 은이나 금보다 은총을 더욱 택할 것이니라",
    "engVerse": "A good name is more desirable than great riches; to be esteemed is better than silver or gold.",
    "pattern": "[가치A] is more desirable than [가치B]; to be [수동] is better than [재물]",
    "meaning": "A가 B보다 훨씬 더 바랄 만하며, ~함을 입는 것이 은금보다 낫다",
    "explanation": "비교급 'more desirable than'과 부정사 주어 'to be esteemed(존경과 은총을 받음)'를 나란히 세워 재물보다 정직한 이름의 가치가 월등함을 가르칩니다.",
    "exampleSentence": "A trustworthy heart is more desirable than quick profit; to be loved is better than gold.",
    "exampleMeaning": "신뢰할 만한 마음이 빠른 이익보다 바랄 만하며, 사랑받는 것이 황금보다 낫다.",
    "keyWords": [
      {
        "word": "good name",
        "meaning": "명예, 신뢰받는 좋은 이름"
      },
      {
        "word": "desirable",
        "meaning": "더 바라고 택할 만한"
      },
      {
        "word": "be esteemed",
        "meaning": "은총과 존중을 입다"
      }
    ]
  },
  {
    "id": "pat_v_104",
    "ref": "요한일서 4:16",
    "korVerse": "하나님이 우리를 사랑하시는 사랑을 우리가 알고 믿었노니 하나님은 사랑이시라 사랑 안에 거하는 자는 하나님 안에 거하고 하나님도 그 안에 거하시느니라",
    "engVerse": "And so we know and rely on the love God has for us. God is love. Whoever lives in love lives in God, and God in them.",
    "pattern": "Whoever lives in [상태] lives in [하나님], and [하나님] in them",
    "meaning": "사랑 안에 머물러 사는 사람은 하나님 안에 거하고 하나님도 그 안에 거하신다",
    "explanation": "'Whoever lives in love'와 상호 내주 표현 'lives in God, and God in them'을 통해 사랑의 실천이 곧 하나님과의 깊은 연합임을 보여줍니다.",
    "exampleSentence": "Whoever walks in forgiving love walks in peace, and peace dwells quietly in them.",
    "exampleMeaning": "용서하는 사랑 안에서 걷는 사람은 평안 속에 거하고, 그 평안도 그 사람 안에 머문다.",
    "keyWords": [
      {
        "word": "rely on",
        "meaning": "~을 신뢰하고 의지하다"
      },
      {
        "word": "God is love",
        "meaning": "하나님은 사랑이시다"
      },
      {
        "word": "live in",
        "meaning": "~안에 거하다, 살아가다"
      }
    ]
  },
  {
    "id": "pat_v_105",
    "ref": "에스더 4:14",
    "korVerse": "이 때에 네가 만일 잠잠하여 말이 없으면 유다인은 다른 데로 말미암아 놓임과 구원을 얻으려니와 너와 네 아비 집은 멸망하리라 네가 왕후의 위를 얻은 것이 이 때를 위함이 아닌지 누가 아느냐",
    "engVerse": "And who knows but that you have come to your royal position for such a time as this?",
    "pattern": "who knows but that you have come to [자리] for such a time as this?",
    "meaning": "네가 지금 그 자리에 올라온 것이 바로 '바로 이 때'를 위함인지 누가 알겠느냐?",
    "explanation": "관용 수사문 'who knows but that~(~인지 누가 아느냐)'과 강조구 'for such a time as this(바로 지금 이 때를 위하여)'가 오늘 내가 선 자리의 거룩한 소명을 깨웁니다.",
    "exampleSentence": "Who knows but that God placed you in this team for such a quiet moment as this?",
    "exampleMeaning": "하나님께서 바로 이런 조용한 순간을 위해 너를 이 자리에 두셨는지 누가 알겠는가?",
    "keyWords": [
      {
        "word": "who knows",
        "meaning": "그 누가 알겠느냐 (반어적 확신)"
      },
      {
        "word": "royal position",
        "meaning": "왕후의 자리, 맡겨진 위치"
      },
      {
        "word": "for such a time as this",
        "meaning": "바로 이 때를 위하여"
      }
    ]
  },
  {
    "id": "pat_v_106",
    "ref": "누가복음 12:31",
    "korVerse": "오직 너희는 그의 나라를 구하라 그리하면 이런 것을 너희에게 더하시리라",
    "engVerse": "But seek his kingdom, and these things will be given to you as well.",
    "pattern": "seek [핵심가치], and [나머지 것들] will be given to you as well",
    "meaning": "오직 주님의 나라를 구하라, 그러면 필요한 모든 것도 함께 주어지리라",
    "explanation": "간결한 명령 'seek his kingdom'과 부사 'as well(덤으로 함께)'의 조화가, 우선순위를 바로 세울 때 일상의 필요까지 넉넉히 더하시는 아버지의 돌봄을 보여줍니다.",
    "exampleSentence": "Seek Christ's compassion first, and inner peace will be given to you as well.",
    "exampleMeaning": "먼저 그리스도의 긍휼을 구하라, 그리하면 내면의 평강도 함께 주어질 것이다.",
    "keyWords": [
      {
        "word": "kingdom",
        "meaning": "하나님의 나라와 다스리심"
      },
      {
        "word": "these things",
        "meaning": "일상의 필요한 모든 것들"
      },
      {
        "word": "be given ~ as well",
        "meaning": "덤으로 함께 주어지다"
      }
    ]
  },
  {
    "id": "pat_v_107",
    "ref": "시편 34:18",
    "korVerse": "여호와는 마음이 상한 자에게 가까이 하시고 중심에 통회하는 자를 구원하시는도다",
    "engVerse": "The Lord is close to the brokenhearted and saves those who are crushed in spirit.",
    "pattern": "[주어] is close to [상한 자] and saves those who are [상태]",
    "meaning": "여호와께서는 마음이 상한 자에게 가까이 계시며 꺾인 영혼을 구원하신다",
    "explanation": "'be close to(바로 곁에 가까이 계시다)'라는 위치 전치사와 수동분사 'brokenhearted / crushed in spirit'이 무너진 자 곁으로 가장 낮게 내려오시는 주님을 그려냅니다.",
    "exampleSentence": "The Shepherd is close to the lonely and lifts up those who are weary in spirit.",
    "exampleMeaning": "목자께서는 외로운 이에게 가까이 계시며 심령이 지친 자들을 일으켜 세우신다.",
    "keyWords": [
      {
        "word": "be close to",
        "meaning": "~에게 바짝 가까이 계시다"
      },
      {
        "word": "brokenhearted",
        "meaning": "마음이 상한, 애통하는"
      },
      {
        "word": "crushed in spirit",
        "meaning": "중심(심령)이 짓눌리고 통회하는"
      }
    ]
  },
  {
    "id": "pat_v_108",
    "ref": "고린도전서 10:13",
    "korVerse": "사람이 감당할 시험 밖에는 너희에게 당한 것이 없나니 오직 하나님은 미쁘사 너희가 감당치 못할 시험 당함을 허락지 아니하시고 시험 당할 즈음에 또한 피할 길을 내사 너희로 능히 감당하게 하시느니라",
    "engVerse": "No temptation has overtaken you except what is common to mankind. And God is faithful; he will not let you be tempted beyond what you can bear. But when you are tempted, he will also provide a way out so that you can endure it.",
    "pattern": "he will not let you [과부하] beyond what you can bear (~을 넘지 않게)",
    "meaning": "네가 감당할 수 있는 한계를 넘어서 시험당하는 것을 허락지 아니하신다",
    "explanation": "관계사 'what you can bear' 앞에 전치사 'beyond(~을 넘어서)'를 두어 하나님이 우리 한계를 측량하시고 반드시 'a way out(피할 출구)'을 여심을 약속합니다.",
    "exampleSentence": "God will not let your burden grow beyond what His grace enables you to carry.",
    "exampleMeaning": "하나님께서는 그분의 은혜로 네가 감당할 수 있는 무게 이상으로 짐이 커지도록 두지 않으신다.",
    "keyWords": [
      {
        "word": "temptation",
        "meaning": "시험과 유혹"
      },
      {
        "word": "beyond what ~ bear",
        "meaning": "감당할 수 있는 한계를 넘어"
      },
      {
        "word": "provide a way out",
        "meaning": "피할 길을 열어 주시다"
      }
    ]
  },
  {
    "id": "pat_v_109",
    "ref": "말라기 3:10",
    "korVerse": "만군의 여호와가 이르노라 너희의 온전한 십일조를 창고에 들여 나의 집에 양식이 있게 하고 그것으로 나를 시험하여 내가 하늘 문을 열고 너희에게 복을 쌓을 곳이 없도록 붓지 아니하나 보라",
    "engVerse": "\"Bring the whole tithe into the storehouse, that there may be food in my house. Test me in this,\" says the Lord Almighty, \"and see if I will not throw open the floodgates of heaven and pour out so much blessing that there will not be room enough to store it.\"",
    "pattern": "Test me in this... and see if I will not [넘치는 복] (~하나 보라)",
    "meaning": "이 일로 나를 시험해 보라, 내가 하늘 문을 열어 붓지 않나 보라",
    "explanation": "놀라운 역설 의문문 'see if I will not ~'과 'throw open the floodgates(하늘 수문을 활짝 열다)'가 결합하여, 온전한 신뢰와 드림에 부어지는 넘치는 축복을 표현합니다.",
    "exampleSentence": "Trust God with your firstfruits, and see if He will not open quiet blessings over your home.",
    "exampleMeaning": "첫 열매로 하나님을 신뢰해 보라, 그분이 네 가정 위에 고요한 복을 여시지 않나 보라.",
    "keyWords": [
      {
        "word": "whole tithe",
        "meaning": "온전한 십일조"
      },
      {
        "word": "floodgates of heaven",
        "meaning": "하늘의 수문(창고 문)"
      },
      {
        "word": "room enough to store",
        "meaning": "쌓아 둘 넉넉한 공간"
      }
    ]
  },
  {
    "id": "pat_v_110",
    "ref": "잠언 27:17",
    "korVerse": "철이 철을 날카롭게 하는 것 같이 사람이 그 친구의 얼굴을 빛나게 하느니라",
    "engVerse": "As iron sharpens iron, so one person sharpens another.",
    "pattern": "As [자연 현상], so [인간 관계] (~하는 것 같이, 사람도 이와 같이)",
    "meaning": "쇠가 쇠를 부딪쳐 날을 세우듯, 한 사람이 다른 벗을 다듬어 빛나게 한다",
    "explanation": "비유 'As ~, so ~' 구조 속에 동일 동사 'sharpen(날카롭게 다듬다)'을 두 번 배치해, 진실한 우정과 공동체 권면이 서로의 인격을 빛나게 빚어 줌을 가르칩니다.",
    "exampleSentence": "As sunlight warms cold soil, so kind encouragement strengthens a weary friend.",
    "exampleMeaning": "햇살이 차가운 땅을 데우듯이, 따뜻한 격려가 지친 친구를 강하게 세운다.",
    "keyWords": [
      {
        "word": "iron sharpens iron",
        "meaning": "철이 철을 날카롭게 갈아 다듬다"
      },
      {
        "word": "one ~ another",
        "meaning": "서로가 서로를"
      },
      {
        "word": "As ~, so ...",
        "meaning": "~하듯이, 그렇게 …하다"
      }
    ]
  },
  {
    "id": "pat_v_111",
    "ref": "히브리서 10:24-25",
    "korVerse": "서로 돌아보아 사랑과 선행을 격려하며 모이기를 폐하는 어떤 사람들의 습관과 같이 하지 말고 오직 권하여 그 날이 가까움을 볼수록 더욱 그리하자",
    "engVerse": "And let us consider how we may spur one another on toward love and good deeds, not giving up meeting together, as some are in the habit of doing, but encouraging one another.",
    "pattern": "spur one another on toward [목표], not [나쁜 습관] (~을 향해 서로 격려하라)",
    "meaning": "모이기를 그치는 습관을 따르지 말고 사랑과 선행을 향해 서로 힘껏 격려하자",
    "explanation": "기수가 말에 박차를 가하듯 거룩한 자극을 준다는 'spur ~ on'과 'not giving up(포기하지 않고)' 분사구문이 모여서 서로를 살리는 공동체의 힘을 보여줍니다.",
    "exampleSentence": "Let us encourage one another toward patience, not pulling back into lonely distance.",
    "exampleMeaning": "외로운 거리감 속으로 물러서지 말고, 인내를 향해 서로를 힘껏 격려하자.",
    "keyWords": [
      {
        "word": "spur ~ on toward",
        "meaning": "~을 향해 자극하고 격려하다"
      },
      {
        "word": "love and good deeds",
        "meaning": "사랑과 선한 행실"
      },
      {
        "word": "in the habit of",
        "meaning": "~하는 습관에 젖어 있는"
      }
    ]
  },
  {
    "id": "pat_v_112",
    "ref": "창세기 50:20",
    "korVerse": "당신들은 나를 해하려 하였으나 하나님은 그것을 선으로 바꾸사 오늘과 같이 만민의 생명을 구원하게 하시려 하셨나니",
    "engVerse": "You intended to harm me, but God intended it for good to accomplish what is now being done, the saving of many lives.",
    "pattern": "[주어1] intended to [악], but [하나님] intended it for [선]",
    "meaning": "당신들은 나를 해하려 의도했으나, 하나님은 그것을 선으로 바꾸려 의도하셨다",
    "explanation": "같은 동사 'intend(의도하고 계획하다)'를 인간('to harm')과 하나님('for good') 주어로 맞세워, 인간의 악의마저 구원의 도구로 뒤집으시는 섭리를 보여줍니다.",
    "exampleSentence": "Difficult people intended to discourage you, but God intended those days for deep growth.",
    "exampleMeaning": "까다로운 이들이 너를 낙심시키려 했을지라도, 하나님은 그 날들을 깊은 성장으로 빚으려 하셨다.",
    "keyWords": [
      {
        "word": "intend to ~",
        "meaning": "~하려고 의도하다"
      },
      {
        "word": "harm",
        "meaning": "해롭게 하다"
      },
      {
        "word": "saving of many lives",
        "meaning": "만민의 생명을 구원함"
      }
    ]
  },
  {
    "id": "pat_v_113",
    "ref": "요한복음 11:25",
    "korVerse": "예수께서 가라사대 나는 부활이요 생명이니 나를 믿는 자는 죽어도 살겠고",
    "engVerse": "Jesus said to her, \"I am the resurrection and the life. The one who believes in me will live, even though they die.\"",
    "pattern": "The one who [믿음] will [생명], even though [죽음] (비록 ~할지라도 살겠고)",
    "meaning": "나를 믿는 자는 비록 죽더라도 다시 살 것이다",
    "explanation": "관계절 주어 'The one who believes in me'와 양보절 'even though they die'를 연결해 죽음조차 끊지 못하는 예수님 부활 생명의 능력을 선언합니다.",
    "exampleSentence": "The one who trusts in Christ will know inner hope, even though dark valleys remain.",
    "exampleMeaning": "그리스도를 의지하는 자는 비록 어두운 골짜기가 남아 있어도 내면의 소망을 알 것이다.",
    "keyWords": [
      {
        "word": "resurrection",
        "meaning": "부활"
      },
      {
        "word": "even though",
        "meaning": "비록 ~일지라도"
      },
      {
        "word": "the one who ~",
        "meaning": "~하는 바로 그 사람"
      }
    ]
  },
  {
    "id": "pat_v_114",
    "ref": "시편 37:5",
    "korVerse": "너의 길을 여호와께 맡기라 저를 의지하면 저가 이루시고",
    "engVerse": "Commit your way to the Lord; trust in him and he will do this.",
    "pattern": "Commit [대상] to the Lord; trust in him and he will [응답] (길을 맡기고 의지하라)",
    "meaning": "네 인생길을 여호와께 내어 맡기고 그분을 의지하라, 그리하면 친히 이루시리라",
    "explanation": "세미콜론(;)으로 연결된 두 명령 'Commit'과 'trust in'에 짧은 결과절 'and he will do this'가 이어지며, 맡긴 뒤의 모든 실행을 주님께 내어드리는 신뢰를 담았습니다.",
    "exampleSentence": "Commit your family's worries to Jesus; rely on Him and He will guide your tomorrow.",
    "exampleMeaning": "가족의 걱정들을 예수님께 맡기라; 주를 의지하면 친히 내일을 인도하실 것이다.",
    "keyWords": [
      {
        "word": "commit ~ to",
        "meaning": "~을 …에게 굴려 맡기다"
      },
      {
        "word": "way",
        "meaning": "인생의 길과 행로"
      },
      {
        "word": "do this",
        "meaning": "친히 그것을 이루시다"
      }
    ]
  },
  {
    "id": "pat_v_115",
    "ref": "에베소서 3:20",
    "korVerse": "우리 가운데서 역사하시는 능력대로 우리의 온갖 구하는 것이나 생각하는 것에 더 넘치도록 능히 하실 이에게",
    "engVerse": "Now to him who is able to do immeasurably more than all we ask or imagine, according to his power that is at work within us.",
    "pattern": "[주어] is able to do immeasurably more than all [기대] (상상 이상을 이루시는)",
    "meaning": "우리가 구하거나 생각하는 모든 것보다 측량할 수 없이 더 넘치도록 행하실 수 있는 분",
    "explanation": "부사 'immeasurably(도저히 재어 볼 수 없을 만큼)'와 비교급 'more than all we ask or imagine'이 결합해 하나님의 능력을 인간 상상의 한계 밖으로 펼쳐 놓습니다.",
    "exampleSentence": "God is able to restore immeasurably more than we dare to hope for in dark seasons.",
    "exampleMeaning": "어두운 계절에 우리가 감히 기대하는 것보다 측량할 수 없이 더 풍성히 하나님은 회복시키실 수 있다.",
    "keyWords": [
      {
        "word": "be able to",
        "meaning": "~하실 능력이 있다"
      },
      {
        "word": "immeasurably more",
        "meaning": "측량할 수 없이 더 넘치도록"
      },
      {
        "word": "at work within us",
        "meaning": "우리 안에서 지금 역사하는"
      }
    ]
  },
  {
    "id": "pat_v_116",
    "ref": "에스겔 36:26",
    "korVerse": "또 새 영을 너희 속에 두고 새 마음을 너희에게 주되 너희 육신에서 굳은 마음을 제하고 부드러운 마음을 줄 것이며",
    "engVerse": "I will give you a new heart and put a new spirit in you; I will remove from you your heart of stone and give you a heart of flesh.",
    "pattern": "remove from you [옛 것] and give you [새 것] (~을 제하고 …을 주리라)",
    "meaning": "너희에게서 굳은 돌 같은 마음을 제거하고 부드러운 살 같은 새 마음을 주겠다",
    "explanation": "내적 수술을 떠올리게 하는 'remove ~ from'과 대비 은유 'heart of stone vs heart of flesh'를 통해 완고한 심령을 부드럽게 바꾸시는 성령의 역사를 그립니다.",
    "exampleSentence": "Ask Jesus to remove cold fear from your soul and give you a gentle, hopeful spirit.",
    "exampleMeaning": "영혼에서 차가운 두려움을 제하시고 온유하고 소망찬 영을 주시도록 예수님께 구하라.",
    "keyWords": [
      {
        "word": "new heart / new spirit",
        "meaning": "새 마음 / 새 영"
      },
      {
        "word": "remove ~ from",
        "meaning": "~을 …로부터 제거해 내다"
      },
      {
        "word": "heart of stone / flesh",
        "meaning": "굳은 돌 마음 / 부드러운 마음"
      }
    ]
  },
  {
    "id": "pat_v_117",
    "ref": "전도서 3:1",
    "korVerse": "천하에 범사가 기한이 있고 모든 목적이 이룰 때가 있나니",
    "engVerse": "There is a time for everything, and a season for every activity under the heavens.",
    "pattern": "There is a time for [명사1], and a season for [명사2] (범사에 기한이 있고)",
    "meaning": "모든 일에는 정해진 때가 있고, 하늘 아래 모든 목적마다 이룰 계절이 있다",
    "explanation": "존재구문 'There is ~' 아래 'a time for / a season for'를 나란히 놓아 삶의 기쁨과 기다림 모두 하나님의 시간표 안에 질서 있게 놓여 있음을 일깨웁니다.",
    "exampleSentence": "There is a season for quiet planting, and a bright morning for joyful harvest.",
    "exampleMeaning": "고요히 씨를 뿌릴 계절이 있고, 기쁘게 거두어들이는 밝은 아침이 따로 있다.",
    "keyWords": [
      {
        "word": "a time for",
        "meaning": "~을 위한 정해진 기한"
      },
      {
        "word": "season",
        "meaning": "계절, 때"
      },
      {
        "word": "under the heavens",
        "meaning": "천하에, 하늘 아래에서"
      }
    ]
  },
  {
    "id": "pat_v_118",
    "ref": "야고보서 4:8",
    "korVerse": "하나님을 가까이 하라 그리하면 너희를 가까이 하시리라 죄인들아 손을 깨끗이 하라 두 마음을 품은 자들아 마음을 성결케 하라",
    "engVerse": "Come near to God and he will come near to you.",
    "pattern": "Come near to [대상] and he will come near to [나] (~을 가까이 하라, 그리하면)",
    "meaning": "하나님께 한 걸음 가까이 다가가라, 그리하면 그분도 너에게 가까이 다가오실 것이다",
    "explanation": "'Come near to'라는 동일한 구동사를 명령절과 약속절 양쪽에 거울처럼 마주 세워, 주님을 향해 마음을 여는 즉시 시작되는 친밀한 응답을 표현합니다.",
    "exampleSentence": "Step quietly toward God in morning prayer, and His warmth will step toward your heart.",
    "exampleMeaning": "아침 기도로 조용히 하나님께 다가가면, 주님의 온기도 네 마음으로 가까이 다가온다.",
    "keyWords": [
      {
        "word": "come near to",
        "meaning": "~에게 가까이 다가오다"
      },
      {
        "word": "and he will ~",
        "meaning": "그리하면 그분께서 ~하시리라"
      },
      {
        "word": "double-minded",
        "meaning": "두 마음을 품은 (문맥)"
      }
    ]
  },
  {
    "id": "pat_v_119",
    "ref": "출애굽기 20:1-3",
    "korVerse": "하나님이 이 모든 말씀으로 일러 가라사대 나는 너를 애굽 땅 종 되었던 집에서 인도하여 낸 너의 하나님 여호와로라 너는 나 외에는 다른 신들을 네게 있게 말지니라",
    "engVerse": "And God spoke all these words: \"I am the Lord your God, who brought you out of Egypt, out of the land of slavery. You shall have no other gods before me.\"",
    "pattern": "You shall have no other [대상] before me (나 외에 다른 신을 두지 말라)",
    "meaning": "내 면전(앞)에 나 외의 다른 어떤 우상도 두어서는 안 된다",
    "explanation": "구약 계명의 법적 명령 조동사 'shall have no'와 'before me(내 얼굴 앞에서)'가 만나, 애굽에서 구원하신 하나님만 홀로 섬겨야 할 우선권을 선언합니다.",
    "exampleSentence": "You shall keep no anxious idol ahead of the Shepherd who saved your life.",
    "exampleMeaning": "네 생명을 건지신 목자보다 어떤 불안이나 우상도 앞세워 두지 말라.",
    "keyWords": [
      {
        "word": "land of slavery",
        "meaning": "종 되었던 땅"
      },
      {
        "word": "shall have no",
        "meaning": "결코 두어서는 안 된다"
      },
      {
        "word": "before me",
        "meaning": "나 외에, 내 눈앞에"
      }
    ]
  },
  {
    "id": "pat_v_120",
    "ref": "마태복음 6:34",
    "korVerse": "그러므로 내일 일을 위하여 염려하지 말라 내일 일은 내일 염려할 것이요 한 날 괴로움은 그 날에 족하니라",
    "engVerse": "Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own.",
    "pattern": "Each day has enough [과제] of its own (한 날의 괴로움은 그 날에 족하니라)",
    "meaning": "내일 일은 내일이 염려하게 두고, 오늘은 오늘 몫의 감당으로 충분하다",
    "explanation": "소유 강조 'of its own(그 자체만의)'과 'enough ~'을 통해 내일 몫의 걱정까지 오늘로 앞당겨 짊어지지 말라는 주님의 지혜로운 현실 처방을 전합니다.",
    "exampleSentence": "Each day carries enough grace of its own, so do not borrow tomorrow's fears today.",
    "exampleMeaning": "매일에는 그날만의 은혜가 충분하니, 내일의 두려움을 오늘로 앞당겨 빌려 오지 말라.",
    "keyWords": [
      {
        "word": "worry about",
        "meaning": "~에 대해 염려하다"
      },
      {
        "word": "enough ~ of its own",
        "meaning": "그 자체로 충분한 ~"
      },
      {
        "word": "trouble",
        "meaning": "괴로움, 수고로운 일"
      }
    ]
  },
  {
    "id": "pat_v_121",
    "ref": "시편 32:8",
    "korVerse": "내가 너의 갈 길을 가르쳐 보이고 너를 주목하여 훈계하리로다",
    "engVerse": "I will instruct you and teach you in the way you should go; I will counsel you with my loving eye on you.",
    "pattern": "I will counsel you with [수단] on [대상] (너를 주목하여 훈계하리로다)",
    "meaning": "내 사랑 어린 시선을 네게 고정한 채 친히 조언하고 길을 가르쳐 주리라",
    "explanation": "수단 전치사 'with my loving eye on you(사랑의 눈길로 너를 바라보며)'가 차가운 명령이 아닌 아버지의 다정한 시선 속 인도를 생생히 그려냅니다.",
    "exampleSentence": "A wise mentor will guide your learning with a patient eye on your progress.",
    "exampleMeaning": "지혜로운 스승은 네 성장을 인자한 눈길로 지켜보며 배움의 길을 이끌 것이다.",
    "keyWords": [
      {
        "word": "instruct / teach",
        "meaning": "가르쳐 보이다 / 깨우치다"
      },
      {
        "word": "counsel",
        "meaning": "조언하다, 권면해 이끌다"
      },
      {
        "word": "loving eye on",
        "meaning": "~를 사랑으로 주목하는 시선"
      }
    ]
  },
  {
    "id": "pat_v_122",
    "ref": "로마서 12:12",
    "korVerse": "소망 중에 즐거워하며 환난 중에 참으며 기도에 항상 힘쓰며",
    "engVerse": "Be joyful in hope, patient in affliction, faithful in prayer.",
    "pattern": "Be [형용사1] in [상황1], [형용사2] in [상황2], [형용사3] in [상황3]",
    "meaning": "소망 안에서 기뻐하고, 환난 중에서 참으며, 기도에 늘 신실하게 힘쓰라",
    "explanation": "동사 'Be' 하나 뒤에 'joyful / patient / faithful' 세 형용사와 전치사구 'in hope / in affliction / in prayer'가 운율감 있게 맞물려 성도의 평상시 리듬을 요약합니다.",
    "exampleSentence": "Be gentle in conversation, steady in waiting, and thankful in quiet moments.",
    "exampleMeaning": "대화에서는 온유하고, 기다림에서는 흔들리지 않으며, 고요한 순간마다 감사하라.",
    "keyWords": [
      {
        "word": "joyful in hope",
        "meaning": "소망 중에 기뻐하는"
      },
      {
        "word": "patient in affliction",
        "meaning": "환난 중에 참고 견디는"
      },
      {
        "word": "faithful in prayer",
        "meaning": "기도에 항상 신실히 힘쓰는"
      }
    ]
  },
  {
    "id": "pat_v_123",
    "ref": "이사야 9:6",
    "korVerse": "이는 한 아기가 우리에게 났고 한 아들을 우리에게 주신바 되었는데 그 어깨에는 정사를 메었고 그 이름은 기묘자라, 모사라, 전능하신 하나님이라, 영존하시는 아버지라, 평강의 왕이라 할 것임이라",
    "engVerse": "For to us a child is born, to us a son is given, and the government will be on his shoulders. And he will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace.",
    "pattern": "to us [선물] is born / is given... he will be called [존귀한 이름들]",
    "meaning": "우리에게 한 아들이 주어졌고, 그 이름은 영원한 평강의 왕이라 일컬어지리라",
    "explanation": "문두 'to us(우리를 위하여)' 도치 강조와 수동태 'is born / is given', 그리고 4중 메시아 칭호가 결합해 성탄의 구원 소식을 장엄하게 선포합니다.",
    "exampleSentence": "To us a lasting peace is given, and Christ is called our faithful Shepherd.",
    "exampleMeaning": "우리에게 영원한 평화가 주어졌고, 그리스도는 우리의 신실한 목자라 불리신다.",
    "keyWords": [
      {
        "word": "government",
        "meaning": "정사, 다스리는 통치 권세"
      },
      {
        "word": "Wonderful Counselor",
        "meaning": "기묘자라, 모사라"
      },
      {
        "word": "Prince of Peace",
        "meaning": "평강의 왕"
      }
    ]
  },
  {
    "id": "pat_v_124",
    "ref": "잠언 16:18",
    "korVerse": "교만은 패망의 선봉이요 거만한 마음은 넘어짐의 앞잡이니라",
    "engVerse": "Pride goes before destruction, a haughty spirit before a fall.",
    "pattern": "[결함1] goes before [결과1], [결함2] before [결과2] (~는 패망의 앞잡이다)",
    "meaning": "교만함이 파멸을 앞서 걸어가고, 거만한 태도는 넘어짐보다 먼저 온다",
    "explanation": "시간·인과 전치사 'before(~보다 앞서서)'와 동사 'go before'를 압축해 교만이 스스로 무너짐을 불러오는 필연적 경로를 경구처럼 남깁니다.",
    "exampleSentence": "Listen to wise correction early, for stubborn arrogance walks before painful regret.",
    "exampleMeaning": "지혜로운 권면을 일찍 경청하라, 완고한 교만은 쓰라린 후회보다 먼저 걸어가기 때문이다.",
    "keyWords": [
      {
        "word": "go before",
        "meaning": "~보다 앞서 행하다 (선봉)"
      },
      {
        "word": "destruction",
        "meaning": "패망, 무너짐"
      },
      {
        "word": "haughty spirit",
        "meaning": "거만하고 높아진 마음"
      }
    ]
  },
  {
    "id": "pat_v_125",
    "ref": "베드로전서 4:8",
    "korVerse": "무엇보다도 열심으로 서로 사랑할지니 사랑은 허다한 죄를 덮느니라",
    "engVerse": "Above all, love each other deeply, because love covers over a multitude of sins.",
    "pattern": "Above all, [동사] deeply, because [가치] covers over [허물]",
    "meaning": "무엇보다도 깊이 뜨겁게 서로 사랑하라, 사랑은 수많은 죄를 덮기 때문이다",
    "explanation": "최상급 강조 'Above all'과 부사 'deeply(힘껏 팽팽히 당기듯 열심히)', 그리고 'cover over(덮어 가려 회복시킴)' 동사가 공동체를 살리는 용서의 힘을 가르칩니다.",
    "exampleSentence": "Above all, listen with patience, because grace covers over clumsy mistakes at home.",
    "exampleMeaning": "무엇보다도 인내로 귀 기울여라, 은혜는 가정의 서툰 실수들을 덮어 주기 때문이다.",
    "keyWords": [
      {
        "word": "love ~ deeply",
        "meaning": "열심으로 깊이 사랑하다"
      },
      {
        "word": "cover over",
        "meaning": "허물과 죄를 덮어 주다"
      },
      {
        "word": "multitude of sins",
        "meaning": "허다한(수많은) 죄"
      }
    ]
  },
  {
    "id": "pat_v_126",
    "ref": "역대상 16:34",
    "korVerse": "여호와께 감사하라 그는 선하시며 그 인자하심이 영원함이로다",
    "engVerse": "Give thanks to the Lord, for he is good; his love endures forever.",
    "pattern": "Give thanks to [대상], for [이유]; his [성품] endures forever",
    "meaning": "여호와께 감사드리라, 그분은 선하시며 인자하심이 영원토록 지속되기 때문이다",
    "explanation": "감사 명령 'Give thanks to' 뒤에 이유 접속사 'for'와 'endures forever(영원히 멈추지 않는다)'가 이어지는 구약 예배 찬송의 대표 후렴구입니다.",
    "exampleSentence": "Give thanks for simple daily bread, for God's kindness endures across every generation.",
    "exampleMeaning": "일용할 평범한 양식에 감사하라, 주님의 인자하심이 세대를 넘어 영원하기 때문이다.",
    "keyWords": [
      {
        "word": "give thanks to",
        "meaning": "~에게 감사를 올려 드리다"
      },
      {
        "word": "for he is good",
        "meaning": "그분은 선하시기 때문에"
      },
      {
        "word": "endures forever",
        "meaning": "영원히 지속되다"
      }
    ]
  },
  {
    "id": "pat_v_127",
    "ref": "요한복음 13:34",
    "korVerse": "새 계명을 너희에게 주노니 서로 사랑하라 내가 너희를 사랑한 것 같이 너희도 서로 사랑하라",
    "engVerse": "A new command I give you: Love one another. As I have loved you, so you must love one another.",
    "pattern": "As I have [동사] you, so you must [동사] one another (내가 사랑한 것 같이)",
    "meaning": "내가 너희를 먼저 사랑한 그 본보기처럼, 너희도 서로를 마땅히 사랑하라",
    "explanation": "기준 접속사 'As I have loved you(현재완료로 이미 보여주신 사랑)'와 'so you must'가 짝지어 십자가 사랑이 우리 서로 사랑의 근거요 척도임을 일깨웁니다.",
    "exampleSentence": "As Christ has welcomed us freely, so we must welcome newcomers with open hearts.",
    "exampleMeaning": "그리스도께서 우리를 거저 맞아 주셨듯이, 우리도 새 가족을 열린 마음으로 맞아야 한다.",
    "keyWords": [
      {
        "word": "new command",
        "meaning": "새 계명"
      },
      {
        "word": "one another",
        "meaning": "서로 서로 (공동체 전체)"
      },
      {
        "word": "As ~, so ...",
        "meaning": "~한 것 같이, 너희도 그렇게"
      }
    ]
  },
  {
    "id": "pat_v_128",
    "ref": "시편 50:15",
    "korVerse": "환난 날에 나를 부르라 내가 너를 건지리니 네가 나를 영화롭게 하리로다",
    "engVerse": "Call on me in the day of trouble; I will deliver you, and you will honor me.",
    "pattern": "Call on me in [위기]; I will [건짐], and you will [영광 돌림]",
    "meaning": "환난 날에 나를 부르라; 내가 너를 건지리니 네가 나를 영화롭게 하리라",
    "explanation": "구원 요청('Call on me')과 즉각 건지심('I will deliver you'), 그리고 감사 찬양('you will honor me')의 세 박자가 기도의 완성된 순환 고리를 보여줍니다.",
    "exampleSentence": "Call on the Lord in sudden distress; He will guide you out, and you will praise Him.",
    "exampleMeaning": "갑작스러운 곤경 속에서 주님을 부르라; 주께서 건져 주시리니 네가 주를 찬양하리라.",
    "keyWords": [
      {
        "word": "call on ~",
        "meaning": "~의 이름을 불러 도움 구하다"
      },
      {
        "word": "day of trouble",
        "meaning": "환난 날, 고난의 때"
      },
      {
        "word": "deliver / honor",
        "meaning": "건져내다 / 영화롭게 하다"
      }
    ]
  },
  {
    "id": "pat_v_129",
    "ref": "고린도전서 13:4-7",
    "korVerse": "사랑은 오래 참고 사랑은 온유하며 투기하는 자가 되지 아니하며 사랑은 자랑하지 아니하며 교만하지 아니하며 무례히 행치 아니하며 자기의 유익을 구치 아니하며 성내지 아니하며 악한 것을 생각지 아니하며 불의를 기뻐하지 아니하며 진리와 함께 기뻐하고 모든 것을 참으며 모든 것을 믿으며 모든 것을 바라며 모든 것을 견디느니라",
    "engVerse": "Love is patient, love is kind. It does not envy, it does not boast, it is not proud. It does not dishonor others, it is not self-seeking, it is not easily angered, it keeps no record of wrongs.",
    "pattern": "It does not [행위1], it is not [상태], it keeps no record of [상처]",
    "meaning": "사랑은 자랑하거나 쉽게 성내지 않으며, 잘못의 기록부를 남겨 두지 않는다",
    "explanation": "장부에서 빚 기록을 지운다는 회계 용어 'keep no record of wrongs(악한 것을 생각지 않음)'가 용서와 아가페 사랑의 구체적인 일상을 예리하게 짚어줍니다.",
    "exampleSentence": "Sincere friendship stays humble and patient; it keeps no record of small offenses.",
    "exampleMeaning": "진실한 우정은 겸손히 오래 참으며, 작은 서운함의 목록을 마음에 쌓아 두지 않는다.",
    "keyWords": [
      {
        "word": "self-seeking",
        "meaning": "자기의 유익만 구하는"
      },
      {
        "word": "easily angered",
        "meaning": "쉽게 성내는"
      },
      {
        "word": "keep no record of wrongs",
        "meaning": "악한 것을 기억해 적지 않다"
      }
    ]
  },
  {
    "id": "pat_v_130",
    "ref": "학개 2:9",
    "korVerse": "이 전의 나중 영광이 이전 영광보다 크리라 만군의 여호와의 말이니라 내가 이곳에 평강을 주리라 만군의 여호와의 말이니라",
    "engVerse": "'The glory of this present house will be greater than the glory of the former house,' says the Lord Almighty. 'And in this place I will grant peace,' declares the Lord Almighty.",
    "pattern": "The glory of [현재] will be greater than the glory of [이전] (나중 영광이 더 크리라)",
    "meaning": "지금 이 집의 나중 영광이 이전 영광보다 훨씬 더 크고 복될 것이다",
    "explanation": "비교급 'greater than'으로 과거의 화려함에 눌려 낙심한 백성을 위로하며, 주님께서 친히 계시고 'grant peace(평강을 내리심)'로 채우시는 회복을 약속합니다.",
    "exampleSentence": "The fruit of mature faith will be sweeter than the excitement of your early days.",
    "exampleMeaning": "성숙한 믿음의 열매는 초창기의 설렘보다 훨씬 더 깊고 달콤할 것이다.",
    "keyWords": [
      {
        "word": "present / former",
        "meaning": "나중(현재)의 / 이전의"
      },
      {
        "word": "greater than",
        "meaning": "~보다 더 큰"
      },
      {
        "word": "grant peace",
        "meaning": "평강을 내려 주시다"
      }
    ]
  },
  {
    "id": "pat_v_131",
    "ref": "잠언 13:20",
    "korVerse": "지혜로운 자와 동행하면 지혜를 얻고 미련한 자와 사귀면 해를 받느니라",
    "engVerse": "Walk with the wise and become wise, for a companion of fools suffers harm.",
    "pattern": "Walk with [대상] and become [결과], for [이유절] (지혜자와 동행하면)",
    "meaning": "지혜로운 사람과 함께 걸으며 배우면 지혜로워지지만, 어리석은 벗은 해를 부른다",
    "explanation": "명령형 인과문 'Walk with ~ and become ~'이 누구와 시간을 보내며 마음을 나누느냐가 결국 내 인격과 앞날을 닮게 만든다는 인간관계의 진리를 알려줍니다.",
    "exampleSentence": "Walk with prayerful friends and become steady, for careless voices wear down hope.",
    "exampleMeaning": "기도하는 벗들과 동행하여 단단해지라, 경솔한 말들은 소망을 갉아먹기 때문이다.",
    "keyWords": [
      {
        "word": "walk with",
        "meaning": "~와 동행하며 교제하다"
      },
      {
        "word": "companion",
        "meaning": "사귀는 벗, 동반자"
      },
      {
        "word": "suffer harm",
        "meaning": "해를 입다, 손해를 보다"
      }
    ]
  },
  {
    "id": "pat_v_132",
    "ref": "요한일서 5:4",
    "korVerse": "대저 하나님께로서 난 자마다 세상을 이기느니라 세상을 이긴 이김은 이것이니 우리의 믿음이니라",
    "engVerse": "For everyone born of God overcomes the world. This is the victory that has overcome the world, even our faith.",
    "pattern": "everyone [출신] overcomes [세상]. This is [정체]: even our faith",
    "meaning": "하나님께로부터 난 사람마다 세상을 이기며, 그 승리의 비결은 바로 우리 믿음이다",
    "explanation": "동사 'overcome(압도해 이겨내다)'과 지시대명사 강조 'This is the victory ~ even our faith'가 승리가 내 실력이 아닌 믿음에서 나옴을 선언합니다.",
    "exampleSentence": "Everyone anchored in Christ overcomes heavy discouragement through steady faith.",
    "exampleMeaning": "그리스도께 뿌리내린 사람은 모두 변함없는 믿음으로 무거운 낙심을 이겨 낸다.",
    "keyWords": [
      {
        "word": "born of God",
        "meaning": "하나님께로부터 난, 거듭난"
      },
      {
        "word": "overcome",
        "meaning": "이기다, 극복하다"
      },
      {
        "word": "victory",
        "meaning": "이김, 승리"
      }
    ]
  },
  {
    "id": "pat_v_133",
    "ref": "신명기 28:1-2",
    "korVerse": "네가 네 하나님 여호와의 말씀을 삼가 듣고 내가 오늘날 네게 명하는 그 모든 명령을 지켜 행하면 네 하나님 여호와께서 너를 세계 모든 민족 위에 뛰어나게 하실 것이라 네가 네 하나님 여호와의 말씀을 순종하면 이 모든 복이 네게 임하며 네게 미치리니",
    "engVerse": "If you fully obey the Lord your God and carefully follow all his commands I give you today, the Lord your God will set you high above all the nations on earth. All these blessings will come on you and accompany you if you obey the Lord your God.",
    "pattern": "All these [복] will come on you and accompany you if [순종] (복이 네게 미치리니)",
    "meaning": "네가 하나님 말씀에 귀 기울여 순종하면 이 모든 복이 너를 따라다니며 미치리라",
    "explanation": "구동사 'come on you'와 동반 동사 'accompany you(그림자처럼 따라다니다)'를 써서, 복을 우리가 쫓아가기 전에 순종할 때 복이 먼저 찾아옴을 일깨웁니다.",
    "exampleSentence": "Quiet joy will come on you and accompany your daily work if you walk in honesty.",
    "exampleMeaning": "정직함 가운데 걸으면 고요한 기쁨이 네게 임하여 일상을 따라다닐 것이다.",
    "keyWords": [
      {
        "word": "fully obey",
        "meaning": "삼가 듣고 온전히 순종하다"
      },
      {
        "word": "set ~ high above",
        "meaning": "~을 높이 뛰어나게 세우시다"
      },
      {
        "word": "accompany",
        "meaning": "따라오며 미치다, 동행하다"
      }
    ]
  },
  {
    "id": "pat_v_134",
    "ref": "누가복음 6:38",
    "korVerse": "주라 그리하면 너희에게 줄 것이니 곧 후히 되어 누르고 흔들어 넘치도록 하여 너희에게 안겨 주리라 너희의 헤아리는 그 헤아림으로 너희도 헤아림을 도로 받을 것이니라",
    "engVerse": "Give, and it will be given to you. A good measure, pressed down, shaken together and running over, will be poured into your lap.",
    "pattern": "A good measure, [과거분사 연속]... will be poured into your lap (넘치도록 안겨 주리라)",
    "meaning": "누르고 흔들어 넘치도록 후한 되로 되어 너희 품에 부어 안겨 주실 것이다",
    "explanation": "'pressed down, shaken together and running over' 분사 세 겹 묘사가 시장에서 곡식을 아낌없이 퍼주던 넉넉한 상인의 손길로 하나님의 보상을 보여줍니다.",
    "exampleSentence": "Generous encouragement, shared kindly and consistently, will be returned with warm gratitude.",
    "exampleMeaning": "따뜻하고 꾸준히 나눈 후한 격려는 포근한 감사로 가득 채워져 돌아올 것이다.",
    "keyWords": [
      {
        "word": "good measure",
        "meaning": "후한 되(분량)"
      },
      {
        "word": "pressed down / shaken",
        "meaning": "꼭꼭 누르고 / 흔들어 다진"
      },
      {
        "word": "running over",
        "meaning": "가득 차 흘러넘치는"
      }
    ]
  },
  {
    "id": "pat_v_135",
    "ref": "시편 28:7",
    "korVerse": "여호와는 나의 힘과 나의 방패시니 내 마음이 저를 의지하여 도움을 얻었도다 그러므로 내 마음이 크게 기뻐하며 내 노래로 저를 찬송하리로다",
    "engVerse": "The Lord is my strength and my shield; my heart trusts in him, and he helps me.",
    "pattern": "my heart [동사] in him, and he [현재동사] me (내 마음이 의지해 도움을 얻었도다)",
    "meaning": "내 마음이 그분을 의지하였으므로 주께서 나를 도와주신다",
    "explanation": "추상적 생각 대신 'my heart trusts in him(내 심장 중심이 주께 기댐)'을 주어로 놓고, 현재형 'he helps me'로 지금도 작동하는 주님의 방패를 찬양합니다.",
    "exampleSentence": "My heart trusts in the Shepherd each morning, and He steadyingly helps me through.",
    "exampleMeaning": "내 마음이 매일 아침 목자를 의지하니, 주께서 나를 흔들림 없이 도우신다.",
    "keyWords": [
      {
        "word": "strength and shield",
        "meaning": "나의 힘과 방패"
      },
      {
        "word": "trust in",
        "meaning": "~을 신뢰하여 맡기다"
      },
      {
        "word": "help",
        "meaning": "건지고 도우시다"
      }
    ]
  },
  {
    "id": "pat_v_136",
    "ref": "디모데전서 6:12",
    "korVerse": "믿음의 선한 싸움을 싸우라 영생을 취하라 이를 위하여 네가 부르심을 입었고 많은 증인 앞에서 선한 증거를 증거하였도다",
    "engVerse": "Fight the good fight of the faith. Take hold of the eternal life to which you were called when you made your good confession in the presence of many witnesses.",
    "pattern": "Take hold of [목적어] to which you were called (영생을 굳게 붙잡으라)",
    "meaning": "네가 많은 증인 앞에서 고백하며 부르심 받은 그 영원한 생명을 힘써 붙잡으라",
    "explanation": "손으로 꽉 쥐고 놓지 않는다는 'Take hold of'와 전치사+관계사 'to which you were called'가 어우러져 신앙 경주자의 적극적 결단을 촉구합니다.",
    "exampleSentence": "Take hold of the living hope to which you were invited when you first believed.",
    "exampleMeaning": "네가 처음 믿을 때 초대받았던 그 살아있는 소망을 굳게 붙잡으라.",
    "keyWords": [
      {
        "word": "fight the good fight",
        "meaning": "선한 믿음의 싸움을 싸우다"
      },
      {
        "word": "take hold of",
        "meaning": "꽉 붙잡아 취하다"
      },
      {
        "word": "good confession",
        "meaning": "아름다운 신앙 고백(증거)"
      }
    ]
  },
  {
    "id": "pat_v_137",
    "ref": "이사야 58:11",
    "korVerse": "나 여호와가 너를 항상 인도하여 마른 곳에서도 네 영혼을 만족케 하며 네 뼈를 견고케 하리니 너는 물댄 동산 같겠고 물이 끊어지지 아니하는 샘 같을 것이라",
    "engVerse": "The Lord will guide you always; he will satisfy your needs in a sun-scorched land and will strengthen your frame. You will be like a well-watered garden, like a spring whose waters never fail.",
    "pattern": "You will be like [비유1], like [비유2] whose waters never fail (물댄 동산 같겠고)",
    "meaning": "메마른 땅에서도 영혼이 만족하여, 물이 마르지 않는 동산과 샘 같으리라",
    "explanation": "소유격 관계절 'whose waters never fail(물줄기가 결코 끊어지지 않는)'이 'sun-scorched land(볕에 탄 마른 땅)'와 극명히 대조되며 성령 충만한 풍성함을 약속합니다.",
    "exampleSentence": "She became like a shaded oasis, like a calm spring whose kindness never dries up.",
    "exampleMeaning": "그녀는 그늘진 오아시스처럼, 친절의 물이 마르지 않는 고요한 샘 같은 사람이 되었다.",
    "keyWords": [
      {
        "word": "sun-scorched land",
        "meaning": "햇볕에 바짝 마른 곳"
      },
      {
        "word": "well-watered garden",
        "meaning": "물 댄 아름다운 동산"
      },
      {
        "word": "never fail",
        "meaning": "결코 끊어지거나 마르지 않다"
      }
    ]
  },
  {
    "id": "pat_v_138",
    "ref": "욥기 8:7",
    "korVerse": "네 시작은 미약하였으나 네 나중은 심히 창대하리라",
    "engVerse": "Your beginnings will seem humble, so prosperous will your future be.",
    "pattern": "Your beginnings will seem [현재], so [미래 형용사] will [미래] be",
    "meaning": "네 시작은 작고 미약해 보일지라도, 장차 네 나중은 심히 창대해질 것이다",
    "explanation": "형용사 강조 도치 'so prosperous will your future be'로 초라한 현재와 하나님 안에서 펼쳐질 창대한 미래를 대비시키는 극적인 소망의 문장입니다.",
    "exampleSentence": "Your first small steps may feel slow, so rewarding will your steady faithfulness become.",
    "exampleMeaning": "첫 작은 걸음은 더뎌 보일지라도, 흔들림 없는 신실함의 나중 열매는 그토록 값질 것이다.",
    "keyWords": [
      {
        "word": "beginnings",
        "meaning": "처음 시작"
      },
      {
        "word": "seem humble",
        "meaning": "작고 미약해 보이다"
      },
      {
        "word": "prosperous",
        "meaning": "심이 창대하고 번성한"
      }
    ]
  },
  {
    "id": "pat_v_139",
    "ref": "요한계시록 22:20",
    "korVerse": "이것들을 증거하신 이가 가라사대 내가 진실로 속히 오리라 하시거늘 아멘 주 예수여 오시옵소서",
    "engVerse": "He who testifies to these things says, \"Yes, I am coming soon.\" Amen. Come, Lord Jesus.",
    "pattern": "He who testifies to [대상] says, '...' (이것을 증거하시는 이가 이르시되)",
    "meaning": "모든 약속을 증언하시는 주님이 '내가 속히 가겠다' 하시니 '아멘 오시옵소서' 답하다",
    "explanation": "주님의 약속('Yes, I am coming soon')에 교회가 즉각 'Amen. Come, Lord Jesus(마라나타)'로 화답하는 성경 마지막 장의 대화식 종결 패턴입니다.",
    "exampleSentence": "He who remains faithful to every promise whispers, 'Yes, I am walking near you.'",
    "exampleMeaning": "모든 약속에 신실하신 주님께서 '그래, 내가 네 가까이 걷고 있노라' 속삭이신다.",
    "keyWords": [
      {
        "word": "testify to",
        "meaning": "~을 진실히 증거하다"
      },
      {
        "word": "soon",
        "meaning": "속히, 지체 없이"
      },
      {
        "word": "Come, Lord Jesus",
        "meaning": "주 예수여 오시옵소서 (마라나타)"
      }
    ]
  },
  {
    "id": "pat_v_140",
    "ref": "사무엘상 17:45",
    "korVerse": "다윗이 블레셋 사람에게 이르되 너는 칼과 창과 단창으로 내게 오거니와 나는 만군의 여호와의 이름 곧 네가 모욕하는 이스라엘 군대의 하나님의 이름으로 네게 가노라",
    "engVerse": "David said to the Philistine, \"You come against me with sword and spear and javelin, but I come against you in the name of the Lord Almighty, the God of the armies of Israel, whom you have defied.\"",
    "pattern": "You come against me with [세상 무기], but I come against you in the name of [여호와]",
    "meaning": "너는 칼과 창으로 나오지만, 나는 만군의 여호와의 이름으로 네게 나아간다",
    "explanation": "전치사 'with(보이는 무기)'와 'in the name of(보이지 않는 하나님의 이름 권세)'를 정면 충돌시켜 어린 다윗이 골리앗 앞에 설 수 있었던 믿음의 근거를 밝힙니다.",
    "exampleSentence": "Life's fears approach with loud noise, but we meet each morning in the name of Christ.",
    "exampleMeaning": "삶의 두려움이 요란한 소리를 내며 다가와도, 우리는 그리스도의 이름으로 매일 아침을 맞는다.",
    "keyWords": [
      {
        "word": "come against",
        "meaning": "~을 대적하여 맞서 나아가다"
      },
      {
        "word": "Lord Almighty",
        "meaning": "만군의 여호와"
      },
      {
        "word": "defy",
        "meaning": "모욕하며 맞서다"
      }
    ]
  },
  {
    "id": "pat_v_141",
    "ref": "사도행전 4:12",
    "korVerse": "다른 이로서는 구원을 얻을 수 없나니 천하 인간에 구원을 얻을 만한 다른 이름을 우리에게 주신 일이 (없음)이니라 하였더라",
    "engVerse": "Salvation is found in no one else, for there is no other name under heaven given to mankind by which we must be saved.",
    "pattern": "there is no other [명사] under heaven... by which we must be [수동태]",
    "meaning": "하늘 아래 우리를 구원할 수 있는 다른 어떤 이름도 주신 일이 없다",
    "explanation": "유일성 부정 표현 'in no one else / no other name'과 전치사+관계사 'by which(그 이름을 힘입어)'가 구원의 유일한 문이 예수 그리스도뿐임을 확증합니다.",
    "exampleSentence": "Peace is found in no other refuge, for there is no gentler anchor under heaven.",
    "exampleMeaning": "참된 평안은 다른 피난처에 없으니, 하늘 아래 그보다 온유한 닻은 없기 때문이다.",
    "keyWords": [
      {
        "word": "salvation",
        "meaning": "구원"
      },
      {
        "word": "under heaven",
        "meaning": "천하 인간 아래에"
      },
      {
        "word": "by which",
        "meaning": "그것을 말미암아"
      }
    ]
  },
  {
    "id": "pat_v_142",
    "ref": "시편 139:9-10",
    "korVerse": "내가 새벽 날개를 치며 바다 끝에 가서 거할지라도 곧 거기서도 주의 손이 나를 인도하시며 주의 오른손이 나를 붙드시리이다",
    "engVerse": "If I rise on the wings of the dawn, if I settle on the far side of the sea, even there your hand will guide me, your right hand will hold me fast.",
    "pattern": "If I [가정1], if I [가정2], even there [주님의 손길] (거기서도 주의 손이)",
    "meaning": "새벽 날개 치며 바다 끝에 거한다 해도, 바로 거기서도 주의 손이 붙드시리라",
    "explanation": "극단적인 거리 가정 'rise on the wings / far side of the sea' 뒤에 'even there(심지어 바로 그곳에서도)'를 놓아 어디든 닿는 하나님의 편재를 노래합니다.",
    "exampleSentence": "If we cross unfamiliar borders, even there God's quiet faithfulness will hold us fast.",
    "exampleMeaning": "우리가 낯선 경계를 넘어간다 해도, 바로 그곳에서도 하나님의 신실하심이 굳게 붙드실 것이다.",
    "keyWords": [
      {
        "word": "wings of the dawn",
        "meaning": "새벽의 빛나는 날개"
      },
      {
        "word": "even there",
        "meaning": "바로 그곳에서조차"
      },
      {
        "word": "hold ~ fast",
        "meaning": "놓지 않고 굳게 붙들다"
      }
    ]
  },
  {
    "id": "pat_v_143",
    "ref": "갈라디아서 6:9",
    "korVerse": "우리가 선을 행하되 낙심하지 말지니 피곤하지 아니하면 때가 이르매 거두리라",
    "engVerse": "Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up.",
    "pattern": "Let us not become [부정], for at the proper time we will [결실] if [조건]",
    "meaning": "포기하지만 않으면 마땅한 때가 이를 때 반드시 열매를 거두리니 낙심치 말자",
    "explanation": "'become weary in doing good(선행하다 지침)'을 경계하면서, 시간 표현 'at the proper time(하나님이 정하신 제때에)'으로 인내의 추수를 약속합니다.",
    "exampleSentence": "Let us not grow tired of showing patience, for at the proper time kindness bears rich fruit.",
    "exampleMeaning": "인내를 보이는 일에 지치지 말자, 마땅한 때가 오면 친절이 풍성한 열매를 맺을 것이다.",
    "keyWords": [
      {
        "word": "become weary in ~",
        "meaning": "~하는 중에 지쳐 낙심하다"
      },
      {
        "word": "at the proper time",
        "meaning": "마땅한 때가 이르매"
      },
      {
        "word": "reap a harvest",
        "meaning": "수확을 거두다"
      }
    ]
  },
  {
    "id": "pat_v_144",
    "ref": "호세아 6:3",
    "korVerse": "그러므로 우리가 여호와를 알자 힘써 여호와를 알자 그의 나오심은 새벽 빛 같이 일정하니 비와 같이, 땅을 적시는 늦은 비와 같이 우리에게 임하시리라 하리라",
    "engVerse": "Let us acknowledge the Lord; let us press on to acknowledge him. As surely as the sun rises, he will appear; he will come to us like the winter rains, like the spring rains that water the earth.",
    "pattern": "As surely as [자연 현상], he will [하나님의 임하심] (새벽 빛 같이 틀림없이)",
    "meaning": "해가 어김없이 떠오르듯, 주께서 비와 같이 우리에게 반드시 임하시리라",
    "explanation": "부사구 'As surely as the sun rises(해 뜨는 것만큼이나 틀림없이)'가 하나님을 힘써 알아갈 때(‘press on to acknowledge’) 부어지는 은혜의 확실성을 전합니다.",
    "exampleSentence": "As surely as dawn follows the longest night, God's healing grace meets seeking hearts.",
    "exampleMeaning": "가장 긴 밤 뒤에 어김없이 새벽이 오듯, 하나님의 치유의 은혜는 찾는 심령을 만나 주신다.",
    "keyWords": [
      {
        "word": "press on to ~",
        "meaning": "힘써 ~하려고 나아가다"
      },
      {
        "word": "as surely as",
        "meaning": "~만큼이나 틀림없이 일정하게"
      },
      {
        "word": "spring rains",
        "meaning": "땅을 적시는 늦은 비(봄비)"
      }
    ]
  },
  {
    "id": "pat_v_145",
    "ref": "잠언 14:12",
    "korVerse": "어떤 길은 사람의 보기에 바르나 필경은 사망의 길이니라",
    "engVerse": "There is a way that appears to be right, but in the end it leads to death.",
    "pattern": "There is [대상] that appears to be [겉모습], but in the end it leads to [결말]",
    "meaning": "사람 눈에 바르게 보이는 길이 있으나 결국에는 죽음으로 이어지는 길이 있다",
    "explanation": "'appears to be(~처럼 보일 뿐)'와 시간 전환 'in the end(필경 그 끝에는)'가 순간의 착시와 영원한 결과의 무서운 간극을 경고합니다.",
    "exampleSentence": "There is a shortcut that seems effortless now, yet in the end it steals peace of conscience.",
    "exampleMeaning": "지금은 수월해 보이는 지름길이 있지만, 필경 그것은 양심의 평안을 빼앗고 만다.",
    "keyWords": [
      {
        "word": "appear to be",
        "meaning": "겉으로 보기에 ~인 듯하다"
      },
      {
        "word": "in the end",
        "meaning": "필경, 마침내 끝에는"
      },
      {
        "word": "lead to",
        "meaning": "~로 이어지다, 이끌다"
      }
    ]
  },
  {
    "id": "pat_v_146",
    "ref": "히브리서 11:6",
    "korVerse": "믿음이 없이는 기쁘시게 못하나니 하나님께 나아가는 자는 반드시 그가 계신 것과 또한 그가 자기를 찾는 자들에게 상 주시는 이심을 믿어야 할지니라",
    "engVerse": "And without faith it is impossible to please God, because anyone who comes to him must believe that he exists and that he rewards those who earnestly seek him.",
    "pattern": "without [조건] it is impossible to [결과], because anyone who [행위] must [전제]",
    "meaning": "믿음 없이는 하나님을 기쁘시게 할 수 없나니, 나아가는 자는 주님의 계심과 상주심을 믿어야 한다",
    "explanation": "전치사 'without' + 가주어 'it is impossible to'가 믿음의 절대 필요성을 짚고, 'earnestly seek him(간절히 찾는 자)'에게 주시는 하늘 상급을 밝힙니다.",
    "exampleSentence": "Without quiet trust it is hard to find rest, because anyone who prays must believe God listens.",
    "exampleMeaning": "고요한 신뢰 없이는 쉼을 얻기 어려우니, 기도하는 이는 하나님이 들으심을 믿어야 한다.",
    "keyWords": [
      {
        "word": "without faith",
        "meaning": "믿음이 없이는"
      },
      {
        "word": "please God",
        "meaning": "하나님을 기쁘시게 하다"
      },
      {
        "word": "earnestly seek",
        "meaning": "간절하고 진실히 찾다"
      }
    ]
  },
  {
    "id": "pat_v_147",
    "ref": "룻기 1:16",
    "korVerse": "룻이 가로되 나로 어머니를 떠나며 어머니를 따르지 말고 돌아가라 강권하지 마옵소서 어머니께서 가시는 곳에 나도 가고 어머니께서 유숙하시는 곳에서 나도 유숙하겠나이다 어머니의 백성이 나의 백성이 되고 어머니의 하나님이 나의 하나님이 되시리니",
    "engVerse": "Ruth replied, \"Don't urge me to leave you or to turn back from you. Where you go I will go, and where you stay I will stay. Your people will be my people and your God my God.\"",
    "pattern": "Where you [동사1] I will [동사1], and where you [동사2] I will [동사2]",
    "meaning": "어머니께서 가시는 곳에 나도 가고 머무시는 곳에 나도 머물겠나이다",
    "explanation": "장소 관계부사 'Where ~ I will ~'의 반복과 소유격 대칭('Your people will be my people')이 시어머니와 백성을 끝까지 품은 룻의 눈물겨운 신의를 보여줍니다.",
    "exampleSentence": "Where love leads our family, we will walk together through calm and storm alike.",
    "exampleMeaning": "사랑이 우리 가정을 이끄는 곳이라면 고요할 때나 폭풍 칠 때나 함께 걸어가겠다.",
    "keyWords": [
      {
        "word": "urge ~ to",
        "meaning": "~에게 강권하다, 재촉하다"
      },
      {
        "word": "turn back from",
        "meaning": "~을 떠나 되돌아가다"
      },
      {
        "word": "where ~ I will",
        "meaning": "당신이 ~하는 곳에 나도 ~하리라"
      }
    ]
  },
  {
    "id": "pat_v_148",
    "ref": "요한복음 16:33",
    "korVerse": "이것을 너희에게 이름은 너희로 내 안에서 평안을 누리게 하려 함이라 세상에서는 너희가 환난을 당하나 담대하라 내가 세상을 이기었노라 하시니라",
    "engVerse": "I have told you these things, so that in me you may have peace. In this world you will have trouble. But take heart! I have overcome the world.",
    "pattern": "In [세상] you will have [고난]. But take heart! I have [승리]",
    "meaning": "세상에서는 환난을 당할 것이나 담대하라! 내가 이미 세상을 이겼노라",
    "explanation": "미래 고난('will have trouble')과 예수님의 완료된 승리('have overcome')가 극적으로 교차하며, 그 사이의 전환점인 'take heart(용기와 담대함을 내라)'를 외칩니다.",
    "exampleSentence": "In busy seasons you will face fatigue. But take heart! Christ supplies daily renewal.",
    "exampleMeaning": "바쁜 시절에 피로를 만나겠지만 담대하라! 그리스도께서 매일의 새 힘을 주신다.",
    "keyWords": [
      {
        "word": "in me / in this world",
        "meaning": "내 안에서 / 세상에서는 (대비)"
      },
      {
        "word": "take heart",
        "meaning": "담대하라, 용기를 내라"
      },
      {
        "word": "overcome the world",
        "meaning": "세상을 이미 이기셨다"
      }
    ]
  },
  {
    "id": "pat_v_149",
    "ref": "시편 145:18",
    "korVerse": "여호와께서는 자기에게 간구하는 모든 자 곧 진실하게 간구하는 모든 자에게 가까이 하시는도다",
    "engVerse": "The Lord is near to all who call on him, to all who call on him in truth.",
    "pattern": "[주어] is near to all who [행동], to all who [행동] in truth",
    "meaning": "주님은 당신을 부르는 모든 자, 곧 진실함으로 간구하는 자에게 가까이 계신다",
    "explanation": "전치사구 'to all who call on him'을 두 번 울려 강조하면서 마지막에 'in truth(진실하고 정직한 마음으로)'를 더해 응답받는 기도의 진정성을 짚어줍니다.",
    "exampleSentence": "Mercy is near to all who reach out, to all who speak openly in humble truth.",
    "exampleMeaning": "자비는 손을 내미는 모든 이, 겸손한 진실로 마음을 여는 모든 이에게 가까이 있다.",
    "keyWords": [
      {
        "word": "near to",
        "meaning": "~에게 가까이 계시는"
      },
      {
        "word": "call on",
        "meaning": "도움을 청해 간구하다"
      },
      {
        "word": "in truth",
        "meaning": "거짓 없이 진실하게"
      }
    ]
  },
  {
    "id": "pat_v_150",
    "ref": "골로새서 3:17",
    "korVerse": "또 무엇을 하든지 말에나 일에나 다 주 예수의 이름으로 하고 그를 힘입어 하나님 아버지께 감사하라",
    "engVerse": "And whatever you do, whether in word or deed, do it all in the name of the Lord Jesus, giving thanks to God the Father through him.",
    "pattern": "whatever you do, whether in [A] or [B], do it all in the name of [예수님]",
    "meaning": "무엇을 하든지 말로나 일로나 다 주 예수의 이름으로 행하고 감사하라",
    "explanation": "양자 포함 'whether in word or deed(말이든 행동이든 구분 없이)'와 분사구문 'giving thanks ~ through him'이 평범한 일상을 전부 예배로 바꿉니다.",
    "exampleSentence": "Whatever you build today, whether at home or work, do it all with cheerful gratitude.",
    "exampleMeaning": "오늘 가정에서든 일터에서든 무엇을 하든지 기쁜 감사함으로 행하라.",
    "keyWords": [
      {
        "word": "whether in word or deed",
        "meaning": "말에나 일에나 구분 없이"
      },
      {
        "word": "in the name of",
        "meaning": "주 예수님의 이름으로(힘입어)"
      },
      {
        "word": "giving thanks",
        "meaning": "감사를 올려 드리며"
      }
    ]
  },
  {
    "id": "pat_v_151",
    "ref": "이사야 43:1",
    "korVerse": "야곱아 너를 창조하신 여호와께서 이제 말씀하시느니라 이스라엘아 너를 조성하신 자가 이제 말씀하시느니라 너는 두려워 말라 내가 너를 구속하였고 내가 너를 지명하여 불렀나니 너는 내 것이라",
    "engVerse": "Do not fear, for I have redeemed you; I have summoned you by name; you are mine.",
    "pattern": "I have [구속]; I have [부르심] by name; you are mine (너는 내 것이라)",
    "meaning": "내가 너를 값 치러 건져냈고 네 이름을 지명해 불렀나니 너는 나의 소유다",
    "explanation": "현재완료 'have redeemed / have summoned by name'과 짧은 최종 선언 'you are mine'이 만나, 두려움을 단숨에 녹이는 소속감의 복음을 선포합니다.",
    "exampleSentence": "Fear has no claim over you; God has called you by name, and you belong to Him.",
    "exampleMeaning": "두려움은 너를 주장할 권리가 없다; 하나님이 네 이름을 부르셨고 너는 주께 속했다.",
    "keyWords": [
      {
        "word": "redeem",
        "meaning": "값을 치르고 구속해 건지다"
      },
      {
        "word": "summon by name",
        "meaning": "이름을 지명하여 부르다"
      },
      {
        "word": "you are mine",
        "meaning": "너는 내 것이다"
      }
    ]
  },
  {
    "id": "pat_v_152",
    "ref": "잠언 25:11",
    "korVerse": "경우에 합당한 말은 아로새긴 은쟁반에 금사과니라",
    "engVerse": "Like apples of gold in settings of silver is a ruling rightly given.",
    "pattern": "Like [아름다운 비유] is [주어] rightly given (은쟁반에 금사과 같으니라)",
    "meaning": "경우와 때에 맞게 지혜롭게 건넨 말 한마디는 은쟁반 위 금사과처럼 값지다",
    "explanation": "비유 'Like ~'를 문두에 세워 동사를 도치한 시적 문형으로, 아무리 옳은 말이라도 때와 예의('rightly given')가 맞을 때 비로소 보석처럼 빛남을 일깨웁니다.",
    "exampleSentence": "Like warm sunlight in winter is a thoughtful compliment spoken at the right moment.",
    "exampleMeaning": "알맞은 순간에 건넨 사려 깊은 칭찬 한마디는 한겨울의 따스한 햇살과도 같다.",
    "keyWords": [
      {
        "word": "apples of gold",
        "meaning": "금사과 (빛나는 보석 비유)"
      },
      {
        "word": "settings of silver",
        "meaning": "아로새긴 은쟁반 받침"
      },
      {
        "word": "rightly given",
        "meaning": "경우와 때에 합당하게 베푼"
      }
    ]
  },
  {
    "id": "pat_v_153",
    "ref": "야고보서 1:19",
    "korVerse": "내 사랑하는 형제들아 너희가 알거니와 사람마다 듣기는 속히 하고 말하기는 더디 하며 성내기도 더디하라",
    "engVerse": "My dear brothers and sisters, take note of this: Everyone should be quick to listen, slow to speak and slow to become angry.",
    "pattern": "quick to [듣기], slow to [말하기] and slow to [성내기] (듣기는 속히)",
    "meaning": "사람마다 귀 기울여 듣기는 빠르게 하고, 말하기와 화내기는 천천히 하라",
    "explanation": "반대 형용사 'quick to ~'와 'slow to ~'의 감각적 대비가 충동적인 말과 분노를 멈추고 상대를 존중하며 듣는 공동체 대화의 황금률을 제시합니다.",
    "exampleSentence": "Be quick to forgive small hurts, slow to judge others, and quick to offer peace.",
    "exampleMeaning": "작은 상처는 빨리 용서하고, 남을 판단하기는 더디 하며, 화평 건네기는 속히 하라.",
    "keyWords": [
      {
        "word": "take note of",
        "meaning": "마음에 깊이 새겨 알라"
      },
      {
        "word": "quick to listen",
        "meaning": "듣기는 속히 하는"
      },
      {
        "word": "slow to become angry",
        "meaning": "성내기를 더디 하는"
      }
    ]
  },
  {
    "id": "pat_v_154",
    "ref": "역대하 20:15",
    "korVerse": "야하시엘이 가로되 온 유다와 예루살렘 거민과 여호사밧 왕이여 들을지어다 여호와께서 너희에게 말씀하시기를 이 큰 무리로 인하여 두려워하거나 놀라지 말라 이 전쟁이 너희에게 속한 것이 아니요 하나님께 속한 것이니라",
    "engVerse": "He said: \"Listen, King Jehoshaphat and all who live in Judah and Jerusalem! This is what the Lord says to you: 'Do not be afraid or discouraged because of this vast army. For the battle is not yours, but God's.'\"",
    "pattern": "For the [싸움] is not yours, but God's (이 전쟁은 하나님께 속한 것이니라)",
    "meaning": "큰 무리로 인해 떨지 말라, 이 싸움은 너희 것이 아니라 하나님의 것이기 때문이다",
    "explanation": "명쾌한 소유격 대조 'not yours, but God's'가 감당 불가능한 위기를 짊어진 성도의 어깨에서 싸움의 책임을 주님께 옮겨 줍니다.",
    "exampleSentence": "Do not lose sleep over unfair opposition, for the outcome is not yours, but God's.",
    "exampleMeaning": "부당한 반대 때문에 밤잠을 설치지 말라, 그 결과는 너의 몫이 아니라 하나님의 것이기 때문이다.",
    "keyWords": [
      {
        "word": "vast army",
        "meaning": "눈앞의 큰 무리(대적)"
      },
      {
        "word": "battle",
        "meaning": "전쟁, 치열한 싸움"
      },
      {
        "word": "not yours, but God's",
        "meaning": "너희 것이 아니라 하나님의 것"
      }
    ]
  },
  {
    "id": "pat_v_155",
    "ref": "마태복음 18:20",
    "korVerse": "두세 사람이 내 이름으로 모인 곳에는 나도 그들 중에 있느니라",
    "engVerse": "For where two or three gather in my name, there am I with them.",
    "pattern": "where [조건 인원] gather in [이름], there am I with them (나도 그들 중에)",
    "meaning": "두세 사람이라도 내 이름으로 함께 모이는 바로 그곳에 내가 함께 있느니라",
    "explanation": "장소 접속사 'where ~'와 도치 'there am I'가 짝지어, 거대한 성전이 없어도 예수님의 이름으로 모인 작은 가정과 소그룹이 곧 임재의 성소임을 밝힙니다.",
    "exampleSentence": "Where even two family members pray in Jesus' name, there rests His quiet presence.",
    "exampleMeaning": "가족 중 단 두 사람이라도 예수님 이름으로 기도하는 바로 그곳에 주님의 임재가 머문다.",
    "keyWords": [
      {
        "word": "gather",
        "meaning": "함께 모이다"
      },
      {
        "word": "in my name",
        "meaning": "내(예수님) 이름으로"
      },
      {
        "word": "there am I",
        "meaning": "바로 거기에 내가 있노라"
      }
    ]
  },
  {
    "id": "pat_v_156",
    "ref": "시편 23:6",
    "korVerse": "나의 평생에 선하심과 인자하심이 정녕 나를 따르리니 내가 여호와의 집에 영원히 거하리로다",
    "engVerse": "Surely your goodness and love will follow me all the days of my life, and I will dwell in the house of the Lord forever.",
    "pattern": "Surely [선하심과 인자] will follow me all the days of my life (평생에 따르리니)",
    "meaning": "틀림없이 주의 선하심과 인자하심이 내 사는 모든 날 동안 나를 따를 것이다",
    "explanation": "확신 부사 'Surely'와 'follow(원래 히브리어는 뒤에서 끝까지 쫓아오며 지킨다는 뜻)'가 만나 여호와의 집을 향한 평생의 안전을 찬양합니다.",
    "exampleSentence": "Surely God's gentle patience will follow us through every ordinary week ahead.",
    "exampleMeaning": "분명히 하나님의 온유하신 인내가 앞으로 다가올 평범한 매 주간 우리를 따를 것이다.",
    "keyWords": [
      {
        "word": "goodness and love",
        "meaning": "선하심과 인자하심"
      },
      {
        "word": "all the days of my life",
        "meaning": "내 평생의 모든 날 동안"
      },
      {
        "word": "dwell in",
        "meaning": "~에 영원히 거하다"
      }
    ]
  },
  {
    "id": "pat_v_157",
    "ref": "로마서 6:23",
    "korVerse": "죄의 삯은 사망이요 하나님의 은사는 그리스도 예수 우리 주 안에 있는 영생이니라",
    "engVerse": "For the wages of sin is death, but the gift of God is eternal life in Christ Jesus our Lord.",
    "pattern": "the wages of [A] is [대가], but the gift of [B] is [은사] (삯은 사망, 은사는 영생)",
    "meaning": "죄가 지불하는 임금은 죽음이지만, 하나님이 주시는 값없는 선물은 영생이다",
    "explanation": "노력의 대가로 받는 임금('wages')과 공로 없이 거저 받는 선물('free gift')의 극명한 단어 대조가 복음의 은혜 성격을 단숨에 깨닫게 합니다.",
    "exampleSentence": "The wages of bitterness is exhaustion, but the gift of forgiveness is inner freedom.",
    "exampleMeaning": "쓴 뿌리의 삯은 탈진이지만, 용서의 선물은 내면의 자유로움이다.",
    "keyWords": [
      {
        "word": "wages of sin",
        "meaning": "죄가 치르는 삯(보수)"
      },
      {
        "word": "gift of God",
        "meaning": "하나님의 값없는 은사(선물)"
      },
      {
        "word": "eternal life",
        "meaning": "영원한 생명"
      }
    ]
  },
  {
    "id": "pat_v_158",
    "ref": "나훔 1:7",
    "korVerse": "여호와는 선하시며 환난 날에 산성이시라 그는 자기에게 의뢰하는 자들을 아시느니라",
    "engVerse": "The Lord is good, a refuge in times of trouble. He cares for those who trust in him.",
    "pattern": "He cares for those who [신뢰] (자기에게 의뢰하는 자들을 아시고 돌보신다)",
    "meaning": "주님은 환난 날의 산성이시며 그분께 피하여 의지하는 자들을 세심히 아신다",
    "explanation": "'a refuge in times of trouble' 선언 뒤에 'cares for those who trust in him'을 덧붙여 주님의 전능하심이 개개인을 향한 인격적 돌봄과 연결됨을 전합니다.",
    "exampleSentence": "God knows by name and cares for those who quietly trust Him during silent struggles.",
    "exampleMeaning": "남모르는 고투 중에 조용히 주를 의지하는 이들을 하나님은 이름 부르며 돌보신다.",
    "keyWords": [
      {
        "word": "refuge",
        "meaning": "산성, 피난처"
      },
      {
        "word": "times of trouble",
        "meaning": "환난과 고난의 날"
      },
      {
        "word": "cares for",
        "meaning": "아시고 세심히 돌보시다"
      }
    ]
  },
  {
    "id": "pat_v_159",
    "ref": "전도서 4:12",
    "korVerse": "한 사람이면 패하겠거니와 두 사람이면 능히 당하나니 삼겹 줄은 쉽게 끊어지지 아니하느니라",
    "engVerse": "Though one may be overpowered, two can defend themselves. A cord of three strands is not quickly broken.",
    "pattern": "Though [약점] may be [수동], [함께함] can defend ~ (삼겹 줄은 쉽게 끊어지지 않으리)",
    "meaning": "홀로 있으면 쉽게 무너지나 둘이 함께 맞서고 세 겹으로 엮인 줄은 잘 끊어지지 않는다",
    "explanation": "'overpowered(힘에 눌려 패배함)'와 'a cord of three strands(삼겹 줄)' 비유가 혼자 버티기보다 주님과 지체들이 함께 엮이는 공동체의 내구성을 가르칩니다.",
    "exampleSentence": "Though one weary shoulder bends under sorrow, shared prayer is not quickly broken.",
    "exampleMeaning": "혼자 진 어깨는 슬픔에 쉽게 휘어지지만, 함께 엮인 기도의 줄은 쉽게 끊어지지 않는다.",
    "keyWords": [
      {
        "word": "be overpowered",
        "meaning": "제압당해 패하다"
      },
      {
        "word": "defend oneself",
        "meaning": "능히 막아 지켜내다"
      },
      {
        "word": "cord of three strands",
        "meaning": "단단히 꼰 삼겹 줄"
      }
    ]
  },
  {
    "id": "pat_v_160",
    "ref": "베드로후서 3:9",
    "korVerse": "주의 약속은 어떤 이의 더디다고 생각하는 것 같이 더딘 것이 아니라 오직 너희를 대하여 오래 참으사 아무도 멸망치 않고 다 회개하기에 이르기를 원하시느니라",
    "engVerse": "The Lord is not slow in keeping his promise, as some understand slowness. Instead he is patient with you, not wanting anyone to perish, but everyone to come to repentance.",
    "pattern": "[주어] is not slow..., Instead he is patient with [대상], not wanting [부정] but [소원]",
    "meaning": "약속이 더딘 것이 아니라 아무도 멸망치 않고 모두 돌이키기를 오래 참으시는 것이다",
    "explanation": "단순 지연이 아님을 밝히는 'Instead'와 분사구 'not wanting anyone to ~, but everyone to ~'가 기다리시는 아버지의 애타는 마음을 전합니다.",
    "exampleSentence": "Love is not forgetful when change takes time; instead it stays patient, hoping for healing.",
    "exampleMeaning": "변화에 시간이 걸릴 때 사랑은 잊어버린 것이 아니라 치유를 바라며 오래 참을 뿐이다.",
    "keyWords": [
      {
        "word": "keep a promise",
        "meaning": "약속을 지키고 이루다"
      },
      {
        "word": "patient with",
        "meaning": "~에 대해 오래 참으시다"
      },
      {
        "word": "repentance",
        "meaning": "회개, 돌이켜 돌아옴"
      }
    ]
  },
  {
    "id": "pat_v_161",
    "ref": "신명기 33:27",
    "korVerse": "영원하신 하나님이 너의 처소가 되시니 그 영원하신 팔이 네 아래 있도다 그가 네 앞에서 대적을 쫓으시며 멸하라 하시도다",
    "engVerse": "The eternal God is your refuge, and underneath are the everlasting arms.",
    "pattern": "underneath are the [영원하신 팔] (그 영원하신 팔이 네 아래 있도다)",
    "meaning": "영원하신 하나님이 네 거처요 피난처이시며, 그분의 팔이 밑에서 너를 받치고 계신다",
    "explanation": "장소 부사 'underneath'로 시작하는 도치구문이 우리가 아래로 추락할 때조차 가장 밑바닥에서 두 팔 벌려 받아 주시는 하나님의 임재를 아름답게 묘사합니다.",
    "exampleSentence": "Even when earthly footing slips away, underneath are God's steady and gentle arms.",
    "exampleMeaning": "땅의 발판이 미끄러질 때에도, 그 아래에는 하나님의 변함없이 부드러운 팔이 받치고 계신다.",
    "keyWords": [
      {
        "word": "eternal God",
        "meaning": "영원하신 하나님"
      },
      {
        "word": "underneath",
        "meaning": "바로 그 밑에서, 아래에서"
      },
      {
        "word": "everlasting arms",
        "meaning": "영원하신(지치지 않는) 팔"
      }
    ]
  },
  {
    "id": "pat_v_162",
    "ref": "마가복음 10:27",
    "korVerse": "예수께서 저희를 보시며 가라사대 사람으로는 할 수 없으되 하나님으로는 그렇지 아니하니 하나님으로서는 다 하실 수 있느니라",
    "engVerse": "Jesus looked at them and said, \"With man this is impossible, but not with God; all things are possible with God.\"",
    "pattern": "With [사람] this is impossible, but not with [하나님]; all things are possible with [분]",
    "meaning": "사람의 힘으로는 불가능하지만 하나님께는 아니니, 그분과 함께라면 모든 것이 가능하다",
    "explanation": "전치사 'With man vs with God'의 짧은 반복이 '누구의 손 안에 그 일이 놓여 있는가'에 따라 불가능과 가능이 완전히 뒤바뀜을 선포합니다.",
    "exampleSentence": "With human pride healing seems impossible, yet all reconciliation is possible with grace.",
    "exampleMeaning": "인간의 자존심으로는 치유가 불가능해 보이지만, 은혜와 함께라면 모든 화해가 가능하다.",
    "keyWords": [
      {
        "word": "with man / with God",
        "meaning": "사람으로는 / 하나님으로서는"
      },
      {
        "word": "impossible",
        "meaning": "도저히 할 수 없는"
      },
      {
        "word": "all things are possible",
        "meaning": "모든 일을 다 하실 수 있다"
      }
    ]
  },
  {
    "id": "pat_v_163",
    "ref": "시편 91:1-2",
    "korVerse": "지존자의 은밀한 곳에 거하는 자는 전능하신 자의 그늘 아래 거하리로다 내가 여호와를 가리켜 말하기를 저는 나의 피난처요 나의 요새요 나의 의뢰하는 하나님이라 하리니",
    "engVerse": "Whoever dwells in the shelter of the Most High will rest in the shadow of the Almighty. I will say of the Lord, \"He is my refuge and my fortress, my God, in whom I trust.\"",
    "pattern": "Whoever dwells in [은밀한 곳] will rest in [전능자의 그늘]",
    "meaning": "지존자의 은밀한 처소에 거하는 사람은 전능하신 분의 그늘 아래서 편히 쉰다",
    "explanation": "일시 방문이 아닌 정착을 뜻하는 'dwell in'과 보호를 뜻하는 'shadow of the Almighty(어미 새 날개 아래 그늘)'가 세상 위협 속 평안의 비결을 노래합니다.",
    "exampleSentence": "Whoever pauses in God's quiet shelter will rest calm beneath the shadow of His care.",
    "exampleMeaning": "하나님의 고요한 피난처에 머무는 이는 주님의 돌보시는 그늘 아래 평안히 쉴 것이다.",
    "keyWords": [
      {
        "word": "dwell in",
        "meaning": "거주하다, 깊이 머물다"
      },
      {
        "word": "Most High / Almighty",
        "meaning": "지존자 / 전능하신 자"
      },
      {
        "word": "shadow",
        "meaning": "시원하고 안전한 보호의 그늘"
      }
    ]
  },
  {
    "id": "pat_v_164",
    "ref": "빌립보서 2:3-4",
    "korVerse": "아무 일에든지 다툼이나 허영으로 하지 말고 오직 겸손한 마음으로 각각 자기보다 남을 낫게 여기고 각각 자기 일을 돌아볼 뿐더러 또한 각각 다른 사람들의 일을 돌아보아 나의 기쁨을 충만케 하라",
    "engVerse": "Do nothing out of selfish ambition or vain conceit. Rather, in humility value others above yourselves, not looking to your own interests but each of you to the interests of the others.",
    "pattern": "Do nothing out of [동기], Rather, in [태도] value others above [자기]",
    "meaning": "이기심이나 허영에서 아무것도 하지 말고, 오직 겸손함으로 남을 나보다 귀히 여기라",
    "explanation": "'out of(~의 동기에서 비롯하여)'로 잘못된 내적 동기를 끊어 내고, 'value others above yourselves(타인을 자기보다 위에 두어 존중함)'로 그리스도의 겸손을 보여줍니다.",
    "exampleSentence": "Speak nothing out of quiet jealousy; rather, in love celebrate the success of your friends.",
    "exampleMeaning": "은근한 시기심으로 말하지 말고, 오히려 사랑으로 이웃의 기쁨을 함께 축하하라.",
    "keyWords": [
      {
        "word": "selfish ambition",
        "meaning": "다툼과 이기적 야망"
      },
      {
        "word": "vain conceit",
        "meaning": "헛된 영광, 허영심"
      },
      {
        "word": "value ~ above",
        "meaning": "~을 …보다 낫게 존중히 여기다"
      }
    ]
  },
  {
    "id": "pat_v_165",
    "ref": "이사야 6:8",
    "korVerse": "내가 또 주의 목소리를 들은즉 이르시되 내가 누구를 보내며 누가 우리를 위하여 갈꼬 그 때에 내가 가로되 내가 여기 있나이다 나를 보내소서",
    "engVerse": "Then I heard the voice of the Lord saying, \"Whom shall I send? And who will go for us?\" And I said, \"Here am I. Send me!\"",
    "pattern": "Whom shall I [보내다]? And I said, \"Here am I. Send me!\"",
    "meaning": "내가 누구를 보낼까 하실 때, 내가 아뢰기를 '내가 여기 있나이다 나를 보내소서'",
    "explanation": "하나님의 애타는 부르심('Whom / who')에 망설임 없이 'Here am I(제가 여기 있습니다)'라는 짧은 도치로 즉시 응답하는 이사야의 헌신을 전합니다.",
    "exampleSentence": "When kindness asks, 'Who will listen today?' may our hearts reply, 'Here am I, Lord.'",
    "exampleMeaning": "사랑이 '오늘 누가 저 사람의 말을 들어줄까?' 물을 때, '주여 제가 여기 있나이다' 답하길.",
    "keyWords": [
      {
        "word": "voice of the Lord",
        "meaning": "주의 부르시는 목소리"
      },
      {
        "word": "Here am I",
        "meaning": "내가 여기 있나이다 (즉각 응답)"
      },
      {
        "word": "Send me",
        "meaning": "나를 보내소서"
      }
    ]
  },
  {
    "id": "pat_v_166",
    "ref": "잠언 3:9",
    "korVerse": "네 재물과 네 소산물의 처음 익은 열매로 여호와를 공경하라",
    "engVerse": "Honor the Lord with your wealth, with the firstfruits of all your crops.",
    "pattern": "Honor [대상] with [소유], with [첫 열매] (처음 익은 열매로 여호와를 공경하라)",
    "meaning": "네 재물과 소출 가운데 가장 먼저 거둔 귀한 첫 열매로 여호와를 높이고 공경하라",
    "explanation": "동사 'Honor(가장 무겁고 귀하게 존경함)' 뒤에 수단 전치사 'with the firstfruits(남은 찌꺼기가 아닌 맨 첫 것)'를 붙여 물질 사용의 신앙 고백을 가르칩니다.",
    "exampleSentence": "Honor your Maker with the very first moments of your morning, before busy duties rush in.",
    "exampleMeaning": "분주한 일과가 밀려오기 전, 아침의 맨 첫 시간으로 창조주를 높여 공경하라.",
    "keyWords": [
      {
        "word": "honor",
        "meaning": "공경하다, 귀중히 높이다"
      },
      {
        "word": "wealth",
        "meaning": "재물과 소득"
      },
      {
        "word": "firstfruits",
        "meaning": "가장 먼저 얻은 첫 열매"
      }
    ]
  },
  {
    "id": "pat_v_167",
    "ref": "요한일서 4:7",
    "korVerse": "사랑하는 자들아 우리가 서로 사랑하자 사랑은 하나님께 속한 것이니 사랑하는 자마다 하나님께로 나서 하나님을 알고",
    "engVerse": "Dear friends, let us love one another, for love comes from God. Everyone who loves has been born of God and knows God.",
    "pattern": "let us [행동], for [근원] comes from God (사랑은 하나님께 속한 것이니)",
    "meaning": "사랑하는 자들아 서로 사랑하자, 왜냐하면 사랑이 하나님께로부터 오기 때문이다",
    "explanation": "청유 'let us love one another'와 출처 전치사 'comes from God'이 만나, 서로 사랑하는 삶 자체가 하나님께로부터 태어난 자녀의 증표임을 일깨웁니다.",
    "exampleSentence": "Let us welcome one another warmly, for every gentle welcome comes from God.",
    "exampleMeaning": "서로 따뜻하게 맞아 주자, 모든 온유한 환대는 하나님께로부터 나오기 때문이다.",
    "keyWords": [
      {
        "word": "come from God",
        "meaning": "하나님께로부터 나다, 속하다"
      },
      {
        "word": "born of God",
        "meaning": "하나님께로서 난 자"
      },
      {
        "word": "know God",
        "meaning": "하나님을 인격적으로 알다"
      }
    ]
  },
  {
    "id": "pat_v_168",
    "ref": "창세기 1:27",
    "korVerse": "하나님이 자기 형상 곧 하나님의 형상대로 사람을 창조하시되 남자와 여자를 창조하시고",
    "engVerse": "So God created mankind in his own image, in the image of God he created them; male and female he created them.",
    "pattern": "[주어] created [대상] in his own image (~의 형상대로 사람을 창조하시되)",
    "meaning": "하나님께서 당신 자신의 거룩한 형상을 따라 인류를 남자와 여자로 지으셨다",
    "explanation": "'in his own image(하나님 자신의 형상 안에서)'를 두 번 반복 강조해, 인간 존엄성의 근거가 성취나 외모가 아니라 창조주의 닮음에 있음을 선포합니다.",
    "exampleSentence": "Because each person was made in God's image, every neighbor deserves quiet dignity.",
    "exampleMeaning": "모든 사람이 하나님의 형상대로 지음 받았기에, 어느 이웃이든 마땅한 존엄으로 대접받아야 한다.",
    "keyWords": [
      {
        "word": "mankind",
        "meaning": "인류, 사람"
      },
      {
        "word": "in his own image",
        "meaning": "하나님 자신의 형상대로"
      },
      {
        "word": "male and female",
        "meaning": "남자와 여자로"
      }
    ]
  },
  {
    "id": "pat_v_169",
    "ref": "요한복음 6:35",
    "korVerse": "예수께서 가라사대 내가 곧 생명의 떡이니 내게 오는 자는 결코 주리지 아니할 터이요 나를 믿는 자는 영원히 목마르지 아니하리라",
    "engVerse": "Then Jesus declared, \"I am the bread of life. Whoever comes to me will never go hungry, and whoever believes in me will never be thirsty.\"",
    "pattern": "Whoever comes to [대상] will never [결핍1], and whoever believes will never [결핍2]",
    "meaning": "내게 오는 이는 결코 주리지 않을 것이며 나를 믿는 이는 영원히 목마르지 않으리라",
    "explanation": "이중 복합관계사 'Whoever comes / whoever believes'와 절대 부정 미래 'will never go hungry / thirsty'가 그리스도 안의 완전한 영적 해갈을 약속합니다.",
    "exampleSentence": "Whoever comes honestly to the Word will never remain spiritually empty or lost.",
    "exampleMeaning": "말씀 앞에 정직히 나아오는 이는 결코 영적으로 공허하거나 길 잃은 채 머물지 않을 것이다.",
    "keyWords": [
      {
        "word": "bread of life",
        "meaning": "생명의 떡"
      },
      {
        "word": "go hungry",
        "meaning": "배고프고 주리다"
      },
      {
        "word": "be thirsty",
        "meaning": "목마르다, 갈급하다"
      }
    ]
  },
  {
    "id": "pat_v_170",
    "ref": "시편 103:1-2",
    "korVerse": "내 영혼아 여호와를 송축하라 내 속에 있는 것들아 다 그 성호를 송축하라 내 영혼아 여호와를 송축하며 그 모든 은택을 잊지 말지어다",
    "engVerse": "Praise the Lord, my soul; all my inmost being, praise his holy name. Praise the Lord, my soul, and forget not all his benefits.",
    "pattern": "Praise the Lord, [내 영혼], and forget not all [은택] (그 모든 은택을 잊지 말지어다)",
    "meaning": "내 영혼아 여호와를 송축하라, 주께서 베푸신 모든 은택을 결코 잊지 말라",
    "explanation": "고전 부정명령 'forget not(~을 잊지 말지어다)'과 총괄명사 'all my inmost being(내 깊은 속의 모든 것)'이 전 존재로 올려 드리는 감사 찬양을 이끕니다.",
    "exampleSentence": "Pause tonight, my busy heart, and forget not all the quiet mercies of this week.",
    "exampleMeaning": "바빴던 내 마음아 오늘 밤 멈추어 서서, 이번 주의 고요한 은혜들을 잊지 말라.",
    "keyWords": [
      {
        "word": "inmost being",
        "meaning": "내 속 깊은 곳에 있는 모든 것"
      },
      {
        "word": "forget not",
        "meaning": "결코 잊지 말라"
      },
      {
        "word": "benefits",
        "meaning": "베풀어 주신 모든 은택"
      }
    ]
  },
  {
    "id": "pat_v_171",
    "ref": "디모데후서 4:7",
    "korVerse": "내가 선한 싸움을 싸우고 나의 달려갈 길을 마치고 믿음을 지켰으니",
    "engVerse": "I have fought the good fight, I have finished the race, I have kept the faith.",
    "pattern": "I have [완료1], I have [완료2], I have [완료3] (마치고 믿음을 지켰으니)",
    "meaning": "선한 싸움을 싸웠고, 달려갈 길을 끝마쳤으며, 끝까지 믿음을 지켜 냈다",
    "explanation": "세 개의 현재완료 동사구('have fought / have finished / have kept')가 인생 결승선에서 사명을 완주한 바울의 담담하고 묵직한 승전가를 빚어냅니다.",
    "exampleSentence": "With quiet perseverance I have walked the path, kept my promise, and guarded peace.",
    "exampleMeaning": "조용한 인내로 길을 걸었고, 약속을 지켰으며, 화평을 지켜 냈다.",
    "keyWords": [
      {
        "word": "fought the good fight",
        "meaning": "선한 싸움을 싸웠다"
      },
      {
        "word": "finished the race",
        "meaning": "달려갈 경주 코스를 마쳤다"
      },
      {
        "word": "kept the faith",
        "meaning": "믿음을 끝까지 지켰다"
      }
    ]
  },
  {
    "id": "pat_v_172",
    "ref": "예레미야 17:7-8",
    "korVerse": "그러나 무릇 여호와를 의지하며 여호와를 의뢰하는 그 사람은 복을 받을 것이라 그는 물가에 심기운 나무가 그 뿌리를 강변에 뻗치고 더위가 올지라도 두려워 아니하며 그 잎이 청청하며 가무는 해에도 걱정이 없고 결실이 그치지 아니함 같으리라",
    "engVerse": "But blessed is the one who trusts in the Lord, whose confidence is in him. They will be like a tree planted by the water that sends out its roots by the stream.",
    "pattern": "be like a tree planted by [수원] that sends out [뿌리] (물가에 심기운 나무 같으리라)",
    "meaning": "여호와를 의뢰하는 자는 물가에 심겨 강변으로 깊이 뿌리 뻗은 푸른 나무와 같다",
    "explanation": "'be like a tree planted by the water'와 관계절 'that sends out its roots'를 통해 겉 환경이 아닌 보이지 않는 생명의 뿌리가 성도를 지탱함을 비유합니다.",
    "exampleSentence": "A thankful soul is like a deep cedar planted by a hidden spring that outlasts summer heat.",
    "exampleMeaning": "감사하는 영혼은 여름 더위도 견디는 숨은 샘가에 심긴 깊은 백향목과 같다.",
    "keyWords": [
      {
        "word": "confidence is in him",
        "meaning": "그분을 온전히 의뢰함"
      },
      {
        "word": "planted by the water",
        "meaning": "물가에 심기운"
      },
      {
        "word": "send out its roots",
        "meaning": "뿌리를 깊숙이 뻗다"
      }
    ]
  },
  {
    "id": "pat_v_173",
    "ref": "잠언 10:22",
    "korVerse": "여호와께서 복을 주시므로 사람으로 부하게 하시고 근심을 겸하여 주지 아니하시느니라",
    "engVerse": "The blessing of the Lord brings wealth, without painful toil for it.",
    "pattern": "The blessing of [주님] brings [복], without [고통] (근심을 겸하여 주지 않으시느니라)",
    "meaning": "여호와께서 내리시는 복은 참된 부요함을 가져오되 쓸데없는 고통을 얹지 않으신다",
    "explanation": "전치사 'without painful toil(뼈아픈 근심과 괴로운 수고를 곁들이지 않고)'이 세상 방식의 욕심과 하나님이 주시는 샬롬의 복을 명쾌히 가릅니다.",
    "exampleSentence": "The grace of contentment brings rich peace to a home, without endless comparison.",
    "exampleMeaning": "자족의 은혜는 끝없는 비교의 괴로움 없이 가정에 풍성한 평안을 가져온다.",
    "keyWords": [
      {
        "word": "blessing of the Lord",
        "meaning": "여호와께서 주시는 복"
      },
      {
        "word": "wealth",
        "meaning": "부요함과 넉넉함"
      },
      {
        "word": "painful toil",
        "meaning": "마음을 상하게 하는 근심과 수고"
      }
    ]
  },
  {
    "id": "pat_v_174",
    "ref": "히브리서 13:5",
    "korVerse": "돈을 사랑치 말고 있는 바를 족한 줄로 알라 그가 친히 말씀하시기를 내가 과연 너희를 버리지 아니하고 과연 너희를 떠나지 아니하리라 하셨느니라",
    "engVerse": "Keep your lives free from the love of money and be content with what you have, because God has said, \"Never will I leave you; never will I forsake you.\"",
    "pattern": "Keep your lives free from [집착] and be content with [현재 소유]",
    "meaning": "돈을 사랑하는 마음에서 벗어나 지금 가진 것으로 족한 줄 아는 삶을 살아라",
    "explanation": "5형식 'Keep ~ free from(~에서 자유롭고 멀리 있게 지키다)'과 'be content with' 뒤에 주님의 맹세 'Never will I leave you(도치 강조)'가 버팀목으로 섭니다.",
    "exampleSentence": "Keep your heart free from restless greed and be content with today's simple grace.",
    "exampleMeaning": "불안한 탐욕에서 마음을 지키고, 오늘 주어진 소박한 은혜로 자족하라.",
    "keyWords": [
      {
        "word": "free from ~",
        "meaning": "~에 매이지 않고 자유로운"
      },
      {
        "word": "be content with",
        "meaning": "~을 족한 줄로 알다, 만족하다"
      },
      {
        "word": "forsake",
        "meaning": "버리다, 떠나다"
      }
    ]
  },
  {
    "id": "pat_v_175",
    "ref": "출애굽기 15:2",
    "korVerse": "여호와는 나의 힘이요 노래시며 나의 구원이시로다 그는 나의 하나님이시니 내가 그를 찬송할 것이요 내 아비의 하나님이시니 내가 그를 높이리로다",
    "engVerse": "The Lord is my strength and my defense; he has become my salvation. He is my God, and I will praise him, my father's God, and I will exalt him.",
    "pattern": "[주어] is my [힘] and my [방패]; he has become my [구원] (나의 힘이요 노래시며)",
    "meaning": "여호와는 나의 힘이요 노래(방패)시며 친히 나의 구원이 되어 주셨다",
    "explanation": "홍해를 건넌 직후 터져 나온 찬양으로, 현재 상태('is my strength')와 구원 성취('has become my salvation')를 연결하며 'my God / my father's God' 개인 고백을 드립니다.",
    "exampleSentence": "The Lord is my quiet melody in dark hours; He has become my refuge and joy.",
    "exampleMeaning": "주님은 어두운 시간 속 나의 고요한 노래시며, 나의 피난처이자 기쁨이 되셨다.",
    "keyWords": [
      {
        "word": "defense / strength",
        "meaning": "방패요 노래 / 나의 힘"
      },
      {
        "word": "has become",
        "meaning": "친히 ~이 되어 주셨다"
      },
      {
        "word": "exalt",
        "meaning": "높이 찬양하다"
      }
    ]
  },
  {
    "id": "pat_v_176",
    "ref": "누가복음 11:9",
    "korVerse": "내가 또 너희에게 이르노니 구하라 그러면 너희에게 주실 것이요 찾으라 그러면 찾을 것이요 문을 두드리라 그러면 너희에게 열릴 것이니",
    "engVerse": "So I say to you: Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.",
    "pattern": "So I say to you: [명령1] and [약속1]; [명령2] and [약속2]",
    "meaning": "그러므로 내가 말하노니 구하면 주어질 것이요 찾으면 찾고 두드리면 열릴 것이다",
    "explanation": "친구 비유를 마친 뒤 'So I say to you'로 결론을 열며, 능동과 수동의 짝('Ask → be given', 'knock → be opened')으로 응답하시는 하늘 아버지를 확신시킵니다.",
    "exampleSentence": "So keep knocking gently at heaven's gate, and mercy will swing the door wide open.",
    "exampleMeaning": "그러니 하늘 문 두드리기를 멈추지 말라, 자비가 문을 활짝 열어 줄 것이다.",
    "keyWords": [
      {
        "word": "So I say to you",
        "meaning": "그러므로 내가 너희에게 말하노니"
      },
      {
        "word": "seek and find",
        "meaning": "찾으면 찾아내다"
      },
      {
        "word": "knock",
        "meaning": "문을 두드리다"
      }
    ]
  },
  {
    "id": "pat_v_177",
    "ref": "시편 118:24",
    "korVerse": "이 날은 여호와의 정하신 것이라 이 날에 우리가 즐거워하고 기뻐하리로다",
    "engVerse": "The Lord has done it this very day; let us rejoice today and be glad.",
    "pattern": "[주어] has done [이 날]; let us [기뻐하다] today and [즐거워하다]",
    "meaning": "주님께서 친히 오늘 이 날을 이루셨으니, 우리가 이날을 기뻐하고 즐거워하자",
    "explanation": "'this very day(바로 지금 이 오늘)'라는 강조 표현과 청유형 'let us rejoice'가 평범해 보이는 오늘 하루가 하나님의 선물임을 일깨워 줍니다.",
    "exampleSentence": "God has crafted this fresh morning; let us walk through today with thankful gladness.",
    "exampleMeaning": "하나님이 이 새 아침을 빚으셨으니, 오늘 하루를 감사하는 기쁨으로 걸어가자.",
    "keyWords": [
      {
        "word": "this very day",
        "meaning": "바로 오늘 이 날"
      },
      {
        "word": "let us rejoice",
        "meaning": "우리가 기뻐하자"
      },
      {
        "word": "be glad",
        "meaning": "즐거워하다"
      }
    ]
  },
  {
    "id": "pat_v_178",
    "ref": "고린도후서 4:16",
    "korVerse": "그러므로 우리가 낙심하지 아니하노니 겉 사람은 후패하나 우리의 속은 날로 새롭도다",
    "engVerse": "Therefore we do not lose heart. Though outwardly we are wasting away, yet inwardly we are being renewed day by day.",
    "pattern": "Though outwardly [쇠퇴], yet inwardly [날로 새로움] (속사람은 날로 새롭도다)",
    "meaning": "비록 겉 육신은 쇠하여 가나, 그럼에도 우리 내면은 매일 새롭게 빚어진다",
    "explanation": "부사 대조 'outwardly vs inwardly'와 진행형 수동태 'are being renewed day by day'가 나이 듦과 고난 속에서도 멈추지 않는 영혼의 성장을 노래합니다.",
    "exampleSentence": "Though outward strength slows with age, yet inwardly our spirit is renewed day by day.",
    "exampleMeaning": "겉의 기력은 세월과 함께 느려져도, 우리 영혼의 속사람은 날마다 새로워진다.",
    "keyWords": [
      {
        "word": "lose heart",
        "meaning": "낙심하다, 기운을 잃다"
      },
      {
        "word": "waste away",
        "meaning": "후패하다, 낡아 가다"
      },
      {
        "word": "day by day",
        "meaning": "날마다 새롭게"
      }
    ]
  },
  {
    "id": "pat_v_179",
    "ref": "하박국 2:4",
    "korVerse": "보라 그의 마음은 교만하며 그의 속에서 정직하지 못하니라 그러나 의인은 믿음으로 말미암아 살리라",
    "engVerse": "See, the enemy is puffed up; his desires are not upright — but the righteous person will live by his faithfulness.",
    "pattern": "the [의인] will live by [신실한 믿음] (의인은 믿음으로 말미암아 살리라)",
    "meaning": "교만한 세력은 무너지나 오직 의로운 사람은 그의 신실한 믿음으로 살아남는다",
    "explanation": "'puffed up(헛되이 부풀어 오른)' 교만과 'live by his faithfulness(신실한 믿음으로 살리라)'를 맞세워 불의한 시대에도 버텨 내는 믿음의 승리를 선포합니다.",
    "exampleSentence": "Noise may look puffed up for a moment, but humble hearts live steadily by faith.",
    "exampleMeaning": "요란한 소리는 잠시 부풀어 보일 뿐, 겸손한 이들은 믿음으로 흔들림 없이 산다.",
    "keyWords": [
      {
        "word": "puffed up",
        "meaning": "교만하여 부풀어 오른"
      },
      {
        "word": "upright",
        "meaning": "정직하고 곧은"
      },
      {
        "word": "faithfulness",
        "meaning": "믿음, 변함없는 신실함"
      }
    ]
  },
  {
    "id": "pat_v_180",
    "ref": "아가 2:10",
    "korVerse": "나의 사랑하는 자가 내게 말하여 이르기를 나의 사랑 나의 어여쁜 자야 일어나서 함께 가자",
    "engVerse": "My beloved spoke and said to me, \"Arise, my darling, my beautiful one, come with me.\"",
    "pattern": "Arise, [사랑하는 호칭], come with me (일어나서 함께 가자)",
    "meaning": "나의 사랑, 나의 어여쁜 자야 어둠에서 일어나 나와 함께 가자",
    "explanation": "다정한 호칭('my darling, my beautiful one')을 가운데 두고 명령 'Arise'와 초대 'come with me'가 어우러져 겨울을 깨고 부르시는 주님의 음성을 전합니다.",
    "exampleSentence": "Lift your head from old sadness, my friend, and step with grace into a new morning.",
    "exampleMeaning": "오랜 슬픔에서 고개를 들고, 은혜와 함께 새 아침으로 걸어 나오라.",
    "keyWords": [
      {
        "word": "beloved",
        "meaning": "가장 사랑하는 자"
      },
      {
        "word": "arise",
        "meaning": "자리에서 일어나다"
      },
      {
        "word": "come with me",
        "meaning": "나와 함께 가자"
      }
    ]
  },
  {
    "id": "pat_v_181",
    "ref": "유다서 1:20-21",
    "korVerse": "사랑하는 자들아 너희는 너희의 지극히 거룩한 믿음 위에 자기를 건축하며 성령으로 기도하며 하나님의 사랑 안에서 자기를 지키며 영생에 이르도록 우리 주 예수 그리스도의 긍휼을 기다리라",
    "engVerse": "But you, dear friends, by building yourselves up in your most holy faith and praying in the Holy Spirit, keep yourselves in God's love as you wait for the mercy of our Lord Jesus Christ to bring you to eternal life.",
    "pattern": "by [수단1] and [수단2], keep yourselves in [사랑] as you wait for [긍휼]",
    "meaning": "거룩한 믿음 위에 자신을 세우고 성령으로 기도함으로써 주님의 사랑 안에 지키라",
    "explanation": "수단 동명사구 'by building yourselves up / praying'과 유지 명령 'keep yourselves in God's love'이 흔들리는 시대에 신앙을 지키는 실제적 길을 안내합니다.",
    "exampleSentence": "By reading truth and praying humbly, keep your heart anchored in peace as you wait.",
    "exampleMeaning": "진리를 읽고 겸손히 기도함으로써 기다림 속에서도 마음을 평안 속에 지키라.",
    "keyWords": [
      {
        "word": "build ~ up",
        "meaning": "~을 튼튼히 세워 건축하다"
      },
      {
        "word": "keep oneself in",
        "meaning": "스스로 ~안에 굳게 지키다"
      },
      {
        "word": "wait for mercy",
        "meaning": "그리스도의 긍휼을 기다리다"
      }
    ]
  },
  {
    "id": "pat_v_182",
    "ref": "사사기 6:12",
    "korVerse": "여호와의 사자가 기드온에게 나타나 이르되 큰 용사여 여호와께서 너와 함께 계시도다",
    "engVerse": "When the angel of the Lord appeared to Gideon, he said, \"The Lord is with you, mighty warrior.\"",
    "pattern": "The Lord is with you, [존귀한 호칭] (큰 용사여, 여호와께서 너와 함께 계시도다)",
    "meaning": "겁먹어 숨은 너와 주께서 함께 계시니 너는 이미 큰 용사다",
    "explanation": "호격 호칭 'mighty warrior(큰 용사여)'를 동행 선언 'The Lord is with you' 바로 뒤에 붙여 용기의 근거가 나의 실력이 아닌 하나님의 함께하심임을 밝힙니다.",
    "exampleSentence": "Though your hands feel small today, walk forward as a quiet warrior with God beside you.",
    "exampleMeaning": "오늘 내 손이 작게 느껴져도, 하나님이 곁에 계심을 믿고 담대한 용사로 걸어가라.",
    "keyWords": [
      {
        "word": "angel of the Lord",
        "meaning": "여호와의 사자"
      },
      {
        "word": "is with you",
        "meaning": "너와 함께 계시도다"
      },
      {
        "word": "mighty warrior",
        "meaning": "큰 용사, 힘 있는 전사"
      }
    ]
  },
  {
    "id": "pat_v_183",
    "ref": "사도행전 2:38",
    "korVerse": "베드로가 가로되 너희가 회개하여 각각 예수 그리스도의 이름으로 세례를 받고 죄 사함을 얻으라 그리하면 성령을 선물로 받으리니",
    "engVerse": "Peter replied, \"Repent and be baptized, every one of you, in the name of Jesus Christ for the forgiveness of your sins. And you will receive the gift of the Holy Spirit.\"",
    "pattern": "[회개] and [세례], in the name of [예수], for [죄 사함] (~하여 죄 사함을 얻으라)",
    "meaning": "돌이켜 회개하고 예수 이름으로 세례를 받아 죄 사함과 성령의 선물을 받으라",
    "explanation": "목적 전치사 'for the forgiveness of your sins'와 이어지는 약속 'receive the gift of the Holy Spirit'이 회개가 곧 새 생명의 선물로 이어짐을 가르칩니다.",
    "exampleSentence": "Turn from old excuses in sincere humility, and receive the gift of a peaceful conscience.",
    "exampleMeaning": "진실한 겸손함으로 옛 변명에서 돌이키고, 평안한 양심의 선물을 받아 누리라.",
    "keyWords": [
      {
        "word": "repent",
        "meaning": "방향을 돌려 회개하다"
      },
      {
        "word": "forgiveness of sins",
        "meaning": "죄 사함, 용서"
      },
      {
        "word": "gift of the Holy Spirit",
        "meaning": "선물로 받는 성령"
      }
    ]
  },
  {
    "id": "pat_v_184",
    "ref": "시편 19:14",
    "korVerse": "나의 반석이시요 나의 구속자이신 여호와여 내 입의 말과 마음의 묵상이 주의 앞에 열납되기를 원하나이다",
    "engVerse": "May these words of my mouth and this meditation of my heart be pleasing in your sight, Lord, my Rock and my Redeemer.",
    "pattern": "May [내 말과 묵상] be pleasing in your sight, [주님] (주의 앞에 열납되기를)",
    "meaning": "내 입의 말과 마음속 깊은 묵상이 주님 보시기에 기쁜 제물로 열납되기를 원하나이다",
    "explanation": "기원문 'May ~ be pleasing in your sight(주님 눈에 기쁘게 받으심 되기를)'로 겉의 행동뿐 아니라 입술의 말과 속마음까지 거룩히 올려 드리는 기도입니다.",
    "exampleSentence": "May every word of our conversation today be pleasing and gentle in Christ's sight.",
    "exampleMeaning": "오늘 우리가 나누는 모든 대화의 말이 주님 보시기에 기쁘고 온유하기를 원합니다.",
    "keyWords": [
      {
        "word": "meditation of my heart",
        "meaning": "마음 깊은 곳의 묵상"
      },
      {
        "word": "pleasing in your sight",
        "meaning": "주님 앞에 기쁘게 열납되는"
      },
      {
        "word": "Rock and Redeemer",
        "meaning": "나의 반석과 구속자"
      }
    ]
  },
  {
    "id": "pat_v_185",
    "ref": "로마서 1:16",
    "korVerse": "내가 복음을 부끄러워하지 아니하노니 이 복음은 모든 믿는 자에게 구원을 주시는 하나님의 능력이 됨이라 첫째는 유대인에게요 또한 헬라인에게로다",
    "engVerse": "For I am not ashamed of the gospel, because it is the power of God that brings salvation to everyone who believes.",
    "pattern": "I am not ashamed of [복음], because it is [능력] that brings [구원]",
    "meaning": "나는 복음을 부끄러워하지 않는다, 이는 믿는 모든 자를 구원하는 하나님의 능력이기 때문이다",
    "explanation": "부정문 'not ashamed of(~을 부끄러워하지 않음)'가 오히려 최고 자부심을 드러내는 역설 수사법이며, 'power of God'이 복음의 본질을 요약합니다.",
    "exampleSentence": "We are not ashamed of gentle kindness, because it carries quiet power that heals hearts.",
    "exampleMeaning": "우리는 온유한 친절을 부끄러워하지 않으니, 거기에 마음을 치유하는 조용한 힘이 있기 때문이다.",
    "keyWords": [
      {
        "word": "be ashamed of",
        "meaning": "~을 부끄러워하다"
      },
      {
        "word": "the gospel",
        "meaning": "기쁜 소식, 복음"
      },
      {
        "word": "bring salvation to",
        "meaning": "~에게 구원을 가져다주다"
      }
    ]
  },
  {
    "id": "pat_v_186",
    "ref": "이사야 54:10",
    "korVerse": "산들은 떠나며 작은 산들은 옮길지라도 나의 인자는 네게서 떠나지 아니하며 화평케 하는 나의 언약은 옮기지 아니하리라 너를 긍휼히 여기는 여호와의 말이니라",
    "engVerse": "\"Though the mountains be shaken and the hills be removed, yet my unfailing love for you will not be shaken nor my covenant of peace be removed,\" says the Lord, who has compassion on you.",
    "pattern": "Though [산들이 옮겨져도], yet my [인자와 언약] will not be shaken (떠나지 아니하리라)",
    "meaning": "산들이 요동하고 언덕이 옮겨질지라도 나의 한결같은 사랑과 화평 언약은 흔들리지 않으리라",
    "explanation": "동일 동사 'be shaken / be removed'를 조건절('산·언덕')에 먼저 긍정하고 주절('인자·언약')에 'will not'으로 부정해 하나님의 불변성을 극적으로 대비합니다.",
    "exampleSentence": "Though outward plans shift like sand, yet God's covenant of peace will never be shaken.",
    "exampleMeaning": "세상 계획들은 모래처럼 변할지라도, 하나님의 화평 언약은 결코 흔들리지 않을 것이다.",
    "keyWords": [
      {
        "word": "be shaken / removed",
        "meaning": "요동하며 떠나가다 / 옮겨지다"
      },
      {
        "word": "unfailing love",
        "meaning": "떠나지 않는 한결같은 인자"
      },
      {
        "word": "covenant of peace",
        "meaning": "화평케 하는 언약"
      }
    ]
  },
  {
    "id": "pat_v_187",
    "ref": "잠언 31:30",
    "korVerse": "고운 것도 거짓되고 아름다운 것도 헛되나 오직 여호와를 경외하는 여자는 칭찬을 받을 것이라",
    "engVerse": "Charm is deceptive, and beauty is fleeting; but a woman who fears the Lord is to be praised.",
    "pattern": "[겉모습] is fleeting; but [내면의 경외] is to be praised (여호와를 경외하는 자는)",
    "meaning": "고운 매력은 속고 아름다움은 금세 지나가나, 여호와를 경외하는 사람은 칭찬을 받는다",
    "explanation": "순식간에 스쳐 간다는 형용사 'fleeting(일시적인)'과 마땅히 높임받는다는 'is to be praised'의 대조를 통해 영원히 빛나는 인격의 아름다움을 가르칩니다.",
    "exampleSentence": "Loud popularity is fleeting, but quiet faithfulness in family life is deeply to be honored.",
    "exampleMeaning": "요란한 인기는 잠깐 지나가지만, 가정 안의 조용한 신실함은 깊이 존중받아 마땅하다.",
    "keyWords": [
      {
        "word": "deceptive",
        "meaning": "거짓되고 속이기 쉬운"
      },
      {
        "word": "fleeting",
        "meaning": "덧없이 금방 지나가는, 헛된"
      },
      {
        "word": "to be praised",
        "meaning": "칭찬과 존경을 받아 마땅한"
      }
    ]
  },
  {
    "id": "pat_v_188",
    "ref": "요한계시록 1:3",
    "korVerse": "이 예언의 말씀을 읽는 자와 듣는 자들과 그 가운데 기록한 것을 지키는 자들이 복이 있나니 때가 가까움이라",
    "engVerse": "Blessed is the one who reads aloud the words of this prophecy, and blessed are those who hear it and take to heart what is written in it, because the time is near.",
    "pattern": "Blessed is the one who [읽고], and blessed are those who [듣고 지키는 자들]",
    "meaning": "말씀을 소리 내어 읽는 자와 듣고 마음에 새겨 지키는 자들이 복이 있다",
    "explanation": "단수 읽는 자와 복수 회중('those who hear it and take to heart') 모두를 'Blessed'로 축복하며 'because the time is near'로 깨어 있는 순종을 부릅니다.",
    "exampleSentence": "Blessed is the family that reads Scripture aloud together and takes its wisdom to heart.",
    "exampleMeaning": "함께 성경을 소리 내어 읽고 그 지혜를 마음에 새겨 지키는 가정은 복이 있도다.",
    "keyWords": [
      {
        "word": "read aloud",
        "meaning": "소리 내어 읽다"
      },
      {
        "word": "take ~ to heart",
        "meaning": "~을 마음에 깊이 새겨 지키다"
      },
      {
        "word": "the time is near",
        "meaning": "때가 가까움이라"
      }
    ]
  },
  {
    "id": "pat_v_189",
    "ref": "사무엘상 2:2",
    "korVerse": "여호와와 같이 거룩하신 이가 없으시니 이는 주 밖에 다른 이가 없고 우리 하나님 같은 반석도 없으심이니이다",
    "engVerse": "There is no one holy like the Lord; there is no one besides you; there is no Rock like our God.",
    "pattern": "There is no one [형용사] like [주님]; there is no [반석] like our God",
    "meaning": "여호와처럼 거룩한 분이 아무도 없으며 우리 하나님 같은 반석도 둘도 없다",
    "explanation": "절대 비교 부정문 'There is no ~ like ~'을 세 겹으로 쌓아 올려, 세상의 어떤 힘이나 우상도 하나님과 나란히 세울 수 없는 유일성을 찬송합니다.",
    "exampleSentence": "There is no shelter quite like prayer; there is no friend so constant as Jesus.",
    "exampleMeaning": "기도만큼 안전한 피난처는 없으며, 예수님만큼 한결같은 벗도 세상에 없다.",
    "keyWords": [
      {
        "word": "holy like ~",
        "meaning": "~처럼 거룩하신"
      },
      {
        "word": "besides you",
        "meaning": "주 외에 다른 이가 없는"
      },
      {
        "word": "Rock like our God",
        "meaning": "우리 하나님 같은 반석"
      }
    ]
  },
  {
    "id": "pat_v_190",
    "ref": "요한복음 15:7",
    "korVerse": "너희가 내 안에 거하고 내 말이 너희 안에 거하면 무엇이든지 원하는 대로 구하라 그리하면 이루리라",
    "engVerse": "If you remain in me and my words remain in you, ask whatever you wish, and it will be done for you.",
    "pattern": "If you remain in [주님] and [말씀] remain in you, ask whatever you wish",
    "meaning": "너희가 내 안에 머물고 내 말이 너희 안에 거하면 무엇이든 구하는 대로 이루어지리라",
    "explanation": "'you in me'와 'my words in you'라는 상호 거함이 조건으로 먼저 서서, 말씀에 빚어진 마음으로 구하는 기도의 확실한 응답을 약속합니다.",
    "exampleSentence": "If calm gratitude remains in your heart, ask for peace and it will be given to you.",
    "exampleMeaning": "네 마음에 고요한 감사가 머문다면 평강을 구하라, 그리하면 너에게 이루어질 것이다.",
    "keyWords": [
      {
        "word": "remain in",
        "meaning": "~안에 깊이 거하다"
      },
      {
        "word": "whatever you wish",
        "meaning": "원하는 것은 무엇이든지"
      },
      {
        "word": "be done for you",
        "meaning": "너희를 위해 이루어지다"
      }
    ]
  },
  {
    "id": "pat_v_191",
    "ref": "시편 34:8",
    "korVerse": "너희는 여호와의 선하심을 맛보아 알지어다 그에게 피하는 자는 복이 있도다",
    "engVerse": "Taste and see that the Lord is good; blessed is the one who takes refuge in him.",
    "pattern": "Taste and see that [진리]; blessed is [피하는 자] (선하심을 맛보아 알지어다)",
    "meaning": "이론이 아니라 직접 경험하여 여호와의 선하심을 맛보아 알라; 피하는 자는 복되다",
    "explanation": "오감 동사 'Taste and see(직접 혀로 맛보고 눈으로 확인하라)'를 써서 신앙이 막연한 교리가 아니라 삶으로 겪어 아는 살아있는 은혜임을 초대합니다.",
    "exampleSentence": "Taste and see in daily prayer that God's mercy never arrives too late.",
    "exampleMeaning": "매일의 기도를 통해 하나님의 자비가 결코 늦게 오지 않음을 직접 맛보아 알라.",
    "keyWords": [
      {
        "word": "taste and see",
        "meaning": "직접 맛보아 경험해 알다"
      },
      {
        "word": "the Lord is good",
        "meaning": "여호와는 선하시다"
      },
      {
        "word": "takes refuge in",
        "meaning": "~에게 몸을 숨겨 피하다"
      }
    ]
  },
  {
    "id": "pat_v_192",
    "ref": "에베소서 4:32",
    "korVerse": "서로 인자하게 하며 불쌍히 여기며 서로 용서하기를 하나님이 그리스도 안에서 너희를 용서하심과 같이 하라",
    "engVerse": "Be kind and compassionate to one another, forgiving each other, just as in Christ God forgave you.",
    "pattern": "forgiving each other, just as in Christ [하나님] forgave you (용서하신 것 같이)",
    "meaning": "서로 인자히 대하고 불쌍히 여기며 용서하되 그리스도 안에서 너희가 용서받은 대로 하라",
    "explanation": "수평 용서('each other')의 근거를 'just as in Christ God forgave you'라는 수직 용서에 연결해, 먼저 받은 용서의 크기를 기억하게 합니다.",
    "exampleSentence": "Speak tenderly to one another, encouraging each other, just as Jesus patiently lifts you up.",
    "exampleMeaning": "예수님께서 오래 참으며 너를 일으켜 세우시듯, 서로 부드럽게 말하며 격려하라.",
    "keyWords": [
      {
        "word": "kind and compassionate",
        "meaning": "인자하고 불쌍히 여기는"
      },
      {
        "word": "forgiving each other",
        "meaning": "서로 용서하며"
      },
      {
        "word": "just as",
        "meaning": "바로 ~하신 것과 똑같이"
      }
    ]
  },
  {
    "id": "pat_v_193",
    "ref": "말라기 4:2",
    "korVerse": "내 이름을 경외하는 너희에게는 의로운 해가 떠올라서 치료하는 광선을 발하리니 너희가 나가서 외양간에서 나온 송아지 같이 뛰리라",
    "engVerse": "But for you who revere my name, the sun of righteousness will rise with healing in its rays. And you will go out and frolic like well-fed calves.",
    "pattern": "for [경외하는 자] [의로운 해] will rise with [치료의 광선] (치료하는 광선을 발하리니)",
    "meaning": "주의 이름을 경외하는 너희에게는 의의 태양이 치유의 빛을 띠고 떠올라 뛰놀게 하리라",
    "explanation": "태양 빛 날개를 뜻하는 'with healing in its rays'와 해방된 기쁨의 직유 'frolic like well-fed calves'가 메시아의 날에 임할 온전한 회복을 노래합니다.",
    "exampleSentence": "For those who trust in dawn, healing light rises gently over every wounded memory.",
    "exampleMeaning": "새벽을 기다리는 이들을 위해 치유의 빛이 상처 난 기억들 위로 부드럽게 떠오른다.",
    "keyWords": [
      {
        "word": "revere",
        "meaning": "깊이 경외하다"
      },
      {
        "word": "sun of righteousness",
        "meaning": "의로운 해 (그리스도)"
      },
      {
        "word": "healing in its rays",
        "meaning": "날개 광선 속의 치유"
      }
    ]
  },
  {
    "id": "pat_v_194",
    "ref": "잠언 15:13",
    "korVerse": "마음의 즐거움은 얼굴을 빛나게 하여도 마음의 근심은 심령을 상하게 하느니라",
    "engVerse": "A happy heart makes the face cheerful, but heartache crushes the spirit.",
    "pattern": "[기쁜 마음] makes [얼굴] cheerful, but [근심] crushes [심령]",
    "meaning": "마음의 기쁨은 얼굴을 환하게 빛내지만, 마음의 근심은 영혼을 꺾어 상하게 한다",
    "explanation": "사역 'makes the face cheerful'과 무겁게 짓눌러 부순다는 'crushes the spirit'이 내면 감정이 외모와 영성 전체를 어떻게 바꾸는지 선명히 대조합니다.",
    "exampleSentence": "Deep gratitude makes tired eyes bright again, while bitter worry weighs down our steps.",
    "exampleMeaning": "깊은 감사는 지친 눈빛을 다시 밝게 하지만, 쓰디쓴 걱정은 발걸음을 무겁게 누른다.",
    "keyWords": [
      {
        "word": "happy heart",
        "meaning": "즐거운 마음"
      },
      {
        "word": "cheerful",
        "meaning": "환히 빛나고 밝은"
      },
      {
        "word": "heartache crushes",
        "meaning": "마음의 근심이 상하게 짓누르다"
      }
    ]
  },
  {
    "id": "pat_v_195",
    "ref": "야고보서 1:12",
    "korVerse": "시험을 참는 자는 복이 있도다 이것이 옳다 인정하심을 받은 후에 주께서 자기를 사랑하는 자들에게 약속하신 생명의 면류관을 얻을 것임이니라",
    "engVerse": "Blessed is the one who perseveres under trial because, having stood the test, that person will receive the crown of life that the Lord has promised to those who love him.",
    "pattern": "having stood the test, [주어] will receive [생명의 면류관] (옳다 인정함을 받은 후)",
    "meaning": "시련을 끝까지 견디어 옳다 인정을 받은 뒤에 약속된 생명의 면류관을 받게 될 것이다",
    "explanation": "완료 분사구문 'having stood the test(시험을 무사히 통과해 버텨 낸 뒤에)'가 인내 끝에 기다리는 영원한 영광의 관('crown of life')을 가리킵니다.",
    "exampleSentence": "Having endured a difficult winter patiently, quiet roots receive spring's bright crown.",
    "exampleMeaning": "험난한 겨울을 인내로 견뎌 낸 뒤에, 고요한 뿌리들은 봄의 찬란한 면류관을 얻는다.",
    "keyWords": [
      {
        "word": "persevere under trial",
        "meaning": "시험 아래에서 끝까지 참다"
      },
      {
        "word": "stand the test",
        "meaning": "시험을 견디어 옳다 인정받다"
      },
      {
        "word": "crown of life",
        "meaning": "생명의 면류관"
      }
    ]
  },
  {
    "id": "pat_v_196",
    "ref": "열왕기하 6:16",
    "korVerse": "대답하되 두려워하지 말라 우리와 함께한 자가 저와 함께한 자보다 많으니라 하고",
    "engVerse": "\"Don't be afraid,\" the prophet answered. \"Those who are with us are more than those who are with them.\"",
    "pattern": "Those who are with [우리] are more than those who are with [저들]",
    "meaning": "우리 편에서 함께하는 이들이 저 적들과 함께하는 자들보다 훨씬 더 많다",
    "explanation": "관계대명사 주어 'Those who are with us'와 비교급 'more than'의 대비가 육안의 공포를 넘어 보이지 않는 하나님의 군대를 바라보게 합니다.",
    "exampleSentence": "The grace supporting your weakness is far greater than the fears shouting against you.",
    "exampleMeaning": "네 연약함을 떠받치는 은혜가 너를 향해 소리치는 두려움보다 훨씬 더 크고 많다.",
    "keyWords": [
      {
        "word": "Don't be afraid",
        "meaning": "두려워하지 말라"
      },
      {
        "word": "those who are with us",
        "meaning": "우리와 함께한 자(천군)"
      },
      {
        "word": "more than",
        "meaning": "~보다 더 많은"
      }
    ]
  },
  {
    "id": "pat_v_197",
    "ref": "마태복음 22:37-39",
    "korVerse": "예수께서 가라사대 네 마음을 다하고 목숨을 다하고 뜻을 다하여 주 너의 하나님을 사랑하라 하셨으니 이것이 크고 첫째 되는 계명이요 둘째는 그와 같으니 네 이웃을 네 몸과 같이 사랑하라 하셨으니",
    "engVerse": "Jesus replied: \"'Love the Lord your God with all your heart and with all your soul and with all your mind.' This is the first and greatest commandment. And the second is like it: 'Love your neighbor as yourself.'\"",
    "pattern": "This is the first and greatest [계명]. And the second is like it: [이웃 사랑]",
    "meaning": "이것이 가장 크고 첫째 되는 계명이요, 둘째도 그와 같으니 네 이웃을 네 몸같이 사랑하라",
    "explanation": "최상급 'first and greatest'로 하나님 사랑을 으뜸에 둔 뒤 'the second is like it(성격이 같음)'으로 이웃 사랑을 불가분의 한 쌍으로 묶어 주십니다.",
    "exampleSentence": "Honoring God comes first, and caring warmly for your neighbor is woven right beside it.",
    "exampleMeaning": "하나님을 공경함이 첫째요, 이웃을 따뜻이 돌봄은 바로 그 곁에 나란히 엮여 있다.",
    "keyWords": [
      {
        "word": "greatest commandment",
        "meaning": "크고 첫째 되는 계명"
      },
      {
        "word": "is like it",
        "meaning": "그와 본질이 같다"
      },
      {
        "word": "neighbor as yourself",
        "meaning": "네 이웃을 네 몸같이"
      }
    ]
  },
  {
    "id": "pat_v_198",
    "ref": "시편 51:10",
    "korVerse": "하나님이여 내 속에 정한 마음을 창조하시고 내 안에 정직한 영을 새롭게 하소서",
    "engVerse": "Create in me a pure heart, O God, and renew a steadfast spirit within me.",
    "pattern": "Create in me [새 마음], O God, and renew [정직한 영] within me",
    "meaning": "하나님이여 내 속에 정결한 마음을 창조하시고 내 안에 흔들림 없는 영을 새롭게 하소서",
    "explanation": "창조주께만 쓰는 동사 'Create'와 회복 동사 'renew'가 짝지어, 내 결심으로 못 고치는 죄의 뿌리를 하나님 손길로 완전히 새로 빚어 달라는 참회 기도입니다.",
    "exampleSentence": "Create in us gentle patience, Lord, and renew a steady love within our home.",
    "exampleMeaning": "주여 우리 안에 온유한 인내를 창조하시고, 가정 속에 흔들림 없는 사랑을 새롭게 하소서.",
    "keyWords": [
      {
        "word": "create in me",
        "meaning": "내 속에 새롭게 창조하소서"
      },
      {
        "word": "pure heart",
        "meaning": "정한 마음, 정결한 중심"
      },
      {
        "word": "steadfast spirit",
        "meaning": "요동치 않는 정직한 영"
      }
    ]
  },
  {
    "id": "pat_v_199",
    "ref": "빌립보서 1:6",
    "korVerse": "너희 속에 착한 일을 시작하신 이가 그리스도 예수의 날까지 이루실 줄을 우리가 확신하노라",
    "engVerse": "Being confident of this, that he who began a good work in you will carry it on to completion until the day of Christ Jesus.",
    "pattern": "he who began [선한 일] in you will carry it on to completion until [그날]",
    "meaning": "너희 안에 착한 일을 시작하신 분이 그리스도 예수의 날까지 끝내 완성하실 것이다",
    "explanation": "구동사 'carry ~ on to completion(중단 없이 끝까지 끌고 가 완성하다)'이 미완성으로 보여 불안한 우리의 성화를 주님이 직접 완주시키심을 확신시켜 줍니다.",
    "exampleSentence": "The Artist who began painting grace in your soul will carry it on to completion.",
    "exampleMeaning": "네 영혼에 은혜의 그림을 그리기 시작하신 분께서 마침내 온전히 완성하실 것이다.",
    "keyWords": [
      {
        "word": "confident of this",
        "meaning": "이 사실을 굳게 확신하며"
      },
      {
        "word": "good work",
        "meaning": "주님이 시작하신 착한 일"
      },
      {
        "word": "carry ~ on to completion",
        "meaning": "끝까지 이루어 완성하다"
      }
    ]
  },
  {
    "id": "pat_v_200",
    "ref": "이사야 30:15",
    "korVerse": "주 여호와 이스라엘의 거룩하신 자가 말씀하시되 너희가 돌이켜 안연히 처하여야 구원을 얻을 것이요 잠잠하고 신뢰하여야 힘을 얻을 것이어늘 너희가 원치 아니하고",
    "engVerse": "In repentance and rest is your salvation, in quietness and trust is your strength.",
    "pattern": "In [돌이킴과 쉼] is your [구원], in [잠잠함과 신뢰] is your [힘]",
    "meaning": "돌이켜 평안히 거함에 구원이 있고, 잠잠히 신뢰하는 데에 너희 힘이 있느니라",
    "explanation": "장소·상태 전치사구 'In ~' 두 개를 문두로 도치시켜, 조급히 뛰어다니는 인본주의 대책을 멈추고 하나님 앞에 고요히 서는 자리에 구원과 힘이 있음을 강조합니다.",
    "exampleSentence": "In quiet prayer lies clear direction; in patient trust rests enduring courage.",
    "exampleMeaning": "고요한 기도 안에 분명한 방향이 있고, 잠잠히 신뢰하는 데 흔들리지 않는 용기가 있다.",
    "keyWords": [
      {
        "word": "repentance and rest",
        "meaning": "돌이킴과 안연히 쉬는 평안"
      },
      {
        "word": "quietness and trust",
        "meaning": "잠잠함과 신뢰함"
      },
      {
        "word": "strength / salvation",
        "meaning": "힘 / 구원"
      }
    ]
  },
  {
    "id": "pat_v_201",
    "ref": "욥기 19:25",
    "korVerse": "내가 알기에는 나의 구속자가 살아 계시니 후일에 그가 땅 위에 서실 것이라",
    "engVerse": "I know that my redeemer lives, and that in the end he will stand on the earth.",
    "pattern": "I know that [나의 구속자] lives, and that in the end [반전] (살아 계시니)",
    "meaning": "나는 나의 구속자가 살아 계심을 알며, 마지막 날에 그가 땅 위에 서실 것을 안다",
    "explanation": "확신 동사 'I know that ~ and that ~' 두 절을 나란히 연결하여, 모든 사람이 등을 돌린 재더미 위에서도 구속자('redeemer')의 살아 계심을 선포합니다.",
    "exampleSentence": "I know that my Helper watches today, and that in the end His truth will shine clear.",
    "exampleMeaning": "오늘도 나의 돕는 자가 지켜보시며 마침내 그 진리가 밝히 드러날 줄 내가 안다.",
    "keyWords": [
      {
        "word": "redeemer",
        "meaning": "값을 치러 건져 주는 구속자(고엘)"
      },
      {
        "word": "lives",
        "meaning": "살아 계시다"
      },
      {
        "word": "in the end",
        "meaning": "후일에, 마침내 끝 날에"
      }
    ]
  },
  {
    "id": "pat_v_202",
    "ref": "베드로전서 5:10",
    "korVerse": "모든 은혜의 하나님 곧 그리스도 안에서 너희를 부르사 자기의 영원한 영광에 들어가게 하신 이가 잠간 고난을 받은 너희를 친히 온전케 하시며 굳게 하시며 강하게 하시며 터를 견고케 하시리라",
    "engVerse": "And the God of all grace, who called you to his eternal glory in Christ, after you have suffered a little while, will himself restore you and make you strong, firm and steadfast.",
    "pattern": "after you have suffered [잠깐], will himself [회복 4동사] (친히 온전케 하시며)",
    "meaning": "잠깐 고난을 받은 뒤에 하나님이 친히 너희를 온전하고 굳고 강하게 세워 주시리라",
    "explanation": "재귀 강조 'himself(다른 이 시키지 않고 하나님 친히)' 뒤에 네 개의 회복 동사 'restore / make strong / firm / steadfast'가 쏟아지며 완전한 치유를 약속합니다.",
    "exampleSentence": "After seasons of rain have passed a little while, sunlight itself strengthens growing trees.",
    "exampleMeaning": "잠시 비 내리는 계절이 지난 뒤에, 따스한 햇살이 친히 자라는 나무들을 단단히 세운다.",
    "keyWords": [
      {
        "word": "suffer a little while",
        "meaning": "잠깐 고난을 받다"
      },
      {
        "word": "himself restore",
        "meaning": "친히 온전케 회복하시다"
      },
      {
        "word": "firm and steadfast",
        "meaning": "굳고 터가 견고한"
      }
    ]
  },
  {
    "id": "pat_v_203",
    "ref": "에스라 7:10",
    "korVerse": "에스라가 여호와의 율법을 연구하여 준행하며 율례와 규례를 이스라엘에게 가르치기로 결심하였었더라",
    "engVerse": "For Ezra had devoted himself to the study and observance of the Law of the Lord, and to teaching its decrees and laws in Israel.",
    "pattern": "devoted himself to [1. 연구], [2. 준행], and [3. 가르침] (연구·준행·가르침 결심)",
    "meaning": "주의 율법을 깊이 연구하고 먼저 삶으로 준행하며 가르치기로 마음을 굳혔다",
    "explanation": "'devote oneself to + 명사(전념하여 헌신하다)' 구문 속에 'study → observance → teaching' 세 단계가 순서대로 놓여 사역자의 바른 모범을 보여줍니다.",
    "exampleSentence": "She devoted herself to learning with humility, practicing quietly, and encouraging others.",
    "exampleMeaning": "그녀는 겸손히 배우고, 조용히 실천하며, 다른 이들을 격려하는 데 마음을 쏟았다.",
    "keyWords": [
      {
        "word": "devote oneself to",
        "meaning": "~에 온 마음을 정해 전념하다"
      },
      {
        "word": "study and observance",
        "meaning": "연구함과 삶으로 준행함"
      },
      {
        "word": "decrees and laws",
        "meaning": "율례와 규례"
      }
    ]
  },
  {
    "id": "pat_v_204",
    "ref": "누가복음 18:27",
    "korVerse": "가라사대 무릇 사람의 할 수 없는 것을 하나님은 하실 수 있느니라",
    "engVerse": "Jesus replied, \"What is impossible with man is possible with God.\"",
    "pattern": "What is [불가능] with [사람] is [가능] with [하나님] (사람이 못할 것을 주님은)",
    "meaning": "인간에게는 불가능한 일도 하나님께서는 능히 이루실 수 있는 일이다",
    "explanation": "명사절 주어 'What is impossible with man'이 곧바로 보어 'possible with God'과 연결되며 인간 능력의 한계 너머에서 일하시는 전능하심을 강조합니다.",
    "exampleSentence": "What feels overwhelming to tired hands is gentle and reachable with God's help.",
    "exampleMeaning": "지친 손에는 버겁게만 느껴지는 일도, 하나님의 도우심과 함께라면 능히 닿을 수 있다.",
    "keyWords": [
      {
        "word": "what is impossible",
        "meaning": "도저히 할 수 없는 것"
      },
      {
        "word": "with man",
        "meaning": "사람의 힘으로는"
      },
      {
        "word": "possible with God",
        "meaning": "하나님께서는 가능한"
      }
    ]
  },
  {
    "id": "pat_v_205",
    "ref": "시편 62:1",
    "korVerse": "나의 영혼이 잠잠히 하나님만 바람이여 나의 구원이 그에게서 나는도다",
    "engVerse": "Truly my soul finds rest in God; my salvation comes from him.",
    "pattern": "Truly my soul finds rest in [하나님]; my [구원] comes from him",
    "meaning": "참으로 내 영혼이 하나님 안에서만 쉼을 얻으며 나의 구원이 그에게서 나온다",
    "explanation": "부사 'Truly(실로, 오직)'로 시작해 흔들림 없는 내면의 고요('finds rest')를 고백하고, 'comes from him'으로 구원의 유일한 출처를 못 박습니다.",
    "exampleSentence": "Truly my restless mind finds deep quiet in evening prayer; peace comes from above.",
    "exampleMeaning": "참으로 분주하던 내 마음이 저녁 기도에서 깊은 고요를 얻으니, 평안은 위로부터 온다.",
    "keyWords": [
      {
        "word": "truly",
        "meaning": "참으로, 오직(잠잠히)"
      },
      {
        "word": "find rest in",
        "meaning": "~안에서 안식과 쉼을 얻다"
      },
      {
        "word": "comes from him",
        "meaning": "그분에게서 나다"
      }
    ]
  },
  {
    "id": "pat_v_206",
    "ref": "고린도전서 15:58",
    "korVerse": "그러므로 내 사랑하는 형제들아 견고하며 흔들리지 말며 항상 주의 일에 더욱 힘쓰는 자들이 되라 이는 너희 수고가 주 안에서 헛되지 않은 줄을 앎이니라",
    "engVerse": "Therefore, my dear brothers and sisters, stand firm. Let nothing move you. Always give yourselves fully to the work of the Lord, because you know that your labor in the Lord is not in vain.",
    "pattern": "Always give yourselves fully to [주의 일], because [수고] is not in vain",
    "meaning": "주 안에서 한 수고는 헛되지 않음을 알기에 항상 주의 일에 온전히 힘쓰라",
    "explanation": "재귀 표현 'give yourselves fully to(~에 온 몸과 마음을 아낌없이 쏟다)'와 'is not in vain(부활 소망 속에서 결코 헛되지 않음)'이 일상의 충성을 격려합니다.",
    "exampleSentence": "Give yourself faithfully to quiet kindness at home, knowing your care is never wasted.",
    "exampleMeaning": "돌봄이 결코 헛되지 않음을 알기에 가정에서의 조용한 친절에 신실히 마음을 쏟으라.",
    "keyWords": [
      {
        "word": "stand firm",
        "meaning": "견고히 서서 흔들리지 않다"
      },
      {
        "word": "give oneself fully to",
        "meaning": "~에 온전히 힘쓰다"
      },
      {
        "word": "labor in the Lord",
        "meaning": "주 안에서의 수고"
      }
    ]
  },
  {
    "id": "pat_v_207",
    "ref": "요나 2:9",
    "korVerse": "나는 감사하는 목소리로 주께 제사를 드리며 나의 서원을 주께 갚겠나이다 구원은 여호와께로서 말미암나이다 하니라",
    "engVerse": "Salvation comes from the Lord.",
    "pattern": "Salvation comes from the Lord (구원은 여호와께로서 말미암나이다)",
    "meaning": "구원의 주권과 시작과 완성은 오직 여호와 하나님께로부터 온다",
    "explanation": "단 5단어에 요나서 전체의 신학을 응축한 문장으로, 인간의 도망과 불순종이 닿지 못한 곳에서 건지시는 유일한 출처('comes from')를 고백합니다.",
    "exampleSentence": "Healing for a broken spirit comes from the grace of Christ alone.",
    "exampleMeaning": "상한 영혼의 회복과 치유는 오직 그리스도의 은혜로부터 말미암는다.",
    "keyWords": [
      {
        "word": "salvation",
        "meaning": "구원, 건져내심"
      },
      {
        "word": "comes from",
        "meaning": "~께로부터 말미암다"
      },
      {
        "word": "the Lord",
        "meaning": "주 여호와"
      }
    ]
  },
  {
    "id": "pat_v_208",
    "ref": "잠언 20:24",
    "korVerse": "사람의 걸음은 여호와께로서 말미암나니 사람이 어찌 자기의 길을 알 수 있으랴",
    "engVerse": "A person's steps are directed by the Lord. How then can anyone understand their own way?",
    "pattern": "How then can anyone [이해하다] their own way? (사람이 어찌 자기 길을 알 수 있으랴)",
    "meaning": "사람의 발걸음조차 여호와께 달렸으니, 인간이 어찌 자기 앞길을 다 헤아릴 수 있겠는가?",
    "explanation": "앞 문장 수동태 'are directed by the Lord'를 이어받아 반어 의문문 'How then can anyone ~?'을 던짐으로써 내일의 통제권을 주님께 맡기게 합니다.",
    "exampleSentence": "Our strength comes from God; how then can anyone boast as if tomorrow belonged to them?",
    "exampleMeaning": "우리 힘은 하나님께로부터 오는데, 어찌 내일이 자기 것인 양 교만할 수 있겠는가?",
    "keyWords": [
      {
        "word": "person's steps",
        "meaning": "사람의 걸음걸이"
      },
      {
        "word": "be directed by",
        "meaning": "~에 의해 방향이 인도되다"
      },
      {
        "word": "how then can ~",
        "meaning": "그렇다면 어찌 ~할 수 있으랴"
      }
    ]
  },
  {
    "id": "pat_v_209",
    "ref": "요한삼서 1:2",
    "korVerse": "사랑하는 자여 네 영혼이 잘됨 같이 네가 범사에 잘되고 강건하기를 내가 간구하노라",
    "engVerse": "Dear friend, I pray that you may enjoy good health and that all may go well with you, even as your soul is getting along well.",
    "pattern": "may go well with [대상], even as [영혼] is getting along well (영혼이 잘됨 같이)",
    "meaning": "네 영혼이 평안하고 건강한 것처럼 네 모든 일상(범사)도 평안하고 강건하길 기도한다",
    "explanation": "접속사 'even as(~와 마찬가지로, 그것처럼)'로 육신·일상의 형통과 영혼의 건강('getting along well')을 비례로 연결한 아름다운 축복 서신입니다.",
    "exampleSentence": "I pray that daily peace may surround your work, even as grace grows steady in your soul.",
    "exampleMeaning": "네 영혼에 은혜가 굳게 자라듯, 네 일터에도 매일의 평안이 함께하기를 기도한다.",
    "keyWords": [
      {
        "word": "enjoy good health",
        "meaning": "육신이 강건함을 누리다"
      },
      {
        "word": "go well with you",
        "meaning": "범사가 잘 풀리고 복되다"
      },
      {
        "word": "even as",
        "meaning": "~하는 것과 꼭 같이"
      }
    ]
  },
  {
    "id": "pat_v_210",
    "ref": "느헤미야 1:11",
    "korVerse": "주여 구하오니 귀를 기울이사 종의 기도와 주의 이름을 경외하기를 기뻐하는 종들의 기도를 들으시고 오늘날 종으로 형통하여 이 사람 앞에서 은혜를 입게 하옵소서 하였나니 그 때에 내가 왕의 술관원이 되었었느니라",
    "engVerse": "Lord, let your ear be attentive to the prayer of this your servant and to the prayer of your servants who delight in revering your name. Give your servant success today by granting him favor in the presence of this man.",
    "pattern": "let your ear be attentive to [기도] and grant [은혜] in the presence of [대상]",
    "meaning": "종의 기도에 귀를 기울여 주시고 오늘 이 사람 앞에서 은혜를 입게 하옵소서",
    "explanation": "'be attentive to(세심히 귀 기울임)'와 'grant favor in the presence of(누군가 앞에서 은총을 베푸심)'를 통해 왕 앞에서도 하나님을 먼저 의지한 기도를 보여줍니다.",
    "exampleSentence": "Lord, let Your ear be attentive to our whispered care, and grant favor in difficult meetings.",
    "exampleMeaning": "주여, 우리의 작은 기도에 귀 기울여 주시고 어려운 만남 앞에서도 은혜를 베푸소서.",
    "keyWords": [
      {
        "word": "be attentive to",
        "meaning": "~에 귀를 기울여 들으시다"
      },
      {
        "word": "delight in revering",
        "meaning": "경외하기를 기뻐하다"
      },
      {
        "word": "grant favor",
        "meaning": "은혜를 입게 하시다"
      }
    ]
  },
  {
    "id": "pat_v_211",
    "ref": "마가복음 1:15",
    "korVerse": "가라사대 때가 찼고 하나님 나라가 가까웠으니 회개하고 복음을 믿으라 하시더라",
    "engVerse": "\"The time has come,\" he said. \"The kingdom of God has come near. Repent and believe the good news!\"",
    "pattern": "The time has come... [목표] has come near. [결단1] and [결단2]",
    "meaning": "때가 찼고 하나님 나라가 가까이 다가왔으니 회개하고 기쁜 소식을 믿으라",
    "explanation": "두 개의 현재완료('has come / has come near')로 새 시대의 도래를 선포한 직후, 두 명령 'Repent and believe'로 즉각적인 삶의 전환을 부릅니다.",
    "exampleSentence": "A fresh morning has arrived; let go of past regret and trust the good news of grace.",
    "exampleMeaning": "새로운 아침이 왔다; 지난 후회를 내려놓고 은혜의 복음을 신뢰하라.",
    "keyWords": [
      {
        "word": "time has come",
        "meaning": "정하신 때가 이미 찼다"
      },
      {
        "word": "come near",
        "meaning": "바짝 가까이 오다"
      },
      {
        "word": "good news",
        "meaning": "기쁜 소식 (복음)"
      }
    ]
  },
  {
    "id": "pat_v_212",
    "ref": "시편 84:10",
    "korVerse": "주의 궁정에서 한 날이 다른 곳에서 천 날보다 나은즉 악인의 장막에 거함보다 내 하나님 문지기로 있는 것이 좋사오니",
    "engVerse": "Better is one day in your courts than a thousand elsewhere.",
    "pattern": "Better is one day in [거룩한 곳] than [다른 곳 천 날] (한 날이 천 날보다 나은즉)",
    "meaning": "주님의 궁정에서 보내는 단 하루가 다른 어느 곳의 천 날보다도 훨씬 낫다",
    "explanation": "보어 'Better'를 문두로 끌어올린 강조 도치 구문과 'one day vs a thousand' 극적 숫자 대비로 하나님 임재의 비교 불가한 가치를 노래합니다.",
    "exampleSentence": "Better is one honest hour in quiet worship than a week spent chasing empty noise.",
    "exampleMeaning": "공허한 소음을 쫓는 한 주간보다 고요히 예배하는 정직한 한 시간이 훨씬 더 낫다.",
    "keyWords": [
      {
        "word": "Better is ~ than",
        "meaning": "~보다 …이 훨씬 더 낫다 (도치)"
      },
      {
        "word": "courts",
        "meaning": "주의 궁정, 성전 뜰"
      },
      {
        "word": "elsewhere",
        "meaning": "다른 어떤 곳에서"
      }
    ]
  },
  {
    "id": "pat_v_213",
    "ref": "로마서 14:8",
    "korVerse": "우리가 살아도 주를 위하여 살고 죽어도 주를 위하여 죽나니 그러므로 사나 죽으나 우리가 주의 것이로라",
    "engVerse": "If we live, we live for the Lord; and if we die, we die for the Lord. So, whether we live or die, we belong to the Lord.",
    "pattern": "whether we [상황A] or [상황B], we belong to [주님] (사나 죽으나 주의 것이로라)",
    "meaning": "살든지 죽든지 우리는 모두 주님께 속한 주의 소유다",
    "explanation": "상관접속사 'whether ~ or ~(이든 저든 상관없이)'와 소속 동사 'belong to'가 삶의 모든 양 극단을 아우르며 주권자 예수 그리스도께 속한 안도감을 줍니다.",
    "exampleSentence": "Whether we celebrate plenty or walk through quiet valleys, we belong to a faithful Savior.",
    "exampleMeaning": "풍성함을 누리든 조용한 골짜기를 걷든, 우리는 신실하신 구주께 속한 존재다.",
    "keyWords": [
      {
        "word": "whether ~ or ...",
        "meaning": "~하든지 혹은 …하든지"
      },
      {
        "word": "belong to",
        "meaning": "~의 소유이다, ~에게 속하다"
      },
      {
        "word": "live for",
        "meaning": "~을 위하여 살다"
      }
    ]
  },
  {
    "id": "pat_v_214",
    "ref": "이사야 40:8",
    "korVerse": "풀은 마르고 꽃은 시드나 우리 하나님의 말씀은 영영히 서리라 하라",
    "engVerse": "The grass withers and the flowers fall, but the word of our God endures forever.",
    "pattern": "The [유한함] withers and falls, but the [말씀] of our God endures forever",
    "meaning": "풀은 마르고 꽃은 시들어 떨어지나 우리 하나님의 말씀은 영원히 서 있다",
    "explanation": "유한한 자연의 법칙('wither / fall')과 변치 않는 하나님의 말씀('endures forever')을 짧게 맞세워 흔들리지 않는 신뢰의 기초를 제시합니다.",
    "exampleSentence": "Trends bloom and fade quickly, yet the faithful promise of Scripture endures forever.",
    "exampleMeaning": "유행은 금방 피었다 시들지만, 성경의 신실한 약속은 영원히 서 있다.",
    "keyWords": [
      {
        "word": "withers",
        "meaning": "마르고 시들다"
      },
      {
        "word": "flowers fall",
        "meaning": "꽃이 시들어 떨어지다"
      },
      {
        "word": "endures forever",
        "meaning": "영영히 서 있다"
      }
    ]
  },
  {
    "id": "pat_v_215",
    "ref": "전도서 11:1",
    "korVerse": "너는 네 식물을 물 위에 던지라 여러 날 후에 도로 찾으리라",
    "engVerse": "Ship your grain across the sea; after many days you may receive a return.",
    "pattern": "[나눔 명령] across [미지]; after many days you may [되돌려받음] (물 위에 던지라)",
    "meaning": "네 양식을 넓은 바다 너머로 아낌없이 띄워 보내라, 여러 날 후 되돌려받으리라",
    "explanation": "당장 결과 알 수 없는 해상 무역 은유 'Ship ~ across the sea'와 시간 부사 'after many days'가 계산 없는 베풂 뒤에 오는 하나님의 은혜를 가르칩니다.",
    "exampleSentence": "Share your warmth across unfamiliar paths; after many days kindness returns with unexpected joy.",
    "exampleMeaning": "낯선 길 너머로도 따뜻함을 흘려보내라, 여러 날 후 친절은 뜻밖의 기쁨으로 돌아온다.",
    "keyWords": [
      {
        "word": "ship across the sea",
        "meaning": "바다(물) 위로 띄워 보내다"
      },
      {
        "word": "after many days",
        "meaning": "여러 날이 지난 뒤에"
      },
      {
        "word": "receive a return",
        "meaning": "열매로 도로 되찾다"
      }
    ]
  },
  {
    "id": "pat_v_216",
    "ref": "히브리서 4:16",
    "korVerse": "그러므로 우리가 긍휼하심을 받고 때를 따라 돕는 은혜를 얻기 위하여 은혜의 보좌 앞에 담대히 나아갈 것이니라",
    "engVerse": "Let us then approach God's throne of grace with confidence, so that we may receive mercy and find grace to help us in our time of need.",
    "pattern": "approach [보좌] with confidence, so that we may receive [긍휼과 은혜]",
    "meaning": "때를 따라 돕는 은혜를 얻기 위해 담대히 은혜의 보좌 앞으로 나아가자",
    "explanation": "동사 'approach ~ with confidence(주저 없이 담대히 다가가다)'와 'grace to help us in our time of need(꼭 필요한 때에 맞추어 돕는 은혜)'가 기도 용기를 줍니다.",
    "exampleSentence": "Let us approach morning prayer with confidence, so that we may find calm strength for today.",
    "exampleMeaning": "오늘 필요한 고요한 힘을 얻도록 아침 기도의 자리로 담대히 나아가자.",
    "keyWords": [
      {
        "word": "approach ~ with confidence",
        "meaning": "담대히 가까이 나아가다"
      },
      {
        "word": "throne of grace",
        "meaning": "은혜의 보좌"
      },
      {
        "word": "in our time of need",
        "meaning": "도움이 필요한 바로 그때에"
      }
    ]
  },
  {
    "id": "pat_v_217",
    "ref": "창세기 22:14",
    "korVerse": "아브라함이 그 땅 이름을 여호와이레라 하였으므로 오늘까지 사람들이 이르기를 여호와의 산에서 준비되리라 하더라",
    "engVerse": "So Abraham called that place The Lord Will Provide. And to this day it is said, \"On the mountain of the Lord it will be provided.\"",
    "pattern": "On [거룩한 자리] it will be provided (여호와의 산에서 준비되리라)",
    "meaning": "여호와의 산—순종의 절정—에 오르면 하나님께서 친히 준비해 두실 것이다",
    "explanation": "'The Lord Will Provide(여호와 이레)'라는 지명을 명명한 뒤, 수동 미래 'will be provided'로 인간이 마련할 수 없는 구원의 공급하심을 선포합니다.",
    "exampleSentence": "Step faithfully up the hill of duty; on the mountain of obedience strength will be provided.",
    "exampleMeaning": "사명의 언덕을 신실히 오르라, 순종의 산 정상에 힘이 이미 준비될 것이다.",
    "keyWords": [
      {
        "word": "The Lord Will Provide",
        "meaning": "여호와 이레 (미리 준비하심)"
      },
      {
        "word": "to this day",
        "meaning": "오늘날까지 계속"
      },
      {
        "word": "be provided",
        "meaning": "친히 예비되고 공급되다"
      }
    ]
  },
  {
    "id": "pat_v_218",
    "ref": "사도행전 20:35",
    "korVerse": "범사에 너희에게 모본을 보였노니 곧 이같이 수고하여 약한 사람들을 돕고 또 주 예수의 친히 말씀하신 바 주는 것이 받는 것보다 복이 있다 하심을 기억하여야 할지니라",
    "engVerse": "In everything I did, I showed you that by this kind of hard work we must help the weak, remembering the words the Lord Jesus himself said: \"It is more blessed to give than to receive.\"",
    "pattern": "It is more blessed to [주다] than to [받다] (주는 것이 받는 것보다 복이 있다)",
    "meaning": "내가 받아 챙기는 것보다 남에게 내어 주고 섬기는 것이 훨씬 더 복된 삶이다",
    "explanation": "가주어 'It is more blessed to A than to B' 비교 구문이 세상의 소유 중심 행복관을 뒤집으며 섬김과 나눔의 영적 기쁨을 선포합니다.",
    "exampleSentence": "It is more joyful to share simple encouragement than to wait endlessly for applause.",
    "exampleMeaning": "끝없이 박수를 기다리기보다 소박한 격려를 먼저 건네는 삶이 훨씬 더 기쁘다.",
    "keyWords": [
      {
        "word": "hard work",
        "meaning": "수고하여 땀 흘림"
      },
      {
        "word": "help the weak",
        "meaning": "약한 사람들을 돕다"
      },
      {
        "word": "more blessed",
        "meaning": "더 큰 복이 있는"
      }
    ]
  },
  {
    "id": "pat_v_219",
    "ref": "시편 126:5",
    "korVerse": "눈물을 흘리며 씨를 뿌리는 자는 기쁨으로 거두리로다",
    "engVerse": "Those who sow with tears will reap with songs of joy.",
    "pattern": "Those who [눈물 파종] will reap with [기쁨의 노래] (눈물로 씨를 뿌리는 자는)",
    "meaning": "눈물을 흘리며 믿음의 씨를 뿌리는 이들은 기쁨의 노랫소리와 함께 거두게 될 것이다",
    "explanation": "동사 'sow(씨를 뿌림)'와 'reap(추수함)' 사이에 전치사구 'with tears vs with songs of joy'가 놓여 인고의 시간이 찬양의 수확으로 바뀜을 노래합니다.",
    "exampleSentence": "Those who plant patient prayers in silence will harvest calm smiles in God's season.",
    "exampleMeaning": "침묵 속에 인내의 기도를 심는 이들은 하나님의 계절에 평안한 미소를 거둘 것이다.",
    "keyWords": [
      {
        "word": "sow with tears",
        "meaning": "눈물을 흘리며 씨를 뿌리다"
      },
      {
        "word": "reap",
        "meaning": "추수해 거두어들이다"
      },
      {
        "word": "songs of joy",
        "meaning": "기쁨의 환호와 노래"
      }
    ]
  },
  {
    "id": "pat_v_220",
    "ref": "디모데전서 4:12",
    "korVerse": "누구든지 네 연소함을 업신여기지 못하게 하고 오직 말과 행실과 사랑과 믿음과 정절에 대하여 믿는 자에게 본이 되어",
    "engVerse": "Don't let anyone look down on you because you are young, but set an example for the believers in speech, in conduct, in love, in faith and in purity.",
    "pattern": "Don't let anyone [무시하다], but set an example in [5가지 삶의 본]",
    "meaning": "아무도 네 연소함을 업신여기지 못하게 하고 말과 행실, 사랑과 믿음과 정절에 본이 되라",
    "explanation": "'set an example for ~ in' 구문이 나이·지위로 대접받으려 하기 전에 먼저 다섯 영역에서 본을 보임으로써 진짜 영적 신뢰가 세워짐을 가르칩니다.",
    "exampleSentence": "Don't let discouragement silence your kindness, but set an example in daily integrity.",
    "exampleMeaning": "낙심이 네 친절을 멈추게 하지 말고, 매일의 성실함으로 먼저 본을 보이라.",
    "keyWords": [
      {
        "word": "look down on",
        "meaning": "얕보고 업신여기다"
      },
      {
        "word": "set an example",
        "meaning": "본보기가 되다, 모범을 보이다"
      },
      {
        "word": "purity / conduct",
        "meaning": "정절(순결) / 행실"
      }
    ]
  },
  {
    "id": "pat_v_221",
    "ref": "에스겔 37:5",
    "korVerse": "주 여호와께서 이 뼈들에게 말씀하시기를 내가 생기로 너희에게 들어가게 하리니 너희가 살리라",
    "engVerse": "This is what the Sovereign Lord says to these bones: I will make breath enter you, and you will come to life.",
    "pattern": "I will make [생기] enter you, and you will come to life (내가 생기로 들어가게 하리니)",
    "meaning": "내가 생명의 숨결을 너희 안으로 불어넣어 죽었던 너희가 다시 살아나게 하겠다",
    "explanation": "사역동사 'make + breath + enter'와 자동사구 'come to life(생명을 되찾아 살다)'가 마른 뼈조차 살아있는 군대로 일으키시는 성령의 창조력을 선포합니다.",
    "exampleSentence": "God will make fresh courage enter tired bones, and stagnant hope will come to life.",
    "exampleMeaning": "하나님께서 지친 영혼에 새 용기를 불어넣으시니, 멈춰 있던 소망도 다시 살아날 것이다.",
    "keyWords": [
      {
        "word": "Sovereign Lord",
        "meaning": "주권자 주 여호와"
      },
      {
        "word": "breath",
        "meaning": "생기, 성령의 숨결"
      },
      {
        "word": "come to life",
        "meaning": "다시 생명을 얻어 살다"
      }
    ]
  },
  {
    "id": "pat_v_222",
    "ref": "잠언 12:25",
    "korVerse": "근심이 사람의 마음에 있으면 그것으로 번뇌케 하나 선한 말은 그것을 즐겁게 하느니라",
    "engVerse": "Anxiety weighs down the heart, but a kind word cheers it up.",
    "pattern": "[근심] weighs down [마음], but [선한 말] cheers it up (선한 말은 즐겁게 하느니라)",
    "meaning": "염려는 사람의 마음을 아래로 무겁게 짓누르나, 다정한 말 한마디는 기운을 북돋운다",
    "explanation": "반대 방향 부사 'down(무겁게 가라앉음)'과 'up(들어 올려 기쁘게 함)'을 품은 두 구동사 'weigh down'과 'cheer up'의 대비가 말의 치유력을 보여줍니다.",
    "exampleSentence": "Harsh silence weighs down a strained family, but one warm thank-you cheers everyone up.",
    "exampleMeaning": "냉랭한 침묵은 지친 가정을 짓누르지만, 고맙다는 따뜻한 한마디는 모두의 마음을 일으킨다.",
    "keyWords": [
      {
        "word": "weigh down",
        "meaning": "무겁게 내리눌러 번뇌케 하다"
      },
      {
        "word": "kind word",
        "meaning": "선하고 따뜻한 말"
      },
      {
        "word": "cheer ~ up",
        "meaning": "기운을 북돋아 즐겁게 하다"
      }
    ]
  },
  {
    "id": "pat_v_223",
    "ref": "야고보서 3:17",
    "korVerse": "오직 위로부터 난 지혜는 첫째 성결하고 다음에 화평하고 관용하고 양순하며 궁휼과 선한 열매가 가득하고 편벽과 거짓이 없나니",
    "engVerse": "But the wisdom that comes from heaven is first of all pure; then peace-loving, considerate, submissive, full of mercy and good fruit, impartial and sincere.",
    "pattern": "wisdom that comes from heaven is first of all [순결]; then [화평과 관용...]",
    "meaning": "위로부터 내려오는 지혜는 첫째 성결하고, 뒤이어 화평과 관용과 긍휼이 가득하다",
    "explanation": "형용사 나열 속에서 순서 부사 'first of all(무엇보다 제일 첫째로)'을 성결('pure')에 둔 뒤 화평·관용·선한 열매를 연결해 참 지혜의 순서를 짚어줍니다.",
    "exampleSentence": "Guidance that comes from grace is first of all honest; then gentle, patient, and fair.",
    "exampleMeaning": "은혜에서 오는 인도는 무엇보다 정직하고, 이어 온유하고 오래 참으며 공평하다.",
    "keyWords": [
      {
        "word": "comes from heaven",
        "meaning": "위(하늘)로부터 난"
      },
      {
        "word": "peace-loving / considerate",
        "meaning": "화평을 이루는 / 관용하고 배려하는"
      },
      {
        "word": "impartial and sincere",
        "meaning": "편벽되지 않고 거짓이 없는"
      }
    ]
  },
  {
    "id": "pat_v_224",
    "ref": "신명기 4:29",
    "korVerse": "그러나 네가 거기서 네 하나님 여호와를 구하게 되리니 만일 마음을 다하고 성품을 다하여 그를 구하면 만나리라",
    "engVerse": "But if from there you seek the Lord your God, you will find him if you seek him with all your heart and with all your soul.",
    "pattern": "you will find him if you seek him with all your heart (마음을 다해 구하면 만나리라)",
    "meaning": "네가 있는 바로 그 자리에서라도 온 마음과 정성을 다해 주를 찾으면 반드시 만나리라",
    "explanation": "'from there(비록 실패하여 흩어진 바로 그곳에서라도)'라는 부사구와 'seek with all your heart' 조건이 결합해 회개하는 자를 만나주시는 하나님의 은혜를 전합니다.",
    "exampleSentence": "Even in quiet confusion, you will find calm if you seek Christ with an honest heart.",
    "exampleMeaning": "막막한 혼란 중에서도 정직한 마음으로 그리스도를 구하면 반드시 평안을 만날 것이다.",
    "keyWords": [
      {
        "word": "from there",
        "meaning": "바로 거기서조차"
      },
      {
        "word": "seek the Lord",
        "meaning": "여호와를 간절히 찾다"
      },
      {
        "word": "with all your soul",
        "meaning": "온 성품과 영혼을 다하여"
      }
    ]
  },
  {
    "id": "pat_v_225",
    "ref": "요한복음 4:24",
    "korVerse": "하나님은 영이시니 예배하는 자가 신령과 진정으로 예배할지니라",
    "engVerse": "God is spirit, and his worshipers must worship in the Spirit and in truth.",
    "pattern": "God is [본질], and his worshipers must worship in [영] and in [진리]",
    "meaning": "하나님은 영이시므로 그분을 예배하는 자들은 성령과 진리 안에서 예배해야 한다",
    "explanation": "하나님의 본질('spirit')에서 마땅한 예배 방식('in the Spirit and in truth')이 도출되는 인과 구조로, 장소·형식보다 마음의 진실함을 강조합니다.",
    "exampleSentence": "Love is sincere, and true friendship must walk in honesty and in patient care.",
    "exampleMeaning": "사랑은 진실한 것이므로, 참된 우정도 정직함과 인내 어린 돌봄 안에서 걸어야 한다.",
    "keyWords": [
      {
        "word": "God is spirit",
        "meaning": "하나님은 영이시다"
      },
      {
        "word": "worshiper",
        "meaning": "예배하는 자"
      },
      {
        "word": "in the Spirit and in truth",
        "meaning": "신령(성령)과 진정(진리)으로"
      }
    ]
  },
  {
    "id": "pat_v_226",
    "ref": "시편 133:1",
    "korVerse": "형제가 연합하여 동거함이 어찌 그리 선하고 아름다운고",
    "engVerse": "How good and pleasant it is when God's people live together in unity!",
    "pattern": "How [형용사1] and [형용사2] it is when [공동체 연합]! (어찌 그리 선하고 아름다운고)",
    "meaning": "하나님의 백성이 서로 뜻을 모아 연합해 함께 거함이 얼마나 선하고 아름다운가!",
    "explanation": "감탄문 'How good and pleasant it is' 뒤에 시간·조건절 'when God's people live together in unity'를 붙여 형제 연합의 복됨을 탄성으로 노래합니다.",
    "exampleSentence": "How bright and refreshing it is when families forgive quickly and live together in peace!",
    "exampleMeaning": "가족이 서로 빠르게 용서하고 화평 속에 함께 살아감이 얼마나 밝고 상쾌한가!",
    "keyWords": [
      {
        "word": "How good and pleasant",
        "meaning": "어찌 그리 선하고 아름다운고"
      },
      {
        "word": "live together",
        "meaning": "함께 동거하여 살아가다"
      },
      {
        "word": "in unity",
        "meaning": "하나 되어 연합함으로"
      }
    ]
  },
  {
    "id": "pat_v_227",
    "ref": "골로새서 3:2",
    "korVerse": "위엣 것을 생각하고 땅엣 것을 생각지 말라",
    "engVerse": "Set your minds on things above, not on earthly things.",
    "pattern": "Set your minds on [하늘의 가치], not on [땅의 집착] (위엣 것을 생각하고)",
    "meaning": "땅에 속한 헛된 것에 마음을 두지 말고 위에 계신 그리스도와 영원한 것을 생각하라",
    "explanation": "타동사구 'Set one's mind on(~에 생각의 초점을 맞추어 고정하다)'과 'things above vs earthly things' 대비로 성도의 시선 방향을 바로 세웁니다.",
    "exampleSentence": "Set your thoughts on eternal kindness today, not on passing comparisons or pride.",
    "exampleMeaning": "지나갈 비교나 자만심이 아니라 영원한 인자함에 오늘 네 생각의 초점을 맞추라.",
    "keyWords": [
      {
        "word": "set one's mind on",
        "meaning": "~에 마음을 두고 생각하다"
      },
      {
        "word": "things above",
        "meaning": "위엣 것 (하늘의 가치)"
      },
      {
        "word": "earthly things",
        "meaning": "땅엣 것 (세속적 집착)"
      }
    ]
  },
  {
    "id": "pat_v_228",
    "ref": "이사야 49:15",
    "korVerse": "여인이 어찌 그 젖먹는 자식을 잊겠으며 자기 태에서 난 아들을 긍휼히 여기지 않겠느냐 그들은 혹시 잊을지라도 나는 너를 잊지 아니할 것이라",
    "engVerse": "\"Can a mother forget the baby at her breast and have no compassion on the child she has borne? Though she may forget, I will not forget you!\"",
    "pattern": "Though [어머니] may forget, I will not forget you! (그들은 잊을지라도 나는)",
    "meaning": "비록 젖먹이 아기를 둔 어미조차 잊는다 해도, 나는 결코 너를 잊지 아니하리라",
    "explanation": "수사의문문 'Can a mother forget?'으로 모성애의 깊이를 먼저 보여준 뒤 'Though ~ may forget, I will not'으로 그보다 더 크고 변함없는 주님의 기억을 선언합니다.",
    "exampleSentence": "Though busy companions may forget your birthday, God's loving eye never forgets your name.",
    "exampleMeaning": "바쁜 지인들이 네 날을 잊을지라도, 하나님의 사랑 어린 시선은 결코 네 이름을 잊지 않는다.",
    "keyWords": [
      {
        "word": "baby at her breast",
        "meaning": "젖먹는 갓난아기"
      },
      {
        "word": "have compassion on",
        "meaning": "~을 긍휼히 여기다"
      },
      {
        "word": "will not forget",
        "meaning": "결코 잊지 않을 것이다"
      }
    ]
  },
  {
    "id": "pat_v_229",
    "ref": "잠언 28:1",
    "korVerse": "악인은 쫓아 오는 자가 없어도 도망하나 의인은 사자 같이 담대하니라",
    "engVerse": "The wicked flee though no one pursues, but the righteous are as bold as a lion.",
    "pattern": "[악인] flee though [아무도 안 쫓음], but [의인] are as bold as [사자]",
    "meaning": "악인은 쫓는 자가 없어도 찔려 도망가지만, 의인은 사자처럼 담대하고 당당하다",
    "explanation": "양보절 'though no one pursues'와 직유 'as bold as a lion(사자처럼 담대한)'이 죄책감에 쫓기는 내면과 깨끗한 양심의 담대함을 선명히 대조합니다.",
    "exampleSentence": "Guilt hides though nobody watches, while an honest heart walks as steady as daylight.",
    "exampleMeaning": "죄책감은 아무도 안 보는데도 숨지만, 정직한 마음은 대낮처럼 당당히 걷는다.",
    "keyWords": [
      {
        "word": "flee",
        "meaning": "겁먹어 도망하다"
      },
      {
        "word": "pursue",
        "meaning": "뒤쫓아 추격하다"
      },
      {
        "word": "as bold as a lion",
        "meaning": "사자처럼 담대한"
      }
    ]
  },
  {
    "id": "pat_v_230",
    "ref": "베드로후서 1:5-7",
    "korVerse": "이러므로 너희가 더욱 힘써 너희 믿음에 덕을, 덕에 지식을, 지식에 절제를, 절제에 인내를, 인내에 경건을, 경건에 형제 우애를, 형제 우애에 사랑을 공급하라",
    "engVerse": "For this very reason, make every effort to add to your faith goodness; and to goodness, knowledge; and to knowledge, self-control; and to self-control, perseverance; and to perseverance, godliness; and to godliness, mutual affection; and to mutual affection, love.",
    "pattern": "make every effort to add to [A] [B]; and to [B] [C] (더욱 힘써 덕에 지식을)",
    "meaning": "온 힘을 다하여 믿음 위에 덕과 지식, 절제와 인내, 경건과 사랑까지 차례로 더하라",
    "explanation": "'make every effort to(온 힘과 정성을 기울이다)'와 꼬리물기식 점층 구조('to faith goodness; to goodness knowledge...')가 멈추지 않는 성화의 계단을 그립니다.",
    "exampleSentence": "Make every effort to add gentle patience to honesty, and warm care to daily discipline.",
    "exampleMeaning": "정직함 위에 온유한 인내를 더하고, 매일의 절제 위에 따뜻한 돌봄을 힘써 더하라.",
    "keyWords": [
      {
        "word": "make every effort",
        "meaning": "온 힘을 다해 더욱 힘쓰다"
      },
      {
        "word": "add ~ to ...",
        "meaning": "…에 ~을 더하여 공급하다"
      },
      {
        "word": "mutual affection",
        "meaning": "형제 우애, 서로 아낌"
      }
    ]
  },
  {
    "id": "pat_v_231",
    "ref": "출애굽기 33:14",
    "korVerse": "여호와께서 가라사대 내가 친히 가리라 내가 너로 편케 하리라",
    "engVerse": "The Lord replied, \"My Presence will go with you, and I will give you rest.\"",
    "pattern": "[임재] will go with you, and I will give you [안식] (내가 친히 가리라)",
    "meaning": "내 임재의 얼굴이 친히 너와 함께 갈 것이며 내가 너에게 참된 평안을 주리라",
    "explanation": "추상명사 'My Presence(내 얼굴/임재)'를 살아있는 동행 주어로 세워 천사가 아닌 하나님 친히 동행하심과 그 결과인 쉼('give you rest')을 약속합니다.",
    "exampleSentence": "God's loving presence will go ahead into your new week, and He will grant you calm rest.",
    "exampleMeaning": "하나님의 사랑스러운 임재가 네 새 한 주 앞으로 앞서 가시며 고요한 쉼을 주실 것이다.",
    "keyWords": [
      {
        "word": "My Presence",
        "meaning": "나(하나님)의 친히 임재함"
      },
      {
        "word": "go with you",
        "meaning": "너와 함께 동행해 가다"
      },
      {
        "word": "give you rest",
        "meaning": "너로 편하고 안식하게 하다"
      }
    ]
  },
  {
    "id": "pat_v_232",
    "ref": "마태복음 5:8",
    "korVerse": "마음이 청결한 자는 복이 있나니 저희가 하나님을 볼 것임이요",
    "engVerse": "Blessed are the pure in heart, for they will see God.",
    "pattern": "Blessed are [청결한 자], for they will see [하나님] (하나님을 볼 것임이요)",
    "meaning": "마음이 순수하고 정결한 사람은 복이 있나니, 그들이 하나님을 마주 보게 될 것이다",
    "explanation": "보어 강조 'Blessed are the pure in heart' 뒤에 'for they will see God'을 두어, 두 마음을 품지 않은 깨끗한 영혼에게 열리는 하나님 대면의 복을 선언합니다.",
    "exampleSentence": "Blessed are the sincere in heart, for they notice quiet beauty in everyday miracles.",
    "exampleMeaning": "마음이 순전한 이들은 복이 있나니, 평범한 일상의 기적 속에서도 주의 손길을 보기 때문이다.",
    "keyWords": [
      {
        "word": "pure in heart",
        "meaning": "마음이 청결하고 순전한"
      },
      {
        "word": "for",
        "meaning": "왜냐하면 (약속의 이유)"
      },
      {
        "word": "see God",
        "meaning": "하나님을 마주 뵈옵다"
      }
    ]
  },
  {
    "id": "pat_v_233",
    "ref": "시편 150:6",
    "korVerse": "호흡이 있는 자마다 여호와를 찬양할지어다 할렐루야",
    "engVerse": "Let everything that has breath praise the Lord. Praise the Lord.",
    "pattern": "Let everything that [존재] [명령 동사원형] (~하는 모든 것마다 찬양하라)",
    "meaning": "호흡을 지닌 살아있는 모든 피조물은 다 여호와를 찬양할지어다",
    "explanation": "사역 청유 'Let ~ praise'와 관계절 주어 'everything that has breath'가 결합해, 시편 전체 150편의 대단원을 숨 쉬는 모든 존재의 할렐루야로 닫습니다.",
    "exampleSentence": "Let every voice that wakes this morning thank the Giver of a brand-new day.",
    "exampleMeaning": "오늘 아침 깨어나는 모든 목소리마다 새 날을 선물하신 주께 감사를 드리라.",
    "keyWords": [
      {
        "word": "everything that has breath",
        "meaning": "호흡이 있는 모든 자"
      },
      {
        "word": "let ~ praise",
        "meaning": "~가 찬양하게 하라"
      },
      {
        "word": "Praise the Lord",
        "meaning": "할렐루야 (여호와를 찬양하라)"
      }
    ]
  },
  {
    "id": "pat_v_234",
    "ref": "고린도후서 9:7",
    "korVerse": "각각 그 마음에 정한 대로 할 것이요 인색함으로나 억지로 하지 말지니 하나님은 즐겨 내는 자를 사랑하시느니라",
    "engVerse": "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.",
    "pattern": "give what you have decided in [마음], not [부정태도], for [이유]",
    "meaning": "아까워하거나 억지로 내지 말고 마음으로 작정한 대로 드리라, 하나님은 즐겨 내는 자를 사랑하신다",
    "explanation": "관계대명사 'what you have decided'와 두 부사구 'not reluctantly or under compulsion'이 대조되며 기쁜 자원함('cheerful giver')이 예물의 본질임을 가르칩니다.",
    "exampleSentence": "Share what you have prepared in gratitude, not out of guilt, for love delights in joyful hands.",
    "exampleMeaning": "부담감이 아니라 감사로 준비한 것을 나누라, 사랑은 기쁜 손길을 기뻐하기 때문이다.",
    "keyWords": [
      {
        "word": "decide in one's heart",
        "meaning": "마음에 스스로 정하다"
      },
      {
        "word": "reluctantly",
        "meaning": "인색함으로, 마지못해 아까워하며"
      },
      {
        "word": "under compulsion / cheerful",
        "meaning": "억지로 / 즐겨 내는"
      }
    ]
  },
  {
    "id": "pat_v_235",
    "ref": "다니엘 3:17-18",
    "korVerse": "만일 그럴 것이면 왕이여 우리가 섬기는 우리 하나님이 우리를 극렬히 타는 풀무 가운데서 능히 건져 내시겠고 왕의 손에서도 건져내시리이다 그리 아니하실지라도 왕이여 우리가 왕의 신들을 섬기지도 아니하고 왕의 세우신 금 신상에게 절하지도 아니할 줄을 아옵소서",
    "engVerse": "If we are thrown into the blazing furnace, the God we serve is able to deliver us from it, and he will deliver us from Your Majesty's hand. But even if he does not, we want you to know, Your Majesty, that we will not serve your gods or worship the image of gold you have set up.",
    "pattern": "[주님] is able to deliver us... But even if he does not, [변치 않는 결단]",
    "meaning": "하나님이 우리를 풀무불에서 능히 건지시겠으나, 그리 아니하실지라도 절하지 않겠습니다",
    "explanation": "능력을 신뢰하는 'is able to deliver'와 조건을 초월한 'But even if he does not(그렇게 하지 않으실지라도)'의 결합이 성숙한 믿음의 절정을 보여줍니다.",
    "exampleSentence": "Our Father can calm the storm swiftly; yet even if He waits, we will remain faithful.",
    "exampleMeaning": "우리 아버지는 폭풍을 금세 잠재우실 수 있으나, 혹 기다리게 하셔도 우리는 신실할 것이다.",
    "keyWords": [
      {
        "word": "blazing furnace",
        "meaning": "극렬히 타는 풀무불"
      },
      {
        "word": "deliver ~ from",
        "meaning": "~을 …에서 건져 내다"
      },
      {
        "word": "even if he does not",
        "meaning": "그리 아니하실지라도"
      }
    ]
  },
  {
    "id": "pat_v_236",
    "ref": "잠언 8:17",
    "korVerse": "나를 사랑하는 자들이 나의 사랑을 입으며 나를 간절히 찾는 자가 나를 만날 것이니라",
    "engVerse": "I love those who love me, and those who seek me find me.",
    "pattern": "I [동사1] those who [동사1] me, and those who [동사2] me find me",
    "meaning": "나를 사랑하는 자들을 내가 사랑하며, 나를 간절히 찾는 자들이 나를 만난다",
    "explanation": "'love / seek'에 대한 즉각적인 응답('love / find')이 대칭 거울처럼 배치되어 하나님의 지혜가 숨어 있는 것이 아니라 사모하는 자에게 기꺼이 열려 있음을 밝힙니다.",
    "exampleSentence": "Grace welcomes those who open their hands, and those who listen closely hear peace.",
    "exampleMeaning": "은혜는 손 내미는 이들을 반기고, 귀 기울여 듣는 이들은 평안의 음성을 듣는다.",
    "keyWords": [
      {
        "word": "those who ~",
        "meaning": "~하는 자들"
      },
      {
        "word": "seek",
        "meaning": "간절히 찾다"
      },
      {
        "word": "find me",
        "meaning": "나를 만나게 되다"
      }
    ]
  },
  {
    "id": "pat_v_237",
    "ref": "요한일서 2:17",
    "korVerse": "이 세상도 그 정욕도 지나가되 오직 하나님의 뜻을 행하는 이는 영원히 거하느니라",
    "engVerse": "The world and its desires pass away, but whoever does the will of God lives forever.",
    "pattern": "[세상] pass away, but whoever does the will of God lives forever",
    "meaning": "세상과 그 정욕도 다 지나가지만, 하나님의 뜻을 행하는 사람은 영원히 거한다",
    "explanation": "사라져 가는 'pass away'와 영원히 사는 'lives forever'를 'whoever does the will of God'와 연결해 잠시 유행 대신 하나님의 영원한 뜻을 선택하게 합니다.",
    "exampleSentence": "Empty worries pass away with time, while steady compassion spoken in truth endures forever.",
    "exampleMeaning": "헛된 염려는 시간과 함께 사라지지만, 진실 속에 나눈 꾸준한 긍휼은 영원히 남는다.",
    "keyWords": [
      {
        "word": "desires",
        "meaning": "세상의 정욕과 헛된 욕구"
      },
      {
        "word": "pass away",
        "meaning": "흘러가 사라지다"
      },
      {
        "word": "do the will of God",
        "meaning": "하나님의 뜻을 행하다"
      }
    ]
  },
  {
    "id": "pat_v_238",
    "ref": "역대상 4:10",
    "korVerse": "야베스가 이스라엘 하나님께 아뢰어 가로되 원컨대 주께서 내게 복에 복을 더하사 나의 지경을 넓히시고 주의 손으로 나를 도우사 나로 환난을 벗어나 근심이 없게 하옵소서 하였더니 하나님이 그 구하는 것을 허락하셨더라",
    "engVerse": "Jabez cried out to the God of Israel, \"Oh, that you would bless me and enlarge my territory! Let your hand be with me, and keep me from harm so that I will be free from pain.\" And God granted his request.",
    "pattern": "Oh, that you would [소원]! ... keep me from [환난] so that [평안]",
    "meaning": "원컨대 복을 주사 지경을 넓히시고 환난에서 지키시어 근심이 없게 하옵소서",
    "explanation": "간절한 탄원 감탄 'Oh, that you would~'와 목적절 'so that I will be free from pain'이 야베스의 정직한 부르짖음과 하나님의 허락('granted his request')을 전합니다.",
    "exampleSentence": "Oh, that You would deepen our patience and keep our words free from needless sting today!",
    "exampleMeaning": "주여 우리의 인내를 넓히시고, 오늘 우리의 말에 불필요한 가시가 없게 지켜 주소서!",
    "keyWords": [
      {
        "word": "Oh, that ~ would",
        "meaning": "원컨대 주께서 ~하시기를"
      },
      {
        "word": "enlarge territory",
        "meaning": "나의 지경(영역)을 넓히다"
      },
      {
        "word": "grant one's request",
        "meaning": "구하는 기도를 허락해 주시다"
      }
    ]
  },
  {
    "id": "pat_v_239",
    "ref": "마가복음 8:36",
    "korVerse": "사람이 만일 온 천하를 얻고도 제 목숨을 잃으면 무엇이 유익하리요",
    "engVerse": "What good is it for someone to gain the whole world, yet forfeit their soul?",
    "pattern": "What good is it for [대상] to [얻음], yet forfeit [생명]? (무엇이 유익하리요)",
    "meaning": "온 세상을 다 얻고도 정작 자기 영혼(목숨)을 잃는다면 무슨 유익이 있겠는가?",
    "explanation": "수사의문문 'What good is it ~ to ... yet forfeit'으로 세속의 성공을 얻기 위해 영혼의 본질을 저당 잡히는 거래가 얼마나 어리석은지 되묻습니다.",
    "exampleSentence": "What good is it to win every argument at work, yet forfeit peace inside your own home?",
    "exampleMeaning": "직장의 모든 논쟁에서 이기고도 정작 가정 안의 화평을 잃는다면 무슨 유익이 있겠는가?",
    "keyWords": [
      {
        "word": "What good is it",
        "meaning": "그것이 도대체 무슨 유익이 있겠는가"
      },
      {
        "word": "gain the whole world",
        "meaning": "온 천하를 얻다"
      },
      {
        "word": "forfeit one's soul",
        "meaning": "제 목숨(영혼)을 잃고 빼앗기다"
      }
    ]
  },
  {
    "id": "pat_v_240",
    "ref": "시편 16:11",
    "korVerse": "주께서 생명의 길로 내게 보이시리니 주의 우편에는 영원한 즐거움이 있나이다",
    "engVerse": "You make known to me the path of life; you will fill me with joy in your presence, with eternal pleasures at your right hand.",
    "pattern": "fill me with [기쁨] in your presence, with [영원한 즐거움] at your right hand",
    "meaning": "주의 앞(임재)에서 내게 기쁨을 충만히 주시고 주의 오른편에 영원한 즐거움을 두셨도다",
    "explanation": "구동사 'make known to(~에게 친히 보이시다)'와 충만 표현 'fill ~ with joy in your presence'가 주님과 함께 있을 때 누리는 세상이 모르는 기쁨을 노래합니다.",
    "exampleSentence": "You show me quiet wisdom each dawn and fill tired thoughts with calm gratitude in prayer.",
    "exampleMeaning": "새벽마다 지혜의 길을 보이시며, 기도 가운데 지친 생각들을 고요한 감사로 채워 주십니다.",
    "keyWords": [
      {
        "word": "make known to",
        "meaning": "드러내어 보이시다"
      },
      {
        "word": "path of life",
        "meaning": "생명의 길"
      },
      {
        "word": "eternal pleasures",
        "meaning": "영원한 즐거움과 기쁨"
      }
    ]
  },
  {
    "id": "pat_v_241",
    "ref": "로마서 15:13",
    "korVerse": "소망의 하나님이 모든 기쁨과 평강을 믿음 안에서 너희에게 충만케 하사 성령의 능력으로 소망이 넘치게 하시기를 원하노라",
    "engVerse": "May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit.",
    "pattern": "May [하나님] fill you with [기쁨·평강] as you [믿음], so that you may overflow with [소망]",
    "meaning": "믿음 안에서 기쁨과 평강이 충만해 성령의 능력으로 소망이 흘러넘치기를 축복한다",
    "explanation": "'fill you with'로 먼저 채우시고 'overflow with hope(소망이 넘쳐흐르다)'로 주변에 번져 나가는 성령 충만의 축복 구조를 보여줍니다.",
    "exampleSentence": "May Christ fill your household with gentle peace so that calm courage overflows to neighbors.",
    "exampleMeaning": "그리스도께서 너희 가정을 온유한 평강으로 채우사 이웃에게도 고요한 용기가 흘러넘치기를.",
    "keyWords": [
      {
        "word": "God of hope",
        "meaning": "소망의 하나님"
      },
      {
        "word": "as you trust in",
        "meaning": "주님을 신뢰할 때에"
      },
      {
        "word": "overflow with",
        "meaning": "~이 가득 차 흘러넘치다"
      }
    ]
  },
  {
    "id": "pat_v_242",
    "ref": "이사야 65:24",
    "korVerse": "그들이 부르기 전에 내가 응답하겠고 그들이 말을 마치기 전에 내가 들을 것이며",
    "engVerse": "Before they call I will answer; while they are still speaking I will hear.",
    "pattern": "Before they [부름] I will [응답]; while they are still [말하는 중] I will [들음]",
    "meaning": "그들이 부르기도 전에 내가 대답하겠고 말을 채 끝맺기도 전에 내가 이미 들을 것이다",
    "explanation": "시간 접속사 'Before(앞서서)'와 'while ~ still(아직 진행 중인 동안에)'이 우리 사정을 이미 알고 기다리시는 하나님의 세밀하고 신속한 응답을 전합니다.",
    "exampleSentence": "Before our worries turn into words, a compassionate Father already understands every sigh.",
    "exampleMeaning": "우리의 걱정이 말이 되기도 전에, 자비로운 아버지는 이미 모든 탄식을 헤아리고 계신다.",
    "keyWords": [
      {
        "word": "Before ~ call",
        "meaning": "부르기 전부터 먼저"
      },
      {
        "word": "while ~ still speaking",
        "meaning": "아직 말을 마치기 전에"
      },
      {
        "word": "hear / answer",
        "meaning": "들으시다 / 응답하시다"
      }
    ]
  },
  {
    "id": "pat_v_243",
    "ref": "욥기 5:17-18",
    "korVerse": "볼지어다 하나님께 징계받는 자에게는 복이 있나니 그런즉 너는 전능자의 경책을 업신여기지 말지니라 하나님은 아프게 하시다가 싸매시며 상하게 하시다가 그 손으로 고치시나니",
    "engVerse": "Blessed is the one whom God corrects; so do not despise the discipline of the Almighty. For he wounds, but he also binds up; he injures, but his hands also heal.",
    "pattern": "he [상하게 함], but he also [싸매심]; he [아픔], but his hands also [고치심]",
    "meaning": "아프게 하시지만 곧바로 손수 싸매시고, 상처를 주시다가도 친히 고쳐 회복시키신다",
    "explanation": "전환 접속사 'but ~ also'가 징계('discipline / wounds')가 우리를 망가뜨리려는 폭력이 아니라 더 온전히 고쳐 살리시려는 아버지의 치유 손길임을 밝힙니다.",
    "exampleSentence": "Honest truth may sting our pride briefly, but God's tender hands also heal and restore us.",
    "exampleMeaning": "정직한 진리가 자존심을 잠깐 아프게 할지라도, 주님의 다정한 손이 또한 우리를 치유하고 세운다.",
    "keyWords": [
      {
        "word": "discipline",
        "meaning": "사랑의 징계와 훈련"
      },
      {
        "word": "bind up",
        "meaning": "상처를 동여 싸매다"
      },
      {
        "word": "heal",
        "meaning": "깨끗이 고치다"
      }
    ]
  },
  {
    "id": "pat_v_244",
    "ref": "히브리서 12:1",
    "korVerse": "이러므로 우리에게 구름 같이 둘러싼 허다한 증인들이 있으니 모든 무거운 것과 얽매이기 쉬운 죄를 벗어 버리고 인내로써 우리 앞에 당한 경주를 경주하며",
    "engVerse": "Therefore, since we are surrounded by such a great cloud of witnesses, let us throw off everything that hinders and the sin that so easily entangles. And let us run with perseverance the race marked out for us.",
    "pattern": "since we are [둘러싸임], let us throw off [방해물] and run with [인내]",
    "meaning": "구름 같은 증인들이 둘러싸고 있으니, 무거운 짐과 죄를 벗어 버리고 인내로 경주하자",
    "explanation": "이유 'since we are surrounded by~'와 구동사 'throw off(벗어 던지다)'·'entangle(발목을 휘감다)'이 믿음의 마라톤 경주자가 갖출 가벼운 몸과 인내를 그립니다.",
    "exampleSentence": "Since loyal examples encourage our journey, let us lay aside heavy pride and walk steadily.",
    "exampleMeaning": "신실한 믿음의 본들이 우리 길을 격려하고 있으니, 무거운 교만을 내려놓고 꾸준히 걷자.",
    "keyWords": [
      {
        "word": "cloud of witnesses",
        "meaning": "구름 같이 둘러싼 증인들"
      },
      {
        "word": "throw off",
        "meaning": "무거운 짐을 벗어 던지다"
      },
      {
        "word": "entangle",
        "meaning": "올무처럼 발목을 얽매다"
      }
    ]
  },
  {
    "id": "pat_v_245",
    "ref": "사무엘하 22:31",
    "korVerse": "하나님의 도는 완전하고 여호와의 말씀은 정미하니 저는 자기에게 피하는 모든 자에게 방패시로다",
    "engVerse": "As for God, his way is perfect: The Lord's word is flawless; he shields all who take refuge in him.",
    "pattern": "As for [하나님], his [도] is [완전]... he shields all who [피함]",
    "meaning": "하나님의 길은 티 없이 완전하고 말씀은 순결하니, 피하는 모든 자에게 방패가 되신다",
    "explanation": "초점 구문 'As for God(~에 관하여 말하자면)'과 동사 'shield(방패처럼 막아 보호하다)'가 말씀과 성품의 순전함을 신뢰하는 자들의 안전을 선언합니다.",
    "exampleSentence": "As for Christ's promises, every word proves steady; He guards all who lean on Him.",
    "exampleMeaning": "그리스도의 약속은 한 마디도 흔들림이 없으며, 주께 기대는 모든 이를 친히 지키신다.",
    "keyWords": [
      {
        "word": "As for God",
        "meaning": "하나님으로 말할 것 같으면"
      },
      {
        "word": "flawless",
        "meaning": "티와 흠 없이 순전하고 정미한"
      },
      {
        "word": "shield",
        "meaning": "방패가 되어 막아 주시다"
      }
    ]
  },
  {
    "id": "pat_v_246",
    "ref": "누가복음 19:10",
    "korVerse": "인자의 온 것은 잃어버린 자를 찾아 구원하려 함이니라",
    "engVerse": "For the Son of Man came to seek and to save the lost.",
    "pattern": "[주어] came to [목적1] and to [목적2] [대상] (잃어버린 자를 찾아 구원하려)",
    "meaning": "인자가 세상에 오신 사명은 길 잃고 방황하는 자를 친히 찾아내어 구원하시려는 것이다",
    "explanation": "더 정관사 복수명사 'the lost(길 잃어버린 모든 영혼들)' 앞에 'seek and to save(찾아내어 살리려)' 두 부정사가 나란히 서서 예수님의 오신 이유를 단 한 줄에 담았습니다.",
    "exampleSentence": "Our Shepherd stepped into the shadows to search for and to comfort weary hearts.",
    "exampleMeaning": "우리 목자께서는 지친 마음을 찾아내어 위로하시려고 어두운 그림자 속으로 걸어 들어오셨다.",
    "keyWords": [
      {
        "word": "Son of Man",
        "meaning": "인자 (예수님의 자기 호칭)"
      },
      {
        "word": "seek and save",
        "meaning": "찾아서 구원하다"
      },
      {
        "word": "the lost",
        "meaning": "잃어버린 자(영혼들)"
      }
    ]
  },
  {
    "id": "pat_v_247",
    "ref": "시편 90:12",
    "korVerse": "우리에게 우리 날 계수함을 가르치사 지혜의 마음을 얻게 하소서",
    "engVerse": "Teach us to number our days, that we may gain a heart of wisdom.",
    "pattern": "Teach us to [행동], that we may gain [지혜의 마음] (우리 날 계수함을 가르치사)",
    "meaning": "우리 인생의 날들이 유한함을 헤아리게 가르치셔서 지혜로운 마음을 얻게 하옵소서",
    "explanation": "명령 간구 'Teach us to ~' 뒤에 목적절 'that we may gain ~'이 붙어, 삶의 끝과 한계를 겸손히 세어 볼 줄 아는('number our days') 사람이 참 지혜를 얻음을 기도합니다.",
    "exampleSentence": "Teach us to treasure each fleeting hour, that we may speak gently and live wisely.",
    "exampleMeaning": "지나가는 한 시간 한 시간을 소중히 세게 가르치셔서 온유히 말하고 지혜롭게 살게 하소서.",
    "keyWords": [
      {
        "word": "number our days",
        "meaning": "우리의 날들을 헤아려 계수하다"
      },
      {
        "word": "gain",
        "meaning": "얻다, 소유하게 되다"
      },
      {
        "word": "heart of wisdom",
        "meaning": "지혜의 마음"
      }
    ]
  },
  {
    "id": "pat_v_248",
    "ref": "빌립보서 3:14",
    "korVerse": "푯대를 향하여 그리스도 예수 안에서 하나님이 위에서 부르신 부름의 상을 위하여 좇아가노라",
    "engVerse": "I press on toward the goal to win the prize for which God has called me heavenward in Christ Jesus.",
    "pattern": "I press on toward [푯대] to win [하늘 상] for which [주님] has called me",
    "meaning": "위에서 부르신 부름의 상을 얻으려 그리스도 안에서 푯대를 향해 힘껏 달려간다",
    "explanation": "구동사 'press on toward(앞의 장애물을 밀어젖히며 향해 나아가다)'와 'heavenward(하늘 위를 향하여)' 부사가 노사도 바울의 식지 않는 영적 경주를 보여줍니다.",
    "exampleSentence": "We press on toward daily faithfulness to share the encouragement for which Christ chose us.",
    "exampleMeaning": "그리스도께서 우리를 부르신 격려의 사명을 나누기 위해 매일 성실히 푯대를 향해 나아간다.",
    "keyWords": [
      {
        "word": "press on toward",
        "meaning": "~을 향하여 힘껏 좇아가다"
      },
      {
        "word": "goal / prize",
        "meaning": "푯대 / 부름의 상급"
      },
      {
        "word": "heavenward",
        "meaning": "위엣 것, 하늘을 향하여"
      }
    ]
  },
  {
    "id": "pat_v_249",
    "ref": "예레미야 1:5",
    "korVerse": "내가 너를 복중에 짓기 전에 너를 알았고 네가 태에서 나오기 전에 너를 구별하였고 너를 열방의 선지자로 세웠노라 하시기로",
    "engVerse": "\"Before I formed you in the womb I knew you, before you were born I set you apart; I appointed you as a prophet to the nations.\"",
    "pattern": "Before I [창조] you I knew you, before you [탄생] I set you apart (~전에 알았고)",
    "meaning": "네가 모태에서 지어지기도 전에 이미 너를 알았고 태어나기 전부터 구별해 세웠다",
    "explanation": "이중 시간부사절 'Before ~'가 인간의 탄생이나 능력 이전부터 시작된 하나님의 선행적 선택과 'set apart(거룩히 구별해 맡김)'의 소명을 증언합니다.",
    "exampleSentence": "Before you worried about tomorrow's tasks, God already knew you and arranged quiet help.",
    "exampleMeaning": "네가 내일 할 일을 걱정하기 전부터, 하나님은 이미 너를 아시고 고요한 도우심을 예비하셨다.",
    "keyWords": [
      {
        "word": "in the womb",
        "meaning": "어머니 복중(태)에서"
      },
      {
        "word": "set ~ apart",
        "meaning": "거룩히 구별하여 세우다"
      },
      {
        "word": "appoint ~ as",
        "meaning": "~을 …로 임명해 세우다"
      }
    ]
  },
  {
    "id": "pat_v_250",
    "ref": "잠언 15:16",
    "korVerse": "가산이 적어도 여호와를 경외하는 것이 크게 부하고 번뇌하는 것보다 나으니라",
    "engVerse": "Better a little with the fear of the Lord than great wealth with turmoil.",
    "pattern": "Better [적은 것 + 경외] than [큰 재물 + 번뇌] (가산이 적어도 경외하는 것이)",
    "meaning": "큰 부를 누리며 근심 속에 사는 것보다 적은 소유라도 여호와를 경외하며 사는 것이 낫다",
    "explanation": "비교 도치 'Better A with B than C with D'가 소유('little vs great wealth')보다 내면의 상태('fear of the Lord vs turmoil')가 행복을 결정함을 압축합니다.",
    "exampleSentence": "Better a simple dinner with warm laughter than an expensive table filled with silent tension.",
    "exampleMeaning": "냉랭한 긴장이 감도는 비싼 식탁보다 따뜻한 웃음이 흐르는 소박한 밥상이 훨씬 더 낫다.",
    "keyWords": [
      {
        "word": "better A than B",
        "meaning": "B보다 A가 낫다"
      },
      {
        "word": "great wealth",
        "meaning": "큰 재물과 풍요"
      },
      {
        "word": "turmoil",
        "meaning": "마음의 소란과 번뇌"
      }
    ]
  },
  {
    "id": "pat_v_251",
    "ref": "요한계시록 2:10",
    "korVerse": "네가 장차 받을 고난을 두려워 말라 볼지어다 마귀가 장차 너희 가운데서 몇 사람을 옥에 던져 시험을 받게 하리니 너희가 십 일 동안 환난을 받으리라 네가 죽도록 충성하라 그리하면 내가 생명의 면류관을 네게 주리라",
    "engVerse": "Do not be afraid of what you are about to suffer. Be faithful, even to the point of death, and I will give you life as your victor's crown.",
    "pattern": "Be faithful, even to [극한], and I will give you [면류관] (죽도록 충성하라)",
    "meaning": "죽음의 문턱까지라도 끝까지 충성하라, 그리하면 생명의 승리 면류관을 주리라",
    "explanation": "'even to the point of death(죽음에 이르는 자리까지라도)' 극한 부사구와 승리자가 쓰던 월계관('victor's crown')이 시련을 견딘 성도의 상급을 약속합니다.",
    "exampleSentence": "Stay kind and honest, even to the point of slight loss, and your heart will hold true peace.",
    "exampleMeaning": "작은 손해를 보더라도 끝까지 친절하고 정직하라, 네 마음에 참된 평안이 머물 것이다.",
    "keyWords": [
      {
        "word": "be faithful",
        "meaning": "끝까지 충성하고 신실하다"
      },
      {
        "word": "to the point of death",
        "meaning": "죽음에 이르기까지"
      },
      {
        "word": "victor's crown",
        "meaning": "승리자(생명)의 면류관"
      }
    ]
  },
  {
    "id": "pat_v_252",
    "ref": "역대하 16:9",
    "korVerse": "여호와의 눈은 온 땅을 두루 감찰하사 전심으로 자기에게 향하는 자를 위하여 능력을 베푸시나니 이 일은 왕이 망령되이 행하였은즉 이후부터는 왕에게 전쟁이 있으리이다 하매",
    "engVerse": "For the eyes of the Lord range throughout the earth to strengthen those whose hearts are fully committed to him.",
    "pattern": "the eyes of [주님] range throughout [온 땅] to strengthen those whose [전심]",
    "meaning": "여호와의 눈이 온 땅을 두루 살피시며 온전한 마음으로 주께 향하는 자에게 힘을 주신다",
    "explanation": "역동적인 동사 'range throughout(두루 살피며 순찰하시다)'와 관계절 'whose hearts are fully committed to him(전심으로 주께 헌신된 자)'이 은혜의 대상을 밝힙니다.",
    "exampleSentence": "God's loving eyes scan the quiet corners of life to lift up those whose hearts stay sincere.",
    "exampleMeaning": "하나님의 사랑스러운 눈길은 진실한 마음을 지킨 이들을 일으켜 세우시려 조용히 살피신다.",
    "keyWords": [
      {
        "word": "range throughout",
        "meaning": "온 땅을 두루 감찰하시다"
      },
      {
        "word": "strengthen",
        "meaning": "능력과 새 힘을 베푸시다"
      },
      {
        "word": "fully committed to",
        "meaning": "전심으로 ~에게 향한"
      }
    ]
  },
  {
    "id": "pat_v_253",
    "ref": "요한복음 14:1",
    "korVerse": "너희는 마음에 근심하지 말라 하나님을 믿으니 또 나를 믿으라",
    "engVerse": "Do not let your hearts be troubled. You believe in God; believe also in me.",
    "pattern": "You [믿음1]; [명령 믿음2] also in me (하나님을 믿으니 또 나를 믿으라)",
    "meaning": "마음에 근심하지 말라. 하나님을 믿으니 이제 나를 또한 믿고 의지하라",
    "explanation": "두 문장 직설과 명령('You believe in God; believe also in me')을 나란히 세워 예수 그리스도를 신뢰하는 것이 곧 보이지 않는 아버지를 신뢰함임을 가르칩니다.",
    "exampleSentence": "Do not let worry cloud your evening; you trust God's goodness, trust Christ's steady care too.",
    "exampleMeaning": "걱정이 저녁 시간을 흐리게 두지 말라; 하나님의 선하심을 믿듯 그리스도의 돌봄도 믿으라.",
    "keyWords": [
      {
        "word": "troubled",
        "meaning": "근심하고 뒤흔들린"
      },
      {
        "word": "believe in",
        "meaning": "신뢰하여 의탁하다"
      },
      {
        "word": "also",
        "meaning": "마찬가지로 또한"
      }
    ]
  },
  {
    "id": "pat_v_254",
    "ref": "시편 119:9",
    "korVerse": "청년이 무엇으로 그 행실을 깨끗케 하리이까 주의 말씀을 따라 삼갈 것이니이다",
    "engVerse": "How can a young person stay on the path of purity? By living according to your word.",
    "pattern": "How can [주어] stay on [정결의 길]? By [수단 동명사] (무엇으로 깨끗케 하리이까)",
    "meaning": "어떻게 젊은이가 순결한 길을 지켜 갈 수 있을까? 오직 주의 말씀을 따라 살아감으로써다",
    "explanation": "질문 'How can ~?'에 전체 문장 대신 전치사 'By + -ing(주의 말씀대로 살아감으로써)'로 명쾌히 대답하여 삶과 말씀의 직결 구조를 드러냅니다.",
    "exampleSentence": "How can anyone keep a gentle tongue under stress? By pausing daily in quiet Scripture.",
    "exampleMeaning": "압박 속에서 어떻게 온유한 혀를 지킬 수 있을까? 매일 조용히 말씀 안에 머묾으로써다.",
    "keyWords": [
      {
        "word": "stay on the path",
        "meaning": "바른 길 위에 머물러 걷다"
      },
      {
        "word": "purity",
        "meaning": "깨끗함, 순결함"
      },
      {
        "word": "according to your word",
        "meaning": "주의 말씀을 따라"
      }
    ]
  },
  {
    "id": "pat_v_255",
    "ref": "데살로니가후서 3:3",
    "korVerse": "주는 미쁘사 너희를 굳게 하시고 악한 자에게서 지키시리라",
    "engVerse": "But the Lord is faithful, and he will strengthen you and protect you from the evil one.",
    "pattern": "[주님] is faithful, and he will [굳게 함] and protect you from [악한 자]",
    "meaning": "주님은 신실하시므로 너희를 굳건히 세우시고 악한 세력으로부터 지켜 주실 것이다",
    "explanation": "주님의 본질 'is faithful'과 보호 동사 'protect ~ from(위협으로부터 막아 지키다)'의 결합이 불안한 세상에서 성도가 누리는 안전을 확증합니다.",
    "exampleSentence": "Jesus is faithful, and He will steady your steps and guard your home from quiet despair.",
    "exampleMeaning": "예수님은 미쁘시기에 네 걸음을 굳게 하시고 가정을 어두운 절망으로부터 지켜 주실 것이다.",
    "keyWords": [
      {
        "word": "faithful",
        "meaning": "미쁘시고 신실하신"
      },
      {
        "word": "strengthen",
        "meaning": "굳게 세우시다"
      },
      {
        "word": "protect ~ from",
        "meaning": "~을 …에게서 안전히 지키다"
      }
    ]
  },
  {
    "id": "pat_v_256",
    "ref": "이사야 12:2",
    "korVerse": "보라 하나님은 나의 구원이시라 내가 의뢰하고 두려움이 없으리니 주 여호와는 나의 힘이시며 나의 노래시며 나의 구원이심이라",
    "engVerse": "Surely God is my salvation; I will trust and not be afraid. The Lord, the Lord himself, is my strength and my defense; he has become my salvation.",
    "pattern": "Surely God is [구원]; I will [신뢰] and not [두려움] (내가 의뢰하고 두려움이 없으리니)",
    "meaning": "진실로 하나님은 나의 구원이시라, 내가 그분을 믿고 의뢰하니 두려울 것이 없다",
    "explanation": "확언 부사 'Surely'로 시작해 'trust and not be afraid(신뢰하고 두려워하지 않음)'의 내적 결단을 밝히고, 모세 홍해 찬양을 다시 불러와 힘찬 감사를 드립니다.",
    "exampleSentence": "Surely Christ is our daily helper; we will lean on His promise and not shrink in fear.",
    "exampleMeaning": "참으로 그리스도가 우리의 날마다 도우심이시니, 약속에 기대어 두려움에 움츠리지 않으리라.",
    "keyWords": [
      {
        "word": "salvation",
        "meaning": "구원, 건져내심"
      },
      {
        "word": "trust and not be afraid",
        "meaning": "의뢰하고 두려워하지 않다"
      },
      {
        "word": "himself",
        "meaning": "친히 그분 자신이"
      }
    ]
  },
  {
    "id": "pat_v_257",
    "ref": "잠언 29:25",
    "korVerse": "사람을 두려워하면 올무에 걸리게 되거니와 여호와를 의지하는 자는 안전하리라",
    "engVerse": "Fear of man will prove to be a snare, but whoever trusts in the Lord is kept safe.",
    "pattern": "[인간 두려움] will prove to be [올무], but whoever [여호와 의지] is kept safe",
    "meaning": "사람 눈치 보며 두려워하는 것은 올무가 되지만, 여호와를 의지하는 자는 안전하다",
    "explanation": "'prove to be a snare(결국 발목을 잡는 덫임이 드러나다)'와 수동 안전 'is kept safe(높이 들려 안전히 보호됨)'가 사람 눈치와 하나님 신뢰를 대비합니다.",
    "exampleSentence": "Chasing everyone's approval proves to be an exhausting trap, while trusting God brings steady peace.",
    "exampleMeaning": "모든 사람의 인정을 쫓는 일은 지치는 덫이 되지만, 하나님을 의지함은 흔들리지 않는 평안을 준다.",
    "keyWords": [
      {
        "word": "fear of man",
        "meaning": "사람을 두려워하고 눈치 봄"
      },
      {
        "word": "prove to be a snare",
        "meaning": "결국 올무임이 드러나다"
      },
      {
        "word": "be kept safe",
        "meaning": "안전하게 보호받다"
      }
    ]
  },
  {
    "id": "pat_v_258",
    "ref": "야고보서 4:10",
    "korVerse": "주 앞에서 낮추라 그리하면 주께서 너희를 높이시리라",
    "engVerse": "Humble yourselves before the Lord, and he will lift you up.",
    "pattern": "Humble yourselves before [주님], and he will lift you up (높이시리라)",
    "meaning": "주님 앞에서 스스로를 낮추면, 주께서 때가 되어 친히 너희를 높이 일으켜 세우시리라",
    "explanation": "짧지만 강력한 역설 명령문으로, 인간 스스로 높아지려는 헛수고 대신 'before the Lord' 낮아질 때 주님이 직접 들어 올리시는('lift up') 은혜를 가르칩니다.",
    "exampleSentence": "Humble your pride in quiet apologies, and grace will lift up genuine peace between you.",
    "exampleMeaning": "조용한 사과로 자존심을 낮추라, 그리하면 은혜가 두 사람 사이에 참된 화평을 세울 것이다.",
    "keyWords": [
      {
        "word": "humble oneself",
        "meaning": "스스로를 낮추다"
      },
      {
        "word": "before the Lord",
        "meaning": "주님 앞에서"
      },
      {
        "word": "lift ~ up",
        "meaning": "높이 들어 올려 세우시다"
      }
    ]
  },
  {
    "id": "pat_v_259",
    "ref": "레위기 19:2",
    "korVerse": "너는 이스라엘 자손의 온 회중에게 고하여 이르라 너희는 거룩하라 나 여호와 너희 하나님이 거룩함이니라",
    "engVerse": "Speak to the entire assembly of Israel and say to them: 'Be holy because I, the Lord your God, am holy.'",
    "pattern": "Be [성품] because I, [하나님], am [성품] (나 여호와가 거룩함이니라)",
    "meaning": "나 주 너희 하나님이 거룩하기 때문에 너희도 세상과 구별되어 거룩한 백성이 되라",
    "explanation": "동격 삽입 'I, the Lord your God'와 이유 접속사 'because'가 성도의 거룩함이 남보다 우월해지려는 도덕이 아니라 하나님 아버지를 닮아가는 자녀됨임을 밝힙니다.",
    "exampleSentence": "Be gentle and patient today because our heavenly Father Himself is endlessly patient with us.",
    "exampleMeaning": "하늘 아버지께서 친히 우리에게 한없이 오래 참으시기에 오늘 우리도 온유하고 인내하자.",
    "keyWords": [
      {
        "word": "entire assembly",
        "meaning": "온 회중, 공동체 전체"
      },
      {
        "word": "be holy",
        "meaning": "거룩하라 (구별된 삶)"
      },
      {
        "word": "because",
        "meaning": "~이기 때문에 (본질의 근거)"
      }
    ]
  },
  {
    "id": "pat_v_260",
    "ref": "사도행전 17:28",
    "korVerse": "우리가 그를 힘입어 살며 기동하며 있느니라 너희 시인 중에도 어떤 사람들의 말과 같이 우리가 그의 소생이라 하니",
    "engVerse": "For in him we live and move and have our being.",
    "pattern": "in him we [존재1] and [활동2] and have our [생명] (그를 힘입어 살며 기동하며)",
    "meaning": "하나님 안에서 우리가 숨 쉬어 살고 움직이며 오늘의 존재를 이어가고 있다",
    "explanation": "아덴 아레오바고 설교에서 바울이 쓴 3중 동사 'live and move and have our being'은 인간의 모든 숨결과 활동이 창조주의 품('in him') 안에 있음을 고백합니다.",
    "exampleSentence": "In God's sustaining grace we wake, work, and breathe every quiet hour of the day.",
    "exampleMeaning": "우리를 붙드시는 하나님의 은혜 안에서 우리는 깨어나고 일하며 하루 매 시간을 숨 쉰다.",
    "keyWords": [
      {
        "word": "in him",
        "meaning": "그분 안에서, 그를 힘입어"
      },
      {
        "word": "live and move",
        "meaning": "살며 기동하고 움직이다"
      },
      {
        "word": "have our being",
        "meaning": "존재함을 누리다"
      }
    ]
  },
  {
    "id": "pat_v_261",
    "ref": "시편 138:3",
    "korVerse": "내가 간구하는 날에 주께서 응답하시고 내 영혼을 장려하여 강하게 하셨나이다",
    "engVerse": "When I called, you answered me; you greatly emboldened me.",
    "pattern": "When I [간구], you [응답]; you greatly [강하게 하심] (내 영혼을 장려해 강하게)",
    "meaning": "내가 부르짖던 바로 그날에 주께서 응답하셨고 내 영혼을 담대하고 강하게 하셨다",
    "explanation": "시간절 'When I called'에 즉각 응답 'you answered me'가 맞물리고, 'greatly emboldened(내면에 큰 용기와 힘을 불어넣음)'로 기도의 내적 변화를 찬송합니다.",
    "exampleSentence": "When I whispered honestly in prayer, God lifted my tired courage and steadied my heart.",
    "exampleMeaning": "기도로 정직히 속삭였을 때, 하나님께서 지친 용기를 일으키시고 마음을 든든히 세우셨다.",
    "keyWords": [
      {
        "word": "When I called",
        "meaning": "내가 간구하여 불렀을 때에"
      },
      {
        "word": "answer",
        "meaning": "응답해 대답하시다"
      },
      {
        "word": "embolden",
        "meaning": "장려하여 담대하고 강하게 하다"
      }
    ]
  },
  {
    "id": "pat_v_262",
    "ref": "디도서 2:11",
    "korVerse": "모든 사람에게 구원을 주시는 하나님의 은혜가 나타나",
    "engVerse": "For the grace of God has appeared that offers salvation to all people.",
    "pattern": "the [은혜] has appeared that offers [구원] to all people (모든 사람에게 구원을 주시는)",
    "meaning": "모든 사람에게 구원의 길을 열어 보이는 하나님의 은혜가 이미 환히 나타났다",
    "explanation": "해가 떠오르듯 나타났다는 'has appeared(에피파네스)'와 선행사 'the grace'를 수식하는 관계절 'that offers salvation to all people'이 보편적 복음을 선포합니다.",
    "exampleSentence": "Morning light has appeared that brings fresh mercy to every corner of our weary world.",
    "exampleMeaning": "지친 세상의 모든 구석에 새 자비를 건네는 아침 빛이 이미 환히 떠올랐다.",
    "keyWords": [
      {
        "word": "grace of God",
        "meaning": "하나님의 값없는 은혜"
      },
      {
        "word": "has appeared",
        "meaning": "분명히 나타났도다"
      },
      {
        "word": "offer salvation",
        "meaning": "구원을 베풀어 내밀다"
      }
    ]
  },
  {
    "id": "pat_v_263",
    "ref": "스바냐 3:20",
    "korVerse": "내가 그 때에 너희를 이끌고 그 때에 너희를 모을지라 내가 너희 목전에서 너희 사로잡힘을 돌이킬 때에 너희로 천하 만민 중에서 명성과 칭찬을 얻게 하리라 나 여호와의 말이니라",
    "engVerse": "At that time I will gather you; at that time I will bring you home.",
    "pattern": "At that time I will [모으심]; at that time I will [집으로 이끄심]",
    "meaning": "정하신 바로 그 때에 흩어진 너희를 내가 불러 모으고 마침내 본향 집으로 데려오리라",
    "explanation": "'At that time'의 반복 리듬과 'bring you home(고향과 아버지 집으로 데려와 쉬게 함)'이 방황과 포로의 시간이 끝날 약속의 날을 따뜻하게 그립니다.",
    "exampleSentence": "At the right hour God will gather scattered pieces of hope and bring weary hearts home.",
    "exampleMeaning": "알맞은 때에 하나님은 흩어진 소망 조각들을 모으시고 지친 영혼을 집으로 이끄실 것이다.",
    "keyWords": [
      {
        "word": "at that time",
        "meaning": "정하신 바로 그 때에"
      },
      {
        "word": "gather",
        "meaning": "흩어진 자를 다시 모으다"
      },
      {
        "word": "bring ~ home",
        "meaning": "집과 품으로 데려오다"
      }
    ]
  },
  {
    "id": "pat_v_264",
    "ref": "전도서 7:14",
    "korVerse": "형통한 날에는 기뻐하고 곤고한 날에는 생각하라 하나님이 이 두가지를 병행하게 하사 사람으로 그 장래 일을 능히 헤아려 알지 못하게 하셨느니라",
    "engVerse": "When times are good, be happy; but when times are bad, consider this: God has made the one as well as the other.",
    "pattern": "When times are [좋음], [기뻐함]; when times are [곤고함], [깊이 생각함]",
    "meaning": "형통할 때는 기뻐하고, 곤고한 날에는 하나님이 이 둘을 나란히 두셨음을 깊이 생각하라",
    "explanation": "'made the one as well as the other(형통함뿐만 아니라 곤고함까지도 함께 지으심)'를 통해 인생의 맑은 날과 흐린 날 모두 창조주 손안에 있음을 깨우칩니다.",
    "exampleSentence": "When days run smoothly, celebrate humbly; when rains arrive, remember God holds both seasons.",
    "exampleMeaning": "날들이 순조로울 땐 겸손히 기뻐하고, 비가 올 땐 하나님이 두 계절 모두 쥐심을 기억하라.",
    "keyWords": [
      {
        "word": "times are good / bad",
        "meaning": "형통한 날 / 곤고한 날"
      },
      {
        "word": "consider this",
        "meaning": "이것을 깊이 생각하라"
      },
      {
        "word": "one as well as the other",
        "meaning": "이 두 가지를 병행하여 함께"
      }
    ]
  },
  {
    "id": "pat_v_265",
    "ref": "베드로전서 1:3",
    "korVerse": "찬송하리로다 우리 주 예수 그리스도의 아버지 하나님이 그 많으신 긍휼대로 예수 그리스도의 죽은 자 가운데서 부활하심으로 말미암아 우리를 거듭나게 하사 산 소망이 있게 하시며",
    "engVerse": "Praise be to the God and Father of our Lord Jesus Christ! In his great mercy he has given us new birth into a living hope through the resurrection of Jesus Christ from the dead.",
    "pattern": "In [풍성한 긍휼] he has given us [새 생명] into [산 소망] through [부활]",
    "meaning": "그 많으신 긍휼대로 예수님의 부활을 통해 우리를 거듭나게 하사 살아있는 소망을 주셨다",
    "explanation": "이유 'In his great mercy'와 수단 'through the resurrection', 그리고 목표 'into a living hope(시들지 않고 살아 움직이는 소망으로)'가 구원의 찬송을 이룹니다.",
    "exampleSentence": "In generous grace God breathes new courage into our hearts through the promise of Easter.",
    "exampleMeaning": "풍성하신 은혜 안에서 하나님은 부활 약속을 통해 우리 마음에 새 용기를 불어넣으신다.",
    "keyWords": [
      {
        "word": "new birth",
        "meaning": "거듭남, 새 출생"
      },
      {
        "word": "living hope",
        "meaning": "살아있는 산 소망"
      },
      {
        "word": "resurrection from the dead",
        "meaning": "죽은 자 가운데서 부활하심"
      }
    ]
  },
  {
    "id": "pat_v_266",
    "ref": "신명기 7:9",
    "korVerse": "그런즉 너는 알라 오직 네 하나님 여호와는 하나님이시요 신실하신 하나님이시라 그를 사랑하고 그 계명을 지키는 자에게는 천 대까지 그 언약을 이행하시며 인애를 베푸시되",
    "engVerse": "Know therefore that the Lord your God is God; he is the faithful God, keeping his covenant of love to a thousand generations of those who love him and keep his commandments.",
    "pattern": "keeping his covenant of [사랑] to [천 대] of those who [사랑하고 지키는 자]",
    "meaning": "주를 사랑하고 계명을 지키는 자에게는 천 대에 이르기까지 사랑의 언약을 신실히 지키신다",
    "explanation": "'the faithful God(신실하신 하나님)'이라는 이름과 'to a thousand generations(대대로 끝없이)' 표현이 변덕 없는 언약적 신의를 노래합니다.",
    "exampleSentence": "A trustworthy Father keeps His promises across generations to those who walk in love.",
    "exampleMeaning": "신실하신 아버지는 사랑 가운데 걷는 이들에게 세대를 넘어 약속을 지켜 주신다.",
    "keyWords": [
      {
        "word": "know therefore",
        "meaning": "그런즉 분명히 알라"
      },
      {
        "word": "faithful God",
        "meaning": "신실하신 하나님"
      },
      {
        "word": "covenant of love",
        "meaning": "사랑과 인애의 언약"
      }
    ]
  },
  {
    "id": "pat_v_267",
    "ref": "마태복음 26:41",
    "korVerse": "시험에 들지 않게 깨어 있어 기도하라 마음에는 원이로되 육신이 약하도다 하시고",
    "engVerse": "Watch and pray so that you will not fall into temptation. The spirit is willing, but the flesh is weak.",
    "pattern": "[동사1] and [동사2] so that you will not [유혹 빠짐]. The [마음] is willing, but [육신] is weak",
    "meaning": "시험에 들지 않게 깨어 기도하라. 마음에는 원이지만 육신은 연약하기 때문이다",
    "explanation": "'so that you will not fall into temptation(시험의 함정에 빠지지 않도록)'과 대비절 'spirit is willing vs flesh is weak'이 겟세마네의 진실한 자기 인식을 짚어줍니다.",
    "exampleSentence": "Stay alert and pray honestly so that you do not drift into hasty resentment when tired.",
    "exampleMeaning": "피곤할 때 성급한 원망으로 흘러가지 않도록 깨어 정직하게 기도하라.",
    "keyWords": [
      {
        "word": "watch and pray",
        "meaning": "깨어 있어 기도하다"
      },
      {
        "word": "fall into temptation",
        "meaning": "시험에 빠져 들다"
      },
      {
        "word": "willing / weak",
        "meaning": "원하는 / 연약한"
      }
    ]
  },
  {
    "id": "pat_v_268",
    "ref": "시편 25:4",
    "korVerse": "여호와여 주의 도를 내게 보이시고 주의 길을 내게 가르치소서",
    "engVerse": "Show me your ways, Lord, teach me your paths.",
    "pattern": "Show me [주의 도], teach me [주의 길] (주의 도를 보이시고 길을 가르치소서)",
    "meaning": "주여 제게 주님이 걸어가시는 도를 보여 주시고 제가 가야 할 주의 길을 가르쳐 주소서",
    "explanation": "짧고 절제된 두 간구 'Show me ~ / teach me ~' 속에 내 고집대로 길을 고집하지 않고 겸손히 제자처럼 배우려는 순종의 자세가 담겨 있습니다.",
    "exampleSentence": "Show me what is honest in this choice, Lord, and teach me the patient way of grace.",
    "exampleMeaning": "주여 이 선택에서 정직한 길을 보여 주시고, 은혜의 인내하는 길을 가르쳐 주소서.",
    "keyWords": [
      {
        "word": "Show me",
        "meaning": "내게 분명히 보여 주소서"
      },
      {
        "word": "your ways / paths",
        "meaning": "주의 도 / 주님의 길"
      },
      {
        "word": "teach me",
        "meaning": "친히 가르쳐 인도하소서"
      }
    ]
  },
  {
    "id": "pat_v_269",
    "ref": "로마서 3:23",
    "korVerse": "모든 사람이 죄를 범하였으매 하나님의 영광에 이르지 못하더니",
    "engVerse": "For all have sinned and fall short of the glory of God.",
    "pattern": "all have [죄] and fall short of [하나님의 영광] (하나님 영광에 이르지 못하더니)",
    "meaning": "예외 없이 모든 사람이 죄를 지어 하나님의 영광스러운 기준에 미치지 못했다",
    "explanation": "'fall short of(과녁이나 목표 기준에 모자라 닿지 못함)'는 화살이 과녁에 못 미쳐 떨어지는 그림으로 인간의 도덕적 한계와 복음의 필요성을 일깨웁니다.",
    "exampleSentence": "All of us sometimes fall short of patient perfection, which is why we daily need mercy.",
    "exampleMeaning": "우리 모두 때로 완전함에 미치지 못하기에, 매일 주님의 자비가 절실히 필요하다.",
    "keyWords": [
      {
        "word": "all have sinned",
        "meaning": "모든 사람이 죄를 범했다"
      },
      {
        "word": "fall short of",
        "meaning": "기준에 미치지 못하고 모자라다"
      },
      {
        "word": "glory of God",
        "meaning": "하나님의 영광"
      }
    ]
  },
  {
    "id": "pat_v_270",
    "ref": "이사야 44:22",
    "korVerse": "내가 네 허물을 빽빽한 구름의 사라짐 같이, 네 죄를 안개의 사라짐 같이 도말하였으니 너는 내게로 돌아오라 내가 너를 구속하였음이니라",
    "engVerse": "I have swept away your offenses like a cloud, your sins like the morning mist. Return to me, for I have redeemed you.",
    "pattern": "I have swept away [허물] like [구름]... Return to me, for [구속 완료]",
    "meaning": "내가 네 죄를 짙은 구름과 아침 안개 걷히듯 흔적 없이 쓸어 버렸으니 내게 돌아오라",
    "explanation": "'swept away ~ like a cloud / morning mist'로 완전한 사죄를 먼저 선언한 뒤에야 'Return to me(돌아오라)'를 부르시는 용서의 복음 순서를 보여줍니다.",
    "exampleSentence": "Christ has cleared old guilt like morning fog before sunlight; come home with quiet relief.",
    "exampleMeaning": "그리스도께서 햇빛 앞의 아침 안개처럼 옛 죄책을 걷어 내셨으니, 평안히 집으로 돌아오라.",
    "keyWords": [
      {
        "word": "sweep away",
        "meaning": "깨끗이 쓸어 도말하다"
      },
      {
        "word": "morning mist",
        "meaning": "아침 안개"
      },
      {
        "word": "return to me",
        "meaning": "내게로 돌이켜 돌아오라"
      }
    ]
  },
  {
    "id": "pat_v_271",
    "ref": "잠언 16:24",
    "korVerse": "선한 말은 꿀송이 같아서 마음에 달고 뼈에 양약이 되느니라",
    "engVerse": "Gracious words are a honeycomb, sweet to the soul and healing to the bones.",
    "pattern": "[선한 말] are [꿀송이], sweet to [영혼] and healing to [육신]",
    "meaning": "은혜롭고 다정한 말은 꿀송이 같아서 영혼에는 달콤하고 뼈에는 치유하는 양약이 된다",
    "explanation": "'sweet to the soul and healing to the bones' 두 형용사구가 따뜻한 격려의 말이 마음의 위로와 육체의 기력을 동시에 살림을 감각적으로 노래합니다.",
    "exampleSentence": "Thoughtful encouragement is warm tea on a cold evening, calming to the mind and heart.",
    "exampleMeaning": "사려 깊은 격려는 추운 저녁의 따뜻한 차 같아서 마음과 영혼을 잔잔히 녹여 준다.",
    "keyWords": [
      {
        "word": "gracious words",
        "meaning": "선하고 은혜로운 말"
      },
      {
        "word": "honeycomb",
        "meaning": "달콤한 꿀송이"
      },
      {
        "word": "healing to the bones",
        "meaning": "뼈에 양약(치유)이 되는"
      }
    ]
  },
  {
    "id": "pat_v_272",
    "ref": "요한일서 3:1",
    "korVerse": "보라 아버지께서 어떠한 사랑을 우리에게 주사 하나님의 자녀라 일컬음을 얻게 하셨는고 우리가 그러하도다 그러므로 세상이 우리를 알지 못함은 그를 알지 못함이니라",
    "engVerse": "See what great love the Father has lavished on us, that we should be called children of God! And that is what we are!",
    "pattern": "See what great [사랑] [아버지] has lavished on us, that we should be called [자녀]",
    "meaning": "우리가 하나님의 자녀라 불릴 만큼 아버지께서 얼마나 큰 사랑을 아낌없이 부으셨는지 보라!",
    "explanation": "감탄 'See what great love ~'와 호화롭게 쏟아 붓는다는 동사 'lavish on(아낌없이 넘치게 부어 주다)'이 하나님의 자녀 된 복의 크기를 경탄으로 노래합니다.",
    "exampleSentence": "Pause to see what tender mercy Christ has lavished on us, calling weary strangers friends.",
    "exampleMeaning": "지친 나그네들을 벗이라 부르며 그리스도가 부으신 다정한 자비가 얼마나 큰지 바라보라.",
    "keyWords": [
      {
        "word": "lavish ~ on",
        "meaning": "~을 아낌없이 듬뿍 쏟아 붓다"
      },
      {
        "word": "be called ~",
        "meaning": "~라고 일컬음을 받다"
      },
      {
        "word": "And that is what we are",
        "meaning": "우리가 참으로 그러하도다"
      }
    ]
  },
  {
    "id": "pat_v_273",
    "ref": "창세기 15:6",
    "korVerse": "아브람이 여호와를 믿으니 여호와께서 이를 그의 의로 여기시고",
    "engVerse": "Abram believed the Lord, and he credited it to him as righteousness.",
    "pattern": "[주어] believed [하나님], and he credited it to him as [의로움] (그의 의로 여기시고)",
    "meaning": "아브람이 여호와의 약속을 그대로 믿으니 하나님께서 그 믿음을 그의 의로움으로 셈해 주셨다",
    "explanation": "장부에 계산해 넣어 준다는 회계 동사 'credit ~ to him as(무엇으로 인정해 간주하다)'를 통해 이신칭의(믿음으로 의롭다 함)의 구약 뿌리를 보여줍니다.",
    "exampleSentence": "A child trusts her father's simple promise, and he counts that trust as deepest honor.",
    "exampleMeaning": "아이가 아버지의 소박한 약속을 온전히 믿으니, 아버지는 그 신뢰를 가장 귀하게 여긴다.",
    "keyWords": [
      {
        "word": "believed the Lord",
        "meaning": "여호와의 말씀을 신뢰하다"
      },
      {
        "word": "credit ~ as ...",
        "meaning": "~을 …로 여기고 인정하다"
      },
      {
        "word": "righteousness",
        "meaning": "의, 바른 관계"
      }
    ]
  },
  {
    "id": "pat_v_274",
    "ref": "요한복음 15:12",
    "korVerse": "내 계명은 곧 내가 너희를 사랑한 것 같이 너희도 서로 사랑하라 하는 이것이니라",
    "engVerse": "My command is this: Love each other as I have loved you.",
    "pattern": "My command is this: [명령] as I have loved you (내가 사랑한 것 같이 서로 사랑하라)",
    "meaning": "나의 계명은 바로 이것이니, 내가 너희를 사랑한 것처럼 너희도 서로 사랑하라는 것이다",
    "explanation": "'My command is this:' 콜론 강조로 단 하나의 핵심 계명을 가리킨 뒤, 'as I have loved you'라는 예수님 자신의 십자가 본보기를 기준으로 제시합니다.",
    "exampleSentence": "Here is a gentle rule for today: listen to family members as patiently as Christ hears you.",
    "exampleMeaning": "오늘의 온유한 규칙은 이것이다: 그리스도께서 내 기도를 들으시듯 가족 말을 인내로 들어주라.",
    "keyWords": [
      {
        "word": "command",
        "meaning": "계명, 주님의 명령"
      },
      {
        "word": "love each other",
        "meaning": "서로 사랑하다"
      },
      {
        "word": "as I have loved you",
        "meaning": "내가 너희를 먼저 사랑한 것 같이"
      }
    ]
  },
  {
    "id": "pat_v_275",
    "ref": "시편 40:1",
    "korVerse": "내가 여호와를 기다리고 기다렸더니 귀를 기울이사 나의 부르짖음을 들으셨도다",
    "engVerse": "I waited patiently for the Lord; he turned to me and heard my cry.",
    "pattern": "I waited patiently for [대상]; he turned to me and heard [간구] (기다리고 기다렸더니)",
    "meaning": "내가 참고 인내하며 여호와를 기다렸더니 그분이 몸을 돌려 내 부르짖음을 들어주셨다",
    "explanation": "부사 'patiently(원어 '기다리고 또 기다렸다' 강조)'와 다정한 동작 'turned to me(내 쪽으로 몸을 숙여 기울이시다)'가 응답을 기다리는 성도를 위로합니다.",
    "exampleSentence": "We waited patiently through silent weeks; God turned toward us and opened an unexpected door.",
    "exampleMeaning": "침묵 같은 몇 주를 인내로 기다렸더니, 주께서 우리에게 몸을 돌이켜 뜻밖의 문을 여셨다.",
    "keyWords": [
      {
        "word": "wait patiently for",
        "meaning": "인내하며 간절히 기다리다"
      },
      {
        "word": "turn to",
        "meaning": "~에게 귀와 몸을 기울이다"
      },
      {
        "word": "heard my cry",
        "meaning": "나의 부르짖음을 들으셨다"
      }
    ]
  },
  {
    "id": "pat_v_276",
    "ref": "에베소서 5:16",
    "korVerse": "세월을 아끼라 때가 악하니라",
    "engVerse": "Making the most of every opportunity, because the days are evil.",
    "pattern": "Making the most of every [기회], because [이유] (세월을 아끼라 때가 악하니라)",
    "meaning": "시대가 어둡고 악하기 때문에 주어지는 모든 기회와 시간을 값지게 건져 활용하라",
    "explanation": "분사 관용구 'Make the most of(주어진 기회를 남김없이 최선으로 쓰다, 원래는 '값을 치러 속량하다')'가 흘러가는 세월을 영적 기회로 붙드는 지혜를 줍니다.",
    "exampleSentence": "Make the most of brief family dinners, because seasons of growing together fly quickly.",
    "exampleMeaning": "함께 자라는 시절은 금방 지나가니, 짧은 가족 식사 시간조차 귀하게 붙들어 누리라.",
    "keyWords": [
      {
        "word": "make the most of",
        "meaning": "최대한 값지게 활용하다(아끼다)"
      },
      {
        "word": "every opportunity",
        "meaning": "모든 기회, 주어진 세월"
      },
      {
        "word": "days are evil",
        "meaning": "때가 악하다"
      }
    ]
  },
  {
    "id": "pat_v_277",
    "ref": "스가랴 9:9",
    "korVerse": "시온의 딸아 크게 기뻐할지어다 예루살렘의 딸아 즐거이 부를지어다 보라 네 왕이 네게 임하나니 그는 공의로우며 구원을 베풀며 겸손하여서 나귀를 타나니 나귀의 작은 것 곧 나귀새끼니라",
    "engVerse": "Rejoice greatly, Daughter Zion! Shout, Daughter Jerusalem! See, your king comes to you, righteous and victorious, lowly and riding on a donkey.",
    "pattern": "See, [왕] comes to you, [성품1] and [성품2], [겸손한 모습] (겸손해 나귀를 타나니)",
    "meaning": "보라 네 왕이 공의와 구원을 지니시되 겸손하여 어린 나귀를 타고 네게 오신다",
    "explanation": "장엄한 환호('Rejoice / Shout') 뒤에 왕이 'riding on a donkey(전쟁 말 대신 겸손한 나귀)'를 타고 오시는 반전 묘사로 평화의 왕 예수님을 예언합니다.",
    "exampleSentence": "See, real strength arrives not with loud pride, but with humble gentleness and quiet courage.",
    "exampleMeaning": "보라, 참된 힘은 요란한 교만이 아니라 겸손한 온유함과 조용한 용기를 입고 찾아온다.",
    "keyWords": [
      {
        "word": "rejoice greatly",
        "meaning": "크게 기뻐하라"
      },
      {
        "word": "righteous and victorious",
        "meaning": "공의로우며 구원을 베푸는"
      },
      {
        "word": "lowly",
        "meaning": "낮고 겸손한"
      }
    ]
  },
  {
    "id": "pat_v_278",
    "ref": "아가 2:16",
    "korVerse": "나의 사랑하는 자는 내게 속하였고 나는 그에게 속하였구나 그가 백합화 가운데서 양떼를 먹이는구나",
    "engVerse": "My beloved is mine and I am his; he browses among the lilies.",
    "pattern": "[사랑하는 이] is mine and I am his (나는 그에게 속하였구나)",
    "meaning": "나의 사랑하는 주님은 온전히 내 것이요 나 또한 오직 그분께 속하였다",
    "explanation": "대칭 소유대명사 'mine / his'가 일방적 지배가 아니라 서로를 전적으로 아끼고 소속된 친밀한 언약의 사랑을 고백합니다.",
    "exampleSentence": "My faithful Shepherd is near me, and I belong peacefully to His gentle care.",
    "exampleMeaning": "신실하신 목자가 내 곁에 계시고, 나 역시 그 부드러운 돌보심 안에 평안히 속해 있다.",
    "keyWords": [
      {
        "word": "is mine / am his",
        "meaning": "내게 속했고 / 그에게 속했다"
      },
      {
        "word": "browse",
        "meaning": "돌보며 풀을 먹이다"
      },
      {
        "word": "among the lilies",
        "meaning": "백합화 가운데서"
      }
    ]
  },
  {
    "id": "pat_v_279",
    "ref": "히브리서 13:15",
    "korVerse": "이러므로 우리가 예수로 말미암아 항상 찬미의 제사를 하나님께 드리자 이는 그 이름을 증거하는 입술의 열매니라",
    "engVerse": "Through Jesus, therefore, let us continually offer to God a sacrifice of praise — the fruit of lips that openly profess his name.",
    "pattern": "let us continually offer [찬미의 제사] — the fruit of lips that [증거]",
    "meaning": "예수님을 통하여 그 이름을 담대히 고백하는 입술의 열매인 찬송 제사를 늘 드리자",
    "explanation": "부사 'continually(쉬지 않고 끊임없이)'와 동격 대시 '— the fruit of lips'가 신약 성도가 드리는 영적 제사가 짐승 피가 아니라 감사와 찬양임을 밝힙니다.",
    "exampleSentence": "Through gratitude, let us continually offer warm words of praise that uplift our home.",
    "exampleMeaning": "감사를 통해 가정을 세우는 따뜻한 찬양과 격려의 입술 열매를 끊임없이 드리자.",
    "keyWords": [
      {
        "word": "continually",
        "meaning": "항상 끊임없이"
      },
      {
        "word": "sacrifice of praise",
        "meaning": "찬미의 제사"
      },
      {
        "word": "openly profess",
        "meaning": "담대히 증거하고 고백하다"
      }
    ]
  },
  {
    "id": "pat_v_280",
    "ref": "출애굽기 19:5",
    "korVerse": "세계가 다 내게 속하였나니 너희가 내 말을 잘 듣고 내 언약을 지키면 너희는 열국 중에서 내 소유가 되겠고",
    "engVerse": "Now if you obey me fully and keep my covenant, then out of all nations you will be my treasured possession.",
    "pattern": "if you [순종] and [언약 지킴], then out of [열국] you will be my [보배]",
    "meaning": "내 말을 잘 듣고 언약을 지키면 열국 중에서 너희가 나의 가장 귀한 보물 소유가 되리라",
    "explanation": "비교 전치사구 'out of all nations(모든 민족들 가운데 구별하여)'와 은유 명사 'treasured possession(왕의 개인 보물 창고 보석)'이 성도의 존귀한 가치를 노래합니다.",
    "exampleSentence": "If we treasure truth in everyday choices, we grow to reflect God's cherished gentleness.",
    "exampleMeaning": "일상 선택 속에서 진리를 귀히 여긴다면 우리는 하나님이 아끼시는 온유함을 닮아간다.",
    "keyWords": [
      {
        "word": "obey ~ fully",
        "meaning": "말을 잘 듣고 온전히 순종하다"
      },
      {
        "word": "keep ~ covenant",
        "meaning": "언약을 지키다"
      },
      {
        "word": "treasured possession",
        "meaning": "가장 소중히 아끼는 소유(보물)"
      }
    ]
  },
  {
    "id": "pat_v_281",
    "ref": "누가복음 2:14",
    "korVerse": "지극히 높은 곳에서는 하나님께 영광이요 땅에서는 기뻐하심을 입은 사람들 중에 평화로다 하니라",
    "engVerse": "Glory to God in the highest heaven, and on earth peace to those on whom his favor rests.",
    "pattern": "Glory to [하나님] in [지극히 높은 곳], and on earth peace to [기뻐하시는 자]",
    "meaning": "가장 높은 하늘에서는 하나님께 영광, 땅에서는 주님이 기뻐하시는 사람들 가운데 평화로다",
    "explanation": "하늘('in the highest heaven')과 땅('on earth'), 영광('Glory')과 평화('peace')의 장엄한 대구법 속에 천사들의 성탄 찬양이 울려 퍼집니다.",
    "exampleSentence": "Gratitude to God in every morning prayer, and gentle peace across every weary heart on earth.",
    "exampleMeaning": "매일 아침 기도로 하나님께 감사를, 이 땅의 지친 모든 심령 위에는 온유한 평화를!",
    "keyWords": [
      {
        "word": "highest heaven",
        "meaning": "지극히 높은 하늘"
      },
      {
        "word": "on earth peace",
        "meaning": "땅 위에서의 참된 평화"
      },
      {
        "word": "his favor rests",
        "meaning": "주님의 기뻐하심(은총)이 머물다"
      }
    ]
  },
  {
    "id": "pat_v_282",
    "ref": "시편 73:26",
    "korVerse": "내 육체와 마음은 쇠잔하나 하나님은 내 마음의 반석이시요 영원한 분깃이시라",
    "engVerse": "My flesh and my heart may fail, but God is the strength of my heart and my portion forever.",
    "pattern": "[내 육체와 마음] may fail, but [하나님] is [반석과 영원한 분깃]",
    "meaning": "내 육신과 기력은 약해져 무너질지라도, 하나님은 내 마음의 반석이시요 영원한 분깃이시다",
    "explanation": "양보 조동사 'may fail(쇠잔하고 기력이 다할 수도 있으나)' 뒤에 'strength of my heart / portion forever'가 서서 육신의 한계를 넘는 영원한 기업을 찬양합니다.",
    "exampleSentence": "My energy and focus may fade by evening, yet Christ remains the anchor of my heart forever.",
    "exampleMeaning": "저녁 무렵 내 기력과 집중력은 사그라들어도, 그리스도는 영원히 내 마음의 닻으로 계신다.",
    "keyWords": [
      {
        "word": "flesh and heart",
        "meaning": "내 육체와 마음"
      },
      {
        "word": "fail",
        "meaning": "기력이 다해 쇠잔해지다"
      },
      {
        "word": "portion forever",
        "meaning": "영원한 나의 기업(분깃)"
      }
    ]
  },
  {
    "id": "pat_v_283",
    "ref": "고린도전서 16:14",
    "korVerse": "너희 모든 일을 사랑으로 행하라",
    "engVerse": "Do everything in love.",
    "pattern": "Do everything in [핵심 태도] (너희 모든 일을 사랑으로 행하라)",
    "meaning": "작은 말 한마디부터 큰 사역까지 모든 일을 사랑이라는 토대 안에서 행하라",
    "explanation": "단 4단어로 된 초간결 명령문이지만, 전치사 'in love'가 단순히 감정을 넘어 성도의 모든 행동이 숨 쉬고 움직여야 할 유일한 환경임을 요약합니다.",
    "exampleSentence": "Speak, work, correct, and rest today — do everything in patient love.",
    "exampleMeaning": "오늘 말하고 일하며 권면하고 쉬는 모든 순간 — 모든 일을 오래 참는 사랑으로 행하라.",
    "keyWords": [
      {
        "word": "everything",
        "meaning": "작고 큰 모든 일"
      },
      {
        "word": "in love",
        "meaning": "사랑 안에서, 사랑의 동기로"
      }
    ]
  },
  {
    "id": "pat_v_284",
    "ref": "이사야 55:6",
    "korVerse": "너희는 여호와를 만날 만한 때에 찾으라 가까이 계실 때에 그를 부르라",
    "engVerse": "Seek the Lord while he may be found; call on him while he is near.",
    "pattern": "Seek [주님] while he may be found; call on him while he is near (만날 만한 때에)",
    "meaning": "주님을 만날 수 있는 은혜의 때가 열려 있을 때 찾고, 가까이 계실 때 지체 없이 부르라",
    "explanation": "시간 접속사 'while(~하는 동안에, 기회가 아직 열려 있을 때)'을 두 번 반복해 내일로 미루지 말고 바로 오늘 은혜의 문으로 들어오도록 촉구합니다.",
    "exampleSentence": "Cherish family conversations while hearts are open; say 'thank you' while loved ones are near.",
    "exampleMeaning": "마음이 열려 있을 때 가족과의 대화를 아끼고, 사랑하는 이가 곁에 있을 때 고맙다고 말하라.",
    "keyWords": [
      {
        "word": "while he may be found",
        "meaning": "만날 수 있는 기회의 때에"
      },
      {
        "word": "call on him",
        "meaning": "주의 이름을 부르다"
      },
      {
        "word": "near",
        "meaning": "가까이 계시는"
      }
    ]
  },
  {
    "id": "pat_v_285",
    "ref": "잠언 3:1-2",
    "korVerse": "내 아들아 나의 법을 잊어버리지 말고 네 마음으로 나의 명령을 지키라 그리하면 그것이 너로 장수하여 많은 해를 누리게 하며 평강을 더하게 하리라",
    "engVerse": "My son, do not forget my teaching, but keep my commands in your heart, for they will prolong your life many years and bring you peace and prosperity.",
    "pattern": "keep [명령] in your heart, for they will [약속1] and bring you [약속2]",
    "meaning": "주의 계명을 마음 중심에 간직해 지키라, 그리하면 생명의 날과 평강을 더하여 주리라",
    "explanation": "장소 'in your heart'에 말씀을 간직하라는 권면과 동사 'prolong(연장해 풍성히 넓히다)'이 어우러져 순종하는 자에게 주어지는 평강의 삶을 약속합니다.",
    "exampleSentence": "Keep wise gratitude close to your heart, for it will guard calm days and sweeten sleep.",
    "exampleMeaning": "지혜로운 감사를 마음 가까이 품으라, 그것이 평온한 날과 단잠을 지켜 줄 것이다.",
    "keyWords": [
      {
        "word": "keep ~ in your heart",
        "meaning": "마음 깊이 간직해 지키다"
      },
      {
        "word": "prolong",
        "meaning": "길게 늘이다, 풍성히 더하다"
      },
      {
        "word": "peace and prosperity",
        "meaning": "평강과 형통의 복"
      }
    ]
  },
  {
    "id": "pat_v_286",
    "ref": "요한이서 1:6",
    "korVerse": "또 사랑은 이것이니 우리가 그 계명을 좇아 행하는 것이요 계명은 이것이니 너희가 처음부터 들은 바와 같이 그 가운데서 행하라 하심이라",
    "engVerse": "And this is love: that we walk in obedience to his commands. As you have heard from the beginning, his command is that you walk in love.",
    "pattern": "this is [사랑]: that we walk in [순종]... walk in [사랑]",
    "meaning": "참된 사랑이란 바로 그분의 계명을 따라 행하는 것이요, 그 계명은 사랑 안에서 걷는 것이다",
    "explanation": "콜론과 명사절 'that we walk in obedience to ~'이 연결되어, 사랑과 순종이 서로 대립하는 개념이 아니라 같은 길을 걷는('walk in') 동반자임을 보여줍니다.",
    "exampleSentence": "True maturity is simply this: that we walk daily in patient honesty and forgiving warmth.",
    "exampleMeaning": "참된 성숙은 다름 아닌 이것이니, 매일 인내하는 정직과 용서의 온기 속에서 걷는 것이다.",
    "keyWords": [
      {
        "word": "this is love",
        "meaning": "사랑의 본질은 바로 이것이니"
      },
      {
        "word": "walk in obedience",
        "meaning": "순종을 따라 행하다"
      },
      {
        "word": "from the beginning",
        "meaning": "처음부터 들은 바와 같이"
      }
    ]
  },
  {
    "id": "pat_v_287",
    "ref": "여호수아 3:5",
    "korVerse": "여호수아가 또 백성에게 이르되 너희는 스스로 성결케 하라 여호와께서 내일 너희 가운데 기사를 행하시리라",
    "engVerse": "Joshua told the people, \"Consecrate yourselves, for tomorrow the Lord will do amazing things among you.\"",
    "pattern": "[준비 명령], for tomorrow [주님] will do [놀라운 일] among you",
    "meaning": "너희 자신을 거룩하게 구별해 준비하라, 내일 주께서 너희 가운데 기이한 일을 행하시리라",
    "explanation": "동사 'Consecrate yourselves(마음과 몸을 성결히 씻어 주님께 드림)' 뒤에 미래 약속 'tomorrow ~ amazing things'이 놓여, 기적 앞의 영적 준비를 일깨웁니다.",
    "exampleSentence": "Quiet your restless thoughts tonight, for tomorrow God can unfold unexpected grace ahead.",
    "exampleMeaning": "오늘 밤 분주한 생각을 정돈하고 거룩히 예비하라, 내일 주께서 뜻밖의 은혜를 여실 수 있다.",
    "keyWords": [
      {
        "word": "consecrate yourselves",
        "meaning": "스스로를 거룩히 성결케 하다"
      },
      {
        "word": "amazing things",
        "meaning": "기이한 일, 놀라운 기사"
      },
      {
        "word": "among you",
        "meaning": "너희 가운데서"
      }
    ]
  },
  {
    "id": "pat_v_288",
    "ref": "마태복음 7:12",
    "korVerse": "그러므로 무엇이든지 남에게 대접을 받고자 하는대로 너희도 남을 대접하라 이것이 율법이요 선지자니라",
    "engVerse": "So in everything, do to others what you would have them do to you, for this sums up the Law and the Prophets.",
    "pattern": "do to [이웃] what you would have them do to [나] (대접받고자 하는 대로 대접하라)",
    "meaning": "무슨 일에서든 남이 내게 해주기를 바라는 그대로 네가 먼저 남에게 행하라",
    "explanation": "사역 과거가정 'what you would have them do to you(남이 네게 해 주었으면 하고 바라는 것)'와 'sums up(총괄해 요약하다)'이 산상수훈 황금률을 이룹니다.",
    "exampleSentence": "Speak to others the gentle patience you would have them speak to you on a hard day.",
    "exampleMeaning": "네가 지친 날 남들에게 듣고 싶은 바로 그 온유한 인내의 말을 오늘 남에게 먼저 건네라.",
    "keyWords": [
      {
        "word": "in everything",
        "meaning": "모든 일에서, 범사에"
      },
      {
        "word": "would have ~ do",
        "meaning": "~가 해주기를 바라다"
      },
      {
        "word": "sum up",
        "meaning": "핵심을 한데 모아 요약하다"
      }
    ]
  },
  {
    "id": "pat_v_289",
    "ref": "시편 92:1",
    "korVerse": "지존자여 십현금과 비파와 수금의 정숙한 소리로 여호와께 감사하며 주의 이름을 찬양하며 아침에 주의 인자하심을 나타내며 밤마다 주의 성실하심을 베풂이 좋으니이다",
    "engVerse": "It is good to praise the Lord and make music to your name, O Most High.",
    "pattern": "It is good to [찬양1] and [찬양2] to your name (여호와께 감사하며 찬양함이 좋으니이다)",
    "meaning": "지존하신 주님께 감사를 올려 드리고 주의 이름을 노래하며 찬양하는 것이 참 선하고 좋다",
    "explanation": "가주어 구문 'It is good to ~'가 찬양을 억지 의무가 아닌 영혼에 가장 선하고 기쁜 안식일의 선물로 초대하며, 호격 'O Most High(지존자여)'로 높입니다.",
    "exampleSentence": "It is good to begin the morning with thanksgiving and end the evening with peaceful songs.",
    "exampleMeaning": "감사함으로 아침을 열고 평안한 찬양으로 저녁을 닫는 것이 참 선하고 복되도다.",
    "keyWords": [
      {
        "word": "It is good to ~",
        "meaning": "~하는 것이 참 좋고 선하다"
      },
      {
        "word": "make music to",
        "meaning": "악기와 노래로 주를 찬양하다"
      },
      {
        "word": "Most High",
        "meaning": "지존하신 분"
      }
    ]
  },
  {
    "id": "pat_v_290",
    "ref": "고린도후서 1:3-4",
    "korVerse": "찬송하리로다 그는 우리 주 예수 그리스도의 하나님이시요 자비의 아버지시요 모든 위로의 하나님이시며 우리의 모든 환난 중에서 우리를 위로하사 우리로 하여금 하나님께 받는 위로로써 모든 환난 중에 있는 자들을 능히 위로하게 하시는 이시로다",
    "engVerse": "Praise be to the God and Father of our Lord Jesus Christ, the Father of compassion and the God of all comfort, who comforts us in all our troubles.",
    "pattern": "[하나님] of all comfort, who comforts us in all our troubles (모든 위로의 하나님)",
    "meaning": "우리의 모든 환난 한가운데서 우리를 친히 위로하시는 자비의 아버지, 모든 위로의 하나님",
    "explanation": "전치사구 'of compassion / of all comfort'와 관계절 'who comforts us in all our troubles(환난 중 우리를 위로하사 남까지 위로하게 하심)'가 고통의 의미를 바꿉니다.",
    "exampleSentence": "Praise the Father of quiet comfort, who stays beside us in every lonely grief.",
    "exampleMeaning": "모든 외로운 슬픔의 자리마다 우리 곁에 머물며 위로하시는 자비의 아버지를 찬양하라.",
    "keyWords": [
      {
        "word": "Father of compassion",
        "meaning": "자비(긍휼)의 아버지"
      },
      {
        "word": "God of all comfort",
        "meaning": "모든 위로의 하나님"
      },
      {
        "word": "troubles",
        "meaning": "모든 환난과 고통"
      }
    ]
  },
  {
    "id": "pat_v_291",
    "ref": "오바댜 1:21",
    "korVerse": "구원자들이 시온 산에 올라와서 에서의 산을 심판하리니 나라가 여호와께 속하리라",
    "engVerse": "And the kingdom will be the Lord's.",
    "pattern": "And the [주권/나라] will be [여호와 소유] (나라가 여호와께 속하리라)",
    "meaning": "세상의 모든 교만과 권세가 무너진 끝에서, 결국 나라는 영원히 여호와께 속하게 되리라",
    "explanation": "소유격 보어 'the Lord's(여호와의 것)'를 쓴 짧은 종결 선언이, 인간 권력이 영원해 보이는 세상 속에서도 역사의 최종 주권이 하나님께 있음을 못 박습니다.",
    "exampleSentence": "Even when noisy conflicts rise, every tomorrow in history still remains the Lord's.",
    "exampleMeaning": "요란한 갈등이 치솟을 때에도 역사의 모든 내일은 여전히 여호와께 속한 것이다.",
    "keyWords": [
      {
        "word": "kingdom",
        "meaning": "나라, 왕권과 통치"
      },
      {
        "word": "will be",
        "meaning": "마침내 ~이 될 것이다"
      },
      {
        "word": "the Lord's",
        "meaning": "여호와께 속한 것 (소유격)"
      }
    ]
  },
  {
    "id": "pat_v_292",
    "ref": "잠언 11:25",
    "korVerse": "구제를 좋아하는 자는 풍족하여질 것이요 남을 윤택하게 하는 자는 윤택하여지리라",
    "engVerse": "A generous person will prosper; whoever refreshes others will be refreshed.",
    "pattern": "whoever refreshes [이웃] will be refreshed (남을 윤택하게 하는 자는 윤택해지리라)",
    "meaning": "넉넉한 마음으로 남을 돕고 시원하게 적셔 주는 사람은 자신도 똑같이 채움을 받는다",
    "explanation": "능동 'refreshes others(남을 윤택하고 생기 있게 함)'와 수동 미래 'will be refreshed'를 동일 동사로 맞세워 나눔이 곧 영혼을 풍요케 하는 영적 법칙을 전합니다.",
    "exampleSentence": "Whoever listens gently to a lonely friend will leave the room refreshed inside.",
    "exampleMeaning": "외로운 벗의 이야기를 부드럽게 들어주는 사람은 결국 자기 마음도 윤택해져 돌아온다.",
    "keyWords": [
      {
        "word": "generous person",
        "meaning": "구제와 나눔을 좋아하는 넉넉한 자"
      },
      {
        "word": "prosper",
        "meaning": "풍족하고 번영하게 되다"
      },
      {
        "word": "refresh",
        "meaning": "윤택하게 적시고 생기를 주다"
      }
    ]
  },
  {
    "id": "pat_v_293",
    "ref": "요한계시록 22:13",
    "korVerse": "나는 알파와 오메가요 처음과 나중이요 시작과 끝이라",
    "engVerse": "I am the Alpha and the Omega, the First and the Last, the Beginning and the End.",
    "pattern": "I am [시작], [중간/전체], [끝] (나는 알파와 오메가, 처음과 나중이라)",
    "meaning": "나는 시작인 알파요 마침인 오메가이며, 역사의 처음과 나중, 시작과 끝이다",
    "explanation": "헬라어 첫 글자('Alpha')와 끝 글자('Omega')를 포함한 세 쌍의 대칭 명칭이 예수 그리스도께서 시간과 영원을 모두 감싸 안으신 분임을 선포합니다.",
    "exampleSentence": "Because Christ is the Beginning and the End, nothing in our story falls outside His hands.",
    "exampleMeaning": "그리스도께서 시작과 끝이시기에, 우리 인생 이야기 어느 부분도 그분 손 밖으로 빠지지 않는다.",
    "keyWords": [
      {
        "word": "Alpha and Omega",
        "meaning": "알파와 오메가 (처음과 끝 글자)"
      },
      {
        "word": "First and Last",
        "meaning": "처음과 나중"
      },
      {
        "word": "Beginning and End",
        "meaning": "시작과 끝"
      }
    ]
  },
  {
    "id": "pat_v_294",
    "ref": "사무엘하 7:22",
    "korVerse": "여호와 하나님이여 이러므로 주는 광대하시니 이는 우리 귀로 들은 대로는 주와 같은 이가 없고 주 외에는 참 신이 (없음)이니이다",
    "engVerse": "How great you are, Sovereign Lord! There is no one like you, and there is no God but you, as we have heard with our own ears.",
    "pattern": "How great you are, [주님]! There is no one like you (주와 같은 이가 없고)",
    "meaning": "주 여호와여 주는 얼마나 크신지요! 우리 귀로 들은 모든 것 가운데 주 같은 분이 없나이다",
    "explanation": "감탄문 'How great you are' 뒤에 'no one like you / no God but you'를 세워 다윗 언약을 베푸신 하나님의 비교 불가한 광대하심을 찬송합니다.",
    "exampleSentence": "How tender You are, Father! There is no comfort like Your presence when nights grow long.",
    "exampleMeaning": "아버지여 주는 얼마나 다정하신지요! 밤이 길어질 때 주의 임재 같은 위로가 없나이다.",
    "keyWords": [
      {
        "word": "How great you are",
        "meaning": "주는 얼마나 크고 광대하신지요"
      },
      {
        "word": "no God but you",
        "meaning": "주 외에는 참 신이 없음이라"
      },
      {
        "word": "with our own ears",
        "meaning": "우리 귀로 직접 들은 대로"
      }
    ]
  },
  {
    "id": "pat_v_295",
    "ref": "마가복음 12:30",
    "korVerse": "네 마음을 다하고 목숨을 다하고 뜻을 다하고 힘을 다하여 주 너의 하나님을 사랑하라 하신 것이요",
    "engVerse": "Love the Lord your God with all your heart and with all your soul and with all your mind and with all your strength.",
    "pattern": "Love [주 하나님] with all your [4가지 영역] (마음·목숨·뜻·힘을 다하여)",
    "meaning": "감정의 마음, 생명의 목숨, 이성의 뜻, 행동의 힘을 모두 모아 주 하나님을 사랑하라",
    "explanation": "감정(heart)·존재(soul)·지성(mind)·실천력(strength) 네 전치사구 'with all your ~'가 연결되어 삶의 어느 구석도 예외 없이 드리는 사랑을 요청합니다.",
    "exampleSentence": "Care for truth with all your mind and serve your neighbors with all your strength.",
    "exampleMeaning": "온 생각과 지성을 다해 진리를 사랑하고, 온 힘을 다하여 이웃을 섬기라.",
    "keyWords": [
      {
        "word": "heart / soul",
        "meaning": "마음 / 목숨과 영혼"
      },
      {
        "word": "mind",
        "meaning": "생각, 이성적인 뜻"
      },
      {
        "word": "strength",
        "meaning": "힘과 실제적 정력"
      }
    ]
  },
  {
    "id": "pat_v_296",
    "ref": "시편 107:1",
    "korVerse": "여호와께 감사하라 그는 선하시며 그 인자하심이 영원함이로다",
    "engVerse": "Give thanks to the Lord, for he is good; his love endures forever.",
    "pattern": "Give thanks to [주님], for [성품]; his [사랑] endures forever",
    "meaning": "여호와께 감사를 올려 드리라, 그분은 선하시며 인자하심이 영원하기 때문이다",
    "explanation": "단순하고 힘찬 예배 선포로, 오늘 상황이 감사할 만큼 풀렸기 때문이 아니라 하나님의 선하심('he is good') 자체가 감사의 이유임을 고백합니다.",
    "exampleSentence": "Give thanks even on quiet weekdays, for God is patient and His mercy never runs dry.",
    "exampleMeaning": "조용한 평일에도 감사하라, 하나님은 오래 참으시며 자비가 결코 마르지 않기 때문이다.",
    "keyWords": [
      {
        "word": "give thanks",
        "meaning": "감사를 드리다"
      },
      {
        "word": "he is good",
        "meaning": "주는 선하시며"
      },
      {
        "word": "love endures forever",
        "meaning": "인자하심이 영원함이로다"
      }
    ]
  },
  {
    "id": "pat_v_297",
    "ref": "갈라디아서 5:1",
    "korVerse": "그리스도께서 우리로 자유케 하려고 자유를 주셨으니 그러므로 굳세게 서서 다시는 종의 멍에를 메지 말라",
    "engVerse": "It is for freedom that Christ has set us free. Stand firm, then, and do not let yourselves be burdened again by a yoke of slavery.",
    "pattern": "It is for [자유] that [그리스도] has set us free (~을 위해 자유를 주셨으니)",
    "meaning": "그리스도께서 우리를 자유롭게 풀어 주신 것은 바로 참 자유를 누리게 하려 하심이다",
    "explanation": "강조구문 'It is for freedom that~'을 통해 우리가 또다시 율법주의나 죄의 'yoke of slavery(종의 멍에)'로 돌아가지 않고 굳건히 서도록 권면합니다.",
    "exampleSentence": "It is for calm peace that Christ lifted your guilt; stand firm and drop heavy fear.",
    "exampleMeaning": "그리스도께서 네 죄책을 거두신 것은 평안을 위함이니, 굳게 서서 무거운 두려움을 내려놓으라.",
    "keyWords": [
      {
        "word": "set ~ free",
        "meaning": "해방시켜 자유케 하다"
      },
      {
        "word": "stand firm",
        "meaning": "굳세게 흔들리지 않고 서다"
      },
      {
        "word": "yoke of slavery",
        "meaning": "종의 무거운 멍에"
      }
    ]
  },
  {
    "id": "pat_v_298",
    "ref": "이사야 45:22",
    "korVerse": "땅 끝의 모든 백성아 나를 앙망하라 그리하며 구원을 얻으리라 나는 하나님이라 다른 이가 (없음)이니라",
    "engVerse": "Turn to me and be saved, all you ends of the earth; for I am God, and there is no other.",
    "pattern": "Turn to [구원자] and be saved, all [열방]; for I am God, and there is no other",
    "meaning": "땅 끝의 모든 사람들아 고개를 돌려 나를 앙망해 구원을 얻으라, 오직 나만 하나님이다",
    "explanation": "방향 전환 동사 'Turn to me(나에게로 시선과 발길을 돌리라)'에 곧장 수동 구원 'be saved'가 이어지며 차별 없이 열려 있는 구원의 초대를 선포합니다.",
    "exampleSentence": "Turn from restless self-doubt and find quiet rest, for Christ is near to all who look up.",
    "exampleMeaning": "불안한 자기 의심에서 시선을 돌려 고요한 쉼을 얻으라, 바라보는 모든 이에게 주님이 가까우시다.",
    "keyWords": [
      {
        "word": "turn to ~",
        "meaning": "~을 향해 앙망하고 돌이키다"
      },
      {
        "word": "ends of the earth",
        "meaning": "땅 끝의 모든 백성"
      },
      {
        "word": "there is no other",
        "meaning": "나 외에 다른 이가 없다"
      }
    ]
  },
  {
    "id": "pat_v_299",
    "ref": "잠언 27:1",
    "korVerse": "너는 내일 일을 자랑하지 말라 하루 동안에 무슨 일이 날는지 네가 알 수 (없음)이니라",
    "engVerse": "Do not boast about tomorrow, for you do not know what a day may bring.",
    "pattern": "Do not boast about [내일], for you do not know what [하루] may bring",
    "meaning": "내일 일을 미리 장담하며 자랑하지 말라, 오늘 하루 동안 무슨 일이 날지 네가 알지 못한다",
    "explanation": "허풍·장담을 뜻하는 'boast about'과 간접의문문 'what a day may bring(단 하루가 무엇을 몰고 올지)'을 통해 겸손히 오늘 주님 손에 하루를 맡기게 합니다.",
    "exampleSentence": "Do not boast over fragile plans next year, for we do not know what one conversation brings.",
    "exampleMeaning": "내년의 취약한 계획을 장담하지 말라, 한 번의 만남이 어떤 변화를 가져올지 아무도 모른다.",
    "keyWords": [
      {
        "word": "boast about",
        "meaning": "~에 대해 뽐내며 장담하다"
      },
      {
        "word": "tomorrow",
        "meaning": "내일 일"
      },
      {
        "word": "what a day may bring",
        "meaning": "하루 동안 무슨 일이 일어날지"
      }
    ]
  },
  {
    "id": "pat_v_300",
    "ref": "베드로후서 3:18",
    "korVerse": "오직 우리 주 곧 구주 예수 그리스도의 은혜와 저를 아는 지식에서 자라가라 영광이 이제와 영원한 날까지 저에게 있을지어다",
    "engVerse": "But grow in the grace and knowledge of our Lord and Savior Jesus Christ. To him be glory both now and forever! Amen.",
    "pattern": "grow in [은혜] and [아는 지식] of [예수 그리스도] (은혜와 지식에서 자라가라)",
    "meaning": "우리 주 예수 그리스도의 은혜와 그분을 인격적으로 아는 지식 안에서 날마다 자라가라",
    "explanation": "'grow in(그 영역 안에서 점점 성숙해 자라감)'이 은혜('grace')와 지식('knowledge') 두 날개를 함께 품어 흔들리지 않는 신앙의 성장을 촉구합니다.",
    "exampleSentence": "Grow steadily in patient kindness and in honest wisdom throughout every ordinary season.",
    "exampleMeaning": "평범한 모든 계절을 지나는 동안 인내의 친절과 정직한 지혜 안에서 꾸준히 자라가라.",
    "keyWords": [
      {
        "word": "grow in",
        "meaning": "~안에서 점점 자라가다"
      },
      {
        "word": "grace and knowledge",
        "meaning": "은혜와 그분을 아는 지식"
      },
      {
        "word": "now and forever",
        "meaning": "이제와 영원한 날까지"
      }
    ]
  },
  {
    "id": "pat_v_301",
    "ref": "열왕기상 3:9",
    "korVerse": "누가 주의 이 많은 백성을 재판할 수 있사오리이까 지혜로운 마음을 종에게 주사 주의 백성을 재판하여 선악을 분별하게 하옵소서",
    "engVerse": "So give your servant a discerning heart to govern your people and to distinguish between right and wrong.",
    "pattern": "give [종] a discerning heart to [사명1] and to distinguish between [선과 악]",
    "meaning": "백성을 바르게 돌보고 옳고 그름을 분별할 수 있도록 종에게 지혜로운 마음을 주옵소서",
    "explanation": "'discerning heart(듣고 깊이 헤아리는 마음)'와 분별 표현 'distinguish between right and wrong'이 권력 대신 지혜를 구한 솔로몬의 겸손한 기도를 담았습니다.",
    "exampleSentence": "Lord, grant your servant a discerning mind to speak gently and distinguish truth from noise.",
    "exampleMeaning": "주여, 부드럽게 말하고 소음 속에서 진리를 분별할 수 있는 지혜로운 마음을 주소서.",
    "keyWords": [
      {
        "word": "discerning heart",
        "meaning": "분별하고 경청하는 지혜로운 마음"
      },
      {
        "word": "govern",
        "meaning": "바르게 다스리고 섬기다"
      },
      {
        "word": "distinguish between",
        "meaning": "~와 … 사이를 바르게 분별하다"
      }
    ]
  },
  {
    "id": "pat_v_302",
    "ref": "요한복음 17:3",
    "korVerse": "영생은 곧 유일하신 참 하나님과 그의 보내신 자 예수 그리스도를 아는 것이니이다",
    "engVerse": "Now this is eternal life: that they know you, the only true God, and Jesus Christ, whom you have sent.",
    "pattern": "this is [영생]: that they know [유일하신 참 하나님] and [보내신 예수]",
    "meaning": "영생은 단순한 오래 삶이 아니라, 유일하신 참 하나님과 예수 그리스도를 깊이 아는 것이다",
    "explanation": "'eternal life'의 본질을 콜론(:) 뒤 명사절 'that they know ~'로 정의해, 영생이 죽은 뒤에나 시작되는 것이 아니라 지금 주님과 사귀며 누리는 관계임을 밝힙니다.",
    "exampleSentence": "Real peace is simply this: that we know the Father's mercy and follow the Savior He sent.",
    "exampleMeaning": "참된 평화는 바로 이것이니, 아버지의 자비를 알고 보내신 구주를 따라 걷는 것이다.",
    "keyWords": [
      {
        "word": "eternal life",
        "meaning": "영생 (하나님과의 영원한 생명 교제)"
      },
      {
        "word": "only true God",
        "meaning": "유일하신 참 하나님"
      },
      {
        "word": "whom you have sent",
        "meaning": "주께서 세상에 보내신 자"
      }
    ]
  },
  {
    "id": "pat_v_303",
    "ref": "시편 115:1",
    "korVerse": "여호와여 영광을 우리에게 돌리지 마옵소서 우리에게 돌리지 마옵소서 오직 주의 인자하심과 진실하심을 인하여 주의 이름에 돌리옵소서",
    "engVerse": "Not to us, Lord, not to us but to your name be the glory, because of your love and faithfulness.",
    "pattern": "Not to us, [주님], not to us but to [주의 이름] be the glory (~의 이름에만 영광을)",
    "meaning": "우리에게 돌리지 마시고 오직 주의 인자하심과 진실하심을 인하여 주의 이름에만 영광을!",
    "explanation": "'Not to us ~ but to your name'을 두 번 울려 강조한 뒤 이유 전치사 'because of your love and faithfulness'를 붙여 모든 공로를 하나님께 올려 드립니다.",
    "exampleSentence": "Not to our own skill, Lord, not to our pride but to Your patient mercy belongs every praise.",
    "exampleMeaning": "우리 재주나 자랑이 아니라 오직 주님의 오래 참으시는 자비에만 모든 찬양이 돌아가기 원합니다.",
    "keyWords": [
      {
        "word": "Not to us",
        "meaning": "우리에게가 아니요 (강조 반복)"
      },
      {
        "word": "to your name",
        "meaning": "오직 주님의 이름에"
      },
      {
        "word": "love and faithfulness",
        "meaning": "인자하심과 진실하심"
      }
    ]
  },
  {
    "id": "pat_v_304",
    "ref": "골로새서 2:6-7",
    "korVerse": "그러므로 너희가 그리스도 예수를 주로 받았으니 그 안에서 행하되 그 안에 뿌리를 박으며 세움을 입어 교훈을 받은 대로 믿음에 굳게 서서 감사함을 넘치게 하라",
    "engVerse": "So then, just as you received Christ Jesus as Lord, continue to live your lives in him, rooted and built up in him, strengthened in the faith as you were taught, and overflowing with thankfulness.",
    "pattern": "just as you [받음], continue to [행함], rooted and built up in him",
    "meaning": "그리스도를 주로 영접한 그대로, 그분 안에 깊이 뿌리내리고 세움을 입어 감사로 행하라",
    "explanation": "식물 비유('rooted')와 건축 비유('built up'), 강물 비유('overflowing with thankfulness')가 한 문장에 어우러져 건강한 신앙의 지속적인 성장을 그립니다.",
    "exampleSentence": "Just as you welcomed forgiveness freely, continue to live in gratitude, rooted in quiet grace.",
    "exampleMeaning": "용서를 거저 받았던 처음 그대로, 고요한 은혜에 뿌리박고 감사 속에 계속 걸어가라.",
    "keyWords": [
      {
        "word": "continue to ~",
        "meaning": "멈추지 않고 계속 ~하다"
      },
      {
        "word": "rooted and built up",
        "meaning": "뿌리박고 튼튼히 세움을 입어"
      },
      {
        "word": "overflowing with thankfulness",
        "meaning": "감사함이 넘쳐흐르는"
      }
    ]
  },
  {
    "id": "pat_v_305",
    "ref": "예레미야 31:3",
    "korVerse": "나 여호와가 옛적에 이스라엘에게 나타나 이르기를 내가 무궁한 사랑으로 너를 사랑하는 고로 인자함으로 너를 인도하였다 하였노라",
    "engVerse": "The Lord appeared to us in the past, saying: \"I have loved you with an everlasting love; I have drawn you with unfailing kindness.\"",
    "pattern": "I have [사랑함] with [영원한 사랑]; I have [이끔] with [변치 않는 인자]",
    "meaning": "내가 무궁하고 영원한 사랑으로 너를 사랑했으므로, 변함없는 인자함으로 너를 이끌었다",
    "explanation": "현재완료 'have loved / have drawn(자석처럼 부드럽게 끌어당김)'과 영원성 형용사 'everlasting / unfailing'이 고난 속 이스라엘을 향한 아버지 사랑을 전합니다.",
    "exampleSentence": "Christ has carried you with steady patience; He has led your steps with gentle kindness.",
    "exampleMeaning": "그리스도께서 한결같은 인내로 너를 업고 오셨으며, 온유한 인자함으로 걸음을 이끄셨다.",
    "keyWords": [
      {
        "word": "everlasting love",
        "meaning": "무궁하고 영원한 사랑"
      },
      {
        "word": "draw ~ with",
        "meaning": "~로 부드럽게 이끌어 오다"
      },
      {
        "word": "unfailing kindness",
        "meaning": "끊어지지 않는 인자함"
      }
    ]
  },
  {
    "id": "pat_v_306",
    "ref": "욥기 33:4",
    "korVerse": "하나님의 신이 나를 지으셨고 전능자의 기운이 나를 살리시느니라",
    "engVerse": "The Spirit of God has made me; the breath of the Almighty gives me life.",
    "pattern": "[하나님의 영] has made me; [전능자의 숨결] gives me life (기운이 나를 살리시느니라)",
    "meaning": "하나님의 영이 나를 친히 지으셨고 전능하신 분의 호흡이 지금 나를 살아 숨 쉬게 하신다",
    "explanation": "창조의 과거완료('has made me')와 매 순간 호흡을 주시는 현재형('gives me life')을 짝지어 우리의 존재와 생명이 전적으로 하나님께 달렸음을 고백합니다.",
    "exampleSentence": "God's loving hand shaped our frame; His quiet breath fills every new morning with hope.",
    "exampleMeaning": "하나님의 사랑 어린 손이 우리를 빚으셨고, 그분의 숨결이 새 아침마다 소망을 불어넣는다.",
    "keyWords": [
      {
        "word": "Spirit of God",
        "meaning": "하나님의 신(성령)"
      },
      {
        "word": "breath of the Almighty",
        "meaning": "전능자의 생기(기운)"
      },
      {
        "word": "gives me life",
        "meaning": "나를 살리시느니라"
      }
    ]
  },
  {
    "id": "pat_v_307",
    "ref": "야고보서 1:22",
    "korVerse": "너희는 도를 행하는 자가 되고 듣기만 하여 자신을 속이는 자가 되지 말라",
    "engVerse": "Do not merely listen to the word, and so deceive yourselves. Do what it says.",
    "pattern": "Do not merely [듣기만 함], and so [스스로 속임]. Do what it says (도를 행하는 자가)",
    "meaning": "말씀을 듣기만 하고 행하지 않으며 스스로를 속이지 말고, 들은 말씀 그대로 실천하라",
    "explanation": "부사 'merely(그저 단지)'와 반사 대명사 'deceive yourselves(자기 자신을 속이는 착각)' 뒤에 짧은 명령 'Do what it says'로 지행일치를 촉구합니다.",
    "exampleSentence": "Do not merely underline kind advice in a notebook, and so overlook chances to practice it.",
    "exampleMeaning": "좋은 가르침에 밑줄만 긋고 지나쳐 실천할 기회를 놓치지 말고, 오늘 작은 하나라도 행하라.",
    "keyWords": [
      {
        "word": "merely",
        "meaning": "그저 단지 ~만"
      },
      {
        "word": "deceive oneself",
        "meaning": "스스로를 속이다"
      },
      {
        "word": "Do what it says",
        "meaning": "말씀하는 바를 그대로 행하라"
      }
    ]
  },
  {
    "id": "pat_v_308",
    "ref": "역대상 29:11-12",
    "korVerse": "여호와여 광대하심과 권능과 영광과 이김과 위엄이 다 주께 속하였사오니 천지에 있는 것이 다 주의 것이로소이다 여호와여 주권도 주께 속하였사오니 주는 높으사 만유의 머리심이니이다 부와 귀가 주께로 말미암고 또 주는 만유의 주재가 되사 손에 권세와 능력이 있사오니 모든 자를 크게 하심과 강하게 하심이 주의 손에 있나이다",
    "engVerse": "Yours, Lord, is the greatness and the power and the glory and the majesty and the splendor, for everything in heaven and earth is yours. Yours, Lord, is the kingdom; you are exalted as head over all. Wealth and honor come from you; you are the ruler of all things.",
    "pattern": "Yours, Lord, is [광대함과 권능]... Wealth and honor come from you (다 주께 속하였사오니)",
    "meaning": "여호와여 위대함과 권능과 영광과 승리가 다 주님의 것이요, 부와 귀도 주께로부터 납니다",
    "explanation": "소유대명사 도치 'Yours, Lord, is ~'를 반복해 성전 예물을 드리면서도 그것이 인간의 공로가 아니라 원래 주님의 것을 돌려드림을 겸손히 고백합니다.",
    "exampleSentence": "Yours, Father, is every breath and quiet talent; gratitude and service flow rightly back to You.",
    "exampleMeaning": "아버지여 모든 호흡과 재능이 주님의 것이니, 감사와 섬김이 마땅히 주께 돌아갑니다.",
    "keyWords": [
      {
        "word": "Yours, Lord, is",
        "meaning": "주여, ~은 다 주님의 것입니다"
      },
      {
        "word": "majesty and splendor",
        "meaning": "위엄과 빛나는 영광"
      },
      {
        "word": "ruler of all things",
        "meaning": "만유의 주재"
      }
    ]
  },
  {
    "id": "pat_v_309",
    "ref": "사도행전 10:34",
    "korVerse": "베드로가 입을 열어 가로되 내가 참으로 하나님은 사람의 외모를 취하지 아니하시고",
    "engVerse": "Then Peter began to speak: \"I now realize how true it is that God does not show favoritism.\"",
    "pattern": "I now realize how true it is that [주어] does not show favoritism (외모를 취하지 않으시고)",
    "meaning": "하나님께서 사람의 겉모습이나 배경으로 차별하지 않으심이 얼마나 참된지 이제야 깨닫노라",
    "explanation": "감탄 'how true it is that ~'과 관용표현 'show favoritism(겉조건이나 혈통으로 편애함)' 부정을 통해 복음이 모든 민족과 계층에 열려 있음을 선포합니다.",
    "exampleSentence": "We soon realize how true it is that genuine kindness never favors wealth over humble sincerity.",
    "exampleMeaning": "참된 인자함은 결코 재물이나 지위로 편애하지 않고 순전한 마음을 귀히 여김을 깨닫는다.",
    "keyWords": [
      {
        "word": "realize",
        "meaning": "새삼 깨달아 알다"
      },
      {
        "word": "how true it is",
        "meaning": "그것이 얼마나 진실한지"
      },
      {
        "word": "show favoritism",
        "meaning": "외모를 보아 편애하다"
      }
    ]
  },
  {
    "id": "pat_v_310",
    "ref": "시편 143:8",
    "korVerse": "아침에 나로 주의 인자한 말씀을 듣게 하소서 내가 주를 의뢰함이니이다 나의 다닐 길을 알게 하소서 내가 내 영혼을 주께 받듦이니이다",
    "engVerse": "Let the morning bring me word of your unfailing love, for I have put my trust in you. Show me the way I should go, for to you I entrust my life.",
    "pattern": "Let [아침] bring me word of [인자], for [신뢰]... for to you I entrust [내 생명]",
    "meaning": "새벽마다 주님의 한결같은 사랑의 음성을 듣게 하소서, 내가 내 영혼을 주께 맡기나이다",
    "explanation": "사역 'Let the morning bring me word'와 두 개의 이유절 'for I have put my trust / to you I entrust my life'가 하루를 여는 시편의 가장 아름다운 아침 기도입니다.",
    "exampleSentence": "Let each dawn bring reminders of Christ's mercy, for to Him we entrust our family's day.",
    "exampleMeaning": "새벽마다 그리스도의 자비를 기억하게 하소서, 우리가 주께 가족의 하루를 맡겨 드리나이다.",
    "keyWords": [
      {
        "word": "bring ~ word of",
        "meaning": "~의 말씀 소식을 들려주다"
      },
      {
        "word": "way I should go",
        "meaning": "내가 마땅히 다닐 길"
      },
      {
        "word": "entrust ~ to",
        "meaning": "~을 온전히 내어 맡기다"
      }
    ]
  },
  {
    "id": "pat_v_311",
    "ref": "디모데후서 3:16",
    "korVerse": "모든 성경은 하나님의 감동으로 된 것으로 교훈과 책망과 바르게 함과 의로 교육하기에 유익하니",
    "engVerse": "All Scripture is God-breathed and is useful for teaching, rebuking, correcting and training in righteousness.",
    "pattern": "[모든 성경] is [하나님 감동] and is useful for [4가지 유익] (하나님의 감동으로 된 것으로)",
    "meaning": "모든 성경은 하나님의 숨결로 빚어진 것이기에 교훈·책망·바르게 함·의의 교육에 유익하다",
    "explanation": "합성어 'God-breathed(하나님이 친히 숨을 불어넣으신)'가 말씀의 신적 기원을 밝히고, 'useful for' 뒤 네 가지 동명사가 성경이 삶을 고치고 세우는 힘을 설명합니다.",
    "exampleSentence": "Honest Scripture is God-breathed and useful for guiding confused choices back to peace.",
    "exampleMeaning": "진실한 말씀은 하나님이 숨 불어넣으신 것으로, 흔들린 선택을 평안으로 이끌기에 유익하다.",
    "keyWords": [
      {
        "word": "God-breathed",
        "meaning": "하나님의 감동(숨결)으로 된"
      },
      {
        "word": "rebuking / correcting",
        "meaning": "책망함 / 바르게 고쳐 세움"
      },
      {
        "word": "training in righteousness",
        "meaning": "의로 교육함"
      }
    ]
  },
  {
    "id": "pat_v_312",
    "ref": "이사야 35:10",
    "korVerse": "여호와의 속량함을 얻은 자들이 돌아오되 노래하며 시온에 이르러 그 머리 위에 영영한 희락을 띠고 기쁨과 즐거움을 얻으리니 슬픔과 탄식이 달아나리로다",
    "engVerse": "And those the Lord has rescued will return. They will enter Zion with singing; everlasting joy will crown their heads. Gladness and joy will overtake them, and sorrow and sighing will flee away.",
    "pattern": "everlasting [희락] will crown [머리]... and [슬픔과 탄식] will flee away",
    "meaning": "속량함을 입은 이들이 기쁨의 관을 쓰고 돌아오며 슬픔과 탄식은 멀리 달아나리라",
    "explanation": "'will crown their heads(머리에 영원한 면류관처럼 기쁨을 씌우다)'와 'flee away(빛 앞의 어둠처럼 줄행랑치다)'의 대비가 구원 백성의 귀향 축제를 노래합니다.",
    "exampleSentence": "Quiet joy will crown patient prayers, and heavy sighing will flee away before the dawn.",
    "exampleMeaning": "인내의 기도 끝에 고요한 기쁨이 임하고, 무거운 탄식은 새벽빛 앞에 멀리 달아날 것이다.",
    "keyWords": [
      {
        "word": "rescue",
        "meaning": "값을 치러 속량해 건지다"
      },
      {
        "word": "everlasting joy",
        "meaning": "영영한 희락, 영원한 기쁨"
      },
      {
        "word": "flee away",
        "meaning": "멀리 도망해 달아나다"
      }
    ]
  },
  {
    "id": "pat_v_313",
    "ref": "잠언 4:18",
    "korVerse": "의인의 길은 돋는 햇볕 같아서 점점 빛나서 원만한 광명에 이르거니와",
    "engVerse": "The path of the righteous is like the morning sun, shining ever brighter till the full light of day.",
    "pattern": "The path of [의인] is like [돋는 햇볕], shining ever brighter till [완전한 낮]",
    "meaning": "의인의 길은 동틀 녘 아침 햇살 같아서 갈수록 점점 밝아져 한낮의 광명에 이른다",
    "explanation": "비교급 부사 강조 'ever brighter(시간이 갈수록 끊임없이 더욱 밝아지며)'가 성도의 인생이 뒤로 갈수록 어두워지는 것이 아니라 점점 빛을 더해 감을 노래합니다.",
    "exampleSentence": "A life shaped by daily grace shines ever brighter through quiet years till eternity.",
    "exampleMeaning": "매일의 은혜로 빚어진 삶은 세월이 흐를수록 더욱 밝히 빛나 마침내 영원에 이른다.",
    "keyWords": [
      {
        "word": "morning sun",
        "meaning": "아침에 돋는 햇볕"
      },
      {
        "word": "ever brighter",
        "meaning": "점점 더 찬란히 밝아지며"
      },
      {
        "word": "full light of day",
        "meaning": "원만한 대낮의 광명"
      }
    ]
  },
  {
    "id": "pat_v_314",
    "ref": "히브리서 6:19",
    "korVerse": "우리가 이 소망이 있는 것은 영혼의 닻 같아서 튼튼하고 견고하여 휘장 안에 들어가나니",
    "engVerse": "We have this hope as an anchor for the soul, firm and secure.",
    "pattern": "We have this hope as [영혼의 닻], [튼튼하고 견고한] (소망은 영혼의 닻 같아서)",
    "meaning": "우리에게는 이 소망이 있으니 폭풍에도 흔들리지 않게 붙드는 튼튼한 영혼의 닻과 같다",
    "explanation": "은유 'an anchor for the soul' 뒤에 두 형용사 'firm and secure'를 후치 수식해 풍랑 이는 바다 한가운데서도 흔들리지 않는 약속의 안전함을 전합니다.",
    "exampleSentence": "We hold Christ's unbreakable promise as a steady anchor for tired minds during noisy days.",
    "exampleMeaning": "우리는 소란한 날들 속에서도 지친 마음을 붙들어 주는 견고한 닻으로 주의 약속을 쥔다.",
    "keyWords": [
      {
        "word": "anchor for the soul",
        "meaning": "영혼의 닻"
      },
      {
        "word": "firm and secure",
        "meaning": "튼튼하고 흔들리지 않게 견고한"
      }
    ]
  },
  {
    "id": "pat_v_315",
    "ref": "신명기 10:12",
    "korVerse": "이스라엘아 네 하나님 여호와께서 네게 요구하시는 것이 무엇이냐 곧 네 하나님 여호와를 경외하여 그 모든 도를 행하고 그를 사랑하며 마음을 다하고 성품을 다하여 네 하나님 여호와를 섬기고",
    "engVerse": "And now, Israel, what does the Lord your God ask of you but to fear the Lord your God, to walk in obedience to him, to love him, to serve the Lord your God with all your heart and with all your soul.",
    "pattern": "what does [여호와] ask of you but to [경외], to [행함], to [사랑], to [섬김]?",
    "meaning": "네 하나님 여호와께서 네게 요구하시는 것이 그분을 경외하며 사랑하고 섬기는 것 외에 무엇이냐?",
    "explanation": "수사의문문 'what ~ ask of you but to ~' 아래 네 개의 부정사('fear / walk / love / serve')가 이어져 율법의 무거운 목록이 아닌 관계적 헌신으로 초대합니다.",
    "exampleSentence": "What does sincere faith ask of us today but to walk humbly, love gently, and serve honestly?",
    "exampleMeaning": "오늘 참된 믿음이 우리에게 구하는 것이 겸손히 행하고 온유히 사랑하며 정직히 섬김 외에 무엇인가?",
    "keyWords": [
      {
        "word": "ask of you",
        "meaning": "너에게 요구하시다"
      },
      {
        "word": "walk in obedience",
        "meaning": "그 모든 도를 행하다"
      },
      {
        "word": "with all your soul",
        "meaning": "온 성품과 마음을 다하여"
      }
    ]
  },
  {
    "id": "pat_v_316",
    "ref": "마태복음 4:4",
    "korVerse": "예수께서 대답하여 가라사대 기록되었으되 사람이 떡으로만 살 것이 아니요 하나님의 입으로 나오는 모든 말씀으로 살 것이라 하였느니라 하시니",
    "engVerse": "Jesus answered, \"It is written: 'Man shall not live on bread alone, but on every word that comes from the mouth of God.'\"",
    "pattern": "[사람] shall not live on [떡만], but on [하나님 입의 모든 말씀] (떡으로만 살 것이 아니요)",
    "meaning": "기록되었으되 사람이 떡으로만 사는 것이 아니요 하나님의 입에서 나오는 모든 말씀으로 산다",
    "explanation": "인용 표지 'It is written'과 'not ~ alone, but on' 구문으로 예수님께서 사단의 유혹 앞에서 신명기 말씀을 검처럼 들어 승리하신 장면을 보여줍니다.",
    "exampleSentence": "True contentment rests not on earthly applause alone, but on every gracious word of Christ.",
    "exampleMeaning": "참된 자족은 세상의 박수갈채만이 아니라 그리스도의 모든 은혜로운 말씀 위에 세워진다.",
    "keyWords": [
      {
        "word": "It is written",
        "meaning": "성경에 기록되었으되"
      },
      {
        "word": "live on ~",
        "meaning": "~을 양식 삼아 살아가다"
      },
      {
        "word": "every word",
        "meaning": "입에서 나오는 모든 말씀"
      }
    ]
  },
  {
    "id": "pat_v_317",
    "ref": "시편 147:3",
    "korVerse": "상심한 자를 고치시며 저희 상처를 싸매시는도다",
    "engVerse": "He heals the brokenhearted and binds up their wounds.",
    "pattern": "He [고치심] [상심한 자] and binds up [상처] (상심한 자를 고치시며)",
    "meaning": "주님은 마음이 찢어진 이들을 치료하시고 그들의 아픈 상처마다 부드럽게 싸매 주신다",
    "explanation": "동사 'heal(내면의 깨짐을 고치다)'과 'bind up ~ wounds(붕대로 상처를 정성껏 감아 주다)'가 나란히 서서 의사 되신 하나님의 세심한 손길을 그립니다.",
    "exampleSentence": "A compassionate Savior hears silent grief and gently binds up invisible wounds of regret.",
    "exampleMeaning": "자비하신 구주께서는 소리 없는 슬픔을 들으시고 보이지 않는 후회의 상처를 다정히 싸매신다.",
    "keyWords": [
      {
        "word": "heal",
        "meaning": "고치다, 치유하다"
      },
      {
        "word": "the brokenhearted",
        "meaning": "상심하여 마음이 찢어진 자들"
      },
      {
        "word": "bind up ~ wounds",
        "meaning": "상처를 정성껏 싸매시다"
      }
    ]
  },
  {
    "id": "pat_v_318",
    "ref": "빌립보서 4:4",
    "korVerse": "주 안에서 항상 기뻐하라 내가 다시 말하노니 기뻐하라",
    "engVerse": "Rejoice in the Lord always. I will say it again: Rejoice!",
    "pattern": "[명령] in the Lord always. I will say it again: [반복 강조]! (다시 말하노니 기뻐하라)",
    "meaning": "주 안에서 언제나 기뻐하라. 내가 거듭 다시 말하노니 기뻐하라!",
    "explanation": "감옥 안에서 'I will say it again'으로 같은 명령을 두 번 강조해 기쁨이 우연한 감정이 아니라 그리스도 안에서 우리가 선택해야 할 영적 특권임을 전합니다.",
    "exampleSentence": "Give thanks in quiet gratitude today. I will say it again: look up and give thanks!",
    "exampleMeaning": "오늘 고요한 감사로 주를 바라보라. 다시 말하노니 고개를 들어 감사하라!",
    "keyWords": [
      {
        "word": "rejoice in the Lord",
        "meaning": "주 안에서 기뻐하다"
      },
      {
        "word": "always",
        "meaning": "언제나, 항상"
      },
      {
        "word": "say it again",
        "meaning": "거듭 다시 말하노니"
      }
    ]
  },
  {
    "id": "pat_v_319",
    "ref": "호세아 10:12",
    "korVerse": "너희가 자기를 위하여 의를 심고 긍휼을 거두라 지금이 곧 여호와를 찾을 때니 너희 묵은 땅을 기경하라 마침내 여호와께서 임하사 의를 비처럼 너희에게 내리시리라",
    "engVerse": "Sow righteousness for yourselves, reap the fruit of unfailing love, and break up your unplowed ground; for it is time to seek the Lord, until he comes and showers his righteousness on you.",
    "pattern": "Sow [의], reap [사랑], and break up [묵은 땅]; for it is time to [주님 찾기]",
    "meaning": "의를 심고 인애의 열매를 거두며 딱딱히 굳은 마음 밭을 갈아엎으라, 지금이 주를 찾을 때다",
    "explanation": "농사 은유 세 가지('Sow / reap / break up your unplowed ground')와 시간 선언 'for it is time to seek the Lord'이 영적 각성과 회개를 요청합니다.",
    "exampleSentence": "Plant kindness in everyday speech and soften stubborn pride; for it is time to choose grace.",
    "exampleMeaning": "일상의 말에 친절을 심고 완고한 자존심을 갈아엎으라, 지금은 은혜를 선택할 때다.",
    "keyWords": [
      {
        "word": "sow / reap",
        "meaning": "씨를 심다 / 열매를 거두다"
      },
      {
        "word": "unplowed ground",
        "meaning": "갈지 않아 딱딱히 묵은 땅"
      },
      {
        "word": "it is time to ~",
        "meaning": "지금이 바로 ~할 때이다"
      }
    ]
  },
  {
    "id": "pat_v_320",
    "ref": "잠언 21:21",
    "korVerse": "의와 인자를 따라 구하는 자는 생명과 의와 영광을 얻느니라",
    "engVerse": "Whoever pursues righteousness and love finds life, prosperity and honor.",
    "pattern": "Whoever pursues [가치] finds [열매1, 2, 3] (의와 인자를 따라 구하는 자는)",
    "meaning": "공의와 사랑의 길을 힘써 쫓아 구하는 사람은 생명과 의와 참된 영예를 얻는다",
    "explanation": "사냥꾼처럼 끝까지 따라간다는 동사 'pursue'를 주어절에 두어, 단순한 소망이 아니라 공의와 인애('righteousness and love')를 실제 추구하는 자의 복을 밝힙니다.",
    "exampleSentence": "Whoever pursues gentle honesty and steady patience finds quiet joy and lasting respect.",
    "exampleMeaning": "온유한 정직함과 변함없는 인내를 끝까지 추구하는 이는 고요한 기쁨과 깊은 존중을 얻는다.",
    "keyWords": [
      {
        "word": "whoever pursues",
        "meaning": "따라 구하고 추구하는 자마다"
      },
      {
        "word": "righteousness and love",
        "meaning": "공의와 인자(사랑)"
      },
      {
        "word": "prosperity and honor",
        "meaning": "풍성함과 참된 영광"
      }
    ]
  },
  {
    "id": "pat_v_321",
    "ref": "요한일서 5:14",
    "korVerse": "그를 향하여 우리의 가진 바 담대한 것이 이것이니 그의 뜻대로 무엇을 구하면 들으심이라",
    "engVerse": "This is the confidence we have in approaching God: that if we ask anything according to his will, he hears us.",
    "pattern": "This is the confidence we have in [하나님]: that if we ask according to [주의 뜻], he hears",
    "meaning": "주님께 나아갈 때 우리가 가진 담대함은 그분의 뜻에 맞게 무엇을 구하든 들으신다는 확신이다",
    "explanation": "'according to his will(내 고집이 아니라 하나님의 선하신 뜻에 일치하여)'라는 조건이 기도의 담대함('confidence')을 헛된 욕심이 아닌 확신으로 빚어 줍니다.",
    "exampleSentence": "This is the calm trust we hold in prayer: that when we ask according to love, God listens.",
    "exampleMeaning": "기도할 때 우리가 품는 평안한 신뢰는, 사랑의 뜻에 합하여 구할 때 주님이 들으신다는 것이다.",
    "keyWords": [
      {
        "word": "confidence in",
        "meaning": "나아갈 때 갖는 담대함"
      },
      {
        "word": "according to his will",
        "meaning": "그분의 선하신 뜻을 따라"
      },
      {
        "word": "he hears us",
        "meaning": "우리 기도를 들으심이라"
      }
    ]
  },
  {
    "id": "pat_v_322",
    "ref": "창세기 26:24",
    "korVerse": "그 밤에 여호와께서 그에게 나타나 가라사대 나는 네 아비 아브라함의 하나님이니 두려워 말라 내 종 아브라함을 위하여 내가 너와 함께 있어 네게 복을 주어 네 자손으로 번성케 하리라 하신지라",
    "engVerse": "That night the Lord appeared to him and said, \"I am the God of your father Abraham. Do not be afraid, for I am with you; I will bless you and will increase the number of your descendants for the sake of my servant Abraham.\"",
    "pattern": "Do not be afraid, for [동행 약속]; I will [복] for the sake of [언약]",
    "meaning": "내가 너와 함께 있으니 두려워하지 말라, 내 언약을 기억하여 네게 복을 주고 번성케 하리라",
    "explanation": "이유 'for I am with you'와 언약 근거 'for the sake of(~의 약속 때문에)'가 흉년과 다툼의 우물가에서 떨던 이삭에게 아버지 아브라함의 하나님을 확증해 줍니다.",
    "exampleSentence": "Do not be anxious in unfamiliar seasons, for God walks beside you and remembers every promise.",
    "exampleMeaning": "낯선 계절 속에서도 불안해하지 말라, 하나님이 곁에서 걸으시며 모든 약속을 기억하신다.",
    "keyWords": [
      {
        "word": "Do not be afraid",
        "meaning": "두려워 말라"
      },
      {
        "word": "descendants",
        "meaning": "자손, 후손"
      },
      {
        "word": "for the sake of ~",
        "meaning": "~의 언약과 이름을 위하여"
      }
    ]
  },
  {
    "id": "pat_v_323",
    "ref": "누가복음 15:7",
    "korVerse": "내가 너희에게 이르노니 이와 같이 죄인 하나가 회개하면 하늘에서는 회개할 것 없는 의인 아흔아홉을 인하여 기뻐하는 것보다 더하리라",
    "engVerse": "I tell you that in the same way there will be more rejoicing in heaven over one sinner who repents than over ninety-nine righteous persons who do not need to repent.",
    "pattern": "there will be more [기쁨] in heaven over [회개한 한 영혼] than over [아흔아홉]",
    "meaning": "회개할 것 없다고 여기는 의인 아흔아홉보다, 돌이켜 돌아온 죄인 한 사람 때문에 하늘이 더 기쁘다",
    "explanation": "비교급 'more rejoicing ~ over A than over B'이 길 잃은 양 한 마리를 어깨에 메고 잔치를 여시는 아버지 하나님의 뜨거운 영혼 사랑을 드러냅니다.",
    "exampleSentence": "There is deeper celebration in grace over one honest apology than over proud perfection.",
    "exampleMeaning": "교만한 완벽함보다 진실한 사과 한마디 위에 은혜의 더 큰 기쁨과 잔치가 열린다.",
    "keyWords": [
      {
        "word": "rejoicing in heaven",
        "meaning": "하늘에서의 큰 기쁨과 잔치"
      },
      {
        "word": "over one sinner",
        "meaning": "죄인 한 사람 때문에"
      },
      {
        "word": "repent",
        "meaning": "돌이켜 회개하다"
      }
    ]
  },
  {
    "id": "pat_v_324",
    "ref": "시편 30:5",
    "korVerse": "그 노염은 잠간이요 그 은총은 평생이로다 저녁에는 울음이 기숙할지라도 아침에는 기쁨이 오리로다",
    "engVerse": "For his anger lasts only a moment, but his favor lasts a lifetime; weeping may stay for the night, but rejoicing comes in the morning.",
    "pattern": "weeping may stay for [밤], but rejoicing comes in [아침] (저녁엔 울음, 아침엔 기쁨)",
    "meaning": "징계는 잠깐이나 은총은 평생이라, 밤사이 울음이 머물러도 아침에는 기쁨이 찾아온다",
    "explanation": "'a moment vs a lifetime', 'night vs morning', 'weeping vs rejoicing' 세 겹의 시적 대조가 슬픔을 밤 손님으로 지나가게 하고 아침의 기쁨을 부릅니다.",
    "exampleSentence": "Discouragement may linger through a quiet evening, yet fresh hope returns with the morning sun.",
    "exampleMeaning": "낙심이 조용한 저녁 동안 잠시 머물 수 있어도, 아침 햇살과 함께 새 소망이 다시 찾아온다.",
    "keyWords": [
      {
        "word": "last a moment / lifetime",
        "meaning": "잠깐 머물다 / 평생 지속되다"
      },
      {
        "word": "weeping / rejoicing",
        "meaning": "울음 / 기쁨의 환호"
      },
      {
        "word": "stay for the night",
        "meaning": "밤사이 잠시 기숙하다"
      }
    ]
  },
  {
    "id": "pat_v_325",
    "ref": "로마서 8:1",
    "korVerse": "그러므로 이제 그리스도 예수 안에 있는 자에게는 결코 정죄함이 없나니",
    "engVerse": "Therefore, there is now no condemnation for those who are in Christ Jesus.",
    "pattern": "Therefore, there is now no [정죄함] for those who are in [그리스도 예수]",
    "meaning": "그러므로 이제 그리스도 예수 안에 거하는 사람들에게는 결코 정죄함이 없다",
    "explanation": "인간 죄책감의 전환점 'Therefore, there is now no condemnation'과 공간적 연합 'in Christ Jesus'가 죄의 심판을 끝내신 복음의 해방을 선포합니다.",
    "exampleSentence": "Therefore, there is now no heavy shame left over for anyone resting in Christ's forgiveness.",
    "exampleMeaning": "그러므로 이제 그리스도의 용서 안에 쉬는 누구에게도 무거운 죄책감은 남아 있지 않다.",
    "keyWords": [
      {
        "word": "therefore",
        "meaning": "그러므로 (십자가 은혜의 결론)"
      },
      {
        "word": "condemnation",
        "meaning": "죄를 물어 판결하는 정죄함"
      },
      {
        "word": "in Christ Jesus",
        "meaning": "그리스도 예수 안에서"
      }
    ]
  },
  {
    "id": "pat_v_326",
    "ref": "이사야 25:1",
    "korVerse": "여호와여 주는 나의 하나님이시라 내가 주를 높이고 주의 이름을 찬송하오리니 주는 기사를 옛적의 정하신 뜻대로 성실함과 진실함으로 행하셨음이라",
    "engVerse": "Lord, you are my God; I will exalt you and praise your name, for in perfect faithfulness you have done wonderful things, things planned long ago.",
    "pattern": "in [성실] you have done [기이한 일], things planned long ago (성실함과 진실함으로)",
    "meaning": "주께서 옛적부터 정하신 뜻대로 완전한 성실함과 진실함으로 놀라운 일들을 이루셨나이다",
    "explanation": "전치사 'in perfect faithfulness(조금의 흔들림 없는 완전한 신실함으로)'와 과거분사 수식 'things planned long ago'가 하나님의 약속이 우연이 아닌 오래전 섭리임을 찬송합니다.",
    "exampleSentence": "In steady faithfulness God completes gentle mercies that He prepared for our journey long ago.",
    "exampleMeaning": "하나님께서는 오래전부터 우리 여정을 위해 예비하신 자비를 변치 않는 성실함으로 이루신다.",
    "keyWords": [
      {
        "word": "exalt",
        "meaning": "높이 찬양하다"
      },
      {
        "word": "in perfect faithfulness",
        "meaning": "완전한 성실함과 진실함으로"
      },
      {
        "word": "planned long ago",
        "meaning": "옛적부터 미리 정하신"
      }
    ]
  },
  {
    "id": "pat_v_327",
    "ref": "전도서 9:10",
    "korVerse": "무릇 네 손이 일을 당하는 대로 힘을 다하여 할지어다 네가 장차 들어갈 음부에는 일도 없고 계획도 없고 지식도 없고 지혜도 (없음)이니라",
    "engVerse": "Whatever your hand finds to do, do it with all your might.",
    "pattern": "Whatever [네 손] finds to do, do it with all your might (힘을 다하여 할지어다)",
    "meaning": "오늘 네 손이 맡아 해야 할 일이 무엇이든지 미루지 말고 온 힘을 다하여 충실히 행하라",
    "explanation": "복합관계사 주어 'Whatever your hand finds to do(특별한 걸 고르지 않고 손에 닿는 오늘 일)'와 'with all your might(온 정성과 힘을 다해)'가 일상의 성실함을 깨웁니다.",
    "exampleSentence": "Whatever small duty reaches your desk today, do it with wholehearted care and quiet joy.",
    "exampleMeaning": "오늘 네 자리에 닿는 작은 일이라도 온 마음의 정성과 조용한 기쁨으로 감당하라.",
    "keyWords": [
      {
        "word": "whatever ~ finds to do",
        "meaning": "당하는 대로 해야 할 일이 무엇이든"
      },
      {
        "word": "with all your might",
        "meaning": "네 모든 힘과 정성을 다하여"
      }
    ]
  },
  {
    "id": "pat_v_328",
    "ref": "베드로전서 2:24",
    "korVerse": "친히 나무에 달려 그 몸으로 우리 죄를 담당하셨으니 이는 우리로 죄에 대하여 죽고 의에 대하여 살게 하려 하심이라 저가 채찍에 맞음으로 너희는 나음을 얻었나니",
    "engVerse": "\"He himself bore our sins\" in his body on the cross, so that we might die to sins and live for righteousness; \"by his wounds you have been healed.\"",
    "pattern": "so that we might die to [죄] and live for [의] (죄에 대해 죽고 의에 대해 살게 하려)",
    "meaning": "친히 나무 위에서 우리 죄를 담당하심은 우리가 죄를 끊어 죽고 의를 위해 살도록 하려 함이다",
    "explanation": "동사 전치사 대조 'die to sins vs live for righteousness'가 십자가 구원이 단순한 용서를 넘어 거룩한 새 삶의 시작임을 분명히 밝힙니다.",
    "exampleSentence": "Christ took our burdens upon Himself so that we might turn from selfishness and live for kindness.",
    "exampleMeaning": "우리가 이기심을 버리고 인자함을 위해 살도록 그리스도께서 친히 우리 짐을 지셨다.",
    "keyWords": [
      {
        "word": "bore our sins",
        "meaning": "우리 죄를 친히 짊어지셨다"
      },
      {
        "word": "die to ~",
        "meaning": "~에 대하여 죽다(관계를 끊다)"
      },
      {
        "word": "live for righteousness",
        "meaning": "의를 위하여 살아가다"
      }
    ]
  },
  {
    "id": "pat_v_329",
    "ref": "출애굽기 23:20",
    "korVerse": "내가 사자를 네 앞서 보내어 길에서 너를 보호하여 너로 내가 예비한 곳에 이르게 하리니",
    "engVerse": "See, I am sending an angel ahead of you to guard you along the way and to bring you to the place I have prepared.",
    "pattern": "sending [보호자] ahead of you to [지키다] along the way and bring you to [예비된 곳]",
    "meaning": "내가 너보다 앞서 인도자를 보내어 가는 길 내내 보호하고 내가 예비한 곳에 이르게 하리라",
    "explanation": "'ahead of you(너보다 반 걸음 앞서서)'와 'along the way(여정 전 구간 내내)'가 미지의 광야 길을 걷는 성도를 앞장서 여시는 하나님의 돌보심을 전합니다.",
    "exampleSentence": "God sends quiet providence ahead of your steps to protect you along unfamiliar roads.",
    "exampleMeaning": "하나님께서 낯선 길목마다 네 걸음 앞서 선한 섭리를 보내시어 길 내내 지켜 주신다.",
    "keyWords": [
      {
        "word": "ahead of you",
        "meaning": "네 앞서 미리"
      },
      {
        "word": "along the way",
        "meaning": "가는 길 도중 내내"
      },
      {
        "word": "place ~ prepared",
        "meaning": "미리 예비해 두신 곳"
      }
    ]
  },
  {
    "id": "pat_v_330",
    "ref": "요한복음 12:24",
    "korVerse": "내가 진실로 진실로 너희에게 이르노니 한 알의 밀이 땅에 떨어져 죽지 아니하면 한 알 그대로 있고 죽으면 많은 열매를 맺느니라",
    "engVerse": "Very truly I tell you, unless a kernel of wheat falls to the ground and dies, it remains only a single seed. But if it dies, it produces many seeds.",
    "pattern": "unless [밀알] falls and dies, it remains [한 알]. But if it dies, it produces [많은 열매]",
    "meaning": "한 알의 밀이 땅에 떨어져 썩어 죽지 않으면 그대로 남아 있고, 죽어야 많은 열매를 맺는다",
    "explanation": "조건 'unless(죽지 않으면)'와 'But if it dies(그러나 죽는다면)'의 대조가 자기 희생과 내려놓음을 통해서만 피어나는 생명의 역설을 전합니다.",
    "exampleSentence": "Unless pride steps back in silence, unity stays fragile; but when ego yields, peace blossoms.",
    "exampleMeaning": "자존심이 꺾여 물러서지 않으면 하나 됨이 취약하지만, 자아가 죽을 때 화평의 열매가 맺힌다.",
    "keyWords": [
      {
        "word": "kernel of wheat",
        "meaning": "한 알의 밀"
      },
      {
        "word": "remain only a single",
        "meaning": "그저 한 알 그대로 머물다"
      },
      {
        "word": "produce many seeds",
        "meaning": "풍성한 많은 열매를 맺다"
      }
    ]
  },
  {
    "id": "pat_v_331",
    "ref": "시편 66:20",
    "korVerse": "하나님을 찬송하리로다 저가 내 기도를 물리치지 아니하시고 그 인자하심을 내게서 거두지도 아니하셨도다",
    "engVerse": "Praise be to God, who has not rejected my prayer or withheld his love from me!",
    "pattern": "Praise be to God, who has not [거절] or [거둠] from me (기도를 물리치지 아니하시고)",
    "meaning": "내 기도를 물리치지 않으시고 그 인자하심을 내게서 거두지도 않으신 하나님을 찬양하라",
    "explanation": "'Praise be to God, who has not ~ or ~' 이중 부정 관계절이 비록 응답이 더딜 때도 결코 우리 기도와 사랑을 버리지 않으신 하나님의 은혜를 찬송합니다.",
    "exampleSentence": "Praise be to Christ, who has never turned away an honest tear or held back His patience.",
    "exampleMeaning": "진실한 눈물을 외면치 않으시고 오래 참으심을 거두지 않으신 그리스도께 찬양을!",
    "keyWords": [
      {
        "word": "Praise be to ~",
        "meaning": "~을 찬송할지로다"
      },
      {
        "word": "reject my prayer",
        "meaning": "내 기도를 물리쳐 거절하다"
      },
      {
        "word": "withhold ~ from",
        "meaning": "~을 주지 않고 거두어 두다"
      }
    ]
  },
  {
    "id": "pat_v_332",
    "ref": "에베소서 1:3",
    "korVerse": "찬송하리로다 하나님 곧 우리 주 예수 그리스도의 아버지께서 그리스도 안에서 하늘에 속한 모든 신령한 복으로 우리에게 복 주시되",
    "engVerse": "Praise be to the God and Father of our Lord Jesus Christ, who has blessed us in the heavenly realms with every spiritual blessing in Christ.",
    "pattern": "who has blessed us in [하늘 영역] with every [신령한 복] (모든 신령한 복으로 복 주시되)",
    "meaning": "그리스도 안에서 하늘에 속한 온갖 신령한 복으로 이미 우리에게 복을 부어 주신 하나님",
    "explanation": "현재완료 'has blessed us ~ with every spiritual blessing in Christ'는 복 받으려 애쓰는 상태가 아니라 이미 그리스도 안에서 모든 영적 복을 받은 신분을 선포합니다.",
    "exampleSentence": "Give thanks to the Father who has already enriched us in Christ with every grace we need.",
    "exampleMeaning": "우리에게 필요한 모든 은혜로 그리스도 안에서 이미 부요케 하신 아버지께 감사드리라.",
    "keyWords": [
      {
        "word": "heavenly realms",
        "meaning": "하늘에 속한 영역"
      },
      {
        "word": "spiritual blessing",
        "meaning": "신령한 복"
      },
      {
        "word": "in Christ",
        "meaning": "그리스도 예수 안에서"
      }
    ]
  },
  {
    "id": "pat_v_333",
    "ref": "미가 7:18",
    "korVerse": "주와 같은 신이 어디 있으리이까 주께서는 죄악을 사유하시며 그 기업의 남은 자의 허물을 넘기시며 인애를 기뻐하심으로 노를 항상 품지 아니하시나이다",
    "engVerse": "Who is a God like you, who pardons sin and forgives the transgression of the remnant of his inheritance? You do not stay angry forever but delight to show mercy.",
    "pattern": "You do not [품다] forever but delight to [베풀다] (인애를 기뻐하심으로)",
    "meaning": "주님은 영원토록 노여움을 품지 않으시고 오히려 긍휼과 사랑을 베푸시기를 기뻐하신다",
    "explanation": "'not stay angry forever'와 'delight to show mercy(마지못해가 아니라 기뻐 즐거워하며 자비를 보이심)'가 죄인들을 다시 안아 주시는 하나님의 성품을 전합니다.",
    "exampleSentence": "A wise heart does not stay resentful overnight, but delights to show gentle forgiveness.",
    "exampleMeaning": "지혜로운 마음은 밤새 분노를 품어 두지 않고, 온유한 용서 베풀기를 기뻐한다.",
    "keyWords": [
      {
        "word": "pardon / forgive",
        "meaning": "죄악을 사유하고 허물을 넘기다"
      },
      {
        "word": "stay angry",
        "meaning": "계속 노를 품어 화내다"
      },
      {
        "word": "delight to show mercy",
        "meaning": "인애 베풀기를 기뻐하시다"
      }
    ]
  },
  {
    "id": "pat_v_334",
    "ref": "잠언 30:5",
    "korVerse": "하나님의 말씀은 다 순전하며 하나님은 그를 의지하는 자의 방패시니라",
    "engVerse": "Every word of God is flawless; he is a shield to those who take refuge in him.",
    "pattern": "Every word of [하나님] is flawless; he is [방패] to those who [피함] (말씀은 다 순전하며)",
    "meaning": "하나님의 말씀은 티 하나 없이 순전하며, 그분께 피하는 모든 자들의 방패가 되신다",
    "explanation": "불 속에 제련해 불순물을 완전히 걷어 낸 순금이라는 뜻의 'flawless(순전무구한)'와 보호자 'shield'가 말씀의 절대 신뢰성을 증언합니다.",
    "exampleSentence": "Every promise of Scripture is tested and pure; it shelters everyone who trusts in God.",
    "exampleMeaning": "성경의 모든 약속은 검증되어 순전하므로, 하나님을 의지하는 모든 이를 안전히 덮어 준다.",
    "keyWords": [
      {
        "word": "every word",
        "meaning": "모든 말씀 하나하나"
      },
      {
        "word": "flawless",
        "meaning": "불순물 없이 다 순전한"
      },
      {
        "word": "take refuge in",
        "meaning": "~을 의지해 피하다"
      }
    ]
  },
  {
    "id": "pat_v_335",
    "ref": "요한계시록 7:17",
    "korVerse": "이는 보좌 가운데 계신 어린 양이 저희의 목자가 되사 생명수 샘으로 인도하시고 하나님께서 저희 눈에서 모든 눈물을 씻어 주실 것임이러라",
    "engVerse": "For the Lamb at the center of the throne will be their shepherd; \"he will lead them to springs of living water.\" \"And God will wipe away every tear from their eyes.\"",
    "pattern": "[어린 양] will be their [목자]; he will lead them to [생명수 샘] (생명수 샘으로 인도하시고)",
    "meaning": "보좌 가운데 계신 어린 양이 친히 그들의 목자가 되어 생명수 샘으로 인도하고 눈물을 씻으리라",
    "explanation": "희생당한 'Lamb(어린 양)'이 역설적이게도 'shepherd(목자)'가 되어 마르지 않는 생수('springs of living water')로 이끄시는 천국 완성을 노래합니다.",
    "exampleSentence": "The Good Shepherd guides weary travelers beyond desert thirst to calm springs of eternal peace.",
    "exampleMeaning": "선한 목자께서는 지친 순례자들을 사막의 갈증 너머 영원한 평화의 샘물로 인도하신다.",
    "keyWords": [
      {
        "word": "Lamb / throne",
        "meaning": "어린 양 / 하나님의 보좌"
      },
      {
        "word": "springs of living water",
        "meaning": "살아있는 생명수 샘"
      },
      {
        "word": "wipe away every tear",
        "meaning": "모든 눈물을 씻어 주시다"
      }
    ]
  },
  {
    "id": "pat_v_336",
    "ref": "여호수아 23:14",
    "korVerse": "보라 나는 오늘날 온 세상이 가는 길로 가려니와 너희 하나님 여호와께서 너희에게 대하여 말씀하신 모든 선한 일이 하나도 틀리지 아니하고 다 너희에게 응하여 그 중에 하나도 어김이 (없음)을 너희 모든 사람의 마음과 뜻에 아는 바라",
    "engVerse": "You know with all your heart and soul that not one of all the good promises the Lord your God gave you has failed. Every promise has been fulfilled; not one has failed.",
    "pattern": "not one of all [선한 약속] has failed. Every promise has been fulfilled (하나도 틀리지 않고)",
    "meaning": "주께서 말씀하신 선한 약속 중 단 하나도 어긋남 없이 모든 약속이 온전히 이루어졌다",
    "explanation": "전체 부정 'not one ~ has failed'를 수동 완료 'Every promise has been fulfilled'로 다시 확인하며 생을 마감하는 여호수아의 흔들림 없는 간증을 담았습니다.",
    "exampleSentence": "You know in your own story that not one gentle promise of God's faithfulness has ever failed.",
    "exampleMeaning": "지나온 삶의 이야기 속에서 하나님의 신실하신 약속 중 단 하나도 헛되지 않았음을 너도 안다.",
    "keyWords": [
      {
        "word": "good promises",
        "meaning": "선한 말씀과 약속들"
      },
      {
        "word": "not one has failed",
        "meaning": "단 하나도 어기어 실패함이 없다"
      },
      {
        "word": "be fulfilled",
        "meaning": "그대로 응하여 이루어지다"
      }
    ]
  },
  {
    "id": "pat_v_337",
    "ref": "마태복음 16:24",
    "korVerse": "이에 예수께서 제자들에게 이르시되 아무든지 나를 따라 오려거든 자기를 부인하고 자기 십자가를 지고 나를 좇을 것이니라",
    "engVerse": "Then Jesus said to his disciples, \"Whoever wants to be my disciple must deny themselves and take up their cross and follow me.\"",
    "pattern": "Whoever wants to be [제자] must [자기 부인] and [자기 십자가] and follow me",
    "meaning": "누구든 나를 따르려는 자는 자기를 부인하고 자기 십자가를 지고 나를 따라야 하리라",
    "explanation": "제자도의 세 박자—'deny themselves(내 자아 중심 내려놓기) → take up their cross(사명 감당) → follow me(주님 발자취 따름)'—를 직선으로 제시합니다.",
    "exampleSentence": "Whoever wants to build lasting peace must lay down stubborn pride and follow gentle truth.",
    "exampleMeaning": "영원한 화평을 세우려는 이는 고집스러운 자존심을 부인하고 온유한 진리를 따라야 한다.",
    "keyWords": [
      {
        "word": "disciple",
        "meaning": "예수님을 따르는 제자"
      },
      {
        "word": "deny oneself",
        "meaning": "자기 자신을 부인하다"
      },
      {
        "word": "take up ~ cross",
        "meaning": "자기 십자가를 짊어지다"
      }
    ]
  },
  {
    "id": "pat_v_338",
    "ref": "시편 89:1",
    "korVerse": "내가 여호와의 인자하심을 영원히 노래하며 주의 성실하심을 내 입으로 대대에 알게 하리이다",
    "engVerse": "I will sing of the Lord's great love forever; with my mouth I will make your faithfulness known through all generations.",
    "pattern": "I will sing of [인자하심] forever; with my mouth I will make [성실] known (~을 알게 하리이다)",
    "meaning": "여호와의 크신 사랑을 영원히 노래하며 내 입술로 주의 성실하심을 모든 세대에 전하리라",
    "explanation": "사역 표현 'make your faithfulness known(주의 신실하심을 세상이 알도록 선포하다)'과 'through all generations(대대에 이어)'이 찬양의 전승 사명을 노래합니다.",
    "exampleSentence": "We will sing of God's steady patience today; with our words we will make His kindness known.",
    "exampleMeaning": "오늘도 하나님의 변함없는 인내를 노래하며, 우리 입술로 그 선하심을 세대에 전하리라.",
    "keyWords": [
      {
        "word": "sing of ~",
        "meaning": "~에 대해 소리 높여 노래하다"
      },
      {
        "word": "make ~ known",
        "meaning": "~을 널리 알게 전하다"
      },
      {
        "word": "through all generations",
        "meaning": "대대에 이르도록"
      }
    ]
  },
  {
    "id": "pat_v_339",
    "ref": "고린도전서 1:18",
    "korVerse": "십자가의 도가 멸망하는 자들에게는 미련한 것이요 구원을 얻는 우리에게는 하나님의 능력이라",
    "engVerse": "For the message of the cross is foolishness to those who are perishing, but to us who are being saved it is the power of God.",
    "pattern": "[십자가 말씀] is [미련] to [멸망하는 자], but to us who are [구원] it is [능력]",
    "meaning": "십자가의 도가 멸망하는 이들에겐 어리석으나, 구원받는 우리에게는 하나님의 능력이다",
    "explanation": "현재진행 수동 분사 'those who are perishing vs us who are being saved'가 십자가 앞에서 갈라지는 두 인생의 시선과 능력을 선명히 대조합니다.",
    "exampleSentence": "Quiet forgiveness may look foolish to proud eyes, yet to humble hearts it is true healing power.",
    "exampleMeaning": "조용한 용서가 교만한 눈에는 어리석어 보이나, 겸손한 마음에는 참된 치유의 능력이다.",
    "keyWords": [
      {
        "word": "message of the cross",
        "meaning": "십자가의 도(복음)"
      },
      {
        "word": "foolishness",
        "meaning": "미련하고 어리석은 것"
      },
      {
        "word": "being saved",
        "meaning": "구원을 얻어가고 있는"
      }
    ]
  },
  {
    "id": "pat_v_340",
    "ref": "이사야 43:2",
    "korVerse": "네가 물 가운데로 지날 때에 내가 함께할 것이라 강을 건널 때에 물이 너를 침몰치 못할 것이며 네가 불 가운데로 행할 때에 타지도 아니할 것이요 불꽃이 너를 사르지도 못하리니",
    "engVerse": "When you pass through the waters, I will be with you; and when you pass through the rivers, they will not sweep over you. When you walk through the fire, you will not be burned; the flames will not set you ablaze.",
    "pattern": "When you pass through [물·불], I will be with you... they will not [삼킴] (침몰치 못할 것이며)",
    "meaning": "네가 물과 강과 불 가운데를 지나갈 때에도 내가 함께하므로 결코 침몰하거나 타지 않으리라",
    "explanation": "'pass through(통과하여 건너감)'는 고난이 없음을 약속하는 대신, 물과 불 한복판을 지날 때 함께 계셔서 'not sweep over / not be burned' 하게 지키심을 약속합니다.",
    "exampleSentence": "When you walk through sudden disappointment, grace stands beside you; sorrow will not overwhelm you.",
    "exampleMeaning": "갑작스러운 실망 속을 걸어갈 때에도 은혜가 곁에 서 계시므로 슬픔이 너를 덮치지 못한다.",
    "keyWords": [
      {
        "word": "pass through",
        "meaning": "가운데를 통과해 지나가다"
      },
      {
        "word": "sweep over",
        "meaning": "물결처럼 휩쓸어 침몰시키다"
      },
      {
        "word": "set ~ ablaze",
        "meaning": "불꽃이 사르며 태우다"
      }
    ]
  },
  {
    "id": "pat_v_341",
    "ref": "잠언 16:32",
    "korVerse": "노하기를 더디하는 자는 용사보다 낫고 자기의 마음을 다스리는 자는 성을 빼앗는 자보다 나으니라",
    "engVerse": "Better a patient person than a warrior, one with self-control than one who takes a city.",
    "pattern": "Better [인내/절제] than [무력 정복] (노하기를 더디하는 자는 용사보다 낫고)",
    "meaning": "성을 빼앗는 용맹한 장수보다 분노를 다스리고 자기 마음을 지키는 사람이 훨씬 위대하다",
    "explanation": "형용사 'Better' 아래 외적 승리('warrior / one who takes a city')보다 내면의 자제력('patient / self-control')을 더 높게 평가하는 성경의 가치 전복을 보여줍니다.",
    "exampleSentence": "Better a calm pause before answering sharply than winning a debate at the cost of affection.",
    "exampleMeaning": "관계를 잃으며 말싸움을 이기는 것보다 날카로운 대답 앞에서 잠깐 멈추는 절제가 훨씬 낫다.",
    "keyWords": [
      {
        "word": "patient person",
        "meaning": "노하기를 더디하는 인내로운 사람"
      },
      {
        "word": "warrior",
        "meaning": "힘센 용사"
      },
      {
        "word": "self-control",
        "meaning": "자기 마음을 다스리는 절제"
      }
    ]
  },
  {
    "id": "pat_v_342",
    "ref": "히브리서 12:14",
    "korVerse": "모든 사람으로 더불어 화평함과 거룩함을 좆으라 이것이 없이는 아무도 주를 보지 못하리라",
    "engVerse": "Make every effort to live in peace with everyone and to be holy; without holiness no one will see the Lord.",
    "pattern": "Make every effort to [화평·거룩]; without [거룩] no one will see [주님]",
    "meaning": "모든 사람과 화평하며 거룩함을 힘써 좇으라; 거룩함 없이는 아무도 주를 보지 못한다",
    "explanation": "'Make every effort to(온 힘을 다해 추구하다)'가 관계적 'live in peace'와 영적 'be holy'를 함께 묶어 평화 없는 경건이나 타협하는 화평을 경계합니다.",
    "exampleSentence": "Make every effort to mend broken silence and keep sincere integrity before the Lord.",
    "exampleMeaning": "서먹한 침묵을 먼저 풀고 주님 앞에서 진실한 성결을 지키기 위해 온 힘을 다하라.",
    "keyWords": [
      {
        "word": "live in peace with",
        "meaning": "~와 더불어 화평하게 지내다"
      },
      {
        "word": "be holy",
        "meaning": "거룩함을 좇다"
      },
      {
        "word": "without holiness",
        "meaning": "거룩함이 없이는"
      }
    ]
  },
  {
    "id": "pat_v_343",
    "ref": "역대하 30:9",
    "korVerse": "너희가 만일 여호와께 돌아오면 너희 형제와 너희 자녀가 사로잡은 자에게서 자비를 입어 다시 이 땅으로 돌아오리라 너희 하나님 여호와는 은혜로우시고 자비하신지라 너희가 그에게로 돌아오면 그 얼굴을 너희에게서 돌이키지 아니하시리라 하였더라",
    "engVerse": "For the Lord your God is gracious and compassionate. He will not turn his face from you if you return to him.",
    "pattern": "He will not turn his face from you if you return to him (얼굴을 돌이키지 아니하시리라)",
    "meaning": "만일 너희가 주님께 돌아오기만 하면, 은혜로우신 하나님은 결코 얼굴을 외면치 않으신다",
    "explanation": "인격적 호의와 돌보심을 뜻하는 관용구 'turn his face from(얼굴을 외면해 돌리다)'을 부정하며 회개하고 돌아오는 누구라도 기쁘게 맞이하심을 약속합니다.",
    "exampleSentence": "A loving Father will never turn His warm welcome away from you if you return honestly.",
    "exampleMeaning": "사랑 많은 아버지는 네가 정직히 돌이켜 돌아오기만 하면 결코 따뜻한 환대를 거두지 않으신다.",
    "keyWords": [
      {
        "word": "gracious and compassionate",
        "meaning": "은혜로우시고 자비하신"
      },
      {
        "word": "turn one's face from",
        "meaning": "~에게서 얼굴을 돌이켜 외면하다"
      },
      {
        "word": "return to",
        "meaning": "~에게로 돌이켜 돌아오다"
      }
    ]
  },
  {
    "id": "pat_v_344",
    "ref": "마가복음 16:15",
    "korVerse": "또 가라사대 너희는 온 천하에 다니며 만민에게 복음을 전파하라",
    "engVerse": "He said to them, \"Go into all the world and preach the gospel to all creation.\"",
    "pattern": "Go into [모든 세상] and preach [복음] to all creation (온 천하에 다니며 전파하라)",
    "meaning": "온 세상으로 나아가 만민 모든 피조물에게 기쁜 소식인 복음을 담대히 전파하라",
    "explanation": "명령형 두 동사 'Go ~ and preach'와 전치사구 'into all the world / to all creation'이 복음이 울타리 안에 갇히지 않고 온 세상과 일상을 향해 뻗어감을 보여줍니다.",
    "exampleSentence": "Step out into your neighborhood today and share gentle hope through kind words and care.",
    "exampleMeaning": "오늘 네 삶의 자리로 나아가 따뜻한 말과 돌봄으로 온유한 소망을 전하라.",
    "keyWords": [
      {
        "word": "all the world",
        "meaning": "온 천하 세상"
      },
      {
        "word": "preach the gospel",
        "meaning": "복음을 전파하다"
      },
      {
        "word": "all creation",
        "meaning": "모든 피조물(만민)"
      }
    ]
  }
];

/**
 * 오늘 날짜(KST 자정 기준)에 맞는 오늘의 영어 성경 패턴 반환
 */
export function getTodayBiblePattern(date = new Date()) {
  const dayOfYear = Math.floor(
    (date - new Date(date.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24)
  );
  const index = Math.abs(dayOfYear) % DAILY_BIBLE_PATTERNS.length;
  return DAILY_BIBLE_PATTERNS[index];
}

/**
 * 특정 구절 ref에 맞는 패턴을 찾아 반환.
 * 없으면 NIV 영어 문장에서 지능적으로 고급 문법 패턴과 예문을 자동 추출.
 * @param {string} ref - 예: '시편 23:1', '전도서 12:13 (묵상)'
 * @param {string} engText - 해당 구절의 NIV 영어 텍스트
 */
export function getPatternForVerse(ref, engText = '') {
  const cleanRef = (ref || '')
    .replace(/\[.*?\]/g, '')
    .replace(/\(.*?\)/g, '')
    .trim();

  if (!cleanRef) return derivePatternFromVerse(cleanRef, engText);

  // 1) 완전 일치 우선 검색 (예: '전도서 12:1' ≠ '전도서 12:13' 이 되도록 정확 매칭)
  const exactMatch = DAILY_BIBLE_PATTERNS.find(p => p.ref === cleanRef);
  if (exactMatch) return exactMatch;

  // 2) 포함 관계 매칭: cleanRef가 패턴 ref의 앞부분인 경우 (범위 참조 예: '시편 23:1-6')
  //    단, 패턴 ref의 cleanRef 다음 문자가 콜론, 하이픈, 공백, 끝이어야 함 (숫자 연속 방지)
  const prefixMatch = DAILY_BIBLE_PATTERNS.find(p => {
    if (!p.ref.startsWith(cleanRef)) return false;
    const nextChar = p.ref[cleanRef.length];
    return nextChar === undefined || nextChar === '-' || nextChar === ' ';
  });
  if (prefixMatch) return prefixMatch;

  // 3) 없으면 NIV 영어 문장에서 심층 자동 패턴 분석 추출
  return derivePatternFromVerse(cleanRef, engText);
}

/**
 * NIV 영어 구절 텍스트에서 핵심 문법 패턴과 실전 응용 예문을 지능적으로 추출
 */
function derivePatternFromVerse(ref, engText) {
  const text = (engText || '').trim();

  // 1. rather than (비교 및 본질 선택 구문)
  if (/\brather than\b/i.test(text)) {
    return {
      pattern: `[주어] + [동사] + [A] rather than [B] (차라리 ~보다)`,
      meaning: 'B라기보다는 차라리 A를 선택하다 (더 가치 있는 본질 강조)',
      explanation: '"rather than"은 덜 중요한 대상(B)을 배제하고 훨씬 더 본질적이고 귀한 가치(A)를 우선시할 때 쓰이는 대표 비교 구문입니다.',
      exampleSentence: 'Seek God’s lasting peace rather than temporary worldly comfort.',
      exampleMeaning: '일시적인 세상의 안락함보다는 하나님의 영원한 평안을 구하라.',
      ref, engVerse: text, korVerse: ''
    };
  }

  // 2. not A but B / not A, but B
  if (/\bnot\b.+\bbut\b/i.test(text)) {
    return {
      pattern: `not [A], but [B] (A가 아니라 B이다)`,
      meaning: 'A가 아니라 오직 B이다 (명확한 대조와 전환)',
      explanation: '인간의 한계나 겉치레(A)를 부정하고, 하나님께서 원하시는 진실한 뜻이나 은혜(B)를 강조하는 가장 강력한 대조 패턴입니다.',
      exampleSentence: 'True strength is not found in our own pride, but in Christ’s humble grace.',
      exampleMeaning: '참된 힘은 우리 자신의 교만에 있지 않고, 그리스도의 겸손한 은혜 안에 있다.',
      ref, engVerse: text, korVerse: ''
    };
  }

  // 3. better than (비교급 우위 표현)
  if (/\bbetter than\b/i.test(text)) {
    return {
      pattern: `[A] is better than [B] (A가 B보다 훨씬 낫다)`,
      meaning: 'A가 B보다 영적으로 훨씬 더 귀하고 가치 있다',
      explanation: '"better than" 비교급을 통해 세상의 헛된 재물이나 쾌락보다 하나님의 인자와 지혜가 비교할 수 없이 소중함을 노래하는 패턴입니다.',
      exampleSentence: 'One moment in God’s presence is better than a thousand days elsewhere.',
      exampleMeaning: '하나님의 임재 안에서의 한순간이 다른 곳에서의 천 날보다 훨씬 더 낫다.',
      ref, engVerse: text, korVerse: ''
    };
  }

  // 4. so that / in order that (목적을 나타내는 부사절)
  if (/\bso that\b|\bin order that\b/i.test(text)) {
    return {
      pattern: `[주절] + so that + [주어] + may/shall [목적절] (~하도록)`,
      meaning: '~로 하여금 ~하게 하려 하심이라 (하나님의 거룩한 목적)',
      explanation: '하나님께서 행하시는 모든 사역과 구원의 섭리가 어떤 목적을 향하고 있는지를 명확히 밝히는 목적절 패턴입니다.',
      exampleSentence: 'Christ died for our sins so that we might live in righteousness.',
      exampleMeaning: '그리스도께서 우리의 죄를 위해 죽으심은 우리로 하여금 의 안에서 살게 하려 하심이다.',
      ref, engVerse: text, korVerse: ''
    };
  }

  // 5. whoever / everyone who (보편적 구원 및 축복 조건절)
  if (/\bwhoever\b|\beveryone who\b|\bthose who\b/i.test(text)) {
    return {
      pattern: `Whoever [동사조건] shall [약속/결과] (~하는 자마다 누구나)`,
      meaning: '누구든지 ~하는 사람은 ~을 얻으리라 (차별 없는 은혜의 약속)',
      explanation: '신분, 인종, 과거에 상관없이 오직 믿음으로 주님께 나아오는 모든 자에게 열려 있는 구원과 축복의 보편적 약속 패턴입니다.',
      exampleSentence: 'Whoever calls on the name of the Lord will never be put to shame.',
      exampleMeaning: '누구든지 주의 이름을 부르는 자는 결코 수치를 당하지 아니하리라.',
      ref, engVerse: text, korVerse: ''
    };
  }

  // 6. unless (조건과 절대적 필요성)
  if (/\bwho\b|\bunless\b/i.test(text) && /\bunless\b/i.test(text)) {
    return {
      pattern: `Unless [주어] [동사], [결과절] (~하지 아니하면 ~할 수 없다)`,
      meaning: '만일 ~하지 아니하면, 결코 ~할 수 없다 (필수 조건 강조)',
      explanation: '하나님의 은혜와 역사 없이는 인간의 모든 수고가 헛됨을 일깨우는 절대적 의존의 패턴입니다.',
      exampleSentence: 'Unless the Lord guides our path, our footsteps will wander in vain.',
      exampleMeaning: '주께서 우리의 길을 인도하지 아니하시면, 우리의 발걸음은 헛되이 방황할 뿐이다.',
      ref, engVerse: text, korVerse: ''
    };
  }

  // 7. Do not ~ for / because (부정 명령 + 확신의 이유)
  if (/^Do not /i.test(text)) {
    return {
      pattern: `Do not [동사원형], for/because [주어] [이유절] (~하지 말라, 왜냐하면)`,
      meaning: '~하지 마라, 왜냐하면 주께서 ~하시기 때문이다 (위로와 담대함)',
      explanation: '두려움이나 염려를 금지하는 명령 뒤에 하나님이 함께하시고 보호하신다는 확실한 근거를 제시하여 마음을 평안케 하는 성경의 대표 위로 패턴입니다.',
      exampleSentence: 'Do not be anxious about tomorrow, for God already holds your future in His hands.',
      exampleMeaning: '내일에 대해 염려하지 말라, 하나님께서 이미 네 미래를 그분의 손에 쥐고 계시기 때문이다.',
      ref, engVerse: text, korVerse: ''
    };
  }

  // 8. The Lord is ~ (하나님의 성품과 주권 선포)
  if (/^The Lord is/i.test(text)) {
    return {
      pattern: `The Lord is + [명사/형용사] (주님의 성품 및 구원 선언)`,
      meaning: '여호와는 나의 ~이시다 (절대적인 신앙 고백)',
      explanation: '하나님이 어떤 분이시며 신자의 삶에서 어떤 반석과 방패가 되어 주시는지를 직설적으로 당당하게 고백하는 찬양의 핵심 문형입니다.',
      exampleSentence: 'The Lord is our faithful helper and an eternal fortress in times of trouble.',
      exampleMeaning: '여호와는 환난 날에 우리의 신실한 도우심이시요 영원한 요새이시다.',
      ref, engVerse: text, korVerse: ''
    };
  }

  // 9. 명령문 (Rejoice, Seek, Trust, Cast, Pray, Enter...)
  if (/^(Rejoice|Pray|Give|Seek|Ask|Come|Trust|Cast|Call|Enter|Commit|Hear|Love|Believe|Keep|Stand|Be )/i.test(text)) {
    const firstWord = text.split(' ')[0];
    return {
      pattern: `${firstWord} + [목적어/부사구] (신앙의 행동 촉구 명령문)`,
      meaning: `${firstWord}하라! — 하나님을 향해 나아가는 믿음의 결단과 실천`,
      explanation: '동사원형으로 시작하여 머뭇거림 없이 즉각 믿음의 순종을 결단하고 하나님을 향해 나아가도록 권면하는 강력한 성경적 명령 패턴입니다.',
      exampleSentence: `${firstWord} with all your heart upon the living God who never forsakes you.`,
      exampleMeaning: '너를 결코 버리지 않으시는 살아계신 하나님을 향해 온 마음으로 나아가라.',
      ref, engVerse: text, korVerse: ''
    };
  }

  // 10. will (하나님의 신실한 미래 언약/선포)
  if (/\bwill\b/i.test(text)) {
    return {
      pattern: `[주어] + will + [동사원형] (변함없는 언약과 미래 축복)`,
      meaning: '~께서 반드시 ~하실 것이다 (확실한 성취의 약속)',
      explanation: '조동사 "will"은 단순한 미래 추측이 아니라, 하나님께서 택하신 백성을 반드시 지키시고 인도하시겠다는 강력하고 신실한 의지를 담고 있습니다.',
      exampleSentence: 'The faithful God will sustain you through every season of difficulty.',
      exampleMeaning: '신실하신 하나님께서 모든 어려움의 계절 속에서도 너를 굳건히 붙들어 주실 것이다.',
      ref, engVerse: text, korVerse: ''
    };
  }

  // 11. I am / I can / I have (1인칭 확신 선포)
  if (/^I (am|can|have|lift|thank)/i.test(text)) {
    return {
      pattern: `I [동사/조동사] + [고백 내용] (1인칭 감사와 확신의 선포)`,
      meaning: '내가 ~하나이다 / 나는 ~할 수 있도다 (인격적 고백)',
      explanation: '신자가 하나님과 1:1로 마주하여 자신의 굳건한 신앙과 감사를 인격적으로 토로하는 살아있는 고백의 패턴입니다.',
      exampleSentence: 'I praise the Lord with joyful lips, for His mercy endures forever.',
      exampleMeaning: '주의 인자하심이 영원하시기에, 내가 기쁜 입술로 주를 찬양하나이다.',
      ref, engVerse: text, korVerse: ''
    };
  }

  // 기본 품격 있는 성경 문장 패턴
  return {
    pattern: `[주어] + [서술동사] + [목적어/전치사구] (은혜의 성경 문장)`,
    meaning: '하나님의 진리와 뜻을 단정하고 명확하게 전달하는 구문',
    explanation: '영어 성경의 정제된 기본 문형으로, 하나님의 성품과 역사하심을 명확한 질서 속에 전달하는 아름다운 표현입니다.',
    exampleSentence: 'God’s unfailing grace surrounds all those who place their trust in Him.',
    exampleMeaning: '하나님의 한결같은 은혜가 그분을 신뢰하는 모든 자를 따뜻하게 감싸 안으신다.',
    ref, engVerse: text, korVerse: ''
  };
}
