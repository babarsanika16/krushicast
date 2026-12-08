const RECENT_KEY = "krishicast_recent_locations";
const SAVED_FARMS_KEY = "krishicast_saved_farms";

const state = {
  unit: "C",
  lang: "en",
  activeTab: "hourly",
  selectedCrop: "onion",
  selectedStage: "sowing",
  currentWeather: null,
  forecast: null,
  agri: null,
  lastQuery: null,
  speaking: false,
  recentLocations: JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"),
  savedFarms: JSON.parse(localStorage.getItem(SAVED_FARMS_KEY) || "[]"),
};

const I18N = {
  en: {
    subtitle: "Village Weather & Smart Farm Advisory",
    searchPlaceholder: "Search village, taluka, city or PIN...",
    searchBtn: "Search",
    geoLabel: "My Farm",
    popularLabel: "Villages / Towns:",
    emptyTitle: "Village-level Weather for Smart Farming",
    emptyDesc: "Type any village, taluka, town, or 6-digit PIN code above to get live weather, spraying windows, irrigation advice, and crop-specific alerts.",
    advisoryHeading: "🌾 Smart Farm Advisory",
    advisorySub: "Live decisions based on wind, humidity & rain",
    sprayTitle: "Spraying Window",
    irrigationTitle: "Irrigation Planner",
    harvestTitle: "Harvest & Drying",
    pestTitle: "Fungal & Pest Risk",
    cropHeading: "🌱 Crop-Specific Advisor",
    cropSub: "Select your crop for tailored weather guidance",
    forecastHeading: "Forecast & Rain Probability",
    hourlyTab: "Next 24 Hours",
    dailyTab: "5-Day Outlook",
    sunrise: "Sunrise",
    sunset: "Sunset",
    voiceLabel: "Listen",
    voiceStop: "Stop",
    pinLabel: "Save",
    pinnedLabel: "Saved",
    shareLabel: "Share",
    refreshLabel: "Refresh",
    sprayTimelineTitle: "🕒 Next 24h Spraying Window",
    legSafe: "Safe",
    legCaution: "Caution",
    legAvoid: "Avoid",
    stageLabel: "Stage:",
    lblSoil: "🌱 Soil & Water Loss (ET₀)",
    lblHumidity: "💧 Humidity & Dew Point",
    lblWind: "💨 Wind & Spray Drift",
    lblPressure: "🌡️ Pressure, UV & Sky",
    lblSun: "🌅 Field Work Daylight",
    stages: {
      sowing: "🌱 Sowing",
      vegetative: "🌿 Vegetative",
      flowering: "🌼 Flowering",
      harvesting: "🌾 Harvesting",
    },
    crops: {
      onion: "🧅 Onion",
      sugarcane: "🎋 Sugarcane",
      soybean: "🫘 Soybean",
      cotton: "☁️ Cotton",
      wheat: "🌾 Wheat",
      tomato: "🍅 Tomato",
    },
  },
  mr: {
    subtitle: "प्रत्येक गावाचे हवामान आणि स्मार्ट शेती सल्ला",
    searchPlaceholder: "गाव, तालुका, शहर किंवा पिनकोड टाका...",
    searchBtn: "शोधा",
    geoLabel: "माझे शेत",
    popularLabel: "गावे / शहरे:",
    emptyTitle: "प्रत्येक गावासाठी स्मार्ट शेती हवामान",
    emptyDesc: "तुमचे गाव, तालुका किंवा ६-अंकी पिनकोड टाका आणि फवारणी, पाणी नियोजन, कापणी व पिकांचा अचूक सल्ला मिळवा.",
    advisoryHeading: "🌾 स्मार्ट शेती सल्ला केंद्र",
    advisorySub: "वारा, आर्द्रता आणि पावसावर आधारित ताजा सल्ला",
    sprayTitle: "फवारणी सल्ला",
    irrigationTitle: "पाणी नियोजन",
    harvestTitle: "कापणी व वाळवणी",
    pestTitle: "रोग व कीड धोका",
    cropHeading: "🌱 पिकानुसार सल्ला",
    cropSub: "तुमच्या पिकावर क्लिक करून योग्य सल्ला पहा",
    forecastHeading: "पुढील अंदाज आणि पावसाची शक्यता",
    hourlyTab: "पुढील २४ तास",
    dailyTab: "५ दिवसांचा अंदाज",
    sunrise: "सूर्योदय",
    sunset: "सूर्यास्त",
    voiceLabel: "ऐका",
    voiceStop: "थांबवा",
    pinLabel: "जतन करा",
    pinnedLabel: "जतन केले",
    shareLabel: "शेअर",
    refreshLabel: "ताजे करा",
    sprayTimelineTitle: "🕒 पुढील २४ तास फवारणी वेळापत्रक",
    legSafe: "सुरक्षित",
    legCaution: "सावध",
    legAvoid: "टाळा",
    stageLabel: "अवस्था:",
    lblSoil: "🌱 माती ओलावा व बाष्पीभवन (ET₀)",
    lblHumidity: "💧 आर्द्रता व दवबिंदू",
    lblWind: "💨 वारा व फवारणी दिशा",
    lblPressure: "🌡️ हवा दाब, UV व आकाश",
    lblSun: "🌅 शेती कामकाज सूर्यप्रकाश",
    stages: {
      sowing: "🌱 पेरणी",
      vegetative: "🌿 वाढ अवस्था",
      flowering: "🌼 फुलोरा",
      harvesting: "🌾 कापणी",
    },
    crops: {
      onion: "🧅 कांदा",
      sugarcane: "🎋 ऊस",
      soybean: "🫘 सोयाबीन",
      cotton: "☁️ कापूस",
      wheat: "🌾 गहू",
      tomato: "🍅 टोमॅटो",
    },
  },
};

const CROP_PROFILES = {
  onion: { minT: 13, maxT: 30, maxHum: 75, nameEn: "Onion", nameMr: "कांदा" },
  sugarcane: { minT: 20, maxT: 38, maxHum: 85, nameEn: "Sugarcane", nameMr: "ऊस" },
  soybean: { minT: 20, maxT: 33, maxHum: 80, nameEn: "Soybean", nameMr: "सोयाबीन" },
  cotton: { minT: 21, maxT: 36, maxHum: 75, nameEn: "Cotton", nameMr: "कापूस" },
  wheat: { minT: 10, maxT: 26, maxHum: 70, nameEn: "Wheat", nameMr: "गहू" },
  tomato: { minT: 16, maxT: 30, maxHum: 75, nameEn: "Tomato", nameMr: "टोमॅटो" },
};

const els = {
  searchForm: document.getElementById("search-form"),
  cityInput: document.getElementById("city-input"),
  clearInput: document.getElementById("clear-input"),
  suggestions: document.getElementById("search-suggestions"),
  geoBtn: document.getElementById("geo-btn"),
  refreshBtn: document.getElementById("refresh-btn"),
  voiceBtn: document.getElementById("voice-btn"),
  pinFarmBtn: document.getElementById("pin-farm-btn"),
  shareBtn: document.getElementById("share-btn"),
  unitBtns: document.querySelectorAll(".unit-btn"),
  langBtns: document.querySelectorAll(".lang-btn"),
  tabBtns: document.querySelectorAll(".tab-btn"),
  cropChips: document.querySelectorAll(".crop-chip"),
  stageChips: document.querySelectorAll(".stage-chip"),
  savedFarmsBar: document.getElementById("saved-farms-bar"),
  recentChips: document.getElementById("recent-chips"),
  statusBanner: document.getElementById("status-banner"),
  emptyState: document.getElementById("empty-state"),
  dashboard: document.getElementById("weather-dashboard"),
  weatherFx: document.getElementById("weather-fx"),

  cityName: document.getElementById("city-name"),
  countryBadge: document.getElementById("country-badge"),
  stationNote: document.getElementById("station-note"),
  localTime: document.getElementById("local-time"),
  mainTemp: document.getElementById("main-temp"),
  weatherDesc: document.getElementById("weather-desc"),
  feelsLike: document.getElementById("feels-like"),
  highLow: document.getElementById("high-low"),
  weatherScene: document.getElementById("weather-scene"),

  sprayBadge: document.getElementById("spray-badge"),
  sprayMsg: document.getElementById("spray-msg"),
  irrigationBadge: document.getElementById("irrigation-badge"),
  irrigationMsg: document.getElementById("irrigation-msg"),
  harvestBadge: document.getElementById("harvest-badge"),
  harvestMsg: document.getElementById("harvest-msg"),
  pestBadge: document.getElementById("pest-badge"),
  pestMsg: document.getElementById("pest-msg"),

  cropStatusTitle: document.getElementById("crop-status-title"),
  cropStatusDesc: document.getElementById("crop-status-desc"),
  sprayTimeline: document.getElementById("spray-timeline"),

  soilMoistureVal: document.getElementById("soil-moisture-val"),
  soilMoistureBar: document.getElementById("soil-moisture-bar"),
  soilTempVal: document.getElementById("soil-temp-val"),
  et0Val: document.getElementById("et0-val"),
  uvVal: document.getElementById("uv-val"),
  daylightDur: document.getElementById("daylight-dur"),
  sunArcWrap: document.getElementById("sun-arc-wrap"),

  humidityVal: document.getElementById("humidity-val"),
  humidityBar: document.getElementById("humidity-bar"),
  dewPointVal: document.getElementById("dew-point-val"),
  windVal: document.getElementById("wind-val"),
  windArrow: document.getElementById("wind-arrow"),
  windDir: document.getElementById("wind-dir"),
  pressureVal: document.getElementById("pressure-val"),
  visibilityVal: document.getElementById("visibility-val"),
  cloudsVal: document.getElementById("clouds-val"),
  sunriseVal: document.getElementById("sunrise-val"),
  sunsetVal: document.getElementById("sunset-val"),
  forecastChartWrap: document.getElementById("forecast-chart-wrap"),
  forecastChart: document.getElementById("forecast-chart"),
  forecastList: document.getElementById("forecast-list"),
};

let searchDebounce = null;

function formatTemp(tempC) {
  if (tempC === null || tempC === undefined) return "—";
  const val = state.unit === "F" ? (tempC * 9) / 5 + 32 : tempC;
  return `${Math.round(val)}°${state.unit}`;
}

function formatWind(speedMs) {
  if (state.unit === "F") {
    return `${(speedMs * 2.237).toFixed(1)} mph`;
  }
  return `${(speedMs * 3.6).toFixed(1)} km/h`;
}

function calcDewPointC(tempC, humidity) {
  const a = 17.27;
  const b = 237.7;
  const alpha = (a * tempC) / (b + tempC) + Math.log(Math.max(1, humidity) / 100);
  return (b * alpha) / (a - alpha);
}

function getWindDirection(deg = 0) {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}

function formatCityTime(unixUtc, timezoneOffsetSec, options) {
  const date = new Date((unixUtc + timezoneOffsetSec) * 1000);
  return new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(date);
}

function showStatus(message, type = "loading") {
  els.statusBanner.classList.remove("hidden", "error");
  if (type === "error") {
    els.statusBanner.classList.add("error");
    els.statusBanner.textContent = message;
  } else {
    els.statusBanner.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>${message}</span>`;
  }
}

function hideStatus() {
  els.statusBanner.classList.add("hidden");
}

function applyTheme(weatherMain, iconCode) {
  const isNight = iconCode.endsWith("n");
  const main = weatherMain.toLowerCase();

  document.body.className = "";
  let theme = "theme-clear-day";

  if (main.includes("thunder")) theme = "theme-storm";
  else if (main.includes("rain") || main.includes("drizzle")) theme = "theme-rain";
  else if (main.includes("snow")) theme = "theme-snow";
  else if (main.includes("mist") || main.includes("fog") || main.includes("haze")) theme = "theme-mist";
  else if (main.includes("cloud")) theme = "theme-clouds";
  else if (isNight) theme = "theme-clear-night";

  document.body.classList.add(theme);
  renderWeatherFx(theme);
  renderWeatherScene(main, isNight);
}

function renderWeatherScene(main, isNight) {
  let svg = "";
  if (main.includes("thunder")) {
    svg = `<svg viewBox="0 0 120 110" width="120" height="110">
      <g class="svg-cloud">
        <path d="M32 64h56a16 16 0 0 0 2-31.8A22 22 0 0 0 47 26a18 18 0 0 0-15 38z" fill="#cbd5e1"/>
      </g>
      <polygon class="svg-bolt" points="62,64 50,84 60,84 54,102 74,78 63,78" fill="#facc15"/>
    </svg>`;
  } else if (main.includes("rain") || main.includes("drizzle")) {
    svg = `<svg viewBox="0 0 120 110" width="120" height="110">
      <g class="svg-cloud">
        <path d="M30 62h58a16 16 0 0 0 2-31.8A22 22 0 0 0 47 24a18 18 0 0 0-17 38z" fill="#e2e8f0"/>
      </g>
      <g stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round">
        <line class="svg-rain-line" x1="42" y1="70" x2="38" y2="86"/>
        <line class="svg-rain-line" style="animation-delay:.3s" x1="60" y1="70" x2="56" y2="86"/>
        <line class="svg-rain-line" style="animation-delay:.6s" x1="78" y1="70" x2="74" y2="86"/>
      </g>
    </svg>`;
  } else if (main.includes("cloud")) {
    svg = `<svg viewBox="0 0 120 110" width="120" height="110">
      <circle cx="44" cy="40" r="16" fill="#fbbf24"/>
      <g class="svg-cloud">
        <path d="M34 74h56a16 16 0 0 0 2-31.8A22 22 0 0 0 49 36a18 18 0 0 0-15 38z" fill="#f1f5f9"/>
      </g>
    </svg>`;
  } else if (isNight) {
    svg = `<svg viewBox="0 0 120 110" width="120" height="110">
      <path d="M72 24a26 26 0 1 0 24 38 21 21 0 0 1-24-38z" fill="#fde68a"/>
      <circle cx="32" cy="30" r="2.5" fill="#fff"/>
      <circle cx="92" cy="28" r="2" fill="#fff"/>
      <circle cx="88" cy="76" r="2.5" fill="#fff"/>
    </svg>`;
  } else {
    svg = `<svg viewBox="0 0 120 110" width="120" height="110">
      <g class="svg-sun-rays" stroke="#fde047" stroke-width="4" stroke-linecap="round">
        <line x1="60" y1="12" x2="60" y2="22"/><line x1="60" y1="90" x2="60" y2="100"/>
        <line x1="16" y1="56" x2="26" y2="56"/><line x1="94" y1="56" x2="104" y2="56"/>
        <line x1="29" y1="25" x2="36" y2="32"/><line x1="84" y1="80" x2="91" y2="87"/>
        <line x1="91" y1="25" x2="84" y2="32"/><line x1="36" y1="80" x2="29" y2="87"/>
      </g>
      <circle cx="60" cy="56" r="22" fill="#facc15"/>
    </svg>`;
  }
  els.weatherScene.innerHTML = svg;
}

function renderWeatherFx(theme) {
  els.weatherFx.innerHTML = "";
  let count = 0;
  let cls = "";

  if (theme === "theme-rain" || theme === "theme-storm") {
    count = 42;
    cls = "raindrop";
  } else if (theme === "theme-snow") {
    count = 30;
    cls = "snowflake";
  } else if (theme === "theme-clear-night") {
    count = 38;
    cls = "star";
  }

  for (let i = 0; i < count; i += 1) {
    const el = document.createElement("span");
    el.className = cls;
    el.style.left = `${Math.random() * 100}%`;
    if (cls === "star") {
      el.style.top = `${Math.random() * 70}%`;
      el.style.animationDelay = `${Math.random() * 3}s`;
    } else {
      el.style.animationDuration = `${(cls === "raindrop" ? 0.65 : 3) + Math.random() * 1.4}s`;
      el.style.animationDelay = `${Math.random() * 2}s`;
    }
    els.weatherFx.appendChild(el);
  }

  // Drifting clouds on cloudy/rain/storm themes
  if (theme === "theme-clouds" || theme === "theme-rain" || theme === "theme-storm" || theme === "theme-mist") {
    for (let i = 0; i < 4; i += 1) {
      const cloud = document.createElement("span");
      cloud.className = "cloud-puff";
      cloud.style.top = `${8 + i * 14}%`;
      cloud.style.animationDuration = `${26 + i * 7}s`;
      cloud.style.animationDelay = `${-i * 6}s`;
      els.weatherFx.appendChild(cloud);
    }
  }

  // Wind streaks when wind is brisk
  const windMs = state.currentWeather?.wind_speed || 0;
  if (windMs >= 4.5) {
    const streakCount = Math.min(10, Math.round(windMs));
    for (let i = 0; i < streakCount; i += 1) {
      const streak = document.createElement("span");
      streak.className = "wind-streak";
      streak.style.top = `${15 + Math.random() * 65}%`;
      streak.style.animationDuration = `${Math.max(1.2, 4.5 - windMs * 0.25) + Math.random()}s`;
      streak.style.animationDelay = `${Math.random() * 2}s`;
      els.weatherFx.appendChild(streak);
    }
  }
}

function animateNumber(el, targetVal, suffix) {
  if (targetVal === null || targetVal === undefined || Number.isNaN(targetVal)) {
    el.textContent = "—";
    return;
  }
  const end = Math.round(targetVal);
  const start = Math.round(end * 0.65);
  const duration = 420;
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (end - start) * eased);
    el.textContent = `${current}${suffix}`;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function saveRecentLocation(loc) {
  if (!loc || !loc.name) return;
  const filtered = state.recentLocations.filter((c) => c.name.toLowerCase() !== loc.name.toLowerCase());
  state.recentLocations = [loc, ...filtered].slice(0, 5);
  localStorage.setItem(RECENT_KEY, JSON.stringify(state.recentLocations));
  renderRecentChips();
}

function renderSavedFarms() {
  els.savedFarmsBar.innerHTML = "";
  if (state.savedFarms.length === 0) {
    els.savedFarmsBar.classList.add("hidden");
    return;
  }
  els.savedFarmsBar.classList.remove("hidden");

  const label = document.createElement("span");
  label.className = "chips-label";
  label.textContent = state.lang === "mr" ? "⭐ जतन केलेली शेते:" : "⭐ My Farms:";
  els.savedFarmsBar.appendChild(label);

  state.savedFarms.forEach((loc) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip saved-chip";
    btn.textContent = `🌾 ${loc.name}`;
    btn.addEventListener("click", () => {
      if (loc.lat && loc.lon) {
        loadWeather({ lat: loc.lat, lon: loc.lon, label: loc.name });
      } else {
        loadWeather({ city: loc.name });
      }
    });
    els.savedFarmsBar.appendChild(btn);
  });
}

function updatePinButton() {
  const w = state.currentWeather;
  const t = I18N[state.lang];
  if (!w) return;
  const isPinned = state.savedFarms.some((f) => f.name.toLowerCase() === (w.city || "").toLowerCase());
  els.pinFarmBtn.classList.toggle("pinned", isPinned);
  els.pinFarmBtn.innerHTML = `${isPinned ? "★" : "☆"} <span id="pin-label">${isPinned ? t.pinnedLabel : t.pinLabel}</span>`;
}

function toggleSaveFarm() {
  const w = state.currentWeather;
  if (!w || !w.city) return;
  const idx = state.savedFarms.findIndex((f) => f.name.toLowerCase() === w.city.toLowerCase());
  if (idx >= 0) {
    state.savedFarms.splice(idx, 1);
  } else {
    state.savedFarms.unshift({
      name: w.city,
      lat: w.coord?.lat,
      lon: w.coord?.lon,
    });
    state.savedFarms = state.savedFarms.slice(0, 6);
  }
  localStorage.setItem(SAVED_FARMS_KEY, JSON.stringify(state.savedFarms));
  renderSavedFarms();
  updatePinButton();
}

function renderRecentChips() {
  els.recentChips.innerHTML = "";
  if (state.recentLocations.length === 0) return;

  const label = document.createElement("span");
  label.className = "chips-label";
  label.textContent = state.lang === "mr" ? "अलीकडील:" : "Recent:";
  els.recentChips.appendChild(label);

  state.recentLocations.forEach((loc) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.textContent = loc.name;
    btn.addEventListener("click", () => {
      if (loc.lat && loc.lon) {
        loadWeather({ lat: loc.lat, lon: loc.lon, label: loc.name });
      } else {
        loadWeather({ city: loc.name });
      }
    });
    els.recentChips.appendChild(btn);
  });

  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.className = "chip chip-clear";
  clearBtn.textContent = state.lang === "mr" ? "पुसा" : "Clear";
  clearBtn.addEventListener("click", () => {
    state.recentLocations = [];
    localStorage.removeItem(RECENT_KEY);
    renderRecentChips();
  });
  els.recentChips.appendChild(clearBtn);
}

function setAdvisoryCard(badgeEl, msgEl, level, badgeText, message) {
  badgeEl.className = `adv-badge ${level}`;
  badgeEl.textContent = badgeText;
  msgEl.textContent = message;
}

function renderFarmAdvisories() {
  const w = state.currentWeather;
  if (!w) return;

  const mr = state.lang === "mr";
  const windKmh = w.wind_speed * 3.6;
  const next24 = state.forecast?.items?.slice(0, 8) || [];
  const maxPop24 = next24.length ? Math.max(...next24.map((i) => i.pop || 0)) : 0;
  const isRainingNow = w.weather_main.toLowerCase().includes("rain") || w.weather_main.toLowerCase().includes("thunder");

  // 1. Spraying Window
  if (isRainingNow || maxPop24 >= 60) {
    setAdvisoryCard(
      els.sprayBadge,
      els.sprayMsg,
      "danger",
      mr ? "टाळा" : "Avoid",
      mr
        ? `पावसाची शक्यता (${maxPop24}%) आहे. फवारणी केल्यास औषध वाहून जाऊ शकते.`
        : `High rain risk (${maxPop24}%) in the next 24h. Avoid spraying to prevent wash-off.`
    );
  } else if (windKmh > 18 || w.temp > 34) {
    setAdvisoryCard(
      els.sprayBadge,
      els.sprayMsg,
      "warn",
      mr ? "सावधगिरी" : "Caution",
      mr
        ? `वारा ${windKmh.toFixed(0)} km/h किंवा उष्णता जास्त आहे. सकाळी लवकर किंवा संध्याकाळी फवारणी करा.`
        : `Wind (${windKmh.toFixed(0)} km/h) or heat is high. Spray early morning or late evening.`
    );
  } else {
    setAdvisoryCard(
      els.sprayBadge,
      els.sprayMsg,
      "good",
      mr ? "उत्तम वेळ" : "Ideal",
      mr
        ? `वारा शांत (${windKmh.toFixed(0)} km/h) आणि पावसाची शक्यता कमी आहे. फवारणीसाठी उत्तम वेळ.`
        : `Calm wind (${windKmh.toFixed(0)} km/h) and low rain risk. Great window for spraying.`
    );
  }

  // 2. Irrigation Planner (enriched with real Soil Moisture & ET0 when available)
  const et0 = state.agri?.et0_mm;
  const smPct = state.agri?.soil_moisture_pct;
  if (isRainingNow || maxPop24 >= 55) {
    setAdvisoryCard(
      els.irrigationBadge,
      els.irrigationMsg,
      "good",
      mr ? "पाणी वाचवा" : "Hold Water",
      mr
        ? `पुढील २४ तासांत पावसाची शक्यता (${maxPop24}%) आहे. आज सिंचन थांबवून पाणी व वीज वाचवा.`
        : `Rain expected (${maxPop24}% chance). Pause irrigation today to save water and power.`
    );
  } else if (w.temp >= 33 || w.humidity < 35 || (et0 !== null && et0 !== undefined && et0 >= 5.2) || (smPct !== null && smPct !== undefined && smPct < 30)) {
    const extraEn = et0 ? ` Daily water loss (ET₀) is ${et0.toFixed(1)} mm.` : "";
    const extraMr = et0 ? ` आजचे बाष्पीभवन (ET₀) ${et0.toFixed(1)} mm आहे.` : "";
    setAdvisoryCard(
      els.irrigationBadge,
      els.irrigationMsg,
      "warn",
      mr ? "सिंचन आवश्यक" : "Irrigate",
      mr
        ? `उष्ण/कोरडे हवामान आहे.${extraMr} बाष्पीभवन कमी होण्यासाठी सकाळी किंवा संध्याकाळी पाणी द्या.`
        : `Warm/dry air increases water loss.${extraEn} Irrigate during cool morning/evening hours.`
    );
  } else {
    const extraEn = smPct !== null && smPct !== undefined ? ` Soil moisture ~${smPct}%.` : "";
    const extraMr = smPct !== null && smPct !== undefined ? ` मातीतील ओलावा ~${smPct}% आहे.` : "";
    setAdvisoryCard(
      els.irrigationBadge,
      els.irrigationMsg,
      "good",
      mr ? "सामान्य" : "Normal",
      mr
        ? `मातीतील ओलावा संतुलित आहे.${extraMr} नेहमीप्रमाणे ठिबक किंवा पाटपाणी द्या.`
        : `Balanced evaporation today.${extraEn} Follow your regular drip or furrow schedule.`
    );
  }

  // 3. Harvest & Drying
  if (isRainingNow || maxPop24 >= 50 || w.humidity > 80) {
    setAdvisoryCard(
      els.harvestBadge,
      els.harvestMsg,
      "danger",
      mr ? "झाकून ठेवा" : "Cover Crop",
      mr
        ? "ओलावा किंवा पावसाचा धोका आहे. कापलेले धान्य सुरक्षित व झाकलेल्या जागी ठेवा."
        : "High moisture or rain risk. Keep harvested grain covered and avoid open drying."
    );
  } else if (w.clouds < 45 && w.humidity < 65) {
    setAdvisoryCard(
      els.harvestBadge,
      els.harvestMsg,
      "good",
      mr ? "उत्तम" : "Great",
      mr
        ? "स्वच्छ सूर्यप्रकाश आणि कमी आर्द्रता आहे. कापणी व धान्य वाळवणीसाठी उत्तम हवामान."
        : "Bright sun and low humidity. Ideal conditions for harvesting and sun-drying."
    );
  } else {
    setAdvisoryCard(
      els.harvestBadge,
      els.harvestMsg,
      "warn",
      mr ? "मध्यम" : "Moderate",
      mr
        ? "ढगाळ वातावरण आहे. धान्य वाळवताना हवामानावर लक्ष ठेवा."
        : "Partly cloudy skies. Monitor moisture before storing harvested produce."
    );
  }

  // 4. Fungal & Pest Risk
  if (w.humidity >= 75 && w.temp >= 18 && w.temp <= 32) {
    setAdvisoryCard(
      els.pestBadge,
      els.pestMsg,
      "danger",
      mr ? "जास्त धोका" : "High Risk",
      mr
        ? `आर्द्रता ${w.humidity}% असल्यामुळे करपा व बुरशीजन्य रोगांचा धोका जास्त आहे. पिकाची तपासणी करा.`
        : `High humidity (${w.humidity}%) favors blight & fungal mildew. Inspect leaves closely.`
    );
  } else if (w.humidity >= 60) {
    setAdvisoryCard(
      els.pestBadge,
      els.pestMsg,
      "warn",
      mr ? "मध्यम" : "Moderate",
      mr
        ? "सकाळच्या दवमुळे रसशोषक किडींवर लक्ष ठेवा."
        : "Moderate humidity. Keep watch for early aphids, thrips, or leaf spots."
    );
  } else {
    setAdvisoryCard(
      els.pestBadge,
      els.pestMsg,
      "good",
      mr ? "कमी धोका" : "Low Risk",
      mr
        ? "कोरड्या हवामानामुळे बुरशीजन्य रोगांचा धोका सध्या कमी आहे."
        : "Dry conditions keep fungal disease pressure low right now."
    );
  }

  renderSprayTimeline();
}

function renderSprayTimeline() {
  const f = state.forecast;
  els.sprayTimeline.innerHTML = "";
  if (!f || !f.items || f.items.length === 0) return;

  const mr = state.lang === "mr";
  f.items.slice(0, 8).forEach((slot) => {
    const windKmh = (slot.wind_speed || 0) * 3.6;
    const pop = slot.pop || 0;
    const temp = slot.temp || 25;
    let level = "good";
    let statusText = mr ? "सुरक्षित" : "Safe";

    if (pop >= 50 || (slot.weather_main || "").toLowerCase().includes("rain") || (slot.weather_main || "").toLowerCase().includes("thunder")) {
      level = "danger";
      statusText = mr ? "टाळा" : "Avoid";
    } else if (windKmh > 18 || temp > 34) {
      level = "warn";
      statusText = mr ? "सावध" : "Caution";
    }

    const timeLabel = formatCityTime(slot.dt, f.timezone, { hour: "numeric", minute: "2-digit" });
    const el = document.createElement("div");
    el.className = `spray-slot ${level}`;
    el.innerHTML = `
      <span class="spray-slot-time">${timeLabel}</span>
      <span class="spray-slot-status">${statusText}</span>
      <span class="spray-slot-meta">💨 ${windKmh.toFixed(0)} km/h · 💧 ${pop}%</span>
    `;
    els.sprayTimeline.appendChild(el);
  });
}

function renderCropAdvice() {
  const w = state.currentWeather;
  if (!w) return;

  const profile = CROP_PROFILES[state.selectedCrop];
  const mr = state.lang === "mr";
  const cropName = mr ? profile.nameMr : profile.nameEn;
  const stageTips = {
    sowing: mr
      ? "पेरणीपूर्वी जमिनीत पुरेसा ओलावा तपासा; जोरदार पाऊस असल्यास पेरणी पुढे ढकला."
      : "Ensure adequate topsoil moisture before sowing; delay if heavy rain is forecast.",
    vegetative: mr
      ? "वाढीच्या काळात नत्र खत व्यवस्थापन आणि कीड नियंत्रणावर लक्ष ठेवा."
      : "Focus on balanced nitrogen uptake and early pest scouting during active leaf growth.",
    flowering: mr
      ? "फुलोरा अवस्था संवेदनशील असते; पाण्याचा ताण येऊ देऊ नका आणि उन्हात फवारणी टाळा."
      : "Flowering is moisture-sensitive; avoid water stress and skip midday spraying.",
    harvesting: mr
      ? "कापणी व मळणीसाठी कोरडे हवामान आवश्यक आहे; पावसाचा अंदाज असल्यास पीक झाकून ठेवा."
      : "Keep harvested produce dry and covered if humidity or rain probability rises.",
  };
  const stageTip = stageTips[state.selectedStage] || "";

  if (w.temp > profile.maxT) {
    els.cropStatusTitle.textContent = mr
      ? `${cropName}: उष्णतेचा ताण (${Math.round(w.temp)}°C)`
      : `${cropName}: Heat Stress Alert (${Math.round(w.temp)}°C)`;
    els.cropStatusDesc.textContent = (mr
      ? `${cropName} पिकासाठी तापमान जास्त आहे. मुळांजवळ ओलावा टिकवून ठेवण्यासाठी हलके पाणी द्या.`
      : `Temperature exceeds the ideal ${profile.maxT}°C upper range for ${cropName}. Maintain soil moisture with light evening irrigation.`) + ` ${stageTip}`;
  } else if (w.temp < profile.minT) {
    els.cropStatusTitle.textContent = mr
      ? `${cropName}: थंडीचा ताण (${Math.round(w.temp)}°C)`
      : `${cropName}: Cold Stress Watch (${Math.round(w.temp)}°C)`;
    els.cropStatusDesc.textContent = (mr
      ? `${cropName} पिकासाठी तापमान कमी आहे. रात्रीच्या थंडीपासून संरक्षणासाठी हलके सिंचन उपयुक्त ठरते.`
      : `Temperature is below ${profile.minT}°C. Light evening watering can help protect roots from cold stress.`) + ` ${stageTip}`;
  } else if (w.humidity > profile.maxHum) {
    els.cropStatusTitle.textContent = mr
      ? `${cropName}: जास्त आर्द्रतेमुळे रोग धोका (${w.humidity}%)`
      : `${cropName}: High Humidity Watch (${w.humidity}%)`;
    els.cropStatusDesc.textContent = (mr
      ? `${cropName} पिकावर बुरशी किंवा करपा येऊ शकतो. शेतात पाण्याचा निचरा व्यवस्थित ठेवा.`
      : `Humidity above ${profile.maxHum}% increases fungal risk for ${cropName}. Ensure good field drainage and airflow.`) + ` ${stageTip}`;
  } else {
    els.cropStatusTitle.textContent = mr
      ? `${cropName}: वाढीसाठी अनुकूल हवामान`
      : `${cropName}: Favorable Growing Conditions`;
    els.cropStatusDesc.textContent = (mr
      ? `सध्याचे तापमान (${Math.round(w.temp)}°C) आणि आर्द्रता (${w.humidity}%) ${cropName} पिकाच्या वाढीसाठी पोषक आहे.`
      : `Current temperature (${Math.round(w.temp)}°C) and humidity (${w.humidity}%) are within the healthy comfort zone for ${cropName}.`) + ` ${stageTip}`;
  }
}

function renderAgriMetrics() {
  const a = state.agri;
  const mr = state.lang === "mr";
  if (!a) {
    els.soilMoistureVal.textContent = "—%";
    els.soilMoistureBar.style.width = "0%";
    els.soilTempVal.textContent = mr ? "माती तापमान: —" : "Soil Temp: —";
    els.et0Val.textContent = mr ? "बाष्पीभवन (ET₀): —" : "Evapotranspiration: —";
    els.uvVal.textContent = "UV Index: —";
    return;
  }

  const sm = a.soil_moisture_pct ?? 0;
  els.soilMoistureVal.textContent = `${sm}%`;
  els.soilMoistureBar.style.width = `${Math.min(100, Math.max(0, sm))}%`;
  els.soilTempVal.textContent = `${mr ? "माती तापमान" : "Soil Temp"}: ${formatTemp(a.soil_temp_c)}`;
  const et0Text = a.et0_mm !== null && a.et0_mm !== undefined ? `${a.et0_mm.toFixed(1)} mm/day` : "—";
  els.et0Val.textContent = `${mr ? "बाष्पीभवन (ET₀)" : "Evapotranspiration"}: ${et0Text}`;

  const uv = a.uv_index_max ?? a.uv_index;
  const uvLabel = uv !== null && uv !== undefined ? uv.toFixed(1) : "—";
  els.uvVal.textContent = `UV Index: ${uvLabel}`;
}

function renderSunArc(sunrise, sunset, now) {
  if (!sunrise || !sunset) {
    els.sunArcWrap.innerHTML = "";
    els.daylightDur.textContent = "—";
    return;
  }

  const totalSec = Math.max(1, sunset - sunrise);
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.round((totalSec % 3600) / 60);
  els.daylightDur.textContent = `${hrs}h ${mins}m`;

  const progress = Math.min(1, Math.max(0, (now - sunrise) / totalSec));
  // Semicircle arc from (15, 58) to (165, 58) with radius 75, center (90, 58)
  const angle = Math.PI * (1 - progress);
  const sunX = 90 + 75 * Math.cos(angle);
  const sunY = 58 - 52 * Math.sin(angle);
  const isDay = now >= sunrise && now <= sunset;

  els.sunArcWrap.innerHTML = `
    <svg viewBox="0 0 180 68" width="180" height="68">
      <line x1="8" y1="58" x2="172" y2="58" stroke="rgba(255,255,255,0.22)" stroke-width="1.5" stroke-dasharray="3 3"/>
      <path d="M 15 58 A 75 52 0 0 1 165 58" fill="none" stroke="rgba(253, 224, 71, 0.35)" stroke-width="2.5" stroke-linecap="round"/>
      ${isDay ? `<circle class="sun-dot-glow" cx="${sunX.toFixed(1)}" cy="${sunY.toFixed(1)}" r="6.5" fill="#fde047"/>` : ""}
    </svg>
  `;
}

function renderCurrentWeather() {
  const w = state.currentWeather;
  if (!w) return;

  els.emptyState.classList.add("hidden");
  els.dashboard.classList.remove("hidden");

  els.cityName.textContent = w.city;
  els.countryBadge.textContent = w.country || "—";

  if (w.station_name && w.station_name.toLowerCase() !== (w.city || "").toLowerCase()) {
    els.stationNote.textContent = state.lang === "mr"
      ? `जवळचे हवामान केंद्र: ${w.station_name}`
      : `Nearest weather station: ${w.station_name}`;
  } else {
    els.stationNote.textContent = "";
  }

  els.localTime.textContent = formatCityTime(w.dt, w.timezone, {
    weekday: "long",
    hour: "numeric",
    minute: "2-digit",
  });

  const displayTemp = state.unit === "F" ? (w.temp * 9) / 5 + 32 : w.temp;
  animateNumber(els.mainTemp, displayTemp, `°${state.unit}`);
  els.weatherDesc.textContent = w.description;
  els.feelsLike.textContent = `${state.lang === "mr" ? "जाणवणारे" : "Feels like"} ${formatTemp(w.feels_like)}`;
  els.highLow.textContent = `H: ${formatTemp(w.temp_max)} · L: ${formatTemp(w.temp_min)}`;

  els.humidityVal.textContent = `${w.humidity}%`;
  els.humidityBar.style.width = `${Math.min(100, Math.max(0, w.humidity))}%`;
  const dewC = calcDewPointC(w.temp, w.humidity);
  els.dewPointVal.textContent = `${state.lang === "mr" ? "दवबिंदू" : "Dew Point"}: ${formatTemp(dewC)}`;

  els.windVal.textContent = formatWind(w.wind_speed);
  els.windArrow.style.transform = `rotate(${w.wind_deg}deg)`;
  els.windDir.textContent = `${state.lang === "mr" ? "दिशा" : "Direction"}: ${getWindDirection(w.wind_deg)} (${w.wind_deg}°)`;

  els.pressureVal.textContent = `${w.pressure} hPa`;
  els.visibilityVal.textContent = `${state.lang === "mr" ? "दृश्यमानता" : "Visibility"}: ${(w.visibility / 1000).toFixed(1)} km`;
  els.cloudsVal.textContent = `${state.lang === "mr" ? "ढगाळपणा" : "Cloudiness"}: ${w.clouds}%`;

  els.sunriseVal.textContent = formatCityTime(w.sunrise, w.timezone, {
    hour: "numeric",
    minute: "2-digit",
  });
  els.sunsetVal.textContent = formatCityTime(w.sunset, w.timezone, {
    hour: "numeric",
    minute: "2-digit",
  });

  renderSunArc(w.sunrise, w.sunset, w.dt);
  renderAgriMetrics();
  updatePinButton();
  applyTheme(w.weather_main, w.icon);
  renderFarmAdvisories();
  renderCropAdvice();
}

function buildDailySummaries(items, timezoneOffset) {
  const byDay = new Map();

  items.forEach((item) => {
    const dayKey = formatCityTime(item.dt, timezoneOffset, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
    if (!byDay.has(dayKey)) byDay.set(dayKey, []);
    byDay.get(dayKey).push(item);
  });

  return Array.from(byDay.values())
    .slice(0, 5)
    .map((slots) => {
      const minTemp = Math.min(...slots.map((s) => s.temp_min));
      const maxTemp = Math.max(...slots.map((s) => s.temp_max));
      const maxPop = Math.max(...slots.map((s) => s.pop || 0));
      const midSlot = slots[Math.floor(slots.length / 2)];
      return {
        label: formatCityTime(midSlot.dt, timezoneOffset, { weekday: "short", day: "numeric" }),
        icon: midSlot.icon,
        description: midSlot.description,
        tempLabel: `${formatTemp(maxTemp)} / ${formatTemp(minTemp)}`,
        pop: maxPop,
        sub: maxPop > 0 ? `💧 ${maxPop}%` : midSlot.description,
      };
    });
}

function renderForecastChart(slots, timezoneOffset) {
  if (!slots || slots.length < 2) {
    els.forecastChartWrap.classList.add("hidden");
    return;
  }
  els.forecastChartWrap.classList.remove("hidden");

  const width = 680;
  const height = 148;
  const padX = 36;
  const padTop = 26;
  const padBottom = 34;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const temps = slots.map((s) => (state.unit === "F" ? (s.temp * 9) / 5 + 32 : s.temp));
  const minT = Math.min(...temps);
  const maxT = Math.max(...temps);
  const spanT = Math.max(2, maxT - minT);

  const coords = slots.map((s, idx) => {
    const x = padX + (idx / (slots.length - 1)) * plotW;
    const tVal = temps[idx];
    const y = padTop + plotH - ((tVal - minT) / spanT) * plotH;
    const timeLabel = formatCityTime(s.dt, timezoneOffset, { hour: "numeric" });
    return { x, y, tVal: Math.round(tVal), pop: s.pop || 0, timeLabel };
  });

  const lineD = coords.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const areaD = `${lineD} L ${coords[coords.length - 1].x.toFixed(1)} ${height - padBottom} L ${coords[0].x.toFixed(1)} ${height - padBottom} Z`;

  const barsSvg = coords
    .map((p) => {
      const barH = (p.pop / 100) * (plotH * 0.65);
      return barH > 1
        ? `<rect x="${(p.x - 10).toFixed(1)}" y="${(height - padBottom - barH).toFixed(1)}" width="20" height="${barH.toFixed(1)}" rx="4" fill="rgba(56, 189, 248, 0.28)" />`
        : "";
    })
    .join("");

  const pointsSvg = coords
    .map(
      (p) => `
      <circle class="chart-point" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="#fde047" stroke="#0f172a" stroke-width="1.5">
        <title>${p.timeLabel}: ${p.tVal}°${state.unit}, Rain ${p.pop}%</title>
      </circle>
      <text class="chart-label" x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" text-anchor="middle">${p.tVal}°</text>
      <text class="chart-sub-label" x="${p.x.toFixed(1)}" y="${height - 14}" text-anchor="middle">${p.timeLabel}</text>
      ${p.pop > 0 ? `<text class="chart-sub-label" x="${p.x.toFixed(1)}" y="${height - 2}" text-anchor="middle">💧${p.pop}%</text>` : ""}
    `
    )
    .join("");

  els.forecastChart.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="24-hour temperature and rain chart">
      <defs>
        <linearGradient id="tempAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(253, 224, 71, 0.35)" />
          <stop offset="100%" stop-color="rgba(253, 224, 71, 0.0)" />
        </linearGradient>
      </defs>
      ${barsSvg}
      <path class="chart-area-path" d="${areaD}" fill="url(#tempAreaGrad)" />
      <path class="chart-line-path" d="${lineD}" />
      ${pointsSvg}
    </svg>
  `;
}

function renderForecast() {
  const f = state.forecast;
  els.forecastList.innerHTML = "";
  if (!f || !f.items || f.items.length === 0) {
    els.forecastChartWrap.classList.add("hidden");
    els.forecastList.innerHTML = `<p class="metric-note">Forecast unavailable right now.</p>`;
    return;
  }

  if (state.activeTab === "hourly") {
    renderForecastChart(f.items.slice(0, 8), f.timezone);
  } else {
    els.forecastChartWrap.classList.add("hidden");
  }

  const cards =
    state.activeTab === "hourly"
      ? f.items.slice(0, 8).map((item) => ({
          label: formatCityTime(item.dt, f.timezone, { hour: "numeric", minute: "2-digit" }),
          icon: item.icon,
          description: item.description,
          tempLabel: formatTemp(item.temp),
          pop: item.pop || 0,
          sub: item.pop > 0 ? `💧 ${item.pop}%` : item.description,
        }))
      : buildDailySummaries(f.items, f.timezone);

  cards.forEach((card) => {
    const el = document.createElement("div");
    el.className = "forecast-item";
    el.innerHTML = `
      <span class="forecast-time">${card.label}</span>
      <img src="https://openweathermap.org/img/wn/${card.icon}@2x.png" alt="${card.description}" />
      <span class="forecast-temp">${card.tempLabel}</span>
      <div class="rain-bar-wrap" title="Rain probability: ${card.pop}%">
        <div class="rain-bar-fill" style="width: ${card.pop}%"></div>
      </div>
      <span class="forecast-sub">${card.sub}</span>
    `;
    els.forecastList.appendChild(el);
  });
}

function applyLanguage() {
  const t = I18N[state.lang];
  document.getElementById("brand-subtitle").textContent = t.subtitle;
  els.cityInput.placeholder = t.searchPlaceholder;
  document.getElementById("search-btn").textContent = t.searchBtn;
  document.getElementById("geo-label").textContent = t.geoLabel;
  document.getElementById("popular-label").textContent = t.popularLabel;
  document.getElementById("empty-title").textContent = t.emptyTitle;
  document.getElementById("empty-desc").textContent = t.emptyDesc;
  document.getElementById("advisory-heading").textContent = t.advisoryHeading;
  document.getElementById("advisory-sub").textContent = t.advisorySub;
  document.getElementById("spray-title").textContent = t.sprayTitle;
  document.getElementById("irrigation-title").textContent = t.irrigationTitle;
  document.getElementById("harvest-title").textContent = t.harvestTitle;
  document.getElementById("pest-title").textContent = t.pestTitle;
  document.getElementById("crop-heading").textContent = t.cropHeading;
  document.getElementById("crop-sub").textContent = t.cropSub;
  document.getElementById("forecast-heading").textContent = t.forecastHeading;
  document.getElementById("lbl-sunrise").textContent = t.sunrise;
  document.getElementById("lbl-sunset").textContent = t.sunset;
  document.getElementById("voice-label").textContent = state.speaking ? t.voiceStop : t.voiceLabel;
  document.getElementById("share-label").textContent = t.shareLabel;
  document.getElementById("refresh-label").textContent = t.refreshLabel;
  document.getElementById("spray-timeline-title").textContent = t.sprayTimelineTitle;
  document.getElementById("leg-safe").textContent = t.legSafe;
  document.getElementById("leg-caution").textContent = t.legCaution;
  document.getElementById("leg-avoid").textContent = t.legAvoid;
  document.getElementById("stage-label").textContent = t.stageLabel;
  document.getElementById("lbl-soil").textContent = t.lblSoil;
  document.getElementById("lbl-humidity").textContent = t.lblHumidity;
  document.getElementById("lbl-wind").textContent = t.lblWind;
  document.getElementById("lbl-pressure").textContent = t.lblPressure;
  document.getElementById("lbl-sun").textContent = t.lblSun;

  els.tabBtns[0].textContent = t.hourlyTab;
  els.tabBtns[1].textContent = t.dailyTab;

  els.cropChips.forEach((chip) => {
    chip.textContent = t.crops[chip.dataset.crop];
  });

  els.stageChips.forEach((chip) => {
    chip.textContent = t.stages[chip.dataset.stage];
  });

  renderSavedFarms();
  renderRecentChips();
  updatePinButton();
  if (state.currentWeather) {
    renderCurrentWeather();
    renderForecast();
  }
}

async function fetchVillageSuggestions(q) {
  if (q.length < 2) {
    els.suggestions.classList.add("hidden");
    return;
  }

  try {
    const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
    const data = await res.json();
    const list = data.results || [];
    els.suggestions.innerHTML = "";

    if (list.length === 0) {
      els.suggestions.classList.add("hidden");
      return;
    }

    list.forEach((loc) => {
      const li = document.createElement("li");
      li.className = "suggestion-item";
      li.setAttribute("role", "option");
      const metaParts = [loc.admin2, loc.admin1, loc.country].filter(Boolean);
      li.innerHTML = `
        <span class="sug-name">📍 ${loc.name}</span>
        <span class="sug-meta">${metaParts.join(", ")}</span>
      `;
      li.addEventListener("click", () => {
        els.cityInput.value = loc.name;
        els.suggestions.classList.add("hidden");
        loadWeather({ lat: loc.lat, lon: loc.lon, label: loc.name });
      });
      els.suggestions.appendChild(li);
    });

    els.suggestions.classList.remove("hidden");
  } catch {
    els.suggestions.classList.add("hidden");
  }
}

async function loadWeather(query) {
  state.lastQuery = query;
  els.suggestions.classList.add("hidden");
  const params = new URLSearchParams(query);
  showStatus(state.lang === "mr" ? "हवामान माहिती आणत आहे..." : "Fetching village weather...");

  try {
    const [weatherRes, forecastRes] = await Promise.all([
      fetch(`/api/weather?${params.toString()}`),
      fetch(`/api/forecast?${params.toString()}`),
    ]);

    const weatherData = await weatherRes.json();
    if (!weatherRes.ok) {
      showStatus(weatherData.error || "Unable to fetch weather.", "error");
      return;
    }

    state.currentWeather = weatherData;
    state.forecast = forecastRes.ok ? await forecastRes.json() : null;
    state.agri = null;

    // Fetch real-world agricultural telemetry (soil moisture, ET0, UV) in background
    if (weatherData.coord?.lat && weatherData.coord?.lon) {
      fetch(`/api/agri?lat=${weatherData.coord.lat}&lon=${weatherData.coord.lon}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((agriData) => {
          if (agriData && !agriData.error) {
            state.agri = agriData;
            renderAgriMetrics();
            renderFarmAdvisories();
          }
        })
        .catch(() => {});
    }

    hideStatus();
    saveRecentLocation({
      name: weatherData.city,
      lat: weatherData.coord?.lat,
      lon: weatherData.coord?.lon,
    });
    renderCurrentWeather();
    renderForecast();
  } catch {
    showStatus("Could not reach the local server. Make sure main.py is running.", "error");
  }
}

function speakAdvisory() {
  if (!("speechSynthesis" in window) || !state.currentWeather) {
    showStatus(state.lang === "mr" ? "तुमच्या ब्राउझरमध्ये आवाज सुविधा उपलब्ध नाही." : "Voice readout is not supported in this browser.", "error");
    return;
  }

  if (state.speaking) {
    window.speechSynthesis.cancel();
    state.speaking = false;
    els.voiceBtn.classList.remove("speaking");
    document.getElementById("voice-label").textContent = I18N[state.lang].voiceLabel;
    return;
  }

  const w = state.currentWeather;
  const mr = state.lang === "mr";
  const text = mr
    ? `${w.city} येथील हवामान. तापमान ${Math.round(w.temp)} अंश सेल्सिअस, आर्द्रता ${w.humidity} टक्के. फवारणी सल्ला: ${els.sprayMsg.textContent} पाणी नियोजन: ${els.irrigationMsg.textContent}`
    : `Weather for ${w.city}. Temperature is ${Math.round(w.temp)} degrees Celsius, humidity ${w.humidity} percent. Spraying advice: ${els.sprayMsg.textContent} Irrigation advice: ${els.irrigationMsg.textContent}`;

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = mr ? "mr-IN" : "en-IN";
  utter.rate = 0.95;
  utter.onend = () => {
    state.speaking = false;
    els.voiceBtn.classList.remove("speaking");
    document.getElementById("voice-label").textContent = I18N[state.lang].voiceLabel;
  };
  utter.onerror = () => {
    state.speaking = false;
    els.voiceBtn.classList.remove("speaking");
  };

  state.speaking = true;
  els.voiceBtn.classList.add("speaking");
  document.getElementById("voice-label").textContent = I18N[state.lang].voiceStop;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

async function shareReport() {
  const w = state.currentWeather;
  if (!w) return;
  const mr = state.lang === "mr";
  const summary = mr
    ? `🌾 *KrishiCast हवामान अहवाल — ${w.city}*\n🌡️ तापमान: ${formatTemp(w.temp)} (${w.description})\n💧 आर्द्रता: ${w.humidity}%\n🚜 फवारणी: ${els.sprayBadge.textContent} — ${els.sprayMsg.textContent}\n💧 सिंचन: ${els.irrigationBadge.textContent} — ${els.irrigationMsg.textContent}`
    : `🌾 *KrishiCast Farm Report — ${w.city}*\n🌡️ Temp: ${formatTemp(w.temp)} (${w.description})\n💧 Humidity: ${w.humidity}%\n🚜 Spraying: ${els.sprayBadge.textContent} — ${els.sprayMsg.textContent}\n💧 Irrigation: ${els.irrigationBadge.textContent} — ${els.irrigationMsg.textContent}`;

  try {
    if (navigator.share) {
      await navigator.share({ title: `KrishiCast — ${w.city}`, text: summary });
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(summary);
      showStatus(mr ? "हवामान अहवाल कॉपी केला! WhatsApp वर शेअर करा." : "Report copied to clipboard! Ready to paste in WhatsApp.");
      setTimeout(hideStatus, 2600);
    }
  } catch {
    // User cancelled share dialog
  }
}

// Event Listeners
els.searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = els.cityInput.value.trim();
  if (city) loadWeather({ city });
});

els.cityInput.addEventListener("input", () => {
  const val = els.cityInput.value.trim();
  els.clearInput.classList.toggle("hidden", !val);
  clearTimeout(searchDebounce);
  searchDebounce = setTimeout(() => fetchVillageSuggestions(val), 280);
});

document.addEventListener("click", (e) => {
  if (!els.searchForm.contains(e.target)) {
    els.suggestions.classList.add("hidden");
  }
});

els.clearInput.addEventListener("click", () => {
  els.cityInput.value = "";
  els.clearInput.classList.add("hidden");
  els.suggestions.classList.add("hidden");
  els.cityInput.focus();
});

document.querySelectorAll(".quick-picks .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const city = chip.dataset.city;
    els.cityInput.value = city;
    els.clearInput.classList.remove("hidden");
    loadWeather({ city });
  });
});

els.geoBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    showStatus("Geolocation is not supported by your browser.", "error");
    return;
  }
  showStatus(state.lang === "mr" ? "तुमचे शेत शोधत आहे..." : "Detecting your farm location...");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      loadWeather({
        lat: pos.coords.latitude.toFixed(4),
        lon: pos.coords.longitude.toFixed(4),
      });
    },
    () => {
      showStatus("Location permission denied. Please search for your village instead.", "error");
    }
  );
});

els.refreshBtn.addEventListener("click", () => {
  if (state.lastQuery) loadWeather(state.lastQuery);
});

els.voiceBtn.addEventListener("click", speakAdvisory);
els.pinFarmBtn.addEventListener("click", toggleSaveFarm);
els.shareBtn.addEventListener("click", shareReport);

els.unitBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.unit = btn.dataset.unit;
    els.unitBtns.forEach((b) => b.classList.toggle("active", b === btn));
    if (state.currentWeather) {
      renderCurrentWeather();
      renderForecast();
    }
  });
});

els.langBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.lang = btn.dataset.lang;
    els.langBtns.forEach((b) => b.classList.toggle("active", b === btn));
    applyLanguage();
  });
});

els.cropChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    state.selectedCrop = chip.dataset.crop;
    els.cropChips.forEach((c) => c.classList.toggle("active", c === chip));
    renderCropAdvice();
  });
});

els.stageChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    state.selectedStage = chip.dataset.stage;
    els.stageChips.forEach((c) => c.classList.toggle("active", c === chip));
    renderCropAdvice();
  });
});

els.tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.activeTab = btn.dataset.tab;
    els.tabBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderForecast();
  });
});

// Initialize
renderSavedFarms();
renderRecentChips();
if (state.recentLocations.length > 0) {
  const last = state.recentLocations[0];
  if (last.lat && last.lon) {
    loadWeather({ lat: last.lat, lon: last.lon, label: last.name });
  } else {
    loadWeather({ city: last.name });
  }
}
