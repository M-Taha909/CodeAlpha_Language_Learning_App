const languageDatabase = {
    chinese: {
        code: "zh-CN",
        name: "Chinese",
        items: [
            { id: "zh-1", word: "你好", reading: "N\u01d0 h\u01ceo", meaning: "Hello", category: "greetings", example: "你好，很高兴认识你。" },
            { id: "zh-2", word: "早上好", reading: "Z\u01ceoshang h\u01ceo", meaning: "Good morning", category: "greetings", example: "老师，早上好！" },
            { id: "zh-3", word: "晚上好", reading: "W\u01censhang h\u01ceo", meaning: "Good evening", category: "greetings", example: "大家晚上好。" },
            { id: "zh-4", word: "谢谢", reading: "Xi\u00e8xie", meaning: "Thank you", category: "greetings", example: "非常感谢你的帮助。" },
            { id: "zh-5", word: "不客气", reading: "B\u00f9 k\u00e8q\u00ec", meaning: "You're welcome", category: "greetings", example: "不用谢，不客气。" },
            { id: "zh-6", word: "对不起", reading: "Du\u00ecbuq\u01d0", meaning: "I'm sorry / Excuse me", category: "greetings", example: "对不起，我迟到了。" },
            { id: "zh-7", word: "没关系", reading: "M\u00e9i gu\u0101nxi", meaning: "That's okay / No problem", category: "greetings", example: "没关系，不用放在心上。" },
            { id: "zh-8", word: "再见", reading: "Z\u00e0iji\u00e0n", meaning: "Goodbye", category: "greetings", example: "明天见，再见！" },
            { id: "zh-9", word: "一、二、三", reading: "Y\u012b, \u00c8r, S\u0101n", meaning: "One, Two, Three", category: "numbers", example: "数到三：一、二、三。" },
            { id: "zh-10", word: "四、五、六", reading: "S\u00ec, W\u01d4, Li\u00f9", meaning: "Four, Five, Six", category: "numbers", example: "数字四、五、六。" },
            { id: "zh-11", word: "七、八、九、十", reading: "Q\u012b, B\u0101, Ji\u01d4, Sh\u00ed", meaning: "Seven, Eight, Nine, Ten", category: "numbers", example: "基础十进制数。" },
            { id: "zh-12", word: "百、千、万", reading: "B\u01cei, Qi\u0101n, W\u00e0n", meaning: "Hundred, Thousand, Ten-thousand", category: "numbers", example: "较大计数单位。" },
            { id: "zh-13", word: "今天", reading: "J\u012bnti\u0101n", meaning: "Today", category: "numbers", example: "今天是星期一。" },
            { id: "zh-14", word: "明天", reading: "M\u00edngti\u0101n", meaning: "Tomorrow", category: "numbers", example: "明天我们去图书馆。" },
            { id: "zh-15", word: "昨天", reading: "Zu\u00f3ti\u0101n", meaning: "Yesterday", category: "numbers", example: "昨天天气很晴朗。" },
            { id: "zh-16", word: "现在几点", reading: "Xi\u00e0nz\u00e0i j\u01d0 di\u01cen", meaning: "What time is it now?", category: "numbers", example: "请问现在几点了？" },
            { id: "zh-17", word: "多少钱", reading: "Du\u014dshao qi\u00e1n", meaning: "How much is it?", category: "numbers", example: "请问这个多少钱？" },
            { id: "zh-18", word: "水", reading: "Shu\u01d0", meaning: "Water", category: "dining", example: "请给我一杯水。" },
            { id: "zh-19", word: "茶", reading: "Ch\u00e1", meaning: "Tea", category: "dining", example: "中国人喜欢喝绿茶。" },
            { id: "zh-20", word: "咖啡", reading: "K\u0101f\u0113i", meaning: "Coffee", category: "dining", example: "我早上喝黑咖啡。" },
            { id: "zh-21", word: "米饭", reading: "M\u01d0f\u00e0n", meaning: "Cooked rice", category: "dining", example: "我要一碗米饭。" },
            { id: "zh-22", word: "面条", reading: "Mi\u00e0nti\u00e1o", meaning: "Noodles", category: "dining", example: "这里的牛肉面条很好吃。" },
            { id: "zh-23", word: "苹果", reading: "P\u00ednggu\u01d2", meaning: "Apple", category: "dining", example: "每天吃一个苹果。" },
            { id: "zh-24", word: "蔬菜", reading: "Sh\u016bc\u00e0i", meaning: "Vegetables", category: "dining", example: "多吃新鲜蔬菜。" },
            { id: "zh-25", word: "牛肉", reading: "Ni\u00far\u00f2u", meaning: "Beef", category: "dining", example: "今天晚餐吃炒牛肉。" },
            { id: "zh-26", word: "菜单", reading: "C\u00e0id\u0101n", meaning: "Menu", category: "dining", example: "请给我们看一下菜单。" },
            { id: "zh-27", word: "买单", reading: "M\u01ceid\u0101n", meaning: "Check / Bill please", category: "dining", example: "服务员，请买单。" },
            { id: "zh-28", word: "朋友", reading: "P\u00e9ngyou", meaning: "Friend", category: "essentials", example: "他是我的好朋友。" },
            { id: "zh-29", word: "学校", reading: "Xu\u00e9xi\u00e0o", meaning: "School", category: "essentials", example: "我们的学校很大。" },
            { id: "zh-30", word: "家", reading: "Ji\u0101", meaning: "Home / Family", category: "essentials", example: "欢迎来到我的家。" },
            { id: "zh-31", word: "手机", reading: "Sh\u01d2uj\u012b", meaning: "Mobile phone", category: "essentials", example: "我的手机快没电了。" },
            { id: "zh-32", word: "电脑", reading: "Di\u00e0nn\u01ceo", meaning: "Computer", category: "essentials", example: "他在电脑上写代码。" },
            { id: "zh-33", word: "书", reading: "Sh\u016b", meaning: "Book", category: "essentials", example: "这是一本很有趣的书。" },
            { id: "zh-34", word: "洗手间", reading: "X\u01d0sh\u01d2uji\u0101n", meaning: "Restroom / Toilet", category: "essentials", example: "请问洗手间在哪里？" },
            { id: "zh-35", word: "车站", reading: "Ch\u0113zh\u00e0n", meaning: "Station / Bus stop", category: "travel", example: "我们在车站汇合。" },
            { id: "zh-36", word: "地铁", reading: "D\u00ecti\u011b", meaning: "Subway / Metro", category: "travel", example: "坐地铁非常方便快捷。" },
            { id: "zh-37", word: "机场", reading: "J\u012bch\u01ceng", meaning: "Airport", category: "travel", example: "我们必须提前两小时到机场。" },
            { id: "zh-38", word: "酒店", reading: "Ji\u01d4di\u00e0n", meaning: "Hotel", category: "travel", example: "我们预订了市中心的酒店。" },
            { id: "zh-39", word: "怎么走", reading: "Z\u011bnme z\u01d2u", meaning: "How to get there?", category: "travel", example: "请问去火车站怎么走？" },
            { id: "zh-40", word: "左边和右边", reading: "Zu\u01d2bian h\u00e9 y\u00f2ubian", meaning: "Left and right", category: "travel", example: "红绿灯处向右转。" },
            { id: "zh-41", word: "医院", reading: "Y\u012byu\u00e0n", meaning: "Hospital", category: "emergency", example: "医院在马路对面。" },
            { id: "zh-42", word: "药", reading: "Y\u00e0o", meaning: "Medicine", category: "emergency", example: "记得按时吃药。" },
            { id: "zh-43", word: "救命", reading: "Ji\u00f9m\u00ecng", meaning: "Help!", category: "emergency", example: "紧急求助喊叫用语。" },
            { id: "zh-44", word: "我生病了", reading: "W\u01d2 sh\u0113ngb\u00ecng le", meaning: "I am sick", category: "emergency", example: "我感觉发烧生病了。" },
            { id: "zh-45", word: "我是学生", reading: "W\u01d2 sh\u00ec xu\u00e9sheng", meaning: "I am a student", category: "grammar", example: "句型：主语 + 是 + 身份。" },
            { id: "zh-46", word: "我想要这个", reading: "W\u01d2 xi\u01ceng y\u00e0o zh\u00e8ge", meaning: "I would like this", category: "grammar", example: "点餐与购物常用句式。" },
            { id: "zh-47", word: "你叫什么名字", reading: "N\u01d0 ji\u00e0o sh\u00e9nme m\u00edngzi", meaning: "What is your name?", category: "grammar", example: "初次见面询问姓名。" },
            { id: "zh-48", word: "我听不懂", reading: "W\u01d2 t\u012bng b\u00f9 d\u01d2ng", meaning: "I don't understand", category: "grammar", example: "交流遇到障碍时表达。" },
            { id: "zh-49", word: "可以吗", reading: "K\u011by\u01d0 ma", meaning: "Is it okay? / May I?", category: "grammar", example: "征求对方许可或意见。" },
            { id: "zh-50", word: "太好了", reading: "T\u00e0i h\u01ceo le", meaning: "Great / Wonderful!", category: "grammar", example: "表示赞叹与满意。" }
        ]
    },
    japanese: {
        code: "ja-JP",
        name: "Japanese",
        items: [
            { id: "ja-1", word: "こんにちは", reading: "Konnichiwa", meaning: "Hello / Good day", category: "greetings", example: "皆さん、こんにちは。" },
            { id: "ja-2", word: "おはようございます", reading: "Ohayou gozaimasu", meaning: "Good morning", category: "greetings", example: "朝の丁寧な挨拶です。" },
            { id: "ja-3", word: "こんばんは", reading: "Konbanwa", meaning: "Good evening", category: "greetings", example: "夜の挨拶です。" },
            { id: "ja-4", word: "ありがとうございます", reading: "Arigatou gozaimasu", meaning: "Thank you very much", category: "greetings", example: "親切にしていただき、ありがとうございます。" },
            { id: "ja-5", word: "どういたしまして", reading: "Dou itashimashite", meaning: "You're welcome", category: "greetings", example: "お礼に対する丁寧な返答です。" },
            { id: "ja-6", word: "すみません", reading: "Sumimasen", meaning: "Excuse me / I'm sorry", category: "greetings", example: "店員さんを呼ぶ時にも使います。" },
            { id: "ja-7", word: "ごめんなさい", reading: "Gomennasai", meaning: "I am sorry", category: "greetings", example: "親しい間柄での謝罪表現。" },
            { id: "ja-8", word: "さようなら", reading: "Sayounara", meaning: "Goodbye", category: "greetings", example: "先生、さようなら。" },
            { id: "ja-9", word: "一、二、三", reading: "Ichi, Ni, San", meaning: "One, Two, Three", category: "numbers", example: "基本的な数え方です。" },
            { id: "ja-10", word: "四、五、六", reading: "Yon, Go, Roku", meaning: "Four, Five, Six", category: "numbers", example: "4、5、6の読み方です。" },
            { id: "ja-11", word: "七、八、九、十", reading: "Nana, Hachi, Kyuu, Juu", meaning: "Seven, Eight, Nine, Ten", category: "numbers", example: "7から10までの数え方。" },
            { id: "ja-12", word: "百、千、万", reading: "Hyaku, Sen, Man", meaning: "Hundred, Thousand, Ten-thousand", category: "numbers", example: "大きなお金の計算で必須です。" },
            { id: "ja-13", word: "今日", reading: "Kyou", meaning: "Today", category: "numbers", example: "今日は天気が良いです。" },
            { id: "ja-14", word: "明日", reading: "Ashita", meaning: "Tomorrow", category: "numbers", example: "また明日会いましょう。" },
            { id: "ja-15", word: "昨日", reading: "Kinou", meaning: "Yesterday", category: "numbers", example: "昨日は忙しかったです。" },
            { id: "ja-16", word: "今何時ですか", reading: "Ima nanji desu ka", meaning: "What time is it now?", category: "numbers", example: "現在時刻を尋ねる丁寧な表現。" },
            { id: "ja-17", word: "いくらですか", reading: "Ikura desu ka", meaning: "How much is it?", category: "numbers", example: "これの値段はいくらですか？" },
            { id: "ja-18", word: "水", reading: "Mizu", meaning: "Water", category: "dining", example: "お水を一杯いただけますか？" },
            { id: "ja-19", word: "お茶", reading: "Ocha", meaning: "Tea / Green tea", category: "dining", example: "温かいお茶を飲みます。" },
            { id: "ja-20", word: "コーヒー", reading: "Koohii", meaning: "Coffee", category: "dining", example: "朝にホットコーヒーを飲みます。" },
            { id: "ja-21", word: "ご飯", reading: "Gohan", meaning: "Cooked rice / Meal", category: "dining", example: "朝ご飯を食べました。" },
            { id: "ja-22", word: "ラーメン", reading: "Raamen", meaning: "Ramen noodles", category: "dining", example: "日本のラーメンはとても人気があります。" },
            { id: "ja-23", word: "りんご", reading: "Ringo", meaning: "Apple", category: "dining", example: "甘くて美味しいりんごです。" },
            { id: "ja-24", word: "野菜", reading: "Yasai", meaning: "Vegetables", category: "dining", example: "毎日新鮮な野菜を食べます。" },
            { id: "ja-25", word: "肉", reading: "Niku", meaning: "Meat", category: "dining", example: "今夜は焼き肉を食べます。" },
            { id: "ja-26", word: "メニュー", reading: "Menyuu", meaning: "Menu", category: "dining", example: "英語のメニューはありますか？" },
            { id: "ja-27", word: "お会計をお願いします", reading: "Okaikei o onegaishimasu", meaning: "Check / Bill please", category: "dining", example: "レストランで勘定を頼む定型句。" },
            { id: "ja-28", word: "友達", reading: "Tomodachi", meaning: "Friend", category: "essentials", example: "彼らは親しい友達です。" },
            { id: "ja-29", word: "学校", reading: "Gakkou", meaning: "School", category: "essentials", example: "毎日学校へ通っています。" },
            { id: "ja-30", word: "家", reading: "Ie / Uchi", meaning: "Home / House", category: "essentials", example: "私の家に遊びに来てください。" },
            { id: "ja-31", word: "携帯電話", reading: "Keitai denwa", meaning: "Mobile phone", category: "essentials", example: "スマートフォンで調べ物をします。" },
            { id: "ja-32", word: "パソコン", reading: "Pasokon", meaning: "Personal computer", category: "essentials", example: "パソコンでプログラミングをします。" },
            { id: "ja-33", word: "本", reading: "Hon", meaning: "Book", category: "essentials", example: "図書館で本を借りました。" },
            { id: "ja-34", word: "トイレ", reading: "Toire", meaning: "Restroom / Toilet", category: "essentials", example: "トイレはどこですか？" },
            { id: "ja-35", word: "駅", reading: "Eki", meaning: "Train station", category: "travel", example: "駅の改札口で待っています。" },
            { id: "ja-36", word: "地下鉄", reading: "Chikatetsu", meaning: "Subway", category: "travel", example: "地下鉄に乗って移動します。" },
            { id: "ja-37", word: "空港", reading: "Kuukou", meaning: "Airport", category: "travel", example: "成田空港行きの電車です。" },
            { id: "ja-38", word: "ホテル", reading: "Hoteru", meaning: "Hotel", category: "travel", example: "近くのホテルに泊まります。" },
            { id: "ja-39", word: "どこですか", reading: "Doko desu ka", meaning: "Where is it?", category: "travel", example: "道に迷った時に場所を尋ねる表現。" },
            { id: "ja-40", word: "右と左", reading: "Migi to hidari", meaning: "Right and left", category: "travel", example: "次の角を右に曲がってください。" },
            { id: "ja-41", word: "病院", reading: "Byouin", meaning: "Hospital", category: "emergency", example: "総合病院で診察を受けます。" },
            { id: "ja-42", word: "薬", reading: "Kusuri", meaning: "Medicine", category: "emergency", example: "薬局で風邪薬を買いました。" },
            { id: "ja-43", word: "助けてください", reading: "Tasukete kudasai", meaning: "Please help me!", category: "emergency", example: "緊急時の救助要請。" },
            { id: "ja-44", word: "気分が悪いです", reading: "Kibun ga warui desu", meaning: "I feel sick / unwell", category: "emergency", example: "体調不良を伝える表現。" },
            { id: "ja-45", word: "私は学生です", reading: "Watashi wa gakusei desu", meaning: "I am a student", category: "grammar", example: "文法：AはBです（肯定文）。" },
            { id: "ja-46", word: "これをください", reading: "Kore o kudasai", meaning: "Please give me this", category: "grammar", example: "買い物や注文で最も使う文です。" },
            { id: "ja-47", word: "お名前は何ですか", reading: "Onamae wa nan desu ka", meaning: "What is your name?", category: "grammar", example: "自己紹介の際の丁寧な質問です。" },
            { id: "ja-48", word: "分かりません", reading: "Wakarimasen", meaning: "I don't understand", category: "grammar", example: "もう一度ゆっくりお願いします。" },
            { id: "ja-49", word: "大丈夫です", reading: "Daijoubu desu", meaning: "It's okay / I am fine", category: "grammar", example: "了解や辞退を伝える万能表現。" },
            { id: "ja-50", word: "美味しいです", reading: "Oishii desu", meaning: "It is delicious", category: "grammar", example: "料理の感想を伝える表現です。" }
        ]
    },
    korean: {
        code: "ko-KR",
        name: "Korean",
        items: [
            { id: "ko-1", word: "안녕하세요", reading: "Annyeonghaseyo", meaning: "Hello", category: "greetings", example: "기본적인 존댓말 인사입니다." },
            { id: "ko-2", word: "좋은 아침입니다", reading: "Joeun achimimnida", meaning: "Good morning", category: "greetings", example: "아침 인사 표현입니다." },
            { id: "ko-3", word: "안녕히 주무세요", reading: "Annyeonghi jumuseyo", meaning: "Good night", category: "greetings", example: "어른에게 드리는 밤 인사입니다." },
            { id: "ko-4", word: "감사합니다", reading: "Gamsahamnida", meaning: "Thank you", category: "greetings", example: "도와주셔서 감사합니다." },
            { id: "ko-5", word: "천만에요", reading: "Cheonman-eyo", meaning: "You're welcome", category: "greetings", example: "감사에 대한 정중한 대답입니다." },
            { id: "ko-6", word: "죄송합니다", reading: "Joesonghamnida", meaning: "I am sorry", category: "greetings", example: "사과할 때 쓰는 정중한 표현입니다." },
            { id: "ko-7", word: "괜찮아요", reading: "Gwaenchanayo", meaning: "That's fine / It's okay", category: "greetings", example: "상대방을 안심시키는 표현입니다." },
            { id: "ko-8", word: "안녕히 계세요", reading: "Annyeonghi gyeseyo", meaning: "Goodbye (to someone staying)", category: "greetings", example: "떠나는 사람이 남는 사람에게 하는 인사입니다." },
            { id: "ko-9", word: "일, 이, 삼", reading: "Il, I, Sam", meaning: "One, Two, Three", category: "numbers", example: "한자어 숫자 읽기입니다." },
            { id: "ko-10", word: "사, 오, 육", reading: "Sa, O, Yuk", meaning: "Four, Five, Six", category: "numbers", example: "한자어 4, 5, 6입니다." },
            { id: "ko-11", word: "칠, 팔, 구, 십", reading: "Chil, Pal, Gu, Sip", meaning: "Seven, Eight, Nine, Ten", category: "numbers", example: "한자어 7부터 10까지입니다." },
            { id: "ko-12", word: "백, 천, 만", reading: "Baek, Cheon, Man", meaning: "Hundred, Thousand, Ten-thousand", category: "numbers", example: "한국 화폐 단위 계산에 필수입니다." },
            { id: "ko-13", word: "오늘", reading: "Oneul", meaning: "Today", category: "numbers", example: "오늘은 날씨가 맑습니다." },
            { id: "ko-14", word: "내일", reading: "Naeil", meaning: "Tomorrow", category: "numbers", example: "내일 친구와 약속이 있습니다." },
            { id: "ko-15", word: "어제", reading: "Eoje", meaning: "Yesterday", category: "numbers", example: "어제 본 영화가 재미있었습니다." },
            { id: "ko-16", word: "지금 몇 시예요?", reading: "Jigeum myeot siyeyo?", meaning: "What time is it now?", category: "numbers", example: "현재 시간을 묻는 표현입니다." },
            { id: "ko-17", word: "얼마예요?", reading: "Eolmayeyo?", meaning: "How much is it?", category: "numbers", example: "이 물건 얼마예요?" },
            { id: "ko-18", word: "물", reading: "Mul", meaning: "Water", category: "dining", example: "시원한 물 한 잔 주세요." },
            { id: "ko-19", word: "차", reading: "Cha", meaning: "Tea", category: "dining", example: "따뜻한 보리차를 마십니다." },
            { id: "ko-20", word: "커피", reading: "Keopi", meaning: "Coffee", category: "dining", example: "아이스 아메리카노 한 잔 주세요." },
            { id: "ko-21", word: "밥", reading: "Bap", meaning: "Cooked rice / Meal", category: "dining", example: "점심 밥을 맛있게 먹었습니다." },
            { id: "ko-22", word: "김치", reading: "Kimchi", meaning: "Kimchi", category: "dining", example: "한국의 대표적인 전통 음식입니다." },
            { id: "ko-23", word: "사과", reading: "Sagwa", meaning: "Apple", category: "dining", example: "아침에 먹는 사과는 건강에 좋습니다." },
            { id: "ko-24", word: "야채", reading: "Yachae", meaning: "Vegetables", category: "dining", example: "신선한 야채 샐러드입니다." },
            { id: "ko-25", word: "고기", reading: "Gogi", meaning: "Meat", category: "dining", example: "불고기를 맛있게 구웠습니다." },
            { id: "ko-26", word: "메뉴판", reading: "Menyupan", meaning: "Menu", category: "dining", example: "여기 메뉴판 좀 보여주세요." },
            { id: "ko-27", word: "계산서 주세요", reading: "Gyesanseo juseyo", meaning: "Check / Bill please", category: "dining", example: "식사를 마치고 계산할 때 씁니다." },
            { id: "ko-28", word: "친구", reading: "Chingu", meaning: "Friend", category: "essentials", example: "그는 나의 소중한 친구입니다." },
            { id: "ko-29", word: "학교", reading: "Hakgyo", meaning: "School", category: "essentials", example: "학교 도서관에서 공부합니다." },
            { id: "ko-30", word: "집", reading: "Jip", meaning: "Home / House", category: "essentials", example: "집에 가서 푹 쉬고 싶어요." },
            { id: "ko-31", word: "휴대폰", reading: "Hyudaepon", meaning: "Mobile phone", category: "essentials", example: "휴대폰 배터리가 부족해요." },
            { id: "ko-32", word: "컴퓨터", reading: "Keompyuteo", meaning: "Computer", category: "essentials", example: "컴퓨터로 과제를 작성합니다." },
            { id: "ko-33", word: "책", reading: "Chaek", meaning: "Book", category: "essentials", example: "한국어 교재 책을 읽고 있습니다." },
            { id: "ko-34", word: "화장실", reading: "Hwajangsil", meaning: "Restroom / Bathroom", category: "essentials", example: "화장실이 어디에 있나요?" },
            { id: "ko-35", word: "지하철역", reading: "Jihacheol-yeok", meaning: "Subway station", category: "travel", example: "지하철역 3번 출구 앞에서 만나요." },
            { id: "ko-36", word: "버스 정류장", reading: "Beoseu jeongryujang", meaning: "Bus stop", category: "travel", example: "시내버스를 타러 정류장으로 갑니다." },
            { id: "ko-37", word: "공항", reading: "Gonghang", meaning: "Airport", category: "travel", example: "인천국제공항에 도착했습니다." },
            { id: "ko-38", word: "호텔", reading: "Hotel", meaning: "Hotel", category: "travel", example: "호텔 로비에서 체크인합니다." },
            { id: "ko-39", word: "어디에 있어요?", reading: "Eodie isseoyo?", meaning: "Where is it located?", category: "travel", example: "목적지의 위치를 묻는 유용한 표현." },
            { id: "ko-40", word: "오른쪽과 왼쪽", reading: "Oreunjjok-gwa oenjjok", meaning: "Right and left", category: "travel", example: "사거리에서 오른쪽으로 가세요." },
            { id: "ko-41", word: "병원", reading: "Byeongwon", meaning: "Hospital / Clinic", category: "emergency", example: "감기 때문에 병원에 다녀왔습니다." },
            { id: "ko-42", word: "약", reading: "Yak", meaning: "Medicine", category: "emergency", example: "약국에서 두통약을 샀습니다." },
            { id: "ko-43", word: "도와주세요", reading: "Dowajuseyo", meaning: "Please help me!", category: "emergency", example: "위급 상황에서 도움을 청할 때 씁니다." },
            { id: "ko-44", word: "아파요", reading: "Apayo", meaning: "It hurts / I am sick", category: "emergency", example: "의사에게 통증을 표현할 때 씁니다." },
            { id: "ko-45", word: "저는 학생입니다", reading: "Jeoneun haksaeng-imnida", meaning: "I am a student", category: "grammar", example: "문법: 주어 + 은/는 + 명사 + 입니다." },
            { id: "ko-46", word: "이거 주세요", reading: "Igeo juseyo", meaning: "Please give me this", category: "grammar", example: "식당이나 가게에서 주문할 때 씁니다." },
            { id: "ko-47", word: "이름이 뭐예요?", reading: "Ireumi mwoyeyo?", meaning: "What is your name?", category: "grammar", example: "처음 만났을 때 묻는 질문입니다." },
            { id: "ko-48", word: "이해 못 했어요", reading: "Ihae mot haesseoyo", meaning: "I didn't understand", category: "grammar", example: "다시 한 번 말씀해 주시겠어요?" },
            { id: "ko-49", word: "할 수 있어요", reading: "Hal su isseoyo", meaning: "I can do it", category: "grammar", example: "가능성과 자신감을 나타내는 표현." },
            { id: "ko-50", word: "맛있어요", reading: "Masisseoyo", meaning: "It is delicious", category: "grammar", example: "음식이 정말 맛있어요." }
        ]
    }
};

let currentLanguage = "chinese";
let currentCategory = "all";
let searchQuery = "";
let currentCardIndex = 0;
let filteredItems = [];
let isMeaningVisible = false;

const STORAGE_PREFIX = "codealpha_lang_v4_";
let masteredSet = new Set();
let quizStats = { totalQuizzes: 0, totalScore: 0, totalQuestions: 0 };

const languageSelect = document.getElementById("language-select");
const globalProgressBar = document.getElementById("global-progress-bar");
const progressSummaryText = document.getElementById("progress-summary-text");
const progressPercentText = document.getElementById("progress-percent-text");

const navButtons = document.querySelectorAll(".nav-button");
const viewPanels = document.querySelectorAll(".view-panel");
const categoryChips = document.querySelectorAll(".category-chip");
const searchInput = document.getElementById("lesson-search");

const studyCounter = document.getElementById("study-counter");
const cardCategoryBadge = document.getElementById("card-category-badge");
const cardForeignText = document.getElementById("card-foreign-text");
const cardPhoneticText = document.getElementById("card-phonetic-text");
const cardMeaningText = document.getElementById("card-meaning-text");
const cardExampleText = document.getElementById("card-example-text");
const toggleMeaningBtn = document.getElementById("toggle-meaning-btn");
const audioPronounceBtn = document.getElementById("audio-pronounce-btn");
const studyPrevBtn = document.getElementById("study-prev-btn");
const studyNextBtn = document.getElementById("study-next-btn");
const studyMasteredBtn = document.getElementById("study-mastered-btn");
const switchToListBtn = document.getElementById("switch-to-list-btn");
const fullListView = document.getElementById("full-list-view");
const dictionaryListItems = document.getElementById("dictionary-list-items");

const quizActiveScreen = document.getElementById("quiz-active-screen");
const quizSummaryScreen = document.getElementById("quiz-summary-screen");
const quizQCounter = document.getElementById("quiz-q-counter");
const quizScoreIndicator = document.getElementById("quiz-score-indicator");
const quizForeignWord = document.getElementById("quiz-foreign-word");
const quizPhoneticHint = document.getElementById("quiz-phonetic-hint");
const quizPronounceBtn = document.getElementById("quiz-pronounce-btn");
const quizChoicesContainer = document.getElementById("quiz-choices-container");
const quizFeedbackBox = document.getElementById("quiz-feedback-box");
const quizContinueBtn = document.getElementById("quiz-continue-btn");
const restartQuizBtn = document.getElementById("restart-quiz-btn");
const summaryScoreValue = document.getElementById("summary-score-value");
const summaryFeedbackText = document.getElementById("summary-feedback-text");

const metricMasteredCount = document.getElementById("metric-mastered-count");
const metricQuizzesCount = document.getElementById("metric-quizzes-count");
const metricAvgScore = document.getElementById("metric-avg-score");
const chineseMasteryCount = document.getElementById("chinese-mastery-count");
const japaneseMasteryCount = document.getElementById("japanese-mastery-count");
const koreanMasteryCount = document.getElementById("korean-mastery-count");
const masteredItemsListing = document.getElementById("mastered-items-listing");
const resetAllDataBtn = document.getElementById("reset-all-data-btn");

function loadPersistedData() {
    const savedMastered = localStorage.getItem(`${STORAGE_PREFIX}mastered`);
    if (savedMastered) {
        try {
            masteredSet = new Set(JSON.parse(savedMastered));
        } catch (e) {
            masteredSet = new Set();
        }
    }

    const savedStats = localStorage.getItem(`${STORAGE_PREFIX}quiz_stats`);
    if (savedStats) {
        try {
            quizStats = JSON.parse(savedStats);
        } catch (e) {
            quizStats = { totalQuizzes: 0, totalScore: 0, totalQuestions: 0 };
        }
    }
}

function savePersistedData() {
    localStorage.setItem(`${STORAGE_PREFIX}mastered`, JSON.stringify([...masteredSet]));
    localStorage.setItem(`${STORAGE_PREFIX}quiz_stats`, JSON.stringify(quizStats));
}

let currentAudio = null;

function speakText(text, langCode, triggerBtn = null, explicitId = null) {
    if (triggerBtn) {
        const originalText = triggerBtn.textContent;
        triggerBtn.textContent = "Playing...";
        triggerBtn.disabled = true;
        setTimeout(() => {
            triggerBtn.textContent = originalText;
            triggerBtn.disabled = false;
        }, 1200);
    }

    try {
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }

        let itemId = explicitId;
        if (!itemId && languageDatabase[currentLanguage]) {
            const match = languageDatabase[currentLanguage].items.find(i => i.word === text);
            if (match) {
                itemId = match.id;
            }
        }

        if (itemId) {
            currentAudio = new Audio(`audio/${itemId}.mp3`);
            const playPromise = currentAudio.play();
            if (playPromise !== undefined) {
                playPromise.catch(() => {
                    fallbackSpeechSynthesis(text, langCode);
                });
            }
        } else {
            fallbackSpeechSynthesis(text, langCode);
        }
    } catch (e) {
        fallbackSpeechSynthesis(text, langCode);
    }
}

function fallbackSpeechSynthesis(text, langCode) {
    if (!("speechSynthesis" in window)) {
        return;
    }

    window.speechSynthesis.cancel();
    window.speechSynthesis.resume();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langCode;
    utterance.rate = 0.85;

    const voices = window.speechSynthesis.getVoices();
    const shortCode = langCode.substring(0, 2).toLowerCase();
    const matched = voices.find(v => {
        const l = v.lang.toLowerCase();
        return l.startsWith(shortCode) || l.includes(shortCode);
    });

    if (matched) {
        utterance.voice = matched;
    }

    window.speechSynthesis.speak(utterance);
}

if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }
}

function getFilteredItems() {
    const langObj = languageDatabase[currentLanguage];
    return langObj.items.filter(item => {
        const matchesCategory = (currentCategory === "all" || item.category === currentCategory);
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch = !q || 
            item.word.toLowerCase().includes(q) ||
            item.reading.toLowerCase().includes(q) ||
            item.meaning.toLowerCase().includes(q);
        return matchesCategory && matchesSearch;
    });
}

function updateGlobalProgress() {
    const totalLangItems = languageDatabase[currentLanguage].items.length;
    let countInLang = 0;
    languageDatabase[currentLanguage].items.forEach(it => {
        if (masteredSet.has(it.id)) countInLang++;
    });

    const percent = Math.round((countInLang / totalLangItems) * 100);
    globalProgressBar.style.width = `${percent}%`;
    progressSummaryText.textContent = `${countInLang} of ${totalLangItems} items mastered`;
    progressPercentText.textContent = `${percent}%`;
}

function renderFlashcard() {
    filteredItems = getFilteredItems();

    if (filteredItems.length === 0) {
        studyCounter.textContent = "0 of 0";
        cardCategoryBadge.textContent = "None";
        cardForeignText.textContent = "No matches";
        cardPhoneticText.textContent = "Try clearing search or category filter";
        cardMeaningText.style.display = "none";
        cardExampleText.style.display = "none";
        toggleMeaningBtn.disabled = true;
        audioPronounceBtn.disabled = true;
        studyPrevBtn.disabled = true;
        studyNextBtn.disabled = true;
        studyMasteredBtn.disabled = true;
        return;
    }

    if (currentCardIndex >= filteredItems.length) {
        currentCardIndex = filteredItems.length - 1;
    }
    if (currentCardIndex < 0) {
        currentCardIndex = 0;
    }

    const item = filteredItems[currentCardIndex];
    studyCounter.textContent = `Item ${currentCardIndex + 1} of ${filteredItems.length}`;
    cardCategoryBadge.textContent = item.category;
    cardForeignText.textContent = item.word;
    cardPhoneticText.textContent = item.reading;
    cardMeaningText.textContent = item.meaning;
    cardExampleText.textContent = item.example;

    isMeaningVisible = false;
    cardMeaningText.style.display = "none";
    cardExampleText.style.display = "none";
    toggleMeaningBtn.textContent = "Reveal Meaning";

    toggleMeaningBtn.disabled = false;
    audioPronounceBtn.disabled = false;
    studyPrevBtn.disabled = currentCardIndex === 0;
    studyNextBtn.disabled = currentCardIndex === filteredItems.length - 1;
    studyMasteredBtn.disabled = false;

    if (masteredSet.has(item.id)) {
        studyMasteredBtn.classList.add("active-mastered");
        studyMasteredBtn.textContent = "Mastered";
    } else {
        studyMasteredBtn.classList.remove("active-mastered");
        studyMasteredBtn.textContent = "Mark Mastered";
    }

    updateGlobalProgress();
    renderDictionaryList();
}

function renderDictionaryList() {
    dictionaryListItems.innerHTML = "";
    filteredItems.forEach((item, idx) => {
        const isMastered = masteredSet.has(item.id);
        const row = document.createElement("div");
        row.className = "dict-row";
        row.innerHTML = `
            <div class="dict-main-text">
                <span class="dict-script">${item.word}</span>
                <span class="dict-reading">${item.reading}</span>
                <span class="dict-meaning">${item.meaning}</span>
            </div>
            <div class="dict-actions">
                <button class="btn btn-sm btn-secondary dict-listen-btn">Listen</button>
                <button class="btn btn-sm ${isMastered ? 'btn-success active-mastered' : 'btn-outline'} dict-master-btn">
                    ${isMastered ? 'Mastered' : 'Mark'}
                </button>
            </div>
        `;

        const listenBtn = row.querySelector(".dict-listen-btn");
        listenBtn.addEventListener("click", () => {
            speakText(item.word, languageDatabase[currentLanguage].code, listenBtn, item.id);
        });

        row.querySelector(".dict-master-btn").addEventListener("click", () => {
            toggleMastered(item.id);
        });

        dictionaryListItems.appendChild(row);
    });
}

function toggleMastered(itemId) {
    if (masteredSet.has(itemId)) {
        masteredSet.delete(itemId);
    } else {
        masteredSet.add(itemId);
    }
    savePersistedData();
    renderFlashcard();
    updateProgressTab();
}

toggleMeaningBtn.addEventListener("click", () => {
    isMeaningVisible = !isMeaningVisible;
    if (isMeaningVisible) {
        cardMeaningText.style.display = "block";
        cardExampleText.style.display = "block";
        toggleMeaningBtn.textContent = "Hide Meaning";
    } else {
        cardMeaningText.style.display = "none";
        cardExampleText.style.display = "none";
        toggleMeaningBtn.textContent = "Reveal Meaning";
    }
});

audioPronounceBtn.addEventListener("click", () => {
    if (filteredItems.length === 0) return;
    const item = filteredItems[currentCardIndex];
    speakText(item.word, languageDatabase[currentLanguage].code, audioPronounceBtn, item.id);
});

studyPrevBtn.addEventListener("click", () => {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        renderFlashcard();
    }
});

studyNextBtn.addEventListener("click", () => {
    if (currentCardIndex < filteredItems.length - 1) {
        currentCardIndex++;
        renderFlashcard();
    }
});

studyMasteredBtn.addEventListener("click", () => {
    if (filteredItems.length === 0) return;
    const item = filteredItems[currentCardIndex];
    toggleMastered(item.id);
});

switchToListBtn.addEventListener("click", () => {
    if (fullListView.style.display === "none") {
        fullListView.style.display = "block";
        switchToListBtn.textContent = "Hide Full List View";
    } else {
        fullListView.style.display = "none";
        switchToListBtn.textContent = "Switch to Full List View";
    }
});

categoryChips.forEach(chip => {
    chip.addEventListener("click", () => {
        categoryChips.forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        currentCategory = chip.getAttribute("data-cat");
        currentCardIndex = 0;
        renderFlashcard();
    });
});

searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    currentCardIndex = 0;
    renderFlashcard();
});

languageSelect.addEventListener("change", (e) => {
    currentLanguage = e.target.value;
    currentCardIndex = 0;
    renderFlashcard();
    if (document.getElementById("view-quiz").classList.contains("active")) {
        initQuizSession();
    }
    updateProgressTab();
});

let quizSessionItems = [];
let quizSessionIndex = 0;
let quizSessionScore = 0;
let quizAnswerGiven = false;

function initQuizSession() {
    const items = [...languageDatabase[currentLanguage].items];
    items.sort(() => 0.5 - Math.random());
    quizSessionItems = items.slice(0, 10);
    quizSessionIndex = 0;
    quizSessionScore = 0;

    quizActiveScreen.style.display = "block";
    quizSummaryScreen.style.display = "none";
    renderQuizQuestion();
}

function renderQuizQuestion() {
    quizAnswerGiven = false;
    quizFeedbackBox.textContent = "";
    quizFeedbackBox.className = "quiz-feedback-box";
    quizContinueBtn.style.display = "none";

    const item = quizSessionItems[quizSessionIndex];
    quizQCounter.textContent = `Question ${quizSessionIndex + 1} of ${quizSessionItems.length}`;
    quizScoreIndicator.textContent = `Score: ${quizSessionScore}`;
    quizForeignWord.textContent = item.word;
    quizPhoneticHint.textContent = item.reading;

    quizPronounceBtn.onclick = () => {
        speakText(item.word, languageDatabase[currentLanguage].code, quizPronounceBtn, item.id);
    };

    const allItems = languageDatabase[currentLanguage].items;
    const distractors = allItems
        .filter(i => i.id !== item.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .map(i => i.meaning);

    const choices = [...distractors, item.meaning].sort(() => 0.5 - Math.random());

    quizChoicesContainer.innerHTML = "";
    choices.forEach(opt => {
        const btn = document.createElement("button");
        btn.className = "quiz-choice-btn";
        btn.textContent = opt;
        btn.addEventListener("click", () => handleQuizSelection(opt, item.meaning, btn));
        quizChoicesContainer.appendChild(btn);
    });
}

function handleQuizSelection(selected, correct, selectedBtn) {
    if (quizAnswerGiven) return;
    quizAnswerGiven = true;

    const buttons = quizChoicesContainer.querySelectorAll(".quiz-choice-btn");
    buttons.forEach(b => {
        b.disabled = true;
        if (b.textContent === correct) {
            b.classList.add("correct");
        }
    });

    if (selected === correct) {
        quizSessionScore++;
        quizScoreIndicator.textContent = `Score: ${quizSessionScore}`;
        quizFeedbackBox.textContent = "Correct! Well done.";
        quizFeedbackBox.classList.add("correct");
    } else {
        selectedBtn.classList.add("wrong");
        quizFeedbackBox.textContent = `Incorrect. Correct answer: "${correct}"`;
        quizFeedbackBox.classList.add("wrong");
    }

    quizContinueBtn.style.display = "inline-block";
    if (quizSessionIndex === quizSessionItems.length - 1) {
        quizContinueBtn.textContent = "Finish & See Results";
    } else {
        quizContinueBtn.textContent = "Next Question";
    }
}

quizContinueBtn.addEventListener("click", () => {
    if (quizSessionIndex < quizSessionItems.length - 1) {
        quizSessionIndex++;
        renderQuizQuestion();
    } else {
        completeQuizSession();
    }
});

function completeQuizSession() {
    quizActiveScreen.style.display = "none";
    quizSummaryScreen.style.display = "block";

    summaryScoreValue.textContent = `${quizSessionScore} / ${quizSessionItems.length}`;
    const pct = Math.round((quizSessionScore / quizSessionItems.length) * 100);

    if (pct >= 80) {
        summaryFeedbackText.textContent = "Outstanding recall. You are retaining this vocabulary reliably.";
    } else if (pct >= 50) {
        summaryFeedbackText.textContent = "Solid progress. Continue practicing the daily flashcards.";
    } else {
        summaryFeedbackText.textContent = "Keep reviewing. Regular repetition is essential for character memorization.";
    }

    quizStats.totalQuizzes++;
    quizStats.totalScore += quizSessionScore;
    quizStats.totalQuestions += quizSessionItems.length;
    savePersistedData();
    updateProgressTab();
}

restartQuizBtn.addEventListener("click", initQuizSession);

function countMasteredForLang(langKey) {
    let count = 0;
    languageDatabase[langKey].items.forEach(item => {
        if (masteredSet.has(item.id)) count++;
    });
    return count;
}

function updateProgressTab() {
    metricMasteredCount.textContent = masteredSet.size;
    metricQuizzesCount.textContent = quizStats.totalQuizzes;

    const avg = quizStats.totalQuestions > 0
        ? Math.round((quizStats.totalScore / quizStats.totalQuestions) * 100)
        : 0;
    metricAvgScore.textContent = `${avg}%`;

    chineseMasteryCount.textContent = `${countMasteredForLang("chinese")} / ${languageDatabase.chinese.items.length} mastered`;
    japaneseMasteryCount.textContent = `${countMasteredForLang("japanese")} / ${languageDatabase.japanese.items.length} mastered`;
    koreanMasteryCount.textContent = `${countMasteredForLang("korean")} / ${languageDatabase.korean.items.length} mastered`;

    masteredItemsListing.innerHTML = "";
    const currentLangItems = languageDatabase[currentLanguage].items.filter(i => masteredSet.has(i.id));

    if (currentLangItems.length === 0) {
        masteredItemsListing.innerHTML = `<li style="color:#64748b;">No items marked as mastered yet in ${languageDatabase[currentLanguage].name}.</li>`;
    } else {
        currentLangItems.forEach(item => {
            const li = document.createElement("li");
            li.innerHTML = `<span><strong>${item.word}</strong> (${item.reading}) - ${item.meaning}</span> <span style="color:#2563eb;">${item.category}</span>`;
            masteredItemsListing.appendChild(li);
        });
    }
}

resetAllDataBtn.addEventListener("click", () => {
    if (confirm("Reset all mastered items and quiz statistics?")) {
        masteredSet.clear();
        quizStats = { totalQuizzes: 0, totalScore: 0, totalQuestions: 0 };
        savePersistedData();
        renderFlashcard();
        updateProgressTab();
    }
});

navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        navButtons.forEach(b => b.classList.remove("active"));
        viewPanels.forEach(p => p.classList.remove("active"));

        btn.classList.add("active");
        const target = btn.getAttribute("data-target");
        document.getElementById(`view-${target}`).classList.add("active");

        if (target === "quiz") {
            initQuizSession();
        } else if (target === "progress") {
            updateProgressTab();
        }
    });
});

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
}

loadPersistedData();
renderFlashcard();
updateProgressTab();
