const RESTAURANTS = {
  "土城": [
    { name: "央二項", rating: 4.3, distance: 350, price: "$150-250", cuisine: "中式", hours: "11:00-14:00,17:00-20:30" },
    { name: "布朗握", rating: 4.5, distance: 420, price: "$200-350", cuisine: "早午餐", hours: "09:00-17:00" },
    { name: "早安公雞土城店", rating: 4.2, distance: 560, price: "$100-180", cuisine: "早餐", hours: "06:30-14:00" },
    { name: "石頭日式炭火燒肉土城館", rating: 4.1, distance: 780, price: "$500-800", cuisine: "日式燒肉", hours: "11:30-23:00" },
    { name: "老先覺土城中央店", rating: 4.0, distance: 640, price: "$180-280", cuisine: "火鍋", hours: "11:00-22:00" },
    { name: "八方雲集土城學府店", rating: 4.0, distance: 510, price: "$80-150", cuisine: "中式", hours: "10:30-21:00" },
    { name: "好初早餐土城店", rating: 4.2, distance: 650, price: "$120-220", cuisine: "早午餐", hours: "08:00-16:30" },
    { name: "狂一鍋土城學士店", rating: 4.7, distance: 900, price: "$350-550", cuisine: "火鍋", hours: "11:00-01:00" },
    { name: "すき家 Sukiya 土城店", rating: 4.1, distance: 500, price: "$120-220", cuisine: "日式", hours: "00:00-23:59" },
    { name: "築間幸福鍋物土城店", rating: 4.5, distance: 720, price: "$400-650", cuisine: "火鍋", hours: "11:00-04:00" },
    { name: "肉多多火鍋土城學成店", rating: 4.6, distance: 830, price: "$450-700", cuisine: "火鍋", hours: "11:30-23:30" },
    { name: "鍋台銘時尚湯鍋土城店", rating: 4.2, distance: 690, price: "$180-320", cuisine: "火鍋", hours: "11:00-22:00" }
  ],
  "三峽": [
    { name: "山東餃子", rating: 4.0, distance: 380, price: "$100-180", cuisine: "中式", hours: "11:00-14:00,16:30-20:30" },
    { name: "斑斑咖哩", rating: 5.0, distance: 520, price: "$180-280", cuisine: "咖哩", hours: "11:30-14:30,17:00-20:30" },
    { name: "羽川", rating: 4.4, distance: 450, price: "$250-400", cuisine: "日式", hours: "11:30-14:00,17:30-21:00", map: "https://maps.app.goo.gl/BS9HTr8YqjM3h7ob8" },
    { name: "阿香麵店", rating: 4.1, distance: 700, price: "$90-160", cuisine: "中式麵食", hours: "10:30-20:00" },
    { name: "禾乃川國產豆製所", rating: 4.2, distance: 900, price: "$120-250", cuisine: "輕食", hours: "10:00-18:00" },
    { name: "鼎豐", rating: 3.9, distance: 610, price: "$120-220", cuisine: "中式", hours: "11:00-20:30" },
    { name: "海爺四號乾麵", rating: 4.3, distance: 460, price: "$80-160", cuisine: "中式麵食", hours: "11:00-21:00" },
    { name: "古伯手工米苔目", rating: 4.2, distance: 540, price: "$80-150", cuisine: "台式", hours: "07:00-19:30" },
    { name: "來來滷味三峽店", rating: 4.1, distance: 620, price: "$100-220", cuisine: "滷味", hours: "16:00-23:00" },
    { name: "阿宗芋冰城", rating: 4.3, distance: 950, price: "$60-120", cuisine: "甜品", hours: "10:00-21:30" },
    { name: "東道飲食亭", rating: 4.2, distance: 730, price: "$150-260", cuisine: "台式", hours: "11:00-20:30" },
    { name: "李溪口現炒", rating: 4.1, distance: 810, price: "$180-320", cuisine: "熱炒", hours: "17:00-23:30" }
  ],
  "板橋": [
    { name: "藍海子", rating: 4.6, distance: 430, price: "$250-400", cuisine: "義式", hours: "11:30-21:00" },
    { name: "老曹餛飩", rating: 4.3, distance: 550, price: "$90-160", cuisine: "中式", hours: "10:30-20:30" },
    { name: "小喬新疆羊肉串", rating: 4.2, distance: 880, price: "$250-450", cuisine: "串燒", hours: "17:00-00:30" },
    { name: "生炒魷魚", rating: 4.1, distance: 620, price: "$80-150", cuisine: "台式", hours: "10:00-19:30" },
    { name: "霸味薑母鴨板橋店", rating: 4.0, distance: 980, price: "$300-500", cuisine: "台式", hours: "16:00-01:00" },
    { name: "板橋小籠包", rating: 4.2, distance: 510, price: "$100-180", cuisine: "中式", hours: "06:00-13:30" },
    { name: "六必居潮州一品沙鍋粥", rating: 4.2, distance: 700, price: "$350-650", cuisine: "中式", hours: "11:30-14:00,17:30-21:30" },
    { name: "高記生炒魷魚", rating: 4.1, distance: 640, price: "$80-150", cuisine: "台式", hours: "10:30-19:30" },
    { name: "油庫口蚵仔麵線", rating: 4.2, distance: 760, price: "$70-140", cuisine: "台式", hours: "11:00-19:00" },
    { name: "雅香石頭火鍋板橋店", rating: 4.3, distance: 880, price: "$300-550", cuisine: "火鍋", hours: "11:30-23:00" },
    { name: "小潘蛋糕坊", rating: 4.4, distance: 990, price: "$100-250", cuisine: "甜點", hours: "08:00-21:00" },
    { name: "老味噌居酒屋板橋店", rating: 4.5, distance: 860, price: "$350-600", cuisine: "日式居酒屋", hours: "17:30-00:30" }
  ]
};

const HISTORY_KEY = "dinner-history-web";
const CUSTOM_KEY = "dinner-custom-restaurants";
const HIDDEN_KEY = "dinner-hidden-restaurants";
const AREAS = Object.keys(RESTAURANTS);

let currentArea = AREAS[0];
let history = loadJson(HISTORY_KEY, {});
let customRestaurants = loadJson(CUSTOM_KEY, {});
let hiddenRestaurants = loadJson(HIDDEN_KEY, {});
let lastRendered = [];

const tabsEl = document.getElementById("tabs");
const listEl = document.getElementById("list");
const statusEl = document.getElementById("status");
const heroPickEl = document.getElementById("heroPick");
const areaDescEl = document.getElementById("areaDesc");
const listTitleEl = document.getElementById("listTitle");
const countStatEl = document.getElementById("countStat");
const historyStatEl = document.getElementById("historyStat");
const customCountEl = document.getElementById("customCountStat");
const hiddenCountEl = document.getElementById("hiddenCountStat");
const openCountEl = document.getElementById("openCountStat");
const customNameInput = document.getElementById("customNameInput");
const customRatingInput = document.getElementById("customRatingInput");
const customMapInput = document.getElementById("customMapInput");
const customPriceInput = document.getElementById("customPriceInput");
const customCuisineInput = document.getElementById("customCuisineInput");
const customHoursInput = document.getElementById("customHoursInput");
const customStatusEl = document.getElementById("customStatus");
const customSummaryEl = document.getElementById("customSummary");
const hiddenListEl = document.getElementById("hiddenList");
const importFileInput = document.getElementById("importFileInput");

buildTabs();
updateStats();
renderHiddenList();
renderCustomSummary();

document.getElementById("pickBtn").addEventListener("click", pickDinner);
document.getElementById("resetBtn").addEventListener("click", resetHistory);
document.getElementById("addCustomBtn").addEventListener("click", addCustomRestaurant);
document.getElementById("exportBtn").addEventListener("click", exportCustomRestaurants);
document.getElementById("importBtn").addEventListener("click", () => importFileInput.click());
importFileInput.addEventListener("change", importCustomRestaurants);

function buildTabs() {
  tabsEl.innerHTML = AREAS
    .map((area) => `<button class="tab${area === currentArea ? " active" : ""}" data-area="${area}">${area}</button>`)
    .join("");

  tabsEl.querySelectorAll(".tab").forEach((button) => {
    button.addEventListener("click", () => {
      currentArea = button.dataset.area;
      buildTabs();
      updateStats();
      renderHiddenList();
      renderCustomSummary();
      render(lastRendered);
      heroPickEl.textContent = `${currentArea} 還沒抽，按一下開始`;
      statusEl.textContent = `已切換到 ${currentArea}，目前營業中的候選店家有 ${getOpenRestaurantsForArea(currentArea).length} 間。`;
    });
  });
}

function getRestaurantsForArea(area) {
  const hidden = new Set(getHiddenNames(area));
  const merged = new Map();

  [...(RESTAURANTS[area] || []), ...getCustomRestaurants(area)].forEach((restaurant) => {
    if (!restaurant?.name || hidden.has(restaurant.name)) {
      return;
    }
    merged.set(restaurant.name, restaurant);
  });

  return Array.from(merged.values());
}

function getOpenRestaurantsForArea(area) {
  return getRestaurantsForArea(area).filter((restaurant) => isOpenNow(restaurant.hours));
}

function pickDinner() {
  const all = shuffle([...getOpenRestaurantsForArea(currentArea)]);
  const eaten = new Set(getAreaHistory());
  let available = all.filter((restaurant) => !eaten.has(restaurant.name));

  if (!all.length) {
    lastRendered = [];
    render([]);
    heroPickEl.textContent = `${currentArea} 目前沒有營業中的店`;
    statusEl.textContent = `現在時間沒有符合營業中的 ${currentArea} 餐廳，晚點再抽或手動補一間有營業的店。`;
    updateStats();
    return;
  }

  if (!available.length) {
    history[currentArea] = [];
    saveHistory();
    available = all;
    statusEl.textContent = `${currentArea} 這區目前營業中的店你都輪過一輪，已自動重置紀錄。`;
  } else {
    statusEl.textContent = `幫你從 ${currentArea} 目前營業中的 ${available.length} 間候選店家中抽晚餐。`;
  }

  lastRendered = available.slice(0, 12);
  const winner = lastRendered[0];
  render(lastRendered);
  heroPickEl.textContent = winner ? `今晚吃「${winner.name}」` : "這區目前沒有候選店家";
  updateStats();
}

function render(list) {
  if (!list.length) {
    listEl.innerHTML = '<div class="empty">這個區域目前沒有營業中的店家，先換時段或手動補一間有營業的店吧。</div>';
    return;
  }

  listEl.innerHTML = list
    .map((restaurant, index) => {
      const badge = index === 0 ? '<div class="badge">今晚首選</div>' : '<div class="badge">候補清單</div>';
      const map = restaurant.map || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.name)}`;
      const manualTag = restaurant.custom ? '<span class="tag manual">手動新增</span>' : "";
      return `
        <article class="card" data-name="${escapeHtml(restaurant.name)}" data-map="${escapeHtml(map)}">
          ${badge}
          <h3>${escapeHtml(restaurant.name)}</h3>
          <div class="tag-row">${manualTag}<span class="tag">${escapeHtml(restaurant.cuisine || "-")}</span></div>
          <p class="meta">評分：${restaurant.rating ?? "N/A"}</p>
          <p class="meta">平均價位：${escapeHtml(restaurant.price || "-")}</p>
          <p class="meta">營業時間：${escapeHtml(restaurant.hours || "-")}</p>
          <p class="meta">距離：約 ${restaurant.distance ?? "-"} 公尺</p>
          <div class="card-actions">
            <button class="small-btn" data-action="hide" data-name="${escapeHtml(restaurant.name)}">不想看到</button>
          </div>
        </article>
      `;
    })
    .join("");

  listEl.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("[data-action='hide']")) {
        return;
      }
      recordVisit(card.dataset.name);
      window.open(card.dataset.map, "_blank");
    });
  });

  listEl.querySelectorAll("[data-action='hide']").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      hideRestaurant(button.dataset.name);
    });
  });
}

function addCustomRestaurant() {
  const name = customNameInput.value.trim();
  const rating = Number(customRatingInput.value || 4);
  const map = customMapInput.value.trim();
  const price = customPriceInput.value.trim();
  const cuisine = customCuisineInput.value.trim();
  const hours = customHoursInput.value.trim();

  if (!name) {
    customStatusEl.innerHTML = '<span class="warning">請先輸入店名。</span>';
    return;
  }

  if (hours && !isValidHours(hours)) {
    customStatusEl.innerHTML = '<span class="warning">營業時間格式請用 11:00-14:00,17:00-21:00。</span>';
    return;
  }

  const existing = getCustomRestaurants(currentArea);
  if (existing.some((item) => item.name === name)) {
    customStatusEl.innerHTML = '<span class="warning">這間店已經在清單裡了。</span>';
    return;
  }

  customRestaurants[currentArea] = [
    ...existing,
    {
      name,
      rating: Number.isFinite(rating) && rating > 0 ? rating : 4,
      distance: "-",
      map: map || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}`,
      price: price || "-",
      cuisine: cuisine || "-",
      hours: hours || "00:00-23:59",
      custom: true
    }
  ];

  saveCustomRestaurants();
  customNameInput.value = "";
  customRatingInput.value = "4.5";
  customMapInput.value = "";
  customPriceInput.value = "";
  customCuisineInput.value = "";
  customHoursInput.value = "";
  customStatusEl.innerHTML = `<span class="success">已加入「${escapeHtml(name)}」。</span>`;
  updateStats();
  renderHiddenList();
  renderCustomSummary();
}

function removeCustomRestaurant(name) {
  customRestaurants[currentArea] = getCustomRestaurants(currentArea).filter((item) => item.name !== name);
  saveCustomRestaurants();
  customStatusEl.innerHTML = `<span class="success">已刪除店家「${escapeHtml(name)}」。</span>`;
  updateStats();
  renderHiddenList();
  renderCustomSummary();
  render(lastRendered.filter((item) => item.name !== name));
}

function hideRestaurant(name) {
  const hidden = new Set(getHiddenNames(currentArea));
  hidden.add(name);
  hiddenRestaurants[currentArea] = [...hidden];
  saveHiddenRestaurants();
  statusEl.textContent = `已隱藏「${name}」，之後抽店時不會再出現。`;
  updateStats();
  renderHiddenList();
  renderCustomSummary();
  render(lastRendered.filter((item) => item.name !== name));
}

function restoreHiddenRestaurant(name) {
  hiddenRestaurants[currentArea] = getHiddenNames(currentArea).filter((item) => item !== name);
  saveHiddenRestaurants();
  customStatusEl.innerHTML = `<span class="success">已恢復「${escapeHtml(name)}」。</span>`;
  updateStats();
  renderHiddenList();
  renderCustomSummary();
}

function renderCustomSummary() {
  const manualItems = getCustomRestaurants(currentArea);
  if (!manualItems.length) {
    customSummaryEl.textContent = `${currentArea} 目前還沒有手動新增店家。`;
    return;
  }

  const openNowCount = manualItems.filter((item) => isOpenNow(item.hours)).length;
  customSummaryEl.textContent =
    `${currentArea} 已手動新增 ${manualItems.length} 間，其中目前營業中 ${openNowCount} 間。手動新增的店會直接混入上方候選清單。`;
}

function exportCustomRestaurants() {
  const rows = [["區域", "店名", "評分", "平均價位", "餐點種類", "營業時間", "Google Maps 連結"]];
  AREAS.forEach((area) => {
    getCustomRestaurants(area).forEach((item) => {
      rows.push([
        area,
        item.name || "",
        item.rating ?? "",
        item.price || "",
        item.cuisine || "",
        item.hours || "",
        item.map || ""
      ]);
    });
  });

  const csv = "\uFEFF" + rows.map((row) => row.map(escapeCsv).join(",")).join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  const date = new Date().toISOString().slice(0, 10);
  anchor.href = url;
  anchor.download = `晚餐決定器_手動店家備份_${date}.csv`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  customStatusEl.innerHTML = '<span class="success">已匯出 Excel 可開啟的 CSV 備份。</span>';
}

async function importCustomRestaurants(event) {
  const file = event.target.files?.[0];
  if (!file) {
    return;
  }

  try {
    const text = await file.text();
    const rows = parseCsv(text);
    if (rows.length < 2) {
      throw new Error("CSV 內容是空的");
    }

    const headers = rows[0].map((cell) => normalizeHeader(cell));
    const areaIndex = headers.indexOf("區域");
    const nameIndex = headers.indexOf("店名");
    const ratingIndex = headers.indexOf("評分");
    const priceIndex = headers.indexOf("平均價位");
    const cuisineIndex = headers.indexOf("餐點種類");
    const hoursIndex = headers.indexOf("營業時間");
    const mapIndex = headers.indexOf("googlemaps連結");

    if (areaIndex === -1 || nameIndex === -1) {
      throw new Error("CSV 至少需要包含「區域」與「店名」欄位");
    }

    const nextCustomRestaurants = { ...customRestaurants };
    const importedByArea = {};
    let importedCount = 0;

    rows.slice(1).forEach((row) => {
      const area = (row[areaIndex] || "").trim();
      const name = (row[nameIndex] || "").trim();
      const rating = ratingIndex >= 0 ? row[ratingIndex] : "";
      const price = priceIndex >= 0 ? row[priceIndex] : "";
      const cuisine = cuisineIndex >= 0 ? row[cuisineIndex] : "";
      const hours = hoursIndex >= 0 ? row[hoursIndex] : "";
      const map = mapIndex >= 0 ? row[mapIndex] : "";

      if (!AREAS.includes(area) || !name) {
        return;
      }
      if (!importedByArea[area]) {
        importedByArea[area] = [];
      }
      importedByArea[area].push({
        name: name.trim(),
        rating: Number(rating) || 4,
        distance: "-",
        map: map || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name.trim())}`,
        price: price || "-",
        cuisine: cuisine || "-",
        hours: hours || "00:00-23:59",
        custom: true
      });
      importedCount += 1;
    });

    AREAS.forEach((area) => {
      const existing = new Map((nextCustomRestaurants[area] || []).map((item) => [item.name, item]));
      const incoming = importedByArea[area] || [];

      incoming.forEach((item) => {
        if (!item?.name) {
          return;
        }
        existing.set(item.name, {
          name: item.name,
          rating: item.rating ?? 4,
          distance: item.distance ?? "-",
          map: item.map || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name)}`,
          price: item.price || "-",
          cuisine: item.cuisine || "-",
          hours: item.hours || "00:00-23:59",
          custom: true
        });
      });

      nextCustomRestaurants[area] = Array.from(existing.values());
    });

    customRestaurants = nextCustomRestaurants;
    saveCustomRestaurants();
    updateStats();
    renderHiddenList();
    renderCustomSummary();
    customStatusEl.innerHTML = `<span class="success">已匯入成功，共讀入 ${importedCount} 筆手動店家。</span>`;
  } catch (error) {
    customStatusEl.innerHTML = `<span class="warning">匯入失敗：${escapeHtml(error.message)}</span>`;
  } finally {
    event.target.value = "";
  }
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        value += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      row.push(value);
      value = "";
    } else if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") {
        i += 1;
      }
      row.push(value);
      if (row.some((cell) => cell !== "")) {
        rows.push(row);
      }
      row = [];
      value = "";
    } else {
      value += char;
    }
  }

  row.push(value);
  if (row.some((cell) => cell !== "")) {
    rows.push(row);
  }
  return rows;
}

function escapeCsv(value) {
  const text = String(value ?? "");
  if (text.includes(",") || text.includes('"') || text.includes("\n")) {
    return `"${text.replaceAll('"', '""')}"`;
  }
  return text;
}

function normalizeHeader(value) {
  return String(value || "").replace(/\s+/g, "").toLowerCase();
}

function renderHiddenList() {
  const items = getHiddenNames(currentArea);
  if (!items.length) {
    hiddenListEl.innerHTML = '<div class="manager-empty">這個區域目前沒有隱藏店家。</div>';
    return;
  }

  hiddenListEl.innerHTML = items
    .map((name) => `
      <div class="manager-item">
        <div>
          <strong>${escapeHtml(name)}</strong>
          <div class="manager-meta">已從抽店清單排除</div>
        </div>
        <button class="small-btn" data-restore-hidden="${escapeHtml(name)}">恢復</button>
      </div>
    `)
    .join("");

  hiddenListEl.querySelectorAll("[data-restore-hidden]").forEach((button) => {
    button.addEventListener("click", () => restoreHiddenRestaurant(button.dataset.restoreHidden));
  });
}

function updateStats() {
  countStatEl.textContent = String(getRestaurantsForArea(currentArea).length);
  historyStatEl.textContent = String(getAreaHistory().length);
  customCountEl.textContent = String(getCustomRestaurants(currentArea).length);
  hiddenCountEl.textContent = String(getHiddenNames(currentArea).length);
  openCountEl.textContent = String(getOpenRestaurantsForArea(currentArea).length);
  areaDescEl.textContent = `${currentArea} 美食待抽中，目前只會顯示這個時間仍有營業的店。`;
  listTitleEl.textContent = `${currentArea} 候選清單`;
}

function isOpenNow(hoursText, now = new Date()) {
  if (!hoursText || hoursText === "-") {
    return true;
  }

  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  return hoursText.split(",").some((range) => {
    const [startText, endText] = range.trim().split("-");
    if (!startText || !endText) {
      return false;
    }
    const start = toMinutes(startText);
    const end = toMinutes(endText);
    if (start === null || end === null) {
      return false;
    }
    if (start <= end) {
      return nowMinutes >= start && nowMinutes <= end;
    }
    return nowMinutes >= start || nowMinutes <= end;
  });
}

function isValidHours(hoursText) {
  return hoursText.split(",").every((range) => {
    const [startText, endText] = range.trim().split("-");
    return toMinutes(startText) !== null && toMinutes(endText) !== null;
  });
}

function toMinutes(text) {
  if (!text || !/^\d{2}:\d{2}$/.test(text.trim())) {
    return null;
  }
  const [hour, minute] = text.split(":").map(Number);
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) {
    return null;
  }
  return hour * 60 + minute;
}

function recordVisit(name) {
  const areaHistory = new Set(getAreaHistory());
  areaHistory.add(name);
  history[currentArea] = [...areaHistory];
  saveHistory();
  historyStatEl.textContent = String(history[currentArea].length);
  statusEl.textContent = `已將「${name}」記錄為最近吃過。`;
}

function resetHistory() {
  history[currentArea] = [];
  saveHistory();
  updateStats();
  statusEl.textContent = `已清除 ${currentArea} 的吃過紀錄。`;
  heroPickEl.textContent = `${currentArea} 已重置，可以重新抽`;
}

function getAreaHistory() {
  return history[currentArea] || [];
}

function getCustomRestaurants(area) {
  return customRestaurants[area] || [];
}

function getHiddenNames(area) {
  return hiddenRestaurants[area] || [];
}

function saveHistory() {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

function saveCustomRestaurants() {
  localStorage.setItem(CUSTOM_KEY, JSON.stringify(customRestaurants));
}

function saveHiddenRestaurants() {
  localStorage.setItem(HIDDEN_KEY, JSON.stringify(hiddenRestaurants));
}

function loadJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch (error) {
    return fallback;
  }
}

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
