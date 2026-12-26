// 日系繪本風極簡幾何插畫（4 大區域底圖 + 動態天氣動畫圖層）
window.TRIP_ILLUSTRATIONS = {
  // 根據天數對應區域
  dayToRegion(dayNum) {
    if (dayNum === 4 || dayNum === 7 || dayNum === 8) {
      return dayNum === 8 ? "takamatsu" : "kotohira";
    }
    if (dayNum === 5) return "kochi";
    if (dayNum === 6) return "matsuyama";
    return "takamatsu";
  },

  regions: {
    takamatsu: {
      id: "takamatsu",
      name: "高松・瀨戶內跳島",
      subtitle: "渡輪・黃南瓜・琴電復古電車",
      daysLabel: "Day 1–3・Day 8",
      // 4 個幾何繪本元素：遠山、黃南瓜、渡輪、條紋電車
      svgBody: `
        <!-- 1. 柔和遠山與海面 -->
        <path d="M 30 220 Q 110 155 210 210 Q 300 165 400 218 L 570 218 L 570 280 L 30 280 Z"
          fill="#DDE6D5" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
        <rect x="20" y="218" width="560" height="72" fill="#CFE0E8" stroke="#3A3835" stroke-width="3" />
        <path d="M 60 245 Q 95 238 130 245 T 200 245" fill="none" stroke="#3A3835" stroke-width="2.5" stroke-linecap="round" opacity="0.55" />
        <path d="M 370 258 Q 410 250 450 258 T 520 258" fill="none" stroke="#3A3835" stroke-width="2.5" stroke-linecap="round" opacity="0.55" />

        <!-- 2. 小島堤防與草間彌生《黃南瓜》 -->
        <path d="M 415 218 L 545 218 L 535 235 L 425 235 Z" fill="#E9DEC9" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
        <g transform="translate(480, 188)">
          <ellipse cx="0" cy="4" rx="28" ry="23" fill="#E6C25A" stroke="#3A3835" stroke-width="3" />
          <path d="M -9 -18 Q -13 4 -8 26 M 9 -18 Q 13 4 8 26" fill="none" stroke="#3A3835" stroke-width="2.4" />
          <path d="M -3 -19 Q 0 -29 7 -27" fill="none" stroke="#3A3835" stroke-width="3.5" stroke-linecap="round" />
          <circle cx="-16" cy="-2" r="2.6" fill="#3A3835" />
          <circle cx="-18" cy="10" r="2.2" fill="#3A3835" />
          <circle cx="0" cy="-6" r="2.8" fill="#3A3835" />
          <circle cx="0" cy="8" r="2.8" fill="#3A3835" />
          <circle cx="16" cy="-2" r="2.6" fill="#3A3835" />
          <circle cx="17" cy="11" r="2.2" fill="#3A3835" />
        </g>

        <!-- 3. 瀨戶內渡輪（條紋煙囪與圓舷窗） -->
        <g transform="translate(230, 168)">
          <rect x="42" y="-18" width="16" height="22" rx="3" fill="#E8998D" stroke="#3A3835" stroke-width="3" />
          <rect x="42" y="-10" width="16" height="6" fill="#FAF6EE" stroke="#3A3835" stroke-width="2.2" />
          <path d="M 14 4 L 92 4 L 106 24 L 8 24 Z" fill="#FAF6EE" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
          <path d="M 0 24 L 118 24 L 108 46 L 10 46 Z" fill="#89B0C4" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
          <circle cx="28" cy="14" r="4" fill="#A6C8D9" stroke="#3A3835" stroke-width="2.2" />
          <circle cx="48" cy="14" r="4" fill="#A6C8D9" stroke="#3A3835" stroke-width="2.2" />
          <circle cx="68" cy="14" r="4" fill="#A6C8D9" stroke="#3A3835" stroke-width="2.2" />
          <circle cx="88" cy="14" r="4" fill="#A6C8D9" stroke="#3A3835" stroke-width="2.2" />
        </g>

        <!-- 4. 高松琴電條紋電車 -->
        <g transform="translate(55, 162)">
          <rect x="0" y="0" width="126" height="54" rx="14" fill="#FAF6EE" stroke="#3A3835" stroke-width="3" />
          <rect x="0" y="30" width="126" height="14" fill="#E69D94" stroke="#3A3835" stroke-width="2.5" />
          <rect x="14" y="10" width="22" height="16" rx="4" fill="#CFE0E8" stroke="#3A3835" stroke-width="2.4" />
          <rect x="44" y="10" width="22" height="16" rx="4" fill="#CFE0E8" stroke="#3A3835" stroke-width="2.4" />
          <rect x="74" y="10" width="22" height="16" rx="4" fill="#CFE0E8" stroke="#3A3835" stroke-width="2.4" />
          <circle cx="110" cy="20" r="6" fill="#F2D07B" stroke="#3A3835" stroke-width="2.4" />
          <path d="M 38 -10 L 52 0 L 66 -10" fill="none" stroke="#3A3835" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="28" cy="56" r="7" fill="#5D5954" stroke="#3A3835" stroke-width="2.5" />
          <circle cx="96" cy="56" r="7" fill="#5D5954" stroke="#3A3835" stroke-width="2.5" />
        </g>
      `
    },

    kotohira: {
      id: "kotohira",
      name: "琴平・金刀比羅宮",
      subtitle: "讚岐富士・大鳥居・785 階石階",
      daysLabel: "Day 4・Day 7",
      svgBody: `
        <!-- 1. 讚岐富士（對稱圓錐遠山） -->
        <path d="M 40 228 Q 140 112 225 112 Q 310 112 410 228 Z"
          fill="#D7E2CF" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
        <rect x="20" y="226" width="560" height="64" fill="#E9E0CE" stroke="#3A3835" stroke-width="3" />

        <!-- 2. 785 階幾何石階 -->
        <g transform="translate(80, 174)">
          <path d="M 0 52 L 32 52 L 32 40 L 64 40 L 64 28 L 96 28 L 96 16 L 128 16 L 128 52 Z"
            fill="#DED5C3" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
          <rect x="18" y="14" width="14" height="22" rx="3" fill="#F4DF9E" stroke="#3A3835" stroke-width="2.5" />
          <path d="M 14 14 L 25 6 L 36 14 Z" fill="#8E877E" stroke="#3A3835" stroke-width="2.5" stroke-linejoin="round" />
        </g>

        <!-- 3. 金刀比羅宮珊瑚紅大鳥居 -->
        <g transform="translate(240, 114)">
          <path d="M -12 8 Q 75 20 162 8 L 154 20 Q 75 30 -4 20 Z" fill="#E4887D" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
          <rect x="10" y="34" width="130" height="11" rx="3" fill="#E4887D" stroke="#3A3835" stroke-width="3" />
          <rect x="28" y="20" width="14" height="92" rx="3" fill="#E4887D" stroke="#3A3835" stroke-width="3" />
          <rect x="108" y="20" width="14" height="92" rx="3" fill="#E4887D" stroke="#3A3835" stroke-width="3" />
          <rect x="66" y="20" width="18" height="14" rx="2" fill="#FAF6EE" stroke="#3A3835" stroke-width="2.5" />
        </g>

        <!-- 4. 紅梅亭和風屋瓦與圓松 -->
        <g transform="translate(435, 162)">
          <circle cx="95" cy="24" r="24" fill="#B5C9AD" stroke="#3A3835" stroke-width="3" />
          <line x1="95" y1="48" x2="95" y2="64" stroke="#3A3835" stroke-width="3.5" stroke-linecap="round" />
          <path d="M -8 24 L 42 -6 L 92 24 Z" fill="#8B9AA6" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
          <rect x="4" y="24" width="76" height="40" fill="#FAF6EE" stroke="#3A3835" stroke-width="3" />
          <rect x="24" y="34" width="36" height="18" rx="2" fill="#89A7B8" stroke="#3A3835" stroke-width="2.5" />
        </g>
      `
    },

    kochi: {
      id: "kochi",
      name: "高知・土佐海岸",
      subtitle: "高知城天守・日曜市・桂濱海浪",
      daysLabel: "Day 5",
      svgBody: `
        <!-- 1. 太平洋幾何海浪 -->
        <rect x="20" y="220" width="560" height="70" fill="#C7DCE6" stroke="#3A3835" stroke-width="3" />
        <path d="M 30 245 Q 65 232 100 245 T 170 245 T 240 245" fill="none" stroke="#3A3835" stroke-width="2.8" stroke-linecap="round" />
        <path d="M 340 256 Q 380 242 420 256 T 500 256" fill="none" stroke="#3A3835" stroke-width="2.8" stroke-linecap="round" />

        <!-- 2. 土佐綠色山丘與石垣 -->
        <path d="M 20 220 L 20 185 Q 150 150 280 220 Z" fill="#D5E2CA" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
        <path d="M 110 220 L 128 176 L 236 176 L 254 220 Z" fill="#CFC8BA" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />

        <!-- 3. 高知城三層天守 -->
        <g transform="translate(132, 92)">
          <rect x="16" y="54" width="68" height="30" fill="#FAF6EE" stroke="#3A3835" stroke-width="3" />
          <path d="M 4 54 L 50 38 L 96 54 Z" fill="#7D8E9B" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
          <rect x="26" y="26" width="48" height="20" fill="#FAF6EE" stroke="#3A3835" stroke-width="3" />
          <path d="M 16 26 L 50 8 L 84 26 Z" fill="#7D8E9B" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
          <circle cx="50" cy="4" r="3.5" fill="#E6C25A" stroke="#3A3835" stroke-width="2" />
        </g>

        <!-- 4. 高知日曜市條紋遮陽棚攤位 -->
        <g transform="translate(310, 158)">
          <rect x="10" y="26" width="120" height="36" fill="#FAF6EE" stroke="#3A3835" stroke-width="3" />
          <path d="M 0 26 L 14 4 L 126 4 L 140 26 Z" fill="#E8998D" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
          <path d="M 38 4 L 32 26 M 70 4 L 70 26 M 102 4 L 108 26" stroke="#FAF6EE" stroke-width="8" />
          <path d="M 0 26 L 14 4 L 126 4 L 140 26 Z" fill="none" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
          <circle cx="40" cy="48" r="8" fill="#EBB45F" stroke="#3A3835" stroke-width="2.5" />
          <circle cx="62" cy="48" r="8" fill="#EBB45F" stroke="#3A3835" stroke-width="2.5" />
          <circle cx="96" cy="48" r="8" fill="#B5C9AD" stroke="#3A3835" stroke-width="2.5" />
        </g>
      `
    },

    matsuyama: {
      id: "matsuyama",
      name: "松山・道後溫泉",
      subtitle: "道後溫泉本館・少爺列車・蜜柑",
      daysLabel: "Day 6",
      svgBody: `
        <!-- 1. 勝山緩坡與蜜柑樹 -->
        <path d="M 20 226 Q 160 155 320 226 L 580 226 L 580 290 L 20 290 Z"
          fill="#EAE0CC" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
        <g transform="translate(500, 158)">
          <circle cx="0" cy="18" r="28" fill="#B5C9AD" stroke="#3A3835" stroke-width="3" />
          <line x1="0" y1="46" x2="0" y2="68" stroke="#3A3835" stroke-width="3.5" stroke-linecap="round" />
          <circle cx="-10" cy="12" r="5" fill="#E99B58" stroke="#3A3835" stroke-width="2" />
          <circle cx="10" cy="22" r="5" fill="#E99B58" stroke="#3A3835" stroke-width="2" />
          <circle cx="2" cy="6" r="4.5" fill="#E99B58" stroke="#3A3835" stroke-width="2" />
        </g>

        <!-- 2. 道後溫泉本館（振鷺閣與湯煙） -->
        <g transform="translate(260, 102)">
          <!-- 湯煙 -->
          <path d="M 85 -12 Q 75 -24 88 -34 M 108 -10 Q 118 -22 104 -34" fill="none" stroke="#89B0C4" stroke-width="3" stroke-linecap="round" />
          <!-- 主屋 -->
          <rect x="14" y="54" width="150" height="70" fill="#FAF6EE" stroke="#3A3835" stroke-width="3" />
          <path d="M 0 56 L 89 32 L 178 56 Z" fill="#7D8E9B" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
          <!-- 振鷺閣小塔 -->
          <rect x="64" y="10" width="50" height="28" fill="#E4887D" stroke="#3A3835" stroke-width="3" />
          <path d="M 54 12 L 89 -6 L 124 12 Z" fill="#7D8E9B" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
          <!-- 唐破風入口 -->
          <path d="M 60 124 L 60 88 Q 89 72 118 88 L 118 124 Z" fill="#E8DEC8" stroke="#3A3835" stroke-width="3" />
          <circle cx="89" cy="100" r="9" fill="#E4887D" stroke="#3A3835" stroke-width="2.5" />
        </g>

        <!-- 3. 少爺列車（墨綠＋奶油條紋車身） -->
        <g transform="translate(55, 168)">
          <rect x="20" y="-16" width="14" height="20" rx="3" fill="#5D5954" stroke="#3A3835" stroke-width="3" />
          <rect x="0" y="4" width="148" height="46" rx="10" fill="#78947C" stroke="#3A3835" stroke-width="3" />
          <rect x="0" y="24" width="148" height="12" fill="#F2DFAA" stroke="#3A3835" stroke-width="2.4" />
          <rect x="18" y="10" width="20" height="12" rx="3" fill="#CFE0E8" stroke="#3A3835" stroke-width="2.2" />
          <rect x="48" y="10" width="20" height="12" rx="3" fill="#CFE0E8" stroke="#3A3835" stroke-width="2.2" />
          <rect x="78" y="10" width="20" height="12" rx="3" fill="#CFE0E8" stroke="#3A3835" stroke-width="2.2" />
          <circle cx="132" cy="18" r="6" fill="#E6C25A" stroke="#3A3835" stroke-width="2.2" />
          <circle cx="30" cy="52" r="8" fill="#5D5954" stroke="#3A3835" stroke-width="2.5" />
          <circle cx="74" cy="52" r="8" fill="#5D5954" stroke="#3A3835" stroke-width="2.5" />
          <circle cx="118" cy="52" r="8" fill="#5D5954" stroke="#3A3835" stroke-width="2.5" />
        </g>
      `
    }
  },

  // 動態天氣動畫圖層（疊加於無雨底圖上）
  weatherOverlay(condition, showPlane) {
    const planeHtml = showPlane
      ? `<g class="anim-plane">
           <path d="M 0 0 L 24 6 L 8 11 L 12 20 L 4 12 L -10 15 L -4 7 Z"
             fill="#FAF6EE" stroke="#3A3835" stroke-width="2.4" stroke-linejoin="round" />
         </g>`
      : "";

    if (condition === "rainy") {
      const drops = [
        [80, 30], [140, 65], [200, 20], [260, 75], [320, 35], [380, 60],
        [440, 25], [500, 70], [110, 120], [180, 145], [290, 115], [360, 140], [470, 125]
      ];
      return `
        <g class="weather-layer weather-rainy">
          <rect x="0" y="0" width="600" height="290" rx="24" fill="#9CB8C9" opacity="0.16" />
          <!-- 飄動雨雲 -->
          <g class="anim-cloud-slow" transform="translate(80, 32)">
            <path d="M 20 36 Q 0 36 0 22 Q 0 8 18 8 Q 28 -4 48 4 Q 68 -2 78 14 Q 94 16 92 28 Q 92 36 74 36 Z"
              fill="#CFD9DF" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
          </g>
          <g class="anim-cloud-fast" transform="translate(350, 24)">
            <path d="M 18 32 Q 0 32 0 18 Q 0 6 16 6 Q 26 -4 44 4 Q 62 -2 70 12 Q 86 14 84 24 Q 84 32 68 32 Z"
              fill="#CFD9DF" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
          </g>
          <!-- 明顯落下的斜線雨滴 -->
          <g class="anim-rain-group">
            ${drops
              .map(
                ([x, y], i) =>
                  `<line x1="${x}" y1="${y}" x2="${x - 10}" y2="${y + 24}" class="rain-drop drop-${i % 3}" stroke="#4E7896" stroke-width="3" stroke-linecap="round" />`
              )
              .join("")}
          </g>
          ${planeHtml}
        </g>
      `;
    }

    if (condition === "cloudy") {
      return `
        <g class="weather-layer weather-cloudy">
          <g class="anim-cloud-slow" transform="translate(65, 34)">
            <path d="M 22 40 Q 0 40 0 24 Q 0 10 20 10 Q 32 -4 54 4 Q 76 -2 88 14 Q 106 16 104 30 Q 104 40 84 40 Z"
              fill="#FAF6EE" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
          </g>
          <g class="anim-cloud-fast" transform="translate(340, 44)">
            <path d="M 18 34 Q 0 34 0 20 Q 0 8 16 8 Q 26 -4 44 4 Q 62 -2 72 12 Q 88 14 86 26 Q 86 34 70 34 Z"
              fill="#F1ECE2" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
          </g>
          ${planeHtml}
        </g>
      `;
    }

    // 預設晴天：太陽旋轉光芒＋一朵輕飄白雲
    return `
      <g class="weather-layer weather-sunny">
        <g transform="translate(505, 58)">
          <g class="anim-sun-rays">
            <line x1="0" y1="-34" x2="0" y2="-45" stroke="#E4A94B" stroke-width="3.5" stroke-linecap="round" />
            <line x1="0" y1="34" x2="0" y2="45" stroke="#E4A94B" stroke-width="3.5" stroke-linecap="round" />
            <line x1="-34" y1="0" x2="-45" y2="0" stroke="#E4A94B" stroke-width="3.5" stroke-linecap="round" />
            <line x1="34" y1="0" x2="45" y2="0" stroke="#E4A94B" stroke-width="3.5" stroke-linecap="round" />
            <line x1="-24" y1="-24" x2="-32" y2="-32" stroke="#E4A94B" stroke-width="3.5" stroke-linecap="round" />
            <line x1="24" y1="24" x2="32" y2="32" stroke="#E4A94B" stroke-width="3.5" stroke-linecap="round" />
            <line x1="24" y1="-24" x2="32" y2="-32" stroke="#E4A94B" stroke-width="3.5" stroke-linecap="round" />
            <line x1="-24" y1="24" x2="-32" y2="32" stroke="#E4A94B" stroke-width="3.5" stroke-linecap="round" />
          </g>
          <circle cx="0" cy="0" r="23" fill="#F4D378" stroke="#3A3835" stroke-width="3" />
        </g>
        <g class="anim-cloud-slow" transform="translate(75, 40)">
          <path d="M 18 32 Q 0 32 0 18 Q 0 6 16 6 Q 26 -4 44 4 Q 62 -2 70 12 Q 86 14 84 24 Q 84 32 68 32 Z"
            fill="#FAF6EE" stroke="#3A3835" stroke-width="3" stroke-linejoin="round" />
        </g>
        ${planeHtml}
      </g>
    `;
  },

  renderScene(regionId, condition, showPlane) {
    const region = this.regions[regionId] || this.regions.takamatsu;
    return `
      <svg class="storybook-svg" viewBox="0 0 600 290" role="img" aria-label="${region.name} 日系繪本插畫">
        <defs>
          <filter id="paperGrain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" result="noise" />
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
        <rect x="2" y="2" width="596" height="286" rx="24" fill="#FAF6EE" stroke="#3A3835" stroke-width="3.5" />
        <g clip-path="inset(0 round 22px)">
          ${region.svgBody}
          ${this.weatherOverlay(condition, showPlane)}
        </g>
        <rect x="2" y="2" width="596" height="286" rx="24" fill="#8C7B65" filter="url(#paperGrain)" pointer-events="none" />
        <rect x="2" y="2" width="596" height="286" rx="24" fill="none" stroke="#3A3835" stroke-width="3.5" />
      </svg>
    `;
  },

  // 景點與必吃必買縮圖對應表
  eventThumbMap: {
    "d1-5": "ritsurin",
    "d1-7": "chicken",
    "d2-4": "chichu",
    "d2-6": "honmura",
    "d2-8": "pumpkin",
    "d2-10": "fish",
    "d3-4": "kankakei",
    "d3-5": "soy",
    "d3-6": "olive",
    "d3-7": "angel",
    "d3-10": "fish",
    "d4-4": "konpira",
    "d4-5": "udon",
    "d4-8": "kochi_market",
    "d5-1": "kochi_market",
    "d5-2": "castle",
    "d5-3": "fish",
    "d5-4": "katsurahama",
    "d5-5": "fish",
    "d6-3": "castle",
    "d6-4": "udon",
    "d6-5": "ryokan",
    "d6-6": "fish",
    "d6-7": "dogo",
    "d7-3": "towel",
    "d7-4": "fish",
    "d7-6": "ryokan",
    "d7-7": "ryokan"
  },

  mustBuyThumbMap: {
    "kg-e1": "chicken", "kg-e2": "udon", "kg-e3": "fish", "kg-e4": "wagashi", "kg-e5": "snack",
    "kg-e6": "icecream", "kg-e7": "icecream", "kg-e8": "udon", "kg-e9": "icecream", "kg-e10": "wagashi",
    "kg-b1": "wagashi", "kg-b2": "wagashi", "kg-b3": "wagashi", "kg-b4": "snack", "kg-b5": "wagashi",
    "kg-b6": "pokemon", "kg-b7": "udon", "kg-b8": "condiment", "kg-b9": "condiment", "kg-b10": "udon",
    "kg-b11": "condiment", "kg-b12": "wagashi",
    "kc-e1": "fish", "kc-e2": "snack", "kc-e3": "fish", "kc-e4": "udon", "kc-e5": "snack",
    "kc-e6": "fish", "kc-e7": "chicken", "kc-e8": "fish", "kc-e9": "snack", "kc-e10": "drink", "kc-e11": "drink",
    "kc-b1": "snack", "kc-b2": "snack", "kc-b3": "wagashi", "kc-b4": "condiment", "kc-b5": "condiment",
    "kc-b6": "condiment", "kc-b7": "condiment", "kc-b8": "drink", "kc-b9": "wagashi", "kc-b10": "drink",
    "kc-b11": "condiment", "kc-b12": "icecream",
    "eh-e1": "fish", "eh-e2": "udon", "eh-e3": "fish", "eh-e4": "snack", "eh-e5": "icecream",
    "eh-e6": "drink", "eh-e7": "wagashi", "eh-e8": "wagashi", "eh-e9": "udon", "eh-e10": "chicken",
    "eh-b1": "wagashi", "eh-b2": "wagashi", "eh-b3": "wagashi", "eh-b4": "wagashi", "eh-b5": "wagashi",
    "eh-b6": "wagashi", "eh-b7": "wagashi", "eh-b8": "drink", "eh-b9": "craft", "eh-b10": "drink", "eh-b11": "wagashi",
    "tk-e1": "udon", "tk-e2": "chicken", "tk-e3": "snack", "tk-e4": "fish", "tk-e5": "drink",
    "tk-e6": "udon", "tk-e7": "udon", "tk-e8": "snack", "tk-e9": "snack", "tk-e10": "chicken",
    "tk-b1": "wagashi", "tk-b2": "condiment", "tk-b3": "wagashi", "tk-b4": "snack", "tk-b5": "wagashi",
    "tk-b6": "wagashi", "tk-b7": "wagashi", "tk-b8": "wagashi", "tk-b9": "drink", "tk-b10": "udon", "tk-b11": "craft"
  },

  thumbs: {
    ritsurin: { bg: "#E3ECD9", svg: `<path d="M8 46 Q32 30 56 46" fill="none" stroke="#3A3835" stroke-width="2.5"/><path d="M12 46 Q32 38 52 46 L52 52 L12 52 Z" fill="#B5C9AD" stroke="#3A3835" stroke-width="2.2"/><circle cx="24" cy="24" r="10" fill="#8EAD82" stroke="#3A3835" stroke-width="2.2"/><line x1="24" y1="34" x2="24" y2="44" stroke="#3A3835" stroke-width="2.5"/><path d="M36 42 Q44 34 52 42" fill="none" stroke="#E4887D" stroke-width="3" stroke-linecap="round"/>` },
    chichu: { bg: "#E2E9EE", svg: `<rect x="12" y="16" width="40" height="32" rx="4" fill="#FAF6EE" stroke="#3A3835" stroke-width="2.4"/><polygon points="20,42 32,22 44,42" fill="#A6C8D9" stroke="#3A3835" stroke-width="2.2"/><circle cx="44" cy="24" r="4" fill="#F4D378" stroke="#3A3835" stroke-width="2"/>` },
    honmura: { bg: "#EFE5D6", svg: `<path d="M10 30 L32 14 L54 30 Z" fill="#7D8E9B" stroke="#3A3835" stroke-width="2.4" stroke-linejoin="round"/><rect x="16" y="30" width="32" height="20" fill="#FAF6EE" stroke="#3A3835" stroke-width="2.4"/><rect x="27" y="36" width="10" height="14" fill="#E8998D" stroke="#3A3835" stroke-width="2"/>` },
    pumpkin: { bg: "#DCEAF2", svg: `<rect x="6" y="42" width="52" height="16" fill="#A6C8D9"/><ellipse cx="32" cy="34" rx="18" ry="14" fill="#E6C25A" stroke="#3A3835" stroke-width="2.4"/><path d="M26 20 Q24 34 27 48 M38 20 Q40 34 37 48" fill="none" stroke="#3A3835" stroke-width="2"/><path d="M30 20 Q32 12 37 14" fill="none" stroke="#3A3835" stroke-width="2.6" stroke-linecap="round"/><circle cx="22" cy="32" r="2" fill="#3A3835"/><circle cx="32" cy="36" r="2" fill="#3A3835"/><circle cx="42" cy="31" r="2" fill="#3A3835"/>` },
    kankakei: { bg: "#E4ECDF", svg: `<line x1="6" y1="18" x2="58" y2="10" stroke="#3A3835" stroke-width="2.4"/><line x1="32" y1="14" x2="32" y2="24" stroke="#3A3835" stroke-width="2.2"/><rect x="18" y="24" width="28" height="20" rx="5" fill="#E4887D" stroke="#3A3835" stroke-width="2.4"/><rect x="23" y="28" width="8" height="7" rx="1.5" fill="#FAF6EE" stroke="#3A3835" stroke-width="1.8"/><rect x="34" y="28" width="8" height="7" rx="1.5" fill="#FAF6EE" stroke="#3A3835" stroke-width="1.8"/>` },
    soy: { bg: "#EFE4D4", svg: `<ellipse cx="32" cy="22" rx="16" ry="5" fill="#B58E65" stroke="#3A3835" stroke-width="2.2"/><path d="M16 22 L18 46 Q32 52 46 46 L48 22" fill="#9E7650" stroke="#3A3835" stroke-width="2.4"/><path d="M17 32 Q32 37 47 32 M17 40 Q32 45 47 40" fill="none" stroke="#3A3835" stroke-width="2"/>` },
    olive: { bg: "#E2ECD9", svg: `<path d="M24 48 L27 24 L37 24 L40 48 Z" fill="#FAF6EE" stroke="#3A3835" stroke-width="2.4"/><path d="M25 24 L32 14 L39 24 Z" fill="#89B0C4" stroke="#3A3835" stroke-width="2.2"/><line x1="16" y1="12" x2="48" y2="36" stroke="#3A3835" stroke-width="2.6" stroke-linecap="round"/><line x1="48" y1="12" x2="16" y2="36" stroke="#3A3835" stroke-width="2.6" stroke-linecap="round"/>` },
    angel: { bg: "#F9E7D6", svg: `<rect x="6" y="36" width="52" height="22" fill="#A6C8D9"/><path d="M10 46 Q32 38 54 46" fill="none" stroke="#E9D6A9" stroke-width="6" stroke-linecap="round"/><circle cx="46" cy="18" r="7" fill="#F2AE72" stroke="#3A3835" stroke-width="2.2"/>` },
    konpira: { bg: "#F6E2DF", svg: `<path d="M12 18 Q32 24 52 18" fill="none" stroke="#E4887D" stroke-width="4" stroke-linecap="round"/><line x1="16" y1="27" x2="48" y2="27" stroke="#E4887D" stroke-width="3.2"/><line x1="22" y1="20" x2="22" y2="50" stroke="#E4887D" stroke-width="4"/><line x1="42" y1="20" x2="42" y2="50" stroke="#E4887D" stroke-width="4"/>` },
    kochi_market: { bg: "#F7E6DF", svg: `<rect x="14" y="28" width="36" height="22" fill="#FAF6EE" stroke="#3A3835" stroke-width="2.4"/><path d="M10 28 L16 14 L48 14 L54 28 Z" fill="#E8998D" stroke="#3A3835" stroke-width="2.4"/><circle cx="25" cy="40" r="5" fill="#EBB45F" stroke="#3A3835" stroke-width="2"/><circle cx="38" cy="40" r="5" fill="#B5C9AD" stroke="#3A3835" stroke-width="2"/>` },
    castle: { bg: "#E5EBEF", svg: `<path d="M14 50 L20 38 L44 38 L50 50 Z" fill="#CFC8BA" stroke="#3A3835" stroke-width="2.2"/><rect x="20" y="26" width="24" height="12" fill="#FAF6EE" stroke="#3A3835" stroke-width="2.2"/><path d="M14 26 L32 14 L50 26 Z" fill="#7D8E9B" stroke="#3A3835" stroke-width="2.2"/>` },
    katsurahama: { bg: "#DCEBF2", svg: `<rect x="6" y="34" width="52" height="24" fill="#A6C8D9"/><path d="M8 42 Q20 34 32 42 T56 42" fill="none" stroke="#3A3835" stroke-width="2.4" stroke-linecap="round"/><circle cx="44" cy="18" r="7" fill="#F4D378" stroke="#3A3835" stroke-width="2.2"/>` },
    dogo: { bg: "#F7E4E0", svg: `<rect x="14" y="28" width="36" height="22" fill="#FAF6EE" stroke="#3A3835" stroke-width="2.4"/><path d="M10 28 L32 18 L54 28 Z" fill="#7D8E9B" stroke="#3A3835" stroke-width="2.2"/><rect x="25" y="12" width="14" height="9" fill="#E4887D" stroke="#3A3835" stroke-width="2"/>` },
    towel: { bg: "#EAE5F2", svg: `<rect x="14" y="18" width="36" height="12" rx="6" fill="#FAF6EE" stroke="#3A3835" stroke-width="2.2"/><rect x="14" y="28" width="36" height="12" rx="6" fill="#A6C8D9" stroke="#3A3835" stroke-width="2.2"/><rect x="14" y="38" width="36" height="12" rx="6" fill="#E8998D" stroke="#3A3835" stroke-width="2.2"/>` },
    ryokan: { bg: "#F3EADF", svg: `<path d="M10 26 L32 12 L54 26 Z" fill="#7D8E9B" stroke="#3A3835" stroke-width="2.4"/><rect x="14" y="26" width="36" height="24" fill="#FAF6EE" stroke="#3A3835" stroke-width="2.4"/><rect x="22" y="32" width="20" height="10" fill="#89A7B8" stroke="#3A3835" stroke-width="2"/>` },
    chicken: { bg: "#F9E7D9", svg: `<ellipse cx="28" cy="30" rx="14" ry="11" fill="#D98A4E" stroke="#3A3835" stroke-width="2.4"/><path d="M38 35 L50 43" stroke="#FAF6EE" stroke-width="6" stroke-linecap="round"/><path d="M38 35 L50 43" stroke="#3A3835" stroke-width="2.4" stroke-linecap="round"/>` },
    udon: { bg: "#F6EFE2", svg: `<path d="M12 28 Q12 48 32 48 Q52 48 52 28 Z" fill="#FAF6EE" stroke="#3A3835" stroke-width="2.4"/><path d="M18 26 Q26 18 34 26 T46 26" fill="none" stroke="#E6C25A" stroke-width="3" stroke-linecap="round"/><line x1="22" y1="14" x2="48" y2="20" stroke="#3A3835" stroke-width="2.2" stroke-linecap="round"/>` },
    fish: { bg: "#E0EDF4", svg: `<ellipse cx="30" cy="32" rx="16" ry="10" fill="#89B0C4" stroke="#3A3835" stroke-width="2.4"/><polygon points="44,32 54,23 54,41" fill="#89B0C4" stroke="#3A3835" stroke-width="2.2"/><circle cx="22" cy="30" r="2" fill="#3A3835"/>` },
    icecream: { bg: "#E9F1E4", svg: `<polygon points="22,30 42,30 32,52" fill="#E3BC84" stroke="#3A3835" stroke-width="2.4"/><circle cx="32" cy="23" r="10" fill="#B5C9AD" stroke="#3A3835" stroke-width="2.4"/>` },
    wagashi: { bg: "#F7E5EB", svg: `<circle cx="32" cy="34" r="14" fill="#F3B0C3" stroke="#3A3835" stroke-width="2.4"/><path d="M24 30 Q32 22 40 30" fill="none" stroke="#FAF6EE" stroke-width="2.4" stroke-linecap="round"/>` },
    snack: { bg: "#FAF0D9", svg: `<rect x="18" y="16" width="28" height="34" rx="5" fill="#F2D07B" stroke="#3A3835" stroke-width="2.4"/><rect x="23" y="24" width="18" height="14" rx="2" fill="#FAF6EE" stroke="#3A3835" stroke-width="2"/>` },
    condiment: { bg: "#EAE5D8", svg: `<rect x="26" y="12" width="12" height="8" rx="2" fill="#E4887D" stroke="#3A3835" stroke-width="2.2"/><rect x="20" y="20" width="24" height="30" rx="6" fill="#9E7650" stroke="#3A3835" stroke-width="2.4"/><rect x="24" y="28" width="16" height="12" fill="#FAF6EE" stroke="#3A3835" stroke-width="1.8"/>` },
    drink: { bg: "#FCE9D7", svg: `<rect x="22" y="20" width="20" height="30" rx="4" fill="#F2AE72" stroke="#3A3835" stroke-width="2.4"/><line x1="36" y1="12" x2="32" y2="26" stroke="#3A3835" stroke-width="2.4" stroke-linecap="round"/><circle cx="32" cy="34" r="5" fill="#FAF6EE" opacity="0.65"/>` },
    pokemon: { bg: "#FADEE5", svg: `<ellipse cx="32" cy="34" rx="16" ry="13" fill="#F4A7B9" stroke="#3A3835" stroke-width="2.4"/><circle cx="26" cy="30" r="2.5" fill="#FAF6EE" stroke="#3A3835" stroke-width="1.5"/><circle cx="38" cy="30" r="2.5" fill="#FAF6EE" stroke="#3A3835" stroke-width="1.5"/><ellipse cx="32" cy="38" rx="6" ry="3.5" fill="#F9CED8" stroke="#3A3835" stroke-width="1.8"/>` },
    craft: { bg: "#DFEAEF", svg: `<rect x="16" y="20" width="32" height="24" rx="4" fill="#89B0C4" stroke="#3A3835" stroke-width="2.4"/><line x1="16" y1="28" x2="48" y2="28" stroke="#FAF6EE" stroke-width="3"/><line x1="16" y1="36" x2="48" y2="36" stroke="#FAF6EE" stroke-width="3"/>` }
  },

  photoUrls: {
    ritsurin: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Ritsurin.JPG/500px-Ritsurin.JPG",
    chichu: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/150505_Chichu_Art_Museum_Naoshima_Island_Kagawa_pref_Japan01s3.jpg/500px-150505_Chichu_Art_Museum_Naoshima_Island_Kagawa_pref_Japan01s3.jpg",
    honmura: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/150505_Benesse_House_Museum_Naoshima_Kagawa_pref_Japan01b3s5.jpg/500px-150505_Benesse_House_Museum_Naoshima_Kagawa_pref_Japan01b3s5.jpg",
    pumpkin: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/150505_Benesse_House_Museum_Naoshima_Kagawa_pref_Japan01b3s5.jpg/500px-150505_Benesse_House_Museum_Naoshima_Kagawa_pref_Japan01b3s5.jpg",
    kankakei: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/201211Kankakei_Shodoshima_Kagawa_pref_Japan08s3.jpg/500px-201211Kankakei_Shodoshima_Kagawa_pref_Japan08s3.jpg",
    soy: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Hishio-no-sato_Shodo_Island_Kagawa_pref_Japan06n.jpg/500px-Hishio-no-sato_Shodo_Island_Kagawa_pref_Japan06n.jpg",
    olive: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Shodoshima_Olive_Park_Shodo_Island_Japan21bs3.jpg/500px-Shodoshima_Olive_Park_Shodo_Island_Japan21bs3.jpg",
    angel: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Angel_Road.jpg/500px-Angel_Road.jpg",
    konpira: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Kotohira-gu01s.jpg/500px-Kotohira-gu01s.jpg",
    kochi_market: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Hirome_Market_Entrance.jpg/500px-Hirome_Market_Entrance.jpg",
    kochi_sunday: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Nichiyoichi.jpg/500px-Nichiyoichi.jpg",
    castle_kochi: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Kochi_Castle%2C_Outemon-3.jpg/500px-Kochi_Castle%2C_Outemon-3.jpg",
    katsurahama: "https://thumb.wikimedia.org/wikipedia/ja/thumb/7/79/Kochi_Katsurahama_Daytime_2.JPG/500px-Kochi_Katsurahama_Daytime_2.JPG",
    castle_matsuyama: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/%E6%9D%BE%E5%B1%B1%E5%9F%8E%E5%A4%A9%E5%AE%88_%282372904566%29.jpg/500px-%E6%9D%BE%E5%B1%B1%E5%9F%8E%E5%A4%A9%E5%AE%88_%282372904566%29.jpg",
    dogo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/D%C5%8Dgo_Onsen.jpg/500px-D%C5%8Dgo_Onsen.jpg",
    ryokan_yamatoya: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/D%C5%8Dgo_Onsen.jpg/500px-D%C5%8Dgo_Onsen.jpg",
    ryokan_kobai: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Kotohira-kadan13n4410.jpg/500px-Kotohira-kadan13n4410.jpg",
    chicken: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Honetsukidori_Marugame.JPG/500px-Honetsukidori_Marugame.JPG",
    udon: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Kama-age_sanuki_udon_by_sekido_in_Takamatsu%2C_Kagawa.jpg/500px-Kama-age_sanuki_udon_by_sekido_in_Takamatsu%2C_Kagawa.jpg",
    katsuo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/KatsuoTataki.jpg/500px-KatsuoTataki.jpg",
    imabari_egg: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/%E7%84%BC%E8%B1%9A%E7%8E%89%E5%AD%90%E9%A3%AF_%2817243418135%29.jpg/500px-%E7%84%BC%E8%B1%9A%E7%8E%89%E5%AD%90%E9%A3%AF_%2817243418135%29.jpg",
    jakoten: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Serving_jakoten_in_Dogo_%28cropped%29.jpg/500px-Serving_jakoten_in_Dogo_%28cropped%29.jpg",
    botchan: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Botchan-Dango%28a_Japanese_Cake_of_Matsuyama_City%29.JPG/500px-Botchan-Dango%28a_Japanese_Cake_of_Matsuyama_City%29.JPG",
    wasanbon: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Higashi.jpg/500px-Higashi.jpg",
    somen: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Somen_is_wonderfully_refreshing_summer_noodle_in_Japan.jpg/500px-Somen_is_wonderfully_refreshing_summer_noodle_in_Japan.jpg",
    shoyu: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Soy_sauce_2.jpg/500px-Soy_sauce_2.jpg",
    olive_oil: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Oliven_V1.jpg/500px-Oliven_V1.jpg",
    imokenpi: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Imo-kenpi_002.jpg/500px-Imo-kenpi_002.jpg",
    yuzu: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Yuzu_oranges_%286459456959%29.jpg/500px-Yuzu_oranges_%286459456959%29.jpg",
    mikan: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Citrus_unshiu_20101127_c.jpg/500px-Citrus_unshiu_20101127_c.jpg",
    tokushima_ramen: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Tokushima_ramen.jpg/500px-Tokushima_ramen.jpg",
    imanori: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/%E6%B0%91%E5%AE%BF_%E4%BA%94%E5%88%A9%E5%B7%A6_%2841881269100%29.jpg/500px-%E6%B0%91%E5%AE%BF_%E4%BA%94%E5%88%A9%E5%B7%A6_%2841881269100%29.jpg",
    imabari_towel: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Towels.JPG/500px-Towels.JPG",
    sake: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Sake_set.jpg/500px-Sake_set.jpg",
    pudding: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/A_Mint_Chocolate_Mocha_and_Japanese_Custard_Pudding.jpg/500px-A_Mint_Chocolate_Mocha_and_Japanese_Custard_Pudding.jpg",
    icecream: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Soft_Ice_cream.jpg/500px-Soft_Ice_cream.jpg",
    manju: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Manju_001.jpg/500px-Manju_001.jpg",
    senbei: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Senbei_005.jpg/500px-Senbei_005.jpg",
    curry_udon: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Udon_noodle_in_curry_soup_%284316164692%29.jpg/500px-Udon_noodle_in_curry_soup_%284316164692%29.jpg",
    buntan: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Pomelo_fruit.jpg/500px-Pomelo_fruit.jpg"
  },

  eventPhotoMap: {
    "d1-5": "ritsurin",
    "d1-7": "chicken",
    "d2-4": "chichu",
    "d2-6": "honmura",
    "d2-8": "pumpkin",
    "d2-10": "curry_udon",
    "d3-4": "kankakei",
    "d3-5": "soy",
    "d3-6": "olive",
    "d3-7": "angel",
    "d3-10": "curry_udon",
    "d4-4": "konpira",
    "d4-5": "udon",
    "d4-8": "kochi_market",
    "d5-1": "kochi_sunday",
    "d5-2": "castle_kochi",
    "d5-3": "katsuo",
    "d5-4": "katsurahama",
    "d5-5": "katsuo",
    "d6-3": "castle_matsuyama",
    "d6-4": "udon",
    "d6-5": "ryokan_yamatoya",
    "d6-6": "dogo",
    "d6-7": "dogo",
    "d7-3": "imabari_towel",
    "d7-4": "imabari_egg",
    "d7-6": "ryokan_kobai",
    "d7-7": "ryokan_kobai"
  },

  mustBuyPhotoMap: {
    "kg-e1": "chicken", "kg-e2": "udon", "kg-e3": "katsuo", "kg-e4": "manju", "kg-e5": "shoyu",
    "kg-e6": "icecream", "kg-e7": "icecream", "kg-e8": "somen", "kg-e9": "icecream", "kg-e10": "manju",
    "kg-b1": "wasanbon", "kg-b2": "senbei", "kg-b3": "manju", "kg-b4": "senbei", "kg-b5": "wasanbon",
    "kg-b7": "udon", "kg-b8": "olive_oil", "kg-b9": "shoyu", "kg-b10": "somen",
    "kg-b11": "icecream", "kg-b12": "manju",
    "kc-e1": "katsuo", "kc-e2": "imokenpi", "kc-e3": "sake", "kc-e4": "tokushima_ramen",
    "kc-e6": "katsuo", "kc-e8": "katsuo", "kc-e10": "buntan", "kc-e11": "sake",
    "kc-b1": "imokenpi", "kc-b2": "senbei", "kc-b3": "manju", "kc-b4": "katsuo", "kc-b5": "katsuo",
    "kc-b6": "shoyu", "kc-b7": "yuzu", "kc-b8": "yuzu", "kc-b9": "buntan", "kc-b10": "yuzu",
    "kc-b11": "shoyu", "kc-b12": "pudding",
    "eh-e2": "udon", "eh-e3": "imabari_egg", "eh-e4": "jakoten", "eh-e5": "pudding",
    "eh-e6": "mikan", "eh-e7": "botchan", "eh-e9": "somen", "eh-e10": "chicken",
    "eh-b2": "manju", "eh-b3": "manju", "eh-b4": "botchan", "eh-b5": "wasanbon",
    "eh-b6": "manju", "eh-b7": "mikan", "eh-b8": "mikan", "eh-b9": "imabari_towel", "eh-b10": "sake", "eh-b11": "manju",
    "tk-e1": "tokushima_ramen", "tk-e2": "chicken", "tk-e3": "imokenpi", "tk-e5": "yuzu",
    "tk-e6": "somen", "tk-e7": "somen", "tk-e8": "jakoten", "tk-e10": "chicken",
    "tk-b1": "manju", "tk-b2": "imanori", "tk-b3": "manju", "tk-b4": "imokenpi", "tk-b5": "manju",
    "tk-b6": "wasanbon", "tk-b7": "manju", "tk-b8": "wasanbon", "tk-b9": "yuzu", "tk-b10": "somen"
  },

  renderThumb(key, sizeClass = "thumb-box") {
    const t = this.thumbs[key];
    if (!t) return "";
    return `
      <svg class="${sizeClass}" viewBox="0 0 64 64" aria-hidden="true">
        <rect x="2" y="2" width="60" height="60" rx="14" fill="${t.bg}" stroke="#3A3835" stroke-width="2.8" />
        ${t.svg}
      </svg>
    `;
  },

  renderMedia(photoKey, fallbackThumbKey, alt, sizeClass = "thumb-box") {
    const url = photoKey ? this.photoUrls[photoKey] : null;
    if (url) {
      return `<img class="${sizeClass} photo-thumb" src="${url}" alt="${alt || ""}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'" />`;
    }
    return fallbackThumbKey ? this.renderThumb(fallbackThumbKey, sizeClass) : "";
  }
};
