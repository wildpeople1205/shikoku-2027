(() => {
  const DATA = window.TRIP_DATA;
  const ILLUS = window.TRIP_ILLUSTRATIONS;
  const STORAGE_KEY = "shikoku_trip_2027_v2";

  const REGION_COORDS = {
    takamatsu: { lat: 34.3428, lon: 134.0466 },
    kotohira: { lat: 34.1872, lon: 133.8167 },
    kochi: { lat: 33.5597, lon: 133.5311 },
    matsuyama: { lat: 33.8392, lon: 132.7657 }
  };

  function wmoToCondition(code) {
    if (code >= 51) return { condition: "rainy", label: "有雨", icon: "🌧️" };
    if (code >= 2 && code <= 48) return { condition: "cloudy", label: "多雲／陰", icon: "☁️" };
    return { condition: "sunny", label: "晴朗", icon: "☀️" };
  }

  const CATEGORY_LABELS = {
    transport: "交通",
    spot: "景點",
    food: "美食",
    stay: "住宿"
  };

  const TICKET_STATUS_CYCLE = [
    { key: "pending", label: "待處理 / 確認" },
    { key: "booked", label: "已預約完成" },
    { key: "onsite", label: "現場購票" }
  ];

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatNumber(num) {
    return Math.round(num).toLocaleString("zh-TW");
  }

  function mapsSearchUrl(query) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  function buildDayRouteUrl(events, dayNum) {
    const queries = [];
    events.forEach((ev) => {
      const q = (ev.mapQuery || "").trim();
      if (q && queries[queries.length - 1] !== q) {
        queries.push(q);
      }
    });
    if (queries.length < 2) {
      return queries.length === 1 ? mapsSearchUrl(queries[0]) : "https://www.google.com/maps";
    }
    const origin = encodeURIComponent(queries[0]);
    const destination = encodeURIComponent(queries[queries.length - 1]);
    const mid = queries.slice(1, -1).slice(0, 8).map((q) => encodeURIComponent(q));
    const mode = dayNum >= 3 ? "driving" : "transit";
    let url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=${mode}`;
    if (mid.length) {
      url += `&waypoints=${mid.join("%7C")}`;
    }
    return url;
  }

  function buildDefaultEventsByDay() {
    const map = {};
    DATA.days.forEach((d) => {
      map[d.day] = structuredClone(d.events);
    });
    return map;
  }

  let showExpiredAlerts = false;

  function getTodayIso() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getCurrentTripDay() {
    const today = getTodayIso();
    const map = {
      "2027-01-06": 1,
      "2027-01-07": 2,
      "2027-01-08": 3,
      "2027-01-09": 4,
      "2027-01-10": 5,
      "2027-01-11": 6,
      "2027-01-12": 7,
      "2027-01-13": 8
    };
    return map[today] || null;
  }

  function getDayPrefectures(dayNum) {
    if (dayNum === 4) return ["kagawa", "kochi"];
    if (dayNum === 5) return ["kochi"];
    if (dayNum === 6) return ["ehime"];
    return ["kagawa"];
  }

  function tabelogUrl(opt) {
    if (opt.tabelog) return opt.tabelog;
    return `https://tabelog.com/rstLst/?vs=1&sw=${encodeURIComponent(opt.name)}`;
  }

  function loadState() {
    const defaults = {
      doneEvents: {},
      dayNotes: {},
      selectedMeals: {},
      checkedMustBuy: {},
      eventsByDay: buildDefaultEventsByDay(),
      tickets: structuredClone(DATA.initialTickets),
      todos: structuredClone(DATA.initialTodos),
      expenses: [],
      fxRate: 0.215,
      fxUpdatedDate: "",
      weatherCache: null,
      fontSize: "normal"
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const eventsByDay = parsed.eventsByDay || defaults.eventsByDay;
        // 補齊預設行程的景點短介紹與餐廳三選一選項，並清除任何異常 null 選項
        DATA.days.forEach((d) => {
          if (Array.isArray(eventsByDay[d.day])) {
            const baseMap = Object.fromEntries(d.events.map((e) => [e.id, e]));
            eventsByDay[d.day].forEach((ev) => {
              const base = baseMap[ev.id];
              if (Array.isArray(ev.options)) {
                ev.options = ev.options.filter(Boolean);
              }
              if (base) {
                if (!ev.intro && base.intro) ev.intro = base.intro;
                if ((!ev.options || !ev.options.length) && base.options) {
                  ev.options = structuredClone(base.options);
                }
              }
            });
          }
        });
        return {
          doneEvents: parsed.doneEvents || {},
          dayNotes: parsed.dayNotes || {},
          selectedMeals: parsed.selectedMeals || {},
          checkedMustBuy: parsed.checkedMustBuy || {},
          eventsByDay,
          tickets: Array.isArray(parsed.tickets) ? parsed.tickets : defaults.tickets,
          todos: Array.isArray(parsed.todos) ? parsed.todos : defaults.todos,
          expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
          fxRate: typeof parsed.fxRate === "number" ? parsed.fxRate : 0.215,
          fxUpdatedDate: parsed.fxUpdatedDate || "",
          weatherCache: parsed.weatherCache || null,
          fontSize: parsed.fontSize || "normal"
        };
      }
    } catch (_) {
      // ignore storage errors
    }
    return defaults;
  }

  const state = loadState();
  let activeTab = "overview";
  let activeDay = 1;
  let activeTimelineCategory = "all";
  let editingEventId = null;
  let showAddEventForm = false;
  let activeMapDay = "all";
  let selectedMapNodeId = "takamatsu";
  let activeTodoFilter = "all";
  let activeStoryRegion = "takamatsu";
  let activeWeatherPreview = "auto";
  let activeMustBuyRegion = "all";
  let activeMustBuyType = "all";
  let mustBuyQuery = "";

  let firebaseDocRef = null;
  let isApplyingRemote = false;

  function setSyncPill(isOnline, text) {
    const el = document.getElementById("sync-status-pill");
    if (!el) return;
    el.classList.toggle("is-online", isOnline);
    el.textContent = text;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // ignore storage errors
    }
    if (firebaseDocRef && !isApplyingRemote) {
      firebaseDocRef
        .set(
          {
            doneEvents: state.doneEvents || {},
            dayNotes: state.dayNotes || {},
            selectedMeals: state.selectedMeals || {},
            checkedMustBuy: state.checkedMustBuy || {},
            eventsByDay: state.eventsByDay || {},
            tickets: state.tickets || [],
            todos: state.todos || [],
            expenses: state.expenses || [],
            updatedAt: Date.now()
          },
          { merge: true }
        )
        .catch(() => {});
    }
  }

  function initFirebaseSync() {
    const cfg = DATA.firebaseConfig;
    if (!cfg || !cfg.projectId || typeof window.firebase === "undefined") {
      setSyncPill(false, "⚪ 本機模式（尚未填入 Firebase 設定）");
      return;
    }
    try {
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(cfg);
      }
      firebaseDocRef = window.firebase.firestore().doc("trips/shikoku_2027_7567");
      setSyncPill(true, "🟢 雲端連線中…");

      firebaseDocRef.onSnapshot(
        (docSnap) => {
          if (!docSnap.exists) {
            saveState();
            setSyncPill(true, "🟢 全家即時同步中");
            return;
          }
          const remote = docSnap.data();
          if (!remote) return;
          isApplyingRemote = true;
          if (remote.doneEvents) state.doneEvents = remote.doneEvents;
          if (remote.dayNotes) state.dayNotes = remote.dayNotes;
          if (remote.selectedMeals) state.selectedMeals = remote.selectedMeals;
          if (remote.checkedMustBuy) state.checkedMustBuy = remote.checkedMustBuy;
          if (remote.eventsByDay) {
            Object.values(remote.eventsByDay).forEach((list) => {
              if (Array.isArray(list)) {
                list.forEach((ev) => {
                  if (ev && Array.isArray(ev.options)) {
                    ev.options = ev.options.filter(Boolean);
                  }
                  if (ev && ev.id === "d4-7" && typeof ev.detail === "string" && ev.detail.includes("21732491")) {
                    ev.detail = "2 間 Twin Premium（確認號 22004003 / 85450352），停車 ¥1,500／日。";
                  }
                });
              }
            });
            // 補齊新增的預設站點（例如途中可停休息站），避免被舊雲端快照覆蓋掉
            DATA.days.forEach((d) => {
              const list = remote.eventsByDay[d.day];
              if (!Array.isArray(list)) return;
              const existingIds = new Set(list.map((e) => e && e.id));
              d.events.forEach((baseEv, baseIdx) => {
                if (!existingIds.has(baseEv.id) && baseEv.id.includes("-stop")) {
                  const insertPos = Math.min(baseIdx, list.length);
                  list.splice(insertPos, 0, structuredClone(baseEv));
                }
              });
            });
            state.eventsByDay = remote.eventsByDay;
          }
          if (Array.isArray(remote.tickets)) state.tickets = remote.tickets;
          if (Array.isArray(remote.todos)) state.todos = remote.todos;
          if (Array.isArray(remote.expenses)) state.expenses = remote.expenses;

          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          } catch (_) {}

          renderOverviewDays();
          renderDailyTab();
          renderMustBuyTab();
          renderTickets();
          renderTodos();
          renderExpenses();
          isApplyingRemote = false;
          setSyncPill(true, "🟢 全家即時同步中");
        },
        () => {
          setSyncPill(false, "⚪ 本機模式（雲端權限或網路異常）");
        }
      );
    } catch (_) {
      setSyncPill(false, "⚪ 本機模式（雲端連線失敗）");
    }
  }

  function getDayEvents(dayNum) {
    if (!Array.isArray(state.eventsByDay[dayNum])) {
      const base = DATA.days.find((d) => d.day === dayNum);
      state.eventsByDay[dayNum] = base ? structuredClone(base.events) : [];
    }
    return state.eventsByDay[dayNum];
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2200);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(`已複製${label ? " " + label : ""}：${text}`);
    } catch (_) {
      showToast(`請手動複製：${text}`);
    }
  }

  function renderCountdown() {
    const el = document.getElementById("countdown-pill");
    if (!el) return;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const start = new Date(2027, 0, 6);
    const diffStart = Math.round((start - today) / 86400000);

    if (diffStart > 0) {
      el.style.display = "";
      el.textContent = `距出發 ${diffStart} 天（1/6 啟程）`;
    } else {
      el.style.display = "none";
    }
  }

  function switchTab(tabId) {
    activeTab = tabId;
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("is-active", panel.id === `tab-${tabId}`);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpToDay(dayNum) {
    activeDay = Number(dayNum);
    activeTimelineCategory = "all";
    editingEventId = null;
    showAddEventForm = false;
    switchTab("daily");
    renderDailyTab();
  }

  // 每日自動更新匯率（一天最多抓一次）
  async function syncDailyFxRate() {
    const today = getTodayIso();
    if (state.fxUpdatedDate === today) return;
    try {
      const res = await fetch("https://open.er-api.com/v6/latest/JPY");
      if (!res.ok) return;
      const json = await res.json();
      if (json && json.rates && typeof json.rates.TWD === "number") {
        state.fxRate = Number(json.rates.TWD.toFixed(4));
        state.fxUpdatedDate = today;
        saveState();
        const fxInput = document.getElementById("fx-rate");
        if (fxInput) fxInput.value = state.fxRate;
        updateConverterFromJpy();
        renderCostsSummary();
        renderExpenses();
        const fxSource = document.getElementById("fx-rate-source");
        if (fxSource) fxSource.textContent = `匯率已於 ${today} 自動更新`;
      }
    } catch (_) {
      // 離線或 API 暫時無法連線時沿用快取或預設值
    }
  }

  // 每日自動更新四國四區即時與 16 日預報天氣（一天最多抓一次）
  async function syncDailyWeather() {
    const today = getTodayIso();
    if (state.weatherCache && state.weatherCache.date === today) return;
    try {
      const entries = await Promise.all(
        Object.entries(REGION_COORDS).map(async ([id, coord]) => {
          const url = `https://api.open-meteo.com/v1/forecast?latitude=${coord.lat}&longitude=${coord.lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&forecast_days=16&timezone=Asia%2FTokyo`;
          const res = await fetch(url);
          if (!res.ok) return [id, null];
          const json = await res.json();
          return [id, json];
        })
      );
      const regions = {};
      entries.forEach(([id, json]) => {
        if (!json) return;
        regions[id] = {
          currentTemp: json.current ? Math.round(json.current.temperature_2m) : null,
          currentCode: json.current ? json.current.weather_code : 0,
          daily: json.daily || null
        };
      });
      if (Object.keys(regions).length) {
        state.weatherCache = { date: today, regions };
        saveState();
        renderOverviewDays();
        renderDailyTab();
      }
    } catch (_) {
      // 離線時使用往年氣候資料
    }
  }

  function getLiveWeatherForRegion(regionId) {
    const cached = state.weatherCache && state.weatherCache.regions && state.weatherCache.regions[regionId];
    if (cached && cached.currentTemp !== null) {
      const w = wmoToCondition(cached.currentCode);
      return {
        source: `實況更新 ${state.weatherCache.date}`,
        tempText: `${cached.currentTemp}°C`,
        ...w
      };
    }
    return {
      source: "1月氣候參考",
      tempText: "3°C – 10°C",
      condition: "sunny",
      label: "晴時多雲",
      icon: "🌤️"
    };
  }

  function getDayWeatherInfo(dayData) {
    const regionId = ILLUS ? ILLUS.dayToRegion(dayData.day) : "takamatsu";
    const isoDate = `2027-01-${String(dayData.date.split("/")[1]).padStart(2, "0")}`;
    const cached = state.weatherCache && state.weatherCache.regions && state.weatherCache.regions[regionId];
    if (cached && cached.daily && Array.isArray(cached.daily.time)) {
      const idx = cached.daily.time.indexOf(isoDate);
      if (idx !== -1) {
        const w = wmoToCondition(cached.daily.weather_code[idx]);
        return {
          ...dayData.weather,
          tempMin: Math.round(cached.daily.temperature_2m_min[idx]),
          tempMax: Math.round(cached.daily.temperature_2m_max[idx]),
          summary: `${w.label}（預報 ${state.weatherCache.date} 更新）`,
          icon: w.icon,
          condition: w.condition
        };
      }
    }
    return { ...dayData.weather, condition: "sunny" };
  }

  function renderStorybookHero() {}

  // TAB 1: 總覽與互動地圖
  function renderOverviewHeader() {
    document.getElementById("link-main-drive").href = DATA.meta.googleMapsLinks.mainDrive;
    document.getElementById("link-shodoshima-drive").href = DATA.meta.googleMapsLinks.shodoshima;

    const todayIso = getTodayIso();
    const alertsEl = document.getElementById("alerts-list");
    let expiredCount = 0;

    const processed = DATA.alerts.map((a) => {
      const isExpired = Boolean(a.expiresAfter && todayIso > a.expiresAfter);
      if (isExpired) expiredCount += 1;

      let displayDetail = a.detail;
      if (Array.isArray(a.deadlines) && !showExpiredAlerts) {
        const activeDeadlines = a.deadlines.filter((dl) => todayIso <= dl.until);
        if (activeDeadlines.length) {
          displayDetail = activeDeadlines.map((dl) => dl.label).join(" ｜ ");
        }
      }
      return { ...a, isExpired, displayDetail };
    });

    const visibleAlerts = showExpiredAlerts ? processed : processed.filter((a) => !a.isExpired);

    let html = visibleAlerts.length
      ? visibleAlerts
          .map(
            (a) => `
          <div class="alert-item is-${escapeHtml(a.severity)} ${a.isExpired ? "is-expired" : ""}">
            <div class="alert-head">
              <span class="alert-tag">${escapeHtml(a.tag)}</span>
              <span>${escapeHtml(a.title)}</span>
              ${a.isExpired ? `<span class="badge badge-indigo">已過期</span>` : ""}
            </div>
            <p class="alert-detail">${escapeHtml(a.displayDetail)}</p>
          </div>`
          )
          .join("")
      : `<div class="muted" style="padding:10px 0;">目前所有時效提醒皆已過期自動隱藏 ✓</div>`;

    if (expiredCount > 0) {
      html += `
        <div style="text-align:right; margin-top:4px;">
          <button type="button" class="btn-ghost" id="btn-toggle-expired-alerts">
            ${showExpiredAlerts ? "隱藏已過期提醒" : `顯示已過期提醒（${expiredCount}）`}
          </button>
        </div>`;
    }

    alertsEl.innerHTML = html;
    const toggleBtn = document.getElementById("btn-toggle-expired-alerts");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        showExpiredAlerts = !showExpiredAlerts;
        renderOverviewHeader();
      });
    }
  }

  function renderMapDayFilter() {
    const container = document.getElementById("map-day-filter");
    const buttons = [
      `<button type="button" class="chip ${activeMapDay === "all" ? "is-active" : ""}" data-day="all">全程 8 天</button>`
    ];
    DATA.days.forEach((d) => {
      buttons.push(
        `<button type="button" class="chip ${String(activeMapDay) === String(d.day) ? "is-active" : ""}" data-day="${d.day}">Day ${d.day}</button>`
      );
    });
    container.innerHTML = buttons.join("");

    container.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMapDay = btn.dataset.day;
        if (activeMapDay !== "all") {
          const dayNum = Number(activeMapDay);
          const matchingRoute = DATA.mapRoutes.find((r) => r.day === dayNum);
          if (matchingRoute) {
            selectedMapNodeId = matchingRoute.to;
          } else {
            const matchingNode = DATA.mapNodes.find((n) => n.days.includes(dayNum));
            if (matchingNode) selectedMapNodeId = matchingNode.id;
          }
        }
        renderMapDayFilter();
        renderSvgMap();
        renderMapDetail();
      });
    });
  }

  function renderSvgMap() {
    const routesLayer = document.getElementById("map-routes-layer");
    const nodesLayer = document.getElementById("map-nodes-layer");
    const nodeMap = Object.fromEntries(DATA.mapNodes.map((n) => [n.id, n]));
    const filterDayNum = activeMapDay === "all" ? null : Number(activeMapDay);

    routesLayer.innerHTML = DATA.mapRoutes
      .map((r, idx) => {
        const from = nodeMap[r.from];
        const to = nodeMap[r.to];
        if (!from || !to) return "";

        const mx = (from.x + to.x) / 2;
        const my = (from.y + to.y) / 2;
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const curveOffset = idx % 2 === 0 ? -18 : 18;
        const cx = mx - (dy * curveOffset) / Math.max(Math.hypot(dx, dy), 1);
        const cy = my + (dx * curveOffset) / Math.max(Math.hypot(dx, dy), 1);

        const isActive = filterDayNum === null || r.day === filterDayNum;
        const strokeColor = r.mode === "ferry" ? "#1E3A5F" : r.mode === "bus" ? "#4B6E52" : "#C84B31";
        const dash = r.mode === "ferry" ? 'stroke-dasharray="6 5"' : "";

        return `<path
          d="M ${from.x} ${from.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${to.x} ${to.y}"
          class="map-route-path"
          stroke="${strokeColor}"
          stroke-width="${isActive ? 3.2 : 2}"
          opacity="${isActive ? 0.9 : 0.18}"
          ${dash}
        />`;
      })
      .join("");

    nodesLayer.innerHTML = DATA.mapNodes
      .map((n) => {
        const isActive = filterDayNum === null || n.days.includes(filterDayNum);
        const isSelected = n.id === selectedMapNodeId;
        const fill =
          n.type === "stay" ? "#C84B31" : n.type === "island" ? "#4B6E52" : "#1E3A5F";
        const radius = isSelected ? 10 : 7.5;
        let labelAnchor = "middle";
        let labelDx = 0;
        let labelDy = -14;
        if (n.id === "takamatsu-airport") {
          labelAnchor = "start";
          labelDx = 14;
          labelDy = 4;
        } else if (n.id === "kotohira") {
          labelAnchor = "end";
          labelDx = -14;
          labelDy = 4;
        } else if (n.id === "takamatsu") {
          labelAnchor = "start";
          labelDx = 14;
          labelDy = -6;
        } else if (n.id === "matsuyama") {
          labelDx = -16;
          labelDy = -15;
        } else if (n.id === "kochi") {
          labelDy = 23;
        }

        return `
          <g class="map-node-group" data-node-id="${n.id}" opacity="${isActive ? 1 : 0.3}">
            ${
              isSelected
                ? `<circle cx="${n.x}" cy="${n.y}" r="16" fill="${fill}" opacity="0.18" />`
                : ""
            }
            <circle
              cx="${n.x}"
              cy="${n.y}"
              r="${radius}"
              fill="${fill}"
              stroke="#FFFFFF"
              stroke-width="2.5"
              class="map-node-circle"
            />
            <text
              x="${n.x + labelDx}"
              y="${n.y + labelDy}"
              text-anchor="${labelAnchor}"
              class="map-node-label"
            >${escapeHtml(n.name)}</text>
          </g>
        `;
      })
      .join("");

    nodesLayer.querySelectorAll(".map-node-group").forEach((g) => {
      g.addEventListener("click", () => {
        selectedMapNodeId = g.dataset.nodeId;
        renderSvgMap();
        renderMapDetail();
      });
    });
  }

  function renderMapDetail() {
    const container = document.getElementById("map-detail-card");
    const node = DATA.mapNodes.find((n) => n.id === selectedMapNodeId) || DATA.mapNodes[0];
    const filterDayNum = activeMapDay === "all" ? null : Number(activeMapDay);

    const relatedRoutes = DATA.mapRoutes.filter((r) =>
      filterDayNum ? r.day === filterDayNum : r.from === node.id || r.to === node.id
    );

    const dayButtons = node.days
      .map(
        (d) => `<button type="button" class="chip" data-jump-day="${d}">看 Day ${d} 行程</button>`
      )
      .join("");

    container.innerHTML = `
      <div>
        <div class="card-header-row" style="margin-bottom:6px;">
          <div>
            <h4 class="map-detail-title">${escapeHtml(node.name)}</h4>
            <div class="map-detail-jp">${escapeHtml(node.jp)}</div>
          </div>
          <span class="badge badge-indigo">Day ${node.days.join("・")}</span>
        </div>
        <p style="font-size:0.88rem; color:var(--ink); margin-bottom:10px;">${escapeHtml(node.summary)}</p>
        <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
          ${dayButtons}
        </div>
        ${
          relatedRoutes.length
            ? `<div style="font-size:0.8rem; font-weight:700; color:var(--ink-muted);">相關移動路段</div>
               <ul class="map-route-list">
                 ${relatedRoutes
                   .map(
                     (r) =>
                       `<li><strong>Day ${r.day}</strong>：${escapeHtml(r.label)}</li>`
                   )
                   .join("")}
               </ul>`
            : ""
        }
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;">
        <a href="${escapeHtml(node.mapUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-sm" style="flex:1;">
          Google Maps 定位
        </a>
      </div>
    `;

    container.querySelectorAll("[data-jump-day]").forEach((btn) => {
      btn.addEventListener("click", () => jumpToDay(btn.dataset.jumpDay));
    });
  }

  function renderOverviewDays() {
    const grid = document.getElementById("overview-days-grid");
    grid.innerHTML = DATA.days
      .map((d) => {
        const events = getDayEvents(d.day);
        const doneCount = events.filter((e) => state.doneEvents[e.id]).length;
        const w = getDayWeatherInfo(d);
        return `
          <button type="button" class="overview-day-card" data-day="${d.day}">
            <div class="overview-day-top">
              <span class="overview-day-num">Day ${d.day}・${escapeHtml(d.date)}（${escapeHtml(d.weekday)}）</span>
              <span class="badge badge-indigo">${w.icon} ${w.tempMin}–${w.tempMax}°C</span>
            </div>
            <div class="overview-day-title">${escapeHtml(d.title)}</div>
            <div class="overview-day-stay">🏨 ${escapeHtml(d.stay)}</div>
            <div class="overview-day-progress">
              <span>${escapeHtml(d.badge)}</span>
              <strong>${doneCount}/${events.length}</strong>
            </div>
          </button>
        `;
      })
      .join("");

    grid.querySelectorAll(".overview-day-card").forEach((card) => {
      card.addEventListener("click", () => jumpToDay(card.dataset.day));
    });
  }

  // TAB 2: 每日行程（含天氣穿搭、交通路線、自由新增編輯排序）
  function renderDailyTab() {
    const pillsEl = document.getElementById("day-pills");
    pillsEl.innerHTML = DATA.days
      .map(
        (d) => `
        <button type="button" class="day-pill ${d.day === activeDay ? "is-active" : ""}" data-day="${d.day}">
          <span class="day-pill-date">${escapeHtml(d.date)}（${escapeHtml(d.weekday)}）${d.weather.icon}</span>
          <span class="day-pill-label">Day ${d.day}</span>
        </button>
      `
      )
      .join("");

    pillsEl.querySelectorAll(".day-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDay = Number(btn.dataset.day);
        activeTimelineCategory = "all";
        editingEventId = null;
        showAddEventForm = false;
        renderDailyTab();
      });
    });

    const dayData = DATA.days.find((d) => d.day === activeDay) || DATA.days[0];
    const events = getDayEvents(dayData.day);
    const doneCount = events.filter((e) => state.doneEvents[e.id]).length;
    const filteredEvents =
      activeTimelineCategory === "all"
        ? events
        : events.filter((e) => e.category === activeTimelineCategory);
    const w = getDayWeatherInfo(dayData);
    const dayRouteUrl = buildDayRouteUrl(events, dayData.day);

    const container = document.getElementById("day-detail-container");
    container.innerHTML = `
      <div class="card day-banner">
        <div class="day-banner-top">
          <div>
            <span class="badge badge-warm" style="margin-bottom:6px;">Day ${dayData.day}｜${escapeHtml(dayData.date)}（${escapeHtml(dayData.weekday)}）｜${escapeHtml(dayData.badge)}</span>
            <h2>${escapeHtml(dayData.title)}</h2>
          </div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <span class="badge badge-sage">進度 ${doneCount} / ${events.length}</span>
            <button type="button" class="btn-ghost" id="btn-reset-day" title="還原為 12/26 雲端預設行程">↺ 還原預設</button>
          </div>
        </div>

        <div class="day-meta-strip">
          <div class="day-meta-item">
            <span>當晚住宿</span>
            <strong>${escapeHtml(dayData.stay)}</strong>
          </div>
          <div class="day-meta-item">
            <span>移動方式</span>
            <strong>${escapeHtml(dayData.transport)}</strong>
          </div>
          <div class="day-meta-item">
            <span>距離參考</span>
            <strong>${escapeHtml(dayData.distance)}</strong>
          </div>
        </div>

        <!-- 每日天氣、氣溫＆穿搭建議 -->
        <div class="weather-card">
          <div class="weather-main">
            <span class="weather-icon" aria-hidden="true">${w.icon}</span>
            <div>
              <div class="weather-temp">${w.tempMin}°C – ${w.tempMax}°C｜${escapeHtml(w.summary)}</div>
              <div class="weather-loc">${escapeHtml(w.location)}（1月往年氣候參考）• ${escapeHtml(w.windNote)}</div>
            </div>
          </div>
          <div class="weather-outfit">
            <strong>🧥 穿搭建議：</strong>${escapeHtml(w.outfit)}
          </div>
          <div>
            <a href="${escapeHtml(w.forecastUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm">
              即時預報
            </a>
          </div>
        </div>
      </div>

      <div class="day-layout">
        <div>
          <!-- 交通路線規劃＆一鍵導航 -->
          <div class="transit-card">
            <div class="card-header-row" style="margin-bottom:4px;">
              <div>
                <h4 style="color:var(--indigo); font-size:0.98rem;">🚆 當日交通路線規劃</h4>
                <span class="muted" style="font-size:0.8rem;">依當日行程自動串聯所有地圖站點</span>
              </div>
              <a href="${escapeHtml(dayRouteUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-sm">
                🧭 一鍵開啟當日路線導航
              </a>
            </div>
            <ul class="transit-legs-list">
              ${dayData.transitLegs.map((leg) => `<li>${escapeHtml(leg)}</li>`).join("")}
            </ul>
          </div>

          <div class="timeline-filters">
            <div class="filter-group" id="timeline-cat-filters">
              <button type="button" class="chip ${activeTimelineCategory === "all" ? "is-active" : ""}" data-cat="all">全部時段</button>
              <button type="button" class="chip ${activeTimelineCategory === "transport" ? "is-active" : ""}" data-cat="transport">交通</button>
              <button type="button" class="chip ${activeTimelineCategory === "spot" ? "is-active" : ""}" data-cat="spot">景點</button>
              <button type="button" class="chip ${activeTimelineCategory === "food" ? "is-active" : ""}" data-cat="food">美食</button>
              <button type="button" class="chip ${activeTimelineCategory === "stay" ? "is-active" : ""}" data-cat="stay">住宿</button>
            </div>
            <button type="button" class="btn-outline btn-sm" id="btn-toggle-add-event">
              ${showAddEventForm ? "✕ 取消新增" : "＋ 新增行程站點"}
            </button>
          </div>

          ${
            showAddEventForm
              ? `<form id="add-event-form" class="add-event-box">
                  <h4 style="color:var(--indigo); margin-bottom:8px;">新增 Day ${dayData.day} 行程</h4>
                  <div class="event-editor-form">
                    <input type="text" id="new-ev-time" placeholder="時間（如 16:00）" required />
                    <select id="new-ev-cat">
                      <option value="spot">景點</option>
                      <option value="food">美食</option>
                      <option value="transport">交通</option>
                      <option value="stay">住宿</option>
                    </select>
                    <input type="text" id="new-ev-title" placeholder="行程標題" required />
                    <input type="text" id="new-ev-map" class="full-span" placeholder="Google Maps 導航關鍵字（選填，如：高松駅）" />
                    <input type="text" id="new-ev-intro" class="full-span" maxlength="60" placeholder="景點／地點簡單介紹（選填，60字以內）" />
                    <textarea id="new-ev-detail" class="full-span" rows="2" placeholder="備註說明（門票、餐廳備選、注意事項…）"></textarea>
                    <div class="full-span" style="display:flex; justify-content:flex-end; gap:8px;">
                      <button type="submit" class="btn-primary btn-sm">確認新增</button>
                    </div>
                  </div>
                </form>`
              : ""
          }

          <div class="timeline" style="margin-top:12px;">
            ${filteredEvents
              .map((ev) => {
                const isDone = Boolean(state.doneEvents[ev.id]);
                const fullIdx = events.findIndex((x) => x.id === ev.id);
                const isEditing = editingEventId === ev.id;
                const canReorder = activeTimelineCategory === "all";

                return `
                  <div class="timeline-item ${isDone ? "is-done" : ""}">
                    <div class="timeline-check-col">
                      <input
                        type="checkbox"
                        class="timeline-check"
                        data-event-id="${escapeHtml(ev.id)}"
                        aria-label="標記 ${escapeHtml(ev.title)} 完成"
                        ${isDone ? "checked" : ""}
                      />
                      <div class="timeline-stem"></div>
                    </div>
                    <div class="timeline-card">
                      ${
                        isEditing
                          ? `<form class="event-editor-form" data-edit-form="${escapeHtml(ev.id)}">
                              <input type="text" name="time" value="${escapeHtml(ev.time)}" required />
                              <select name="category">
                                <option value="transport" ${ev.category === "transport" ? "selected" : ""}>交通</option>
                                <option value="spot" ${ev.category === "spot" ? "selected" : ""}>景點</option>
                                <option value="food" ${ev.category === "food" ? "selected" : ""}>美食</option>
                                <option value="stay" ${ev.category === "stay" ? "selected" : ""}>住宿</option>
                              </select>
                              <input type="text" name="title" value="${escapeHtml(ev.title)}" required />
                              <input type="text" name="mapQuery" class="full-span" value="${escapeHtml(ev.mapQuery || "")}" placeholder="Google Maps 關鍵字" />
                              <input type="text" name="intro" class="full-span" maxlength="60" value="${escapeHtml(ev.intro || "")}" placeholder="地點簡單介紹（60字以內）" />
                              <textarea name="detail" class="full-span" rows="2">${escapeHtml(ev.detail || "")}</textarea>
                              <div class="full-span" style="display:flex; justify-content:flex-end; gap:8px;">
                                <button type="button" class="btn-ghost" data-cancel-edit>取消</button>
                                <button type="submit" class="btn-primary btn-sm">儲存修改</button>
                              </div>
                            </form>`
                          : `<div class="timeline-top">
                              <div class="timeline-time-wrap">
                                <span class="timeline-time">${escapeHtml(ev.time)}</span>
                                <span class="cat-badge cat-${escapeHtml(ev.category)}">${CATEGORY_LABELS[ev.category] || ev.category}</span>
                              </div>
                              <div class="timeline-controls">
                                <a class="map-mini-link" href="${mapsSearchUrl(ev.mapQuery || ev.title)}" target="_blank" rel="noopener noreferrer">📍 單點地圖</a>
                                ${
                                  canReorder
                                    ? `<button type="button" class="btn-icon" data-move-up="${escapeHtml(ev.id)}" ${fullIdx === 0 ? "disabled" : ""} title="上移">▲</button>
                                       <button type="button" class="btn-icon" data-move-down="${escapeHtml(ev.id)}" ${fullIdx === events.length - 1 ? "disabled" : ""} title="下移">▼</button>`
                                    : ""
                                }
                                <button type="button" class="btn-icon" data-edit-ev="${escapeHtml(ev.id)}" title="編輯">✏️</button>
                                <button type="button" class="btn-icon is-danger" data-del-ev="${escapeHtml(ev.id)}" title="刪除">🗑️</button>
                              </div>
                            </div>
                            <div class="timeline-body-with-thumb">
                              ${
                                ILLUS && (ILLUS.eventPhotoMap[ev.id] || ILLUS.eventThumbMap[ev.id])
                                  ? ILLUS.renderMedia(ILLUS.eventPhotoMap[ev.id], ILLUS.eventThumbMap[ev.id], escapeHtml(ev.title), "thumb-box")
                                  : ""
                              }
                              <div style="flex:1; min-width:0;">
                                <div class="timeline-title">${escapeHtml(ev.title)}</div>
                                ${ev.intro ? `<div class="timeline-intro">${escapeHtml(ev.intro)}</div>` : ""}
                                <p class="timeline-detail">${escapeHtml(ev.detail)}</p>
                              </div>
                            </div>
                            ${
                              Array.isArray(ev.options) && ev.options.length
                                ? (() => {
                                    const picked = state.selectedMeals[ev.id] || "";
                                    return `
                                      <div class="meal-options-wrap">
                                        <div class="meal-options-head">
                                          <span>🍽️ 餐廳選擇（點擊「選這間」記錄家族決定）</span>
                                          <span>${picked ? `已選：${escapeHtml(picked)}` : "尚未選定"}</span>
                                        </div>
                                        <div class="meal-options-grid">
                                          ${ev.options
                                            .filter(Boolean)
                                            .map((opt) => {
                                              const isPicked = picked === opt.name;
                                              return `
                                                <div class="meal-opt-card ${isPicked ? "is-picked" : ""}">
                                                  <div class="meal-opt-top">
                                                    <span class="meal-opt-name">${escapeHtml(opt.name)}</span>
                                                    <span class="badge badge-amber">${escapeHtml(opt.tag)}</span>
                                                  </div>
                                                  <div class="meal-opt-intro">${escapeHtml(opt.intro)}</div>
                                                  <div class="meal-opt-actions">
                                                    <button
                                                      type="button"
                                                      class="btn-pick"
                                                      data-pick-event="${escapeHtml(ev.id)}"
                                                      data-pick-name="${escapeHtml(opt.name)}"
                                                    >
                                                      ${isPicked ? "✓ 已選定" : "選這間"}
                                                    </button>
                                                    <div class="meal-opt-links">
                                                      ${
                                                        opt.tel
                                                          ? `<a class="tel-link" href="tel:${escapeHtml(opt.tel)}">📞 ${escapeHtml(opt.tel)}</a>`
                                                          : ""
                                                      }
                                                      <a class="tabelog-link" href="${escapeHtml(tabelogUrl(opt))}" target="_blank" rel="noopener noreferrer">Tabelog</a>
                                                      <a class="map-mini-link" href="${mapsSearchUrl(opt.mapQuery)}" target="_blank" rel="noopener noreferrer">📍 地圖</a>
                                                    </div>
                                                  </div>
                                                </div>
                                              `;
                                            })
                                            .join("")}
                                        </div>
                                      </div>
                                    `;
                                  })()
                                : ""
                            }`
                      }
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>

        <aside class="day-side-stack">
          <div class="card">
            <h4 style="color:var(--indigo); margin-bottom:10px;">當日亮點</h4>
            <ul class="bullet-list">
              ${dayData.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </div>

          ${
            dayData.notes.length
              ? `<div class="note-box">
                  <h4>重要備忘 &amp; 備案時間</h4>
                  <ul class="bullet-list">
                    ${dayData.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
                  </ul>
                </div>`
              : ""
          }

          <div class="card">
            <div class="card-header-row" style="margin-bottom:8px;">
              <h4 style="color:var(--indigo);">Day ${dayData.day} 家族即時備註</h4>
              <span class="muted" id="note-save-status">自動儲存</span>
            </div>
            <textarea
              id="day-note-input"
              class="day-note-textarea"
              placeholder="記錄想吃的餐廳、長輩需求、停車位置或購買清單…"
            >${escapeHtml(state.dayNotes[dayData.day] || "")}</textarea>
          </div>
        </aside>
      </div>
    `;

    // 綁定事件
    container.querySelectorAll("#timeline-cat-filters .chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTimelineCategory = btn.dataset.cat;
        renderDailyTab();
      });
    });

    document.getElementById("btn-toggle-add-event").addEventListener("click", () => {
      showAddEventForm = !showAddEventForm;
      renderDailyTab();
    });

    document.getElementById("btn-reset-day").addEventListener("click", () => {
      const base = DATA.days.find((d) => d.day === dayData.day);
      if (base) {
        state.eventsByDay[dayData.day] = structuredClone(base.events);
        editingEventId = null;
        showAddEventForm = false;
        saveState();
        renderOverviewDays();
        renderDailyTab();
        showToast(`已還原 Day ${dayData.day} 預設行程`);
      }
    });

    const addForm = document.getElementById("add-event-form");
    if (addForm) {
      addForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const time = document.getElementById("new-ev-time").value.trim();
        const category = document.getElementById("new-ev-cat").value;
        const title = document.getElementById("new-ev-title").value.trim();
        const mapQuery = document.getElementById("new-ev-map").value.trim();
        const intro = document.getElementById("new-ev-intro").value.trim();
        const detail = document.getElementById("new-ev-detail").value.trim();
        if (!time || !title) return;
        events.push({
          id: `custom-${dayData.day}-${Date.now()}`,
          time,
          category,
          title,
          intro,
          detail,
          mapQuery
        });
        showAddEventForm = false;
        saveState();
        renderOverviewDays();
        renderDailyTab();
        showToast("已新增行程項目");
      });
    }

    container.querySelectorAll(".timeline-check").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.doneEvents[cb.dataset.eventId] = cb.checked;
        saveState();
        renderOverviewDays();
        renderDailyTab();
      });
    });

    container.querySelectorAll("[data-move-up]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = events.findIndex((x) => x.id === btn.dataset.moveUp);
        if (idx > 0) {
          [events[idx - 1], events[idx]] = [events[idx], events[idx - 1]];
          saveState();
          renderDailyTab();
        }
      });
    });

    container.querySelectorAll("[data-move-down]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = events.findIndex((x) => x.id === btn.dataset.moveDown);
        if (idx >= 0 && idx < events.length - 1) {
          [events[idx], events[idx + 1]] = [events[idx + 1], events[idx]];
          saveState();
          renderDailyTab();
        }
      });
    });

    container.querySelectorAll("[data-edit-ev]").forEach((btn) => {
      btn.addEventListener("click", () => {
        editingEventId = btn.dataset.editEv;
        renderDailyTab();
      });
    });

    container.querySelectorAll("[data-cancel-edit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        editingEventId = null;
        renderDailyTab();
      });
    });

    container.querySelectorAll("[data-edit-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const ev = events.find((x) => x.id === form.dataset.editForm);
        if (!ev) return;
        ev.time = form.elements.time.value.trim();
        ev.category = form.elements.category.value;
        ev.title = form.elements.title.value.trim();
        ev.mapQuery = form.elements.mapQuery.value.trim();
        ev.intro = form.elements.intro.value.trim();
        ev.detail = form.elements.detail.value.trim();
        editingEventId = null;
        saveState();
        renderDailyTab();
        showToast("已更新行程內容");
      });
    });

    container.querySelectorAll("[data-del-ev]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.eventsByDay[dayData.day] = events.filter((x) => x.id !== btn.dataset.delEv);
        saveState();
        renderOverviewDays();
        renderDailyTab();
        showToast("已移除該行程項目");
      });
    });

    container.querySelectorAll("[data-pick-event]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const evId = btn.dataset.pickEvent;
        const name = btn.dataset.pickName;
        if (state.selectedMeals[evId] === name) {
          delete state.selectedMeals[evId];
          showToast("已取消餐廳選擇");
        } else {
          state.selectedMeals[evId] = name;
          showToast(`已選定餐廳：${name}`);
        }
        saveState();
        renderDailyTab();
      });
    });

    const noteTextarea = document.getElementById("day-note-input");
    noteTextarea.addEventListener("input", () => {
      state.dayNotes[dayData.day] = noteTextarea.value;
      saveState();
      document.getElementById("note-save-status").textContent = "已儲存 ✓";
    });
  }

  // TAB 3: 四國必吃必買清單
  function renderMustBuyTab() {
    const mb = DATA.mustBuy;
    if (!mb) return;

    let totalItems = 0;
    let totalDone = 0;
    mb.regions.forEach((r) => {
      [...r.eat, ...r.buy].forEach((item) => {
        totalItems += 1;
        if (state.checkedMustBuy[item.id]) totalDone += 1;
      });
    });
    document.getElementById("mustbuy-progress-badge").textContent = `已打勾 ${totalDone} / ${totalItems}`;

    const q = mustBuyQuery.trim().toLowerCase();
    const targetDay = getCurrentTripDay() || activeDay;
    const todayPrefs = getDayPrefectures(targetDay);

    const todayBtn = document.querySelector('#mustbuy-region-filters [data-mb-region="today"]');
    if (todayBtn) {
      const prefNames = { kagawa: "香川", kochi: "高知", ehime: "愛媛" };
      todayBtn.textContent = `只看今天所在縣（Day ${targetDay} ${todayPrefs.map((p) => prefNames[p]).join("・")}）`;
    }

    const visibleRegions = mb.regions.filter((r) => {
      if (activeMustBuyRegion === "all") return true;
      if (activeMustBuyRegion === "today") return todayPrefs.includes(r.id);
      return r.id === activeMustBuyRegion;
    });

    const filterItems = (items) =>
      items.filter((item) => {
        const isDone = Boolean(state.checkedMustBuy[item.id]);
        if (activeMustBuyType === "todo" && isDone) return false;
        if (activeMustBuyType === "done" && !isDone) return false;
        if (q && !`${item.name} ${item.note}`.toLowerCase().includes(q)) return false;
        return true;
      });

    const wrap = document.getElementById("mustbuy-regions-wrap");
    wrap.innerHTML = visibleRegions
      .map((r) => {
        const showEat = activeMustBuyType !== "buy";
        const showBuy = activeMustBuyType !== "eat";
        const eatItems = showEat ? filterItems(r.eat) : [];
        const buyItems = showBuy ? filterItems(r.buy) : [];
        if (q && !eatItems.length && !buyItems.length) return "";

        const renderList = (items) =>
          items.length
            ? `<ul class="mustbuy-list">
                ${items
                  .map((item) => {
                    const checked = Boolean(state.checkedMustBuy[item.id]);
                    return `
                      <li>
                        <label class="mustbuy-item ${checked ? "is-done" : ""}">
                          <input type="checkbox" data-mb-check="${escapeHtml(item.id)}" ${checked ? "checked" : ""} />
                          ${
                            ILLUS && (ILLUS.mustBuyPhotoMap[item.id] || ILLUS.mustBuyThumbMap[item.id])
                              ? ILLUS.renderMedia(ILLUS.mustBuyPhotoMap[item.id], ILLUS.mustBuyThumbMap[item.id], escapeHtml(item.name), "thumb-box-sm")
                              : ""
                          }
                          <div style="flex:1; min-width:0;">
                            <div class="mustbuy-name">${escapeHtml(item.name)}</div>
                            <div class="mustbuy-note">${escapeHtml(item.note)}</div>
                          </div>
                        </label>
                      </li>
                    `;
                  })
                  .join("")}
               </ul>`
            : `<p class="muted" style="font-size:0.84rem;">沒有符合條件的項目</p>`;

        return `
          <article class="mustbuy-region-card">
            <div class="card-header-row" style="margin-bottom:4px;">
              <h4 style="font-size:1.15rem; color:var(--indigo);">${escapeHtml(r.name)}</h4>
              <span class="badge badge-indigo">${escapeHtml(r.badge)}</span>
            </div>

            <div class="mustbuy-info-banners">
              <div class="mustbuy-banner is-shop">🛍️ <strong>購買點：</strong>${escapeHtml(r.shops)}</div>
              <div class="mustbuy-banner is-warn">${escapeHtml(r.warning)}</div>
            </div>

            <div class="mustbuy-columns" style="${!showEat || !showBuy ? "grid-template-columns:1fr;" : ""}">
              ${
                showEat
                  ? `<div>
                      <div class="mustbuy-col-title">
                        <span>必吃美食</span>
                        <span class="badge badge-amber">${eatItems.length} 項</span>
                      </div>
                      ${renderList(eatItems)}
                    </div>`
                  : ""
              }
              ${
                showBuy
                  ? `<div>
                      <div class="mustbuy-col-title">
                        <span>必買伴手禮</span>
                        <span class="badge badge-sage">${buyItems.length} 項</span>
                      </div>
                      ${renderList(buyItems)}
                    </div>`
                  : ""
              }
            </div>
          </article>
        `;
      })
      .join("");

    if (!wrap.innerHTML.trim()) {
      wrap.innerHTML = `<div class="card muted" style="text-align:center;">找不到符合「${escapeHtml(mustBuyQuery)}」的品項，請嘗試其他關鍵字。</div>`;
    }

    wrap.querySelectorAll("[data-mb-check]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.checkedMustBuy[cb.dataset.mbCheck] = cb.checked;
        saveState();
        renderMustBuyTab();
      });
    });
  }

  // TAB 4: 憑證中心
  function renderBookingsTab() {
    const f = DATA.flights;
    document.getElementById("flight-booking-card").innerHTML = `
      <div class="card-header-row" style="margin-bottom:4px;">
        <div>
          <span class="badge badge-indigo">${escapeHtml(f.airline)}</span>
          <h4 style="font-size:1.12rem; color:var(--indigo); margin-top:6px;">台中 ↔ 高松來回機票（4 人）</h4>
        </div>
        <div style="text-align:right;">
          <strong style="font-size:1.1rem; color:var(--vermilion);">NT$${formatNumber(f.totalTwd)}</strong>
          <div class="muted">${escapeHtml(f.breakdown)}</div>
        </div>
      </div>
      <div class="flight-legs">
        <div class="flight-leg">
          <div class="flight-leg-head">
            <span class="badge badge-sage">去程 ${escapeHtml(f.outbound.code)}</span>
            <span class="muted">${escapeHtml(f.outbound.date)}</span>
          </div>
          <div class="flight-times">${escapeHtml(f.outbound.depart)} → ${escapeHtml(f.outbound.arrive)}</div>
          <div class="muted">${escapeHtml(f.outbound.from)} → ${escapeHtml(f.outbound.to)}（${escapeHtml(f.outbound.duration)}）</div>
        </div>
        <div class="flight-leg">
          <div class="flight-leg-head">
            <span class="badge badge-warm">回程 ${escapeHtml(f.inbound.code)}</span>
            <span class="muted">${escapeHtml(f.inbound.date)}</span>
          </div>
          <div class="flight-times">${escapeHtml(f.inbound.depart)} → ${escapeHtml(f.inbound.arrive)}</div>
          <div class="muted">${escapeHtml(f.inbound.from)} → ${escapeHtml(f.inbound.to)}（${escapeHtml(f.inbound.duration)}）</div>
        </div>
      </div>
    `;

    document.getElementById("stays-grid").innerHTML = DATA.stays
      .map(
        (s) => `
        <article class="card booking-card">
          <div class="card-header-row" style="margin-bottom:0;">
            <div>
              <span class="badge badge-indigo">${escapeHtml(s.city)}・${escapeHtml(s.dates)}</span>
              <h4 style="font-size:1.08rem; color:var(--indigo); margin-top:6px;">${escapeHtml(s.name)}</h4>
              <div class="muted">${escapeHtml(s.platform)}</div>
            </div>
            <button type="button" class="btn-copy" data-copy="${escapeHtml(s.code)}" data-label="確認碼">
              📋 ${escapeHtml(s.code)}
            </button>
          </div>
          <div class="booking-kv-list">
            <div class="booking-kv"><span class="booking-kv-label">房型</span><span class="booking-kv-val">${escapeHtml(s.room)}</span></div>
            <div class="booking-kv"><span class="booking-kv-label">費用與付款</span><span class="booking-kv-val"><strong>¥${formatNumber(s.priceJpy)}</strong>（${escapeHtml(s.paymentStatus)}）</span></div>
            <div class="booking-kv"><span class="booking-kv-label">入住 / 退房</span><span class="booking-kv-val">${escapeHtml(s.checkInOut)}</span></div>
            <div class="booking-kv"><span class="booking-kv-label">餐食方案</span><span class="booking-kv-val">${escapeHtml(s.meals)}</span></div>
            <div class="booking-kv"><span class="booking-kv-label">停車資訊</span><span class="booking-kv-val">${escapeHtml(s.parking)}</span></div>
            <div class="booking-kv"><span class="booking-kv-label">免費取消</span><span class="booking-kv-val" style="color:var(--vermilion);">${escapeHtml(s.cancelDeadline)}</span></div>
          </div>
          <p class="muted" style="font-size:0.83rem;">📍 ${escapeHtml(s.address)}<br />${escapeHtml(s.extra)}</p>
          <div>
            <a class="btn-outline btn-sm" href="${mapsSearchUrl(s.mapQuery)}" target="_blank" rel="noopener noreferrer">
              📍 在 Google Maps 開啟位置
            </a>
          </div>
        </article>
      `
      )
      .join("");

    document.getElementById("cars-grid").innerHTML = DATA.cars
      .map(
        (c) => `
        <article class="card booking-card">
          <div class="card-header-row" style="margin-bottom:0;">
            <div>
              <span class="badge badge-warm">${escapeHtml(c.company)}</span>
              <h4 style="font-size:1.08rem; color:var(--indigo); margin-top:6px;">${escapeHtml(c.title)}</h4>
              <div class="muted">${escapeHtml(c.vehicle)}</div>
            </div>
            <button type="button" class="btn-copy" data-copy="${escapeHtml(c.code)}" data-label="租車預約號">
              📋 ${escapeHtml(c.code)}
            </button>
          </div>
          <div class="booking-kv-list">
            <div class="booking-kv"><span class="booking-kv-label">取車</span><span class="booking-kv-val">${escapeHtml(c.pickup)}</span></div>
            <div class="booking-kv"><span class="booking-kv-label">還車</span><span class="booking-kv-val">${escapeHtml(c.dropoff)}</span></div>
            <div class="booking-kv"><span class="booking-kv-label">費用明細</span><span class="booking-kv-val">${escapeHtml(c.priceDetail)}</span></div>
            <div class="booking-kv"><span class="booking-kv-label">預估里程</span><span class="booking-kv-val">${escapeHtml(c.mileage)}</span></div>
          </div>
          <ul class="bullet-list" style="font-size:0.83rem; color:var(--ink-muted);">
            ${c.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
          </ul>
          <div>
            <a class="btn-outline btn-sm" href="${mapsSearchUrl(c.mapQuery)}" target="_blank" rel="noopener noreferrer">
              📍 開啟取車門市地圖
            </a>
          </div>
        </article>
      `
      )
      .join("");

    document.querySelectorAll(".btn-copy").forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.dataset.copy, btn.dataset.label));
    });
  }

  // TAB 5: 票券預約追蹤、待辦清單 & 費用換算
  function renderTickets() {
    const grid = document.getElementById("tickets-grid");
    const pendingCount = state.tickets.filter((t) => t.status === "pending").length;
    document.getElementById("ticket-progress-badge").textContent =
      pendingCount > 0 ? `尚有 ${pendingCount} 項待確認` : "全數就緒 ✓";

    grid.innerHTML = state.tickets
      .map(
        (tk) => `
        <article class="ticket-card">
          <div class="card-header-row" style="margin-bottom:0;">
            <strong style="font-size:0.94rem; color:var(--indigo);">${escapeHtml(tk.title)}</strong>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="muted" style="font-size:0.8rem;">${escapeHtml(tk.price)}</span>
            <button type="button" class="status-btn status-${escapeHtml(tk.status)}" data-ticket-cycle="${escapeHtml(tk.id)}">
              ${escapeHtml(tk.statusLabel)}
            </button>
          </div>
          <p class="muted" style="font-size:0.82rem;">${escapeHtml(tk.note)}</p>
          ${
            tk.url
              ? `<div><a href="${escapeHtml(tk.url)}" target="_blank" rel="noopener noreferrer" class="map-mini-link">🔗 官方售票資訊</a></div>`
              : ""
          }
        </article>
      `
      )
      .join("");

    grid.querySelectorAll("[data-ticket-cycle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tk = state.tickets.find((x) => x.id === btn.dataset.ticketCycle);
        if (!tk) return;
        const idx = TICKET_STATUS_CYCLE.findIndex((s) => s.key === tk.status);
        const next = TICKET_STATUS_CYCLE[(idx + 1) % TICKET_STATUS_CYCLE.length];
        tk.status = next.key;
        tk.statusLabel = next.label;
        saveState();
        renderTickets();
      });
    });
  }

  function renderTodos() {
    const listEl = document.getElementById("todo-list");
    const doneTotal = state.todos.filter((t) => t.done).length;
    document.getElementById("todo-progress-badge").textContent = `${doneTotal} / ${state.todos.length}`;

    const visibleTodos = state.todos.filter((t) => {
      if (activeTodoFilter === "pending") return !t.done;
      if (activeTodoFilter === "done") return t.done;
      return true;
    });

    listEl.innerHTML = visibleTodos
      .map(
        (t) => `
        <li class="todo-item ${t.done ? "is-done" : ""}">
          <input type="checkbox" data-todo-id="${escapeHtml(t.id)}" ${t.done ? "checked" : ""} />
          <div class="todo-body">
            <div class="todo-meta">
              <span class="badge badge-indigo">${escapeHtml(t.category || "自訂")}</span>
              ${t.due ? `<span class="badge badge-amber">${escapeHtml(t.due)}</span>` : ""}
            </div>
            <div class="todo-text">${escapeHtml(t.text)}</div>
          </div>
          <button type="button" class="btn-del" data-del-todo="${escapeHtml(t.id)}" title="刪除">✕</button>
        </li>
      `
      )
      .join("");

    listEl.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      cb.addEventListener("change", () => {
        const item = state.todos.find((x) => x.id === cb.dataset.todoId);
        if (item) {
          item.done = cb.checked;
          saveState();
          renderTodos();
        }
      });
    });

    listEl.querySelectorAll("[data-del-todo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.todos = state.todos.filter((x) => x.id !== btn.dataset.delTodo);
        saveState();
        renderTodos();
      });
    });
  }

  function renderCostsSummary() {
    const rate = state.fxRate;
    const tableEl = document.getElementById("booked-costs-table");
    let totalTwd = 0;
    let totalJpy = 0;

    tableEl.innerHTML = DATA.bookedCosts
      .map((c) => {
        let twdVal = 0;
        let amountStr = "";
        if (c.currency === "TWD") {
          twdVal = c.amount;
          amountStr = `NT$${formatNumber(c.amount)}`;
        } else {
          totalJpy += c.amount;
          twdVal = c.amount * rate;
          amountStr = `¥${formatNumber(c.amount)}（≈ NT$${formatNumber(twdVal)}）`;
        }
        totalTwd += twdVal;

        return `
          <div class="cost-row">
            <div>
              <div>${escapeHtml(c.item)}</div>
              <span class="muted" style="font-size:0.76rem;">${escapeHtml(c.status)}</span>
            </div>
            <div class="cost-right"><strong>${amountStr}</strong></div>
          </div>
        `;
      })
      .join("");

    const perPersonTwd = totalTwd / DATA.meta.travelers;
    document.getElementById("booked-costs-summary").innerHTML = `
      <div>已列日圓項目合計：<strong>¥${formatNumber(totalJpy)}</strong>（含預估過路費）</div>
      <div>機票＋住宿＋租車＋過路費估算總計：<strong>約 NT$${formatNumber(totalTwd)}</strong></div>
      <div style="color:var(--vermilion);">平均每人（÷ 4 人）：<strong>約 NT$${formatNumber(perPersonTwd)} / 人</strong>（未含餐飲與門票）</div>
    `;
  }

  function updateConverterFromJpy() {
    const jpy = Number(document.getElementById("conv-jpy").value) || 0;
    const twd = jpy * state.fxRate;
    document.getElementById("conv-twd").value = Math.round(twd);
    renderConvPerPerson(jpy, twd);
  }

  function updateConverterFromTwd() {
    const twd = Number(document.getElementById("conv-twd").value) || 0;
    const jpy = state.fxRate > 0 ? twd / state.fxRate : 0;
    document.getElementById("conv-jpy").value = Math.round(jpy);
    renderConvPerPerson(jpy, twd);
  }

  function renderConvPerPerson(jpy, twd) {
    document.getElementById("conv-per-person").textContent =
      `4 人均分：每人約 ¥${formatNumber(jpy / 4)}（≈ NT$${formatNumber(twd / 4)}）`;
  }

  function renderExpenses() {
    const listEl = document.getElementById("expense-list");
    const totalJpy = state.expenses.reduce((sum, x) => sum + Number(x.amount || 0), 0);

    if (!state.expenses.length) {
      listEl.innerHTML = `<li class="muted" style="padding:8px 0;">尚無現場記帳紀錄，出發後可隨時新增！</li>`;
    } else {
      listEl.innerHTML = state.expenses
        .map(
          (ex) => `
          <li class="expense-item">
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              <span class="badge badge-indigo">${escapeHtml(ex.day)}</span>
              ${ex.category ? `<span class="badge badge-amber">${escapeHtml(ex.category)}</span>` : ""}
              <strong>${escapeHtml(ex.title)}</strong>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              <span>¥${formatNumber(ex.amount)} <span class="muted">(NT$${formatNumber(ex.amount * state.fxRate)})</span></span>
              <button type="button" class="btn-del" data-del-exp="${escapeHtml(ex.id)}" title="刪除">✕</button>
            </div>
          </li>
        `
        )
        .join("");

      listEl.querySelectorAll("[data-del-exp]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.expenses = state.expenses.filter((x) => x.id !== btn.dataset.delExp);
          saveState();
          renderExpenses();
        });
      });
    }

    document.getElementById("expense-total").textContent =
      `現場記帳總計：¥${formatNumber(totalJpy)}（≈ NT$${formatNumber(totalJpy * state.fxRate)}｜每人約 NT$${formatNumber((totalJpy * state.fxRate) / 4)}）`;
  }

  function initEvents() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll("#mustbuy-region-filters .chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMustBuyRegion = btn.dataset.mbRegion;
        document.querySelectorAll("#mustbuy-region-filters .chip").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderMustBuyTab();
      });
    });

    document.querySelectorAll("#mustbuy-type-filters .chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMustBuyType = btn.dataset.mbType;
        document.querySelectorAll("#mustbuy-type-filters .chip").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderMustBuyTab();
      });
    });

    document.getElementById("mustbuy-search").addEventListener("input", (e) => {
      mustBuyQuery = e.target.value;
      renderMustBuyTab();
    });

    // 待辦清單篩選與新增
    document.querySelectorAll("[data-todo-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTodoFilter = btn.dataset.todoFilter;
        document.querySelectorAll("[data-todo-filter]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderTodos();
      });
    });

    document.getElementById("todo-add-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("todo-new-input");
      const text = input.value.trim();
      if (!text) return;
      state.todos.unshift({
        id: "todo-" + Date.now(),
        done: false,
        category: "自訂",
        due: "",
        text
      });
      input.value = "";
      saveState();
      renderTodos();
      showToast("已新增待辦事項");
    });

    const fxInput = document.getElementById("fx-rate");
    fxInput.value = state.fxRate;
    fxInput.addEventListener("input", () => {
      const val = parseFloat(fxInput.value);
      if (val > 0) {
        state.fxRate = val;
        saveState();
        updateConverterFromJpy();
        renderCostsSummary();
        renderExpenses();
      }
    });

    document.getElementById("conv-jpy").addEventListener("input", updateConverterFromJpy);
    document.getElementById("conv-twd").addEventListener("input", updateConverterFromTwd);

    document.getElementById("expense-add-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const titleEl = document.getElementById("exp-title");
      const amtEl = document.getElementById("exp-amount");
      const catEl = document.getElementById("exp-cat");
      const dayEl = document.getElementById("exp-day");
      const title = titleEl.value.trim();
      const amount = Number(amtEl.value);
      if (!title || amount <= 0) return;
      state.expenses.unshift({
        id: "exp-" + Date.now(),
        title,
        amount,
        category: catEl ? catEl.value : "其他",
        day: dayEl.value
      });
      titleEl.value = "";
      amtEl.value = "";
      saveState();
      renderExpenses();
      showToast("已新增現場花費紀錄");
    });

    const copyExpBtn = document.getElementById("btn-copy-expenses");
    if (copyExpBtn) {
      copyExpBtn.addEventListener("click", () => {
        if (!state.expenses.length) {
          showToast("目前還沒有記帳紀錄可複製");
          return;
        }
        const totalJpy = state.expenses.reduce((s, x) => s + Number(x.amount || 0), 0);
        const totalTwd = Math.round(totalJpy * state.fxRate);
        const lines = [
          "【2027 四國家族旅・現場記帳明細】",
          ...state.expenses.map(
            (ex) => `• ${ex.day}${ex.category ? " [" + ex.category + "]" : ""} ${ex.title}：¥${formatNumber(ex.amount)}`
          ),
          "---",
          `總計：¥${formatNumber(totalJpy)}（約 NT$${formatNumber(totalTwd)}）`,
          `4 人均分：每人約 NT$${formatNumber(totalTwd / 4)}`
        ];
        copyText(lines.join("\n"), "記帳明細");
      });
    }

    document.getElementById("btn-print").addEventListener("click", () => window.print());

    document.getElementById("btn-today-mode").addEventListener("click", () => {
      const tripDay = getCurrentTripDay();
      if (tripDay) {
        jumpToDay(tripDay);
        showToast(`今日模式：已跳至 Day ${tripDay}`);
      } else {
        jumpToDay(1);
        showToast("尚未到 1/6 出發日，先為您預覽 Day 1 行程");
      }
    });

    const fontBtn = document.getElementById("btn-font-toggle");
    function applyFontSize() {
      const isLarge = state.fontSize === "large";
      document.documentElement.classList.toggle("font-large", isLarge);
      fontBtn.textContent = isLarge ? "大字 ✓" : "大字";
    }
    applyFontSize();
    fontBtn.addEventListener("click", () => {
      state.fontSize = state.fontSize === "large" ? "normal" : "large";
      saveState();
      applyFontSize();
      showToast(state.fontSize === "large" ? "已切換為長輩大字體模式" : "已恢復標準字級");
    });

    document.getElementById("btn-export-json").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "shikoku-trip-2027-records.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("已匯出個人化旅途紀錄 JSON");
    });
  }

  function initPinLock() {
    const PIN_CODE = "7567";
    const PIN_KEY = "shikoku_2027_unlocked";
    const overlay = document.getElementById("pin-lock-overlay");
    if (!overlay) return;

    try {
      if (localStorage.getItem(PIN_KEY) === "1") {
        overlay.classList.add("is-hidden");
        return;
      }
    } catch (_) {}

    const form = document.getElementById("pin-lock-form");
    const input = document.getElementById("pin-input");
    const errEl = document.getElementById("pin-error");

    function tryUnlock() {
      if (input.value.trim() === PIN_CODE) {
        try {
          localStorage.setItem(PIN_KEY, "1");
        } catch (_) {}
        overlay.classList.add("is-hidden");
        errEl.textContent = "";
      } else {
        errEl.textContent = "密碼不正確，請再試一次";
        input.value = "";
        input.focus();
      }
    }

    input.addEventListener("input", () => {
      if (input.value.length === 4) {
        tryUnlock();
      } else {
        errEl.textContent = "";
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      tryUnlock();
    });
  }

  function bootstrap() {
    initPinLock();
    const tripDay = getCurrentTripDay();
    if (tripDay) {
      activeDay = tripDay;
      activeStoryRegion = ILLUS ? ILLUS.dayToRegion(tripDay) : "takamatsu";
      activeMustBuyRegion = "today";
      const expDayEl = document.getElementById("exp-day");
      if (expDayEl) expDayEl.value = `Day ${tripDay}`;
    }
    const fxSource = document.getElementById("fx-rate-source");
    if (fxSource && state.fxUpdatedDate) {
      fxSource.textContent = `匯率已於 ${state.fxUpdatedDate} 自動更新`;
    }
    renderCountdown();
    renderStorybookHero();
    renderOverviewHeader();
    renderMapDayFilter();
    renderSvgMap();
    renderMapDetail();
    renderOverviewDays();
    renderDailyTab();
    renderMustBuyTab();
    renderBookingsTab();
    renderTickets();
    renderTodos();
    updateConverterFromJpy();
    renderCostsSummary();
    renderExpenses();
    initEvents();
    initFirebaseSync();
    if (tripDay) {
      switchTab("daily");
    }
    syncDailyFxRate();
    syncDailyWeather();
  }

  bootstrap();
})();
