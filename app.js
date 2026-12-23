const __reg={};
__reg['sim']={};
(()=>{const exports=__reg['sim'];
const KEY = 'raiat.save';
const V = 3;
const RATE = {
food: { per: 42, from: 'grain' },
wood: { per: 36, from: 'wood' },
stone: { per: 22, from: 'stone' },
gold: { per: 9, from: 'gold' },
trade: { per: 6, from: 'market' },
};
const BUILD = {
grain:      { name: 'مخزن الحبوب',  cost: [180, 120, 60, 10],   time: 240, max: 10, desc: 'مخزن الحبوب. ينتج الطعام الذي يطعم الجيش.' },
wood:       { name: 'منشرة الخشب',  cost: [200, 140, 80, 12],   time: 300, max: 10, desc: 'منشرة الخشب. تنتج الخشب للبناء والتدريب.' },
stone:      { name: 'محجر الحجر',   cost: [240, 180, 120, 20],  time: 420, max: 10, desc: 'محجر الحجر. ينتج الحجر لترقية المباني.' },
gold:       { name: 'منجم الذهب',   cost: [320, 240, 180, 40],  time: 600, max: 10, desc: 'منجم الذهب. ينتج الذهب للتسريع والشراء.' },
barracks:   { name: 'الثكنات',      cost: [300, 200, 160, 40],  time: 480, max: 10, desc: 'الثكنات. ترفع سعة الجيش وسرعة التدريب.' },
academy:    { name: 'الأكاديمية',   cost: [340, 260, 200, 50],  time: 720, max: 10, desc: 'الأكاديمية. تفتح البحث وتقوّي الجيش.' },
warehouse:  { name: 'المستودع',     cost: [220, 180, 120, 20],  time: 300, max: 10, desc: 'المستودع. يرفع سعة الموارد ويحميها.' },
wall:       { name: 'السور',        cost: [260, 200, 220, 30],  time: 540, max: 10, desc: 'السور. دفاع المدينة ويرفع قوة الحماية.' },
watchtower: { name: 'برج المراقبة', cost: [280, 220, 160, 35],  time: 480, max: 10, desc: 'برج المراقبة. يكشف المسيرات القادمة ويوسّع الرؤية.' },
alliance:   { name: 'دار التحالف',  cost: [360, 280, 200, 60],  time: 900, max: 10, desc: 'دار التحالف. يفتح مساعدات التحالف والمهام الجماعية.' },
room_throne:   { name: 'قاعة العرش',    cost: [420, 320, 260, 70],  time: 720, max: 5, desc: 'قاعة العرش. ترفع إنتاج المملكة كله مع كل مستوى.' },
room_treasury: { name: 'الخزينة',        cost: [380, 300, 220, 60],  time: 640, max: 5, desc: 'الخزينة. تزيد الذهب الداخل كل يوم.' },
room_library:  { name: 'المكتبة',        cost: [400, 340, 240, 65],  time: 700, max: 5, desc: 'المكتبة. تقصر مدة كل بحث.' },
room_barracks: { name: 'غرفة الثكنات',   cost: [360, 280, 200, 55],  time: 600, max: 5, desc: 'غرفة الثكنات داخل القصر. ترفع سعة الجيش.' },
room_hall:     { name: 'قاعة الأبطال',   cost: [440, 360, 280, 80],  time: 780, max: 5, desc: 'قاعة الأبطال. تزيد أثر الأبطال في الميدان.' },
market:     { name: 'السوق',        cost: [300, 240, 140, 30],  time: 420, max: 10, desc: 'السوق. تجارة المدينة: تزيد إنتاج الذهب وتفتح صفقات البيع والشراء.' },
stables:    { name: 'الإسطبل',      cost: [280, 220, 140, 30],  time: 480, max: 10, desc: 'الإسطبل. يرفع سعة الجيش وسرعة التدريب.' },
qasr:       { name: 'القصر',        cost: [520, 420, 380, 90],  time: 1200, max: 10, desc: 'القصر. قلب المدينة. لا يمكن ترقية أي مبنى فوق مستواه.' },
};
const START = {
res: { food: 4800, wood: 3200, stone: 1800, gold: 120 },
lv: { qasr: 1, stables: 1, grain: 1, wood: 1, stone: 1, gold: 1, barracks: 1, academy: 1, warehouse: 1, wall: 1, watchtower: 1, alliance: 1, market: 1 },
troops: { foot: 0, horse: 0, archer: 0, chariot: 0, mage: 0 },
tier: { foot: 1, horse: 1, archer: 1, chariot: 1 },
form: { front: ['foot'], mid: ['horse'], back: ['archer'] },
research: {},
queue: [],
kingdom: 'k1',
kingdoms: {},
items: { teleport: 2 },
savedAt: 0,
};
const CAP = lv => 8000 + lv * 4000;
const KINGDOMS = [
{
id: 'k1',
name: 'المملكة الأولى',
art: 'a4',
world: {
cities: [
{ id: 'c1', name: 'مدينة الرمل',   x: 30.3, y: 55.6, lv: 3, lord: 'اللورد سيف',   power: 1900, tax: 70 },
{ id: 'c2', name: 'قرية النخيل',   x: 78.0, y: 41.0, lv: 4, lord: 'اللورد مازن',  power: 2600, tax: 90 },
{ id: 'c3', name: 'مخيم البوادي', x: 59.5, y: 33.2, lv: 2, lord: 'اللورد راشد',  power: 1400, tax: 55 },
{ id: 'c4', name: 'برج الساحل',   x: 84.5, y: 77.2, lv: 5, lord: 'اللورد كنان',  power: 3400, tax: 110 },
],
capitals: [
{ id: 'k1c', name: 'عاصمة الشمال', x: 68.0, y: 52.0, lv: 7, power: 5600, req: 4200 },
],
palace: { id: 'palace', name: 'قصر المملكة', x: 48.0, y: 30.5, power: 9000, req: 8000 },
},
},
];
const kingdomId = s => (s && s.kingdom) || 'k1';
const kingdomOf = s => KINGDOMS.find(k => k.id === kingdomId(s)) || KINGDOMS[0];
const worldOf = s => kingdomOf(s).world;
function kstate(s) {
const kid = kingdomId(s);
const all = s.kingdoms || (s.kingdoms = {});
return all[kid] || (all[kid] = {
own: {}, gar: {}, mail: [], marches: [], castle: { x: 47, y: 52 },
palace: { holder: null, points: 0, weekEnds: Date.now() + 7 * 864e5 },
alliance: null,
});
}
const palaceInfo = s => worldOf(s).palace;
const findPlace = (s, id) => {
const w = worldOf(s);
return w.cities.find(c => c.id === id) || w.capitals.find(c => c.id === id) || (id === 'palace' ? w.palace : null);
};
const castleOf = s => kstate(s).castle || (kstate(s).castle = { x: 47, y: 52 });
const allianceOf = s => kstate(s).alliance || null;
function own(s) { return kstate(s).own; }
function cards(s) { return s.items || (s.items = { teleport: 2 }); }
function marches(s) { return kstate(s).marches || (kstate(s).marches = []); }
function canOccupy(s, id) {
const c = worldOf(s).cities.find(x => x.id === id); if (!c) return { ok: false, why: 'مدينة غير معروفة' };
if (own(s)[id]) return { ok: false, why: 'المدينة لك بالفعل' };
if (!totalTroops(s)) return { ok: false, why: 'مفيش قوات في البيت — درّب جيش الأول' };
return { ok: true, why: '' };
}
function canTakeCapital(s, id) {
const c = worldOf(s).capitals.find(x => x.id === id); if (!c) return { ok: false, why: 'عاصمة غير معروفة' };
if (!allianceOf(s)) return { ok: false, why: 'العواصم تحتاج تحالفاً — انضم لتحالف أولاً' };
if (power(s) < c.req) return { ok: false, why: 'قوة التحالف المطلوبة ' + fmt(c.req) };
return { ok: true, why: '' };
}
function palaceState(s) { return kstate(s).palace; }
function palaceContest(s) {
const p = palaceState(s);
if (!allianceOf(s)) return { ok: false, why: 'قصر المملكة للتحالفات — انضم لتحالف' };
if (power(s) < worldOf(s).palace.req) return { ok: false, why: 'تحتاج ' + fmt(worldOf(s).palace.req) + ' نقطة تحالف' };
p.holder = allianceOf(s); p.points = power(s);
return { ok: true, why: '' };
}
function canTeleport(s) {
if ((cards(s).teleport || 0) <= 0) return { ok: false, why: 'لا تملك بطاقة نقل — اشترها من المتجر' };
if (marches(s).length) return { ok: false, why: 'فيه قوات بره — استنى ترجع الأول' };
return { ok: true, why: '' };
}
function teleportTo(s, x, y) {
const chk = canTeleport(s);
if (!chk.ok) return chk;
const w = worldOf(s);
const taken = [...w.cities, ...w.capitals, w.palace].some(p => Math.abs(p.x - x) < 5 && Math.abs(p.y - y) < 5);
if (taken) return { ok: false, why: 'المكان مشغول — اختر مكاناً فاضياً' };
cards(s).teleport -= 1;
kstate(s).castle = { x, y };
return { ok: true, why: '' };
}
function buyTeleport(s) {
if (s.res.gold < 250) return { ok: false, why: 'تحتاج ٢٥٠ ذهب' };
s.res.gold -= 250; cards(s).teleport = (cards(s).teleport || 0) + 1;
return { ok: true, why: '' };
}
function newState() {
const s = JSON.parse(JSON.stringify(START));
s.kingdoms = {};
kstate(s);                       // seeds the first kingdom's slice
return s;
}
function load() {
try {
const raw = localStorage.getItem(KEY);
if (!raw) return null;
const s = JSON.parse(raw);
if (!s) return null;
if (s.v > V) return null;                   // a newer build wrote this save: start fresh, never half-read it
const base = newState();
const out = { ...base, ...s };
out.res = { ...base.res, ...(s.res || {}) };
out.lv = { ...base.lv, ...(s.lv || {}) };
out.troops = { ...base.troops, ...(s.troops || {}) };
const T = s.troops || {};
if (T.sword !== undefined || T.guardian !== undefined || T.banner !== undefined || T.lancer !== undefined) {
out.troops = {
foot: (T.sword || 0) + (T.guardian || 0) + (T.banner || 0),
horse: T.lancer || 0, archer: T.archer || 0, chariot: 0, mage: T.mage || 0,
};
const g = out.kingdoms && out.kingdoms.k1 && out.kingdoms.k1.gar;
if (g) for (const id in g) {
const o = g[id] || {};
g[id] = { foot: (o.sword || 0) + (o.guardian || 0) + (o.banner || 0), horse: o.lancer || 0, archer: o.archer || 0, chariot: 0 };
}
const ms = out.kingdoms && out.kingdoms.k1 && out.kingdoms.k1.marches;
if (ms) for (const m of ms) {
const o = m.troops || {};
m.troops = { foot: (o.sword || 0) + (o.guardian || 0) + (o.banner || 0), horse: o.lancer || 0, archer: o.archer || 0, chariot: 0 };
}
}
out.tier = { ...base.tier, ...(s.tier || {}) };
out.form = s.form || base.form;
out.queue = Array.isArray(s.queue) ? s.queue : [];
out.kingdom = s.kingdom || 'k1';
out.kingdoms = s.kingdoms && typeof s.kingdoms === 'object' ? s.kingdoms : {};
if (!out.kingdoms.k1) {
out.kingdoms.k1 = {
own: s.own || {}, gar: s.gar || {}, mail: s.mail || [],
marches: s.marches || [], castle: s.castle || { x: 47, y: 52 },
palace: s.palace || { holder: null, points: 0, weekEnds: Date.now() + 7 * 864e5 },
alliance: s.alliance || null,
};
}
delete out.own; delete out.gar; delete out.mail; delete out.palace; delete out.alliance;
delete out.marches; delete out.castle;
return out;
} catch (e) { return null; }
}
function save(s) {
s.v = V; s.savedAt = Date.now();
try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {  }
}
function costOf(id, lv) {
const b = BUILD[id]; if (!b) return null;
const k = Math.pow(1.42, lv - 1);
return b.cost.map(c => Math.round(c * k));
}
function timeOf(id, lv) {
const b = BUILD[id]; if (!b) return 0;
return Math.round(b.time * Math.pow(1.3, lv - 1));
}
function canPay(res, cost) {
return cost && res.food >= cost[0] && res.wood >= cost[1] && res.stone >= cost[2] && res.gold >= cost[3];
}
function pay(res, cost) {
res.food -= cost[0]; res.wood -= cost[1]; res.stone -= cost[2]; res.gold -= cost[3];
}
function refund(res, cost) {
res.food += Math.round(cost[0] * .5); res.wood += Math.round(cost[1] * .5);
res.stone += Math.round(cost[2] * .5); res.gold += Math.round(cost[3] * .5);
}
function rates(s) {
const out = { food: 0, wood: 0, stone: 0, gold: 0 };
for (const k in RATE) {
if (k === 'trade') continue;
out[k] += RATE[k].per * (s.lv[RATE[k].from] || 0) * ecoMult(s, k);
}
out.gold += RATE.trade.per * (s.lv.market || 0) * ecoMult(s, 'gold');
out.gold += cityTax(s);
out.gold += 8 * (roomLv(s, 'room_treasury') - 1);
return out;
}
function gateOf(s, id) {
if (id === 'qasr') return BUILD.qasr.max;
if (String(id).indexOf('room_') === 0) return BUILD[id] ? BUILD[id].max : 5;
return Math.min(BUILD[id] ? BUILD[id].max : 10, s.lv.qasr || 1);
}
function power(s) {
let p = 0;
for (const k in s.lv) p += s.lv[k] * 180;
for (const k in s.troops) p += s.troops[k] * (k === 'chariot' ? 30 : k === 'mage' ? 26 : k === 'foot' ? 22 : 20);
for (const k in s.research) p += (s.research[k] || 0) * 60;
return Math.round(p);
}
function tick(s, dtMs) {
const done = [];
const dt = Math.max(0, dtMs);
const r = rates(s);
const cap = CAP(s.lv.warehouse || 1);
for (const k in r) {
s.res[k] = Math.min(cap, s.res[k] + r[k] * dt / 60000);
}
const fin = finishResearch(s);
if (fin) done.push({ id: 'res:' + fin.id, kind: 'research', level: fin.level });
const now = Date.now();
s.queue = s.queue.filter(j => {
if (j.end <= now) {
s.lv[j.id] = Math.max(s.lv[j.id] || 1, (s.lv[j.id] || 1)) + (j.kind === 'build' ? 1 : 0);
done.push(j);
return false;
}
return true;
});
return done;
}
function enqueue(s, id, kind = 'build') {
const lv = (s.lv[id] || 1);
const cost = costOf(id, lv);
if (!canPay(s.res, cost)) return { ok: false, why: 'الموارد لا تكفي' };
if (s.queue.some(j => j.id === id)) return { ok: false, why: 'المبنى قيد الترقية' };
if (s.queue.length >= 2) return { ok: false, why: 'قائمة البناء ممتلئة' };
if (lv >= gateOf(s, id)) return { ok: false, why: id === 'qasr' ? 'القصر في أقصى مستواه' : 'رقّ القصر أولاً' };
pay(s.res, cost);
const ms = Math.round(timeOf(id, lv) * 1000 * buildMult(s));
const job = { id, kind, start: Date.now(), end: Date.now() + ms, cost };
s.queue.push(job);
return { ok: true, job, cost, ms };
}
function msLeft(job) { return Math.max(0, job.end - Date.now()); }
function fmtTime(ms) {
const t = Math.ceil(ms / 1000);
const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s2 = t % 60;
const p = n => String(n).padStart(2, '0');
return h > 0 ? `${h}:${p(m)}:${p(s2)}` : `${m}:${p(s2)}`;
}
function fmt(n) {
n = Math.floor(n);
if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + 'M';
if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'K';
return String(n);
}
const TROOP = {
foot:    { name: 'مشاة',         atk: 12, def: 13, hp: 24, cost: [50, 25, 0, 1] },
horse:   { name: 'فرسان',        atk: 18, def: 9,  hp: 26, cost: [80, 50, 15, 3] },
archer:  { name: 'رماة',         atk: 15, def: 6,  hp: 18, cost: [45, 35, 8, 1] },
chariot: { name: 'عجلات حربية',  atk: 22, def: 11, hp: 40, cost: [120, 90, 40, 6] },
mage:    { name: 'سحرة',         atk: 20, def: 5,  hp: 16, cost: [70, 60, 25, 4] },
};
const LINES = ['foot', 'horse', 'archer', 'chariot'];
const SPECIAL = 'mage';
const COUNTER = { horse: 'archer', archer: 'foot', foot: 'horse', chariot: 'foot' };
const TIER_ATK = 0.18, TIER_DEF = 0.14, TIER_HP = 0.2;
const lineTier = (s, line) => (s.tier && s.tier[line]) || 1;
function tierStats(s, line) {
const t = TROOP[line]; const k = lineTier(s, line) - 1;
return { atk: t.atk * (1 + TIER_ATK * k), def: t.def * (1 + TIER_DEF * k), hp: t.hp * (1 + TIER_HP * k) };
}
function totalTroops(s) { let n = 0; for (const k in (s.troops || {})) n += s.troops[k] || 0; return n; }
function armyCap(s) { return 60 + 20 * (s.lv.barracks || 1) + 15 * (s.lv.stables || 1) + 10 * (s.lv.qasr || 1) + 12 * (roomLv(s, 'room_barracks') - 1) + (capBonus ? capBonus(s) : 0) + heroCapBonus(s); }
function troopPower(t) { let n = 0; for (const k in t) n += (t[k] || 0) * TROOP[k].atk; return n; }
function train(s, type, n) {
const t = TROOP[type]; if (!t) return { ok: false, why: 'نوع غير معروف' };
n = Math.floor(n); if (n <= 0) return { ok: false, why: 'اختر عدداً' };
const room = armyCap(s) - totalTroops(s);
if (room <= 0) return { ok: false, why: 'الجيش وصل سعته — طوّر الثكنات أو الإسطبل' };
n = Math.min(n, room);
const cost = t.cost.map(c => c * n);
if (!canPay(s.res, cost)) return { ok: false, why: 'الموارد لا تكفي' };
pay(s.res, cost);
s.troops[type] = (s.troops[type] || 0) + n;
return { ok: true, n, cost };
}
function garrison(s, id) {
const g = kstate(s).gar || (kstate(s).gar = {});
if (g[id]) return g[id];
const p = findPlace(s, id);
if (!p) return {};
const units = Math.round((p.power || 0) / 26);
const mix = { foot: .5, archer: .25, horse: .2, chariot: .05 };
const out = {};
for (const k in mix) out[k] = Math.round(units * mix[k]);
return out;
}
function setGarrison(s, id, t) { (kstate(s).gar || (kstate(s).gar = {}))[id] = t; }
const sumT = t => { let n = 0; for (const k in t) n += t[k] || 0; return n; };
const dominant = t => { let best = null, n = -1; for (const k in t) if ((t[k] || 0) > n) { n = t[k]; best = k; } return best; };
function strike(t, foe, wallLv, attacking, mult, st) {
const dom = dominant(foe);
let v = 0;
for (const k in t) {
const d = TROOP[k]; if (!d) continue;
const st2 = st ? tierStats(st, k) : d;
const bonus = COUNTER[k] && COUNTER[k] === dom ? 1.5 : 1;
v += (t[k] || 0) * (attacking ? st2.atk : st2.def) * bonus * (mult ? mult(k) : 1);
}
return Math.round(v * (attacking ? 1 : 1 + 0.04 * (wallLv || 0)));
}
function spread(t, n, w) {
const out = {}, keys = Object.keys(t).filter(k => t[k] > 0);
const total = sumT(t);
if (!total || n <= 0) return out;
const wt = k => (w ? w(k) : 1);
let tw = 0; keys.forEach(k => { tw += t[k] * wt(k); });
if (!tw) tw = total;
let left = Math.min(n, total);
keys.forEach((k, i) => {
const share = i === keys.length - 1 ? left : Math.min(t[k], Math.round(n * t[k] * wt(k) / tw));
out[k] = share; left -= share;
});
return out;
}
const minus = (a, b) => { const o = {}; for (const k in a) o[k] = Math.max(0, (a[k] || 0) - (b[k] || 0)); return o; };
function resolveBattle(attackers, defenders, wallLv, mult, st, wf) {
let A = { ...attackers }, D = { ...defenders };
const a0 = sumT(A), d0 = sumT(D);
const lostA = {}, lostD = {}, rounds = [];
let broke = false;
for (let r = 1; r <= 8; r++) {
if (!sumT(A) || !sumT(D)) break;
const sa = strike(A, D, 0, true, mult, st), sd = strike(D, A, wallLv, false);
const kd = Math.min(sumT(D), Math.round(sa / 24)), ka = Math.min(sumT(A), Math.round(sd / 24));
const ld = spread(D, kd), la = spread(A, ka, wf);
for (const k in ld) { lostD[k] = (lostD[k] || 0) + ld[k]; }
for (const k in la) { lostA[k] = (lostA[k] || 0) + la[k]; }
D = minus(D, ld); A = minus(A, la);
rounds.push({ r, sa, sd, kd, ka });
if (sumT(A) > 0 && sumT(A) <= Math.floor(a0 * 0.35)) { broke = true; break; }
}
const win = sumT(D) === 0 && sumT(A) > 0;
return { win, broke, rounds, a0, d0, lostA, lostD, survivors: A, left: D, aLeft: sumT(A), dLeft: sumT(D) };
}
function marchDist(a, b) { return Math.hypot((a.x || 0) - (b.x || 0), (a.y || 0) - (b.y || 0)); }
function marchSeconds(dist) { return Math.max(20, Math.round(20 + dist * 6)); }
function startMarch(s, target, troops) {
const p = target.kind === 'palace' ? worldOf(s).palace : findPlace(s, target.id);
if (!p) return { ok: false, why: 'هدف غير معروف' };
const send = {};
let n = 0;
for (const k in troops) { const c = Math.max(0, Math.floor(troops[k] || 0)); if (c > 0) { send[k] = Math.min(c, s.troops[k] || 0); n += send[k]; } }
if (!n) return { ok: false, why: 'اختر قوات للمسير' };
const dist = marchDist(castleOf(s), p);
const secs = marchSeconds(dist);
for (const k in send) s.troops[k] -= send[k];
const m = {
id: 'm' + Date.now().toString(36), kind: target.kind, target: { kind: target.kind, id: p.id, name: p.name },
troops: send, phase: 'out', sentAt: Date.now(), arriveAt: Date.now() + secs * 1000, travel: secs * 1000, dist,
};
marches(s).push(m);
return { ok: true, march: m, secs };
}
function resolveMarches(s) {
const now = Date.now(), out = [];
const keep = [];
for (const m of marches(s)) {
if (m.arriveAt > now) { keep.push(m); continue; }
if (m.phase === 'back') {
for (const k in m.troops) s.troops[k] = (s.troops[k] || 0) + (m.troops[k] || 0);
out.push({ type: 'return', march: m });
continue;
}
const def = garrison(s, m.target.id);
const wallLv = m.target.kind === 'city' ? 3 : m.target.kind === 'cap' ? 8 : 10;
const fm = formOf(s);
const b = resolveBattle(m.troops, def, wallLv, k => troopMult(s, k) * rowAtk(fm, k) * (1 + heroAtkBonus(s)), s, k => rowShare(fm, k));
const report = {
id: 'r' + Date.now().toString(36) + Math.floor(Math.random() * 99),
ts: now, kind: 'battle', place: m.target.name, placeId: m.target.id, targetKind: m.target.kind,
sent: m.troops, lost: b.lostA, enemy: def, enemyLost: b.lostD,
a0: b.a0, d0: b.d0, rounds: b.rounds.length, win: b.win, read: false,
form: FORMS[fm.preset] ? FORMS[fm.preset].name : 'مخصص',
};
mail(s).unshift(report);
if (b.win) {
if (m.target.kind === 'city') {
own(s)[m.target.id] = 'player';
setGarrison(s, m.target.id, b.survivors);
startHold(s, m.target.id, findPlace(s, m.target.id) ? findPlace(s, m.target.id).power : 1500);
const drop = grantGear(s, DROPS[m.target.id]);
if (drop) report.drop = drop.name;
}
else setGarrison(s, m.target.id, {});
out.push({ type: 'victory', march: m, report });
} else {
setGarrison(s, m.target.id, b.left);
const left = b.aLeft;
if (left > 0) {
m.troops = b.survivors; m.phase = 'back'; m.arriveAt = now + m.travel;
keep.push(m);
}
out.push({ type: 'defeat', march: m, report, back: left > 0 });
}
}
kstate(s).marches = keep;
if (mail(s).length > 60) kstate(s).mail = mail(s).slice(0, 60);
return out;
}
function mail(s) { return kstate(s).mail || (kstate(s).mail = []); }
function unread(s) { return mail(s).filter(r => !r.read).length; }
function readMail(s) { mail(s).forEach(r => { r.read = true; }); }
const RESEARCH = {
silo:   { name: 'مخازن الحبوب',  ic: 'silo',   max: 5, req: [],                 eff: 'food',   per: 0.04, desc: 'إنتاج الطعام +٤٪ لكل مستوى' },
build:  { name: 'هندسة البناء',   ic: 'axe',    max: 5, req: [],                 eff: 'build',  per: 0.04, desc: 'مدة البناء −٤٪ لكل مستوى' },
econ:   { name: 'اقتصاد المملكة', ic: 'scales', max: 5, req: ['silo:1', 'build:1'], eff: 'all',  per: 0.03, desc: 'إنتاج كل الموارد +٣٪ لكل مستوى' },
horse:  { name: 'تدريب الفرسان',  ic: 'horse',  max: 5, req: ['econ:1'],          eff: 'lancer', per: 0.05, desc: 'هجوم الفرسان +٥٪ لكل مستوى' },
shield: { name: 'دروع المشاة',    ic: 'wall',   max: 5, req: ['econ:1'],          eff: 'foot',   per: 0.05, desc: 'هجوم المشاة والحراس +٥٪ لكل مستوى' },
cmd:    { name: 'قيادة الجيوش',   ic: 'banner', max: 5, req: ['horse:1', 'shield:1'], eff: 'cap', per: 8, desc: 'سعة الجيش +٨ لكل مستوى' },
};
const RES_ORDER = ['silo', 'build', 'econ', 'horse', 'shield', 'cmd'];
const resLevel = (s, id) => (s.research && s.research[id]) || 0;
const resBusy = s => (s.rq && s.rq.end > Date.now()) ? s.rq : null;
function resCost(id, lv) {
const k = Math.pow(1.6, lv);
const base = { silo: [700, 300, 0, 25], build: [400, 700, 200, 25], econ: [900, 900, 300, 50], horse: [1100, 700, 400, 60], shield: [900, 600, 700, 60], cmd: [1400, 1000, 600, 90] }[id] || [800, 800, 400, 40];
return base.map(c => Math.round(c * k));
}
function resTime(id, lv, s) {
const base = 90 * Math.pow(1.55, lv);
const lib = s ? Math.max(0.6, 1 - 0.04 * (roomLv(s, 'room_library') - 1)) : 1;
return Math.round(base * lib);
}
function resReqMet(s, id) {
const r = RESEARCH[id]; if (!r) return false;
return r.req.every(q => { const [k, n] = q.split(':'); return resLevel(s, k) >= Number(n); });
}
function canResearch(s, id) {
const r = RESEARCH[id]; if (!r) return { ok: false, why: 'بحث غير معروف' };
if (resLevel(s, id) >= r.max) return { ok: false, why: 'وصل لأقصى مستوى' };
if (resBusy(s)) return { ok: false, why: 'الأكاديمية مشغولة ببحث آخر' };
if (!resReqMet(s, id)) {
const miss = r.req.filter(q => { const [k, n] = q.split(':'); return resLevel(s, k) < Number(n); })
.map(q => RESEARCH[q.split(':')[0]].name + ' ' + q.split(':')[1]).join(' · ');
return { ok: false, why: 'محتاج: ' + miss };
}
const cost = resCost(id, resLevel(s, id));
if (!canPay(s.res, cost)) return { ok: false, why: 'الموارد لا تكفي' };
return { ok: true, why: '', cost };
}
function startResearch(s, id) {
const chk = canResearch(s, id);
if (!chk.ok) return chk;
pay(s.res, chk.cost);
const lv = resLevel(s, id), ms = resTime(id, lv, s) * 1000;
s.rq = { id, start: Date.now(), end: Date.now() + ms, ms };
return { ok: true, ms, cost: chk.cost };
}
function finishResearch(s) {
if (!s.rq || s.rq.end > Date.now()) return null;
const id = s.rq.id;
s.research[id] = resLevel(s, id) + 1;
s.rq = null;
return { id, level: s.research[id] };
}
const roomLv = (s, id) => (s.lv && s.lv[id]) || 1;
const ecoMult = (s, res) => {
let m = 1 + 0.03 * resLevel(s, 'econ');
m *= 1 + 0.02 * (roomLv(s, 'room_throne') - 1) + medalEco(s);
if (res === 'food') m *= 1 + 0.04 * resLevel(s, 'silo');
return m;
};
const buildMult = s => Math.max(0.5, 1 - 0.04 * resLevel(s, 'build'));
const capBonus = s => 8 * resLevel(s, 'cmd');
function troopMult(s, type) {
if (!s) return 1;
if (type === 'horse' || type === 'chariot') return 1 + 0.05 * resLevel(s, 'horse');
if (type === 'foot') return 1 + 0.05 * resLevel(s, 'shield');
return 1;
}
const ROWS = {
front:   { name: 'الأول',   atk: 1.14, share: 2.0 },
mid:     { name: 'الأوسط',  atk: 1.00, share: 1.2 },
back:    { name: 'الخلفي',  atk: 0.94, share: 0.6 },
support: { name: 'الداعم',  atk: 0.84, share: 0.4 },
};
const ROW_ORDER = ['front', 'mid', 'back', 'support'];
const FORMS = {
assault: { name: 'هجوم اللاعب', rows: { chariot: 'front', horse: 'front', foot: 'mid', archer: 'back' } },
castle:  { name: 'دفاع القلعة',  rows: { foot: 'front', archer: 'mid', chariot: 'back', horse: 'support' } },
gather:  { name: 'جمع الموارد',  rows: { foot: 'front', chariot: 'mid', horse: 'back', archer: 'support' } },
pve:     { name: 'قتال الوحوش',  rows: { horse: 'front', chariot: 'mid', foot: 'back', archer: 'support' } },
siege:   { name: 'الحصار',       rows: { chariot: 'front', foot: 'mid', archer: 'back', horse: 'support' } },
custom:  { name: 'مخصص',         rows: { foot: 'front', horse: 'mid', archer: 'back', chariot: 'support' } },
};
function formOf(s) {
const f = (s && s.form) || {};
const base = FORMS[f.preset] || FORMS.assault;
return { preset: FORMS[f.preset] ? f.preset : 'assault', rows: { ...base.rows, ...(f.rows || {}) } };
}
const rowAtk = (fm, line) => (ROWS[fm.rows[line]] || ROWS.mid).atk;
const rowShare = (fm, line) => (ROWS[fm.rows[line]] || ROWS.mid).share;
function setForm(s, preset) {
if (!FORMS[preset]) return { ok: false, why: 'تشكيل غير معروف' };
s.form = { preset, rows: { ...FORMS[preset].rows } };
return { ok: true, preset };
}
function setRow(s, line, row) {
if (!ROWS[row] || !TROOP[line]) return { ok: false, why: 'خانة غير معروفة' };
const fm = formOf(s);
fm.rows[line] = row;
const same = Object.keys(FORMS).find(k => k !== 'custom' && Object.keys(fm.rows).every(l => fm.rows[l] === FORMS[k].rows[l]));
s.form = { preset: same || 'custom', rows: fm.rows };
return { ok: true, preset: s.form.preset };
}
function formFactor(s) {
const fm = formOf(s), t = (s && s.troops) || {};
let n = 0, w = 0;
for (const k in t) { if (!ROWS[fm.rows[k]]) continue; n += (t[k] || 0) * rowAtk(fm, k); w += t[k] || 0; }
return w ? n / w : 1;
}
const RALLY_WINDOW = 4 * 60 * 1000;
function rallyOf(s) { return kstate(s).rally || null; }
function rallyIn(s) { const r = rallyOf(s); return r ? Math.max(0, r.at - Date.now()) : 0; }
function startRally(s, targetId) {
if (!allianceOf(s)) return { ok: false, why: 'الحشد للتحالف — انضم لتحالف أولاً' };
if (rallyOf(s)) return { ok: false, why: 'فيه حشد قائم بالفعل' };
const p = findPlace(s, targetId);
if (!p) return { ok: false, why: 'هدف غير معروف' };
const mine = {};
let n = 0;
for (const k in (s.troops || {})) { const v = s.troops[k] || 0; if (v > 0) { mine[k] = v; s.troops[k] = 0; n += v; } }
if (!n) return { ok: false, why: 'مفيش قوات تدخل بها الحشد' };
const units = Math.max(20, Math.round((p.power || 800) / 26));
const allies = { foot: Math.round(units * .55), archer: Math.round(units * .25), horse: Math.round(units * .15), chariot: Math.round(units * .05) };
const r = { id: 'ral' + Date.now().toString(36), target: { id: p.id, name: p.name, kind: p.kind || 'city' }, at: Date.now() + RALLY_WINDOW, mine, allies, joined: Object.keys(mine).length };
kstate(s).rally = r;
return { ok: true, rally: r };
}
function resolveRallies(s) {
const r = rallyOf(s), out = [];
if (!r || r.at > Date.now()) return out;
const def = garrison(s, r.target.id);
const wallLv = r.target.kind === 'city' ? 3 : r.target.kind === 'cap' ? 8 : 10;
const all = {};
for (const k in r.mine) all[k] = (all[k] || 0) + r.mine[k];
for (const k in r.allies) all[k] = (all[k] || 0) + r.allies[k];
const mineN = sumT(r.mine), allN = sumT(all);
const fm = formOf(s);
const b = resolveBattle(all, def, wallLv, k => rowAtk(fm, k) * (1 + heroAtkBonus(s)), s, k => rowShare(fm, k));
const share = allN ? mineN / allN : 0;
const back = {};
for (const k in b.survivors) { const v = Math.round(b.survivors[k] * share); if (v > 0) back[k] = v; }
for (const k in back) s.troops[k] = (s.troops[k] || 0) + back[k];
const lostMine = {};
for (const k in r.mine) lostMine[k] = Math.max(0, r.mine[k] - (back[k] || 0));
mail(s).unshift({
id: 'r' + Date.now().toString(36) + Math.floor(Math.random() * 99), ts: Date.now(), kind: 'rally',
place: r.target.name, placeId: r.target.id, targetKind: r.target.kind,
sent: r.mine, allies: r.allies, lost: lostMine, enemy: def, enemyLost: b.lostD,
a0: b.a0, d0: b.d0, rounds: b.rounds.length, win: b.win, read: false,
form: FORMS[fm.preset] ? FORMS[fm.preset].name : 'مخصص',
});
if (b.win) {
if (r.target.kind === 'city') { own(s)[r.target.id] = 'player'; setGarrison(s, r.target.id, b.survivors); }
else setGarrison(s, r.target.id, {});
} else setGarrison(s, r.target.id, b.left);
delete kstate(s).rally;
out.push({ type: 'rally', win: b.win, place: r.target.name, back });
return out;
}
const FOUND_COST = [500, 400, 300, 60];
const HOUSE_NAMES = [
{ name: 'تحالف الفجر', tag: 'FJR' },
{ name: 'رايات النصر', tag: 'NSR' },
{ name: 'حرس الساحل', tag: 'SHL' },
];
function foundAlliance(s, name, tag) {
if (allianceOf(s)) return { ok: false, why: 'عندك تحالف بالفعل' };
if ((s.lv.alliance || 0) < 1) return { ok: false, why: 'ابني دار التحالف أولاً' };
const nm = String(name || '').trim(), tg = String(tag || '').trim().toUpperCase();
if (nm.length < 3) return { ok: false, why: 'اسم التحالف قصير' };
if (!/^[A-Z0-9]{2,4}$/.test(tg)) return { ok: false, why: 'الوسم حرفان إلى أربعة أحرف إنجليزية' };
if (!canPay(s.res, FOUND_COST)) return { ok: false, why: 'الموارد لا تكفي' };
pay(s.res, FOUND_COST);
kstate(s).alliance = { name: nm, tag: tg, leader: 'أنت', members: 1, founded: Date.now() };
return { ok: true, alliance: kstate(s).alliance };
}
const HOLD_MS = 10 * 60 * 1000;
const COUNTER_DELAY = 45 * 1000;
function holdsOf(s) { const k = kstate(s); return k.hold || (k.hold = {}); }
function counterOf(s) { const k = kstate(s); return k.counter || (k.counter = []); }
function isHeld(s, id) { return own(s)[id] === 'player' && !holdsOf(s)[id]; }
function holdLeft(s, id) { const t = holdsOf(s)[id]; return t ? Math.max(0, t - Date.now()) : 0; }
function cityTax(s) {
let n = 0;
for (const c of worldOf(s).cities) if (isHeld(s, c.id)) n += Math.round((c.tax || 0) * 0.4);
return n;
}
function startHold(s, id, pwr) {
holdsOf(s)[id] = Date.now() + HOLD_MS;
if (!protectionLeft(s)) counterOf(s).push({ id, at: Date.now() + HOLD_MS + COUNTER_DELAY, power: Math.round((pwr || 1500) * 0.9) });
return holdsOf(s)[id];
}
const rid = () => 'r' + Date.now().toString(36) + Math.floor(Math.random() * 99);
function resolveTerritory(s) {
const out = [], now = Date.now(), h = holdsOf(s);
for (const id of Object.keys(h)) {
if (h[id] > now) continue;
delete h[id];
const p = findPlace(s, id);
mail(s).unshift({ id: rid(), ts: now, kind: 'hold', place: p ? p.name : id, placeId: id, win: true, read: false });
out.push({ type: 'held', id, name: p ? p.name : id });
}
const keep = [];
for (const c of counterOf(s)) {
if (c.at > now) { keep.push(c); continue; }
const p = findPlace(s, c.id);
if (!p || own(s)[c.id] !== 'player') continue;
const mine = garrison(s, c.id);
const units = Math.max(10, Math.round((c.power || 1400) / 26));
const foe = { foot: Math.round(units * .5), archer: Math.round(units * .25), horse: Math.round(units * .2), chariot: Math.round(units * .05) };
const b = resolveBattle(foe, mine, 3, k => 1, s, null);
if (b.win) {
setProtection(s, PROTECT_MS);
delete own(s)[c.id];
setGarrison(s, c.id, b.survivors);
mail(s).unshift({ id: rid(), ts: now, kind: 'counter', place: p.name, placeId: c.id, win: false,
sent: foe, enemy: mine, lost: b.lostA, enemyLost: b.lostD, a0: b.a0, d0: b.d0, rounds: b.rounds.length, read: false });
out.push({ type: 'lost', id: c.id, name: p.name });
} else {
setGarrison(s, c.id, b.left);
mail(s).unshift({ id: rid(), ts: now, kind: 'counter', place: p.name, placeId: c.id, win: true,
sent: foe, enemy: mine, lost: b.lostA, enemyLost: b.lostD, a0: b.a0, d0: b.d0, rounds: b.rounds.length, read: false });
out.push({ type: 'defended', id: c.id, name: p.name });
}
}
kstate(s).counter = keep;
if (mail(s).length > 60) kstate(s).mail = mail(s).slice(0, 60);
return out;
}
const PROTECT_MS = 30 * 60 * 1000;
function protectionLeft(s) {
const k = kstate(s);
return Math.max(0, (k.protectUntil || 0) - Date.now());
}
function setProtection(s, ms) { kstate(s).protectUntil = Date.now() + ms; return kstate(s).protectUntil; }
function wallBonus(s) { return Math.round((0.04 * (s.lv.wall || 1)) * 100); }
function heldCities(s) {
const out = [];
for (const c of worldOf(s).cities) {
if (own(s)[c.id] !== 'player') continue;
const g = garrison(s, c.id);
let n = 0;
for (const k in g) n += g[k] || 0;
out.push({ id: c.id, name: c.name, garrison: n, hold: holdLeft(s, c.id), tax: Math.round((c.tax || 0) * 0.4) });
}
return out;
}
function attackLog(s, n) {
return mail(s).filter(r => r.kind === 'counter' || (r.kind === 'battle' && own(s)[r.placeId] === 'player')).slice(0, n || 5);
}
const QUESTS = [
{ id: 'builder', name: 'باني المدينة', desc: 'ارتقِ ستة مستويات في مباني مدينتك', need: 6,   of: 'build',    reward: [400, 300, 200, 40] },
{ id: 'army',    name: 'جيشك الأول',   desc: 'درّب مئة مقاتل في جيشك',            need: 100, of: 'troops',   reward: [600, 400, 200, 30] },
{ id: 'victory', name: 'أول نصر',      desc: 'انتصر في معركة واحدة',              need: 1,   of: 'wins',     reward: [300, 300, 200, 60] },
{ id: 'land',    name: 'أرض تحت يدك',  desc: 'ثبّت مدينة واحدة تحت يدك',           need: 1,   of: 'held',     reward: [500, 400, 300, 80] },
{ id: 'scholar', name: 'عالم',         desc: 'أنهِ ثلاثة مستويات بحث',             need: 3,   of: 'research', reward: [400, 400, 300, 50] },
];
function questState(s) {
const k = kstate(s), pk = k.peaks || (k.peaks = {}), claimed = k.claimed || (k.claimed = {});
const now = {
build: Object.keys(s.lv || {}).reduce((n, id) => n + Math.max(0, (s.lv[id] || 1) - 1), 0),
troops: totalTroops(s),
wins: mail(s).filter(r => (r.kind === 'battle' || r.kind === 'rally') && r.win).length,
held: heldCities(s).length,
research: Object.keys(s.research || {}).reduce((n, id) => n + (s.research[id] || 0), 0),
};
for (const key in now) pk[key] = Math.max(pk[key] || 0, now[key]);
return QUESTS.map(q => {
const have = pk[q.of] || 0;
return { ...q, have, prog: Math.min(have, q.need), done: have >= q.need, claimed: !!claimed[q.id] };
});
}
function claimQuest(s, id) {
const q = questState(s).find(x => x.id === id);
if (!q) return { ok: false, why: 'مهمة غير معروفة' };
if (q.claimed) return { ok: false, why: 'استلمت مكافأتها من قبل' };
if (!q.done) return { ok: false, why: 'المهمة لم تكتمل بعد' };
kstate(s).claimed[id] = true;
const keys = ['food', 'wood', 'stone', 'gold'];
for (let i = 0; i < 4; i++) s.res[keys[i]] = (s.res[keys[i]] || 0) + q.reward[i];
return { ok: true, reward: q.reward };
}
const TIERS = [
{ id: 1, name: 'أسطوري',   color: '#E8B34A' },
{ id: 2, name: 'ملحمي',    color: '#B07BE3' },
{ id: 3, name: 'نادر',     color: '#4FA3E3' },
{ id: 4, name: 'غير عادي', color: '#5FBF7F' },
{ id: 5, name: 'عادي',     color: '#9AA5AE' },
];
const HEROES = [
{ id: 'h1',  name: 'فارس السَّرى',  tier: 1, cls: 'رمح', atk: 1250, def: 980,  hp: 6400, skill: { n: 'اندفاع الفجر',   d: 'أول ضربة في المسير أقوى' }, art: 1 },
{ id: 'h2',  name: 'رامي السهام',    tier: 1, cls: 'قوس', atk: 1410, def: 620,  hp: 5900, skill: { n: 'مطر بعيد',      d: 'يضرب قبل التحام الصفوف' },  art: 2 },
{ id: 'h3',  name: 'حارس الحصن',     tier: 2, cls: 'درع', atk: 760,  def: 1680, hp: 8200, skill: { n: 'الجدار الحي',   d: 'يخفض خسائر الحامية' },      art: 3 },
{ id: 'h4',  name: 'حكيم النار',     tier: 2, cls: 'سحر', atk: 1530, def: 540,  hp: 5100, skill: { n: 'لهيب الصف',     d: 'يحرق الصف الأول للعدو' },   art: 4 },
{ id: 'h5',  name: 'سيف الفجر',      tier: 3, cls: 'سيف', atk: 1320, def: 870,  hp: 6300, skill: { n: 'ضربة مزدوجة',   d: 'جولة إضافية عند التفوق' },  art: 5 },
{ id: 'h6',  name: 'حامل الراية',    tier: 3, cls: 'راية', atk: 980, def: 1140, hp: 7000, skill: { n: 'ثبات الجيش',    d: 'يرفع روح الجيش في الطريق' }, art: 6 },
{ id: 'h7',  name: 'ساجد الليل',     tier: 4, cls: 'درع' }, { id: 'h8',  name: 'مُرهف الرمح',   tier: 4, cls: 'رمح' },
{ id: 'h9',  name: 'صقر البادية',    tier: 4, cls: 'قوس' }, { id: 'h10', name: 'ناظم العقد',    tier: 4, cls: 'سحر' },
{ id: 'h11', name: 'خطّاف السيف',    tier: 4, cls: 'سيف' }, { id: 'h12', name: 'ناشر البيرق',   tier: 4, cls: 'راية' },
{ id: 'h13', name: 'عابد الصحراء',   tier: 4, cls: 'رمح' }, { id: 'h14', name: 'ساكن الريح',    tier: 4, cls: 'قوس' },
{ id: 'h15', name: 'دِرع الليل',     tier: 4, cls: 'درع' }, { id: 'h16', name: 'مُوقد الجمر',   tier: 4, cls: 'سحر' },
{ id: 'h17', name: 'حاد الشفرة',     tier: 5, cls: 'سيف' }, { id: 'h18', name: 'رافع العلم',    tier: 5, cls: 'راية' },
{ id: 'h19', name: 'ظل الساحل',      tier: 5, cls: 'قوس' }, { id: 'h20', name: 'حصان الريح',    tier: 5, cls: 'رمح' },
{ id: 'h21', name: 'صخرة الجنوب',    tier: 5, cls: 'درع' }, { id: 'h22', name: 'كاتب الرمل',    tier: 5, cls: 'سحر' },
{ id: 'h23', name: 'صارم الوادي',    tier: 5, cls: 'سيف' }, { id: 'h24', name: 'حامل اللواء',   tier: 5, cls: 'راية' },
{ id: 'h25', name: 'نجمة الغروب',    tier: 5, cls: 'قوس' }, { id: 'h26', name: 'مطعان الخيل',   tier: 5, cls: 'رمح' },
{ id: 'h27', name: 'سور المدينة',    tier: 5, cls: 'درع' }, { id: 'h28', name: 'لهيب الفجر',    tier: 5, cls: 'سحر' },
{ id: 'h29', name: 'ماضي الحدّ',     tier: 5, cls: 'سيف' }, { id: 'h30', name: 'خافق الراية',   tier: 5, cls: 'راية' },
{ id: 'h31', name: 'رفيق الدرب',     tier: 5, cls: 'قوس' }, { id: 'h32', name: 'عالي الصوت',    tier: 5, cls: 'رمح' },
{ id: 'h33', name: 'ثابت القدم',     tier: 5, cls: 'درع' }, { id: 'h34', name: 'حكيم السحر',    tier: 5, cls: 'سحر' },
{ id: 'h35', name: 'صافي الذهن',     tier: 5, cls: 'سيف' }, { id: 'h36', name: 'صاحب الراية',   tier: 5, cls: 'راية' },
].map(h => {
if (h.atk) return h;
const base = { 4: 700, 5: 520 }[h.tier] || 520;
const k = { 'رمح': [1, .8, 1], 'قوس': [1.1, .55, .95], 'درع': [.7, 1.3, 1.25], 'سيف': [1.05, .8, 1], 'سحر': [1.15, .5, .9], 'راية': [.85, .95, 1.1] }[h.cls] || [1, 1, 1];
return { ...h, atk: Math.round(base * k[0]), def: Math.round(base * k[1]), hp: Math.round(base * 5 * k[2]), skill: { n: 'مهارة ' + h.cls, d: 'تزيد قوة ' + h.cls }, art: 0 };
});
const heroOf = id => HEROES.find(h => h.id === id) || null;
const tierOf = t => TIERS.find(x => x.id === t) || TIERS[4];
const heroesWithArt = () => HEROES.filter(h => h.art);
function activeHeroes(s) { const k = kstate(s); return k.heroes || (k.heroes = []); }
function toggleHero(s, id) {
const a = activeHeroes(s), i = a.indexOf(id);
if (i >= 0) { a.splice(i, 1); return { ok: true, on: false }; }
if (a.length >= 3) return { ok: false, why: 'الميدان يستقبل ثلاثة أبطال' };
if (!heroOf(id) || !heroOf(id).art) return { ok: false, why: 'هذا البطل لم ينزل بعد' };
a.push(id); return { ok: true, on: true };
}
function heroAtkBonus(s) {
let n = 0;
for (const id of activeHeroes(s)) { const h = heroOf(id); if (h) n += h.atk; }
const hall = 1 + 0.05 * (roomLv(s, 'room_hall') - 1);
return Math.min(0.45, (n / 12000) * hall + gearAtk(s) / 4000 + medalAtk(s));
}
function heroCapBonus(s) { return 25 * activeHeroes(s).length + Math.round(gearHp(s) / 100); }
const SLOTS = [
{ id: 'weapon',  name: 'سلاح' },
{ id: 'armour',  name: 'درع' },
{ id: 'helmet',  name: 'خوذة' },
{ id: 'trinket', name: 'حلية' },
];
const GEAR = {
w1: { name: 'رمح الصحراء',    slot: 'weapon',  tier: 3, atk: 90,  hp: 0,   from: 'مدينة الرمل' },
a1: { name: 'درع النخيل',     slot: 'armour',  tier: 3, atk: 0,   hp: 240, from: 'قرية النخيل' },
h1: { name: 'خوذة البوادي',   slot: 'helmet',  tier: 3, atk: 40,  hp: 160, from: 'مخيم البوادي' },
t1: { name: 'خاتم الساحل',    slot: 'trinket', tier: 3, atk: 60,  hp: 120, from: 'برج الساحل' },
w2: { name: 'سيف الشمال',     slot: 'weapon',  tier: 2, atk: 160, hp: 0,   from: 'عاصمة الشمال' },
a2: { name: 'درع العاصمة',    slot: 'armour',  tier: 2, atk: 0,   hp: 420, from: 'قصر المملكة' },
};
const DROPS = { c1: 'w1', c2: 'a1', c3: 'h1', c4: 't1', k1c: 'w2', palace: 'a2' };
function gearOwned(s) { const k = kstate(s); return k.gear || (k.gear = {}); }
function equipOf(s) { const k = kstate(s); return k.equip || (k.equip = {}); }
function grantGear(s, id) {
if (!GEAR[id]) return null;
const g = gearOwned(s);
if (g[id]) return null;
g[id] = true;
return GEAR[id];
}
function equipItem(s, heroId, itemId) {
const it = GEAR[itemId];
if (!it) return { ok: false, why: 'قطعة غير معروفة' };
if (!gearOwned(s)[itemId]) return { ok: false, why: 'مش عندك القطعة دي' };
const e = equipOf(s);
const mine = e[heroId] || (e[heroId] = {});
for (const h in e) if (e[h][it.slot] === itemId) delete e[h][it.slot];
mine[it.slot] = itemId;
return { ok: true, slot: it.slot };
}
function unequip(s, heroId, slot) {
const e = equipOf(s);
if (e[heroId]) delete e[heroId][slot];
return { ok: true };
}
function heroGear(heroId, s) {
const out = {};
const e = equipOf(s)[heroId] || {};
for (const slot in e) { const it = GEAR[e[slot]]; if (it) out[slot] = { id: e[slot], ...it }; }
return out;
}
function gearAtk(s) {
let n = 0;
for (const h in equipOf(s)) for (const slot in equipOf(s)[h]) { const it = GEAR[equipOf(s)[h][slot]]; if (it) n += it.atk; }
return n;
}
function gearHp(s) {
let n = 0;
for (const h in equipOf(s)) for (const slot in equipOf(s)[h]) { const it = GEAR[equipOf(s)[h][slot]]; if (it) n += it.hp; }
return n;
}
const MEDALS = [
{ id: 'mv', name: 'وسام أول نصر',  of: 'wins',  need: 1, atk: 0.02, eco: 0 },
{ id: 'ml', name: 'وسام الأرض',    of: 'held',  need: 1, atk: 0,    eco: 0.02 },
{ id: 'mb', name: 'وسام الباني',   of: 'build', need: 6, atk: 0,    eco: 0.03 },
{ id: 'ms', name: 'وسام العالم',   of: 'res',   need: 3, atk: 0.01, eco: 0.01 },
];
function medalsEarned(s) {
const k = kstate(s), pk = k.peaks || (k.peaks = {});
const now = {
wins: mail(s).filter(r => (r.kind === 'battle' || r.kind === 'rally') && r.win).length,
held: heldCities(s).length,
build: Object.keys(s.lv || {}).reduce((n, id) => n + Math.max(0, (s.lv[id] || 1) - 1), 0),
res: Object.keys(s.research || {}).reduce((n, id) => n + (s.research[id] || 0), 0),
};
for (const key in now) pk[key] = Math.max(pk[key] || 0, now[key]);
return MEDALS.filter(m => (pk[m.of] || 0) >= m.need);
}
function medalAtk(s) { return medalsEarned(s).reduce((n, m) => n + m.atk, 0); }
function medalEco(s) { return medalsEarned(s).reduce((n, m) => n + m.eco, 0); }
__reg['sim'].RATE=RATE;
__reg['sim'].BUILD=BUILD;
__reg['sim'].KINGDOMS=KINGDOMS;
__reg['sim'].kingdomId=kingdomId;
__reg['sim'].kingdomOf=kingdomOf;
__reg['sim'].worldOf=worldOf;
__reg['sim'].palaceInfo=palaceInfo;
__reg['sim'].findPlace=findPlace;
__reg['sim'].castleOf=castleOf;
__reg['sim'].allianceOf=allianceOf;
__reg['sim'].TROOP=TROOP;
__reg['sim'].LINES=LINES;
__reg['sim'].SPECIAL=SPECIAL;
__reg['sim'].COUNTER=COUNTER;
__reg['sim'].TIER_ATK=TIER_ATK;
__reg['sim'].TIER_DEF=TIER_DEF;
__reg['sim'].TIER_HP=TIER_HP;
__reg['sim'].lineTier=lineTier;
__reg['sim'].RESEARCH=RESEARCH;
__reg['sim'].RES_ORDER=RES_ORDER;
__reg['sim'].resLevel=resLevel;
__reg['sim'].resBusy=resBusy;
__reg['sim'].roomLv=roomLv;
__reg['sim'].ecoMult=ecoMult;
__reg['sim'].buildMult=buildMult;
__reg['sim'].capBonus=capBonus;
__reg['sim'].ROWS=ROWS;
__reg['sim'].ROW_ORDER=ROW_ORDER;
__reg['sim'].FORMS=FORMS;
__reg['sim'].rowAtk=rowAtk;
__reg['sim'].rowShare=rowShare;
__reg['sim'].RALLY_WINDOW=RALLY_WINDOW;
__reg['sim'].FOUND_COST=FOUND_COST;
__reg['sim'].HOUSE_NAMES=HOUSE_NAMES;
__reg['sim'].HOLD_MS=HOLD_MS;
__reg['sim'].COUNTER_DELAY=COUNTER_DELAY;
__reg['sim'].PROTECT_MS=PROTECT_MS;
__reg['sim'].QUESTS=QUESTS;
__reg['sim'].TIERS=TIERS;
__reg['sim'].HEROES=HEROES;
__reg['sim'].heroOf=heroOf;
__reg['sim'].tierOf=tierOf;
__reg['sim'].heroesWithArt=heroesWithArt;
__reg['sim'].SLOTS=SLOTS;
__reg['sim'].GEAR=GEAR;
__reg['sim'].DROPS=DROPS;
__reg['sim'].MEDALS=MEDALS;
__reg['sim'].kstate=kstate;
__reg['sim'].own=own;
__reg['sim'].cards=cards;
__reg['sim'].marches=marches;
__reg['sim'].canOccupy=canOccupy;
__reg['sim'].canTakeCapital=canTakeCapital;
__reg['sim'].palaceState=palaceState;
__reg['sim'].palaceContest=palaceContest;
__reg['sim'].canTeleport=canTeleport;
__reg['sim'].teleportTo=teleportTo;
__reg['sim'].buyTeleport=buyTeleport;
__reg['sim'].newState=newState;
__reg['sim'].load=load;
__reg['sim'].save=save;
__reg['sim'].costOf=costOf;
__reg['sim'].timeOf=timeOf;
__reg['sim'].canPay=canPay;
__reg['sim'].pay=pay;
__reg['sim'].refund=refund;
__reg['sim'].rates=rates;
__reg['sim'].gateOf=gateOf;
__reg['sim'].power=power;
__reg['sim'].tick=tick;
__reg['sim'].enqueue=enqueue;
__reg['sim'].msLeft=msLeft;
__reg['sim'].fmtTime=fmtTime;
__reg['sim'].fmt=fmt;
__reg['sim'].tierStats=tierStats;
__reg['sim'].totalTroops=totalTroops;
__reg['sim'].armyCap=armyCap;
__reg['sim'].troopPower=troopPower;
__reg['sim'].train=train;
__reg['sim'].garrison=garrison;
__reg['sim'].setGarrison=setGarrison;
__reg['sim'].resolveBattle=resolveBattle;
__reg['sim'].marchDist=marchDist;
__reg['sim'].marchSeconds=marchSeconds;
__reg['sim'].startMarch=startMarch;
__reg['sim'].resolveMarches=resolveMarches;
__reg['sim'].mail=mail;
__reg['sim'].unread=unread;
__reg['sim'].readMail=readMail;
__reg['sim'].resCost=resCost;
__reg['sim'].resTime=resTime;
__reg['sim'].resReqMet=resReqMet;
__reg['sim'].canResearch=canResearch;
__reg['sim'].startResearch=startResearch;
__reg['sim'].finishResearch=finishResearch;
__reg['sim'].troopMult=troopMult;
__reg['sim'].formOf=formOf;
__reg['sim'].setForm=setForm;
__reg['sim'].setRow=setRow;
__reg['sim'].formFactor=formFactor;
__reg['sim'].rallyOf=rallyOf;
__reg['sim'].rallyIn=rallyIn;
__reg['sim'].startRally=startRally;
__reg['sim'].resolveRallies=resolveRallies;
__reg['sim'].foundAlliance=foundAlliance;
__reg['sim'].holdsOf=holdsOf;
__reg['sim'].counterOf=counterOf;
__reg['sim'].isHeld=isHeld;
__reg['sim'].holdLeft=holdLeft;
__reg['sim'].cityTax=cityTax;
__reg['sim'].startHold=startHold;
__reg['sim'].resolveTerritory=resolveTerritory;
__reg['sim'].protectionLeft=protectionLeft;
__reg['sim'].setProtection=setProtection;
__reg['sim'].wallBonus=wallBonus;
__reg['sim'].heldCities=heldCities;
__reg['sim'].attackLog=attackLog;
__reg['sim'].questState=questState;
__reg['sim'].claimQuest=claimQuest;
__reg['sim'].activeHeroes=activeHeroes;
__reg['sim'].toggleHero=toggleHero;
__reg['sim'].heroAtkBonus=heroAtkBonus;
__reg['sim'].heroCapBonus=heroCapBonus;
__reg['sim'].gearOwned=gearOwned;
__reg['sim'].equipOf=equipOf;
__reg['sim'].grantGear=grantGear;
__reg['sim'].equipItem=equipItem;
__reg['sim'].unequip=unequip;
__reg['sim'].heroGear=heroGear;
__reg['sim'].gearAtk=gearAtk;
__reg['sim'].gearHp=gearHp;
__reg['sim'].medalsEarned=medalsEarned;
__reg['sim'].medalAtk=medalAtk;
__reg['sim'].medalEco=medalEco;
})();
__reg['art']={};
(()=>{const exports=__reg['art'];
const TW = 64, TH = 32; // iso tile size in css px at zoom 1
const ex = [TW / 2, TH / 2];
const ey = [-TW / 2, TH / 2];
function rng(seed) {
let a = seed >>> 0;
return function () {
a |= 0; a = (a + 0x6D2B79F5) | 0;
let t = Math.imul(a ^ (a >>> 15), 1 | a);
t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
}
const H = {};
function hx(c) { if (Array.isArray(c)) return c; if (H[c]) return H[c]; const s = c.replace('#', ''); const v = [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)]; H[c] = v; return v; }
function css(v) { return 'rgb(' + (v[0] | 0) + ',' + (v[1] | 0) + ',' + (v[2] | 0) + ')'; }
function rgba(v, a) { return 'rgba(' + (v[0] | 0) + ',' + (v[1] | 0) + ',' + (v[2] | 0) + ',' + a + ')'; }
function mix(a, b, t) { const A = hx(a), B = hx(b); return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]; }
function sh(c, f) { const v = hx(c); return [Math.min(255, v[0] * f), Math.min(255, v[1] * f), Math.min(255, v[2] * f)]; }
function warm(c, amt) { const v = hx(c); return [Math.min(255, v[0] + amt * 18), Math.min(255, v[1] + amt * 9), Math.min(255, v[2] - amt * 4)]; }
let NOISE = null, GRAIN = null;
function noisePattern(ctx) {
if (!NOISE) {
const c = document.createElement('canvas'); c.width = c.height = 128;
const g = c.getContext('2d'); const im = g.createImageData(128, 128);
const r = rng(7);
for (let i = 0; i < 128 * 128; i++) {
const n = r(); const v = n < .5 ? 0 : 255;
im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v;
im.data[i * 4 + 3] = Math.abs(n - .5) * 150;
}
g.putImageData(im, 0, 0); NOISE = c;
}
return ctx.createPattern(NOISE, 'repeat');
}
function grainPattern(ctx) {
if (!GRAIN) {
const c = document.createElement('canvas'); c.width = c.height = 64;
const g = c.getContext('2d'); const r = rng(31);
for (let i = 0; i < 900; i++) {
g.fillStyle = r() > .5 ? 'rgba(255,245,225,' + (.05 + r() * .18) + ')' : 'rgba(40,26,12,' + (.04 + r() * .14) + ')';
const s = .6 + r() * 1.6; g.fillRect(r() * 64, r() * 64, s, s);
}
GRAIN = c;
}
return ctx.createPattern(GRAIN, 'repeat');
}
function quad(O, w, d, h) {
const A = [O[0], O[1]];
const B = [O[0] + ex[0] * w, O[1] + ex[1] * w];
const C = [O[0] + ex[0] * w + ey[0] * d, O[1] + ex[1] * w + ey[1] * d];
const D = [O[0] + ey[0] * d, O[1] + ey[1] * d];
return { A, B, C, D, h };
}
function up(p, h) { return [p[0], p[1] - h]; }
function path(ctx, pts) {
ctx.beginPath();
ctx.moveTo(pts[0][0], pts[0][1]);
for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
ctx.closePath();
}
function bbox(pts) {
let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
for (const p of pts) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; }
return [x0, y0, x1, y1];
}
function face(ctx, pts, base, o = {}) {
const b = bbox(pts);
path(ctx, pts);
const g = o.flat ? null : (o.dir === 'h'
? ctx.createLinearGradient(b[0], b[1], b[2], b[3])
: ctx.createLinearGradient(0, b[1], 0, b[3]));
if (g) {
const top = o.lighten == null ? 1.05 : 1 + o.lighten;
const bot = o.darken == null ? .16 : 1 - o.darken;
g.addColorStop(0, css(sh(base, top)));
g.addColorStop(.72, css(sh(base, 1 - (1 - bot) * .42)));
g.addColorStop(1, css(sh(base, bot)));
ctx.fillStyle = g;
} else ctx.fillStyle = css(base);
ctx.fill();
if (o.tex !== false) {
ctx.save(); ctx.clip();
ctx.globalAlpha = o.texA == null ? .16 : o.texA;
ctx.fillStyle = noisePattern(ctx);
ctx.fillRect(b[0] - 2, b[1] - 2, b[2] - b[0] + 4, b[3] - b[1] + 4);
ctx.globalAlpha = o.grainA == null ? .12 : o.grainA;
ctx.fillStyle = grainPattern(ctx);
ctx.fillRect(b[0] - 2, b[1] - 2, b[2] - b[0] + 4, b[3] - b[1] + 4);
if (o.courses) {
const gap = o.courses, n = Math.ceil((b[3] - b[1]) / gap) + 1;
ctx.globalAlpha = 1;
for (let i = 1; i < n; i++) {
const y = b[1] + i * gap;
ctx.beginPath(); ctx.moveTo(b[0] - 4, y); ctx.lineTo(b[2] + 4, y);
ctx.strokeStyle = 'rgba(60,44,26,.16)'; ctx.lineWidth = 1; ctx.stroke();
const off = (i % 2) * gap * 1.4;
for (let x = b[0] + off; x < b[2] + 4; x += gap * 2.8) {
ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + gap);
ctx.strokeStyle = 'rgba(60,44,26,.10)'; ctx.lineWidth = 1; ctx.stroke();
}
ctx.beginPath(); ctx.moveTo(b[0] - 4, y - .8); ctx.lineTo(b[2] + 4, y - .8);
ctx.strokeStyle = 'rgba(255,244,214,.10)'; ctx.stroke();
}
}
ctx.restore();
}
if (o.rim !== false) {
ctx.save(); path(ctx, pts); ctx.clip();
ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]);
ctx.strokeStyle = 'rgba(255,240,206,.30)'; ctx.lineWidth = 1.6; ctx.stroke();
ctx.restore();
}
if (o.line !== false) { path(ctx, pts); ctx.strokeStyle = o.line || 'rgba(38,24,12,.30)'; ctx.lineWidth = o.lw || 1; ctx.stroke(); }
}
function box(ctx, O, w, d, h, col, o = {}) {
const q = quad(O, w, d, h);
face(ctx, [q.C, q.D, up(q.D, h), up(q.C, h)], col.left || sh(col.top, .80), Object.assign({}, o, { lighten: .04, darken: .26 }));
face(ctx, [q.B, q.C, up(q.C, h), up(q.B, h)], col.right || sh(col.top, .60), Object.assign({}, o, { lighten: .02, darken: .30 }));
face(ctx, [up(q.A, h), up(q.B, h), up(q.C, h), up(q.D, h)], col.top, Object.assign({}, o, { dir: 'h', lighten: .16, darken: .04 }));
return { A: up(q.A, h), B: up(q.B, h), C: up(q.C, h), D: up(q.D, h) };
}
function shadow(ctx, O, w, d, o = {}) {
const q = quad(O, w, d, 0);
const cx = (q.A[0] + q.C[0]) / 2 + (o.dx || 6), cy = (q.A[1] + q.C[1]) / 2 + (o.dy || 3);
ctx.save();
ctx.translate(cx, cy);
ctx.scale(1, TH / TW);
const r = (w + d) * TW / 4 * .66;
const g = ctx.createRadialGradient(0, 0, r * .1, 0, 0, r);
g.addColorStop(0, 'rgba(22,16,8,' + (o.a || .42) + ')');
g.addColorStop(.62, 'rgba(20,14,6,' + (o.a || .42) * .6 + ')');
g.addColorStop(1, 'rgba(20,14,6,0)');
ctx.fillStyle = g;
ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
ctx.restore();
}
function gable(ctx, q, rh, col, o = {}) {
const k = o.ov == null ? 1.08 : o.ov;
const cx = (q.A[0] + q.C[0]) / 2, cy = (q.A[1] + q.C[1]) / 2;
const S = p => [cx + (p[0] - cx) * k, cy + (p[1] - cy) * k];
const A = S(up(q.A, q.h)), B = S(up(q.B, q.h)), C = S(up(q.C, q.h)), D = S(up(q.D, q.h));
const m1 = [(A[0] + D[0]) / 2, (A[1] + D[1]) / 2 - rh];
const m2 = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2 - rh];
face(ctx, [m1, m2, C, B], col.roof, { dir: 'h', lighten: .26, darken: .10, texA: .2 });
if (o.tiles !== false) tileRows(ctx, [m1, m2, C, B], 5);
face(ctx, [m1, m2, C, D], sh(col.roof, .78), { dir: 'h', lighten: .12, darken: .14, texA: .2 });
if (o.tiles !== false) tileRows(ctx, [m1, m2, C, D], 5);
face(ctx, [B, C, m2], sh(col.wall || col.roof, .62), { texA: .3 });
ctx.beginPath(); ctx.moveTo(m1[0], m1[1]); ctx.lineTo(m2[0], m2[1]);
ctx.strokeStyle = o.ridge || 'rgba(255,242,212,.4)'; ctx.lineWidth = 1.6; ctx.stroke();
ctx.beginPath(); ctx.moveTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.lineTo(D[0], D[1]);
ctx.strokeStyle = 'rgba(30,18,8,.35)'; ctx.lineWidth = 2; ctx.stroke();
return [m1, m2];
}
function tileRows(ctx, pts, n) {
const [p0, p1, p2, p3] = pts;
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
ctx.save(); path(ctx, pts); ctx.clip();
for (let i = 1; i < n; i++) {
const t = i / n;
const a = lerp(p0, p3, t), b = lerp(p1, p2, t);
ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
ctx.strokeStyle = 'rgba(40,22,10,.22)'; ctx.lineWidth = 1; ctx.stroke();
ctx.beginPath(); ctx.moveTo(a[0], a[1] - 1); ctx.lineTo(b[0], b[1] - 1);
ctx.strokeStyle = 'rgba(255,236,200,.18)'; ctx.lineWidth = 1; ctx.stroke();
for (let j = 1; j < 6; j++) {
const u = (j + (i % 2) * .5) / 6;
const q = lerp(a, b, u);
ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0], q[1] - (p2[1] - p1[1]) / n * 1.0);
ctx.strokeStyle = 'rgba(40,22,10,.13)'; ctx.stroke();
}
}
ctx.restore();
}
function pyramid(ctx, q, rh, col, o = {}) {
const A = up(q.A, q.h), B = up(q.B, q.h), C = up(q.C, q.h), D = up(q.D, q.h);
const apex = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2 - rh];
face(ctx, [apex, C, B], col.roof, { dir: 'h', lighten: .22, darken: .2 });
face(ctx, [apex, C, D], sh(col.roof, .74), { dir: 'h', lighten: .1, darken: .24 });
return apex;
}
function dome(ctx, cx, cy, rx, ry, h, col) {
const pts = [];
const N = 28;
for (let i = 0; i <= N; i++) {
const t = i / N;
const a = Math.PI * (1 - t);
const bulge = 1 + .22 * Math.sin(Math.PI * Math.min(1, t * 1.8));
pts.push([cx + Math.cos(a) * rx * bulge, cy - h - Math.sin(a) * ry * (1 + .45 * Math.sin(Math.PI * t))]);
}
pts.push([cx + rx, cy - h + ry * .1], [cx - rx, cy - h + ry * .1]);
path(ctx, pts);
const g = ctx.createRadialGradient(cx - rx * .38, cy - h - ry * .95, ry * .12, cx - rx * .1, cy - h + ry * .1, rx * 1.5);
g.addColorStop(0, css(sh(col, 1.46)));
g.addColorStop(.3, css(sh(col, 1.14)));
g.addColorStop(.66, css(col));
g.addColorStop(.92, css(sh(col, .6)));
g.addColorStop(1, css(sh(col, .44)));
ctx.fillStyle = g; ctx.fill();
ctx.save(); path(ctx, pts); ctx.clip();
for (let i = -2; i <= 2; i++) {
ctx.beginPath(); ctx.ellipse(cx + i * rx * .46, cy - h - ry * .55, Math.abs(rx * .12) + 1, ry * 1.5, 0, 0, 7);
ctx.strokeStyle = 'rgba(90,58,16,.14)'; ctx.lineWidth = 1.1; ctx.stroke();
}
ctx.beginPath(); ctx.ellipse(cx - rx * .34, cy - h - ry * .72, rx * .3, ry * .42, -.5, 0, 7);
ctx.fillStyle = 'rgba(255,246,214,.28)'; ctx.fill();
ctx.restore();
ctx.beginPath(); ctx.ellipse(cx, cy - h + ry * .04, rx * 1.01, ry * .16, 0, 0, 7);
ctx.fillStyle = css(sh(col, .74)); ctx.fill();
}
function openings(ctx, facePts, rows, cols, o = {}) {
const [p0, p1, p2, p3] = facePts;
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const at = (u, v) => {
const top = lerp(p0, p1, u), bot = lerp(p3, p2, u);
return lerp(top, bot, v);
};
const w = o.w || .1, h = o.h || .12;
for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
const u = (c + .5) / cols, v = o.v0 != null ? o.v0 + r * (o.dv || .18) : .3 + r * .22;
const a = at(u - w, v), b = at(u + w, v), d = at(u + w, v + h), e = at(u - w, v + h);
const g = ctx.createLinearGradient(a[0], a[1], e[0], e[1]);
g.addColorStop(0, o.lit || '#ffd489'); g.addColorStop(1, o.dark || '#8a4d18');
face(ctx, [a, b, d, e], [0, 0, 0], { flat: true, tex: false });
ctx.fillStyle = g; path(ctx, [a, b, d, e]); ctx.fill();
path(ctx, [a, b, d, e]); ctx.strokeStyle = 'rgba(30,18,6,.5)'; ctx.lineWidth = .8; ctx.stroke();
}
}
__reg['art'].TW=TW;
__reg['art'].TH=TH;
__reg['art'].ex=ex;
__reg['art'].ey=ey;
__reg['art'].rng=rng;
__reg['art'].hx=hx;
__reg['art'].css=css;
__reg['art'].rgba=rgba;
__reg['art'].mix=mix;
__reg['art'].sh=sh;
__reg['art'].warm=warm;
__reg['art'].noisePattern=noisePattern;
__reg['art'].grainPattern=grainPattern;
__reg['art'].quad=quad;
__reg['art'].up=up;
__reg['art'].path=path;
__reg['art'].face=face;
__reg['art'].box=box;
__reg['art'].shadow=shadow;
__reg['art'].gable=gable;
__reg['art'].pyramid=pyramid;
__reg['art'].dome=dome;
__reg['art'].openings=openings;
})();
__reg['ui']={};
(()=>{const exports=__reg['ui'];
const {worldOf, castleOf, own, mail, RESEARCH, resLevel, resCost, resTime, canResearch, resBusy, TROOP, COUNTER, totalTroops, armyCap, garrison, marchDist, marchSeconds, holdLeft, fmtTime} = __reg['sim'];
const u = n => `calc(${n} * var(--u))`;
const R = (x, y, w, h) => `left:${u(x)};top:${u(y)};width:${u(w)};height:${u(h)}`;
const RB = (x, w, h, b) => `left:${u(x)};bottom:${u(b)};width:${u(w)};height:${u(h)}`;
const g = (a, b, c) => `<defs><linearGradient id="gg${a.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs>`;
const GOLD = g('#FFE18A', '#D5A64B', '#795321');
const IC = {
grain: `<svg viewBox="0 0 96 96">${GOLD}<path d="M48 84V34" stroke="#795321" stroke-width="5" stroke-linecap="round"/><path d="M48 44c-12-3-18-12-18-22 12 0 18 9 18 22zM48 44c12-3 18-12 18-22-12 0-18 9-18 22z" fill="url(#ggFFE18A)" stroke="#795321" stroke-width="3"/><path d="M48 62c-13-3-20-13-20-24 13 0 20 10 20 24zM48 62c13-3 20-13 20-24-13 0-20 10-20 24z" fill="url(#ggFFE18A)" stroke="#795321" stroke-width="3"/><path d="M30 84h36" stroke="#D5A64B" stroke-width="5" stroke-linecap="round"/></svg>`,
wood: `<svg viewBox="0 0 96 96">${GOLD}<rect x="16" y="34" width="64" height="18" rx="9" fill="#A98145" stroke="#5A3D18" stroke-width="3"/><ellipse cx="24" cy="43" rx="7" ry="9" fill="#E8D4A7" stroke="#5A3D18" stroke-width="3"/><rect x="20" y="56" width="56" height="16" rx="8" fill="#8C6330" stroke="#4A3013" stroke-width="3"/><ellipse cx="26" cy="64" rx="6" ry="8" fill="#D8BE8C" stroke="#4A3013" stroke-width="3"/></svg>`,
stone: `<svg viewBox="0 0 96 96">${GOLD}<path d="M18 62l12-22 20-4 12 18-8 16z" fill="#D8C5A1" stroke="#6B5A47" stroke-width="3"/><path d="M46 66l10-18 16 4 6 16-12 8z" fill="#C6B08C" stroke="#6B5A47" stroke-width="3"/><path d="M30 40l20-4M56 52l16 4" stroke="#82705B" stroke-width="3"/></svg>`,
gold: `<svg viewBox="0 0 96 96">${GOLD}<circle cx="48" cy="48" r="30" fill="url(#ggFFE18A)" stroke="#795321" stroke-width="4"/><circle cx="48" cy="48" r="20" fill="none" stroke="#795321" stroke-width="3"/><path d="M48 34v28M40 42h16M40 54h16" stroke="#795321" stroke-width="4" stroke-linecap="round"/></svg>`,
power: `<svg viewBox="0 0 96 96">${GOLD}<path d="M30 78L54 22" stroke="#D5A64B" stroke-width="6" stroke-linecap="round"/><path d="M66 78L42 22" stroke="#A98145" stroke-width="6" stroke-linecap="round"/><path d="M54 22l10 4-6 10z" fill="#B52D32"/><path d="M42 22l-10 4 6 10z" fill="#174B83"/></svg>`,
build: `<svg viewBox="0 0 96 96">${GOLD}<path d="M28 70l26-26" stroke="#795321" stroke-width="8" stroke-linecap="round"/><rect x="52" y="24" width="26" height="16" rx="4" transform="rotate(45 65 32)" fill="#D5A64B" stroke="#795321" stroke-width="3"/><path d="M24 78l10-10 8 8-10 10z" fill="#82705B" stroke="#4A3013" stroke-width="3"/></svg>`,
quest: `<svg viewBox="0 0 96 96">${GOLD}<rect x="20" y="26" width="56" height="44" rx="6" fill="#F1DFB8" stroke="#795321" stroke-width="3"/><path d="M20 34c8 0 8-8 0-8M76 34c-8 0-8-8 0-8" fill="none" stroke="#795321" stroke-width="3"/><path d="M34 42h28M34 52h20" stroke="#82705B" stroke-width="4" stroke-linecap="round"/><circle cx="66" cy="60" r="9" fill="#B52D32" stroke="#795321" stroke-width="3"/></svg>`,
watch: `<svg viewBox="0 0 96 96">${GOLD}<path d="M34 78V40l14-14 14 14v38z" fill="#A98145" stroke="#795321" stroke-width="4"/><path d="M28 78h40" stroke="#D5A64B" stroke-width="6" stroke-linecap="round"/><path d="M42 46h12v10H42z" fill="#174B83"/><path d="M48 26v-8" stroke="#D5A64B" stroke-width="4"/></svg>`,
event: `<svg viewBox="0 0 96 96">${GOLD}<circle cx="48" cy="48" r="18" fill="#D5A64B" stroke="#795321" stroke-width="4"/><path d="M48 16v8M48 72v8M16 48h8M72 48h8M26 26l6 6M70 26l-6 6M26 70l6-6M70 70l-6-6" stroke="#FFE18A" stroke-width="6" stroke-linecap="round"/></svg>`,
perks: `<svg viewBox="0 0 96 96">${GOLD}<path d="M26 62l6-26 16-10 16 10 6 26z" fill="#D5A64B" stroke="#795321" stroke-width="4"/><circle cx="48" cy="52" r="10" fill="#19B7B1" stroke="#0F6E6B" stroke-width="3"/><path d="M26 68h44" stroke="#FFE18A" stroke-width="6" stroke-linecap="round"/></svg>`,
gift: `<svg viewBox="0 0 96 96">${GOLD}<rect x="22" y="40" width="52" height="38" rx="4" fill="#B52D32" stroke="#795321" stroke-width="4"/><rect x="16" y="30" width="64" height="14" rx="4" fill="#A72D36" stroke="#795321" stroke-width="4"/><path d="M48 30v48" stroke="#FFE18A" stroke-width="7"/><path d="M48 30c-10 0-16-4-16-10 8 0 14 4 16 10zM48 30c10 0 16-4 16-10-8 0-14 4-16 10z" fill="#FFE18A" stroke="#795321" stroke-width="3"/></svg>`,
march: `<svg viewBox="0 0 96 96">${GOLD}<path d="M34 78L52 20" stroke="#D5A64B" stroke-width="6" stroke-linecap="round"/><path d="M62 78L44 20" stroke="#A98145" stroke-width="6" stroke-linecap="round"/><path d="M52 20h16v12H52z" fill="#B52D32" stroke="#795321" stroke-width="3"/><path d="M44 20h-14v12h14z" fill="#174B83" stroke="#795321" stroke-width="3"/></svg>`,
map: `<svg viewBox="0 0 96 96">${GOLD}<path d="M34 20L18 28v48l16-8 20 8 16-8V20l-16 8z" fill="#C8AA76" stroke="#795321" stroke-width="4"/><path d="M34 20v48M54 28v48" stroke="#795321" stroke-width="3"/><path d="M38 44l8-6 6 8-6 8z" fill="#19B7B1" stroke="#0F6E6B" stroke-width="2"/></svg>`,
search: `<svg viewBox="0 0 96 96">${GOLD}<circle cx="44" cy="44" r="22" fill="none" stroke="#FFE18A" stroke-width="7"/><path d="M60 60l16 16" stroke="#FFE18A" stroke-width="9" stroke-linecap="round"/></svg>`,
hero: `<svg viewBox="0 0 96 96">${GOLD}<path d="M48 12l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#D5A64B" stroke="#795321" stroke-width="3"/><path d="M34 78L54 44M62 78L42 44" stroke="#FFE18A" stroke-width="6" stroke-linecap="round"/><circle cx="48" cy="60" r="6" fill="#19B7B1" stroke="#0F6E6B" stroke-width="2"/></svg>`,
items: `<svg viewBox="0 0 96 96">${GOLD}<rect x="22" y="34" width="52" height="42" rx="6" fill="#8C6330" stroke="#4A3013" stroke-width="4"/><path d="M22 46h52" stroke="#4A3013" stroke-width="4"/><rect x="42" y="42" width="12" height="12" rx="3" fill="#D5A64B" stroke="#795321" stroke-width="2"/><rect x="46" y="46" width="4" height="4" fill="#19B7B1"/></svg>`,
mail: `<svg viewBox="0 0 96 96">${GOLD}<rect x="18" y="30" width="60" height="38" rx="4" fill="#F1DFB8" stroke="#795321" stroke-width="4"/><path d="M18 34l30 20 30-20" fill="none" stroke="#795321" stroke-width="4"/><circle cx="48" cy="54" r="8" fill="#B52D32" stroke="#795321" stroke-width="2"/></svg>`,
crest: `<svg viewBox="0 0 96 96">${GOLD}<path d="M48 12l30 10v22c0 20-13 32-30 40-17-8-30-20-30-40V22z" fill="#174B83" stroke="#D5A64B" stroke-width="4"/><path d="M48 26l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#FFE18A" stroke="#795321" stroke-width="2"/><path d="M32 62h32l-4 8H36z" fill="#B52D32"/></svg>`,
back: `<svg viewBox="0 0 96 96">${GOLD}<path d="M58 26L34 48l24 22" fill="none" stroke="#FFE18A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
close: `<svg viewBox="0 0 96 96">${GOLD}<path d="M30 30l36 36M66 30L30 66" stroke="#FFE18A" stroke-width="8" stroke-linecap="round"/></svg>`,
horse: `<svg viewBox="0 0 96 96">${GOLD}<path d="M30 76c0-18 6-30 18-36l6-14 10 6-2 10 8 8-6 10H44c-4 4-6 10-6 16z" fill="#A98145" stroke="#5A3D18" stroke-width="4"/><path d="M52 26l-6-6 4-8 10 6" fill="#D5A64B" stroke="#5A3D18" stroke-width="3"/></svg>`,
anvil: `<svg viewBox="0 0 96 96">${GOLD}<path d="M22 40h52v10c0 6-8 10-18 10H40c-10 0-18-4-18-10z" fill="#A98145" stroke="#5A3D18" stroke-width="4"/><rect x="40" y="60" width="16" height="18" fill="#8C6330" stroke="#5A3D18" stroke-width="3"/><rect x="28" y="78" width="40" height="8" rx="4" fill="#D5A64B" stroke="#795321" stroke-width="2"/></svg>`,
star8: `<svg viewBox="0 0 96 96"><path d="M48 8l8 24 24 8-24 8-8 24-8-24-24-8 24-8z" fill="#FFE18A" stroke="#795321" stroke-width="2"/></svg>`,
};
const navTabs = [
{ id: 'army', label: 'الأبطال', ic: IC.hero },
{ id: 'research', label: 'المهام', ic: IC.quest },
{ id: 'city', label: 'الأغراض', ic: IC.items },
{ id: 'mail', label: 'البريد', ic: IC.mail, badge: 4 },
{ id: 'alliance', label: 'التحالف', ic: IC.crest, badge: 1 },
];
function navBar(active) {
return `<nav class="nav">${navTabs.map(t => `
<button class="tab${t.id === active ? ' on' : ''}" data-go="${t.id}">
${t.badge ? `<i class="bdg" style="left:auto;right:calc(30*var(--u));top:calc(16*var(--u))">${t.badge}</i>` : ''}
${t.ic}<span class="lb">${t.label}</span>
</button>`).join('')}</nav>`;
}
function heading(title, opts = {}) {
return `<header class="p8">
<div class="ttl">${title}</div>
${opts.back !== false ? `<button class="p5 abs" style="${R(24, 84, 120, 120)}" data-close>${IC.back}</button>` : ''}
${opts.right ? `<div class="abs" style="${R(936, 84, 120, 120)}">${opts.right}</div>` : ''}
</header>`;
}
function resourceBar(st) {
const cell = (x, y, w, h, ic, val, key) => `
<div class="p2 abs" style="${R(x, y, w, h)}">
<div class="row" style="height:100%;gap:${u(9)};padding:0 ${u(10)}">
<span class="ico" style="flex:0 0 auto">${ic}</span>
<div style="flex:1 1 auto;min-width:0;overflow:hidden">
<b style="display:block;white-space:nowrap;font-size:calc(45 * var(--u));font-weight:600;line-height:1;font-variant-numeric:tabular-nums" data-res="${key}">${val}</b>
<i dir="ltr" style="display:block;white-space:nowrap;text-align:right;font-style:normal;opacity:.62;font-size:calc(24 * var(--u));line-height:1.1;margin-top:${u(5)};font-variant-numeric:tabular-nums" data-rate="${key}">+0/د</i>
</div>
</div>
</div>`;
return `<div class="p1 abs" style="${R(0, 72, 1080, 152)}"><div class="in"></div></div>
<div class="p2 abs" style="${R(24, 84, 120, 120)}">
<div class="abs" style="${R(6, 6, 108, 108)};border-radius:${u(6)};overflow:hidden;background:var(--edge)">
<div style="width:100%;height:100%;background-image:var(--art-ava);background-size:cover;background-position:50% 22%"></div>
</div>
</div>
<div class="p2 abs ctr" style="${R(24, 174, 60, 42)}"><b class="t8">٢</b></div>
${cell(150, 80, 220, 76, IC.grain, '76.7K', 'food')}
${cell(376, 80, 220, 76, IC.wood, '41.5K', 'wood')}
${cell(602, 80, 220, 76, IC.stone, '10.2K', 'stone')}
${cell(828, 80, 220, 76, IC.gold, '100', 'gold')}
<div class="p2 abs" style="${R(156, 160, 450, 56)}">
<div class="row" style="height:100%;gap:${u(10)};padding:0 ${u(14)}">
<span class="ico">${IC.power}</span>
<span style="flex:1"><b class="t5" data-res="power">0</b><i class="t8" style="opacity:.7;font-style:normal;margin-inline-start:${u(8)}">القوة</i></span>
</div>
</div>
<button class="p3 abs t5" style="${R(618, 160, 438, 56)}" data-act="store">المتجر</button>`;
}
const SIDE_L = [
{ id: 'build', lb: 'البناء', ic: IC.build },
{ id: 'quests', lb: 'المهام', ic: IC.quest },
{ id: 'watch', lb: 'المراقبة', ic: IC.watch },
];
const SIDE_R = [
{ id: 'events', lb: 'الفعاليات', ic: IC.event, b: 5 },
{ id: 'perks', lb: 'المزايا', ic: IC.perks, b: 2 },
{ id: 'gifts', lb: 'الهدايا', ic: IC.gift, b: 6 },
{ id: 'campaign', lb: 'الحملة', ic: IC.march, b: 1 },
];
const BB = {
grain: { x0: 0.184, x1: 0.814, y1: 0.885 },
wood: { x0: 0.145, x1: 0.855, y1: 0.885 },
stone: { x0: 0.055, x1: 0.945, y1: 0.885 },
gold: { x0: 0.055, x1: 0.945, y1: 0.885 },
barracks: { x0: 0, x1: 1, y1: 1 },
academy: { x0: 0, x1: 1, y1: 1 },
warehouse: { x0: 0, x1: 1, y1: 1 },
wall: { x0: 0, x1: 1, y1: 1 },
watchtower: { x0: 0, x1: 1, y1: 1 },
alliance: { x0: 0.094, x1: 0.904, y1: 0.885 },
market: { x0: 0, x1: 1, y1: 1 },
stables: { x0: 0, x1: 1, y1: 1 },
qasr: { x0: 0, x1: 1, y1: 1 },
};
const PLOTS = [
{ id: 'qasr',       x: 540, y: 1058, w: 300 },
{ id: 'academy',    x: 300, y: 1186, w: 198 },
{ id: 'barracks',   x: 780, y: 1186, w: 198 },
{ id: 'gold',       x: 322, y: 946,  w: 186 },
{ id: 'stone',      x: 758, y: 946,  w: 186 },
{ id: 'grain',      x: 292, y: 1330, w: 182 },
{ id: 'stables',    x: 540, y: 1336, w: 236 },
{ id: 'wood',       x: 788, y: 1330, w: 182 },
{ id: 'market',     x: 398, y: 1500, w: 180 },
{ id: 'warehouse',  x: 682, y: 1500, w: 180 },
{ id: 'alliance',   x: 540, y: 1652, w: 188 },
{ id: 'watchtower', x: 198, y: 1146, w: 128 },
{ id: 'wall',       x: 872, y: 1338, w: 196 },
];
const PLATE = { x: 110, y: 590, w: 860, s: 860 / 941 };
function plotEl(p, st) {
const b = BB[p.id], visw = b.x1 - b.x0, cw = p.w / visw;
const gy = p.y;
const left = p.x - p.w / 2 - cw * b.x0, top = gy - b.y1 * cw;
const lv = (st.lv && st.lv[p.id]) || 1;
const job = (st.queue || []).find(j => j.id === p.id);
const nm = BUILDNAME[p.id] || p.id;
const rightPct = (1 - b.x1) * 100, botPct = (1 - b.y1) * 100;
return `<div class="plot abs" style="left:${u(left)};top:${u(top)};width:${u(cw)};height:${u(cw)};z-index:${Math.round(gy)}">
<div class="plotsh" style="left:50%;bottom:${botPct}%;width:${u(p.w * 0.92)};height:${u(p.w * 0.26)}"></div>
<div class="plotart${job ? ' wip' : ''}" style="background-image:var(--art-b-${p.id})"></div>
${job ? '<div class="plotscaf" style="background-image:var(--art-scaffold)"></div>' : ''}
<button class="plotbtn abs" style="left:${b.x0 * 100}%;top:0;width:${visw * 100}%;height:${b.y1 * 100}%" data-plot="${p.id}" aria-label="${nm}"></button>
${job ? '' : `<div class="lvl" style="right:${rightPct + 4}%;bottom:${botPct + 2}%;width:${u(46)};height:${u(46)}">${lv}</div>`}
${job ? `<div class="cbar" style="left:50%;bottom:${botPct - 6}%;width:${u(210)};height:${u(22)}"><i data-pg="${job.start}|${job.end}"></i></div>
<div class="cbadge" style="right:${rightPct - 2}%;bottom:${botPct + 6}%;width:${u(54)};height:${u(54)}">${IC.build}</div>` : ''}
</div>`;
}
function queueStrip(st) {
const q = (st.queue || []).slice(0, 2);
if (!q.length) return '';
const slot = (j) => j ? `<div style="flex:1 1 0;min-width:0;position:relative;padding:0 ${u(16)}">
<div class="row" style="height:100%;gap:${u(10)}">
<span class="ico" style="flex:0 0 auto">${IC.build}</span>
<b class="t6" style="flex:0 1 auto;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">${(BUILDNAME[j.id] || j.id)}</b>
<i class="t7" dir="ltr" style="flex:0 0 auto;font-style:normal;opacity:.9" data-cd="${j.end}">…</i>
</div>
<div style="position:absolute;left:${u(16)};right:${u(16)};bottom:${u(9)};height:${u(9)};border-radius:${u(5)};background:rgba(6,12,18,.72);box-shadow:inset 0 0 0 ${u(1.5)} rgba(214,178,94,.38);overflow:hidden">
<div data-pg="${j.start}|${j.end}" style="height:100%;width:0;background:linear-gradient(90deg,#8d6a2a,var(--gold-hi));box-shadow:0 0 ${u(6)} rgba(255,225,138,.55)"></div>
</div>
</div>` : `<div style="flex:1 1 0;min-width:0;position:relative;padding:0 ${u(16)};opacity:.35">
<div class="row" style="height:100%;gap:${u(10)}">
<span class="ico" style="flex:0 0 auto">${IC.build}</span>
<b class="t7" style="flex:0 1 auto;white-space:nowrap">خانة فارغة</b>
</div>
</div>`;
const slots = [q[0], q[1]];
const wide = q.length > 1;
return `<div class="p1 abs" style="${R(wide ? 156 : 606, 232, wide ? 900 : 450, 78)};z-index:7"><div class="in">
<div class="row" style="height:100%">
${wide ? slot(slots[0]) + '<div style="width:1px;height:56%;background:rgba(214,178,94,.28)"></div>' + slot(slots[1]) : slot(slots[0])}
</div>
</div></div>`;
}
const BUILDNAME = { qasr: 'القصر', market: 'السوق', stables: 'الإسطبل', grain: 'مخزن الحبوب', wood: 'منشرة الخشب', stone: 'محجر الحجر', gold: 'منجم الذهب', barracks: 'الثكنات', academy: 'الأكاديمية', warehouse: 'المستودع', wall: 'السور', watchtower: 'برج المراقبة', alliance: 'دار التحالف' };
function cityScreen(st) {
return `
<div class="citybg"></div>
<div class="ground abs" style="left:0;top:${u(590)};width:100vw;height:calc(100vh - ${u(590)})"></div>
<div class="cityplate abs" style="left:${u(PLATE.x)};top:${u(PLATE.y)};width:${u(PLATE.w)};height:${u(PLATE.w * 1672 / 941)}"></div>
${resourceBar(st)}
${SIDE_L.map((b, i) => `<button class="p5 abs" style="${R(24, 264 + i * 156, 144, 144)}" data-act="${b.id}">
${b.ic}<span class="lb6">${b.lb}</span></button>`).join('')}
${SIDE_R.map((b, i) => `<button class="p5 abs" style="${R(912, 264 + i * 156, 144, 144)}" data-act="${b.id}">
${b.b ? `<i class="bdg">${b.b}</i>` : ''}${b.ic}<span class="lb6">${b.lb}</span></button>`).join('')}
${PLOTS.map(p => plotEl(p, st)).join('')}
${queueStrip(st)}
<button class="p5 abs" style="${RB(24, 144, 144, 264)}" data-go="map">${IC.map}</button>
<div class="p1 abs" style="${RB(180, 876, 156, 264)}"><div class="in">
<div class="abs p2 ctr" style="left:${u(18)};top:${u(18)};width:${u(96)};height:${u(96)}">${IC.quest}</div>
<div class="abs" style="left:${u(126)};top:${u(14)};right:${u(18)};height:${u(60)}">
<b class="t2" style="position:absolute;inset-inline-end:0">القصة</b></div>
<div class="abs" style="left:${u(126)};top:${u(74)};right:${u(18)};height:${u(66)}">
<span class="t3" style="position:absolute;inset-inline-end:0">تجهيز الجيش ٣/٣</span></div>
</div></div>
${navBar('city')}`;
}
const PLATES = [
{ x: 14.9, y: 49.2, w: 10.9, h: 1.5, fs: 23, t: 'منجم الذهب' },
{ x: 26.5, y: 58.0, w: 10.8, h: 1.5, fs: 23, t: 'مدينة الرمل' },
{ x: 30.7, y: 42.6, w: 14.8, h: 2.0, fs: 27, t: 'مدينتي' },
{ x: 60.6, y: 35.9, w: 10.9, h: 1.5, fs: 23, t: 'مخيم البوادي' },
{ x: 76.0, y: 43.7, w: 9.9,  h: 1.5, fs: 23, t: 'قرية النخيل' },
{ x: 62.4, y: 55.7, w: 13.4, h: 1.9, fs: 24, t: 'عاصمة الشمال' },
{ x: 81.0, y: 79.5, w: 11.3, h: 1.5, fs: 23, t: 'برج الساحل' },
];
function mapScreen(st) {
const W = worldOf(st);
return `
<div id="map-view" class="abs" style="left:0;top:${u(228)};width:100vw;height:calc(100vh - ${u(228)});overflow:hidden;touch-action:none">
<div id="map-layer" style="position:absolute;left:0;top:0;width:100%;transform-origin:0 0;will-change:transform">
<div style="position:relative;width:100%;padding-top:177.6%">
<div class="mapart abs" style="left:0;top:0;width:100%;height:100%"></div>
${PLATES.map(p => `<div class="abs" style="left:${p.x}%;top:${p.y}%;width:${p.w}%;height:${p.h}%;display:flex;align-items:center;justify-content:center">
<span class="maplbl" style="font-size:calc(${p.fs} * var(--u))">${p.t}</span></div>`).join('')}
${W.cities.map(c => `<button class="wmk city${own(st)[c.id] ? ' own' : ''}" style="left:${c.x}%;top:${c.y}%" data-world="city:${c.id}" aria-label="${c.name}"><i class="wmkd"></i></button>`).join('')}
${W.capitals.map(c => `<button class="wmk cap" style="left:${c.x}%;top:${c.y}%" data-world="cap:${c.id}" aria-label="${c.name}"><i class="wmkd"></i></button>`).join('')}
<div id="marchl" class="abs" style="left:0;top:0;width:100%;height:100%;pointer-events:none"></div>
<button class="wpalace" style="left:${W.palace.x}%;top:${W.palace.y}%" data-world="palace:palace" aria-label="قصر المملكة">
<i class="wmkd"></i>
<span class="wpart"></span>
<b class="wmkl">قصر المملكة</b>
</button>
</div>
</div>
</div>
${resourceBar({})}
<button class="p5 abs" style="${RB(24, 132, 144, 288)}" data-go="city">${IC.map}</button>
<div class="p1 abs" style="${RB(180, 876, 96, 336)}"><div class="in">
<div class="row" style="height:100%;gap:${u(12)};padding:0 ${u(18)}">
<span class="ico">${IC.search}</span>
<span class="t3" style="opacity:.8">ابحث عن مدينة أو إحداثيات</span>
</div>
</div></div>
<div class="p2 abs ctr" style="${RB(180, 600, 72, 252)}"><b class="t8">K185: (1171, 561)</b></div>
<div id="tpbar" class="p1 abs" style="display:none;${RB(180, 876, 150, 400)};z-index:9"><div class="in">
<div class="row" style="height:100%;padding:0 ${u(16)};gap:${u(10)}">
<span class="t7" style="opacity:.85">النقل إلى</span><b class="t7" dir="ltr" data-tplbl>50% , 50%</b>
<button class="p4 t6" style="height:${u(84)};padding:0 ${u(22)}" data-tphere="1">نقل</button>
<button class="p2 t6" style="height:${u(84)};padding:0 ${u(18)}" data-tpcancel="1">إلغاء</button>
</div></div></div>
<button class="p4 abs t5" style="${RB(792, 264, 72, 252)}" data-act="search">بحث</button>
${navBar('map')}`;
}
const fmt = n => { n = Math.floor(n || 0); return n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'K' : String(n); };
const KIND = { city: 'مدينة', cap: 'عاصمة', palace: 'قصر المملكة' };
function worldSheet(kind, p, st, chk, extra) {
const mine = kind === 'city' && own(st)[p.id];
const head = kind === 'palace' ? 'قصر المملكة' : p.name;
const gTot = Object.keys(garrison(st, p.id)).reduce((a, k) => a + (garrison(st, p.id)[k] || 0), 0);
const rows = kind === 'palace'
? [['الحالة', p.holder ? 'تحت سيطرة ' + p.holder : 'مفتوح للتنافس'], ['نقطة التحالف', fmt(p.points || 0)], ['المطلوب', fmt(worldOf(st).palace.req)], ['الموسم', 'ينتهي خلال ' + (p.weekEnds ? Math.max(0, Math.ceil((p.weekEnds - Date.now()) / 864e5)) : 7) + ' يوم']]
: kind === 'cap'
? [['المستوى', p.lv], ['حامية العاصمة', fmt(gTot)], ['قوة التحالف المطلوبة', fmt(p.req)], ['المالك', p.owner || 'لا أحد']]
: [['المستوى', p.lv], ['السيد', mine ? 'أنت' : p.lord], ['الحامية', fmt(gTot)],
holdLeft(st, p.id) ? ['التثبيت', 'يتبقى ' + fmtTime(holdLeft(st, p.id))] : ['الجزية', mine ? '+' + Math.round(p.tax * 0.4) + ' ذهب/يوم' : '—']];
return `
<div class="row" style="gap:${u(14)};align-items:flex-start">
<div style="flex:1 1 auto;min-width:0">
<b class="t2" style="display:block">${head}</b>
<span class="t7" style="display:block;margin-top:${u(4)}">${KIND[kind]}${kind === 'city' && mine ? (holdLeft(st, p.id) ? ' · قيد التثبيت' : ' · تحت يدك') : ''}</span>
</div>
<button class="p5" style="flex:0 0 auto;width:${u(84)};height:${u(84)}" data-close>
<svg viewBox="0 0 96 96" style="width:${u(40)};height:${u(40)}"><path d="M30 30l36 36M66 30L30 66" stroke="#FFE18A" stroke-width="9" stroke-linecap="round"/></svg>
</button>
</div>
${rows.map(([k, v]) => `<div class="p2" style="margin-top:${u(10)};height:${u(78)}"><div class="row" style="height:100%;padding:0 ${u(16)};justify-content:space-between">
<span class="t7" style="opacity:.8">${k}</span><b class="t6">${v}</b></div></div>`).join('')}
<button class="p3 t5" style="margin-top:${u(16)};width:100%;height:${u(112)};${chk.ok ? '' : 'opacity:.5'}" data-${kind}="${p.id}">
${kind === 'city' ? (mine ? 'مدينتك' : chk.ok ? 'مسير لاحتلال المدينة' : chk.why) : kind === 'cap' ? (chk.ok ? 'هجوم التحالف' : chk.why) : (chk.ok ? 'منافسة على القصر' : chk.why)}
</button>
${extra || ''}`;
}
function tpBar(card) {
return `<div class="p1" style="margin-top:${u(14)}"><div class="in">
<div class="row" style="height:${u(96)};padding:0 ${u(16)};justify-content:space-between">
<span class="t7" style="opacity:.85">بطاقات النقل</span><b class="t5">${card}</b>
</div></div></div>
<div class="row" style="gap:${u(12)};margin-top:${u(12)}">
<button class="p3 t5" style="flex:1;height:${u(104)}" data-tp="1">نقل القلعة</button>
<button class="p2 t5" style="flex:0 0 40%;height:${u(104)}" data-buycard="1">شراء ٢٥٠ ذهب</button>
</div>`;
}
const sumT = t => { let n = 0; for (const k in t) n += t[k] || 0; return n; };
const strikeOf = (t, foe) => {
const dom = Object.keys(foe || {}).sort((a, b) => (foe[b] || 0) - (foe[a] || 0))[0];
let v = 0;
for (const k in t) if (TROOP[k]) v += (t[k] || 0) * TROOP[k].atk * (COUNTER[k] && COUNTER[k] === dom ? 1.5 : 1);
return Math.round(v);
};
const defOf = (t, wallLv) => {
let v = 0;
for (const k in t) if (TROOP[k]) v += (t[k] || 0) * TROOP[k].def;
return Math.round(v * (1 + 0.04 * (wallLv || 0)));
};
function marchSheet(place, kind, st, pick) {
const home = st.troops || {};
const def = garrison(st, place.id);
const wall = kind === 'city' ? 3 : kind === 'cap' ? 8 : 10;
const dist = marchDist(castleOf(st), place);
const secs = marchSeconds(dist);
const sent = {}, chosen = {};
for (const k in TROOP) { chosen[k] = Math.max(0, Math.min(home[k] || 0, pick[k] || 0)); if (chosen[k]) sent[k] = chosen[k]; }
const n = sumT(chosen);
const rows = Object.keys(TROOP).filter(k => (home[k] || 0) > 0).map(k => `
<div class="p2" style="margin-top:${u(8)};height:${u(84)}"><div class="row" style="height:100%;padding:0 ${u(12)};gap:${u(8)}">
<span class="t7" style="flex:1 1 auto;text-align:start">${TROOP[k].name}</span>
<span class="t7" style="opacity:.7;flex:0 0 auto">${home[k]}</span>
<button class="p2 t5" style="flex:0 0 auto;width:${u(64)};height:${u(64)};padding:0" data-mt="${k}" data-md="-10">−</button>
<b class="t5" style="flex:0 0 auto;width:${u(64)};text-align:center">${chosen[k]}</b>
<button class="p2 t5" style="flex:0 0 auto;width:${u(64)};height:${u(64)};padding:0" data-mt="${k}" data-md="10">+</button>
</div></div>`).join('');
const empty = Object.keys(TROOP).every(k => !(home[k] > 0));
return `
<div class="row" style="gap:${u(14)};align-items:flex-start">
<div style="flex:1 1 auto;min-width:0">
<b class="t2" style="display:block">مسير إلى ${place.name}</b>
<span class="t7" style="display:block;margin-top:${u(4)}">${kind === 'cap' ? 'عاصمة' : kind === 'palace' ? 'قصر المملكة' : 'مدينة'} · حامية ${sumT(def)} · دفاع ${defOf(def, wall)}</span>
</div>
<button class="p5" style="flex:0 0 auto;width:${u(84)};height:${u(84)}" data-close>
<svg viewBox="0 0 96 96" style="width:${u(40)};height:${u(40)}"><path d="M30 30l36 36M66 30L30 66" stroke="#FFE18A" stroke-width="9" stroke-linecap="round"/></svg>
</button>
</div>
<div class="p2" style="margin-top:${u(12)};height:${u(78)}"><div class="row" style="height:100%;padding:0 ${u(16)};justify-content:space-between">
<span class="t7" style="opacity:.8">مدة المسير</span><b class="t6" dir="ltr">${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</b></div></div>
<div class="p2" style="margin-top:${u(8)};height:${u(78)}"><div class="row" style="height:100%;padding:0 ${u(16)};justify-content:space-between">
<span class="t7" style="opacity:.8">هجومك مقابل دفاعهم</span><b class="t6" dir="ltr">${strikeOf(sent, def)} / ${defOf(def, wall)}</b></div></div>
${empty ? `<div class="p1" style="margin-top:${u(14)}"><div class="in"><div class="row" style="height:${u(120)};padding:0 ${u(16)}"><span class="t7" style="opacity:.85">مفيش قوات في المدينة — درّب من شاشة الأبطال الأول.</span></div></div></div>`
: `<div class="p1" style="margin-top:${u(12)}"><div class="in" style="padding:${u(8)} ${u(4)}">${rows}</div></div>`}
<div class="t7" style="margin-top:${u(10)};opacity:.7;line-height:1.45;text-align:start">الفرسان تغلب الرماة · الرماة تغلب المشاة · المشاة تغلب الفرسان · العجلات الحربية تهدم المشاة (+٥٠٪ هجوم)</div>
<div class="row" style="gap:${u(12)};margin-top:${u(14)}">
<button class="p2 t6" style="flex:0 0 32%;height:${u(104)}" data-mall="1">الكل</button>
<button class="p3 t5" style="flex:1;height:${u(104)};${n && !empty ? '' : 'opacity:.5'}" data-mgo="1">أرسل المسير (${n})</button>
</div>`;
}
const TNAME = k => (TROOP[k] ? TROOP[k].name : k);
const listT = t => { const a = Object.keys(t || {}).filter(k => t[k] > 0).map(k => TNAME(k) + ' ' + t[k]); return a.length ? a.join(' · ') : '—'; };
function mailScreen(st) {
const m = mail(st);
const when = r => new Date(r.ts).toLocaleString('ar-EG', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
const simple = (title, tone, body) => `
<div class="p1" style="margin-top:${u(12)}"><div class="in" style="padding:${u(14)}">
<b class="t4" style="display:block;text-align:start">${title}</b>
<div class="t7" style="margin-top:${u(8)};line-height:1.5;opacity:.9">${body}</div>
</div></div>`;
const card = r => r.kind === 'hold'
? simple('ثُبّتت ' + r.place, 'ok', 'المدينة بقت تحت يدك وبتدفع جزيتها كل يوم.') + ''
: r.kind === 'counter'
? `<div class="p1" style="margin-top:${u(12)}"><div class="in" style="padding:${u(14)}">
<div class="row" style="gap:${u(10)};justify-content:space-between;align-items:center">
<b class="t4" style="text-align:start">${r.win ? 'صمدت ' : 'فقدت '}${r.place}</b>
<span class="t7" style="flex:0 0 auto;color:${r.win ? '#7BE3A2' : '#FF9A8A'}">هجوم مضاد</span>
</div>
<div class="t7" style="margin-top:${u(8)};line-height:1.5;opacity:.9">قواتهم: ${r.a0} · خسائرهم: ${sumT(r.lost)} · خسائرك: ${sumT(r.enemyLost)} · ${r.rounds} جولات</div>
<div class="t7" style="margin-top:${u(4)};opacity:.6" dir="ltr">${when(r)}</div>
</div></div>`
: `
<div class="p1" style="margin-top:${u(12)}"><div class="in" style="padding:${u(14)}">
<div class="row" style="gap:${u(10)};justify-content:space-between;align-items:center">
<b class="t4" style="text-align:start">${r.win ? 'نصر في ' : 'هزيمة في '}${r.place}</b>
<span class="t7" style="flex:0 0 auto;color:${r.win ? '#7BE3A2' : '#FF9A8A'}">${r.win ? 'المدينة تحت يدك' : 'انسحاب'}</span>
</div>
<div class="t7" style="margin-top:${u(8)};line-height:1.5;opacity:.9">جيشك: ${r.a0} · خسائرك: ${sumT(r.lost)} · خسائرهم: ${sumT(r.enemyLost)} من ${r.d0} · ${r.rounds} جولات</div>
<div class="t7" style="margin-top:${u(4)};opacity:.72">أُرسل: ${listT(r.sent)}</div>
<div class="t7" style="margin-top:${u(4)};opacity:.6" dir="ltr">${new Date(r.ts).toLocaleString('ar-EG', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' })}</div>
</div></div>`;
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#1c2733 0%,#20232a 38%,#191513 62%,#0f0d0c 100%)"></div>
${heading('البريد')}
<div class="abs" style="left:${u(24)};right:${u(24)};top:${u(240)};bottom:${u(40)};overflow-y:auto;-webkit-overflow-scrolling:touch">
${m.length ? m.map(card).join('') : `<div class="p1" style="margin-top:${u(20)}"><div class="in"><div class="row" style="height:${u(160)};padding:0 ${u(18)}"><span class="t6" style="opacity:.8">لا رسائل جديدة. أول تقرير معركة هيظهر هنا بعد أول مسير.</span></div></div></div>`}
</div>`;
}
function resSheet(id, st, chk) {
const r = RESEARCH[id]; if (!r) return '';
const lv = resLevel(st, id);
const cost = resCost(id, lv), ms = resTime(id, lv, st) * 1000;
const keys = ['food', 'wood', 'stone', 'gold'];
const ICONK = { food: 'grain', wood: 'wood', stone: 'stone', gold: 'gold' };
const busy = resBusy(st);
return `
<div class="row" style="gap:${u(14)};align-items:flex-start">
<div style="flex:1 1 auto;min-width:0">
<b class="t2" style="display:block">${r.name}</b>
<span class="t7" style="display:block;margin-top:${u(4)}">المستوى ${lv} من ${r.max} · ${r.desc}</span>
</div>
<button class="p5" style="flex:0 0 auto;width:${u(84)};height:${u(84)}" data-close>
<svg viewBox="0 0 96 96" style="width:${u(40)};height:${u(40)}"><path d="M30 30l36 36M66 30L30 66" stroke="#FFE18A" stroke-width="9" stroke-linecap="round"/></svg>
</button>
</div>
<p class="t7" style="margin:${u(12)} 0 ${u(12)};line-height:1.45;opacity:.85">${lv >= r.max ? 'وصل لأقصى مستوى.' : 'المستوى القادم: ' + r.desc.replace('لكل مستوى', 'للمستوى القادم')}</p>
<div class="row" style="gap:${u(12)}">
${keys.map((k, i) => `<div class="p2" style="flex:1;height:${u(96)}"><div class="row" style="height:100%;gap:${u(8)};padding:0 ${u(10)}">
<span class="ico">${IC[ICONK[k]]}</span><b class="t4">${cost[i]}</b></div></div>`).join('')}
</div>
<div class="p2" style="margin-top:${u(12)};height:${u(84)}"><div class="row" style="height:100%;padding:0 ${u(16)};justify-content:space-between">
<span class="t7" style="opacity:.8">مدة البحث</span><span class="t6" dir="ltr">${Math.floor(ms / 60000)}:${String(Math.floor((ms % 60000) / 1000)).padStart(2, '0')}</span></div></div>
<button class="p3 t5" style="margin-top:${u(14)};width:100%;height:${u(112)};${chk.ok ? '' : 'opacity:.5'}" data-resgo="${id}">
${lv >= r.max ? 'مكتمل' : busy ? (busy.id === id ? 'قيد البحث' : 'الأكاديمية مشغولة') : chk.ok ? 'ابدأ البحث' : chk.why}
</button>`;
}
__reg['ui'].u=u;
__reg['ui'].R=R;
__reg['ui'].RB=RB;
__reg['ui'].IC=IC;
__reg['ui'].navTabs=navTabs;
__reg['ui'].navBar=navBar;
__reg['ui'].heading=heading;
__reg['ui'].resourceBar=resourceBar;
__reg['ui'].queueStrip=queueStrip;
__reg['ui'].cityScreen=cityScreen;
__reg['ui'].mapScreen=mapScreen;
__reg['ui'].worldSheet=worldSheet;
__reg['ui'].tpBar=tpBar;
__reg['ui'].marchSheet=marchSheet;
__reg['ui'].mailScreen=mailScreen;
__reg['ui'].resSheet=resSheet;
})();
__reg['world']={};
(()=>{const exports=__reg['world'];
const {rng} = __reg['art'];
function noise2(seed) {
const r = rng(seed); const p = new Uint8Array(256);
for (let i = 0; i < 256; i++) p[i] = i;
for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = p[i]; p[i] = p[j]; p[j] = t; }
const perm = new Uint8Array(512); for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
const grad = (h, x, y) => ((h & 1) ? x : -x) + ((h & 2) ? y : -y);
const fade = t => t * t * t * (t * (t * 6 - 15) + 10);
return (x, y) => {
const X = Math.floor(x) & 255, Y = Math.floor(y) & 255;
const xf = x - Math.floor(x), yf = y - Math.floor(y);
const u = fade(xf), v = fade(yf);
const aa = perm[X] + Y, ab = perm[X + 1] + Y;
const g1 = grad(perm[aa] & 3, xf, yf), g2 = grad(perm[ab] & 3, xf - 1, yf);
const g3 = grad(perm[aa + 1] & 3, xf, yf - 1), g4 = grad(perm[ab + 1] & 3, xf - 1, yf - 1);
const i1 = g1 + (g2 - g1) * u, i2 = g3 + (g4 - g3) * u;
return i1 + (i2 - i1) * v;
};
}
class WorldMap {
constructor(canvas, state) {
this.cv = canvas; this.ctx = canvas.getContext('2d'); this.st = state;
this.dpr = Math.min(2, window.devicePixelRatio || 1);
this.S = 900;
this.zoom = .82; this.minZoom = .55; this.maxZoom = 2.4;
this.cam = { x: state.home.x + 10, y: state.home.y - 30, tx: state.home.x + 10, ty: state.home.y - 30 };
this.t = 0;
this.build(); this.resize();
}
resize() {
const r = this.cv.getBoundingClientRect();
this.w = Math.max(1, r.width); this.h = Math.max(1, r.height);
this.cv.width = Math.round(this.w * this.dpr); this.cv.height = Math.round(this.h * this.dpr);
}
build() {
const S = this.S;
const c = document.createElement('canvas'); c.width = S; c.height = S;
const ctx = c.getContext('2d');
const n1 = noise2(11), n2 = noise2(29);
const fbm = (x, y) => { let v = 0, a = .5, f = 1; for (let i = 0; i < 5; i++) { v += n1(x * f, y * f) * a; a *= .5; f *= 2.1; } return v; };
const el = new Float32Array(S * S), mo = new Float32Array(S * S);
for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
const u = x / S, v = y / S, dx = u - .5, dy = v - .5;
const island = 1 - Math.min(1, Math.sqrt(dx * dx + dy * dy) * 1.95);
el[y * S + x] = fbm(u * 3.1, v * 3.1) * .55 + island * .95;
mo[y * S + x] = n2(u * 1.15 + 5, v * 1.15 + 3) * .5 + .5;
}
this.el = el; this.mo = mo;
const img = ctx.createImageData(S, S);
for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
const i = y * S + x; const e = el[i], m = mo[i];
let c0;
if (e < .13) c0 = [26, 52, 66];
else if (e < .21) c0 = [34, 70, 84];
else if (e < .28) c0 = [58, 104, 108];
else if (e < .335) c0 = [214, 196, 150];
else if (e < .40) c0 = m > .5 ? [120, 138, 74] : [150, 158, 92];
else if (e < .54) c0 = m > .55 ? [92, 116, 62] : [126, 132, 74];
else if (e < .66) c0 = m > .5 ? [140, 140, 84] : [166, 148, 96];
else if (e < .78) c0 = m > .45 ? [174, 150, 104] : [184, 164, 120];
else if (e < .87) c0 = [162, 146, 116];
else c0 = [198, 184, 156];
const e2 = el[Math.min(S - 1, y + 1) * S + Math.min(S - 1, x + 1)];
const k = Math.max(.80, Math.min(1.20, 1 + (e - e2) * 2.9));
img.data[i * 4] = Math.min(255, c0[0] * k);
img.data[i * 4 + 1] = Math.min(255, c0[1] * k);
img.data[i * 4 + 2] = Math.min(255, c0[2] * k);
img.data[i * 4 + 3] = 255;
}
ctx.putImageData(img, 0, 0);
const r = rng(777);
ctx.lineCap = 'round';
for (let k = 0; k < 8; k++) {
let x = S * (.2 + r() * .6), y = S * (.2 + r() * .6);
if (el[(y | 0) * S + (x | 0)] < .5) continue;
const pts = [[x, y]];
for (let s = 0; s < 300; s++) {
let bx = x, by = y, be = 9;
for (let a = 0; a < 8; a++) {
const ang = a * Math.PI / 4, nx = x + Math.cos(ang) * 4, ny = y + Math.sin(ang) * 4;
if (nx < 1 || ny < 1 || nx > S - 2 || ny > S - 2) continue;
const e = el[(ny | 0) * S + (nx | 0)];
if (e < be) { be = e; bx = nx; by = ny; }
}
x = bx; y = by; pts.push([x, y]);
if (el[(y | 0) * S + (x | 0)] < .2) break;
}
const draw = (w, col) => {
ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke();
};
draw(7.4, 'rgba(36,66,78,.8)'); draw(4.6, 'rgba(62,102,114,.9)'); draw(2.1, 'rgba(126,168,176,.75)');
}
for (let i = 0; i < 260; i++) {
const x = r() * S, y = r() * S;
const e = el[(y | 0) * S + (x | 0)], m = mo[(y | 0) * S + (x | 0)];
if (!(e > .40 && e < .62 && m > .52)) continue;
const rad0 = 9 + r() * 7;
ctx.beginPath(); ctx.ellipse(x + 2, y + 3, rad0 * 1.7, rad0 * .95, 0, 0, 7);
ctx.fillStyle = 'rgba(26,40,22,.34)'; ctx.fill();
ctx.beginPath();
const n = 3 + Math.floor(r() * 3);
for (let j = 0; j < n; j++) {
const cx = x + (r() - .5) * rad0 * 2.0, cy = y + (r() - .5) * rad0 * 1.1, rad = rad0 * (.85 + r() * .5);
ctx.moveTo(cx + rad, cy); ctx.arc(cx, cy, rad, 0, 7);
}
ctx.fillStyle = 'rgba(52,78,42,.96)'; ctx.fill();
ctx.beginPath();
for (let j = 0; j < n; j++) {
const cx = x + (r() - .5) * rad0 * 1.6 - rad0 * .25, cy = y + (r() - .5) * rad0 * .9 - rad0 * .35, rad = rad0 * (.6 + r() * .35);
ctx.moveTo(cx + rad, cy); ctx.arc(cx, cy, rad, 0, 7);
}
ctx.fillStyle = 'rgba(96,130,70,.92)'; ctx.fill();
ctx.beginPath(); ctx.arc(x - rad0 * .4, y - rad0 * .6, rad0 * .42, 0, 7);
ctx.fillStyle = 'rgba(132,166,96,.7)'; ctx.fill();
}
const mesa = (x, y, w, h, tall) => {
if (![x, y, w, h].every(isFinite)) return;
const tw = w * (.62 + .1 * Math.sin(x * .07));
const top = y - h;
ctx.beginPath(); ctx.ellipse(x + w * .30, y + 3.6, w * 1.25, 5.2, 0, 0, 7);
ctx.fillStyle = 'rgba(28,24,16,.30)'; ctx.fill();
ctx.beginPath(); ctx.moveTo(x - w * 1.14, y + 2); ctx.lineTo(x - w * .86, y - h * .14); ctx.lineTo(x + w * .86, y - h * .14); ctx.lineTo(x + w * 1.14, y + 2); ctx.closePath();
ctx.fillStyle = 'rgba(150,126,90,.55)'; ctx.fill();
ctx.beginPath();
ctx.moveTo(x - w, y + 1);
ctx.lineTo(x - tw * .82, top + h * .04);
ctx.lineTo(x - tw * .40, top);
ctx.lineTo(x + tw * .34, top + h * .015);
ctx.lineTo(x + tw * .86, top + h * .07);
ctx.lineTo(x + w, y + 1);
ctx.closePath();
const lit = ctx.createLinearGradient(x - w, y, x + w * .1, top);
lit.addColorStop(0, '#b39a74'); lit.addColorStop(.55, '#cbb18a'); lit.addColorStop(1, '#ddc8a4');
ctx.fillStyle = lit; ctx.fill();
ctx.save(); ctx.clip();
ctx.beginPath();
ctx.moveTo(x + w * .16, y + 4); ctx.lineTo(x + w * .30, top - 2);
ctx.lineTo(x + w * 1.3, top - 2); ctx.lineTo(x + w * 1.3, y + 4); ctx.closePath();
ctx.fillStyle = 'rgba(58,44,26,.42)'; ctx.fill();
const bands = 3;
for (let b = 1; b <= bands; b++) {
const by = top + (h * .92) * (b / (bands + .55));
ctx.beginPath(); ctx.rect(x - w * 1.3, by, w * 2.6, Math.max(1.6, h * .045));
ctx.fillStyle = b % 2 ? 'rgba(96,72,44,.24)' : 'rgba(236,220,188,.16)'; ctx.fill();
}
ctx.restore();
ctx.beginPath(); ctx.moveTo(x - tw * .40, top + .6); ctx.lineTo(x + tw * .34, top + 1.6);
ctx.strokeStyle = 'rgba(250,240,214,.42)'; ctx.lineWidth = 1.4; ctx.stroke();
ctx.beginPath(); ctx.moveTo(x - w, y + 1); ctx.lineTo(x - tw * .82, top + h * .04);
ctx.strokeStyle = 'rgba(70,54,32,.34)'; ctx.lineWidth = 1.2; ctx.stroke();
if (tall) {
ctx.beginPath();
for (let c = 0; c < 2; c++) {
const cx = x - w * .5 + c * w * .42;
ctx.moveTo(cx, top + h * .18); ctx.lineTo(cx + 1.6, top + h * .62);
}
ctx.strokeStyle = 'rgba(84,62,38,.22)'; ctx.lineWidth = 1; ctx.stroke();
}
};
let ranges = 0;
for (let i = 0; i < 900 && ranges < 5; i++) {
let x = r() * S, y = r() * S;
const e0 = el[(y | 0) * S + (x | 0)];
if (e0 < .66) continue;
if (Math.hypot(x - this.st.home.x, y - this.st.home.y) < 150) continue;
let clash = false;
for (const s3 of this.st.sites) if (Math.hypot(x - s3.x, y - s3.y) < 120) clash = true;
if (clash) continue;
ranges++;
const ang = (r() - .5) * 1.1, n = 3 + Math.floor(r() * 2);
const bigH = 74 + (e0 - .66) * 210 + r() * 30;
for (let j = 0; j < n; j++) {
const t = j / (n - 1 || 1);
const tall = j === 0;
const hh = bigH * (tall ? 1.34 : (1.0 - .42 * t) * (.80 + r() * .40));
const ww = hh * (tall ? .24 + r() * .07 : .38 + r() * .22);
mesa(x, y, ww, hh, hh > bigH * .8);
x += Math.cos(ang) * (ww * 1.15) + (r() - .5) * 14;
y += Math.sin(ang) * (ww * .55) + (r() - .5) * 12;
}
mesa(x + (r() - .5) * 34, y + (r() - .5) * 22, bigH * .40, bigH * .22, false);
}
for (let i = 0; i < 220; i++) {
const x = r() * S, y = r() * S;
const e = el[(y | 0) * S + (x | 0)];
if (!(e > .335 && e < .47)) continue;
const w = 16 + r() * 22, h = w * (.30 + r() * .12);
ctx.beginPath();
ctx.moveTo(x - w, y);
ctx.quadraticCurveTo(x - w * .25, y - h * 1.5, x + w * .55, y - h * .55);
ctx.quadraticCurveTo(x + w * .95, y - h * .1, x + w, y + h * .16);
ctx.quadraticCurveTo(x + w * .2, y - h * .05, x - w, y);
ctx.closePath();
ctx.fillStyle = 'rgba(186,158,112,.42)'; ctx.fill();
ctx.beginPath();
ctx.moveTo(x + w * .55, y - h * .55);
ctx.quadraticCurveTo(x + w * .95, y - h * .1, x + w, y + h * .16);
ctx.strokeStyle = 'rgba(250,238,206,.5)'; ctx.lineWidth = 1.6; ctx.stroke();
}
for (const s of this.st.sites) {
const rad = 130;
const g2 = ctx.createRadialGradient(s.x, s.y, rad * .18, s.x, s.y, rad);
const tint = s.kind === 'camp' ? '168,72,52' : s.kind === 'ruin' ? '150,132,96' : '86,132,104';
g2.addColorStop(0, `rgba(${tint},.38)`); g2.addColorStop(1, `rgba(${tint},0)`);
ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(s.x, s.y, rad, 0, 7); ctx.fill();
ctx.beginPath();
for (let a = 0; a <= 40; a++) {
const ang = a / 40 * Math.PI * 2;
const rr2 = rad * (.82 + .18 * Math.sin(ang * 3 + s.x));
const px = s.x + Math.cos(ang) * rr2, py = s.y + Math.sin(ang) * rr2 * .82;
a ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
}
ctx.closePath();
ctx.setLineDash([8, 6]); ctx.strokeStyle = `rgba(${tint},1)`; ctx.lineWidth = 3; ctx.stroke();
ctx.setLineDash([]);
}
const id = ctx.getImageData(0, 0, S, S), out = ctx.createImageData(S, S);
out.data.set(id.data);
for (let y = 2; y < S - 2; y++) for (let x = 2; x < S - 2; x++) {
const i = (y * S + x) * 4;
const water = id.data[i + 2] > id.data[i] + 12;
if (!water) continue;
let nearLand = 0;
for (const [dx, dy] of [[5, 0], [-5, 0], [0, 5], [0, -5]]) {
const j = ((y + dy) * S + (x + dx)) * 4;
if (!(id.data[j + 2] > id.data[j] + 12)) nearLand++;
}
if (nearLand >= 2) { out.data[i] = 108; out.data[i + 1] = 138; out.data[i + 2] = 136; }
else if (nearLand === 1) { out.data[i] = Math.min(255, id.data[i] + 16); out.data[i + 1] = Math.min(255, id.data[i + 1] + 20); out.data[i + 2] = Math.min(255, id.data[i + 2] + 14); }
}
ctx.putImageData(out, 0, 0);
const grd = ctx.createRadialGradient(S * .38, S * .34, S * .12, S * .5, S * .5, S * .82);
grd.addColorStop(0, 'rgba(255,238,196,.08)'); grd.addColorStop(1, 'rgba(48,34,14,.16)');
ctx.fillStyle = grd; ctx.fillRect(0, 0, S, S);
this.terrain = c;
const f = document.createElement('canvas'); f.width = S; f.height = S;
const fc = f.getContext('2d');
const mask = document.createElement('canvas'); mask.width = S; mask.height = S;
const mc = mask.getContext('2d');
mc.fillStyle = '#fff';
const home = this.st.home;
mc.beginPath(); mc.arc(home.x, home.y, 320, 0, 7); mc.fill();
for (const s2 of this.st.sites) { mc.beginPath(); mc.arc(s2.x, s2.y, 158, 0, 7); mc.fill(); }
mc.lineWidth = 190; mc.strokeStyle = '#fff'; mc.lineCap = 'round';
for (const s2 of this.st.sites) { mc.beginPath(); mc.moveTo(home.x, home.y); mc.lineTo(s2.x, s2.y); mc.stroke(); }
const Q = 4, q2 = Math.round(S / Q);
const sm = document.createElement('canvas'); sm.width = q2; sm.height = q2;
sm.getContext('2d').drawImage(mask, 0, 0, q2, q2);
const soft = document.createElement('canvas'); soft.width = S; soft.height = S;
soft.getContext('2d').drawImage(sm, 0, 0, S, S);
fc.fillStyle = '#1b2730'; fc.fillRect(0, 0, S, S);
fc.globalCompositeOperation = 'destination-out'; fc.drawImage(soft, 0, 0);
fc.globalCompositeOperation = 'source-over';
const cl = document.createElement('canvas'); cl.width = S; cl.height = S;
const cc2 = cl.getContext('2d');
const rr = rng(5);
for (let i = 0; i < 300; i++) {
const x = rr() * S, y = rr() * S, rad = 30 + rr() * 70;
const g2 = cc2.createRadialGradient(x, y, 0, x, y, rad);
g2.addColorStop(0, 'rgba(160,178,186,.09)'); g2.addColorStop(1, 'rgba(160,178,186,0)');
cc2.fillStyle = g2; cc2.beginPath(); cc2.arc(x, y, rad, 0, 7); cc2.fill();
}
cc2.globalCompositeOperation = 'destination-out'; cc2.drawImage(soft, 0, 0);
fc.drawImage(cl, 0, 0);
this.fog = f;
}
worldToScreen(x, y) { return [(x - this.cam.x) * this.zoom + this.w / 2, (y - this.cam.y) * this.zoom + this.h / 2]; }
screenToWorld(sx, sy) { return [(sx - this.w / 2) / this.zoom + this.cam.x, (sy - this.h / 2) / this.zoom + this.cam.y]; }
clamp() {
const m = this.w / (2 * this.zoom) * .6;
this.cam.tx = Math.max(m, Math.min(this.S - m, this.cam.tx));
this.cam.ty = Math.max(m, Math.min(this.S - m, this.cam.ty));
}
render(dt) {
this.t += dt;
const k = 1 - Math.pow(.0015, dt);
this.cam.x += (this.cam.tx - this.cam.x) * k;
this.cam.y += (this.cam.ty - this.cam.y) * k;
const ctx = this.ctx;
ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
ctx.clearRect(0, 0, this.w, this.h);
ctx.fillStyle = '#16202a'; ctx.fillRect(0, 0, this.w, this.h);
ctx.save();
ctx.translate(this.w / 2, this.h / 2); ctx.scale(this.zoom, this.zoom); ctx.translate(-this.cam.x, -this.cam.y);
ctx.drawImage(this.terrain, 0, 0);
for (const m of this.st.marches) this.march(ctx, m);
ctx.drawImage(this.fog, 0, 0);
ctx.restore();
for (const m of this.st.marches) this.token(ctx, m.from, '#c2452f', 'سيف', 46);
for (const s of this.st.sites) this.landmark(ctx, s);
this.homeCity(ctx);
this.labels(ctx);
this.compass(ctx);
}
token(ctx, p, rim, glyph, count) {
let [sx, sy] = this.worldToScreen(p.x, p.y);
if (sx < -40 || sy < -40 || sx > this.w + 40 || sy > this.h + 40) return;
sx = Math.max(16, Math.min(this.w - 16, sx));
sy = Math.max(20, Math.min(this.h - 176, sy));
ctx.save(); ctx.translate(sx, sy);
ctx.beginPath(); ctx.ellipse(0, 10, 11, 4.4, 0, 0, 7); ctx.fillStyle = 'rgba(8,12,10,.42)'; ctx.fill();
ctx.beginPath(); ctx.arc(0, 0, 11, 0, 7);
const g = ctx.createLinearGradient(0, -11, 0, 11);
g.addColorStop(0, '#3a3a2c'); g.addColorStop(1, '#14140f');
ctx.fillStyle = g; ctx.fill();
ctx.lineWidth = 2.4; ctx.strokeStyle = rim; ctx.stroke();
ctx.beginPath(); ctx.arc(0, 0, 7.4, 0, 7);
ctx.fillStyle = 'rgba(236,224,190,.16)'; ctx.fill();
if (count) {
ctx.beginPath(); ctx.moveTo(-4.6, 4.6); ctx.lineTo(0, -5.4); ctx.lineTo(4.6, 4.6); ctx.closePath();
ctx.fillStyle = '#f0e2bd'; ctx.fill();
ctx.font = '700 9px Cairo, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fdf3da';
ctx.fillText(String(count), 0, -13.5);
} else {
ctx.beginPath(); ctx.arc(0, -1.4, 3.2, 0, 7); ctx.fillStyle = 'rgba(244,232,200,.9)'; ctx.fill();
ctx.beginPath(); ctx.moveTo(-4, 5); ctx.lineTo(4, 5); ctx.lineTo(2.4, 1.4); ctx.lineTo(-2.4, 1.4); ctx.closePath();
ctx.fillStyle = 'rgba(244,232,200,.9)'; ctx.fill();
}
ctx.restore();
}
landmark(ctx, s) {
let [sx, sy] = this.worldToScreen(s.x, s.y);
if (sx < -120 || sy < -120 || sx > this.w + 120 || sy > this.h + 120) return;
sx = Math.max(30, Math.min(this.w - 30, sx));
sy = Math.max(46, Math.min(this.h - 176, sy));
const n = s.name || '';
ctx.save(); ctx.translate(sx, sy);
ctx.beginPath(); ctx.ellipse(0, 7, 15, 5, 0, 0, 7); ctx.fillStyle = 'rgba(24,26,20,.34)'; ctx.fill();
const stone = '#c2b190', stoneD = '#7e7154', wood = '#8a6a3e', cloth = '#b8503a';
if (n.includes('محجر')) {
ctx.strokeStyle = wood; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
ctx.beginPath(); ctx.moveTo(-8, 6); ctx.lineTo(-3, -12); ctx.moveTo(8, 6); ctx.lineTo(3, -12); ctx.stroke();
ctx.beginPath(); ctx.moveTo(-4.4, -12); ctx.lineTo(4.4, -12); ctx.stroke();
ctx.beginPath(); ctx.arc(0, -15, 3.6, 0, 7); ctx.strokeStyle = stoneD; ctx.lineWidth = 2; ctx.stroke();
ctx.beginPath(); ctx.moveTo(-5, 6); ctx.lineTo(0, 1); ctx.lineTo(5, 6); ctx.closePath();
ctx.fillStyle = '#2c2a20'; ctx.fill();
} else if (n.includes('برج')) {
ctx.fillStyle = stone; ctx.fillRect(-5, -20, 10, 26);
ctx.fillStyle = stoneD; ctx.fillRect(1, -20, 4, 26);
ctx.fillStyle = stone; ctx.fillRect(-7, -24, 14, 5);
ctx.fillStyle = '#3a3527'; ctx.fillRect(-2, -14, 4, 6);
} else if (n.includes('أطلال')) {
for (const [bx, hh] of [[-9, 14], [-1, 19], [7, 11]]) {
ctx.fillStyle = stone; ctx.fillRect(bx, -hh + 6, 5.4, hh);
ctx.fillStyle = stoneD; ctx.fillRect(bx + 3.4, -hh + 6, 2, hh);
ctx.fillStyle = stone; ctx.fillRect(bx - 1, -hh + 4, 7.4, 3);
}
} else if (n.includes('ثكنة')) {
ctx.fillStyle = stone; ctx.beginPath(); ctx.moveTo(-11, 6); ctx.lineTo(-11, -6); ctx.lineTo(0, -12); ctx.lineTo(11, -6); ctx.lineTo(11, 6); ctx.closePath(); ctx.fill();
ctx.strokeStyle = stoneD; ctx.lineWidth = 1.6; ctx.stroke();
for (let i = -8; i <= 8; i += 4) ctx.fillRect(i, -7 - Math.abs(i) * .2, 2.4, 2.4);
ctx.fillStyle = cloth; ctx.fillRect(-1.4, -20, 2.8, 9);
ctx.beginPath(); ctx.moveTo(-1.4, -20); ctx.lineTo(7, -18); ctx.lineTo(6, -13.6); ctx.lineTo(-1.4, -15.4); ctx.closePath(); ctx.fill();
} else if (n.includes('خيام') || n.includes('معسكر')) {
ctx.fillStyle = '#d9c9a4';
ctx.beginPath(); ctx.moveTo(-12, 6); ctx.lineTo(-6, -10); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill();
ctx.beginPath(); ctx.moveTo(2, 6); ctx.lineTo(8, -7); ctx.lineTo(13, 6); ctx.closePath(); ctx.fill();
ctx.strokeStyle = '#8c7c58'; ctx.lineWidth = 1.2; ctx.stroke();
ctx.beginPath(); ctx.arc(0, 2, 3.2, 0, 7); ctx.fillStyle = '#e9a13c'; ctx.fill();
ctx.beginPath(); ctx.arc(0, 1, 5.4, 0, 7); ctx.fillStyle = 'rgba(233,161,60,.25)'; ctx.fill();
} else {
ctx.fillStyle = '#4f6a44';
for (const [tx, th] of [[-8, 12], [0, 17], [8, 11]]) {
ctx.beginPath(); ctx.moveTo(tx, 6); ctx.lineTo(tx + 4.4, 6 - th * .55); ctx.lineTo(tx + 8.8, 6); ctx.closePath(); ctx.fill();
}
ctx.fillStyle = '#6a5433'; ctx.fillRect(-1.2, 0, 2.4, 7);
}
ctx.restore();
}
homeCity(ctx) {
const [sx, sy] = this.worldToScreen(this.st.home.x, this.st.home.y);
ctx.save(); ctx.translate(sx, sy); ctx.scale(1.34, 1.34);
ctx.beginPath(); ctx.ellipse(0, 14, 26, 7, 0, 0, 7); ctx.fillStyle = 'rgba(8,12,10,.42)'; ctx.fill();
ctx.beginPath(); ctx.moveTo(-22, 10); ctx.lineTo(-22, -2); ctx.lineTo(0, -12); ctx.lineTo(22, -2); ctx.lineTo(22, 10); ctx.closePath();
ctx.fillStyle = '#cbb695'; ctx.fill();
ctx.strokeStyle = '#5c4a2c'; ctx.lineWidth = 1.6; ctx.stroke();
ctx.beginPath(); ctx.moveTo(-22, 10); ctx.lineTo(0, 20); ctx.lineTo(22, 10);
ctx.strokeStyle = '#8e7a56'; ctx.lineWidth = 2; ctx.stroke();
for (let i = -18; i <= 18; i += 6) { ctx.fillRect(i, -6 - Math.abs(i) * .22, 3, 3); }
const gd = ctx.createLinearGradient(-9, -11, 9, 0);
gd.addColorStop(0, '#ffe9a6'); gd.addColorStop(.45, '#f0c25a'); gd.addColorStop(1, '#b8862a');
ctx.beginPath(); ctx.arc(0, -2, 9.4, Math.PI, 0); ctx.fillStyle = gd; ctx.fill();
ctx.strokeStyle = '#6b4a12'; ctx.lineWidth = 1.5; ctx.stroke();
ctx.beginPath(); ctx.arc(-3.2, -5.4, 2.9, 0, 7); ctx.fillStyle = 'rgba(255,250,226,.85)'; ctx.fill();
ctx.beginPath(); ctx.moveTo(-1.5, -11.4); ctx.lineTo(0, -16.4); ctx.lineTo(1.5, -11.4); ctx.closePath();
ctx.fillStyle = '#ffd873'; ctx.fill();
for (const tx of [-13, 13]) {
ctx.fillStyle = '#d3bd98'; ctx.fillRect(tx - 3.2, -11, 6.4, 12);
ctx.fillStyle = '#9c855e'; ctx.fillRect(tx + .6, -11, 2.6, 12);
ctx.beginPath(); ctx.arc(tx, -11, 3.4, Math.PI, 0); ctx.fillStyle = '#f2c766'; ctx.fill();
}
ctx.beginPath(); ctx.moveTo(0, -10.6); ctx.lineTo(0, -24); ctx.strokeStyle = '#4a3a20'; ctx.lineWidth = 1.6; ctx.stroke();
ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(13, -21); ctx.lineTo(11, -15); ctx.lineTo(0, -17.6); ctx.closePath();
ctx.fillStyle = '#c2452f'; ctx.fill();
ctx.restore();
}
march(ctx, m) {
const t = ((this.t * .16) + (m.phase || 0)) % 1;
const x = m.from.x + (m.to.x - m.from.x) * t, y = m.from.y + (m.to.y - m.from.y) * t;
ctx.beginPath(); ctx.moveTo(m.from.x, m.from.y); ctx.lineTo(m.to.x, m.to.y);
ctx.setLineDash([9, 8]); ctx.lineDashOffset = -this.t * 30;
ctx.strokeStyle = 'rgba(250,226,170,.7)'; ctx.lineWidth = 2.6; ctx.stroke();
ctx.setLineDash([]);
ctx.beginPath(); ctx.arc(x, y, 4.6, 0, 7); ctx.fillStyle = '#ffe9b0'; ctx.fill();
ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fillStyle = 'rgba(255,233,176,.2)'; ctx.fill();
}
labels(ctx) {
ctx.save(); ctx.font = '700 12px Cairo, sans-serif'; ctx.textAlign = 'center';
for (const s of this.st.sites) {
const [sx, sy] = this.worldToScreen(s.x, s.y);
if (sx < -40 || sy < -20 || sx > this.w + 40 || sy > this.h + 40) continue;
const lw = ctx.measureText(s.name).width + 18;
const lx = Math.max(lw / 2 + 4, Math.min(this.w - lw / 2 - 4, sx));
const ly = Math.max(22, Math.min(this.h - 184, sy));
const w = ctx.measureText(s.name).width + 14;
ctx.fillStyle = 'rgba(12,14,10,.6)';
ctx.beginPath(); ctx.roundRect(lx - w / 2, ly + 16, w, 18, 6); ctx.fill();
ctx.strokeStyle = 'rgba(232,196,120,.35)'; ctx.lineWidth = 1; ctx.stroke();
ctx.fillStyle = '#f4e6c8'; ctx.fillText(s.name, lx, ly + 29);
}
ctx.restore();
}
compass(ctx) {
const cx = this.w - 34, cy = 44, r = 17;
ctx.save(); ctx.globalAlpha = .9;
ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fillStyle = 'rgba(20,24,18,.55)'; ctx.fill();
ctx.strokeStyle = 'rgba(232,196,120,.65)'; ctx.lineWidth = 1.2; ctx.stroke();
ctx.beginPath(); ctx.moveTo(cx, cy - r + 4); ctx.lineTo(cx + 4, cy + 3); ctx.lineTo(cx, cy); ctx.lineTo(cx - 4, cy + 3); ctx.closePath();
ctx.fillStyle = '#e8c478'; ctx.fill(); ctx.restore();
}
}
__reg['world'].WorldMap=WorldMap;
})();
__reg['screens']={};
(()=>{const exports=__reg['screens'];
const {u, R, RB, IC, heading, navBar} = __reg['ui'];
const {TROOP, totalTroops, armyCap, RESEARCH, RES_ORDER, resLevel, resBusy, canResearch, resCost, resTime, ROWS, ROW_ORDER, FORMS, formOf, formFactor, rowAtk, rowShare, rallyOf, rallyIn, power, fmt, allianceOf, FOUND_COST, HOUSE_NAMES, wallBonus, protectionLeft, heldCities, attackLog, fmtTime, questState, TIERS, HEROES, heroOf, tierOf, heroesWithArt, activeHeroes, BUILD, costOf, canPay, heroGear, medalsEarned, SLOTS, GEAR, gearOwned, equipOf} = __reg['sim'];
const A = (n, c) => `<svg viewBox="0 0 96 96"><defs><linearGradient id="a${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE18A"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="#795321"/></linearGradient></defs>`;
const TIER = {
horse: A('t1', '#D5A64B') + `<path d="M30 76c0-18 6-30 18-36l6-14 10 6-2 10 8 8-6 10H44c-4 4-6 10-6 16z" fill="url(#at1)" stroke="#5A3D18" stroke-width="4"/></svg>`,
bow: A('t2', '#C58B3D') + `<path d="M30 22c22 8 22 44 0 52" fill="none" stroke="url(#at2)" stroke-width="7"/><path d="M30 22v52" stroke="#F1DFB8" stroke-width="3"/><path d="M22 48h34" stroke="#795321" stroke-width="5"/></svg>`,
shield: A('t3', '#285B53') + `<path d="M48 14l26 8v24c0 18-11 28-26 36-15-8-26-18-26-36V22z" fill="url(#at3)" stroke="#795321" stroke-width="4"/><path d="M48 32l5 10 11 1-8 8 2 11-10-6-10 6 2-11-8-8 11-1z" fill="#FFE18A"/></svg>`,
lance: A('t4', '#A72D36') + `<path d="M28 80L62 16" stroke="url(#at4)" stroke-width="6" stroke-linecap="round"/><path d="M62 16l8 4-6 8z" fill="#FFE18A" stroke="#795321" stroke-width="2"/><path d="M34 62l16 8" stroke="#F1DFB8" stroke-width="5"/></svg>`,
};
const CHAMPS = [
{ n: 'فارس السَّرى', t: 'الرمح', d: 'الهجوم 1,250 · الدفاع 980' },
{ n: 'رامي السهام', t: 'القوس', d: 'الهجوم 1,410 · الدفاع 620' },
{ n: 'حارس الحصن', t: 'الدرع', d: 'الهجوم 760 · الدفاع 1,680' },
{ n: 'حكيم النار', t: 'السحر', d: 'الهجوم 1,530 · الدفاع 540' },
{ n: 'سيف الفجر', t: 'السيف', d: 'الهجوم 1,320 · الدفاع 870' },
{ n: 'حامل الراية', t: 'الراية', d: 'الهجوم 980 · الدفاع 1,140' },
];
const TYPE = ['horse', 'archer', 'foot', 'mage', 'chariot', 'foot'];
function armyScreen(ci = 0, st = null) {
const c = CHAMPS[ci] || CHAMPS[0];
const tk = TYPE[ci] || 'foot', tp = TROOP[tk] || TROOP.foot;
const have = st ? (st.troops[tk] || 0) : 0, tot = st ? totalTroops(st) : 0, cap = st ? armyCap(st) : 0;
const lvS = st ? (st.lv.stables || 1) : 1;
const stat = (y, lb, val) => `
<div class="p2 abs" style="${R(42, y, 216, 108)}">
<div class="abs" style="left:${u(14)};right:${u(14)};top:${u(6)};height:${u(42)}"><span class="t7">${lb}</span></div>
<div class="abs" style="left:${u(14)};right:${u(14)};top:${u(48)};height:${u(42)}"><b class="t4">${val}</b></div>
</div>`;
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#1c2733 0%,#20232a 38%,#191513 62%,#0f0d0c 100%)"></div>
<div class="abs" style="inset:0;background:radial-gradient(60% 34% at 50% 46%,rgba(214,169,90,.22),rgba(214,169,90,0) 70%)"></div>
${heading('الإسطبل', { right: IC.horse })}
<div class="p2 abs ctr" style="${R(156, 108, 180, 72)}"><b class="t4">${lvS}</b></div>
${stat(282, 'الهجوم', String(tp.atk * 10))}${stat(408, 'الدفاع', String(tp.def * 10))}${stat(534, 'الصحة', String(tp.hp * 100))}${stat(660, 'السعة', String(cap))}
<div class="p1 abs" style="${R(756, 252, 300, 210)}"><div class="in">
<div class="abs" style="left:${u(16)};right:${u(16)};top:${u(12)};height:${u(44)}"><span class="t7">إجمالي القوات</span></div>
<div class="abs" style="left:${u(16)};right:${u(16)};top:${u(56)};height:${u(66)}"><b class="t9">${tot}</b></div>
<div class="abs" style="left:${u(16)};right:${u(16)};top:${u(128)};height:${u(44)}"><span class="t7">${tp.name}: ${have} · السعة ${cap}</span></div>
</div></div>
${['horse', 'bow', 'shield', 'lance'].map((t, i) => `<button class="p5 abs" style="${R(912, 480 + i * 156, 144, 144)}" data-tier="${t}">${TIER[t]}</button>`).join('')}
<div class="abs" style="left:0;right:0;top:${u(300)};bottom:${u(604)}">
<div class="abs" style="left:${u(300)};right:${u(300)};top:0;bottom:${u(300)};background-image:var(--art-c${ci + 1});background-size:contain;background-position:50% 100%;background-repeat:no-repeat;filter:drop-shadow(0 ${u(18)} ${u(24)} rgba(0,0,0,.55))"></div>
<div class="abs" style="left:${u(250)};right:${u(250)};bottom:${u(286)};height:${u(64)};border-radius:50%;background:radial-gradient(50% 50% at 50% 40%,rgba(224,186,110,.42),rgba(120,86,36,.18) 60%,rgba(0,0,0,0) 72%);box-shadow:0 ${u(10)} ${u(28)} rgba(0,0,0,.5)"></div>
<div class="abs" style="left:${u(230)};right:${u(230)};bottom:${u(258)};height:${u(2)};background:linear-gradient(90deg,rgba(224,186,110,0),rgba(224,186,110,.55),rgba(224,186,110,0))"></div>
<div class="abs row" style="left:${u(24)};right:${u(180)};bottom:${u(20)};height:${u(136)};gap:${u(12)};justify-content:flex-start">
${CHAMPS.map((x, i) => `<button class="p5" style="width:${u(132)};height:${u(132)};padding:0;${i === ci ? 'box-shadow:0 0 0 ' + u(4) + ' #E0BA6E,0 ' + u(6) + ' ' + u(18) + ' rgba(0,0,0,.5)' : 'opacity:.72'}" data-champ="${i}">
<span class="abs" style="inset:${u(6)};background-image:var(--art-c${i + 1});background-size:contain;background-position:50% 100%;background-repeat:no-repeat"></span></button>`).join('')}
</div>
<div class="p2 abs ctr" style="left:${u(300)};right:${u(300)};bottom:${u(164)};height:${u(84)}"><b class="t2">${c.n}</b></div>
</div>
<div class="p1 abs" style="${RB(24, 1032, 552, 24)}"><div class="in">
<div class="p2 abs" style="left:${u(24)};top:${u(24)};width:${u(984)};height:${u(84)}">
<div class="row" style="height:100%;padding:0 ${u(18)}"><span class="t3">التكلفة للوحدة: ${tp.cost[0]} حبوب · ${tp.cost[1]} خشب${tp.cost[3] ? ' · ' + tp.cost[3] + ' ذهب' : ''}</span></div>
</div>
<div class="p2 abs" style="left:${u(24)};top:${u(132)};width:${u(984)};height:${u(144)}">
<button class="p5 abs" style="left:${u(12)};top:${u(0)};width:${u(120)};height:${u(144)};border:0;background:none;box-shadow:none" data-qty="-1">
<svg viewBox="0 0 96 96"><path d="M26 48h44" stroke="#FFE18A" stroke-width="10" stroke-linecap="round"/></svg></button>
<button class="p5 abs" style="right:${u(12)};top:${u(0)};width:${u(120)};height:${u(144)};border:0;background:none;box-shadow:none" data-qty="1">
<svg viewBox="0 0 96 96"><path d="M26 48h44M48 26v44" stroke="#FFE18A" stroke-width="10" stroke-linecap="round"/></svg></button>
<div class="abs" style="left:${u(156)};right:${u(156)};top:${u(30)};height:${u(84)};text-align:center">
<b class="t9" data-qty-val>100</b>
</div>
<div class="p7 abs" style="left:${u(156)};right:${u(156)};bottom:${u(18)}"><b style="width:42%"></b></div>
</div>
<div class="p2 abs" style="left:${u(24)};top:${u(300)};width:${u(984)};height:${u(72)}">
<div class="row" style="height:100%;padding:0 ${u(18)}"><span class="t3">الوحدة: ${tp.name} · هجوم ${tp.atk} · دفاع ${tp.def}</span></div>
</div>
<button class="p3 abs t5" style="left:${u(24)};top:${u(384)};width:${u(312)};height:${u(144)}" data-act="train">تدريب</button>
<button class="p4 abs t5" style="left:${u(360)};top:${u(384)};width:${u(312)};height:${u(144)}" data-act="march">تجهيز مسير</button>
<button class="p2 abs t5" style="left:${u(696)};top:${u(384)};width:${u(312)};height:${u(144)}" data-act="form">التشكيل</button>
</div></div>`;
}
function formScreen(st = null) {
const fm = formOf(st);
const troops = (st && st.troops) || {};
const fac = st ? formFactor(st) : 1;
const chip = (k, i) => {
const on = fm.preset === k;
const x = 24 + (i % 3) * 348, y = 304 + Math.floor(i / 3) * 124;
return `<button class="p2 abs t6" data-form="${k}" style="${R(x, y, 336, 112)};${on ? 'box-shadow:0 0 0 ' + u(4) + ' #E0BA6E, 0 ' + u(8) + ' ' + u(20) + ' rgba(0,0,0,.55);' : 'opacity:.78'}">${FORMS[k].name}</button>`;
};
const lineCard = (line, i) => {
const t = TROOP[line], have = troops[line] || 0, row = fm.rows[line] || 'mid';
const y = 684 + i * 200;
return `<div class="p1 abs" style="${R(24, y, 1032, 176)}"><div class="in">
<div class="abs" style="left:${u(24)};top:${u(14)};height:${u(56)}"><span class="t6">${t.name}</span></div>
<div class="abs" style="left:${u(24)};top:${u(76)};height:${u(52)}"><span class="t7">${have} · هجوم ×${rowAtk(fm, line).toFixed(2)}</span></div>
${ROW_ORDER.map((r, j) => {
const on = row === r;
return `<button class="p2 abs t7" data-rowset="${line}:${r}" style="${R(372 + j * 162, 40, 150, 96)};${on ? 'box-shadow:0 0 0 ' + u(4) + ' #7BE3A2;' : 'opacity:.7'}">${ROWS[r].name}</button>`;
}).join('')}
</div></div>`;
};
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#1b2430 0%,#221f24 40%,#171412 70%,#0d0b0a 100%)"></div>
<div class="abs" style="inset:0;background:radial-gradient(58% 30% at 50% 8%,rgba(214,169,90,.2),rgba(214,169,90,0) 70%)"></div>
${heading('التشكيل', { right: IC.crest })}
<div class="abs" style="left:${u(24)};top:${u(250)};height:${u(52)}"><span class="t7">التشكيل الجاهز</span></div>
${Object.keys(FORMS).map(chip).join('')}
<div class="abs" style="left:${u(24)};top:${u(600)};height:${u(52)}"><span class="t7">الصفوف — اضغط خانة لتنقل النوع بين الصفوف</span></div>
${['chariot', 'horse', 'archer', 'foot'].map(lineCard).join('')}
<div class="p1 abs" style="${R(24, 1506, 1032, 220)}"><div class="in">
<div class="abs" style="left:${u(24)};right:${u(24)};top:${u(12)};height:${u(56)}"><span class="t7">قوة التشكيل</span></div>
<div class="abs" style="left:${u(24)};top:${u(62)};height:${u(84)}"><b class="t9">×${fac.toFixed(2)}</b></div>
<div class="abs" style="left:${u(24)};right:${u(24)};top:${u(146)};height:${u(66)}"><span class="t7">الصف الأول يحمل الخسائر · الخلفي والداعم أقل ضرراً</span></div>
</div></div>
<div class="abs ctr" style="left:${u(24)};right:${u(24)};top:${u(1760)};height:${u(56)}"><span class="t7">يُحسب التشكيل في كل معركة، ويظهر في تقرير البريد</span></div>`;
}
function defenceScreen(st = null) {
const lv = st ? (st.lv.wall || 1) : 1;
const bonus = st ? wallBonus(st) : 0;
const prot = st ? protectionLeft(st) : 0;
const held = st ? heldCities(st) : [];
const attacks = st ? attackLog(st, 5) : [];
const troops = (st && st.troops) || {};
const tTot = Object.keys(troops).reduce((n, k) => n + (troops[k] || 0), 0);
const tLine = Object.keys(troops).filter(k => troops[k]).map(k => `${TROOP[k] ? TROOP[k].name : k} ${troops[k]}`).join(' · ') || 'لا قوات في المدينة';
const card = (title, body) => `
<div class="p1" style="position:relative;flex:0 0 auto;min-height:${u(150)};width:100%"><div class="in">
<div class="abs" style="inset-inline-end:${u(24)};left:${u(24)};top:${u(18)};height:${u(52)}"><b class="t5">${title}</b></div>
<div class="abs" style="inset-inline-end:${u(24)};left:${u(24)};top:${u(78)};bottom:${u(18)}"><span class="t7">${body}</span></div>
</div></div>`;
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#16202b 0%,#1d2228 40%,#141110 100%)"></div>
<div class="abs" style="inset:0;background:radial-gradient(58% 28% at 50% 6%,rgba(120,170,214,.18),rgba(120,170,214,0) 70%)"></div>
${heading('الدفاع', { right: IC.watch })}
<div class="scroller abs" style="left:${u(24)};right:${u(24)};top:${u(240)};bottom:${u(40)};display:flex;flex-direction:column;gap:${u(12)}">
${card('السور', `المستوى ${lv} · حاميتك تدافع أقوى بـ${bonus} في المئة`)}
${card('الحماية', prot ? 'متبقي ' + fmtTime(prot) + ' لا يُرسل عليك هجوم مضاد' : 'لا حماية — المدن التي تأخذها تُجاب بهجوم مضاد')}
${card('حاميتك في المدينة', `${tTot} مقاتل · ${tLine}`)}
${held.length ? held.map(c => card('مدينة تحت يدك: ' + c.name,
`حاميتها ${c.garrison} · جزيتها +${c.tax} ذهب/يوم` + (c.hold ? ` · التثبيت متبقي ${fmtTime(c.hold)}` : ' · مثبّتة'))).join('')
: card('مدن تحت يدك', 'لا مدن بعد — المسير على مدينة والانتصار عليها يبدأ التثبيت')}
${attacks.length ? attacks.map(a => card((a.win ? 'صمدت ' : 'فقدت ') + a.place,
`هجوم مضاد · قواتهم ${a.a0} · خسائرك ${Object.keys(a.enemyLost || {}).reduce((n, k) => n + (a.enemyLost[k] || 0), 0)}`)).join('')
: card('سجل الهجمات', 'لا هجمات على مدنك حتى الآن')}
</div>`;
}
function questsScreen(st = null, justClaimed = null) {
const list = st ? questState(st) : [];
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#1a2330 0%,#20232a 40%,#151211 100%)"></div>
${heading('المهام', { right: IC.quest })}
<div class="scroller abs" style="left:${u(24)};right:${u(24)};top:${u(240)};bottom:${u(40)};display:flex;flex-direction:column;gap:${u(12)}">
${list.map(q => `
<div class="p1" style="position:relative;flex:0 0 auto;width:100%"><div class="in" style="display:flex;flex-direction:column;gap:${u(10)};padding:${u(20)}">
<div style="display:flex;align-items:baseline;justify-content:space-between;gap:${u(12)}">
<b class="t5">${q.name}</b>
<span class="t7" style="flex:0 0 auto;opacity:.85">${q.have}/${q.need}</span>
</div>
<span class="t7" style="opacity:.85">${q.desc}</span>
<div class="p7"><b style="width:${Math.round((q.prog / q.need) * 100)}%"></b></div>
<span class="t7" style="opacity:.65">المكافأة: ${q.reward[0]} حبوب · ${q.reward[1]} خشب · ${q.reward[2]} حديد · ${q.reward[3]} ذهب</span>
${justClaimed === q.id ? `<span class="t7" style="color:#7BE3A2">استلمت المكافأة</span>`
: q.claimed ? `<span class="t7" style="opacity:.55">استلمت المكافأة</span>`
: q.done ? `<button class="p3 t6" data-claim="${q.id}" style="width:${u(300)};height:${u(80)}">استلم المكافأة</button>`
: `<span class="t7" style="opacity:.55">لم تكتمل بعد</span>`}
</div></div>`).join('')}
</div>`;
}
function heroesScreen(st = null, sel = null, tier = 0) {
const act = st ? activeHeroes(st) : [];
const all = heroesWithArt();
const shown = tier ? all.filter(h => h.tier === tier) : all;
const hero = sel ? heroOf(sel) : null;
const chip = (t) => {
const on = tier === t.id;
return `<button class="p2 t7" data-tierfilter="${t.id}" style="flex:0 0 auto;white-space:nowrap;padding:0 ${u(14)};${on ? 'box-shadow:0 0 0 ' + u(4) + ' ' + t.color + ';' : 'opacity:.72'}">${t.name}</button>`;
};
const row = h => {
const t = tierOf(h.tier), on = act.includes(h.id);
return `<button class="p1" data-hero="${h.id}" style="position:relative;width:100%;flex:0 0 auto;min-height:${u(150)};text-align:start">
<div class="in" style="display:flex;align-items:center;gap:${u(16)};padding:${u(12)}">
<div style="flex:0 0 auto;width:${u(110)};height:${u(126)};border:${u(3)} solid ${t.color};border-radius:${u(8)};background-image:var(--art-h${h.art});background-size:contain;background-position:50% 100%;background-repeat:no-repeat;background-color:rgba(0,0,0,.25)"></div>
<div style="flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:${u(6)}">
<b class="t5">${h.name}</b>
<span class="t7" style="color:${t.color}">${t.name} · ${h.cls}</span>
<span class="t7" style="opacity:.75">هجوم ${h.atk} · دفاع ${h.def}</span>
</div>
${on ? `<span class="t7" style="flex:0 0 auto;color:#7BE3A2">في الميدان</span>` : ''}
</div></button>`;
};
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#18212c 0%,#20232a 40%,#141110 100%)"></div>
${heading('الأبطال', { right: IC.hero })}
<div class="abs" style="left:${u(24)};right:${u(24)};top:${u(232)};height:${u(60)};overflow-x:auto;overflow-y:hidden;white-space:nowrap;-webkit-overflow-scrolling:touch">
<div class="row" style="gap:${u(8)};height:100%;flex-wrap:nowrap;width:max-content">
<button class="p2 t7" data-tierfilter="0" style="flex:0 0 auto;white-space:nowrap;padding:0 ${u(14)};${tier === 0 ? 'box-shadow:0 0 0 ' + u(4) + ' #E0BA6E;' : 'opacity:.72'}">الكل</button>
${TIERS.map(chip).join('')}
</div>
</div>
${hero ? `
<div class="p1 abs" style="left:${u(24)};right:${u(24)};top:${u(302)};height:${u(524)}"><div class="in" style="padding:${u(16)};display:flex;flex-direction:column;gap:${u(10)}">
<div style="display:flex;gap:${u(14)}">
<div style="flex:0 0 auto;width:${u(196)};height:${u(288)};border:${u(3)} solid ${tierOf(hero.tier).color};border-radius:${u(10)};background-image:var(--art-hf${hero.art});background-size:contain;background-position:50% 100%;background-repeat:no-repeat;background-color:rgba(0,0,0,.3)"></div>
<div style="flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:${u(8)}">
<b class="t3">${hero.name}</b>
<span class="t7" style="color:${tierOf(hero.tier).color}">${tierOf(hero.tier).name} · ${hero.cls}</span>
<span class="t7">هجوم ${hero.atk}</span>
<span class="t7">دفاع ${hero.def}</span>
<span class="t7">صحة ${hero.hp}</span>
<span class="t7" style="margin-top:${u(8)};opacity:.85">${hero.skill.n}: ${hero.skill.d}</span>
<span class="t7" style="opacity:.75">${(() => { const g = heroGear(hero.id, st); const n = Object.keys(g).length; return n ? 'العتاد: ' + Object.keys(g).map(k => g[k].name).join(' · ') : 'بلا عتاد'; })()}</span>
</div>
</div>
<div class="row" style="gap:${u(10)};margin-top:auto">
<button class="p3 t6" data-heroon="${hero.id}" style="flex:1 1 auto;height:${u(96)}">${act.includes(hero.id) ? 'أخرجه من الميدان' : 'أضفه للميدان'}</button>
<button class="p4 t6" data-gear="${hero.id}" style="flex:0 0 26%;height:${u(96)}">العتاد</button>
<button class="p2 t6" data-heroclose="1" style="flex:0 0 22%;height:${u(96)}">إغلاق</button>
</div>
</div></div>` : ''}
<div class="abs row" style="left:${u(24)};right:${u(24)};top:${hero ? u(840) : u(310)};height:${u(76)};justify-content:space-between;align-items:center">
<span class="t7">الميدان ${act.length}/3 · الأبطال ${all.length} من ${HEROES.length}${st ? ' · أوسمة ' + medalsEarned(st).length : ''}</span>
<button class="p2 t7" data-act="stable" style="flex:0 0 auto;height:${u(76)};padding:0 ${u(22)}">الإسطبل والتدريب</button>
</div>
<div class="scroller abs" style="left:${u(24)};right:${u(24)};top:${hero ? u(928) : u(376)};bottom:${u(40)};display:flex;flex-direction:column;gap:${u(10)}">
${shown.length ? shown.map(row).join('') : `<div class="p1"><div class="in" style="padding:${u(20)}"><span class="t7" style="opacity:.8">لا أبطال بهذه الرتبة بعد</span></div></div>`}
</div>
`;
}
function castleScreen(st = null) {
const rooms = ['room_throne', 'room_treasury', 'room_library', 'room_barracks', 'room_hall'];
const effect = (id, lv) => {
const k = lv - 1;
if (id === 'room_throne') return k ? `إنتاج المملكة +${2 * k}٪` : 'لا زيادة بعد';
if (id === 'room_treasury') return k ? `+${8 * k} ذهب كل يوم` : 'لا زيادة بعد';
if (id === 'room_library') return k ? `مدة البحث −${Math.min(40, 4 * k)}٪` : 'لا تخفيض بعد';
if (id === 'room_barracks') return k ? `سعة الجيش +${12 * k}` : 'لا زيادة بعد';
if (id === 'room_hall') return k ? `أثر الأبطال +${5 * k}٪` : 'لا زيادة بعد';
return '';
};
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#201a14 0%,#1d1a17 40%,#120f0d 100%)"></div>
<div class="abs" style="inset:0;background:radial-gradient(60% 30% at 50% 8%,rgba(214,169,90,.18),rgba(214,169,90,0) 70%)"></div>
${heading('داخل القصر', { right: IC.build })}
<div class="scroller abs" style="left:${u(24)};right:${u(24)};top:${u(236)};bottom:${u(40)};display:flex;flex-direction:column;gap:${u(12)}">
${rooms.map(id => {
const b = BUILD[id], lv = st ? (st.lv[id] || 1) : 1;
const busy = st && st.queue.some(j => j.id === id);
const cost = st ? costOf(id, lv) : null;
const afford = st && cost ? canPay(st.res, cost) : false;
return `<div class="p1" style="position:relative;width:100%;flex:0 0 auto"><div class="in" style="display:flex;flex-direction:column;gap:${u(10)};padding:${u(20)}">
<div style="display:flex;align-items:baseline;justify-content:space-between;gap:${u(12)}">
<b class="t5">${b.name}</b>
<span class="t7" style="flex:0 0 auto;opacity:.85">المستوى ${lv}/${b.max}</span>
</div>
<span class="t7" style="opacity:.8">${b.desc}</span>
<span class="t7" style="color:#E8B34A">${effect(id, lv)}</span>
${busy ? `<span class="t7" style="opacity:.7">قيد الترقية</span>`
: lv >= b.max ? `<span class="t7" style="opacity:.55">أقصى مستوى</span>`
: `<div style="display:flex;align-items:center;gap:${u(12)}">
<button class="p3 t6" data-up="${id}" style="width:${u(300)};height:${u(84)};${afford ? '' : 'opacity:.5'}">${afford ? 'ترقية' : 'الموارد لا تكفي'}</button>
<span class="t7" style="opacity:.7">${cost.join(' · ')}</span>
</div>`}
</div></div>`;
}).join('')}
</div>`;
}
const GROWS = [
{ n: 'مهام المقاطعة', b: 3, k: 'scene', p: '30% 40%' },
{ n: 'حرب التحالف', b: 1, k: 'army', p: '48% 16%' },
{ n: 'مقاطعة التحالف', b: 2, k: 'city', p: '70% 80%' },
{ n: 'البحث', b: 4, k: 'guild', p: '50% 34%' },
{ n: 'هدايا التحالف', b: 5, k: 'scene', p: '86% 22%' },
{ n: 'متجر التحالف', b: 2, k: 'city', p: '32% 30%' },
{ n: 'لوحة التحالف', b: 0, k: 'scene', p: '52% 62%' },
];
function allianceScreen(st = null) {
const r = st ? rallyOf(st) : null;
const cd = r ? Math.ceil(rallyIn(st) / 1000) : 0;
const mineN = r ? Object.keys(r.mine).reduce((n, k) => n + (r.mine[k] || 0), 0) : 0;
const allyN = r ? Object.keys(r.allies).reduce((n, k) => n + (r.allies[k] || 0), 0) : 0;
const al = st ? allianceOf(st) : null;
const foundCard = !al ? `
<div class="p1" style="position:relative;flex:0 0 auto;min-height:${u(250)};width:100%"><div class="in">
<div class="abs" style="inset-inline-end:${u(24)};top:${u(12)};height:${u(56)}"><b class="t2">أسّس تحالفك</b></div>
<div class="abs" style="inset-inline-end:${u(24)};top:${u(72)};height:${u(48)}"><span class="t7">اسم ووسم وشعار من عندنا · التكلفة ${FOUND_COST.join(' / ')}</span></div>
<div class="abs" style="left:${u(24)};right:${u(24)};bottom:${u(18)};height:${u(96)};display:flex;gap:${u(12)}">
${HOUSE_NAMES.map(h => `<button class="p2 t7" data-found="${h.name}|${h.tag}" style="flex:1;height:100%;display:flex;align-items:center;justify-content:center;gap:${u(8)}">
<span style="width:${u(56)};height:${u(56)};display:inline-block">${IC.crest}</span>${h.name}</button>`).join('')}
</div>
</div></div>` : '';
const rallyCard = !al ? '' : r ? `
<div class="p1" style="position:relative;flex:0 0 auto;min-height:${u(210)};width:100%"><div class="in">
<div class="abs" style="inset-inline-end:${u(24)};top:${u(12)};height:${u(56)}"><b class="t2">حشد على ${r.target.name}</b></div>
<div class="abs" style="inset-inline-end:${u(24)};top:${u(74)};height:${u(54)}"><span class="t3">قواتك ${mineN} · قوات التحالف ${allyN}</span></div>
<div class="abs" style="inset-inline-end:${u(24)};top:${u(132)};height:${u(62)}"><b class="t6" data-rally-cd>${cd} ث</b></div>
<div class="abs" style="left:${u(24)};top:${u(12)};width:${u(150)};height:${u(150)};border:${u(3)} solid var(--gold);background-image:var(--art-army);background-size:cover;background-position:50% 30%"></div>
</div></div>` : `
<div class="p1" style="position:relative;flex:0 0 auto;min-height:${u(232)};width:100%"><div class="in">
<div class="abs" style="inset-inline-end:${u(24)};left:${u(348)};top:${u(20)};height:${u(56)}"><b class="t2">حشد التحالف</b></div>
<div class="abs" style="inset-inline-end:${u(24)};left:${u(348)};top:${u(84)};height:${u(64)}"><span class="t7">كل قواتك المتاحة على أقرب مدينة ليست لك</span></div>
<button class="p3 abs t5" data-rally="start" style="left:${u(24)};bottom:${u(28)};width:${u(296)};height:${u(120)}">ابدأ حشد</button>
</div></div>`;
return `
<div class="abs" style="inset:0;background:radial-gradient(120% 60% at 50% 0%,#1b2f42,#0d1a26 70%)"></div>
${heading('التحالف', { right: IC.crest })}
<div class="p1 abs" style="${R(24, 240, 1032, 390)}"><div class="in">
<div class="abs" style="left:${u(24)};top:${u(24)};width:${u(300)};height:${u(330)};border:${u(3)} solid var(--gold);background-image:var(--art-guild);background-size:cover;background-position:50% 30%"></div>
<div class="abs" style="left:${u(360)};top:${u(24)};right:${u(24)};height:${u(330)}">
<div class="abs" style="inset-inline-end:0;top:0;height:${u(66)}"><b class="t2">${al ? al.name : 'بدون تحالف'}</b></div>
<div class="abs" style="inset-inline-end:0;top:${u(72)};height:${u(48)}"><span class="t3">${al ? 'الوسم: ' + al.tag + ' · القائد: ' + al.leader : 'لم تؤسس تحالفاً بعد'}</span></div>
<div class="abs" style="inset-inline-end:0;top:${u(126)};height:${u(48)}"><span class="t3">المقاطعات: 0/3</span></div>
<div class="abs" style="inset-inline-end:0;top:${u(180)};height:${u(48)}"><span class="t3">اللغة: العربية</span></div>
<div class="abs" style="inset-inline-end:0;top:${u(234)};height:${u(48)}"><span class="t3">الأعضاء: ${al ? al.members : 0}/50</span></div>
<div class="abs" style="inset-inline-end:0;top:${u(282)};height:${u(48)}"><b class="t4">القوة: ${st ? fmt(power(st)) : '0'}</b></div>
</div>
</div></div>
<div class="abs ctr" style="${R(480, 624, 120, 84)}">${IC.star8}</div>
<div class="scroller abs" style="left:${u(24)};right:${u(24)};top:${u(720)};bottom:${u(196)};display:flex;flex-direction:column;gap:${u(10)}">
${foundCard}${rallyCard}
${GROWS.map((r, i) => `
<div class="p1" style="position:relative;flex:1;min-height:${u(112)};width:100%"><div class="in">
<div class="abs" style="inset-inline-end:${u(24)};top:${u(10)};bottom:${u(10)};left:${u(260)};display:flex;align-items:center">
<b class="t2">${r.n}</b>
</div>
<div class="abs" style="left:${u(24)};top:${u(8)};bottom:${u(8)};width:${u(196)};border:${u(3)} solid var(--gold);background-image:var(--art-${r.k});background-size:cover;background-position:${r.p}"></div>
${r.b ? `<i class="bdg" style="left:${u(18)};top:${u(4)}">${r.b}</i>` : ''}
</div></div>`).join('')}
</div>
${navBar('alliance')}`;
}
const POS = [
{ x: 168, y: 264 }, { x: 696, y: 264 }, { x: 432, y: 654 },
{ x: 168, y: 1044 }, { x: 696, y: 1044 }, { x: 432, y: 1434 },
];
const CHAINS = [
'276,588 276,624 540,624 540,654', '804,588 804,624 540,624',
'540,978 540,1014 276,1014 276,1044', '540,1014 804,1014 804,1044',
'276,1368 276,1404 540,1404 540,1434', '804,1368 804,1404 540,1404',
];
const NICON = {
silo: `<path d="M30 78V40l18-14 18 14v38z" fill="#D5A64B" stroke="#795321" stroke-width="4"/><path d="M36 44h24M36 56h24" stroke="#795321" stroke-width="3"/><path d="M24 78h48" stroke="#FFE18A" stroke-width="5"/>`,
axe: `<path d="M32 78L56 34" stroke="#8C6330" stroke-width="7" stroke-linecap="round"/><path d="M50 20l22 10-8 16-18-10z" fill="#D5A64B" stroke="#795321" stroke-width="3"/><rect x="20" y="60" width="34" height="14" rx="7" fill="#A98145" stroke="#5A3D18" stroke-width="3"/>`,
scales: `<path d="M48 22v52M28 78h40" stroke="#D5A64B" stroke-width="5" stroke-linecap="round"/><path d="M48 34L26 44M48 34l22 10" stroke="#FFE18A" stroke-width="4"/><path d="M18 44a8 10 0 0 0 16 0zM62 44a8 10 0 0 0 16 0z" fill="#D5A64B" stroke="#795321" stroke-width="3"/>`,
horse: `<path d="M30 76c0-18 6-30 18-36l6-14 10 6-2 10 8 8-6 10H44c-4 4-6 10-6 16z" fill="#A98145" stroke="#5A3D18" stroke-width="4"/><path d="M18 30l16 6" stroke="#D5A64B" stroke-width="5" stroke-linecap="round"/>`,
wall: `<path d="M20 78V46h12V34h12v12h8V34h12v12h12v32z" fill="#D8C5A1" stroke="#6B5A47" stroke-width="4"/><path d="M36 78V62h24v16" fill="#82705B" stroke="#4A3013" stroke-width="3"/>`,
banner: `<path d="M32 80V20M48 80V28M64 80V24" stroke="#D5A64B" stroke-width="5" stroke-linecap="round"/><path d="M26 24h14v16H26z" fill="#B52D32" stroke="#795321" stroke-width="2"/><path d="M42 32h14v16H42z" fill="#174B83" stroke="#795321" stroke-width="2"/><path d="M58 28h14v16H58z" fill="#19B7B1" stroke="#795321" stroke-width="2"/>`,
};
function researchScreen(st) {
const busy = st ? resBusy(st) : null;
const nodes = RES_ORDER.map((id, i) => ({ id, ...RESEARCH[id], ...POS[i] }));
return `
<div class="abs" style="inset:0;background:
radial-gradient(80% 50% at 50% 100%,#2a211c,transparent 60%),
repeating-linear-gradient(45deg,#241d1a 0 2px,#211A19 2px 8px),
#211A19"></div>
${heading('الأكاديمية', { right: IC.star8 })}
<div class="abs" style="left:0;right:0;top:${u(216)};bottom:${u(150)}">
<div class="abs" style="left:0;top:0;width:100%;height:100%;position:relative">
<svg class="abs" viewBox="0 0 1080 1900" preserveAspectRatio="none" style="left:0;top:0;width:100%;height:100%;pointer-events:none">
${CHAINS.map(c => `<polyline points="${c}" fill="none" stroke="#795321" stroke-width="9" stroke-linecap="round" stroke-dasharray="12 6"/>`).join('')}
${CHAINS.map(c => `<polyline points="${c}" fill="none" stroke="#D5A64B" stroke-width="4" stroke-linecap="round" stroke-dasharray="12 6" opacity=".8"/>`).join('')}
</svg>
${nodes.map(n => {
const cur = st ? resLevel(st, n.id) : 0;
const maxed = cur >= n.max;
const locked = st ? !canResearch(st, n.id).ok && !maxed : true;
const doing = busy && busy.id === n.id;
const fill = maxed ? 'radial-gradient(60% 60% at 36% 26%,#FFE9A8,#C79A3B 60%,#6B4310 80%)'
: locked ? 'radial-gradient(60% 60% at 36% 26%,#39414a,#0e1c28 72%)'
: 'radial-gradient(60% 60% at 36% 26%,#2a6f9e,#123048 72%)';
return `<button class="abs" data-resn="${n.id}" aria-label="${n.name}" style="left:${(n.x / 1080) * 100}%;top:${(n.y / 1900) * 100}%;width:${u(216)};height:${u(300)};background:none;border:0;padding:0;-webkit-tap-highlight-color:transparent">
<div class="abs" style="left:0;top:0;width:${u(216)};height:${u(216)};border-radius:50%;
background:${fill};
border:${u(12)} solid ${maxed ? '#FFE18A' : '#795321'};
box-shadow:0 0 0 ${u(6)} ${doing ? '#7BE3A2' : '#D5A64B'}, inset 0 ${u(4)} ${u(14)} rgba(0,0,0,.8), inset 0 0 ${u(18)} rgba(255,225,138,.25);
${locked ? 'filter:grayscale(.5) brightness(.8);' : ''}">
<svg viewBox="0 0 96 96" style="position:absolute;left:50%;top:50%;width:${u(144)};height:${u(144)};transform:translate(-50%,-50%)">${NICON[n.ic]}</svg>
</div>
<div class="p2 abs ctr" style="left:${u(-72)};top:${u(216)};width:${u(360)};height:${u(84)}"><b class="t6">${n.name}</b></div>
<div class="p7 abs" style="left:${u(-48)};top:${u(306)};width:${u(312)}">
<b style="width:${(cur / n.max) * 100}%"></b>
<span class="cap">${cur}/${n.max}</span>
</div>
</button>`;
}).join('')}
</div>
</div>
<div class="p1 abs" style="left:${u(24)};right:${u(24)};bottom:${u(40)}"><div class="in">
<div class="row" style="height:${u(104)};padding:0 ${u(16)};justify-content:space-between;gap:${u(10)}">
<span class="t7" style="opacity:.85">${busy ? RESEARCH[busy.id].name + ' — مستوى ' + (resLevel(st, busy.id) + 1) : 'الأكاديمية جاهزة — اختر بحثاً'}</span>
<b class="t6" ${busy ? `data-cd="${busy.end}"` : ''}>${busy ? '' : '—'}</b>
</div>
</div></div>`;
}
class Sound {
constructor() { this.ctx = null; this.on = true; }
ensure() {
if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } }
}
beep(f, d, t = 'sine', v = .05) {
if (!this.on) return; this.ensure(); if (!this.ctx) return;
const o = this.ctx.createOscillator(), g = this.ctx.createGain();
o.type = t; o.frequency.value = f; g.gain.value = v;
o.connect(g); g.connect(this.ctx.destination);
const n = this.ctx.currentTime; g.gain.setValueAtTime(v, n);
g.gain.exponentialRampToValueAtTime(.0001, n + d);
o.start(n); o.stop(n + d);
}
tap() { this.beep(520, .06, 'triangle', .04); }
open() { this.beep(660, .09, 'sine', .05); }
build() { this.beep(420, .12, 'square', .04); setTimeout(() => this.beep(640, .14, 'square', .04), 90); }
}
__reg['screens'].CHAMPS=CHAMPS;
__reg['screens'].armyScreen=armyScreen;
__reg['screens'].formScreen=formScreen;
__reg['screens'].defenceScreen=defenceScreen;
__reg['screens'].questsScreen=questsScreen;
__reg['screens'].heroesScreen=heroesScreen;
__reg['screens'].castleScreen=castleScreen;
__reg['screens'].allianceScreen=allianceScreen;
__reg['screens'].researchScreen=researchScreen;
__reg['screens'].Sound=Sound;
})();
__reg['app']={};
(()=>{const exports=__reg['app'];
const {cityScreen, mapScreen, worldSheet, tpBar, marchSheet, mailScreen, resSheet, u, R} = __reg['ui'];
const {load, save, newState, tick, enqueue, costOf, timeOf, canPay, rates, power, fmtTime, BUILD, RATE, findPlace, canOccupy, canTakeCapital, palaceState, palaceContest, canTeleport, teleportTo, buyTeleport, cards, palaceInfo, worldOf, castleOf, marches, own, RESEARCH, resLevel, canResearch, startResearch, TROOP, train, startMarch, resolveMarches, mail, unread, readMail, garrison, totalTroops, marchSeconds, marchDist, setForm, setRow, formOf, startRally, resolveRallies, rallyOf, rallyIn, foundAlliance, resolveTerritory, holdLeft, cityTax, claimQuest, toggleHero, heroAtkBonus, heroOf, gearOwned, heroGear, GEAR, SLOTS, equipItem, unequip} = __reg['sim'];
const {armyScreen, allianceScreen, researchScreen, formScreen, defenceScreen, questsScreen, heroesScreen, castleScreen, Sound} = __reg['screens'];
const {WorldMap} = __reg['world'];
const $ = s => document.querySelector(s);
let tpMode = false, tpAt = { x: 50, y: 50 }, justClaimed = null, heroSel = null, heroTier = 0;
const fmt = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'K' : Math.round(n).toString();
const WORLD = {
home: { x: 520, y: 470 },
sites: [
{ x: 300, y: 330, kind: 'camp', name: 'معسكر المغيّرين' },
{ x: 700, y: 300, kind: 'ruin', name: 'أطلال الحرّاس' },
{ x: 260, y: 620, kind: 'node', name: 'غابة الفجر' },
{ x: 720, y: 640, kind: 'camp', name: 'ثكنة الرمل' },
{ x: 500, y: 190, kind: 'node', name: 'محجر الشمال' },
{ x: 800, y: 430, kind: 'ruin', name: 'برج الصمت' },
{ x: 200, y: 460, kind: 'camp', name: 'خيام الشمال' },
],
};
const st = Object.assign(load() || newState(), WORLD);
const ICON = {
food: '<svg viewBox="0 0 96 96"><path d="M48 84V34" stroke="#795321" stroke-width="5"/><path d="M48 44c-12-3-18-12-18-22 12 0 18 9 18 22zM48 44c12-3 18-12 18-22-12 0-18 9-18 22z" fill="#D5A64B" stroke="#795321" stroke-width="3"/></svg>',
wood: '<svg viewBox="0 0 96 96"><rect x="16" y="34" width="64" height="18" rx="9" fill="#A98145" stroke="#5A3D18" stroke-width="3"/><rect x="20" y="56" width="56" height="16" rx="8" fill="#8C6330" stroke="#4A3013" stroke-width="3"/></svg>',
stone: '<svg viewBox="0 0 96 96"><path d="M18 62l12-22 20-4 12 18-8 16z" fill="#D8C5A1" stroke="#6B5A47" stroke-width="3"/></svg>',
gold: '<svg viewBox="0 0 96 96"><circle cx="48" cy="48" r="30" fill="#D5A64B" stroke="#795321" stroke-width="4"/><path d="M48 34v28M40 42h16M40 54h16" stroke="#795321" stroke-width="4"/></svg>',
};
let world = null, screen = 'city', snd = new Sound(), qty = 100, champ = 0;
let marchMode = false, marchTarget = null, pick = {};
const TYPE = ['horse', 'archer', 'foot', 'mage', 'chariot', 'foot'];
function paintRes() {
const map = { food: fmt(st.res.food), wood: fmt(st.res.wood), stone: fmt(st.res.stone), gold: fmt(st.res.gold), power: fmt(power(st)) };
document.querySelectorAll('[data-res]').forEach(el => { const v = map[el.dataset.res]; if (v) el.textContent = v; });
const r = rates(st);
document.querySelectorAll('[data-rate]').forEach(el => { const v = r[el.dataset.rate]; if (v != null) el.textContent = '+' + fmt(v) + '/د'; });
document.querySelectorAll('[data-cd]').forEach(el => {
const left = Number(el.dataset.cd) - Date.now();
el.textContent = left > 0 ? fmtTime(left) : 'اكتمل';
});
document.querySelectorAll('[data-pg]').forEach(el => {
const [a, b] = el.dataset.pg.split('|').map(Number);
const pct = Math.max(0, Math.min(100, ((Date.now() - a) / Math.max(1, b - a)) * 100));
el.style.width = pct.toFixed(1) + '%';
});
}
function paintCity() { $('#screen-city').innerHTML = cityScreen(st); paintRes(); }
function paintMap() { $('#screen-map').innerHTML = mapScreen(st); paintRes(); }
function wireMap() {
const v = $('#map-view'), l = $('#map-layer');
if (!v || !l) return;
let s = 1.35, x = 0, y = 0, drag = null, d0 = 0, s0 = 1;
const pts = new Map();
const W = () => v.clientWidth, H = () => v.clientHeight;
const LW = () => W() * s, LH = () => l.offsetHeight * s;
function apply() {
if (LW() <= W()) x = (W() - LW()) / 2; else x = Math.min(0, Math.max(W() - LW(), x));
if (LH() <= H()) y = 0; else y = Math.min(0, Math.max(H() - LH(), y));
l.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + s + ')';
}
apply();
v.addEventListener('pointerdown', e => {
try { v.setPointerCapture(e.pointerId); } catch (err) {}
pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
if (pts.size === 1) drag = { x: e.clientX - x, y: e.clientY - y };
else if (pts.size === 2) { const a = [...pts.values()]; d0 = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y); s0 = s; }
});
v.addEventListener('pointermove', e => {
if (!pts.has(e.pointerId)) return;
pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
if (pts.size === 1 && drag) { x = e.clientX - drag.x; y = e.clientY - drag.y; apply(); }
else if (pts.size === 2) {
const a = [...pts.values()];
const d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
s = Math.max(1, Math.min(2.8, s0 * d / Math.max(1, d0)));
apply();
}
});
const up = e => { pts.delete(e.pointerId); if (!pts.size) drag = null; };
v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up); v.addEventListener('pointerleave', up);
v.addEventListener('wheel', e => {
e.preventDefault();
s = Math.max(1, Math.min(2.8, s * (e.deltaY < 0 ? 1.12 : 0.89)));
apply();
}, { passive: false });
}
function needArt(name) {
if (!document.getElementById('art2')) {
const l = document.createElement('link');
l.id = 'art2'; l.rel = 'stylesheet'; l.href = 'a2.css';
document.head.appendChild(l);
}
if (name === 'map' && !document.getElementById('art4')) {
const l = document.createElement('link');
l.id = 'art4'; l.rel = 'stylesheet'; l.href = 'a4.css';
document.head.appendChild(l);
}
if (name === 'city-art' && !document.getElementById('art5')) {
const l = document.createElement('link');
l.id = 'art5'; l.rel = 'stylesheet'; l.href = 'a5.css';
document.head.appendChild(l);
const g = document.createElement('link');
g.id = 'art6'; g.rel = 'stylesheet'; g.href = 'a6.css';
document.head.appendChild(g);
}
if (name === 'heroes' && !document.getElementById('art7')) {
const l = document.createElement('link');
l.id = 'art7'; l.rel = 'stylesheet'; l.href = 'a7.css';
document.head.appendChild(l);
}
if (name === 'herobig' && !document.getElementById('art8')) {
const l = document.createElement('link');
l.id = 'art8'; l.rel = 'stylesheet'; l.href = 'a8.css';
document.head.appendChild(l);
needArt('heroes');
}
if (name === 'army' && !document.getElementById('art3')) {
const l = document.createElement('link');
l.id = 'art3'; l.rel = 'stylesheet'; l.href = 'a3.css';
document.head.appendChild(l);
}
}
function openPanel(name) {
if (name === 'army' || name === 'alliance') needArt(name);
if (name === 'heroes') needArt(heroSel ? 'herobig' : 'heroes');
const host = $('#panel');
host.innerHTML = name === 'army' ? armyScreen(champ, st) : name === 'form' ? formScreen(st) : name === 'defence' ? defenceScreen(st) : name === 'quests' ? questsScreen(st, justClaimed) : name === 'heroes' ? heroesScreen(st, heroSel, heroTier) : name === 'castle' ? castleScreen(st) : name === 'alliance' ? allianceScreen(st) : name === 'mail' ? mailScreen(st) : researchScreen(st);
host.classList.add('on');
snd.open();
}
function closePanel() { $('#panel').classList.remove('on'); $('#panel').innerHTML = ''; }
function go(name) {
if (name === 'army') { openPanel('heroes'); return; }
if (name === 'alliance' || name === 'research') { openPanel(name); return; }
if (name === 'mail') { openPanel('mail'); readMail(st); save(st); paintBadge(); return; }
closePanel();
screen = name === 'map' ? 'map' : 'city';
document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === 'screen-' + screen));
if (screen === 'map') { needArt('map'); wireMap(); }
snd.tap();
}
function openGear(heroId) {
const h = heroOf(heroId); if (!h) return;
const owned = gearOwned(st), cur = heroGear(heroId, st);
const slotCard = sl => {
const it = cur[sl.id];
const opts = Object.keys(GEAR).filter(g => GEAR[g].slot === sl.id && owned[g] && (!it || it.id !== g));
return `<div class="p2" style="margin-top:${u(10)}"><div class="in" style="padding:${u(12)}">
<div class="row" style="justify-content:space-between;align-items:center">
<span class="t7" style="opacity:.8">${sl.name}</span>
<b class="t7">${it ? it.name + ' · هجوم ' + it.atk + ' · صحة ' + it.hp : 'فاضي'}</b>
</div>
${it ? `<button class="p2 t7" data-eq="${heroId}|-" data-slot="${sl.id}" style="margin-top:${u(8)};width:100%;height:${u(64)}">انزع</button>` : ''}
${opts.map(g => `<button class="p3 t7" data-eq="${heroId}|${g}" style="margin-top:${u(8)};width:100%;height:${u(64)}">${GEAR[g].name} · هجوم ${GEAR[g].atk} · صحة ${GEAR[g].hp}</button>`).join('')}
</div></div>`;
};
$('#sheet-in').innerHTML = `
<div class="row" style="gap:${u(14)};align-items:flex-start">
<div style="flex:1 1 auto;min-width:0">
<b class="t2" style="display:block">عتاد ${h.name}</b>
<span class="t7" style="display:block;margin-top:${u(4)}">كل قطعة تأتي من مكان تُفتحه، ولا تُشترى</span>
</div>
<button class="p5" style="flex:0 0 auto;width:${u(84)};height:${u(84)}" data-close>
<svg viewBox="0 0 96 96" style="width:${u(40)};height:${u(40)}"><path d="M30 30l36 36M66 30L30 66" stroke="#FFE18A" stroke-width="9" stroke-linecap="round"/></svg>
</button>
</div>
${SLOTS.map(slotCard).join('')}`;
$('#sheet').classList.add('on');
snd.open();
}
function openSheet(id) {
const b = BUILD[id]; if (!b) return;
const lv = st.lv[id] || 1;
const cost = costOf(id, lv), ms = timeOf(id, lv) * 1000;
const busy = st.queue.some(j => j.id === id);
const afford = canPay(st.res, cost);
const keys = ['food', 'wood', 'stone', 'gold'];
$('#sheet-in').innerHTML = `
<div class="row" style="gap:${u(14)};align-items:flex-start">
<div style="flex:1 1 auto;min-width:0">
<b class="t2" style="display:block;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${b.name}</b>
<span class="t7" style="display:block;margin-top:${u(4)}">المستوى ${lv}${(() => { const k = Object.keys(RATE).find(x => RATE[x].from === id); return k ? ' · ينتج <span dir="ltr">+' + RATE[k].per * lv + '</span> ' + ({food:'طعام',wood:'خشب',stone:'حجر',gold:'ذهب'}[k]) + '/د' : ''; })()}</span>
</div>
<button class="p5" style="flex:0 0 auto;width:${u(84)};height:${u(84)}" data-close>
<svg viewBox="0 0 96 96" style="width:${u(40)};height:${u(40)}"><path d="M30 30l36 36M66 30L30 66" stroke="#FFE18A" stroke-width="9" stroke-linecap="round"/></svg>
</button>
</div>
<p class="t7" style="margin:${u(14)} 0 ${u(14)};line-height:1.45;opacity:.88">${b.desc}</p>
<div class="row" style="gap:${u(12)}">
${keys.map((k, i) => `
<div class="p2" style="flex:1;height:${u(96)}">
<div class="row" style="height:100%;gap:${u(8)};padding:0 ${u(10)}">
<span class="ico">${ICON[k]}</span><b class="t4">${fmt(cost[i])}</b>
</div>
</div>`).join('')}
</div>
<div class="p2" style="margin-top:${u(14)};height:${u(88)}">
<div class="row" style="height:100%;padding:0 ${u(16)};justify-content:space-between">
<span class="t7" style="opacity:.8">مدة البناء</span><span class="t6" dir="ltr">${fmtTime(ms)}</span>
</div>
</div>
<button class="p3 t5" style="margin-top:${u(16)};width:100%;height:${u(120)};${afford && !busy ? '' : 'opacity:.5'}" data-up="${id}">
${busy ? 'قيد البناء' : afford ? 'ترقية إلى المستوى ' + (lv + 1) : 'الموارد لا تكفي'}
</button>
${id === 'qasr' ? `<button class="p4 t5" style="margin-top:${u(12)};width:100%;height:${u(120)}" data-act="castlein">ادخل القصر</button>` + tpBar(cards(st).teleport || 0) : ''}`;
$('#sheet').classList.add('on');
snd.open();
}
function openWorld(kind, id) {
if (marchMode && kind === 'city') { openMarch(kind, id); return; }
const p = kind === 'palace' ? palaceState(st) : findPlace(st, id);
if (!p) return toast('مكان غير معروف');
const src = kind === 'palace' ? palaceInfo(st) : p;
const chk = kind === 'city' ? canOccupy(st, id) : kind === 'cap' ? canTakeCapital(st, id) : palaceContest(st);
$('#sheet-in').innerHTML = worldSheet(kind, { ...src, ...(kind === 'palace' ? p : {}) }, st, chk);
$('#sheet').classList.add('on');
snd.open();
}
function openMarch(kind, id) {
const p = findPlace(st, id); if (!p) return toast('هدف غير معروف');
marchTarget = { kind, id };
pick = {};
for (const k in st.troops) pick[k] = 0;
paintMarch();
$('#sheet').classList.add('on'); snd.open();
}
function paintMarch() {
const p = findPlace(st, marchTarget.id); if (!p) return;
$('#sheet-in').innerHTML = marchSheet(p, marchTarget.kind, st, pick);
}
function paintBadge() {
const n = unread(st);
document.querySelectorAll('[data-go="mail"] .bdg').forEach(b => { b.textContent = n ? String(n) : ''; b.style.display = n ? '' : 'none'; });
}
function markOwned() {
const o = own(st);
document.querySelectorAll('.wmk.city').forEach(b => {
const id = (b.dataset.world || '').split(':')[1];
b.classList.toggle('own', !!o[id]);
});
}
function paintMarches() {
const host = document.getElementById('marchl'); if (!host) return;
const home = castleOf(st);
const now = Date.now();
host.innerHTML = marches(st).map(m => {
const p = findPlace(st, m.target.id); if (!p) return '';
const a = m.phase === 'back' ? p : home, b = m.phase === 'back' ? home : p;
const t = Math.max(0, Math.min(1, (now - (m.arriveAt - m.travel)) / Math.max(1, m.travel)));
const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
const left = Math.max(0, Math.ceil((m.arriveAt - now) / 1000));
return `<div class="abs" style="left:${x}%;top:${y}%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;pointer-events:none">
<i style="display:block;width:${u(26)};height:${u(26)};border-radius:50%;background:radial-gradient(circle at 34% 30%,#FFF2C8,#D5A64B 58%,#7A4E17);box-shadow:0 0 0 ${u(3)} rgba(36,24,10,.85),0 0 ${u(12)} rgba(255,214,120,.6)"></i>
<b class="t7" style="margin-top:${u(4)};padding:${u(2)} ${u(8)};border-radius:${u(8)};background:rgba(24,12,8,.72);color:#FFE7C4" dir="ltr">${m.phase === 'back' ? '↩ ' : ''}${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}</b>
</div>`;
}).join('');
}
function toast(msg) {
const t = $('#toast'); if (!t) return; t.textContent = msg; t.classList.add('on');
clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), 1700);
}
function boot() {
paintCity(); paintMap();
setTimeout(() => needArt('city-art'), 60);
document.addEventListener('click', e => {
const wk = e.target.closest('[data-world]');
if (!wk) return;
const [k, id] = wk.dataset.world.split(':');
openWorld(k, id);
e.stopPropagation();
}, true);
document.body.addEventListener('click', e => {
const close = e.target.closest('[data-close]');
if (close) { closePanel(); $('#sheet').classList.remove('on'); return; }
const goB = e.target.closest('[data-go]');
if (goB) { go(goB.dataset.go); return; }
const plot = e.target.closest('[data-plot]');
if (plot) { openSheet(plot.dataset.plot); return; }
const up = e.target.closest('[data-up]');
if (up) {
const id = up.dataset.up;
const r = enqueue(st, id);
if (!r.ok) { toast(r.why); return; }
save(st); paintCity(); openSheet(id); snd.build();
toast('بدأ البناء — ' + fmtTime(r.ms));
return;
}
const ch = e.target.closest('[data-champ]');
if (ch) { champ = Number(ch.dataset.champ) || 0; openPanel('army'); return; }
const q = e.target.closest('[data-qty]');
if (q) { qty = Math.max(1, Math.min(500, qty + Number(q.dataset.qty) * 10)); const el = document.querySelector('[data-qty-val]'); if (el) el.textContent = qty; return; }
const oc = e.target.closest('[data-city]');
if (oc) {
const r = canOccupy(st, oc.dataset.city);
if (!r.ok) return toast(r.why);
$('#sheet').classList.remove('on');
openMarch('city', oc.dataset.city); return;
}
const rs = e.target.closest('[data-resn]');
if (rs) {
const id = rs.dataset.resn;
$('#sheet-in').innerHTML = resSheet(id, st, canResearch(st, id));
$('#sheet').classList.add('on'); snd.open(); return;
}
const rg = e.target.closest('[data-resgo]');
if (rg) {
const r = startResearch(st, rg.dataset.resgo);
if (!r.ok) return toast(r.why);
save(st); openPanel('research'); snd.build();
toast('بدأ البحث — ' + fmtTime(r.ms));
return;
}
const mt = e.target.closest('[data-mt]');
if (mt) {
const k = mt.dataset.mt, d = Number(mt.dataset.md) || 0;
pick[k] = Math.max(0, Math.min(st.troops[k] || 0, (pick[k] || 0) + d));
paintMarch(); return;
}
const mall = e.target.closest('[data-mall]');
if (mall) { for (const k in st.troops) pick[k] = st.troops[k] || 0; paintMarch(); return; }
const mgo = e.target.closest('[data-mgo]');
if (mgo) {
const r = startMarch(st, marchTarget, pick);
if (!r.ok) return toast(r.why);
save(st); marchMode = false; $('#sheet').classList.remove('on');
paintMap(); go('map'); paintMarches();
toast('المسير بدأ — يوصل بعد ' + fmtTime(r.secs * 1000));
return;
}
const cp = e.target.closest('[data-cap]');
if (cp) {
const r = canTakeCapital(st, cp.dataset.cap);
if (!r.ok) return toast(r.why);
toast('هجوم التحالف بدأ على العاصمة'); return;
}
const pl = e.target.closest('[data-palace]');
if (pl) {
const r = palaceContest(st);
if (!r.ok) return toast(r.why);
save(st); $('#sheet').classList.remove('on');
toast('أنت في المنافسة على قصر المملكة'); return;
}
const bc = e.target.closest('[data-buycard]');
if (bc) {
const r = buyTeleport(st);
if (!r.ok) return toast(r.why);
save(st); openSheet('qasr'); toast('اشتريت بطاقة نقل'); return;
}
const tp = e.target.closest('[data-tp]');
if (tp) {
const r = canTeleport(st);
if (!r.ok) return toast(r.why);
tpMode = true; $('#sheet').classList.remove('on'); go('map');
toast('اضغط على مكان فاضي في الخريطة'); return;
}
const th = e.target.closest('[data-tphere]');
if (th) {
const r = teleportTo(st, tpAt.x, tpAt.y);
if (!r.ok) return toast(r.why);
tpMode = false; save(st); paintMap(); go('city'); toast('انتقلت القلعة'); return;
}
const tc = e.target.closest('[data-tpcancel]');
if (tc) { tpMode = false; paintMap(); return; }
const fb = e.target.closest('[data-form]');
if (fb) { const r = setForm(st, fb.dataset.form); if (!r.ok) return toast(r.why); save(st); openPanel('form'); snd.tap(); return; }
const rb = e.target.closest('[data-rowset]');
if (rb) { const [ln, rw] = rb.dataset.rowset.split(':'); const r = setRow(st, ln, rw); if (!r.ok) return toast(r.why); save(st); openPanel('form'); snd.tap(); return; }
const hf = e.target.closest('[data-tierfilter]');
if (hf) { heroTier = Number(hf.dataset.tierfilter) || 0; openPanel('heroes'); snd.tap(); return; }
const hr = e.target.closest('[data-hero]');
if (hr) { heroSel = hr.dataset.hero; openPanel('heroes'); snd.open(); return; }
const hc = e.target.closest('[data-heroclose]');
if (hc) { heroSel = null; openPanel('heroes'); return; }
const gb = e.target.closest('[data-gear]');
if (gb) { openGear(gb.dataset.gear); return; }
const eq = e.target.closest('[data-eq]');
if (eq) {
const [hid, iid] = eq.dataset.eq.split('|');
const r = iid === '-' ? unequip(st, hid, eq.dataset.slot || '') : equipItem(st, hid, iid);
if (!r.ok) return toast(r.why);
save(st); openGear(hid); snd.build(); return;
}
const ho = e.target.closest('[data-heroon]');
if (ho) {
const r = toggleHero(st, ho.dataset.heroon);
if (!r.ok) return toast(r.why);
save(st); openPanel('heroes'); paintRes(); snd.build();
return;
}
const cq = e.target.closest('[data-claim]');
if (cq) {
const r = claimQuest(st, cq.dataset.claim);
if (!r.ok) return toast(r.why);
justClaimed = cq.dataset.claim;
save(st); paintRes(); openPanel('quests'); snd.build();
return;
}
const fd = e.target.closest('[data-found]');
if (fd) {
const [nm, tg] = fd.dataset.found.split('|');
const r = foundAlliance(st, nm, tg);
if (!r.ok) return toast(r.why);
save(st); openPanel('alliance'); paintRes(); snd.build();
toast('تأسس ' + r.alliance.name + ' — الوسم ' + r.alliance.tag);
return;
}
const rl = e.target.closest('[data-rally]');
if (rl) {
if (rl.dataset.rally === 'start') {
const w = worldOf(st), all = [...w.cities, ...w.capitals];
const tgt = all.find(p => !own(st)[p.id]) || null;
if (!tgt) return toast('مفيش هدف متاح');
const r = startRally(st, tgt.id);
if (!r.ok) return toast(r.why);
save(st); openPanel('alliance'); paintRes(); snd.build();
toast('بدأ الحشد على ' + tgt.name);
return;
}
return;
}
const act = e.target.closest('[data-act]');
if (act) {
const a = act.dataset.act;
if (a === 'train') {
const r = train(st, TYPE[champ] || 'foot', qty);
if (!r.ok) return toast(r.why);
save(st); openPanel('army'); paintRes(); snd.build();
toast('اتدرّب ' + r.n + ' ' + TROOP[TYPE[champ] || 'foot'].name);
return;
}
if (a === 'march') {
if (!totalTroops(st)) return toast('مفيش قوات — درّب الأول');
marchMode = true; closePanel(); go('map');
toast('اختر مدينة على الخريطة'); return;
}
if (a === 'form') { openPanel('form'); return; }
if (a === 'watch') { openPanel('defence'); return; }
if (a === 'quests') { openPanel('quests'); return; }
if (a === 'stable') { openPanel('army'); return; }
if (a === 'castlein') { $('#sheet').classList.remove('on'); openPanel('castle'); return; }
if (a === 'search') return toast('ابحث عن مدينة أو إحداثيات');
return toast('قريباً');
}
});
setInterval(() => {
const done = tick(st, 1000);
const fought = resolveMarches(st);
const rallied = resolveRallies(st);
const land = resolveTerritory(st);
if (land.length) {
save(st); paintRes(); paintBadge();
land.forEach(e => toast(e.type === 'held' ? 'ثُبّتت ' + e.name : e.type === 'defended' ? 'صمدت ' + e.name + ' ضد الهجوم المضاد' : 'فقدت ' + e.name));
if ($('#panel').classList.contains('on') && $('#panel').innerHTML.indexOf('البريد') > -1) openPanel('mail');
}
if (rallied.length) { save(st); paintRes(); rallied.forEach(r => { toast(r.win ? 'نجح الحشد على ' + r.place : 'فشل الحشد على ' + r.place); }); paintBadge(); }
if (done.length) {
save(st); paintCity();
done.forEach(j => {
if (j.kind === 'research') { toast('اكتمل البحث: ' + RESEARCH[j.id.slice(4)].name + ' مستوى ' + j.level); if ($('#panel').classList.contains('on')) openPanel('research'); }
else toast('اكتمل: ' + (BUILD[j.id] ? BUILD[j.id].name : j.id));
});
}
else paintRes();
if (fought.length) {
save(st); paintBadge(); paintRes();
const vic = fought.find(f => f.type === 'victory'), def = fought.find(f => f.type === 'defeat');
if (vic) toast('نصر! ' + vic.report.place + ' بقت تحت يدك');
else if (def) toast('هزيمة في ' + def.report.place + ' — رجعت الباقي');
else if (fought.some(f => f.type === 'return')) toast('رجعت قواتك');
if (screen === 'map') paintMarches();
}
if (screen === 'map') { paintMarches(); markOwned(); }
}, 1000);
window.addEventListener('beforeunload', () => save(st));
document.addEventListener('click', e => {
const wk = e.target.closest('[data-world]');
if (wk) {
const [k, id] = wk.dataset.world.split(':');
openWorld(k, id);
e.stopPropagation();
return;
}
if (!tpMode) return;
const layer = document.getElementById('map-layer');
if (!layer || !layer.contains(e.target)) return;
if (e.target.closest('[data-world]') || e.target.closest('[data-tphere]')) return;
const r = layer.getBoundingClientRect();
tpAt = { x: Math.round((e.clientX - r.left) / r.width * 100), y: Math.round((e.clientY - r.top) / r.height * 100) };
const bar = document.getElementById('tpbar');
if (bar) { bar.style.display = 'block'; bar.querySelector('[data-tplbl]').textContent = tpAt.x + '% , ' + tpAt.y + '%'; }
});
let last = performance.now();
function loop(t) {
const dt = Math.min(.05, (t - last) / 1000); last = t;
if (world && screen === 'map') world.render(dt);
requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
setTimeout(paintRes, 400);
const q = new URLSearchParams(location.search);
if (q.get('go')) setTimeout(() => go(q.get('go')), 150);
}
__reg['app'].boot=boot;
})();
try{__reg['app'].boot&&__reg['app'].boot()}catch(e){document.title='ERR:'+e.message}
