/* =====================================================================
   CALENDRIER — logique de l'application
   ===================================================================== */

const CATEGORIES = {
  eau:     { label: "Hydratation", emoji: "💧", bg: "bg-[#F7DA72]/40" },
  hygiene: { label: "Hygiène",     emoji: "🧼", bg: "bg-[#B5C97B]/40" },
  sport:   { label: "Sport",       emoji: "🏃", bg: "bg-[#B5C97B]/40" },
  lecture: { label: "Lecture",     emoji: "📖", bg: "bg-[#B9CCF2]/45" },
  mentale: { label: "Mentale",     emoji: "🧘", bg: "bg-[#B9CCF2]/45" },
  perso:   { label: "Perso",       emoji: "✨", bg: "bg-[#F5B7DC]/35" }
};

const DEFAULT_ROUTINE = [
  { id: "r1",  offset: 0,   title: "Réveil + eau (200 ml)", desc: "Lumière du jour", cat: "eau", water: 200, vital: true,  icon: "🌅" },
  { id: "r2",  offset: 15,  title: "Hygiène matinale", desc: "Dents, visage, déo", cat: "hygiene", water: 0, vital: true,  icon: "🪥" },
  { id: "r3",  offset: 30,  title: "Petit-déjeuner", desc: "Protéines + fibres", cat: "perso", water: 0, vital: true,  icon: "🥣" },
  { id: "r4",  offset: 120, title: "Eau (+200 ml)", desc: "Cumul 400 ml", cat: "eau", water: 200, vital: true,  icon: "💧" },
  { id: "r5",  offset: 210, title: "Eau (+200 ml) + étirements", desc: "Cumul 600 ml", cat: "eau", water: 200, vital: false, icon: "🧘" },
  { id: "r6",  offset: 300, title: "Déjeuner équilibré", desc: "Assiette complète", cat: "perso", water: 0, vital: true,  icon: "🥗" },
  { id: "r7",  offset: 390, title: "Eau (+200 ml)", desc: "Cumul 800 ml", cat: "eau", water: 200, vital: true,  icon: "💧" },
  { id: "r8",  offset: 480, title: "Eau (+200 ml) + repos", desc: "Cumul 1,0 L • 15 min", cat: "eau", water: 200, vital: true,  icon: "🫖" },
  { id: "r9",  offset: 540, title: "Sport doux (20 min)", desc: "Marche ou mobilité", cat: "sport", water: 0, vital: false, icon: "🚶" },
  { id: "r10", offset: 600, title: "Eau (+200 ml)", desc: "Cumul 1,2 L", cat: "eau", water: 200, vital: false, icon: "💧" },
  { id: "r11", offset: 660, title: "Douche quotidienne", desc: "Sas apaisant", cat: "hygiene", water: 0, vital: true,  icon: "🚿" },
  { id: "r12", offset: 720, title: "Dîner léger", desc: "Protéines + légumes", cat: "perso", water: 0, vital: false, icon: "🍽️" },
  { id: "r13", offset: 780, title: "Eau (+300 ml)", desc: "Cumul 1,5 L atteint !", cat: "eau", water: 300, vital: false, icon: "✨" },
  { id: "r14", offset: 840, title: "Lecture (20 min)", desc: "Livre papier", cat: "lecture", water: 0, vital: false, icon: "📖" },
  { id: "r15", offset: 870, title: "Respiration / méditation (5 min)", desc: "Calme le mental", cat: "mentale", water: 0, vital: false, icon: "🧘" },
  { id: "r16", offset: 900, title: "Hygiène soir & dents", desc: "Crème & tenue prête", cat: "hygiene", water: 0, vital: true,  icon: "🕯️" },
  { id: "r17", offset: 960, title: "Extinction (23h30)", desc: "Heures creuses EDF", cat: "mentale", water: 0, vital: true,  icon: "🌙" }
];

const DEFAULT_WEEKLY = [
  { id: "w1", day: "Mercredi", title: "Linge (2e session) + Lave-vaisselle + Gommage corps" },
  { id: "w2", day: "Samedi",   title: "Linge (gros volume) + Lave-vaisselle + Rasage jambes" },
  { id: "w3", day: "Dimanche", title: "Lave-vaisselle + prépa de la semaine" }
];

const DEFAULT_MONTHLY = [
  { id: "m1", freq: "Toutes les 1-2 semaines", jour: 6,  title: "Changer les draps et taies" },
  { id: "m2", freq: "1x / mois", jour: 1,  title: "Filtre lave-vaisselle, couettes & réassort hygiène" },
  { id: "m3", freq: "Fin de mois", jour: 28, title: "Petit bilan énergie & sommeil (10 min)" }
];

const SYMPTOMS_LIST = [
  "Tout va bien", "Nausées", "Vomissements", "Ballonnements", "Crampes", "Seins sensibles",
  "Mal de tête", "Acné", "Mal de dos", "Fatigue", "Fringales", "Peu d'appétit",
  "Rétention d'eau", "Jambes lourdes", "Insomnie", "Constipation", "Diarrhée",
  "Gêne urinaire", "Gêne vaginale"
];

const MOOD_LIST = [
  "Calme", "Heureuse", "Triste", "Déprimée", "Perdue", "Autocritique", "Vide", "Faible",
  "Énergique", "Joviale", "Chipie", "Confiante", "Sautes d'humeur", "Irritable", "Anxieuse"
];

const DISCHARGE_LIST = ["Tout est ok", "Inhabituelles", "Spotting"];

const STORAGE_KEY = "cadre_doux_pastel_v2";
const OLD_KEY = "cadre_doux_pastel_v1";

function localISO(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
const HISTORIQUE_REGLES = [
  { debut: "2026-10-21", fin: "2026-10-25" },
  { debut: "2026-11-18", fin: "2026-11-22" },
  { debut: "2026-12-16", fin: "2026-12-20" }
];

function joursEntre(debut, fin) {
  const out = [];
  let d = debut;
  while (d <= fin) { out.push(d); d = addDaysISO(d, 1); }
  return out;
}

const todayISO = localISO();

const defaultState = {
  wakeTime: "07:30",
  waterMl: 400,
  vitalMode: false,
  melody: "chime",
  checkedTasks: { r1: true, r4: true },
  routine: structuredClone(DEFAULT_ROUTINE),
  weekly: structuredClone(DEFAULT_WEEKLY),
  monthly: structuredClone(DEFAULT_MONTHLY),
  todos: [
    { id: "t1", title: "Boire un grand verre d'eau", duration: 2, category: "Hygiène", priority: "high", vital: true, done: false },
    { id: "t2", title: "Lancer la machine (heures creuses)", duration: 10, category: "Maison", priority: "high", vital: true, done: false },
    { id: "t3", title: "Marche douce dehors", duration: 20, category: "Sport", priority: "med", vital: false, done: false },
    { id: "t4", title: "Lire 10 pages d'un livre", duration: 15, category: "Lecture", priority: "low", vital: false, done: false }
  ],
  pomodoro: { focusMin: 25, breakMin: 5, mode: "focus", remainingSec: 25 * 60, running: false, cycles: 0, activeTodoId: "t1" },
  events: [{ id: "e1", title: "Marche douce", date: todayISO, time: "16:30", category: "Sport" }],
    cycle: {
    lastPeriod: "2026-12-16",
    cycleLength: 28,
    periodLength: 5,
    declaredPeriods: HISTORIQUE_REGLES.map(h => h.debut),
    periodDays: HISTORIQUE_REGLES.flatMap(h => joursEntre(h.debut, h.fin)),
    logs: {}
  },
  firedNotifs: {}
};

let state = loadState();
if (state.day !== todayISO) {
  state.checkedTasks = {};
  state.waterMl = 0;
  state.day = todayISO;
  state.firedNotifs = {};
}
majDureeCycle();
}
let calYear = new Date().getFullYear();
let calMonth = new Date().getMonth();
let selectedDate = todayISO;
let activeFilter = "all";
let todoFilter = "all";
let searchQuery = "";
let draggedTodoId = null;

function loadState() {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) raw = localStorage.getItem(OLD_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      ...defaultState,
      ...parsed,
      routine: Array.isArray(parsed.routine) ? parsed.routine : structuredClone(DEFAULT_ROUTINE),
      weekly: Array.isArray(parsed.weekly) ? parsed.weekly : structuredClone(DEFAULT_WEEKLY),
      monthly: Array.isArray(parsed.monthly) ? parsed.monthly : structuredClone(DEFAULT_MONTHLY),
      todos: Array.isArray(parsed.todos) ? parsed.todos : structuredClone(defaultState.todos),
      pomodoro: { ...defaultState.pomodoro, ...(parsed.pomodoro || {}) },
           cycle: (() => {
        const c = { ...defaultState.cycle, ...(parsed.cycle || {}) };
        c.declaredPeriods = Array.isArray(c.declaredPeriods) ? c.declaredPeriods : [];
        c.periodDays = Array.isArray(c.periodDays) ? c.periodDays : [];
        c.logs = c.logs && typeof c.logs === "object" ? c.logs : {};
        if (c.declaredPeriods.length === 0) {
          c.declaredPeriods = HISTORIQUE_REGLES.map(h => h.debut);
          c.periodDays = HISTORIQUE_REGLES.flatMap(h => joursEntre(h.debut, h.fin));
          c.lastPeriod = "2026-12-16";
        }
              return c;
      })()
    };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  const p = state.pomodoro;
  if (!p.running) p.endsAt = null;
  else if (!p.endsAt) p.endsAt = Date.now() + p.remainingSec * 1000;
  scheduleSync();
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

/* =====================================================================
   AUDIO & NOTIFICATIONS
   ===================================================================== */
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  return audioCtx;
}

function playMelody(type = state.melody) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const tone = (freq, start, dur, vol = 0.06, wave = "sine") => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + start);
    gain.gain.setValueAtTime(0.0001, now + start);
    gain.gain.exponentialRampToValueAtTime(vol, now + start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(now + start); osc.stop(now + start + dur + 0.04);
  };
  if (type === "lofi") {
    [261.63, 329.63, 392.0, 493.88].forEach((f, i) => tone(f, i * 0.14, 1.2, 0.05, "triangle"));
  } else if (type === "drop") {
    tone(587.33, 0, 0.25, 0.07); tone(880, 0.18, 0.45, 0.05);
  } else {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.12, 0.8, 0.05));
  }
}

let islandTimer = null;
function showNotif(title, body, icon = "🔔", withSound = true) {
  document.getElementById("islandTitle").textContent = title;
  document.getElementById("islandBody").textContent = body;
  document.getElementById("islandIcon").textContent = icon;
  const el = document.getElementById("dynamicIsland");
  el.classList.add("show");
  clearTimeout(islandTimer);
  islandTimer = setTimeout(() => el.classList.remove("show"), 4800);
  if (withSound) playMelody();
}

/* =====================================================================
   CYCLE
   ===================================================================== */
function addMinutes(timeStr, offset) {
  const [h, m] = timeStr.split(":").map(Number);
  const t = ((h * 60 + m + offset) % 1440 + 1440) % 1440;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function timeToOffset(timeStr, wake) {
  const [h, m] = timeStr.split(":").map(Number);
  const [wh, wm] = wake.split(":").map(Number);
  return ((h * 60 + m) - (wh * 60 + wm) + 1440) % 1440;
}
function diffDays(a, b) {
  return Math.round((new Date(b + "T00:00:00") - new Date(a + "T00:00:00")) / 86400000);
}
function addDaysISO(iso, n) {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + n);
  return localISO(d);
}

function cycleParams() {
  const len = Math.max(20, Number(state.cycle.cycleLength) || 28);
  const pLen = Math.max(2, Number(state.cycle.periodLength) || 5);
  const start = state.cycle.lastPeriod;
  const diff = diffDays(start, todayISO);
  const dayOfCycle = (((diff % len) + len) % len) + 1;
  const cycleIndex = Math.floor(diff / len);
  const cycleStart = addDaysISO(start, cycleIndex * len);
  const nextPeriodISO = addDaysISO(start, (cycleIndex + 1) * len);
  const ovulationISO = addDaysISO(nextPeriodISO, -15);
  return { len, pLen, start, dayOfCycle, cycleStart, nextPeriodISO, ovulationISO };
}

function getCycleInfo() {
  const c = cycleParams();
  let phase = "Lutéale";
  let advice = "Énergie plus douce : privilégie le repos, des repas réconfortants et un rythme sans pression.";
  if (c.dayOfCycle <= c.pLen) {
    phase = "Menstruelle";
    advice = "Priorité à la douceur : hydratation chaude, étirements très légers et mode Minimum Vital si besoin.";
  } else if (c.dayOfCycle <= Math.floor(c.len * 0.46)) {
    phase = "Folliculaire";
    advice = "Ton énergie remonte progressivement : bon moment pour ancrer tes habitudes et la marche.";
  } else if (c.dayOfCycle <= Math.floor(c.len * 0.57)) {
    phase = "Ovulation";
    advice = "Pic d'énergie et de clarté : profite pour les tâches logistiques ou une séance de sport doux.";
  }
  const daysUntilNext = c.len - c.dayOfCycle + 1;
  const nextStr = new Date(c.nextPeriodISO + "T00:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
  return { ...c, phase, advice, nextStr, daysUntilNext };
}
function majDureeCycle() {
  const dates = [...new Set(state.cycle.declaredPeriods || [])].sort();
  if (dates.length < 2) return;
  const longueurs = [];
  for (let i = 1; i < dates.length; i++) {
    const d = diffDays(dates[i - 1], dates[i]);
    if (d >= 20 && d <= 45) longueurs.push(d);
  }
  if (!longueurs.length) return;
  const derniers = longueurs.slice(-3);
  state.cycle.cycleLength = Math.round(derniers.reduce((a, b) => a + b, 0) / derniers.length);
}

function isDeclaredPeriod(iso) {
  return (state.cycle.periodDays || []).includes(iso);
}
function cycleDayOf(iso) {
  const c = cycleParams();
  const diff = diffDays(c.start, iso);
  return (((diff % c.len) + c.len) % c.len) + 1;
}
function cycleStartOf(iso) {
  const c = cycleParams();
  const diff = diffDays(c.start, iso);
  const idx = Math.floor(diff / c.len);
  return addDaysISO(c.start, idx * c.len);
}
function ovulationOf(iso) {
  const c = cycleParams();
  return addDaysISO(cycleStartOf(iso), c.len - 15);
}
function isPredictedPeriod(iso) {
  const c = cycleParams();
  const diff = diffDays(cycleStartOf(iso), iso);
  return diff >= 0 && diff < c.pLen;
}
function isOvulationDay(iso) {
  return iso === ovulationOf(iso);
}
function isFertileDay(iso) {
  const d = diffDays(ovulationOf(iso), iso);
  return d >= -5 && d <= 2;
}

function logFor(iso) {
  if (!state.cycle.logs[iso]) state.cycle.logs[iso] = { symptoms: [], mood: [], discharge: "" };
  return state.cycle.logs[iso];
}

/* =====================================================================
   RENDUS
   ===================================================================== */
function renderAll() {
  renderTopKPIs();
  renderDashboard();
  renderTodoView();
  renderPomodoroView();
  renderRoutine();
  renderCalendar();
  renderEventsList();
  renderCycleView();
  document.getElementById("inputWakeTime").value = state.wakeTime;
  document.getElementById("selectMelody").value = state.melody;
  document.getElementById("sidebarVitalText").textContent = state.vitalMode ? "Minimum Vital" : "Complet";
  document.getElementById("topVitalLabel").textContent = state.vitalMode ? "Vital ON" : "Min. Vital";
  document.getElementById("btnTopVital").classList.toggle("bg-[#F7DA72]", state.vitalMode);
  document.getElementById("btnVitalRoutine").classList.toggle("bg-[#F7DA72]", state.vitalMode);
  document.getElementById("btnVitalTodo").classList.toggle("bg-[#F7DA72]", state.vitalMode);
}

function renderTopKPIs() {
  const goal = state.vitalMode ? 1000 : 1500;
  document.getElementById("cardWaterVal").textContent = `${state.waterMl} ml`;
  document.getElementById("cardWaterGoal").textContent = `/ ${goal} ml`;
  document.getElementById("cardWakeTime").textContent = state.wakeTime;

  const barsWrap = document.getElementById("waterBarsContainer");
  barsWrap.innerHTML = "";
  const barCount = state.vitalMode ? 5 : 7;
  for (let i = 0; i < barCount; i++) {
    const filled = state.waterMl >= (i + 1) * 200;
    const col = document.createElement("div");
    col.className = "water-bar-col";
    col.innerHTML = `<div class="water-bar-track"><div class="water-bar-fill" style="height:${filled ? 90 : 12}%;"></div></div>`;
    col.onclick = () => { state.waterMl = (i + 1) * 200; saveState(); playMelody("drop"); renderTopKPIs(); };
    barsWrap.appendChild(col);
  }

  const visible = state.vitalMode ? state.routine.filter(t => t.vital) : state.routine;
  const done = visible.filter(t => state.checkedTasks[t.id]).length;
  document.getElementById("oliveDone").textContent = done;
  document.getElementById("oliveLeft").textContent = visible.length - done;
  document.getElementById("dashSummaryText").textContent = `${done}/${visible.length} tâches validées • ${state.events.length} RDV`;
}

function renderDashboard() {
  const info = getCycleInfo();
  document.getElementById("cardCycleBadge").textContent = `J${info.dayOfCycle}`;
  document.getElementById("lavPhase").textContent = info.phase;
  document.getElementById("dashNextPeriodPill").textContent = `Règles : ${info.nextStr}`;
  document.getElementById("dashCycleAdvice").textContent = info.advice;

  const wrap = document.getElementById("dashTasksList");
  wrap.innerHTML = "";
  const list = (state.vitalMode ? state.routine.filter(t => t.vital) : state.routine)
    .filter(t => (activeFilter === "all" || activeFilter === t.cat))
    .filter(t => t.title.toLowerCase().includes(searchQuery))
    .slice(0, 5);

  list.forEach(t => {
    const isDone = !!state.checkedTasks[t.id];
    const row = document.createElement("button");
    row.className = `w-full flex items-center justify-between gap-3 p-3 rounded-2xl border border-[#E5DFD5] bg-white/80 text-left transition ${isDone ? "opacity-55 line-through" : ""}`;
    row.innerHTML = `
      <div class="flex items-center gap-3 min-w-0">
        <span class="w-9 h-9 rounded-full ${CATEGORIES[t.cat]?.bg || "bg-[#F3EFE8]"} flex items-center justify-center shrink-0">${t.icon || "•"}</span>
        <div class="min-w-0">
          <div class="text-xs font-bold truncate">${t.title}</div>
          <div class="text-[11px] text-[#6C6A65] truncate">${t.desc || ""}</div>
        </div>
      </div>
      <span class="px-2.5 py-1 rounded-full bg-[#FAF6F0] border border-[#E5DFD5] text-[10px] font-mono font-bold shrink-0">${addMinutes(state.wakeTime, t.offset)}</span>
    `;
    row.onclick = () => toggleTask(t);
    wrap.appendChild(row);
  });
}
function rappelsDuJour() {
  const maintenant = new Date();
  const jourSemaine = maintenant.toLocaleDateString("fr-FR", { weekday: "long" }).toLowerCase();
  const jourDuMois = maintenant.getDate();
  const dernierJour = new Date(maintenant.getFullYear(), maintenant.getMonth() + 1, 0).getDate();

  const hebdo = state.weekly
    .filter(w => (w.day || "").trim().toLowerCase() === jourSemaine)
    .map(w => ({ kind: "hebdo", id: w.id, titre: w.title, sous: "Rappel hebdomadaire" }));

  const mensuel = state.monthly
    .filter(m => {
      const j = Number(m.jour) || 1;
      return j === jourDuMois || (j > dernierJour && jourDuMois === dernierJour);
    })
    .map(m => ({ kind: "mensuel", id: m.id, titre: m.title, sous: `Rappel mensuel · ${m.freq}` }));

  return [...hebdo, ...mensuel];
}

function renderRoutine() {
  const wrap = document.getElementById("routineFullList");
  wrap.innerHTML = "";
  rappelsDuJour().forEach(r => {
    const row = document.createElement("div");
    row.className = "flex items-center gap-3 p-3.5 rounded-2xl border border-[#A8BC6E] bg-[#B5C97B]/45";
    row.innerHTML = `
      <span class="w-6 h-6 rounded-full bg-white flex items-center justify-center text-xs shrink-0">${r.kind === "hebdo" ? "🗓️" : "📅"}</span>
      <div class="flex-1 min-w-0">
        <div class="text-sm font-bold truncate">${r.titre}</div>
        <div class="text-xs text-[#6C6A65]">${r.sous}</div>
      </div>
      <span class="px-2 py-0.5 rounded-full bg-white text-[10px] font-bold shrink-0">${r.kind === "hebdo" ? "Hebdo" : "Mensuel"}</span>
    `;
    wrap.appendChild(row);
  });

  const tasks = (state.vitalMode ? state.routine.filter(t => t.vital) : state.routine)
    .map(t => ({ kind: "task", time: addMinutes(state.wakeTime, t.offset), ref: t }));
  const evts = state.events.filter(e => e.date === todayISO)
    .map(e => ({ kind: "event", time: e.time, ref: e }));
  const merged = [...tasks, ...evts].sort((a, b) => a.time.localeCompare(b.time));

  merged.forEach(item => {
    if (item.kind === "event") {
      const e = item.ref;
      const row = document.createElement("div");
      row.className = "flex items-center gap-3 p-3.5 rounded-2xl border border-[#EBB2D3] bg-[#F5B7DC]/45";
      row.innerHTML = `
        <span class="px-2.5 py-1 rounded-xl bg-white text-xs font-mono font-bold shrink-0">${e.time}</span>
        <span class="w-6 h-6 rounded-full bg-white flex items-center justify-center text-xs shrink-0">📌</span>
        <div class="flex-1 min-w-0">
          <div class="text-sm font-bold truncate">${e.title}</div>
          <div class="text-xs text-[#6C6A65]">${e.category} · RDV du calendrier</div>
        </div>
        <button class="ev-del w-8 h-8 rounded-full bg-white text-xs font-bold shrink-0" title="Supprimer">✕</button>
      `;
      row.querySelector(".ev-del").onclick = () => {
        state.events = state.events.filter(x => x.id !== e.id);
        saveState(); renderAll();
      };
      wrap.appendChild(row);
      return;
    }

    const t = item.ref;
    const isDone = !!state.checkedTasks[t.id];
    const row = document.createElement("div");
    row.className = `flex items-center gap-3 p-3.5 rounded-2xl border border-[#E5DFD5] bg-[#F3EFE8] transition ${isDone ? "opacity-55" : ""}`;
    row.innerHTML = `
      <button class="rt-time px-2.5 py-1 rounded-xl bg-white text-xs font-mono font-bold shrink-0" title="Modifier l'heure">${item.time}</button>
      <button class="rt-check w-6 h-6 rounded-full border-2 border-[#1A1A1E] flex items-center justify-center text-xs font-bold shrink-0 ${isDone ? "bg-[#1A1A1E] text-white" : ""}">${isDone ? "✓" : ""}</button>
      <div class="flex-1 min-w-0">
        <div class="text-sm font-bold ${isDone ? "line-through" : ""}">${t.icon || ""} ${t.title}</div>
        <div class="text-xs text-[#6C6A65]">${t.desc || ""} <span class="opacity-70">· ${CATEGORIES[t.cat]?.label || t.cat}</span></div>
      </div>
      ${t.vital ? '<span class="px-2 py-0.5 rounded-full bg-[#F7DA72] text-[10px] font-bold shrink-0">Vital</span>' : ""}
      <button class="rt-edit w-8 h-8 rounded-full bg-white text-xs font-bold shrink-0" title="Modifier">✏️</button>
      <button class="rt-del w-8 h-8 rounded-full bg-white text-xs font-bold shrink-0" title="Supprimer">✕</button>
    `;
    row.querySelector(".rt-time").onclick = () => openRoutineModal(t);
    row.querySelector(".rt-check").onclick = () => toggleTask(t);
    row.querySelector(".rt-edit").onclick = () => openRoutineModal(t);
    row.querySelector(".rt-del").onclick = () => {
      if (!confirm(`Supprimer « ${t.title} » ?`)) return;
      state.routine = state.routine.filter(x => x.id !== t.id);
      delete state.checkedTasks[t.id];
      saveState();
      renderAll();
    };
    wrap.appendChild(row);
  });

  const wWrap = document.getElementById("weeklyList");
  wWrap.innerHTML = "";
  state.weekly.forEach(w => {
    const li = document.createElement("div");
    li.className = "flex items-start gap-2 text-xs";
    li.innerHTML = `
      <span class="flex-1"><strong>${w.day} :</strong> ${w.title}</span>
      <button class="wk-edit px-2 py-0.5 rounded-full bg-white text-[10px] font-bold">✏️</button>
      <button class="wk-del px-2 py-0.5 rounded-full bg-white text-[10px] font-bold">✕</button>
    `;
    li.querySelector(".wk-edit").onclick = () => {
      const day = prompt("Jour (ex: Mercredi)", w.day); if (day === null) return;
      const title = prompt("Rappel", w.title); if (title === null) return;
      w.day = day.trim() || w.day; w.title = title.trim() || w.title;
      saveState(); renderRoutine();
    };
    li.querySelector(".wk-del").onclick = () => {
      if (!confirm("Supprimer ce rappel ?")) return;
      state.weekly = state.weekly.filter(x => x.id !== w.id);
      saveState(); renderRoutine();
    };
    wWrap.appendChild(li);
  });

  const mWrap = document.getElementById("monthlyList");
  mWrap.innerHTML = "";
  state.monthly.forEach(m => {
    const li = document.createElement("div");
    li.className = "flex items-start gap-2 text-xs";
    li.innerHTML = `
      <span class="flex-1"><strong>${m.freq} :</strong> ${m.title}</span>
      <button class="mo-edit px-2 py-0.5 rounded-full bg-white text-[10px] font-bold">✏️</button>
      <button class="mo-del px-2 py-0.5 rounded-full bg-white text-[10px] font-bold">✕</button>
    `;
       li.querySelector(".mo-edit").onclick = () => {
      const freq = prompt("Fréquence (ex: 1x / mois)", m.freq); if (freq === null) return;
      const jour = prompt("Jour du mois (1 à 31)", String(m.jour || 1)); if (jour === null) return;
      const title = prompt("Rappel", m.title); if (title === null) return;
      m.freq = freq.trim() || m.freq;
      m.jour = Math.min(31, Math.max(1, Number(jour) || 1));
      m.title = title.trim() || m.title;
      saveState(); renderRoutine();
    };
    li.querySelector(".mo-del").onclick = () => {
      if (!confirm("Supprimer ce rappel ?")) return;
      state.monthly = state.monthly.filter(x => x.id !== m.id);
      saveState(); renderRoutine();
    };
    mWrap.appendChild(li);
  });
}

function toggleTask(t) {
  const next = !state.checkedTasks[t.id];
  state.checkedTasks[t.id] = next;
  if (t.water > 0) state.waterMl = Math.max(0, next ? state.waterMl + t.water : state.waterMl - t.water);
  saveState();
  renderAll();
}

function renderCalendar() {
  const firstDay = new Date(calYear, calMonth, 1);
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const monthName = firstDay.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  document.getElementById("calMonthBadge").textContent = monthName;

  const grid = document.getElementById("miniCalGrid");
  grid.innerHTML = "";
  const startIdx = (firstDay.getDay() + 6) % 7;
  for (let i = 0; i < startIdx; i++) grid.appendChild(document.createElement("div"));

   const monthPrefix = `${calYear}-${String(calMonth + 1).padStart(2, "0")}`;
  const todayDay = todayISO.startsWith(monthPrefix) ? Number(todayISO.slice(8, 10)) : -1;
  const todayWeekStart = todayDay > 0 ? todayDay - ((startIdx + todayDay - 1) % 7) : -1;

  for (let d = 1; d <= daysInMonth; d++) {
    if (d === todayWeekStart) {
      const lbl = document.createElement("div");
      lbl.className = "cal-today-label";
      lbl.textContent = "AUJOURD'HUI";
      grid.appendChild(lbl);
    }
    const iso = `${monthPrefix}-${String(d).padStart(2, "0")}`;
    const hasEvt = state.events.some(e => e.date === iso);
    const decl = isDeclaredPeriod(iso);
    const pred = !decl && isPredictedPeriod(iso);
    const ovu = isOvulationDay(iso);
    const fertile = !ovu && !decl && isFertileDay(iso);
    const cell = document.createElement("button");
    cell.className = [
      "cal-cell",
      iso === selectedDate ? "selected" : "",
      iso === todayISO ? "is-today" : "",
      decl ? "is-period-decl" : "",
      pred ? "is-period-pred" : "",
      ovu ? "is-ovu" : "",
      fertile ? "is-fertile" : ""
    ].filter(Boolean).join(" ");
    cell.innerHTML = `<span>${d}</span>${(decl || ovu) ? `<span class="cal-badge">${cycleDayOf(iso)}</span>` : ""}${hasEvt ? '<div class="cal-dots"><span class="cal-dot bg-[#1A1A1E]"></span></div>' : ""}`;
    cell.onclick = () => { selectedDate = iso; renderCalendar(); };
    grid.appendChild(cell);
  }

  const dObj = new Date(selectedDate + "T00:00:00");
  document.getElementById("selectedDateHeading").textContent =
    selectedDate === todayISO ? "Aujourd'hui" : dObj.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });

  const tl = document.getElementById("rightTimeline");
  tl.innerHTML = "";
  const dayEvents = state.events.filter(e => e.date === selectedDate).sort((a, b) => a.time.localeCompare(b.time));
  const routinePreview = selectedDate === todayISO
    ? state.routine.slice(0, 6).map(t => ({
        time: addMinutes(state.wakeTime, t.offset), title: t.title, sub: t.desc || "",
        bg: CATEGORIES[t.cat]?.bg || "bg-[#F3EFE8]", icon: t.icon || "•", id: t.id, isTask: true
      }))
    : [];

  const merged = [
    ...dayEvents.map(e => ({ time: e.time, title: e.title, sub: e.category, bg: "bg-[#F5B7DC]/60", icon: "📌", id: e.id, isEvent: true })),
    ...routinePreview
  ].sort((a, b) => a.time.localeCompare(b.time));

  if (merged.length === 0) {
    tl.innerHTML = `<div class="text-xs text-[#6C6A65] text-center py-6 bg-white/50 rounded-2xl">Aucun RDV prévu ce jour.</div>`;
    return;
  }

  merged.forEach(item => {
    const card = document.createElement("div");
    card.className = `flex items-center gap-3 p-3 rounded-2xl ${item.bg} border border-black/5`;
    card.innerHTML = `
      <div class="text-[11px] font-mono font-bold w-11 shrink-0">${item.time}</div>
      <div class="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-sm shrink-0">${item.icon}</div>
      <div class="flex-1 min-w-0">
        <div class="text-xs font-bold truncate">${item.title}</div>
        <div class="text-[10px] opacity-75 truncate">${item.sub}</div>
      </div>
      ${item.isEvent ? `<button class="text-xs opacity-60 hover:opacity-100" title="Supprimer">✕</button>` : ""}
    `;
    if (item.isEvent) {
      card.querySelector("button").onclick = () => {
        state.events = state.events.filter(ev => ev.id !== item.id);
        saveState(); renderAll();
      };
    }
    tl.appendChild(card);
  });
}

function renderEventsList() {
  const wrap = document.getElementById("allEventsList");
  wrap.innerHTML = "";
  const sorted = [...state.events]
    .filter(e => e.title.toLowerCase().includes(searchQuery))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  if (sorted.length === 0) {
    wrap.innerHTML = `<div class="text-xs text-[#6C6A65] text-center py-8 bg-white/60 rounded-2xl">Aucun rendez-vous enregistré.</div>`;
    return;
  }
  sorted.forEach(ev => {
    const row = document.createElement("div");
    row.className = "flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white border border-[#E5DFD5]";
    row.innerHTML = `
      <div>
        <div class="text-sm font-bold">${ev.title}</div>
        <div class="text-xs text-[#6C6A65]">${ev.date} à ${ev.time} • <span class="font-semibold text-[#1A1A1E]">${ev.category}</span></div>
      </div>
      <button class="px-3 py-1.5 rounded-full bg-[#F3EFE8] text-xs font-bold hover:bg-[#E5DFD5]">Supprimer</button>
    `;
    row.querySelector("button").onclick = () => {
      state.events = state.events.filter(x => x.id !== ev.id);
      saveState(); renderAll();
    };
    wrap.appendChild(row);
  });
}

function renderCycleView() {
  const info = getCycleInfo();
  document.getElementById("cyclePhaseTitle").textContent = `Phase ${info.phase}`;
  document.getElementById("cycleNextPeriodText").textContent = `Prochaines règles estimées : ${info.nextStr} (dans ${info.daysUntilNext} j)`;
  document.getElementById("cycleDayNumber").textContent = `J${info.dayOfCycle}`;
  document.getElementById("cycleProgressBar").style.width = `${Math.min(100, Math.round((info.dayOfCycle / info.len) * 100))}%`;
  document.getElementById("cycleAdviceFull").textContent = info.advice;

  document.getElementById("inputLastPeriod").value = state.cycle.lastPeriod;
  document.getElementById("inputCycleLen").value = state.cycle.cycleLength;
  document.getElementById("inputPeriodLen").value = state.cycle.periodLength;

  const log = logFor(todayISO);

  const sGrid = document.getElementById("symptomsGrid");
  sGrid.innerHTML = "";
  SYMPTOMS_LIST.forEach(sym => {
    const active = log.symptoms.includes(sym);
    const btn = document.createElement("button");
    btn.className = `chip ${active ? "on" : ""}`;
    btn.textContent = sym;
    btn.onclick = () => {
      if (sym === "Tout va bien") {
        log.symptoms = active ? [] : ["Tout va bien"];
      } else {
        log.symptoms = log.symptoms.filter(s => s !== "Tout va bien");
        log.symptoms = active ? log.symptoms.filter(s => s !== sym) : [...log.symptoms, sym];
      }
      saveState(); renderCycleView();
    };
    sGrid.appendChild(btn);
  });

  const mGrid = document.getElementById("moodGrid");
  mGrid.innerHTML = "";
  MOOD_LIST.forEach(m => {
    const active = log.mood.includes(m);
    const btn = document.createElement("button");
    btn.className = `chip mood ${active ? "on" : ""}`;
    btn.textContent = m;
    btn.onclick = () => {
      log.mood = active ? log.mood.filter(x => x !== m) : [...log.mood, m];
      saveState(); renderCycleView();
    };
    mGrid.appendChild(btn);
  });

  const dGrid = document.getElementById("dischargeGrid");
  dGrid.innerHTML = "";
  DISCHARGE_LIST.forEach(d => {
    const active = log.discharge === d;
    const btn = document.createElement("button");
    btn.className = `chip discharge ${active ? "on" : ""}`;
    btn.textContent = d;
    btn.onclick = () => {
      log.discharge = active ? "" : d;
      saveState(); renderCycleView();
    };
    dGrid.appendChild(btn);
  });
}

/* =====================================================================
   À FAIRE & POMODORO
   ===================================================================== */
const PRIORITY_RANK = { high: 0, med: 1, low: 2 };
const PRIORITY_LABEL = { high: "Haute", med: "Moyenne", low: "Basse" };
const PRIORITY_CLASS = { high: "p-high", med: "p-med", low: "p-low" };

function renderTodoView() {
  const container = document.getElementById("todoListContainer");
  container.innerHTML = "";

  const base = state.vitalMode ? state.todos.filter(t => t.vital || t.priority === "high") : state.todos;
  const filtered = base.filter(t => {
    if (todoFilter === "done") return t.done;
    if (todoFilter === "all") return true;
    return !t.done && t.priority === todoFilter;
  }).filter(t => t.title.toLowerCase().includes(searchQuery) || t.category.toLowerCase().includes(searchQuery));

  const remaining = state.todos.filter(t => !t.done).length;
  document.getElementById("todoStatsText").textContent = `${remaining} restante(s) • ${filtered.length} affichée(s)`;

  if (filtered.length === 0) {
    container.innerHTML = `<div class="text-xs text-[#6C6A65] text-center py-8 bg-[#F3EFE8] rounded-2xl border border-[#E5DFD5]">Aucune tâche dans ce filtre.</div>`;
    return;
  }

  filtered.forEach(todo => {
    const realIdx = state.todos.findIndex(x => x.id === todo.id);
    const card = document.createElement("div");
    card.className = `todo-card p-3.5 flex flex-wrap sm:flex-nowrap items-center gap-3 ${todo.done ? "opacity-60" : ""}`;
    card.draggable = true;

    card.addEventListener("dragstart", () => { draggedTodoId = todo.id; card.classList.add("dragging"); });
    card.addEventListener("dragend", () => { draggedTodoId = null; card.classList.remove("dragging"); });
    card.addEventListener("dragover", e => e.preventDefault());
    card.addEventListener("drop", e => {
      e.preventDefault();
      if (!draggedTodoId || draggedTodoId === todo.id) return;
      const fromIdx = state.todos.findIndex(x => x.id === draggedTodoId);
      const toIdx = state.todos.findIndex(x => x.id === todo.id);
      if (fromIdx < 0 || toIdx < 0) return;
      const [moved] = state.todos.splice(fromIdx, 1);
      state.todos.splice(toIdx, 0, moved);
      saveState(); renderTodoView();
    });

    card.innerHTML = `
      <span class="cursor-grab text-[#8E8980] select-none text-sm" title="Glisser pour trier">⋮⋮</span>
      <button class="todo-check w-6 h-6 rounded-full border-2 border-[#1A1A1E] flex items-center justify-center text-xs font-bold shrink-0 ${todo.done ? "bg-[#1A1A1E] text-white" : ""}">${todo.done ? "✓" : ""}</button>
      <div class="flex-1 min-w-0">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-sm font-bold ${todo.done ? "line-through text-[#6C6A65]" : ""}">${todo.title}</span>
          <span class="priority-badge ${PRIORITY_CLASS[todo.priority]}">${PRIORITY_LABEL[todo.priority]}</span>
          <span class="px-2 py-0.5 rounded-full bg-[#F3EFE8] text-[10px] font-bold text-[#6C6A65]">${todo.category}</span>
          <span class="text-[11px] font-mono font-semibold text-[#6C6A65]">${todo.duration} min</span>
        </div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button class="todo-pomo px-3 py-1.5 rounded-full bg-[#B9CCF2] text-[#1A1A1E] text-[11px] font-extrabold hover:opacity-90" title="Lancer en Pomodoro">⏱ Focus</button>
        <button class="todo-edit w-8 h-8 rounded-full bg-[#F3EFE8] text-xs font-bold hover:bg-[#E5DFD5]" title="Modifier">✏️</button>
        <button class="todo-up w-8 h-8 rounded-full bg-[#F3EFE8] text-xs font-bold hover:bg-[#E5DFD5]" title="Monter">↑</button>
        <button class="todo-down w-8 h-8 rounded-full bg-[#F3EFE8] text-xs font-bold hover:bg-[#E5DFD5]" title="Descendre">↓</button>
        <button class="todo-del w-8 h-8 rounded-full bg-[#F3EFE8] text-xs font-bold hover:bg-[#F5B7DC]" title="Supprimer">✕</button>
      </div>
    `;

    card.querySelector(".todo-check").onclick = () => { todo.done = !todo.done; saveState(); renderTodoView(); renderPomodoroView(); };
    card.querySelector(".todo-pomo").onclick = () => {
      state.pomodoro.activeTodoId = todo.id;
      state.pomodoro.mode = "focus";
      state.pomodoro.remainingSec = state.pomodoro.focusMin * 60;
      state.pomodoro.running = true;
      state.pomodoro.endsAt = null;
      saveState();
      switchTab("pomodoro");
      renderPomodoroView();
      showNotif("⏱ Pomodoro lancé", todo.title, "⏱", true);
    };
    card.querySelector(".todo-edit").onclick = () => {
      const title = prompt("Titre de la tâche", todo.title); if (title === null) return;
      const duration = prompt("Durée en minutes", todo.duration); if (duration === null) return;
      todo.title = title.trim() || todo.title;
      todo.duration = Math.max(1, Number(duration) || todo.duration);
      saveState(); renderTodoView();
    };
    card.querySelector(".todo-up").onclick = () => {
      if (realIdx <= 0) return;
      [state.todos[realIdx - 1], state.todos[realIdx]] = [state.todos[realIdx], state.todos[realIdx - 1]];
      saveState(); renderTodoView();
    };
    card.querySelector(".todo-down").onclick = () => {
      if (realIdx < 0 || realIdx >= state.todos.length - 1) return;
      [state.todos[realIdx + 1], state.todos[realIdx]] = [state.todos[realIdx], state.todos[realIdx + 1]];
      saveState(); renderTodoView();
    };
    card.querySelector(".todo-del").onclick = () => {
      state.todos = state.todos.filter(x => x.id !== todo.id);
      if (state.pomodoro.activeTodoId === todo.id) state.pomodoro.activeTodoId = null;
      saveState(); renderTodoView(); renderPomodoroView();
    };

    container.appendChild(card);
  });
}

function renderPomodoroView() {
  const p = state.pomodoro;
  const totalSec = (p.mode === "focus" ? p.focusMin : p.breakMin) * 60;
  const rem = Math.max(0, Math.min(totalSec, p.remainingSec));
  const mm = String(Math.floor(rem / 60)).padStart(2, "0");
  const ss = String(rem % 60).padStart(2, "0");

  document.getElementById("pomoTimeDisplay").textContent = `${mm}:${ss}`;
  document.getElementById("pomoModeLabel").textContent = p.mode === "focus" ? "Focus" : "Pause douce";
  document.getElementById("pomoCyclesDisplay").textContent = `${p.cycles} cycle(s) complété(s)`;

  const activeTask = state.todos.find(t => t.id === p.activeTodoId);
  document.getElementById("pomoActiveTaskLabel").textContent = activeTask ? activeTask.title : "Aucune tâche liée";

  const circ = 2 * Math.PI * 92;
  const ratio = totalSec > 0 ? rem / totalSec : 0;
  const ring = document.getElementById("pomoRingProgress");
  ring.style.strokeDasharray = circ.toFixed(2);
  ring.style.strokeDashoffset = (circ * (1 - ratio)).toFixed(2);
  ring.style.stroke = p.mode === "focus" ? "#1A1A1E" : "#5A7A2E";

  document.querySelectorAll(".preset-btn").forEach(btn => {
    const [f, b] = btn.dataset.preset.split(",").map(Number);
    btn.classList.toggle("active", p.focusMin === f && p.breakMin === b);
  });

  const picker = document.getElementById("pomoTaskPicker");
  picker.innerHTML = "";
  const openTodos = state.todos.filter(t => !t.done);
  if (openTodos.length === 0) {
    picker.innerHTML = `<div class="text-xs text-[#6C6A65] py-4 text-center">Toutes les tâches sont terminées !</div>`;
    return;
  }
  openTodos.forEach(t => {
    const selected = t.id === p.activeTodoId;
    const btn = document.createElement("button");
    btn.className = `w-full flex items-center justify-between gap-2 p-3 rounded-xl border text-left transition ${selected ? "bg-[#1A1A1E] text-white border-[#1A1A1E]" : "bg-white text-[#1A1A1E] border-[#DDD6CB]"}`;
    btn.innerHTML = `<span class="text-xs font-bold truncate">${t.title}</span><span class="priority-badge ${PRIORITY_CLASS[t.priority]} shrink-0">${t.duration}m</span>`;
    btn.onclick = () => { p.activeTodoId = t.id; saveState(); renderPomodoroView(); };
    picker.appendChild(btn);
  });
}

function advancePomodoroSession() {
  const p = state.pomodoro;
  p.running = false;
  if (p.mode === "focus") {
    p.cycles += 1; p.mode = "break"; p.remainingSec = p.breakMin * 60;
    showNotif("☕ Session terminée !", `Pause douce de ${p.breakMin} min.`, "☕", true);
  } else {
    p.mode = "focus"; p.remainingSec = p.focusMin * 60;
    showNotif("⏱ Pause finie", `Prête pour un bloc de ${p.focusMin} min ?`, "⏱", true);
  }
  saveState(); renderPomodoroView();
}

/* =====================================================================
   NAVIGATION & ÉVÉNEMENTS
   ===================================================================== */
function switchTab(tab) {
  document.querySelectorAll(".view-section").forEach(v => v.classList.toggle("active", v.id === "view-" + tab));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  document.querySelectorAll(".mobile-nav").forEach(b => {
    b.classList.toggle("text-[#F5B7DC]", b.dataset.tab === tab);
    b.classList.toggle("text-[#9A99A1]", b.dataset.tab !== tab);
  });
}

const $ = id => document.getElementById(id);

document.querySelectorAll(".nav-btn, .mobile-nav").forEach(b => b.addEventListener("click", () => switchTab(b.dataset.tab)));
$("btnGoRoutine").onclick = () => switchTab("routine");
$("btnGoCycle").onclick = () => switchTab("cycle");

document.querySelectorAll("[data-filter]").forEach(p => {
  p.addEventListener("click", () => {
    activeFilter = p.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(x => x.classList.toggle("active", x === p));
    renderDashboard();
  });
});

$("searchInput").addEventListener("input", e => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderDashboard(); renderEventsList();
});

$("btnAddWaterQuick").onclick = () => { state.waterMl += 200; saveState(); playMelody("drop"); renderTopKPIs(); };

const toggleVital = () => { state.vitalMode = !state.vitalMode; saveState(); renderAll(); };
$("btnTopVital").onclick = toggleVital;
$("btnVitalRoutine").onclick = toggleVital;
$("btnVitalTodo").onclick = toggleVital;

$("todoAddForm").addEventListener("submit", e => {
  e.preventDefault();
  const title = $("todoTitleInput").value.trim();
  if (!title) return;
  const duration = Math.max(1, Number($("todoDurationInput").value) || 15);
  const category = $("todoCategoryInput").value;
  const priority = $("todoPriorityInput").value;
  state.todos.unshift({ id: "t-" + Date.now(), title, duration, category, priority, vital: priority === "high", done: false });
  $("todoTitleInput").value = "";
  saveState(); renderTodoView(); renderPomodoroView();
  showNotif("✓ Tâche ajoutée", `${title} (${PRIORITY_LABEL[priority]})`, "✓", false);
});

$("btnSortByPriority").onclick = () => {
  state.todos.sort((a, b) => Number(a.done) - Number(b.done) || PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]);
  saveState(); renderTodoView();
  showNotif("↕ Tri appliqué", "Tâches classées par priorité.", "↕", false);
};

document.querySelectorAll("[data-todo-filter]").forEach(btn => {
  btn.addEventListener("click", () => {
    todoFilter = btn.dataset.todoFilter;
    document.querySelectorAll("[data-todo-filter]").forEach(x => x.classList.toggle("active", x === btn));
    renderTodoView();
  });
});

document.querySelectorAll(".preset-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const [f, b] = btn.dataset.preset.split(",").map(Number);
    state.pomodoro.focusMin = f;
    state.pomodoro.breakMin = b;
    state.pomodoro.mode = "focus";
    state.pomodoro.remainingSec = f * 60;
    state.pomodoro.running = false;
    saveState(); renderPomodoroView();
  });
});

$("btnPomoStart").onclick = () => { getAudioCtx(); state.pomodoro.running = true; saveState(); renderPomodoroView(); };
$("btnPomoPause").onclick = () => { state.pomodoro.running = false; saveState(); renderPomodoroView(); };
$("btnPomoReset").onclick = () => {
  const p = state.pomodoro;
  p.running = false;
  p.remainingSec = (p.mode === "focus" ? p.focusMin : p.breakMin) * 60;
  saveState(); renderPomodoroView();
};
$("btnPomoNext").onclick = advancePomodoroSession;

/* MODALE RDV */
const modal = $("eventModal");
["btnOpenModalTop", "btnOpenModalCal", "btnOpenModalRight"].forEach(id => {
  $(id).onclick = () => { $("evtDate").value = selectedDate; modal.classList.add("open"); };
});
$("btnCloseModal").onclick = () => modal.classList.remove("open");
$("eventForm").addEventListener("submit", e => {
  e.preventDefault();
  state.events.push({ id: "e-" + Date.now(), title: $("evtTitle").value.trim(), date: $("evtDate").value, time: $("evtTime").value, category: $("evtCategory").value });
  saveState();
  $("evtTitle").value = "";
  modal.classList.remove("open");
  renderAll();
});

/* MODALE ACTIVITÉ ROUTINE */
const routineModal = $("routineModal");
function openRoutineModal(task) {
  $("routineModalTitle").textContent = task ? "Modifier l'activité" : "Ajouter une activité";
  $("rtId").value = task ? task.id : "";
  $("rtIcon").value = task ? (task.icon || "") : "";
  $("rtTitle").value = task ? task.title : "";
  $("rtDesc").value = task ? (task.desc || "") : "";
  $("rtTime").value = task ? addMinutes(state.wakeTime, task.offset) : state.wakeTime;
  $("rtCat").value = task ? task.cat : "eau";
  $("rtWater").value = task ? (task.water || 0) : 0;
  $("rtVital").checked = task ? !!task.vital : false;
  routineModal.classList.add("open");
}
$("btnAddRoutine").onclick = () => openRoutineModal(null);
$("btnCloseRoutineModal").onclick = () => routineModal.classList.remove("open");
$("routineForm").addEventListener("submit", e => {
  e.preventDefault();
  const id = $("rtId").value;
  const data = {
    icon: $("rtIcon").value.trim(),
    title: $("rtTitle").value.trim(),
    desc: $("rtDesc").value.trim(),
    offset: timeToOffset($("rtTime").value || state.wakeTime, state.wakeTime),
    cat: $("rtCat").value,
    water: Math.max(0, Number($("rtWater").value) || 0),
    vital: $("rtVital").checked
  };
  if (!data.title) return;
  if (id) {
    const t = state.routine.find(x => x.id === id);
    if (t) Object.assign(t, data);
  } else {
    state.routine.push({ id: "r-" + Date.now(), ...data });
  }
  state.routine.sort((a, b) => a.offset - b.offset);
  saveState();
  routineModal.classList.remove("open");
  renderAll();
});

/* HEBDO / MENSUEL — ajout */
$("btnAddWeekly").onclick = () => {
  const day = prompt("Jour (ex: Mercredi)"); if (day === null) return;
  const title = prompt("Rappel"); if (title === null) return;
  if (!title.trim()) return;
  state.weekly.push({ id: "w-" + Date.now(), day: day.trim() || "—", title: title.trim() });
  saveState(); renderRoutine();
};
$("btnAddMonthly").onclick = () => {
  const freq = prompt("Fréquence (ex: 1x / mois)"); if (freq === null) return;
  const jour = prompt("Jour du mois (1 à 31)", String(new Date().getDate())); if (jour === null) return;
  const title = prompt("Rappel"); if (title === null) return;
  if (!title.trim()) return;
  state.monthly.push({ id: "m-" + Date.now(), freq: freq.trim() || "—", jour: Math.min(31, Math.max(1, Number(jour) || 1)), title: title.trim() });
  saveState(); renderRoutine();
};

$("inputWakeTime").onchange = e => { if (e.target.value) { state.wakeTime = e.target.value; saveState(); renderAll(); } };
$("btnResetRoutine").onclick = () => { state.checkedTasks = {}; state.waterMl = 0; saveState(); renderAll(); };
$("inputLastPeriod").onchange = e => { if (e.target.value) { state.cycle.lastPeriod = e.target.value; saveState(); renderAll(); } };
$("inputCycleLen").onchange = e => { state.cycle.cycleLength = Number(e.target.value) || 28; saveState(); renderAll(); };
$("inputPeriodLen").onchange = e => { state.cycle.periodLength = Number(e.target.value) || 5; saveState(); renderAll(); };
$("selectMelody").onchange = e => { state.melody = e.target.value; saveState(); playMelody(); };
$("btnQuickNotif").onclick = $("btnTestSoundNotif").onclick = () => showNotif("🎵 Musique", "Voici ta petite musique.", "🎵");
$("islandClose").onclick = () => $("dynamicIsland").classList.remove("show");
$("prevMonthBtn").onclick = () => { if (--calMonth < 0) { calMonth = 11; calYear--; } renderCalendar(); };
$("nextMonthBtn").onclick = () => { if (++calMonth > 11) { calMonth = 0; calYear++; } renderCalendar(); };

/* DÉCLARATION RÈGLES / OVULATION */
$("btnDeclarePeriod").onclick = async () => {
  if (!confirm("Enregistrer aujourd'hui comme premier jour de règles ?")) return;
  const precedent = state.cycle.lastPeriod;
  if (precedent && precedent !== todayISO && !state.cycle.declaredPeriods.includes(precedent)) {
    state.cycle.declaredPeriods.push(precedent);
  }
  if (!state.cycle.declaredPeriods.includes(todayISO)) state.cycle.declaredPeriods.push(todayISO);
  state.cycle.lastPeriod = todayISO;  
   for (let i = 0; i < state.cycle.periodLength; i++) {
    const j = addDaysISO(todayISO, i);
    if (!state.cycle.periodDays.includes(j)) state.cycle.periodDays.push(j);
  }
  majDureeCycle();
  saveState();
  renderAll();
  const info = getCycleInfo();
  showNotif("🩸 Règles enregistrées", `Cycle de ${state.cycle.cycleLength} j · prochaines règles ${info.nextStr}`, "🩸", false);
  await declarer("period");
};

async function declarer(type) {
  if (!pushActif()) return;
  try {
    await api("/declare", { type, date: todayISO });
    statut("enregistré ✓");
  } catch (e) {
    statut("envoi impossible (" + e.message + ")");
  }
}

/* SAUVEGARDE */
const dire = t => { $("backupStatus").textContent = t; };
$("btnBackup").onclick = async () => {
  const fichier = new File([JSON.stringify({ app: "cadre-doux", data: state })], `calendrier-${localISO()}.txt`, { type: "text/plain" });
  if (navigator.canShare && navigator.canShare({ files: [fichier] })) {
    try { await navigator.share({ files: [fichier] }); dire("Vérifie que le fichier est bien dans Fichiers."); }
    catch (e) { dire(e.name === "AbortError" ? "Sauvegarde annulée." : "Sauvegarde impossible."); }
    return;
  }
  const lien = document.createElement("a");
  lien.href = URL.createObjectURL(fichier);
  lien.download = fichier.name;
  lien.click();
  dire("Fichier téléchargé.");
};
$("btnRestore").onclick = () => $("inputRestore").click();
$("inputRestore").onchange = async e => {
  const fichier = e.target.files[0];
  e.target.value = "";
  if (!fichier) return;
  try {
    const s = JSON.parse(await fichier.text());
    const d = s.data;
    if (s.app !== "cadre-doux" || !Array.isArray(d.events) || !Array.isArray(d.todos)) throw new Error();
    if (!confirm("Remplacer les données actuelles par cette sauvegarde ?")) return;
    state = { ...defaultState, ...d, pomodoro: { ...defaultState.pomodoro, ...d.pomodoro, running: false }, cycle: { ...defaultState.cycle, ...d.cycle } };
    saveState();
    location.reload();
  } catch { dire("Ce fichier n'est pas une sauvegarde valide."); }
};

/* AUDIO iOS */
function debloquerAudio() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  if (ctx.state !== "running") ctx.resume().catch(() => {});
  const src = ctx.createBufferSource();
  src.buffer = ctx.createBuffer(1, 1, 22050);
  src.connect(ctx.destination);
  src.start(0);
}
document.addEventListener("touchend", debloquerAudio);
document.addEventListener("click", debloquerAudio);

/* =====================================================================
   NOTIFICATIONS PUSH
   ===================================================================== */
const PUSH_KEY = "cadre_doux_push";
var push = {};
try { push = JSON.parse(localStorage.getItem(PUSH_KEY)) || {}; } catch {}
var swReg = null, syncTimer = null;
const savePush = () => localStorage.setItem(PUSH_KEY, JSON.stringify(push));
function pushActif() { return !!(push && push.active); }
const statut = t => { $("notifPermStatus").textContent = "Statut : " + t; };

async function api(path, body) {
  const r = await fetch(push.url + path, {
    method: body ? "POST" : "GET",
    headers: { Authorization: "Bearer " + push.code, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    keepalive: !!body
  });
  if (!r.ok) throw new Error(r.status === 401 ? "code secret incorrect" : "erreur serveur " + r.status);
  return r.json();
}

function donneesAEnvoyer(sub) {
  const p = state.pomodoro;
  const info = getCycleInfo();
  return {
    subscription: sub,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    routine: state.routine.filter(t => !state.vitalMode || t.vital).map(t => ({
      time: addMinutes(state.wakeTime, t.offset),
      title: `${t.icon ? t.icon + " " : ""}${t.title}`,
      body: CATEGORIES[t.cat]?.label || ""
    })),
    events: state.events.filter(e => e.date >= todayISO).map(e => ({
      date: e.date, time: e.time,
      title: `📌 ${e.title}`,
      body: e.category
    })),
    pomodoro: p.running && p.endsAt
      ? { at: p.endsAt, title: p.mode === "focus" ? "☕ Session terminée" : "⏱ Pause finie", body: p.mode === "focus" ? "Pause douce." : "Prête pour un nouveau bloc ?" }
      : null,
    cycle: {
      lastPeriod: state.cycle.lastPeriod,
      cycleLength: state.cycle.cycleLength,
      periodLength: state.cycle.periodLength,
      nextPeriod: info.nextPeriodISO,
      ovulation: info.ovulationISO
    }
  };
}

async function synchroniser() {
  clearTimeout(syncTimer);
  syncTimer = null;
  if (!pushActif() || !swReg) return;
  try {
    const sub = await swReg.pushManager.getSubscription();
    if (!sub) { push.active = false; savePush(); statut("à réactiver"); return; }
    const data = donneesAEnvoyer(sub.toJSON());
    const texte = JSON.stringify(data);
    if (texte === push.dernier) return;
    await api("/sync", data);
    push.dernier = texte;
    savePush();
    statut("notifications actives ✓");
  } catch (e) { statut("synchro impossible (" + e.message + ")"); }
}
function scheduleSync() {
  if (typeof push === "undefined" || !push.active || syncTimer) return;
  syncTimer = setTimeout(synchroniser, 1000);
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") synchroniser();
});

function versOctets(b64) {
  const s = atob(b64.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(s, c => c.charCodeAt(0));
}

$("inputServerUrl").value = push.url || "";
$("inputServerCode").value = push.code || "";

$("btnSaveServer").onclick = async () => {
  const btn = $("btnSaveServer");
  let url = $("inputServerUrl").value.trim().replace(/\/+$/, "");
  const code = $("inputServerCode").value.trim();

  if (!url || !code) {
    btn.textContent = "⚠️ Remplis l'URL et le code";
    statut("URL ou code manquant");
    setTimeout(() => (btn.textContent = "Connecter"), 2500);
    return;
  }
  if (!/^https?:\/\//.test(url)) url = "https://" + url;
  btn.textContent = "⏳ Connexion...";
  btn.disabled = true;

  push = { url, code, active: false };
  try {
    push.publicKey = (await api("/key")).publicKey;
    savePush();
    btn.textContent = "✓ Connecté !";
    statut("serveur connecté ✓ Appuie maintenant sur « Activer »");
  } catch (e) {
    btn.textContent = "❌ Erreur (réessayer)";
    statut("connexion impossible (" + e.message + ")");
  } finally {
    btn.disabled = false;
  }
};

$("btnEnableNotifs").onclick = async () => {
  debloquerAudio();
  if (!swReg || !swReg.pushManager || !("Notification" in window)) {
    statut("ouvre l'appli depuis son icône sur l'écran d'accueil (iOS 16.4 minimum)");
    return;
  }
  if (!push.publicKey) { statut("connecte d'abord le serveur (étape 1)"); return; }
  try {
    await swReg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: versOctets(push.publicKey) });
    push.active = true;
    push.dernier = "";
    savePush();
    await synchroniser();
  } catch (e) {
    statut(Notification.permission === "denied" ? "refusé : Réglages iPhone > Notifications" : "activation impossible (" + e.message + ")");
  }
};

$("btnTestPush").onclick = async () => {
  if (!pushActif()) { statut("active d'abord les notifications"); return; }
  try {
    await synchroniser();
    await api("/test", {});
    statut("test envoyé : verrouille ton iPhone, il arrive dans 10 s");
  } catch (e) { statut("test impossible (" + e.message + ")"); }
};

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
  navigator.serviceWorker.ready.then(r => {
    swReg = r;
    if (pushActif()) { statut("notifications actives ✓"); synchroniser(); }
  });
  navigator.serviceWorker.addEventListener("message", e => {
    const d = e.data || {};
    if (d.kind !== "pomo" && document.visibilityState === "visible") showNotif(d.title, d.body, "🔔");
  });
}

/* =====================================================================
   HORLOGE & RAPPELS LOCAUX
   ===================================================================== */
function tick() {
  const now = new Date();
  const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  $("sidebarClock").textContent = hhmm;

  if (localISO() !== todayISO) { location.reload(); return; }

  const p = state.pomodoro;
  if (p.running) {
    if (!p.endsAt) saveState();
    p.remainingSec = Math.max(0, Math.ceil((p.endsAt - Date.now()) / 1000));
    if (p.remainingSec > 0) renderPomodoroView();
    else advancePomodoroSession();
  }

  if (pushActif()) return;
  const rappels = [
    ...state.routine.filter(t => !state.vitalMode || t.vital)
      .map(t => ({ id: t.id, time: addMinutes(state.wakeTime, t.offset), title: `${t.icon ? t.icon + " " : ""}${t.title}`, body: CATEGORIES[t.cat]?.label || "", icon: t.icon || "🔔" })),
    ...state.events.filter(e => e.date === todayISO)
      .map(e => ({ id: e.id, time: e.time, title: `📌 ${e.title}`, body: e.category, icon: "📌" }))
  ];
  rappels.forEach(r => {
    const key = `${todayISO}-${r.id}-${r.time}`;
    if (r.time === hhmm && !state.firedNotifs[key]) {
      state.firedNotifs[key] = true;
      saveState();
      showNotif(r.title, r.body, r.icon, true);
    }
  });
}

renderAll();
tick();
setInterval(tick, 1000);
