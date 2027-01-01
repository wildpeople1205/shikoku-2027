// 2027-01-06–01-13 台中–高松家庭旅遊行程結構化資料（依 2026-12-26 雲端最新版更新）
window.TRIP_DATA = {
  // 填入 Firebase 設定後即自動啟用全家即時同步（留空則使用本機儲存）
  firebaseConfig: {
    projectId: "shikoku-2027-wild",
    appId: "1:716208558777:web:0606fceba5204af6b7c168",
    storageBucket: "shikoku-2027-wild.firebasestorage.app",
    apiKey: "AIzaSyAUINoGLN9YxKBJRGq8tLGwmDfOddIpOLg",
    authDomain: "shikoku-2027-wild.firebaseapp.com",
    messagingSenderId: "716208558777"
  },

  meta: {
    title: "2027 瀨戶內・四國冬日家族旅",
    subtitle: "台中 ↔ 高松｜4 人・8 天 7 夜",
    dateRange: "2027/01/06（三）– 01/13（三）",
    startDate: "2027-01-06",
    endDate: "2027-01-13",
    travelers: 4,
    routeSummary: "高松 3 晚 → 高知 2 晚 → 道後溫泉 1 晚 → 琴平 1 晚",
    lastUpdated: "2026-12-26",
    principles:
      "不去岡山、不住今治、只看毛巾美術館；兼顧 1/7 直島未休館（1/12 起年度維護）與 1/10 高知日曜市；全程換 3 次住宿。金刀比羅宮維持 Day 4（1/9），最後一晚住琴平純泡湯休息，不回高松市區。",
    googleMapsLinks: {
      mainDrive:
        "https://www.google.com/maps/dir/?api=1&origin=%E3%83%90%E3%82%B8%E3%82%A7%E3%83%83%E3%83%88%E3%83%AC%E3%83%B3%E3%82%BF%E3%82%AB%E3%83%BC%20%E9%AB%98%E6%9D%BE%E9%A7%85%E5%89%8D%E5%BA%97&destination=%E9%AB%98%E6%9D%BE%E7%A9%BA%E6%B8%AF&travelmode=driving&waypoints=%E9%87%91%E5%88%80%E6%AF%94%E7%BE%85%E5%AE%AE%7CANA%E3%82%AF%E3%83%A9%E3%82%A6%E3%83%B3%E3%83%97%E3%83%A9%E3%82%B6%E3%83%9B%E3%83%86%E3%83%AB%E9%AB%98%E7%9F%A5%7C%E6%9D%BE%E5%B1%B1%E5%9F%8E%7C%E5%A4%A7%E5%92%8C%E5%B1%8B%E5%88%A5%E8%8D%98%20%E9%81%93%E5%BE%8C%E6%B8%A9%E6%B3%89%7C%E3%82%BF%E3%82%AA%E3%83%AB%E7%BE%8E%E8%A1%93%E9%A4%A8%20%E4%BB%8A%E6%B2%BB%7C%E6%B9%AF%E5%85%83%E3%81%93%E3%82%93%E3%81%B4%E3%82%89%E6%B8%A9%E6%B3%89%E8%8F%AF%E3%81%AE%E6%B9%AF%20%E7%B4%85%E6%A2%85%E4%BA%AD",
      shodoshima:
        "https://www.google.com/maps/dir/?api=1&origin=%E5%9C%9F%E5%BA%84%E6%B8%AF%20%E5%B0%8F%E8%B1%86%E5%B3%B6&destination=%E5%9C%9F%E5%BA%84%E6%B8%AF%20%E5%B0%8F%E8%B1%86%E5%B3%B6&travelmode=driving&waypoints=%E5%AF%92%E9%9C%9E%E6%B8%93%E3%83%AD%E3%83%BC%E3%83%97%E3%82%A6%E3%82%A7%E3%82%A4%20%E7%B4%85%E9%9B%B2%E4%BA%AD%7C%E3%83%A4%E3%83%9E%E3%83%AD%E3%82%AF%E9%86%A4%E6%B2%B9%7C%E5%B0%8F%E8%B1%86%E5%B3%B6%E3%82%AA%E3%83%AA%E3%83%BC%E3%83%96%E5%85%AC%E5%9C%92%7C%E3%82%A8%E3%83%B3%E3%82%A8%E3%83%AB%E3%83%AD%E3%83%BC%E3%83%89%20%E5%B0%8F%E8%B1%86%E5%B3%B6"
    }
  },

  flights: {
    airline: "星宇航空 STARLUX",
    totalTwd: 46406,
    breakdown: "NT$22,526 ＋ NT$11,880 ＋ NT$12,000（4 張共 NT$46,406）",
    outbound: {
      code: "JX300",
      date: "2027-01-06（三）",
      from: "台中機場 RMQ",
      to: "高松機場 TAK",
      depart: "08:50",
      arrive: "12:20",
      duration: "約 2 小時 30 分"
    },
    inbound: {
      code: "JX301",
      date: "2027-01-13（三）",
      from: "高松機場 TAK",
      to: "台中機場 RMQ",
      depart: "13:20",
      arrive: "15:40",
      duration: "約 2 小時 20 分"
    }
  },

  alerts: [
    {
      id: "chichu",
      severity: "warning",
      tag: "Day 2 直島",
      expiresAfter: "2027-01-07",
      title: "地中美術館線上售票暫停中",
      detail:
        "2026-12-11 起因緊急維護暫停線上售票，維護期間僅現場售票（平日現場 ¥2,800／線上 ¥2,500）。設每週一複查，恢復即訂 1/7 上午場；若未恢復則 09:32 先現場買票。"
    },
    {
      id: "angel-road",
      severity: "info",
      tag: "Day 3 小豆島",
      expiresAfter: "2027-01-08",
      title: "天使之路潮汐窗在傍晚",
      detail:
        "1/8 白天中段淹沒（干潮約 04:58／18:46、日落約 17:08），下午窗約 15:30–16:00 才開始。已將天使之路排在 16:00–16:40，17:00 準時還車。出發前再確認土庄町官方預測。"
    },
    {
      id: "cancel-deadlines",
      severity: "urgent",
      tag: "訂房期限",
      expiresAfter: "2027-01-08",
      title: "免費取消最後期限提醒",
      deadlines: [
        { label: "高松 Airbnb：2027-01-01 16:00 前", until: "2027-01-01" },
        { label: "道後大和屋別荘：2027-01-03 前", until: "2027-01-03" },
        { label: "高知 ANA Crowne Plaza：2027-01-08 18:00 前", until: "2027-01-08" }
      ],
      detail:
        "高松 Airbnb：2027-01-01 16:00 前｜道後大和屋別荘：2027-01-03 前｜高知 ANA Crowne Plaza：2027-01-08 18:00 前。"
    }
  ],

  mapNodes: [
    {
      id: "takamatsu-airport",
      name: "高松機場",
      jp: "高松空港",
      x: 585,
      y: 168,
      days: [1, 8],
      type: "airport",
      summary: "Day 1 12:20 抵達，Day 8 11:00 還車、13:20 飛返台中。",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%AB%98%E6%9D%BE%E7%A9%BA%E6%B8%AF"
    },
    {
      id: "takamatsu",
      name: "高松市區・高松港",
      jp: "SETO BREEZE／栗林公園",
      x: 585,
      y: 126,
      days: [1, 2, 3, 4],
      type: "stay",
      summary: "連住 3 晚基地（1/6–1/9）。含栗林公園、高松港渡輪碼頭、1/9 Budget 取車。",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%AB%98%E6%9D%BE%E5%B8%82%E5%8F%A4%E9%A6%AC%E5%A0%B4%E7%94%BA4-1"
    },
    {
      id: "naoshima",
      name: "直島",
      jp: "地中美術館・本村・黃南瓜",
      x: 525,
      y: 76,
      days: [2],
      type: "island",
      summary: "Day 2（1/7）搭渡輪約 50 分登島，避開 1/12 起的年度休館。",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=%E7%9B%B4%E5%B3%B6+%E5%AE%AE%E6%B5%A6%E6%B8%AF"
    },
    {
      id: "shodoshima",
      name: "小豆島",
      jp: "寒霞溪・醬油・橄欖・天使之路",
      x: 665,
      y: 84,
      days: [3],
      type: "island",
      summary: "Day 3（1/8）ORIX 租小車環島約 46 km，16:00 逛天使之路夕陽。",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=%E5%9C%9F%E5%BA%84%E6%B8%AF+%E5%B0%8F%E8%B1%86%E5%B3%B6"
    },
    {
      id: "kotohira",
      name: "琴平・金刀比羅宮",
      jp: "御本宮 785 階・紅梅亭",
      x: 495,
      y: 178,
      days: [4, 7, 8],
      type: "stay",
      summary: "Day 4 登金刀比羅宮；Day 7 入住紅梅亭一泊二食純泡湯休息。",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%87%91%E5%88%80%E6%AF%94%E7%BE%85%E5%AE%AE"
    },
    {
      id: "kochi",
      name: "高知市區・桂濱",
      jp: "ANA Crowne Plaza・日曜市・弘人市場",
      x: 418,
      y: 332,
      days: [4, 5, 6],
      type: "stay",
      summary: "連住 2 晚（1/9–1/11）。步行 5 分可達弘人市場、高知城與 1/10 高知日曜市。",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=ANA%E3%82%AF%E3%83%A9%E3%82%A6%E3%83%B3%E3%83%97%E3%83%A9%E3%82%B6%E3%83%9B%E3%83%86%E3%83%AB%E9%AB%98%E7%9F%A5"
    },
    {
      id: "matsuyama",
      name: "松山城・道後溫泉",
      jp: "大和屋別荘・道後溫泉本館",
      x: 205,
      y: 202,
      days: [6, 7],
      type: "stay",
      summary: "Day 6 高知自駕 158 km 抵達，逛松山城、吃鯛めし、住大和屋別荘與本館泡湯。",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E5%92%8C%E5%B1%8B%E5%88%A5%E8%8D%98+%E9%81%93%E5%BE%8C%E6%B8%A9%E6%B3%89"
    },
    {
      id: "imabari",
      name: "今治毛巾美術館",
      jp: "タオル美術館",
      x: 280,
      y: 162,
      days: [7],
      type: "spot",
      summary: "Day 7（1/12）走免費國道 317 號約 1 小時抵達，停留 1.5 小時後上高速往琴平。",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%82%BF%E3%82%AA%E3%83%AB%E7%BE%8E%E8%A1%93%E9%A4%A8+%E4%BB%8A%E6%B2%BB"
    }
  ],

  mapRoutes: [
    { day: 1, from: "takamatsu-airport", to: "takamatsu", mode: "bus", label: "利木津巴士 ~16 km / 40分" },
    { day: 2, from: "takamatsu", to: "naoshima", mode: "ferry", label: "高松港渡輪往返 ~50分" },
    { day: 3, from: "takamatsu", to: "shodoshima", mode: "ferry", label: "土庄港渡輪 60分 ＋ 當地租車 46 km" },
    { day: 4, from: "takamatsu", to: "kotohira", mode: "car", label: "自駕取車出發 ~40 km / 55分" },
    { day: 4, from: "kotohira", to: "kochi", mode: "car", label: "高速往高知 ~105 km / 1小時24分" },
    { day: 6, from: "kochi", to: "matsuyama", mode: "car", label: "長途自駕往松山 ~158 km / 2小時11分" },
    { day: 7, from: "matsuyama", to: "imabari", mode: "car", label: "國道 317 號 ~40 km / 1小時" },
    { day: 7, from: "imabari", to: "kotohira", mode: "car", label: "高速往琴平 ~115 km / 1小時50分" },
    { day: 8, from: "kotohira", to: "takamatsu-airport", mode: "car", label: "機場還車 ~25 km / 35–50分" }
  ],

  days: [
    {
      day: 1,
      date: "1/6",
      weekday: "三",
      badge: "出發日",
      title: "台中 → 高松市區・栗林公園",
      stay: "Airbnb SETO BREEZE（高松 第 1 晚）",
      transport: "星宇 JX300 ＋ 利木津巴士 ＋ 步行/計程車",
      distance: "機場 → 住宿約 16 km",
      weather: {
        location: "高松市",
        icon: "🌤️",
        summary: "晴時多雲・乾冷少雨",
        tempMin: 3,
        tempMax: 10,
        windNote: "傍晚氣溫降幅較大",
        forecastUrl: "https://tenki.jp/forecast/8/40/7200/37201/",
        outfit: "洋蔥式穿法：發熱衣＋針織/刷毛中層＋防風羽絨或大衣；下機搭車移動方便穿脫，帶輕便圍巾。"
      },
      transitLegs: [
        "08:50–12:20 星宇 JX300（台中 RMQ → 高松 TAK）",
        "約 13:20 高松機場利木津巴士 → 13:59 瓦町（約 40–50 分）",
        "瓦町站步行約 7 分至 SETO BREEZE；栗林公園步行約 30 分或搭計程車 10 分"
      ],
      highlights: [
        "12:20 抵達高松機場，搭約 13:20 利木津巴士進市區",
        "14:30 寄放行李後散步或搭車逛栗林公園（1 月開園至 17:00）",
        "18:00 骨付鳥晚餐三選一：一鶴／蘭丸／寄鳥味鳥"
      ],
      notes: [
        "SETO BREEZE 11:30 起可寄放行李，16:00 後自助入住（2–3 樓無電梯）。",
        "利木津巴士配合台中航班約 13:20 發車、13:59 瓦町、14:10 高松站，出發前再確認一次。"
      ],
      events: [
        {
          id: "d1-1",
          time: "08:50",
          category: "transport",
          title: "台中機場出發（星宇航空 JX300）",
          detail: "飛行時間約 2 小時 30 分。",
          mapQuery: "台中清泉崗機場"
        },
        {
          id: "d1-2",
          time: "12:20",
          category: "transport",
          title: "抵達高松機場・入境與領行李",
          detail: "預留約 40–60 分鐘通關與領取行李。",
          mapQuery: "高松空港"
        },
        {
          id: "d1-3",
          time: "約 13:20",
          category: "transport",
          title: "搭利木津巴士進高松市區",
          detail: "車程約 40–50 分；約 13:20 發車 → 13:59 瓦町 → 14:10 高松站（出發前再確認官方時刻表）。",
          mapQuery: "瓦町駅"
        },
        {
          id: "d1-4",
          time: "約 14:30",
          category: "stay",
          title: "抵達 SETO BREEZE 寄放行李",
          detail: "古馬場町 4-1（瓦町站步行 7 分）。11:30 起可寄放行李，16:00 後入住。",
          mapQuery: "高松市古馬場町4-1"
        },
        {
          id: "d1-5",
          time: "15:00–16:30",
          category: "spot",
          title: "栗林公園（或北濱 Alley／中央商店街）",
          intro: "江戶時代大名庭園，擁有六座水池與十三座假山，被米其林綠色指南評為三星必遊名園。",
          detail: "從住宿步行約 30 分（2.2 km）或搭計程車約 10 分。1 月開園時間 07:00–17:00，門票 ¥410。",
          mapQuery: "栗林公園"
        },
        {
          id: "d1-6",
          time: "16:30",
          category: "stay",
          title: "回住宿辦理入住、稍作休息",
          detail: "確認碼 HMRYAMDMCQ（2–3 樓無電梯，留意長輩行李搬運）。",
          mapQuery: "高松市古馬場町4-1"
        },
        {
          id: "d1-7",
          time: "18:00",
          category: "food",
          title: "骨付鳥晚餐三選一",
          detail: "高松名物烤雞腿，可依現場候位與預約情況從下方三家擇一：",
          mapQuery: "骨付鳥 一鶴 高松",
          options: [
            { name: "一鶴（いっかく）", tag: "3.68・可訂 17:00", tel: "087-823-3711", tabelog: "https://tabelog.com/kagawa/A3701/A370101/37000018/", intro: "高松骨付鳥始祖名店，外皮酥脆、蒜香胡椒濃郁，分老雞「親鳥」與嫩雞「雛鳥」兩種口感。", mapQuery: "骨付鳥 一鶴 高松" },
            { name: "蘭丸（らんまる）", tag: "3.67・不可訂位", intro: "高松在地人氣居酒屋風格骨付鳥，炭烤香氣足、肉汁豐富，常須現場候位。", mapQuery: "蘭丸 高松 骨付鳥" },
            { name: "寄鳥味鳥（よりどりみどり）", tag: "3.49・4 人可訂", tel: "087-822-8247", tabelog: "https://tabelog.com/kagawa/A3701/A370101/37001222/", intro: "在地老字號骨付鳥專賣店，調味較溫潤順口不死鹹，家庭聚餐容易預約。", mapQuery: "寄鳥味鳥 高松" }
          ]
        }
      ]
    },
    {
      day: 2,
      date: "1/7",
      weekday: "四",
      badge: "藝術跳島",
      title: "直島一日遊（地中美術館・本村・黃南瓜）",
      stay: "Airbnb SETO BREEZE（高松 第 2 晚）",
      transport: "渡輪（高松港 ↔ 宮浦港）＋ 町營巴士＋Benesse 免費接駁",
      distance: "高松住宿→高松港 1.7 km｜渡輪單程 ~50 分",
      weather: {
        location: "直島（瀨戶內海）",
        icon: "🌬️",
        summary: "海風明顯・體感偏冷",
        tempMin: 3,
        tempMax: 9,
        windNote: "海邊與碼頭風大，體感約 2–5°C",
        forecastUrl: "https://tenki.jp/forecast/8/40/7200/37364/",
        outfit: "防風保暖重點！連帽防風外套＋毛帽/耳罩＋圍巾＋手套，海邊看黃南瓜風吹久了會冷，穿好走的止滑鞋。"
      },
      transitLegs: [
        "08:12 高松港渡輪（¥680，約 50 分）→ 09:02 宮浦港（備選高速船 07:20／09:20，¥1,590）",
        "09:06 町營巴士（¥100 備零錢）→ 09:20 つつじ荘 → 09:25 Benesse 免費接駁 → 09:32 地中美術館",
        "11:35 免費接駁 → 11:45 町營巴士 → 11:51 農協前（本村）（備選：11:05 接駁→11:30 巴士→11:36）",
        "14:29 農協前町營巴士 → 14:37 つつじ荘（黃南瓜旁；備選 14:05／14:56／15:40）",
        "16:13 つつじ荘末班配合渡輪巴士 → 16:26 宮浦港 → 17:00 末班渡輪（之後僅 19:45 高速船）"
      ],
      highlights: [
        "避開直島 1/12 起的年度維護休館",
        "09:06 町營巴士接 09:25 Benesse 接駁精準銜接地中美術館",
        "本村午餐三選一：あいすなお／maimai 漢堡／コンニチハ咖哩"
      ],
      notes: [
        "⚠️ 09:02 下船後請盡快去站牌排 09:06 町營巴士，每人備 ¥100 零錢！",
        "⚠️ 地中美術館線上售票自 2026-12-11 起暫停，維護期間僅現場售票（平日 ¥2,800／線上 ¥2,500）。",
        "回程 16:13 町營巴士是最後一班趕得上 17:00 渡輪的班次，請準時在つつじ荘候車。"
      ],
      events: [
        {
          id: "d2-1",
          time: "07:40",
          category: "transport",
          title: "從住宿出發往高松港",
          detail: "距離約 1.7 km，步行約 25 分，帶家人建議搭計程車約 10 分。",
          mapQuery: "高松港 旅客ターミナル"
        },
        {
          id: "d2-2",
          time: "08:12",
          category: "transport",
          title: "高松港搭渡輪前往直島宮浦港",
          detail: "航程約 50 分，票價 ¥680。（備選高速船 07:20／09:20，約 30 分，¥1,590）",
          mapQuery: "高松港 直島 フェリー乗り場"
        },
        {
          id: "d2-3",
          time: "09:02–09:32",
          category: "transport",
          title: "宮浦港 → 町營巴士 → Benesse 接駁往地中美術館",
          detail: "09:02 下船盡快排隊！09:06 町營巴士（¥100／人，備零錢）→ 09:20 つつじ荘著，換 09:25 免費接駁 → 09:32 抵地中美術館。",
          mapQuery: "直島 宮浦港"
        },
        {
          id: "d2-4",
          time: "09:32–11:30",
          category: "spot",
          title: "地中美術館（現場買票 → 10:00 開館參觀）",
          intro: "安藤忠雄設計的地下美術館，全館採自然光展現莫內《睡蓮》與詹姆斯・特瑞爾光影裝置。",
          detail: "線上售票暫停中，09:32 先現場買票（平日 ¥2,800），10:00 開館參觀至 11:30。",
          mapQuery: "地中美術館"
        },
        {
          id: "d2-5",
          time: "11:35–11:51",
          category: "transport",
          title: "免費接駁＋町營巴士前往本村",
          detail: "11:35 地中美術館接駁發 → つつじ荘換 11:45 町營巴士 → 11:51 農協前（本村）著。（備選 11:05 接駁→11:30 巴士→11:36 到）",
          mapQuery: "直島 本村"
        },
        {
          id: "d2-6",
          time: "12:00–14:30",
          category: "food",
          title: "本村家計畫 ＋ 午餐三選一",
          intro: "將直島古民宅改造為藝術空間的聚落計畫，可穿梭老屋感受建築與當代藝術的對話。",
          detail: "參觀本村聚落並於以下三家擇一享用午餐：",
          mapQuery: "あいすなお 直島",
          options: [
            { name: "あいすなお（aisunao）", tag: "3.39・建議預約 12:00", tel: "087-892-3830", tabelog: "https://tabelog.com/kagawa/A3701/A370103/37005510/", intro: "直島古民家改建的純素健康定食店，主打香川在地食材糙米飯與溫潤豆乳味噌湯。", mapQuery: "あいすなお 直島" },
            { name: "maimai（まいまい）", tag: "3.27・本村", intro: "主打直島名物「鰤魚漢堡」，現炸鮮嫩魚排搭配特製醬汁，輕鬆好入口。", mapQuery: "maimai 直島" },
            { name: "コンニチハ（海景咖哩）", tag: "3.25・海景", intro: "本村港邊的復古海景咖啡廳，窗邊可眺望瀨戶內海，招牌是香料濃郁的日式咖哩飯。", mapQuery: "コンニチハ 直島" }
          ]
        },
        {
          id: "d2-7",
          time: "14:29",
          category: "transport",
          title: "搭町營巴士農協前發 → 14:37 つつじ荘著",
          detail: "黃南瓜就在つつじ荘旁邊！（備選班次：14:05／14:56／15:40）",
          mapQuery: "つつじ荘 直島"
        },
        {
          id: "d2-8",
          time: "14:40–16:00",
          category: "spot",
          title: "草間彌生《黃南瓜》・海邊散步",
          intro: "直島最具代表性的海邊地標，鮮黃黑點巨型南瓜雕塑與藍天大海相映，必拍打卡點。",
          detail: "瀨戶內海經典地標拍照、海濱散策。",
          mapQuery: "草間彌生 黄色かぼちゃ 直島"
        },
        {
          id: "d2-9",
          time: "16:13–17:00",
          category: "transport",
          title: "つつじ荘末班巴士 → 宮浦港 17:00 末班渡輪回高松",
          detail: "16:13 町營巴士つつじ荘發（最後一班趕得上渡輪）→ 16:26 宮浦港著；17:00 渡輪出發約 60 分抵高松（之後只剩 19:45 高速船）。",
          mapQuery: "直島 宮浦港"
        },
        {
          id: "d2-10",
          time: "18:30",
          category: "food",
          title: "高松晚餐三選一",
          detail: "從直島返高松後可於以下三家擇一（與 Day 3 高松晚餐互選）：",
          mapQuery: "れんげ料理店 高松",
          options: [
            { name: "れんげ料理店", tag: "3.75・務必預約", tel: "087-862-5611", tabelog: "https://tabelog.com/kagawa/A3701/A370101/37006501/", intro: "高松超高評價居酒屋割烹，使用瀨戶內海當季鮮魚與讚岐食材，料理精緻深受當地人喜愛。", mapQuery: "れんげ料理店 高松" },
            { name: "浜海道", tag: "3.59・海鮮", intro: "漁港直送平價海鮮居酒屋，生魚片與壽司新鮮豪邁，選擇多且氣氛熱鬧。", mapQuery: "浜海道 高松" },
            { name: "鶴丸（手打ちうどん）", tag: "3.76・20:00 後宵夜", intro: "高松夜宵傳奇名店，現打彈牙烏龍麵搭配微辣濃郁咖哩湯頭，晚上八點後才營業。", mapQuery: "鶴丸 手打ちうどん 高松" }
          ]
        }
      ]
    },
    {
      day: 3,
      date: "1/8",
      weekday: "五",
      badge: "跳島自駕",
      title: "小豆島一日遊（寒霞溪・醬油・橄欖・天使之路）",
      stay: "Airbnb SETO BREEZE（高松 第 3 晚）",
      transport: "渡輪（高松港 ↔ 土庄港）＋ ORIX 當地租車（SA 級禁菸）",
      distance: "島上環島約 46 km（純開車約 1.5 小時）",
      weather: {
        location: "小豆島・寒霞溪山頂",
        icon: "🏔️",
        summary: "平地晴冷・山頂低溫",
        tempMin: 2,
        tempMax: 9,
        windNote: "寒霞溪山頂海拔較高約低 4–5°C，16:00 天使之路海邊風冷",
        forecastUrl: "https://tenki.jp/forecast/8/40/7200/37322/",
        outfit: "保暖防風外套＋暖暖包備用（山頂與夕陽海邊很實用），平底好走鞋方便走天使之路砂洲。"
      },
      transitLegs: [
        "09:00 高松港渡輪 → 10:00 土庄港（¥700，備用去程 06:25/07:20/08:02 或 10:00/10:40/11:35）",
        "10:00 ORIX 小豆島店取車 → 寒霞溪（17.4 km, 25–30 分）→ ヤマロク醬油（20 分）→ 橄欖公園（20 分）→ 天使之路（15 分）",
        "17:00 準時還車 → 17:30 土庄港渡輪 → 18:30 高松港（可用後班 18:40/20:10；19:30 不可搭）"
      ],
      highlights: [
        "10:00 土庄港 ORIX 取車（預約號 W8397007）",
        "午餐三選一：忠左衛門橄欖義式／レストレア醤丼／サン・オリーブ",
        "16:00–16:40 夕陽天使之路，17:00 準時還車"
      ],
      notes: [
        "回程土庄→高松 19:30 平日為危險物車輛指定便，一般旅客不能搭！可用 17:30、18:40 或 20:10。",
        "天使之路 1/8 下午潮汐窗約 15:30–16:00 後出現、日落約 17:08，務必 16:40 前離開趕 17:00 還車。"
      ],
      events: [
        {
          id: "d3-1",
          time: "08:15",
          category: "transport",
          title: "從住宿出發往高松港",
          detail: "步行約 25 分，或搭計程車約 10 分。",
          mapQuery: "高松港 旅客ターミナル"
        },
        {
          id: "d3-2",
          time: "09:00",
          category: "transport",
          title: "高松港搭渡輪前往小豆島土庄港",
          detail: "航程約 60 分，¥700（高速船 ¥1,400 貴一倍，不搭）。",
          mapQuery: "高松港 小豆島 フェリー乗り場"
        },
        {
          id: "d3-3",
          time: "10:00",
          category: "transport",
          title: "抵達土庄港・ORIX 小豆島店取車出發",
          detail: "預約號 W8397007（SA CLASS 禁菸，快速取車，¥9,680 店鋪付款）。取車後開往寒霞溪（約 17.4 km，25–30 分）。",
          mapQuery: "オリックスレンタカー 小豆島店"
        },
        {
          id: "d3-4",
          time: "10:30–12:15",
          category: "spot",
          title: "寒霞溪纜車 ＋ 山頂觀景",
          intro: "日本三大溪谷之一，搭纜車俯瞰奇岩絕壁與瀨戶內海景致，山頂展望台視野遼闊。",
          detail: "冬季纜車 08:30/08:36–16:30，來回票價 ¥2,160。來回含停留約 1 小時 30 分。",
          mapQuery: "寒霞渓ロープウェイ 紅雲亭"
        },
        {
          id: "d3-5",
          time: "12:15–13:30",
          category: "food",
          title: "ヤマロク醬油參觀 ＋ 午餐三選一",
          intro: "創業逾150年的老字號醬油蔵，堅持使用百年杉木桶天然發酵，可試吃濃醇醬油布丁。",
          detail: "從寒霞溪開車約 20 分抵達。參觀後可從以下三家擇一午餐：",
          mapQuery: "ヤマロク醤油",
          options: [
            { name: "忠左衛門", tag: "3.49・可預約", tel: "0879-75-1188", intro: "井上誠耕園直營餐廳，以自家新鮮橄欖油入菜的義式料理與麵包沾醬深受歡迎。", mapQuery: "忠左衛門 小豆島" },
            { name: "レストレア（Restrea）", tag: "3.45・醤丼", intro: "小豆島「醬之鄉」人氣餐廳，將當地名產佃煮與木桶醬油融入特製「醤丼」飯食。", mapQuery: "レストレア 小豆島" },
            { name: "サン・オリーブ", tag: "3.33・橄欖公園內", intro: "位於橄欖公園內的景觀餐廳，可邊眺望瀨戶內海邊享用橄欖牛與在地定食，停車順路。", mapQuery: "小豆島オリーブ公園" }
          ]
        },
        {
          id: "d3-6",
          time: "13:30–15:30",
          category: "spot",
          title: "小豆島橄欖公園",
          intro: "日本橄欖栽培發源地，園內希臘風車與地中海風情建築搭配瀨戶內海景，可借掃帚拍照。",
          detail: "從ヤマロク醬油開車約 20 分。希臘風車、橄欖園散策與買伴手禮。",
          mapQuery: "小豆島オリーブ公園"
        },
        {
          id: "d3-7",
          time: "15:30–16:40",
          category: "spot",
          title: "天使之路（夕陽潮汐時段）",
          intro: "每天僅退潮兩次才浮現的砂洲步道，相傳與重要的人牽手走過就能實現心願，夕陽極美。",
          detail: "開車回土庄約 15 分。1/8 下午窗約 15:30–16:00 出現（日落約 17:08）。務必於 16:40 前離開以準時還車！",
          mapQuery: "エンジェルロード 小豆島"
        },
        {
          id: "d3-8",
          time: "17:00",
          category: "transport",
          title: "ORIX 小豆島店還車",
          detail: "預約還車時間 17:00（土庄港旁）。",
          mapQuery: "オリックスレンタカー 小豆島店"
        },
        {
          id: "d3-9",
          time: "17:30",
          category: "transport",
          title: "土庄港搭渡輪返回高松港",
          detail: "航程約 60 分，¥700。18:30 抵達高松港。（可用後班：18:40 或 20:10；19:30 一般旅客不可搭）",
          mapQuery: "土庄港 小豆島"
        },
        {
          id: "d3-10",
          time: "19:00",
          category: "food",
          title: "高松晚餐三選一",
          detail: "回高松最後一晚，可從以下三家擇一用餐：",
          mapQuery: "れんげ料理店 高松",
          options: [
            { name: "れんげ料理店", tag: "3.75・務必預約", tel: "087-862-5611", tabelog: "https://tabelog.com/kagawa/A3701/A370101/37006501/", intro: "高松超高評價居酒屋割烹，使用瀨戶內海當季鮮魚與讚岐食材，料理精緻深受當地人喜愛。", mapQuery: "れんげ料理店 高松" },
            { name: "浜海道", tag: "3.59・海鮮", intro: "漁港直送平價海鮮居酒屋，生魚片與壽司新鮮豪邁，選擇多且氣氛熱鬧。", mapQuery: "浜海道 高松" },
            { name: "鶴丸（手打ちうどん）", tag: "3.76・20:00 後宵夜", intro: "高松夜宵傳奇名店，現打彈牙烏龍麵搭配微辣濃郁咖哩湯頭，晚上八點後才營業。", mapQuery: "鶴丸 手打ちうどん 高松" }
          ]
        }
      ]
    },
    {
      day: 4,
      date: "1/9",
      weekday: "六",
      badge: "三連休・開始自駕",
      title: "高松取車 → 金刀比羅宮 → 高知",
      stay: "ANA Crowne Plaza Kochi（高知 第 1 晚）",
      transport: "Budget WA 級 7–8 人座自駕",
      distance: "合計約 145 km（高松→琴平 ~40 km；琴平→高知 ~105 km）",
      weather: {
        location: "琴平 → 高知",
        icon: "☀️",
        summary: "晴朗微冷・爬階易出汗",
        tempMin: 3,
        tempMax: 12,
        windNote: "爬金刀比羅宮 785 階會熱，過山到高知後陽光較暖",
        forecastUrl: "https://tenki.jp/forecast/8/42/7400/39201/",
        outfit: "爬階梯一定要洋蔥式！內層透氣排汗＋前開拉鍊外層方便邊爬邊脫，務必穿抓地力佳的運動鞋。"
      },
      transitLegs: [
        "08:30 住宿搭計程車 → 09:00 Budget 高松站前店取車（WA 級 7–8 人座）",
        "09:30 開車往琴平金刀比羅宮（約 36–42 km，50–55 分）",
        "13:00 上高松自動車道／高知道往高知（約 105 km，1 小時 24 分，過路費 ~¥2,680）"
      ],
      restStops: [
        "道の駅 滝宮（國道32號幾乎不繞路）：草莓甜點「うふ、いちご」1月草莓聖代（停30分）＋產直市場＋自助烏龍",
        "高速段二選一：立川PA（立川そば熱蕎麥，停20分）或 南國SA（いも天＋芋けんぴ/ミレー土產，停20–40分）",
        "備案：道の駅 大杉（碁石茶，需下高速繞30分以上，當天時間緊不建議硬塞）"
      ],
      highlights: [
        "09:00 Budget 櫃檯取車（台灣駕照＋日文譯本＋護照）",
        "10:30 登金刀比羅宮御本宮 785 階 ＋ 琴平烏龍麵三選一",
        "17:30 弘人市場晚餐三選一（或改需預約的黒尊）"
      ],
      notes: [
        "線上 check-in 僅支援日本駕照，不用再試，直接於 09:00 到櫃檯辦理（預留 20–30 分）。",
        "ETC 卡 ¥330 已確認加租，高速過路費於 1/13 還車時統一結算。",
        "週六弘人市場人潮擁擠，建議先佔座位再分頭買餐點。",
        "🍓 沿路休息站（1/9）：國道32號「道の駅 滝宮」（草莓甜點「うふ、いちご」聖代＋產直市場＋自助烏龍，停30分）；高速段二選一「立川PA」（立川そば熱蕎麥，停20分）或「南國SA」（いも天＋芋けんぴ，停20–40分）。備案「道の駅 大杉」需繞30分以上不建議硬塞。"
      ],
      events: [
        {
          id: "d4-1",
          time: "08:30",
          category: "stay",
          title: "SETO BREEZE 退房 → 搭計程車往高松站前 Budget",
          detail: "計程車車程約 10 分。",
          mapQuery: "バジェットレンタカー 高松駅前店"
        },
        {
          id: "d4-2",
          time: "09:00",
          category: "transport",
          title: "Budget 櫃檯辦理取車（WA 級 7–8 人座）",
          detail: "預約號 RC42461390812193210，含 CDW+NOC ¥68,115 現地付款＋ETC 卡 ¥330。帶台灣駕照＋日文譯本＋護照。",
          mapQuery: "バジェットレンタカー 高松駅前店"
        },
        {
          id: "d4-3",
          time: "09:30",
          category: "transport",
          title: "開車出發前往琴平",
          detail: "約 36–42 km，車程約 50–55 分。",
          mapQuery: "金刀比羅宮"
        },
        {
          id: "d4-4",
          time: "10:30–12:00",
          category: "spot",
          title: "金刀比羅宮（登階至御本宮 785 階）",
          intro: "日本全國金比羅神社總本宮，守護海上與交通安全；登 785 階至御本宮可遠眺讚岐平原。",
          detail: "含上下階與休息約 1 小時 30 分。可視長輩腳程放慢步調。",
          mapQuery: "金刀比羅宮"
        },
        {
          id: "d4-5",
          time: "12:00–13:00",
          category: "food",
          title: "琴平午餐三選一・順逛門前町",
          detail: "參拜下山後於表參道／門前町擇一享用讚岐烏龍麵：",
          mapQuery: "こんぴらうどん 本店",
          options: [
            { name: "こんぴらうどん 本店", tag: "3.57・表參道", intro: "金刀比羅宮參道老字號讚岐烏龍麵，麵條Q彈滑順，湯頭帶有濃郁柴魚高湯香氣。", mapQuery: "こんぴらうどん 本店" },
            { name: "狸屋", tag: "3.26・門前町", intro: "位於門前町的傳統烏龍麵店，店內空間寬敞好坐，爬完金刀比羅宮後來碗熱湯麵很舒緩。", mapQuery: "狸屋 琴平" },
            { name: "虎屋うどん", tag: "3.34・門前町", intro: "百年老旅館經營的烏龍麵名店，口感紮實有嚼勁，搭配現炸天婦羅相當對味。", mapQuery: "虎屋うどん 琴平" }
          ]
        },
        {
          id: "d4-6",
          time: "13:00",
          category: "transport",
          title: "上高速公路開往高知",
          detail: "約 105 km，高速車程約 1 小時 24 分（含休息約 1 小時 45 分；過路費約 ¥2,680）。",
          mapQuery: "ANAクラウンプラザホテル高知"
        },
        {
          id: "d4-7",
          time: "約 15:00",
          category: "stay",
          title: "入住 ANA Crowne Plaza Kochi",
          detail: "2 間 Twin Premium（確認號 22004003 / 85450352），停車 ¥1,500／日。",
          mapQuery: "ANAクラウンプラザホテル高知"
        },
        {
          id: "d4-8",
          time: "17:30",
          category: "food",
          title: "弘人市場晚餐三選一（週六擁擠・先佔桌）",
          intro: "高知最熱鬧的室內美食市集，聚集數十家屋台料理，必吃現烤稻草燒鰹魚半敲燒。",
          detail: "週六晚間擁擠建議先佔桌再分頭買；若怕人擠可改預約「黒尊」：",
          mapQuery: "ひろめ市場",
          options: [
            { name: "やいろ亭", tag: "3.57・只收現金", intro: "弘人市場公認必吃攤位，現點現烤的鹽味稻草燒鰹魚厚切鮮甜，配生蒜片超絕配。", mapQuery: "やいろ亭 ひろめ市場" },
            { name: "明神丸（弘人市場店）", tag: "3.52・先佔桌", intro: "高知知名漁師直營連鎖，現場大火炙燒鰹魚秀視覺震撼，可點鹽味或醬汁半敲燒。", mapQuery: "明神丸 ひろめ市場" },
            { name: "司食堂（弘人市場內）", tag: "老字號・先佔桌", intro: "百年老店土佐料理「司」設於市場的平價分店，除鰹魚外也有多樣高知鄉土炸物小菜。", mapQuery: "司食堂 ひろめ市場" },
            { name: "黒尊（替代弘人市場）", tag: "3.70・必須預約", tel: "088-873-2624", tabelog: "https://tabelog.com/kochi/A3901/A390101/39000063/", intro: "若怕週六弘人市場太擠的首選，無菜單海鮮料理份量澎湃新鮮，是高知排隊名店。", mapQuery: "黒尊 高知" }
          ]
        }
      ]
    },
    {
      day: 5,
      date: "1/10",
      weekday: "日",
      badge: "三連休・週日限定",
      title: "高知日曜市・高知城・桂濱（彈性）",
      stay: "ANA Crowne Plaza Kochi（高知 第 2 晚）",
      transport: "市區步行（0.7 km 內）＋ 下午可選短程自駕",
      distance: "飯店→市區各點均 0.7 km 內（桂濱單程開車 ~30 分）",
      weather: {
        location: "高知市區・桂濱",
        icon: "🌤️",
        summary: "南國陽光較暖・早晚微涼",
        tempMin: 3,
        tempMax: 13,
        windNote: "早上 08:00 逛日曜市氣溫約 4–6°C，下午若去桂濱海邊風較強",
        forecastUrl: "https://tenki.jp/forecast/8/42/7400/39201/",
        outfit: "中層保暖毛衣＋防風外套，準備一個可折疊環保袋方便在日曜市買水果與いも天！"
      },
      transitLegs: [
        "飯店 → 追手筋日曜市 → 高知城 → 弘人市場：全數在 0.7 km 內，步行約 5 分鐘",
        "下午若去桂濱：開車單程約 30 分鐘（視長輩體力彈性決定）"
      ],
      highlights: [
        "08:00 僅週日營業的「高知日曜市」（約 300 攤）",
        "10:30 高知城天守（門票 ¥500）",
        "午晚餐三選一：かとう／三木ドゥーブル／どんこ／明神丸本店"
      ],
      notes: [
        "飯店到弘人市場、高知城、日曜市都在 0.7 km 內，完全不需開車。",
        "日曜市趁早逛人潮較少，推薦買炸地瓜（いも天）、當季文旦與橘子。"
      ],
      events: [
        {
          id: "d5-1",
          time: "08:00–10:00",
          category: "spot",
          title: "高知日曜市（週日限定早市）",
          intro: "擁有三百年歷史的週日限定露天早市，全長約一公里三百多攤，販售鮮果、炸地瓜與雜貨。",
          detail: "從飯店步行約 5 分，約 300 攤沿追手筋展開，趁早逛約 2 小時。",
          mapQuery: "高知 日曜市 追手筋"
        },
        {
          id: "d5-2",
          time: "10:30–11:30",
          category: "spot",
          title: "高知城參觀",
          intro: "日本僅存十二座江戶時代現存天守之一，本丸御殿與天守完整保存，登頂可俯瞰高知市景。",
          detail: "從日曜市步行約 5 分。開放 09:00–17:00（最後入館 16:30），門票 ¥500，參觀約 1 小時。",
          mapQuery: "高知城"
        },
        {
          id: "d5-3",
          time: "12:00",
          category: "food",
          title: "高知午餐三選一 ＋ 回飯店午休",
          detail: "逛完高知城後擇一用餐並回飯店休息充電：",
          mapQuery: "季節料理 かとう 高知",
          options: [
            { name: "季節料理 かとう", tag: "11:00 開店就去", tel: "088-855-7557", intro: "高知在地評價極高的和食料理，午間「鰹魚半敲燒御膳」鮮度極佳且環境舒適好坐。", mapQuery: "季節料理 かとう 高知" },
            { name: "三木ドゥーブル（法式）", tag: "3.36・換口味", intro: "想換口味的好選擇，結合高知在地蔬果與肉品的精緻平價法式小館午餐。", mapQuery: "三木ドゥーブル 高知" },
            { name: "いも天 ＋ 市場攤位輕食", tag: "3.48・日曜市必吃", intro: "週日早市人氣排隊炸地瓜「いも天」，外皮微甜酥脆、內裡鬆軟，邊逛邊吃最道地。", mapQuery: "日曜市 いも天 高知" }
          ]
        },
        {
          id: "d5-4",
          time: "14:00",
          category: "spot",
          title: "下午彈性行程：桂濱 or 市區慢逛",
          intro: "面向太平洋的弓形海灘，以松林、五色礫石與坂本龍馬銅像聞名，海風遼闊壯麗。",
          detail: "若開車往桂濱（阪本龍馬像、太平洋海景）約 30 分車程，停留約 1 小時 30 分；或市區商店街輕鬆逛。",
          mapQuery: "桂浜"
        },
        {
          id: "d5-5",
          time: "18:00",
          category: "food",
          title: "高知晚餐三選一",
          detail: "高知最後一晚，以下三家皆為高評價在地料理（建議預約）：",
          mapQuery: "どんこ 高知",
          options: [
            { name: "どんこ", tag: "3.77・必須預約", tel: "088-875-2424", intro: "高知 Tabelog 高分居酒屋，以極新鮮土佐生魚片與季節下酒菜聞名，一位難求。", mapQuery: "どんこ 高知" },
            { name: "明神丸 本店", tag: "3.57・可訂位", tel: "088-820-6505", tabelog: "https://tabelog.com/kochi/A3901/A390101/39005994/", intro: "比弘人市場更寬敞舒適的本店，可事先訂位免去搶座位壓力，輕鬆享用稻草燒鰹魚。", mapQuery: "明神丸 本店 高知" },
            { name: "季節料理 かとう", tag: "可訂位・在地料理", tel: "088-855-7557", intro: "適合長輩一同聚餐的安靜和食店，能細細品嚐高知當季魚鮮與溫熱鍋物。", mapQuery: "季節料理 かとう 高知" }
          ]
        }
      ]
    },
    {
      day: 6,
      date: "1/11",
      weekday: "一",
      badge: "成人の日（三連休最終日）",
      title: "高知 → 松山城 → 道後溫泉",
      stay: "大和屋別荘（道後溫泉 一泊朝食）",
      transport: "全程自駕（本趟最長駕駛段）",
      distance: "高知 → 松山約 158 km ＋ 往道後約 3 km",
      weather: {
        location: "松山・道後溫泉",
        icon: "♨️",
        summary: "山區路途較冷・夜間泡湯宜人",
        tempMin: 2,
        tempMax: 10,
        windNote: "早上經四國山地高速氣溫偏低，晚上穿浴衣/外套逛道後街溫差大",
        forecastUrl: "https://tenki.jp/forecast/8/41/7310/38201/",
        outfit: "長途乘車選寬鬆舒適褲裝＋保暖外套；晚上去道後溫泉本館可穿好穿脫的鞋與保暖大衣。"
      },
      transitLegs: [
        "09:00 高知退房 → 高知道／松山道往松山（約 158 km，純車程 2 小時 11 分，含休息抓 2.5 小時，過路費 ~¥3,740）",
        "14:30 松山城一帶開車往道後溫泉（約 3 km，10 分）",
        "道後區內全部步行（大和屋別荘 ↔ 道後溫泉本館／商店街）"
      ],
      restStops: [
        "道の駅 霧の森（新宮IC下1分）：霧の森大福＋茶フェ喝新宮茶（停30–45分；1/11祝日應有營業、改1/12休，出發前再確認；午餐可在這解決、松山城往後挪）",
        "石鎚山SA（下り）：蛇口蜜柑汁水龍頭（兩種口味，停15分）"
      ],
      highlights: [
        "12:00–13:30 松山城纜車（視爸媽體力可取消直奔道後）",
        "松山午餐三選一：ことり鍋燒烏龍／五志喜／丸水",
        "17:30 先吃道後鯛めし晚餐，19:30 再去道後溫泉本館泡湯"
      ],
      notes: [
        "大和屋別荘晚餐已決定不向旅館加購，改去道後街上吃鯛めし！",
        "ことり鍋燒烏龍賣完提早關，若要吃建議 13:00 前到。",
        "道後晚餐務必「先吃飯、再泡湯」，多數鯛めし店 21:00 打烊且不可訂位。",
        "🍵 沿路休息站（1/11）：「道の駅 霧の森」（新宮IC下1分，霧の森大福＋茶フェ喝新宮茶，停30–45分；1/11祝日應有營業、改1/12休，出發前再確認；午餐可在這解決、松山城往後挪）；「石鎚山SA（下り）」（蛇口蜜柑汁水龍頭兩種口味，停15分）。"
      ],
      events: [
        {
          id: "d6-1",
          time: "09:00",
          category: "transport",
          title: "高知退房・開車前往松山",
          detail: "約 158 km（純車程約 2 小時 11 分，含休息站抓 2 小時 30 分；有料道路過路費約 ¥3,740）。",
          mapQuery: "松山城ロープウェイ東雲口駅舎"
        },
        {
          id: "d6-2",
          time: "約 11:30",
          category: "transport",
          title: "抵達松山城一帶停車",
          detail: "停放東雲口纜車站周邊停車場。",
          mapQuery: "松山城ロープウェイ東雲口駅舎"
        },
        {
          id: "d6-3",
          time: "12:00–13:30",
          category: "spot",
          title: "松山城（纜車上山・彈性景點）",
          intro: "日本現存十二天守之一，搭纜車上勝山山頂，城郭雄偉且可360度遠眺松山市區與海景。",
          detail: "12–1 月天守 09:00–16:30（最後入場 16:00），纜車 08:30–17:00。若爸媽體力較累可跳過直接前往道後休息。",
          mapQuery: "松山城"
        },
        {
          id: "d6-4",
          time: "13:30",
          category: "food",
          title: "松山午餐三選一",
          detail: "松山城周邊用餐，可從以下三家擇一：",
          mapQuery: "ことり 鍋焼きうどん 松山",
          options: [
            { name: "ことり（鍋燒烏龍麵）", tag: "3.64・建議 13:00 前到", intro: "松山靈魂美食，用鋁鍋盛裝的甘甜高湯烏龍麵配牛肉與蛋，店內復古溫馨，賣完提早關。", mapQuery: "ことり 鍋焼きうどん 松山" },
            { name: "五志喜（鄉土料理）", tag: "3.49・可訂位", tel: "089-933-3838", intro: "創業逾三百八十年的愛媛鄉土料理老舖，招牌五色麵線與松山鯛めし一次滿足。", mapQuery: "五志喜 松山" },
            { name: "丸水 松山店", tag: "鯛めし・與晚餐擇一", intro: "百年宇和島鯛めし老店於松山市區的分店，生鯛魚片淋蛋黃醬汁拌熱飯，鮮甜滑順。", mapQuery: "丸水 松山" }
          ]
        },
        {
          id: "d6-5",
          time: "14:30–15:00",
          category: "stay",
          title: "開車往道後（約 10 分）→ 入住大和屋別荘",
          intro: "道後溫泉區的高級純和風旅館，全館僅十餘間客房，以細緻女將款待與靜謐庭園聞名。",
          detail: "距離約 3 km。辦理入住（預約號 IK1765888544，1 台免費停車），在房間泡茶休息、逛道後商店街。",
          mapQuery: "大和屋別荘 道後温泉"
        },
        {
          id: "d6-6",
          time: "17:30",
          category: "food",
          title: "道後晚餐三選一（先吃再泡本館）",
          detail: "不向旅館加購晚餐，鯛めし名店多營業至 21:00 且賣完提早關，建議先吃再泡湯：",
          mapQuery: "松山鯛めし秋嘉 道後店",
          options: [
            { name: "松山鯛めし秋嘉（道後店）", tag: "3.51・不可訂位", intro: "同時提供宇和島生魚片派與松山炊飯派兩種鯛めし，一次比較兩種在地吃法。", mapQuery: "松山鯛めし秋嘉 道後店" },
            { name: "丸水 道後店", tag: "3.49・不可訂位", intro: "百年宇和島鯛めし專賣店，生魚片新鮮彈牙，建議 17:30 先吃以免賣完。", mapQuery: "丸水 道後店" },
            { name: "道後鯛将", tag: "3.47・可訂位・至 24:00", tel: "050-5485-1332", intro: "少數可預約的道後居酒屋，除鯛めし外還有豐富愛媛海鮮與地酒，適合慢慢小酌。", mapQuery: "道後鯛将" },
            { name: "かどや 椿坂店（備選）", tag: "3.41・年中無休", intro: "宇和島鯛めし老字號連鎖店，座位較多且全年無休，若前幾家客滿或公休的好備案。", mapQuery: "かどや 道後椿坂店" }
          ]
        },
        {
          id: "d6-7",
          time: "19:30",
          category: "spot",
          title: "道後溫泉本館泡湯",
          intro: "擁有三千年歷史的日本最古溫泉之一，木造三層建築為國家重要文化財，神之湯泉質滑順。",
          detail: "營業 06:00–23:00，神之湯 ¥700。享受千年古湯夜色與溫泉街散步。",
          mapQuery: "道後温泉本館"
        }
      ]
    },
    {
      day: 7,
      date: "1/12",
      weekday: "二",
      badge: "溫泉療癒日",
      title: "道後 → 今治毛巾美術館 → 琴平紅梅亭",
      stay: "湯元こんぴら温泉華の湯 紅梅亭（琴平 一泊二食）",
      transport: "免費國道 317 號（約 1 小時）＋ 高速公路往琴平",
      distance: "合計約 155 km（道後→毛巾 ~40 km；毛巾→琴平 ~115 km）",
      weather: {
        location: "今治 → 琴平",
        icon: "⛅",
        summary: "乾冷多雲・山線國道涼爽",
        tempMin: 2,
        tempMax: 10,
        windNote: "國道 317 號經玉川山區較涼，抵達紅梅亭後純室內泡湯很舒適",
        forecastUrl: "https://tenki.jp/forecast/8/40/7200/37403/",
        outfit: "輕鬆休閒服＋大衣即可，紅梅亭會提供館內浴衣，記得把前幾天戰利品整理裝箱。"
      },
      transitLegs: [
        "10:00 道後退房 → 免費國道 317 號往今治毛巾美術館（約 40 km，1 小時）",
        "13:30（最晚 14:30）毛巾美術館 → 松山道／高松道往琴平紅梅亭（約 115 km，1 小時 50 分）"
      ],
      restStops: [
        "石鎚山SA（上り）：しまなみ塩バニラ霜淇淋＋蜜柑汁（停15分，零繞路）",
        "豊浜SA（看進度決定）：瀨戶內海景＋伯方鹽大福",
        "⚠️ 時間提醒：14:30 離開、16:30 到紅梅亭緩衝僅約10分，若要停一站需提早 14:00–14:15 離開毛巾美術館"
      ],
      highlights: [
        "07:30–08:30 在大和屋別荘房內享用日式朝食",
        "今治午餐三選一：重松飯店燒豚玉子飯／伊豫水軍／松製麺所",
        "14:30 前務必離開上高速，16:30 抵紅梅亭、17:50 享用會席晚餐"
      ],
      notes: [
        "紅梅亭晚餐基本會席 17:50 開始（最晚 19:30 入席），從毛巾美術館最晚 14:30 要離開！",
        "最後一晚純泡湯休息，可在琴平門前町散步、採買整箱。",
        "🍦 沿路休息站（1/12 時間緊只停一站）：「石鎚山SA（上り）」（しまなみ塩バニラ霜淇淋＋蜜柑汁，停15分零繞路）或「豊浜SA」（瀨戶內海景＋伯方鹽大福）看進度決定。若要停一站需提早 14:00–14:15 離開毛巾美術館。"
      ],
      events: [
        {
          id: "d7-1",
          time: "07:30–08:30",
          category: "food",
          title: "大和屋別荘房內早餐",
          detail: "房內早餐提供時段 7:30–9:30，悠閒享用後整裝。",
          mapQuery: "大和屋別荘 道後温泉"
        },
        {
          id: "d7-2",
          time: "10:00",
          category: "transport",
          title: "退房出發往今治毛巾美術館",
          detail: "走免費國道 317 號約 40 km，車程約 1 小時。",
          mapQuery: "タオル美術館 今治"
        },
        {
          id: "d7-3",
          time: "11:00–12:30",
          category: "spot",
          title: "今治毛巾美術館",
          intro: "全球首座以毛巾為主題的美術館，結合精緻織品藝術展、歐洲庭園與今治認證毛巾專賣。",
          detail: "開館 09:30–18:00（2027/1/12 正常開館），停留約 1.5 小時欣賞展覽與採購高品質今治毛巾。",
          mapQuery: "タオル美術館 今治"
        },
        {
          id: "d7-4",
          time: "12:30",
          category: "food",
          title: "今治午餐三選一",
          detail: "參觀毛巾美術館後擇一用餐，最晚 14:30 需出發上高速往琴平：",
          mapQuery: "重松飯店 今治",
          options: [
            { name: "重松飯店（燒豚玉子飯）", tag: "3.49・週二 11:45–13:45", intro: "今治名物「燒豚玉子飯」元祖名店，叉燒肉配半熟荷包蛋與甜鹹醬汁，非常下飯。", mapQuery: "重松飯店 今治" },
            { name: "伊豫水軍（海景料理）", tag: "3.52・可訂位・好停車", tel: "0898-32-2000", tabelog: "https://tabelog.com/ehime/A3802/A380201/38000451/", intro: "面向來島海峽大橋的海景海鮮餐廳，空間大好停車，適合全家輕鬆吃海鮮御膳。", mapQuery: "伊豫水軍 今治" },
            { name: "松製麺所 玉川店", tag: "國道 317 號順路", intro: "位於前往毛巾美術館的 317 號線旁，自製烏龍麵平價彈牙，趕時間最順路。", mapQuery: "松製麺所 玉川" }
          ]
        },
        {
          id: "d7-5",
          time: "13:30（最晚 14:30）",
          category: "transport",
          title: "上高速公路出發往琴平",
          detail: "約 115 km，高速車程約 1 小時 50 分。最晚 14:30 前要出發才趕得上入住與晚餐！",
          mapQuery: "湯元こんぴら温泉華の湯 紅梅亭"
        },
        {
          id: "d7-6",
          time: "約 15:30–16:30",
          category: "stay",
          title: "抵達 湯元こんぴら温泉華の湯 紅梅亭",
          intro: "位於琴平溫泉街的人氣溫泉旅館，擁有竹林露天風呂與豐富讚岐會席料理，適合泡湯放鬆。",
          detail: "預定到達 16:30（預約號 RYa0nv9d7x，特別室らくわ和洋室，停車已備註）。",
          mapQuery: "湯元こんぴら温泉華の湯 紅梅亭"
        },
        {
          id: "d7-7",
          time: "17:50",
          category: "food",
          title: "紅梅亭 一泊二食基本會席晚餐",
          detail: "17:50 開始（最晚 19:30 入席），全家好好享用溫泉會席。",
          mapQuery: "湯元こんぴら温泉華の湯 紅梅亭"
        },
        {
          id: "d7-8",
          time: "晚餐後",
          category: "spot",
          title: "泡湯休息・門前町散步・採買裝箱",
          detail: "最後一晚好好泡湯放鬆，完成戰利品打包。",
          mapQuery: "湯元こんぴら温泉華の湯 紅梅亭"
        }
      ]
    },
    {
      day: 8,
      date: "1/13",
      weekday: "三",
      badge: "返程日",
      title: "琴平 → 高松機場還車 → 台中",
      stay: "溫暖的家",
      transport: "Budget 機場還車 ＋ 星宇 JX301",
      distance: "紅梅亭 → 高松機場約 24–27 km（35–50 分）",
      weather: {
        location: "高松機場 → 台中",
        icon: "✈️",
        summary: "早晨乾冷・回台中溫暖約 18–20°C",
        tempMin: 3,
        tempMax: 11,
        windNote: "高松早間約 3–5°C，下午 15:40 抵台中約 19°C",
        forecastUrl: "https://tenki.jp/forecast/8/40/7200/37201/",
        outfit: "返程洋蔥式穿法最實用！厚外套可直接手提或塞進隨身袋，下飛機回台中穿薄長袖剛剛好。"
      },
      transitLegs: [
        "09:30 紅梅亭退房 → 加滿油 → 高松機場（約 24–27 km，35–50 分）",
        "10:30–11:00 Budget 高松機場店還車（期限 11:00，結算租車費＋ETC）",
        "13:20–15:40 星宇 JX301（高松 TAK → 台中 RMQ）"
      ],
      restStops: [
        "道の駅 滝宮（國道32號幾乎正順路，時間寬裕）：自助讚岐烏龍＋草莓甜點＋土產（停30–45分；若 1/9 已停過則直接去機場）"
      ],
      highlights: [
        "09:30 退房往高松機場，途中先加滿油",
        "10:30–11:00 Budget 高松機場店還車（結算 ¥68,115＋ETC）",
        "13:20 星宇 JX301 起飛 → 15:40 返抵台中機場"
      ],
      notes: [
        "11:00 還車期限時間非常寬裕，還車時會一併現場支付租車費 ¥68,115 ＋ ETC ¥330 ＋ 實際高速過路費。",
        "記得留好加油收據備查。",
        "🍓 沿路休息站（1/13 時間寬裕）：國道32號「道の駅 滝宮」（自助讚岐烏龍＋草莓甜點＋土產，停30–45分；若 1/9 已停過則直接去機場）。"
      ],
      events: [
        {
          id: "d8-1",
          time: "07:30",
          category: "food",
          title: "紅梅亭早餐",
          detail: "享用溫泉旅館早餐並最後檢查隨身物品與護照。",
          mapQuery: "湯元こんぴら温泉華の湯 紅梅亭"
        },
        {
          id: "d8-2",
          time: "09:30",
          category: "transport",
          title: "退房開車往高松機場（途中加滿油）",
          detail: "約 24–27 km，車程約 35–50 分，預留進加油站加滿油時間。",
          mapQuery: "バジェットレンタカー 高松空港店"
        },
        {
          id: "d8-3",
          time: "10:30–11:00",
          category: "transport",
          title: "Budget 高松機場店還車＆結算 ETC",
          detail: "還車期限 11:00，現場結清租車費（¥68,115）與這 5 天的 ETC 高速費（+¥330 卡租）。",
          mapQuery: "バジェットレンタカー 高松空港店"
        },
        {
          id: "d8-4",
          time: "11:00",
          category: "transport",
          title: "高松機場辦理登機手續＆最後免稅採買",
          detail: "掛行李、領登機證、採買讚岐烏龍麵或瀨戶內檸檬伴手禮。",
          mapQuery: "高松空港"
        },
        {
          id: "d8-5",
          time: "13:20",
          category: "transport",
          title: "星宇航空 JX301 起飛返台",
          detail: "飛行約 2 小時 20 分。",
          mapQuery: "高松空港"
        },
        {
          id: "d8-6",
          time: "15:40",
          category: "stay",
          title: "抵達台中機場・平安賦歸",
          detail: "圓滿結束 8 天 7 夜四國家族之旅！",
          mapQuery: "台中清泉崗機場"
        }
      ]
    }
  ],

  stays: [
    {
      id: "stay-takamatsu",
      city: "高松",
      dates: "1/6 – 1/9（3 晚）",
      name: "Airbnb SETO BREEZE",
      platform: "Airbnb",
      room: "整套房源（2–3 樓，無電梯）",
      priceJpy: 73500,
      paymentStatus: "2026-12-24 扣款",
      code: "HMRYAMDMCQ",
      cancelDeadline: "2027-01-01 16:00 前免費取消",
      checkInOut: "1/6 16:00 後自助入住（11:30 起可寄行李）／ 1/9 10:00 前退房",
      parking: "無停車位（前 3 晚未租車，搭乘巴士與渡輪）",
      meals: "不含餐",
      address: "高松市古馬場町 4-1（瓦町站步行 7 分）",
      extra: "距栗林公園 2.2 km（步行 31 分）、距高松港 1.7 km（步行 24 分）。",
      mapQuery: "高松市古馬場町4-1"
    },
    {
      id: "stay-kochi",
      city: "高知",
      dates: "1/9 – 1/11（2 晚）",
      name: "ANA Crowne Plaza Kochi",
      platform: "IHG 官網",
      room: "2 間 Twin Premium（Best Flexible Member Rate）",
      priceJpy: 100698,
      paymentStatus: "每間 ¥50,349、共 ¥100,698（12/27 重訂省 ¥19,682）",
      code: "22004003 / 85450352",
      cancelDeadline: "2027-01-08 18:00 前免費取消",
      checkInOut: "1/9 約 15:00 入住 ／ 1/11 09:00 退房",
      parking: "飯店停車 ¥1,500／日",
      meals: "不含早餐",
      address: "高知市區（距弘人市場、高知城、日曜市均 0.7 km 內）",
      extra: "預估 IHG 點數每間 5,028 點。原三翠園（吸菸房）已於 2026-12-14 取消。",
      mapQuery: "ANAクラウンプラザホテル高知"
    },
    {
      id: "stay-dogo",
      city: "道後溫泉",
      dates: "1/11（1 晚）",
      name: "大和屋別荘",
      platform: "一休.com（12/16 降價重訂）",
      room: "和室 Deluxe（8 疊＋4.5 疊或 12.5 疊）1 間住 4 位成人",
      priceJpy: 88497,
      paymentStatus: "已線上刷卡（原價 ¥99,360，點數折 ¥10,863）",
      code: "IK1765888544",
      cancelDeadline: "8 天前（2027-01-03）前免費取消",
      checkInOut: "入住 15:00–20:30 ／ 退房 11:00",
      parking: "免費停車 1 台",
      meals: "一泊朝食（房內早餐 07:30–09:30）；晚餐已決定街上吃鯛めし",
      address: "愛媛縣松山市道後鷺谷町 2-27",
      extra: "舊預約 IK1763772142 已取消重訂。傍晚入住訊息草稿非旅館要求，寄不寄皆可。",
      mapQuery: "大和屋別荘 道後温泉"
    },
    {
      id: "stay-kotohira",
      city: "琴平",
      dates: "1/12（1 晚）",
      name: "湯元こんぴら温泉華の湯 紅梅亭",
      platform: "日本樂天（12/16 預訂）",
      room: "特別室らくわ和洋室（和室 10 疊＋臥室，禁菸）1 間住 4 人",
      priceJpy: 79970,
      paymentStatus: "已刷卡實付（原價 ¥99,108，優惠券折 ¥17,838＋點數 1,300）",
      code: "RYa0nv9d7x",
      cancelDeadline: "依樂天方案規定（入湯稅現場另計）",
      checkInOut: "預定 16:30 抵達（晚餐 17:50 開始，最晚 19:30 入席）",
      parking: "停車已備註",
      meals: "一泊二食（17:50 基本會席＋翌日早餐）",
      address: "香川縣仲多度郡琴平町 556-1",
      extra: "最後一晚純泡湯休息，從毛巾美術館最晚 14:30 需離開以免錯過會席開席。",
      mapQuery: "湯元こんぴら温泉華の湯 紅梅亭"
    }
  ],

  cars: [
    {
      id: "car-budget",
      title: "四國本島主線自駕（Day 4 – Day 8）",
      company: "Budget 租車（日本樂天預訂）",
      vehicle: "WA 級 7–8 人座休旅車",
      code: "RC42461390812193210",
      pickup: "1/9（六）09:00 高松站前店",
      dropoff: "1/13（三）11:00 高松機場店",
      priceJpy: 68445,
      priceDetail: "租車含 CDW＋NOC ¥68,115（現地付款）＋ ETC 卡 ¥330（高速過路費還車結算）",
      mileage: "主線合計約 485 km（最長段為高知→松山 158 km）",
      notes: [
        "ETC 卡已由店家系統完成加租（網站與自動通知信不會顯示此變更）。",
        "線上 check-in 只支援日本駕照，不支援台灣駕照，改 1/9 現場櫃檯辦理（預留 20–30 分）。",
        "必帶證件：台灣駕照正本 ＋ 日文譯本（已有）＋ 護照。"
      ],
      mapQuery: "バジェットレンタカー 高松駅前店"
    },
    {
      id: "car-orix",
      title: "小豆島一日自駕（Day 3）",
      company: "ORIX 租車（小豆島店）",
      vehicle: "SA CLASS 禁菸小型車（5 人座）",
      code: "W8397007",
      pickup: "1/8（五）10:00 土庄港旁 ORIX 小豆島店（快速取車）",
      dropoff: "1/8（五）17:00 ORIX 小豆島店還車",
      priceJpy: 9680,
      priceDetail: "含事故免責險＋安心優惠 ¥9,680（店鋪現場付款）",
      mileage: "全島環繞約 46 km（純開車約 1.5 小時）",
      notes: [
        "融 2026-12-23 預約完成，確認信在 Gmail。",
        "務必 16:40 前離開天使之路，17:00 準時還車以趕上 17:30 土庄港渡輪。"
      ],
      mapQuery: "オリックスレンタカー 小豆島店"
    }
  ],

  dogoRestaurants: [
    {
      name: "松山鯛めし秋嘉（道後店）",
      tag: "3.51・兩種都有",
      hours: "17:00–21:00（週三休）",
      booking: "不可訂位",
      note: "宇和島生魚片派 & 松山炊飯派兩種鯛めし一次滿足，賣完會提早關。"
    },
    {
      name: "丸水 道後店（がんすい）",
      tag: "3.49・百年老舖",
      hours: "17:00–21:00（週三休）",
      booking: "不可訂位",
      note: "創業百年宇和島鯛めし，口感清爽滑順。"
    },
    {
      name: "道後鯛将",
      tag: "3.47・可訂位",
      hours: "祝日營業至 24:00",
      booking: "建議先訂位",
      note: "Tabelog 3.47（168 則），人均 ¥5,000–5,999，適合想慢慢小酌。"
    },
    {
      name: "かどや 椿坂店",
      tag: "3.41・備選・年中無休",
      hours: "全天營業較晚",
      booking: "視現場狀況",
      note: "宇和島鯛めし老字號，若前面幾家賣完或公休的好備案。"
    }
  ],

  initialWishlist: [
    // 美食候選（依 12/26 雲端版全部收錄）
    { id: "w-f1", category: "food", area: "Day 1 高松", title: "一鶴 骨付鳥", rating: "3.68", note: "可訂 17:00（三選一）", must: true, done: false, mapQuery: "骨付鳥 一鶴 高松" },
    { id: "w-f2", category: "food", area: "Day 1 高松", title: "蘭丸 骨付鳥", rating: "3.67", note: "不可訂位，需現場排（三選一）", must: false, done: false, mapQuery: "蘭丸 高松 骨付鳥" },
    { id: "w-f3", category: "food", area: "Day 1 高松", title: "寄鳥味鳥 骨付鳥", rating: "3.49", note: "4 人可訂位（三選一）", must: false, done: false, mapQuery: "寄鳥味鳥 高松" },
    { id: "w-f4", category: "food", area: "Day 2 直島", title: "あいすなお 健康定食", rating: "3.39", note: "本村午餐，建議預約 12:00", must: true, done: false, mapQuery: "あいすなお 直島" },
    { id: "w-f5", category: "food", area: "Day 2 直島", title: "maimai 鰤魚漢堡 / コンニチハ 海景咖哩", rating: "3.27 / 3.25", note: "本村午餐備選", must: false, done: false, mapQuery: "直島 本村" },
    { id: "w-f6", category: "food", area: "Day 2/3 高松", title: "れんげ料理店", rating: "3.75", note: "⚠️ 務必提前預約！高松人氣高分晚餐", must: true, done: false, mapQuery: "れんげ料理店 高松" },
    { id: "w-f7", category: "food", area: "Day 2/3 高松", title: "浜海道海鮮 / 鶴丸咖哩烏龍", rating: "3.59 / 3.76", note: "鶴丸 20:00 後宵夜超適合", must: false, done: false, mapQuery: "鶴丸 手打ちうどん 高松" },
    { id: "w-f8", category: "food", area: "Day 3 小豆島", title: "忠左衛門 橄欖義式", rating: "3.49", note: "可預約（小豆島午餐三選一）", must: true, done: false, mapQuery: "忠左衛門 小豆島" },
    { id: "w-f9", category: "food", area: "Day 3 小豆島", title: "レストレア 醤丼 / サン・オリーブ", rating: "3.45 / 3.33", note: "サン・オリーブ位於橄欖公園內", must: false, done: false, mapQuery: "小豆島オリーブ公園" },
    { id: "w-f10", category: "food", area: "Day 4 琴平", title: "こんぴらうどん本店 / 狸屋 / 虎屋うどん", rating: "3.57 / 3.26 / 3.34", note: "金刀比羅宮表參道午餐", must: false, done: false, mapQuery: "こんぴらうどん 本店" },
    { id: "w-f11", category: "food", area: "Day 4 高知", title: "弘人市場：やいろ亭 / 明神丸 / 司食堂", rating: "3.57 / 3.52", note: "やいろ亭只收現金；週六先佔桌！", must: true, done: false, mapQuery: "ひろめ市場 高知" },
    { id: "w-f12", category: "food", area: "Day 4 高知", title: "黒尊（替代弘人市場）", rating: "3.70", note: "⚠️ 必須預約，怕弘人市場太擠的好選擇", must: false, done: false, mapQuery: "黒尊 高知" },
    { id: "w-f13", category: "food", area: "Day 5 高知", title: "季節料理 かとう 半敲燒御膳", rating: "—", note: "11:00 開店就去，或晚餐可訂位", must: true, done: false, mapQuery: "季節料理 かとう 高知" },
    { id: "w-f14", category: "food", area: "Day 5 高知", title: "どんこ / 明神丸本店", rating: "3.77 / 3.57", note: "どんこ必須預約！明神丸本店可訂位", must: true, done: false, mapQuery: "どんこ 高知" },
    { id: "w-f15", category: "food", area: "Day 6 松山", title: "ことり 鍋燒烏龍 / 五志喜 / 丸水", rating: "3.64 / 3.49", note: "ことり賣完提早關，建議 13:00 前到", must: true, done: false, mapQuery: "ことり 鍋焼きうどん 松山" },
    { id: "w-f16", category: "food", area: "Day 6 道後", title: "秋嘉 / 丸水道後 / 道後鯛将 / かどや椿坂", rating: "3.51 / 3.49 / 3.47", note: "先吃鯛めし再泡湯，鯛将可訂位", must: true, done: false, mapQuery: "松山鯛めし秋嘉 道後店" },
    { id: "w-f17", category: "food", area: "Day 7 今治", title: "重松飯店 燒豚玉子飯 / 伊豫水軍 / 松製麺所", rating: "3.49 / 3.52", note: "重松週二 11:45–13:45；伊豫水軍可訂位好停車", must: true, done: false, mapQuery: "重松飯店 今治" },

    // 景點願望
    { id: "w-s1", category: "spot", area: "Day 2 直島", title: "地中美術館 ＆ 草間彌生《黃南瓜》", rating: "必去", note: "注意 09:32 現場買票＆16:13 末班配合巴士", must: true, done: false, mapQuery: "地中美術館" },
    { id: "w-s2", category: "spot", area: "Day 3 小豆島", title: "寒霞溪纜車 ＆ 夕陽天使之路", rating: "必去", note: "16:00–16:40 看天使之路夕陽潮汐", must: true, done: false, mapQuery: "エンジェルロード 小豆島" },
    { id: "w-s3", category: "spot", area: "Day 4 琴平", title: "金刀比羅宮 御本宮 785 階", rating: "必去", note: "依長輩腳程慢慢爬", must: true, done: false, mapQuery: "金刀比羅宮" },
    { id: "w-s4", category: "spot", area: "Day 5 高知", title: "高知日曜市 ＆ 桂濱龍馬像", rating: "週日限定", note: "桂濱下午看體力彈性前往", must: false, done: false, mapQuery: "桂浜" },
    { id: "w-s5", category: "spot", area: "Day 6 道後", title: "道後溫泉本館 神之湯", rating: "必泡", note: "06:00–23:00，¥700", must: true, done: false, mapQuery: "道後温泉本館" },

    // 購物伴手禮願望
    { id: "w-b1", category: "shop", area: "Day 3 小豆島", title: "ヤマロク百年木桶醬油 ＆ 橄欖油", rating: "伴手禮", note: "自駕直接放後車廂超方便", must: true, done: false, mapQuery: "ヤマロク醤油" },
    { id: "w-b2", category: "shop", area: "Day 5 高知", title: "高知日曜市いも天・文旦・柚子調味料", rating: "伴手禮", note: "早市現金買最道地", must: false, done: false, mapQuery: "高知 日曜市" },
    { id: "w-b3", category: "shop", area: "Day 7 今治", title: "今治毛巾美術館 高品質毛巾禮盒", rating: "必買", note: "國道 317 號順路採買", must: true, done: false, mapQuery: "タオル美術館 今治" },
    { id: "w-b4", category: "shop", area: "Day 7/8 香川", title: "讚岐烏龍麵生麵組・和三盆糖・瀨戶內檸檬點心", rating: "裝箱", note: "Day 7 晚上紅梅亭門前町／Day 8 機場免稅店補齊", must: true, done: false, mapQuery: "高松空港" }
  ],

  initialTickets: [
    {
      id: "tk-chichu",
      title: "地中美術館門票（Day 2・1/7）",
      status: "pending",
      statusLabel: "線上暫停・每週一複查",
      price: "現場 ¥2,800／線上 ¥2,500",
      note: "恢復線上售票即訂 1/7 上午場；若未恢復則 09:32 現場買票。",
      url: "https://benesse-artsite.jp/art/chichu.html"
    },
    {
      id: "tk-restaurants",
      title: "高分需預約餐廳（れんげ 3.75 / どんこ 3.77 / 黒尊 3.70）",
      status: "pending",
      statusLabel: "待篩選＆訂位",
      price: "依點餐",
      note: "あいすなお(1/7 12:00)、一鶴(1/6 17:00)、五志喜、伊豫水軍、道後鯛将亦可提前預約。",
      url: ""
    },
    {
      id: "tk-ferry",
      title: "直島 ＆ 小豆島 渡輪船票",
      status: "onsite",
      statusLabel: "現場購票",
      price: "直島 ¥680/趟・小豆島 ¥700/趟",
      note: "高松港現場買票即可；直島町營巴士需備 ¥100/人零錢。",
      url: ""
    },
    {
      id: "tk-kankakei",
      title: "小豆島 寒霞溪纜車",
      status: "onsite",
      statusLabel: "現場購票",
      price: "來回 ¥2,160 / 人",
      note: "冬季班次 08:30/08:36–16:30。",
      url: ""
    },
    {
      id: "tk-spots",
      title: "栗林公園 / 高知城 / 松山城 / 道後溫泉本館",
      status: "onsite",
      statusLabel: "現場購票",
      price: "¥410 / ¥500 / 纜車+天守 / ¥700",
      note: "均現場窗口買票，道後溫泉神之湯 ¥700 營業至 23:00。",
      url: ""
    },
    {
      id: "tk-cars",
      title: "ORIX 小豆島租車 ＋ Budget 7–8 人座租車",
      status: "booked",
      statusLabel: "已預約完成",
      price: "ORIX ¥9,680 / Budget ¥68,445",
      note: "ORIX W8397007（1/8）；Budget RC42461390812193210（1/9–1/13，現場辦取車）。",
      url: ""
    }
  ],

  initialTodos: [
    {
      id: "todo-chichu",
      done: false,
      category: "購票",
      due: "每週一複查",
      text: "地中美術館（1/7）：複查線上售票是否恢復；恢復即訂上午場，未恢復則當天 09:32 現場買票（平日 ¥2,800）。"
    },
    {
      id: "todo-angel",
      done: false,
      category: "查詢",
      due: "出發前",
      text: "天使之路（1/8）：出發前再確認土庄町官方潮汐預測時間，安排 16:00–16:40 夕陽時段前往。"
    },
    {
      id: "todo-orix",
      done: true,
      category: "預約",
      due: "已完成",
      text: "小豆島當地租車（1/8）：ORIX 小豆島店 SA CLASS（預約號 W8397007，10:00–17:00，¥9,680，確認信在 Gmail）。"
    },
    {
      id: "todo-yamatoya",
      done: false,
      category: "住宿",
      due: "1/11 前",
      text: "道後大和屋別荘（1/11）：到達時間未定，傍晚入住訊息草稿非旅館要求（寄不寄皆可）；晚餐確定街上吃。"
    },
    {
      id: "todo-cancel",
      done: false,
      category: "提醒",
      due: "1/1 – 1/8",
      text: "確認免費取消期限：高松 Airbnb 1/1 16:00 前；道後大和屋別荘 1/3 前；高知 ANA Crowne Plaza 1/8 18:00 前。"
    },
    {
      id: "todo-docs",
      done: false,
      category: "證件",
      due: "出發必帶",
      text: "取車文件（1/8 & 1/9）：台灣駕照正本 ＋ 日文譯本（已有）＋ 護照帶齊；Budget 線上 check-in 不用再試。"
    },
    {
      id: "todo-bus",
      done: false,
      category: "交通",
      due: "出發前",
      text: "再確認高松機場利木津巴士（配合 1/6 JX300 約 13:20 發車）與直島／小豆島冬季渡輪最新時刻表；直島備好 ¥100 硬幣。"
    },
    {
      id: "todo-dining",
      done: false,
      category: "餐飲",
      due: "12月底前",
      text: "從願望清單篩選餐廳並提前預約：れんげ料理店（3.75）、黒尊（3.70）、どんこ（3.77）等必訂名店。"
    }
  ],

  bookedCosts: [
    { item: "星宇航空 JX300／JX301（4 人來回）", currency: "TWD", amount: 46406, status: "已開票" },
    { item: "高松 Airbnb SETO BREEZE（3 晚）", currency: "JPY", amount: 73500, status: "12/24 扣款" },
    { item: "高知 ANA Crowne Plaza（2 間 2 晚）", currency: "JPY", amount: 100698, status: "會員彈性價" },
    { item: "道後溫泉 大和屋別荘（一泊朝食）", currency: "JPY", amount: 88497, status: "已線上刷卡" },
    { item: "琴平 紅梅亭（特別室・一泊二食）", currency: "JPY", amount: 79970, status: "已刷卡（入湯稅另計）" },
    { item: "Budget WA 級 7–8 人座（含 CDW+NOC+ETC 卡）", currency: "JPY", amount: 68445, status: "現地付款" },
    { item: "ORIX 小豆島租車（SA 級含免責險）", currency: "JPY", amount: 9680, status: "店鋪付款" },
    { item: "預估高速過路費參考（琴平→高知＋高知→道後等）", currency: "JPY", amount: 9500, status: "預估值（還車結算）" }
  ],

  mustBuy: {
    updated: "2026-12-26",
    note: "價格為查核參考價，出發前以現場為準。",
    regions: [
      {
        id: "kagawa",
        name: "香川（高松・琴平・直島・小豆島）",
        badge: "Day 1–4・Day 7–8",
        shops: "高松站 ORNE／Shikoku Shop 88 一站買齊，栗林庵、高松機場四國空市場補貨。",
        warning: "⚠️ 骨付鳥真空包有肉品檢疫問題，不建議帶回台灣。",
        eat: [
          { id: "kg-e1", name: "骨付鳥（一鶴／蘭丸／寄鳥味鳥）", note: "親鳥（有嚼勁）與雛鳥（鮮嫩）都點！" },
          { id: "kg-e2", name: "讚岐烏龍麵", note: "バカ一代（3.79）、鶴丸夜間咖哩烏龍（3.76）" },
          { id: "kg-e3", name: "橄欖鰤魚", note: "9月中–1月中產季，1月剛好趕上" },
          { id: "kg-e4", name: "紅豆餅雜煮", note: "甘味茶屋ぶどうの木 ¥760，正月限定" },
          { id: "kg-e5", name: "醬油豆", note: "香川傳統鄉土小菜" },
          { id: "kg-e6", name: "橄欖霜淇淋", note: "橄欖公園 ¥400，淋橄欖油版 ¥550" },
          { id: "kg-e7", name: "醬油冰淇淋／烤麻糬", note: "ヤマロク茶屋 ¥440" },
          { id: "kg-e8", name: "小豆島手延素麵", note: "滑順細緻，現場吃超消暑/暖胃" },
          { id: "kg-e9", name: "直島鹽冰淇淋", note: "宮浦港 ¥430" },
          { id: "kg-e10", name: "灸まん（現吃）", note: "琴平表參道現買現吃" }
        ],
        buy: [
          { id: "kg-b1", name: "和三盆乾菓子（三谷製糖）", note: "¥432 起，入口即化" },
          { id: "kg-b2", name: "瓦片煎餅（宗家くつわ堂）", note: "12枚 ¥1,188" },
          { id: "kg-b3", name: "名物かまど", note: "9個 ¥972，香川經典點心" },
          { id: "kg-b4", name: "クアトロえびチーズ（志満秀）", note: "4袋 ¥594，四色蝦餅夾起司" },
          { id: "kg-b5", name: "花嫁果子 おいり", note: "¥464，繽紛入口即化" },
          { id: "kg-b6", name: "呆呆獸聯名周邊", note: "Shikoku Shop 88 必逛" },
          { id: "kg-b7", name: "讚岐烏龍半生／乾麵", note: "送禮自用首選" },
          { id: "kg-b8", name: "小豆島橄欖油", note: "完熟 180g ¥1,622（西班牙原料）／100%小豆島產 135g ¥5,000–6,123（看產地標示）" },
          { id: "kg-b9", name: "ヤマロク鶴醤", note: "145ml ¥810、500ml ¥1,944" },
          { id: "kg-b10", name: "小豆島手延半生素麵", note: "口感比乾麵更Q" },
          { id: "kg-b11", name: "直島鹽焦糖 ＋ SOLASHIO 鹽", note: "鹽焦糖 ¥440 ＋ 鹽 ¥500" },
          { id: "kg-b12", name: "名代灸まん（盒裝）", note: "6個 ¥648，保存 45 天" }
        ]
      },
      {
        id: "kochi",
        name: "高知（高知市區）",
        badge: "Day 4–5",
        shops: "弘人市場伴手禮店、帶屋町てんこす、每日屋大橋通超市。",
        warning: "⚠️ 新鮮土佐文旦不能帶回台灣；鰹魚半敲燒真空包需冷藏，不建議帶回。",
        eat: [
          { id: "kc-e1", name: "藁燒鰹魚半敲燒（鹽味）", note: "明神丸／やいろ亭" },
          { id: "kc-e2", name: "日曜市 いも天（炸地瓜）", note: "¥450，趁熱吃外酥內鬆" },
          { id: "kc-e3", name: "田舍壽司", note: "日曜市必吃素食醋飯壽司" },
          { id: "kc-e4", name: "須崎鍋燒拉麵", note: "弘人市場 寺田家" },
          { id: "kc-e5", name: "安兵衛屋台餃子", note: "薄皮酥脆，宵夜首選" },
          { id: "kc-e6", name: "海鰻料理（うつぼ）", note: "高知特色海味" },
          { id: "kc-e7", name: "土佐赤牛", note: "肉質鮮嫩少油膩" },
          { id: "kc-e8", name: "烤鯖魚壽司／土佐卷", note: "包入大蒜片與紫蘇" },
          { id: "kc-e9", name: "帽子麵包（ぼうしパン）", note: "高知國民麵包" },
          { id: "kc-e10", name: "土佐文旦（現吃）", note: "1月當季多汁，現場吃完" },
          { id: "kc-e11", name: "高知地酒（醉鯨／龜泉／久礼）", note: "搭鰹魚絕配" }
        ],
        buy: [
          { id: "kc-b1", name: "芋屋金次郎 特撰芋けんぴ", note: "200g ¥500，必買地瓜條" },
          { id: "kc-b2", name: "野村 ミレービスケット", note: "¥184，經典小圓餅乾" },
          { id: "kc-b3", name: "浜幸 かんざし（髮簪點心）", note: "3個 ¥432，柚子香氣" },
          { id: "kc-b4", name: "土佐の赤かつお", note: "120g ¥740，下飯萬用醬" },
          { id: "kc-b5", name: "土佐酒盗", note: "100g ¥820，下酒鹹鮮" },
          { id: "kc-b6", name: "鰹魚茶袋／柴魚片", note: "煮湯熬高湯超方便" },
          { id: "kc-b7", name: "北川村 柚子胡椒", note: "40g ¥490" },
          { id: "kc-b8", name: "ごっくん馬路村 柚子飲", note: "¥140，清爽酸甜" },
          { id: "kc-b9", name: "土佐文旦夾心餅", note: "20枚 ¥2,050" },
          { id: "kc-b10", name: "土佐山薑汁汽水", note: "¥410" },
          { id: "kc-b11", name: "万能おかずしょうが（萬用薑醬）", note: "¥356" },
          { id: "kc-b12", name: "リープル乳酸飲", note: "¥105（當場喝，高知靈魂飲料）" }
        ]
      },
      {
        id: "ehime",
        name: "愛媛（松山・道後・今治）",
        badge: "Day 6–7",
        shops: "道後商店街、10FACTORY、毛巾美術館商店（認明今治織標）。",
        warning: "⚠️ 霧の森大福、蜜柑大福保存期短，建議 1/11–1/12 再買；分送同事親友選母恵夢、山田屋、薄墨羊羹。",
        eat: [
          { id: "eh-e1", name: "鯛めし兩種吃法", note: "松山式炊込み／宇和島式生鯛，秋嘉兩種都有" },
          { id: "eh-e2", name: "松山鍋燒烏龍（ことり）", note: "鋁鍋甜湯烏龍麵" },
          { id: "eh-e3", name: "今治燒豚玉子飯（重松飯店）", note: "叉燒＋半熟荷包蛋" },
          { id: "eh-e4", name: "じゃこ天（炸魚餅）", note: "道後商店街邊走邊吃" },
          { id: "eh-e5", name: "道後布丁", note: "¥540" },
          { id: "eh-e6", name: "蜜柑汁水龍頭", note: "伊織／10FACTORY／物產中心 ¥180" },
          { id: "eh-e7", name: "坊っちゃん団子（少爺糰子）", note: "三色抹茶/蛋黃/紅豆" },
          { id: "eh-e8", name: "一六タルト現炸版", note: "道後商店街限定熱食" },
          { id: "eh-e9", name: "五色素麵", note: "五志喜名物" },
          { id: "eh-e10", name: "今治鐵板燒鳥", note: "多只開晚上，午餐吃不到（參考）" }
        ],
        buy: [
          { id: "eh-b1", name: "一六タルト（柚子紅豆蛋糕捲）", note: "11切 ¥1,058" },
          { id: "eh-b2", name: "母恵夢／ベビー母恵夢", note: "6個 ¥735，適合分送" },
          { id: "eh-b3", name: "山田屋まんじゅう", note: "6個 ¥1,134，賞味 45 天" },
          { id: "eh-b4", name: "坊っちゃん団子（盒裝）", note: "5本 ¥675" },
          { id: "eh-b5", name: "薄墨羊羹 こざくら", note: "4個 ¥864，保存 150 天" },
          { id: "eh-b6", name: "霧の森大福", note: "8個 ¥1,296（要冷藏盡快吃，1/11–12 再買）" },
          { id: "eh-b7", name: "まるごとみかん大福", note: "¥475（保存期短，1/11–12 再買）" },
          { id: "eh-b8", name: "蜜柑果汁／果醬（10FACTORY）", note: "多種品種可試飲挑選" },
          { id: "eh-b9", name: "今治毛巾（毛巾美術館商店）", note: "認明織標，推薦 Kontex／IKEUCHI ORGANIC" },
          { id: "eh-b10", name: "道後ビール（道後精釀啤酒）", note: "泡湯後小酌或帶回" },
          { id: "eh-b11", name: "道後湯玉饅頭", note: "溫泉街經典點心" }
        ]
      },
      {
        id: "tokushima",
        name: "德島（不去，機場／選品店補貨）",
        badge: "高松機場／四国ショップ88",
        shops: "實用結論：回程高松機場買金長饅頭＋四國空市場，或高松站旁四国ショップ88一次看四縣土產。",
        warning: "ℹ️ 本趟不進德島縣，清單供高松機場 ANA FESTA／四國空市場補貨對照。",
        eat: [
          { id: "tk-e1", name: "德島拉麵", note: "壽喜燒風味＋生雞蛋（參考）" },
          { id: "tk-e2", name: "阿波尾雞", note: "德島品牌地雞" },
          { id: "tk-e3", name: "鳴門金時", note: "鬆甜知名地瓜" },
          { id: "tk-e4", name: "鳴門鯛", note: "鳴門海峽急流鍛鍊的緊實鯛魚" },
          { id: "tk-e5", name: "酸橘（すだち）", note: "1月只有加工品" },
          { id: "tk-e6", name: "半田素麵", note: "較一般素麵粗且有嚼勁" },
          { id: "tk-e7", name: "祖谷蕎麥麵", note: "粗短手工鄉土蕎麥" },
          { id: "tk-e8", name: "フィッシュカツ", note: "咖哩風味炸魚漿餅" },
          { id: "tk-e9", name: "豆天玉", note: "德島特色甜鹹大阪燒" },
          { id: "tk-e10", name: "阿波牛", note: "德島高級和牛" }
        ],
        buy: [
          { id: "tk-b1", name: "金長饅頭", note: "高松機場 ANA FESTA 確認有賣，4個 ¥648" },
          { id: "tk-b2", name: "大野海苔", note: "地元民票選第1，其他縣未確認" },
          { id: "tk-b3", name: "なると金時まんじゅう", note: "10個 ¥900" },
          { id: "tk-b4", name: "鳴門うず芋", note: "250g ¥648" },
          { id: "tk-b5", name: "マンマローザ", note: "5個 ¥1,080，牛奶饅頭" },
          { id: "tk-b6", name: "阿波和三盆", note: "100g ¥432，高松機場四國空市場有售" },
          { id: "tk-b7", name: "小男鹿", note: "1個 ¥324，傳統紅豆蒸糕" },
          { id: "tk-b8", name: "阿波ういろ", note: "德島風味外郎糕" },
          { id: "tk-b9", name: "酸橘果汁／蜂蜜／醋", note: "佐餐拌麵超清爽" },
          { id: "tk-b10", name: "手延半田めん", note: "半田素麵乾麵" },
          { id: "tk-b11", name: "阿波藍染製品", note: "手帕／小物工藝品" }
        ]
      }
    ]
  }
};
