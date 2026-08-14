/* ── Firebase 초기화 ──────────────────────────────────── */
const firebaseConfig = {
  apiKey: "AIzaSyCDOaG4VUXnyTT-zYgyqLer0MFr2scpUy8",
  authDomain: "factory-calculator-58411.firebaseapp.com",
  databaseURL: "https://factory-calculator-58411-default-rtdb.firebaseio.com",
  projectId: "factory-calculator-58411",
  storageBucket: "factory-calculator-58411.firebasestorage.app",
  messagingSenderId: "243774981169",
  appId: "1:243774981169:web:d6f936d80c002c5c40c110",
  measurementId: "G-S5XSCR76Y8"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const db = firebase.database();

/* ── 원재료 ───────────────────────────────────────────── */
const RAW = {
  "구리 주괴": "#C1764A", "철 주괴": "#C9CDD1", "금 주괴": "#D8A64A",
  "네더라이트 주괴": "#7A6560", "다이아몬드": "#4FC5D6", "에메랄드": "#45B36B",
  "청금석": "#3B6FD4", "레드스톤": "#C4423C", "석탄": "#515A60",
  "조약돌": "#8A9095", "판자": "#A8763F", "가죽": "#8B5A2B",
};

/* ── 레시피 ───────────────────────────────────────────── */
const R = {
  "압축 에메랄드": { t: 4, stage: 0, in: { "에메랄드": 6 } },
  "압축 다이아몬드": { t: 4, stage: 0, in: { "다이아몬드": 13 } },
  "압축 청금석": { t: 4, stage: 0, in: { "청금석": 26 } },
  "압축 레드스톤": { t: 4, stage: 0, in: { "레드스톤": 51 } },
  "압축 석탄": { t: 4, stage: 0, in: { "석탄": 51 } },

  "구리합금": { t: 8, stage: 1, in: { "구리 주괴": 38, "석탄": 6 } },
  "철합금": { t: 8, stage: 1, in: { "철 주괴": 26, "석탄": 6 } },
  "금합금": { t: 8, stage: 1, in: { "금 주괴": 19, "석탄": 6 } },
  "네더라이트 합금": { t: 8, stage: 1, in: { "네더라이트 주괴": 2, "철 주괴": 13, "석탄": 6 } },

  "복합금강": { t: 14, stage: 2, in: { "금합금": 1, "철합금": 1 } },
  "복합전가동": { t: 14, stage: 2, in: { "압축 레드스톤": 1, "구리합금": 1 } },
  "동합금강": { t: 14, stage: 2, in: { "철합금": 1, "구리합금": 1 } },
  "복합탄소강": { t: 14, stage: 2, in: { "압축 석탄": 1, "철합금": 1 } },

  "복합보석합금": { t: 20, stage: 3, in: { "압축 에메랄드": 1, "금합금": 1 } },
  "복합네더강": { t: 20, stage: 3, in: { "네더라이트 합금": 1, "철합금": 1 } },
  "복합경질강": { t: 20, stage: 3, in: { "압축 다이아몬드": 1, "압축 청금석": 1 } },
  "복합청금동": { t: 20, stage: 3, in: { "압축 청금석": 1, "금합금": 1 } },

  "R9-0": { t: 30, stage: 4, in: { "복합탄소강": 81, "동합금강": 58, "복합금강": 47, "금합금": 18 } },
  "Uzi": { t: 30, stage: 4, in: { "복합탄소강": 85, "복합전가동": 42, "복합금강": 44, "구리합금": 15 } },
  "Origin 12": { t: 30, stage: 4, in: { "복합탄소강": 61, "동합금강": 47, "복합금강": 34 } },
  ".50 GS": { t: 30, stage: 4, in: { "복합탄소강": 38, "동합금강": 26, "금합금": 10 } },
  ".357 Magnum": { t: 30, stage: 4, in: { "복합탄소강": 33, "동합금강": 23, "철합금": 33 } },

  "AX-50": { t: 30, stage: 4, in: { "복합경질강": 36, "복합청금동": 31, "압축 다이아몬드": 12, "네더라이트 합금": 13 } },
  "Kar98k": { t: 30, stage: 4, in: { "복합경질강": 35, "복합청금동": 29, "압축 다이아몬드": 10, "네더라이트 합금": 12 } },

  "MG34": { t: 30, stage: 4, in: { "복합네더강": 38, "복합경질강": 34, "네더라이트 합금": 15, "압축 다이아몬드": 3 } },
  "FR 5.56": { t: 30, stage: 4, in: { "복합전가동": 56, "복합경질강": 29, "복합네더강": 21, "압축 다이아몬드": 5 } },
  "M4A1": { t: 30, stage: 4, in: { "복합전가동": 56, "복합경질강": 29, "복합네더강": 21, "압축 다이아몬드": 5 } },
  "AUG": { t: 30, stage: 4, in: { "복합전가동": 57, "복합경질강": 27, "복합금강": 33, "압축 다이아몬드": 9 } },
  "AK-47": { t: 30, stage: 4, in: { "복합전가동": 56, "복합금강": 57, "동합금강": 37, "금합금": 37 } },
  "FN FAL": { t: 30, stage: 4, in: { "복합전가동": 57, "복합금강": 58, "동합금강": 37, "금합금": 41 } },
  "STG-44": { t: 30, stage: 4, in: { "복합전가동": 50, "복합금강": 53, "철합금": 78, "금합금": 32 } },

  "DATO-MG 탄창": { t: 8, stage: 4, in: { "구리 주괴": 10, "철 주괴": 11 } },
  "DATO-SMG 탄창": { t: 8, stage: 4, in: { "구리 주괴": 10, "철 주괴": 4 } },
  "DATO-AR 탄창": { t: 8, stage: 4, in: { "구리 주괴": 10, "철 주괴": 3 } },
  "DATO-SG 탄창": { t: 8, stage: 4, in: { "구리 주괴": 10, "철 주괴": 1 } },
  "DATO-SR 탄창": { t: 8, stage: 4, in: { "구리 주괴": 10 } },
  "DATO-HG 탄창": { t: 8, stage: 4, in: { "구리 주괴": 10 } },

  "철 검": { t: 30, stage: 4, in: { "철합금": 7, "철 주괴": 65, "판자": 3 } },
  "네더라이트 검": { t: 30, stage: 4, in: { "네더라이트 합금": 2, "네더라이트 주괴": 4, "판자": 3 } },
  "돌 검": { t: 30, stage: 4, in: { "조약돌": 384, "판자": 3 } },
  "다이아몬드 검": { t: 30, stage: 4, in: { "압축 다이아몬드": 5, "다이아몬드": 3, "판자": 3 } },
  "금 검": { t: 30, stage: 4, in: { "금합금": 5, "금 주괴": 4, "판자": 3 } },

  "가죽 투구": { t: 30, stage: 4, in: { "가죽": 31 } },
  "철 투구": { t: 30, stage: 4, in: { "철합금": 8, "철 주괴": 26 } },
  "금 투구": { t: 30, stage: 4, in: { "금합금": 6, "금 주괴": 16 } },
  "다이아몬드 투구": { t: 30, stage: 4, in: { "압축 다이아몬드": 5, "다이아몬드": 5 } },
  "네더라이트 투구": { t: 30, stage: 4, in: { "네더라이트 합금": 4, "네더라이트 주괴": 3 } },

  "가죽 갑옷": { t: 30, stage: 4, in: { "가죽": 51 } },
  "철 갑옷": { t: 30, stage: 4, in: { "철합금": 14, "철 주괴": 7 } },
  "금 갑옷": { t: 30, stage: 4, in: { "금합금": 10, "금 주괴": 18 } },
  "다이아몬드 갑옷": { t: 30, stage: 4, in: { "압축 다이아몬드": 8, "다이아몬드": 8 } },
  "네더라이트 갑옷": { t: 30, stage: 4, in: { "네더라이트 합금": 7, "네더라이트 주괴": 2 } },
  "경량 일반 방탄조끼": { t: 30, stage: 4, in: { "복합탄소강": 29, "복합경질강": 1, "철 주괴": 28 } },
  "표준 방탄조끼": { t: 30, stage: 4, in: { "복합탄소강": 42, "복합경질강": 2, "철 주괴": 4 } },
  "중갑 방탄조끼": { t: 30, stage: 4, in: { "복합탄소강": 54, "복합경질강": 3, "철 주괴": 26 } },

  "가죽 레깅스": { t: 30, stage: 4, in: { "가죽": 44 } },
  "철 레깅스": { t: 30, stage: 4, in: { "철합금": 12, "철 주괴": 13 } },
  "금 레깅스": { t: 30, stage: 4, in: { "금합금": 9, "금 주괴": 11 } },
  "다이아몬드 바지": { t: 30, stage: 4, in: { "압축 다이아몬드": 7, "다이아몬드": 7 } },
  "네더라이트 레깅스": { t: 30, stage: 4, in: { "네더라이트 합금": 6, "네더라이트 주괴": 2 } },

  "가죽 신발": { t: 30, stage: 4, in: { "가죽": 25 } },
  "철 신발": { t: 30, stage: 4, in: { "철합금": 7, "철 주괴": 4 } },
  "금 신발": { t: 30, stage: 4, in: { "금합금": 5, "금 주괴": 9 } },
  "다이아몬드 신발": { t: 30, stage: 4, in: { "압축 다이아몬드": 4, "다이아몬드": 4 } },
  "네더라이트 신발": { t: 30, stage: 4, in: { "네더라이트 합금": 3, "네더라이트 주괴": 3 } },
};

/* ── 광물 기본가 ──────────────────────────────────────── */
const ORE_PRICE = {
  "구리 주괴": 300, "철 주괴": 400, "금 주괴": 1500, "네더라이트 주괴": 40000,
  "다이아몬드": 3000, "에메랄드": 50000, "청금석": 1800, "레드스톤": 400,
  "석탄": 180, "조약돌": 2, "판자": 10000, "가죽": 500,
};

/* ── 확정 판매가 ──────────────────────────────────────── */
const SELL = {
  "MG34": 20000000, "AX-50": 18000000, "Kar98k": 17000000, "M4A1": 16000000,
  "FR 5.56": 16000000, "FN FAL": 16000000, "AK-47": 15000000, "AUG": 15000000,
  "STG-44": 14000000, "R9-0": 14000000, "Uzi": 13000000, "Origin 12": 9500000,
  ".50 GS": 4500000, ".357 Magnum": 4000000,
  "네더라이트 검": 900000, "다이아몬드 검": 550000, "금 검": 400000,
  "철 검": 300000, "돌 검": 35000,
  "DATO-MG 탄창": 20000, "DATO-SMG 탄창": 12000, "DATO-AR 탄창": 10000,
  "DATO-SG 탄창": 8500, "DATO-SR 탄창": 7500, "DATO-HG 탄창": 7500,

  "가죽 투구": 0, "철 투구": 0, "금 투구": 0, "다이아몬드 투구": 0, "네더라이트 투구": 0,
  "가죽 갑옷": 0, "철 갑옷": 0, "금 갑옷": 0, "다이아몬드 갑옷": 0, "네더라이트 갑옷": 0,
  "경량 일반 방탄조끼": 0, "표준 방탄조끼": 0, "중갑 방탄조끼": 0,
  "가죽 레깅스": 0, "철 레깅스": 0, "금 레깅스": 0, "다이아몬드 바지": 0, "네더라이트 레깅스": 0,
  "가죽 신발": 0, "철 신발": 0, "금 신발": 0, "다이아몬드 신발": 0, "네더라이트 신발": 0,
};

/* ── 카테고리 구성 ───────────────────────────────────── */
const CATEGORIES = [
  { label: "권총 · 산탄 · 기관단총", items: ["R9-0", "Uzi", "Origin 12", ".50 GS", ".357 Magnum"] },
  { label: "돌격소총 · 기관총", items: ["AK-47", "M4A1", "FR 5.56", "AUG", "FN FAL", "STG-44", "MG34"] },
  { label: "저격총", items: ["AX-50", "Kar98k"] },
  { label: "검", items: ["네더라이트 검", "다이아몬드 검", "철 검", "금 검", "돌 검"] },
  { label: "투구", items: ["가죽 투구", "철 투구", "금 투구", "다이아몬드 투구", "네더라이트 투구"] },
  { label: "갑옷 & 방탄조끼", items: ["가죽 갑옷", "철 갑옷", "금 갑옷", "다이아몬드 갑옷", "네더라이트 갑옷", "경량 일반 방탄조끼", "표준 방탄조끼", "중갑 방탄조끼"] },
  { label: "레깅스", items: ["가죽 레깅스", "철 레깅스", "금 레깅스", "다이아몬드 바지", "네더라이트 레깅스"] },
  { label: "신발", items: ["가죽 신발", "철 신발", "금 신발", "다이아몬드 신발", "네더라이트 신발"] },
  { label: "탄창", items: ["DATO-MG 탄창", "DATO-SMG 탄창", "DATO-AR 탄창", "DATO-SG 탄창", "DATO-SR 탄창", "DATO-HG 탄창"] },
];

const STAGES = ["압축 가공", "합금 주조", "기본 복합재", "고급 복합재"];

/* ── 상태 관리 ────────────────────────────────────────── */
let order = {};
let members = [
  { id: 1, name: "팀원 1", ores: {} },
  { id: 2, name: "팀원 2", ores: {} }
];
let stockMembers = [
  { id: 101, name: "팀원 1", ores: {} },
  { id: 102, name: "팀원 2", ores: {} }
];

let isLocalEditing = false;
let isInitialLoaded = false;
let saveTimeout = null;

const safeId = (name) => name.replace(/\s+/g, '-');

// ⭐️ 데이터 복구 방어 함수
const safeMap = (list) => {
  if (!Array.isArray(list)) return [];
  return list.map(m => ({ ...m, ores: m.ores || {} }));
};

/* ── Firebase 저장 ──────────────────────── */
function saveData() {
  if (!isInitialLoaded) return;
  clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    db.ref("factory_data").set({ order, members, stockMembers });
  }, 400);
}

/* ── Firebase 실시간 수신 ────────────────────────────────── */
function listenFirebaseData() {
  db.ref("factory_data").on("value", (snapshot) => {
    const data = snapshot.val();
    if (data) {
      order = data.order || {};
      if (data.members) members = safeMap(data.members);
      if (data.stockMembers) stockMembers = safeMap(data.stockMembers);
    }
    isInitialLoaded = true;
    if (!isLocalEditing) render();
  });
}

/* ── 유틸리티 함수 ───────────────────────────────────── */
const fmt = (n) => Math.round(n).toLocaleString("ko-KR");

function duration(min) {
  if (min <= 0) return "0분";
  const d = Math.floor(min / 1440);
  const h = Math.floor((min % 1440) / 60);
  const m = Math.round(min % 60);
  return [d && `${d}일`, h && `${h}시간`, m && `${m}분`].filter(Boolean).join(" ");
}

function solve(orderObj) {
  const raw = {};
  const mid = {};
  let minutes = 0;

  const walk = (item, qty) => {
    if (RAW[item]) {
      raw[item] = (raw[item] || 0) + qty;
      return;
    }
    const rec = R[item];
    if (!rec) return;
    if (rec.stage < 4) mid[item] = (mid[item] || 0) + qty;
    minutes += qty * rec.t;
    for (const [sub, n] of Object.entries(rec.in)) walk(sub, qty * n);
  };

  let revenue = 0;
  for (const [item, qty] of Object.entries(orderObj)) {
    if (qty > 0 && R[item]) {
      walk(item, qty);
      revenue += (SELL[item] || 0) * qty;
    }
  }

  let cost = 0;
  for (const [ore, n] of Object.entries(raw)) {
    cost += (ORE_PRICE[ore] || 0) * n;
  }

  return { raw, mid, minutes, cost, revenue, profit: revenue - cost };
}

/* ── 수량 변경 처리 ───────────────── */
function rebalanceOres() {
  const { raw } = solve(order);
  const neededOres = Object.keys(raw);

  members.forEach(m => {
    if (!m.ores) m.ores = {}; 
    Object.keys(m.ores).forEach(ore => {
      if (!raw[ore]) delete m.ores[ore];
    });
  });

  neededOres.forEach(ore => {
    const max = raw[ore];
    let sum = members.reduce((acc, m) => acc + (m.ores[ore] || 0), 0);
    
    if (sum > max) {
      let excess = sum - max;
      for (let i = members.length - 1; i >= 0; i--) {
        if (excess <= 0) break;
        if (!members[i].ores) members[i].ores = {};
        const cur = members[i].ores[ore] || 0;
        const deduct = Math.min(cur, excess);
        if (deduct > 0) {
          members[i].ores[ore] -= deduct;
          if (members[i].ores[ore] <= 0) delete members[i].ores[ore];
          excess -= deduct;
        }
      }
    }
  });
}

function setQuantity(item, value) {
  const qty = Math.max(0, Math.min(999, value));
  if (qty === 0) delete order[item];
  else order[item] = qty;
  
  try {
    rebalanceOres();
  } catch (err) {
    console.error("재고 분배 중 오류 발생:", err);
  }
  
  updateItemRowUI(item, qty);
  renderOutput();
  renderMembers();
  renderContribSummary();
  saveData();
}

function updateItemRowUI(item, qty) {
  const row = document.querySelector(`.row[data-item="${item}"]`);
  if (!row) return;

  if (qty > 0) row.classList.add("on");
  else row.classList.remove("on");

  const input = row.querySelector('input[data-action="input"]');
  if (input && document.activeElement !== input) {
    input.value = qty;
  }
}

function resetOrder() {
  order = {};
  rebalanceOres();
  render();
  saveData();
}

/* ── 프로젝트 팀원 관리 ───────────────────────────── */
function addMember() {
  members.push({ id: Date.now(), name: `팀원 ${members.length + 1}`, ores: {} });
  saveData();
  renderMembers();
  renderContribSummary();
}

function deleteMember(id) {
  members = members.filter(m => m.id !== id);
  saveData();
  renderMembers();
  renderContribSummary();
}

function updateMemberName(id, name) {
  const member = members.find(m => m.id === id);
  if (member) member.name = name;
  saveData();
  renderContribSummary();
}

function updateMemberOre(id, oreName, value) {
  const member = members.find(m => m.id === id);
  if (!member) return;
  if (!member.ores) member.ores = {};

  const { raw } = solve(order);
  const maxRequired = raw[oreName] || 0;
  
  let qty = Math.max(0, parseInt(value, 10) || 0);
  if (qty > maxRequired) qty = maxRequired;

  if (qty === 0) delete member.ores[oreName];
  else member.ores[oreName] = qty;

  if (members.length === 2) {
    const otherMember = members.find(m => m.id !== id);
    if (otherMember) {
      if (!otherMember.ores) otherMember.ores = {};
      const remaining = Math.max(0, maxRequired - qty);
      
      if (remaining === 0) delete otherMember.ores[oreName];
      else otherMember.ores[oreName] = remaining;

      const otherCard = document.querySelector(`.member-card[data-id="${otherMember.id}"]`);
      if (otherCard) {
        const otherInput = otherCard.querySelector(`input[data-ore="${oreName}"]`);
        if (otherInput) otherInput.value = remaining > 0 ? remaining : '';
      }
    }
  }

  saveData();
  updateOreCollectedLabels(oreName);
  renderContribSummary();
}

function updateOreCollectedLabels(oreName) {
  const { raw } = solve(order);
  const required = raw[oreName] || 0;
  const collected = members.reduce((sum, m) => sum + ((m.ores && m.ores[oreName]) || 0), 0);

  const labels = document.querySelectorAll(`.ore-label-${safeId(oreName)}`);
  labels.forEach(label => {
    label.textContent = `${fmt(collected)}/${fmt(required)}`;
    label.style.color = collected >= required ? 'var(--vd)' : 'var(--dim)';
  });
}

/* ── 창고용 팀원 관리 ─────────────────────────────── */
function addStockMember() {
  stockMembers.push({ id: Date.now(), name: `팀원 ${stockMembers.length + 1}`, ores: {} });
  saveData();
  renderStockMembers();
  renderStockSummary();
}

function deleteStockMember(id) {
  stockMembers = stockMembers.filter(m => m.id !== id);
  saveData();
  renderStockMembers();
  renderStockSummary();
}

function updateStockMemberName(id, name) {
  const member = stockMembers.find(m => m.id === id);
  if (member) member.name = name;
  saveData();
  renderStockSummary();
}

function updateStockMemberOre(id, oreName, value) {
  const member = stockMembers.find(m => m.id === id);
  if (!member) return;
  if (!member.ores) member.ores = {};

  const qty = Math.max(0, parseInt(value, 10) || 0);
  if (qty === 0) delete member.ores[oreName];
  else member.ores[oreName] = qty;

  saveData();
  updateStockStackLabel(id, oreName, qty);
  renderStockSummary();
}

function updateStockStackLabel(memberId, oreName, qty) {
  const card = document.querySelector(`#stock-members-container .member-card[data-id="${memberId}"]`);
  if (!card) return;
  const stackSpan = card.querySelector(`.stock-stack-${safeId(oreName)}`);
  if (stackSpan) stackSpan.textContent = `${(qty / 64).toFixed(1)}스택`;
}

/* ── DOM 렌더링 ──────────────────────────────────────── */
function renderCategories() {
  const container = document.getElementById("category-list");
  if (!container) return;
  let html = "";

  CATEGORIES.forEach(c => {
    html += `<div class="cat"><div class="catname">${c.label}</div>`;
    c.items.forEach(it => {
      const q = order[it] || 0;
      html += `
        <div class="row${q ? " on" : ""}" data-item="${it}">
          <div class="rname">${it}</div>
          <div class="rtime mono">${R[it].t}분</div>
          <div class="step">
            <button data-action="minus" data-item="${it}">−</button>
            <input type="text" class="mono" value="${q}" data-action="input" data-item="${it}" />
            <button data-action="plus" data-item="${it}">+</button>
          </div>
        </div>
      `;
    });
    html += `</div>`;
  });
  container.innerHTML = html;
}

function renderOutput() {
  const container = document.getElementById("output-panel");
  if (!container) return;
  const picked = Object.entries(order).filter(([, q]) => q > 0);

  if (!picked.length) {
    container.innerHTML = `<div class="card"><div class="empty">아직 담은 아이템이 없어.</div></div>`;
    return;
  }

  const { raw, mid, minutes, cost, revenue, profit } = solve(order);
  const margin = revenue > 0 ? (profit / revenue) * 100 : 0;
  const rawRows = Object.entries(raw).sort((a, b) => b[1] - a[1]);
  const peak = rawRows.length ? rawRows[0][1] : 1;

  let html = "";

  // 카드 1: 판매수익
  html += `
    <div class="card">
      <div class="ctitle">판매 수익</div>
      <div class="mrow"><span>판매가 합계</span><span class="mono">${fmt(revenue)}</span></div>
      <div class="mrow"><span>재료 원가</span><span class="mono" style="color: var(--dim)">−${fmt(cost)}</span></div>
      <div class="profit">
        <span class="mono profitval">${fmt(profit)}</span>
        <span class="mono" style="font-size: 12px; color: var(--dim)">마진 ${margin.toFixed(1)}%</span>
      </div>
    </div>
  `;

  // 카드 2: 원광물 소요량
  html += `
    <div class="card">
      <div class="ctitle">원광물 소요량</div>
      ${rawRows.map(([name, v]) => `
        <div class="ore">
          <div class="oretop">
            <div class="orename">${name}</div>
            <div>
              <span class="oreval mono">${fmt(v)}</span>
              <span class="orestack mono">${(v / 64).toFixed(1)}스택</span>
            </div>
          </div>
          <div class="bar"><i style="width: ${(v / peak) * 100}%; background: ${RAW[name]};"></i></div>
        </div>
      `).join('')}
    </div>
  `;

  // ⭐️ 복구됨: 카드 3: 중간재 생산량
  let midStagesHtml = "";
  STAGES.forEach((s, i) => {
    const rows = Object.entries(mid)
      .filter(([k]) => R[k] && R[k].stage === i)
      .sort((a, b) => b[1] - a[1]);
    if (rows.length) {
      midStagesHtml += `
        <div class="stage">
          <div class="stagename">${s}</div>
          ${rows.map(([k, v]) => `
            <div class="mrow">
              <span>${k}</span>
              <span class="mono">${fmt(v)}</span>
            </div>
          `).join('')}
        </div>
      `;
    }
  });

  if (midStagesHtml) {
    html += `
      <div class="card">
        <div class="ctitle">중간재 생산량</div>
        ${midStagesHtml}
      </div>
    `;
  }

  // ⭐️ 복구됨: 카드 4: 총 공정 시간
  html += `
    <div class="card">
      <div class="ctitle">총 공정 시간</div>
      <div class="time">
        <span class="timeval mono">${duration(minutes)}</span>
        <span class="mono" style="font-size: 12px; color: var(--dim)">${fmt(minutes)}분</span>
      </div>
      <div class="note">
        모든 제작을 한 줄로 돌렸을 때 기준이야. 공장을 여러 개 병렬로 돌리면 그만큼 줄어들어.
      </div>
    </div>
  `;

  container.innerHTML = html + `<button class="reset" id="reset-btn">전체 비우기</button>`;
}

/* ── 프로젝트 팀원 입력 폼 렌더링 ─────────────────────── */
function renderMembers() {
  const container = document.getElementById("members-container");
  if (!container) return;
  const { raw } = solve(order);
  const neededOres = Object.keys(raw);

  if (neededOres.length === 0) {
    container.innerHTML = `<div class="card"><div class="empty">제작 수량을 입력하면 광물 입력창이 나타납니다.</div></div>`;
    return;
  }

  const collectedTotals = {};
  neededOres.forEach(ore => {
    collectedTotals[ore] = members.reduce((sum, m) => sum + ((m.ores && m.ores[ore]) || 0), 0);
  });

  container.innerHTML = members.map(m => `
    <div class="member-card" data-id="${m.id}">
      <div class="member-head">
        <input type="text" class="member-name-input" value="${m.name}" data-action="member-name" />
        <button class="btn-del" data-action="member-del">삭제</button>
      </div>
      <div class="member-ores">
        ${neededOres.map(ore => {
          const required = raw[ore] || 0;
          const collected = collectedTotals[ore] || 0;
          return `
            <div class="ore-input-item">
              <label>
                <span>${ore}</span>
                <span class="mono ore-label-${safeId(ore)}" style="color: ${collected >= required ? 'var(--vd)' : 'var(--dim)'}">
                  ${fmt(collected)}/${fmt(required)}
                </span>
              </label>
              <input
                type="number"
                class="mono"
                placeholder="0"
                value="${(m.ores && m.ores[ore]) || ''}"
                data-action="member-ore"
                data-ore="${ore}"
              />
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `).join('');
}

/* ── 프로젝트 기여도 요약 렌더링 ──────────────────────── */
function renderContribSummary() {
  const summaryCard = document.getElementById("contrib-summary-card");
  if (!summaryCard) return;
  const { raw, revenue } = solve(order);
  const neededOres = Object.keys(raw);

  if (neededOres.length === 0) {
    summaryCard.innerHTML = `<div class="ctitle">판매가 분배 결과</div><div class="empty">제작할 아이템을 선택해주세요.</div>`;
    return;
  }

  let totalValue = 0;
  const memberValues = members.map(m => {
    let val = 0;
    for (const ore of neededOres) val += (ORE_PRICE[ore] || 0) * ((m.ores && m.ores[ore]) || 0);
    totalValue += val;
    return { name: m.name, val };
  });

  let html = `<div class="ctitle">판매가 분배 결과 (현재 투입 가치: ${fmt(totalValue)}원)</div>`;
  memberValues.forEach(m => {
    const ratio = totalValue > 0 ? (m.val / totalValue) : 0;
    const shareRevenue = revenue > 0 ? revenue * ratio : 0;
    html += `
      <div class="summary-row">
        <div><div class="summary-member">${m.name}</div></div>
        <div class="summary-val">
          <div class="mono" style="font-size: 16px; font-weight: 600; color: var(--vd);">${(ratio * 100).toFixed(1)}%</div>
          <div class="mono" style="font-size: 13px; color: #5AC48F;">${fmt(shareRevenue)}원</div>
        </div>
      </div>
    `;
  });
  summaryCard.innerHTML = html;
}

/* ── 창고용 팀원 입력 폼 & 요약 ── */
function renderStockMembers() {
  const container = document.getElementById("stock-members-container");
  if (!container) return;
  const allOres = Object.keys(RAW);

  container.innerHTML = stockMembers.map(m => `
    <div class="member-card" data-id="${m.id}">
      <div class="member-head">
        <input type="text" class="member-name-input" value="${m.name}" data-action="stock-member-name" />
        <button class="btn-del" data-action="stock-member-del">삭제</button>
      </div>
      <div class="member-ores">
        ${allOres.map(ore => {
          const qty = (m.ores && m.ores[ore]) || 0;
          return `
            <div class="ore-input-item">
              <label>
                <span>${ore}</span>
                <span class="mono stock-stack-${safeId(ore)}" style="color: var(--dim)">${(qty / 64).toFixed(1)}스택</span>
              </label>
              <input type="number" class="mono" placeholder="0" value="${qty || ''}" data-action="stock-member-ore" data-ore="${ore}" />
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `).join('');
}

function renderStockSummary() {
  const summaryCard = document.getElementById("stock-summary-card");
  if (!summaryCard) return;
  
  let grandTotalValue = 0;
  const memberTotals = stockMembers.map(m => {
    let val = 0;
    for (const [ore, qty] of Object.entries(m.ores || {})) val += (ORE_PRICE[ore] || 0) * (qty || 0);
    grandTotalValue += val;
    return { name: m.name, val };
  });

  let html = `<div class="ctitle">전체 창고 자산 요약 (총 가치: ${fmt(grandTotalValue)}원)</div>`;
  memberTotals.forEach(m => {
    const ratio = grandTotalValue > 0 ? (m.val / grandTotalValue) * 100 : 0;
    html += `
      <div class="summary-row">
        <div class="summary-member">${m.name}</div>
        <div class="summary-val">
          <div class="mono" style="font-size: 15px; font-weight: 600; color: var(--vd);">${fmt(m.val)}원</div>
          <div class="mono" style="font-size: 12px; color: var(--dim);">지분: ${ratio.toFixed(1)}%</div>
        </div>
      </div>
    `;
  });
  summaryCard.innerHTML = html;
}

function render() {
  renderCategories();
  renderOutput();
  renderMembers();
  renderContribSummary();
  renderStockMembers();
  renderStockSummary();
}

/* ── 이벤트 바인딩 ───────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  render();
  listenFirebaseData();

  document.addEventListener("focusin", (e) => { if (e.target.tagName === "INPUT") isLocalEditing = true; });
  document.addEventListener("focusout", (e) => { if (e.target.tagName === "INPUT") isLocalEditing = false; });

  const categoryList = document.getElementById("category-list");
  if (categoryList) {
    categoryList.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;

      const action = btn.dataset.action;
      const item = btn.dataset.item || btn.closest(".row")?.dataset.item;
      if (!item) return;

      const currentQty = order[item] || 0;
      if (action === "minus") setQuantity(item, currentQty - 1);
      if (action === "plus") setQuantity(item, currentQty + 1);
    });

    categoryList.addEventListener("change", (e) => {
      if (e.target.dataset.action === "input") {
        const item = e.target.dataset.item || e.target.closest(".row")?.dataset.item;
        if (item) setQuantity(item, parseInt(e.target.value.replace(/\D/g, ""), 10) || 0);
      }
    });
  }

  const outputPanel = document.getElementById("output-panel");
  if (outputPanel) {
    outputPanel.addEventListener("click", (e) => { if (e.target.id === "reset-btn") resetOrder(); });
  }

  document.getElementById("add-member-btn")?.addEventListener("click", addMember);
  const membersContainer = document.getElementById("members-container");
  if (membersContainer) {
    membersContainer.addEventListener("click", (e) => {
      if (e.target.dataset.action === "member-del") deleteMember(Number(e.target.closest(".member-card").dataset.id));
    });
    membersContainer.addEventListener("input", (e) => {
      const id = Number(e.target.closest(".member-card").dataset.id);
      if (e.target.dataset.action === "member-name") updateMemberName(id, e.target.value);
      else if (e.target.dataset.action === "member-ore") updateMemberOre(id, e.target.dataset.ore, e.target.value);
    });
  }

  document.getElementById("add-stock-member-btn")?.addEventListener("click", addStockMember);
  const stockMembersContainer = document.getElementById("stock-members-container");
  if (stockMembersContainer) {
    stockMembersContainer.addEventListener("click", (e) => {
      if (e.target.dataset.action === "stock-member-del") deleteStockMember(Number(e.target.closest(".member-card").dataset.id));
    });
    stockMembersContainer.addEventListener("input", (e) => {
      const id = Number(e.target.closest(".member-card").dataset.id);
      if (e.target.dataset.action === "stock-member-name") updateStockMemberName(id, e.target.value);
      else if (e.target.dataset.action === "stock-member-ore") updateStockMemberOre(id, e.target.dataset.ore, e.target.value);
    });
  }
});