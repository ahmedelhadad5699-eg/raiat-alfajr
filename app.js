import './core.js';
window.__reg = window.__reg || {};
const __reg = window.__reg;
__reg['screens']={};
(()=>{const exports=__reg['screens'];
const {u, R, RB, IC, heading, navBar} = __reg['ui'];
const {TROOP, totalTroops, armyCap, taxRate, setTax, taxGoldMult, taxFoodMult, TAX_MIN, TAX_MAX, TAX_STEP, DECREES, decreeOf, decreeLeft, issueDecree, courtSeats, courtOf, appointCourt, courtGoldBonus, rates, HEROES, trainQ, tqRoom, enqueueTrain, trainCost, trainMs, tqLeft, TQ_SLOTS, LINES, RR, dataResById, dataResMax, dataResNext, dataResReqs, dataResMet, dataResPaths, resDataLevel, resDataStart, resDataLeft, resDataBusy, RESEARCH, RES_ORDER, resLevel, resBusy, canResearch, resCost, resTime, ROWS, ROW_ORDER, FORMS, formOf, formFactor, rowAtk, rowShare, rallyOf, rallyIn, power, fmt, allianceOf, FOUND_COST, HOUSE_NAMES, wallBonus, protectionLeft, heldCities, attackLog, fmtTime, questState, QTYPES, TIERS, heroOf, tierOf, heroesWithArt, activeHeroes, BUILD, costOf, timeOf, canPay, RATE, gateOf, dataBuilding, dataNext, dataReqs, dataMax, heroGear, medalsEarned, SLOTS, GEAR, gearOwned, equipOf, eventWindow, eventOf, eventTier, hospitalLv, hospitalCap, woundedOf, healJob, healLeft, healCost, HEAL_GRAIN, HEAL_GOLD, EVENT_TIERS, EVENT_NAME, STORE, boostLeft} = __reg['sim'];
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
const REC_BATCH = 100;
const RG = `<defs><linearGradient id="rgold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE18A"/><stop offset=".55" stop-color="#D5A64B"/><stop offset="1" stop-color="#795321"/></linearGradient></defs>`;
const BOW = `<svg viewBox="0 0 96 96">${RG}<path d="M30 16c26 8 26 56 0 64" fill="none" stroke="#D5A64B" stroke-width="6" stroke-linecap="round"/><path d="M30 16v64" stroke="#FFE18A" stroke-width="3"/><path d="M30 48h44" stroke="#A98145" stroke-width="4"/><path d="M70 42l8 6-8 6z" fill="#FFE18A" stroke="#795321" stroke-width="2"/></svg>`;
const WHEEL = `<svg viewBox="0 0 96 96">${RG}<circle cx="48" cy="52" r="24" fill="none" stroke="#D5A64B" stroke-width="6"/><path d="M48 28v48M24 52h48M31 35l34 34M65 35L31 69" stroke="#A98145" stroke-width="4"/><path d="M26 20h44l-6 10H32z" fill="#B52D32" stroke="#795321" stroke-width="3"/></svg>`;
const recIcon = k => k === 'foot' ? IC.crest : k === 'horse' ? IC.horse : k === 'archer' ? BOW : WHEEL;
function recruitScreen(st) {
const sel = (st && st.rsel) || 'horse';
const troops = (st && st.troops) || {};
const total = totalTroops(st);
const cap = armyCap(st);
const q = trainQ(st);
const t = TROOP[sel];
const resOf = [st.res.food, st.res.wood, st.res.stone, st.res.gold];
const affordMax = Math.min(...t.cost.map((c, i) => c > 0 ? Math.floor(resOf[i] / c) : 1e9));
const n = Math.max(0, Math.min(REC_BATCH, Math.floor(affordMax / 10) * 10)) || 10;
const cost = trainCost(sel, n);
const ms = trainMs(sel, n, st);
const have = troops[sel] || 0;
const afford = canPay(st.res, cost);
const why = q.length >= TQ_SLOTS ? 'طابور التدريب ممتلئ'
: total + q.reduce((a, j) => a + j.n, 0) >= cap ? 'سعة الجيش ممتلئة'
: !afford ? 'الموارد لا تكفي' : '';
const row = (ic, name, val) => `<div style="display:flex;align-items:center;gap:${u(12)};padding:${u(5)} 0">
<span class="ico" style="width:${u(36)};height:${u(36)};flex:0 0 auto">${ic}</span>
<span class="t6" style="flex:1 1 auto;min-width:0;text-align:start">${name}</span>
<b class="t5" style="flex:0 0 auto;font-variant-numeric:tabular-nums">${val}</b></div>`;
const card = (title, body, extra = '') => `<div class="uicard" style="position:relative;width:100%;flex:0 0 auto"><div class="in" style="display:flex;flex-direction:column;padding:${u(10)} ${u(16)}">
<b class="t6" style="text-align:center;padding-bottom:${u(4)}">${title}</b>${body}${extra}</div></div>`;
const lineCard = k => {
const on = k === sel;
const share = total ? Math.round(((troops[k] || 0) / total) * 100) : 0;
return `<button data-rec="${k}" style="flex:1 1 0;min-width:0;height:${u(196)};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${u(4)};padding:${u(8)} ${u(4)};border:${u(2)} solid ${on ? '#E8B34A' : 'rgba(232,179,74,.35)'};border-radius:${u(12)};background:${on ? 'linear-gradient(180deg,rgba(60,48,30,.95),rgba(28,22,16,.95))' : 'linear-gradient(180deg,rgba(38,32,26,.92),rgba(20,17,14,.92))'};box-shadow:${on ? '0 0 ' + u(14) + ' rgba(232,179,74,.35)' : 'none'}">
<span class="ico" style="width:${u(62)};height:${u(62)};opacity:${on ? 1 : .8}">${recIcon(k)}</span>
<span class="t7" style="text-align:center">${TROOP[k].name}</span>
<b class="t6" dir="ltr" style="color:${on ? '#FFE7A8' : '#CDB894'}">${share}%</b>
</button>`;
};
const slot = (j, i) => {
if (!j) return `<div style="flex:1 1 0;min-width:0;height:${u(196)};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${u(4)};border:${u(1)} dashed rgba(232,179,74,.25);border-radius:${u(10)}">
<span class="ico" style="width:${u(44)};height:${u(44)};opacity:.3">${IC.crest}</span>
<span class="t7" style="opacity:.45">فارغ</span></div>`;
const left = tqLeft(j), span = Math.max(1, j.end - j.start);
const pct = Math.round((1 - left / span) * 100);
return `<div style="flex:1 1 0;min-width:0;height:${u(196)};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${u(4)};padding:${u(6)} ${u(3)};border:${u(1)} solid rgba(232,179,74,.35);border-radius:${u(10)};background:rgba(20,17,14,.6)">
<span class="ico" style="width:${u(40)};height:${u(40)}">${recIcon(j.line)}</span>
<span class="t7" dir="ltr" style="font-variant-numeric:tabular-nums;color:#FFE7A8">${fmtTime(left)}</span>
<span class="t7" dir="ltr" style="opacity:.75">×${j.n}</span>
<div class="p7" style="width:88%;height:${u(12)}"><b style="width:${pct}%"></b></div>
</div>`;
};
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#1a2330 0%,#20232a 40%,#151211 100%)"></div>
<div class="abs uibl" style="left:${u(8)};top:${u(300)};width:${u(83)};height:${u(245)}"></div>
<div class="abs uibr" style="right:${u(8)};top:${u(300)};width:${u(90)};height:${u(262)}"></div>
<div class="abs uitb" style="left:${u(24)};right:${u(24)};top:${u(24)};height:${u(120)};display:flex;align-items:center;justify-content:center">
<b class="t2" style="color:#FFE7A8;text-shadow:0 ${u(2)} ${u(4)} rgba(0,0,0,.6)">التجنيد</b></div>
<button class="abs uibp" style="right:${u(30)};top:${u(34)};width:${u(92)};height:${u(97)};z-index:5" data-close></button>
<div class="scroller abs" style="left:${u(52)};right:${u(52)};top:${u(164)};bottom:${u(28)};display:flex;flex-direction:column;justify-content:space-between;gap:${u(10)}">
<div style="display:flex;gap:${u(8)};flex:0 0 auto">${LINES.map(lineCard).join('')}</div>
<div class="uipanel" style="position:relative;width:100%;flex:0 0 auto"><div style="display:flex;flex-direction:column;gap:${u(6)};padding:${u(8)} ${u(6)}">
<div style="display:flex;justify-content:center;padding:${u(6)} 0 ${u(2)}"><span class="ico" style="width:${u(210)};height:${u(210)};opacity:.95">${recIcon(sel)}</span></div>
<div style="display:flex;align-items:center;gap:${u(10)};padding:0 ${u(6)}">
<span class="ico" style="width:${u(56)};height:${u(56)}">${recIcon(sel)}</span>
<b class="t2" style="flex:1 1 auto;text-align:start;color:#FFE7A8">${t.name}</b>
<span class="t7" style="opacity:.8">المتاح لديك</span>
<b class="t4" dir="ltr" style="color:#FFE7A8">${have}</b>
</div>
${card('تكلفة التجنيد ×' + n,
(cost[0] > 0 ? row(IC.grain, 'الحبوب', cost[0]) : '') +
(cost[1] > 0 ? row(IC.wood, 'الخشب', cost[1]) : '') +
(cost[2] > 0 ? row(IC.stone, 'الحديد', cost[2]) : '') +
(cost[3] > 0 ? row(IC.gold, 'الذهب', cost[3]) : '') +
row(IC.watch, 'وقت التدريب', fmtTime(ms)))}
<div style="display:flex;flex-direction:column;align-items:center;gap:${u(4)};padding-top:${u(2)}">
${why ? `<b class="t7" style="color:#F0C97A;opacity:.9">${why}</b>` : ''}
<button class="uigold t5" ${why ? 'disabled style="width:' + u(470) + ';height:' + u(128) + ';opacity:.5"' : `data-recgo="${sel}:${n}" style="width:${u(470)};height:${u(128)}"`}>تجنيد</button>
</div>
</div></div>
${card('طابور التدريب', `<div style="display:flex;gap:${u(8)};padding-top:${u(4)}">${[0, 1, 2, 3].map(i => slot(q[i], i)).join('')}</div>`)}
${card('سعة الثكنة', `<div style="display:flex;align-items:center;justify-content:space-between;padding:${u(6)} 0">
<span class="t7" style="opacity:.8">${q.reduce((a, j) => a + j.n, 0) ? 'في الطابور ' + q.reduce((a, j) => a + j.n, 0) : 'لا شيء في الطابور'}</span>
<b class="t5" dir="ltr" style="color:#FFE7A8">${total} / ${cap}</b></div>
<div class="p7" style="width:100%;height:${u(18)}"><b style="width:${Math.min(100, Math.round(total / cap * 100))}%"></b></div>`)}
</div>`;
}
function researchTreeScreen(st) {
const paths = dataResPaths();
const path = (st && st.rpath && paths.includes(st.rpath)) ? st.rpath : paths[0];
const items = RR().filter(x => x.p === path);
const sel = (st && st.rsel && items.some(x => x.i === st.rsel)) ? st.rsel : (items[0] || {}).i;
const it = dataResById(sel);
const cur = it ? resDataLevel(st, it.i) : 0;
const maxed = it ? cur >= it.m : true;
const next = it && !maxed ? dataResNext(it.i, cur) : null;
const miss = it ? dataResMet(st, it.i) : [];
const needAc = next ? (next[3] || 1) : 0;
const acOk = (st.lv.academy || 1) >= needAc;
const job = st.resJob || null;
const why = !it ? '' : maxed ? 'أقصى مستوى'
: job ? 'بحث قيد التنفيذ'
: miss.length ? 'شروط مسبقة: ' + miss.map(m => m.name + ' ' + m.lv).join('، ')
: !acOk ? 'المعهد يحتاج المستوى ' + needAc
: !canPay(st.res, next[1]) ? 'الموارد لا تكفي' : '';
const state = x => {
const c = resDataLevel(st, x.i);
if (c >= x.m) return { t: 'مكتمل', c: '#7BE3A2' };
if (job && job.id === x.i) return { t: 'قيد البحث', c: '#8FD3FF' };
if (dataResMet(st, x.i).length) return { t: 'مقفل', c: '#9AA5AE' };
return { t: 'متاح', c: '#E8B34A' };
};
const costRow = (ic, name, val) => `<div style="display:flex;align-items:center;gap:${u(10)};padding:${u(4)} 0">
<span class="ico" style="width:${u(32)};height:${u(32)};flex:0 0 auto">${ic}</span>
<span class="t7" style="flex:1 1 auto;min-width:0;text-align:start">${name}</span>
<b class="t6" dir="ltr" style="flex:0 0 auto">${val}</b></div>`;
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#1a2330 0%,#20232a 40%,#151211 100%)"></div>
<div class="abs uitb" style="left:${u(24)};right:${u(24)};top:${u(24)};height:${u(120)};display:flex;align-items:center;justify-content:center">
<b class="t2" style="color:#FFE7A8">الأكاديمية</b></div>
<button class="abs uibp" style="right:${u(30)};top:${u(34)};width:${u(92)};height:${u(97)};z-index:5" data-close></button>
<div class="abs scroller" style="left:${u(52)};right:${u(52)};top:${u(164)};bottom:${u(20)};display:flex;flex-direction:column;gap:${u(8)}">
<div style="display:flex;flex-wrap:wrap;gap:${u(6)};flex:0 0 auto">
${paths.map(pp => `<button data-rpath="${pp}" class="t7" style="flex:0 0 auto;padding:${u(8)} ${u(14)};border-radius:${u(10)};border:${u(1)} solid rgba(232,179,74,${pp === path ? '.85' : '.3'});background:${pp === path ? 'rgba(232,179,74,.18)' : 'rgba(20,17,14,.6)'};color:${pp === path ? '#FFE7A8' : '#CDB894'}">${pp}</button>`).join('')}
</div>
<div class="uicard" style="position:relative;width:100%;flex:1 1 auto;min-height:0"><div class="in" style="display:flex;flex-direction:column;height:100%;padding:${u(8)} ${u(14)}">
<b class="t6" style="text-align:center;padding-bottom:${u(4)}">${path} · ${items.length} بحثاً</b>
<div class="scroller" style="flex:1 1 auto;min-height:0;display:flex;flex-direction:column;gap:${u(4)}">
${items.map(x => { const sd = state(x); const on = x.i === sel; return `<button data-ritem="${x.i}" style="display:flex;align-items:center;gap:${u(8)};padding:${u(7)} ${u(8)};border-radius:${u(8)};border:${u(1)} solid ${on ? '#E8B34A' : 'rgba(232,179,74,.18)'};background:${on ? 'rgba(232,179,74,.12)' : 'transparent'}">
<span class="t7" style="flex:1 1 auto;min-width:0;text-align:start">${x.n}</span>
<span class="t7" dir="ltr" style="opacity:.85;flex:0 0 auto">${resDataLevel(st, x.i)} / ${x.m}</span>
<b class="t7" style="color:${sd.c};flex:0 0 auto;width:${u(96)};text-align:end;white-space:nowrap">${sd.t}</b>
</button>`; }).join('')}
</div>
</div></div>
<div class="uipanel" style="position:relative;width:100%;flex:0 0 auto"><div style="display:flex;flex-direction:column;gap:${u(4)};padding:${u(8)} ${u(6)}">
<div style="display:flex;align-items:baseline;gap:${u(10)};padding:0 ${u(8)}">
<b class="t4" style="flex:1 1 auto;text-align:start;color:#FFE7A8">${it ? it.n : ''}</b>
<span class="t7" dir="ltr" style="opacity:.85">${cur} / ${it ? it.m : 0}</span>
</div>
<div class="t7" style="padding:0 ${u(8)};opacity:.8;text-align:start">${it ? it.e : ''}</div>
${next ? `<div style="padding:${u(2)} ${u(8)}">
${costRow(IC.grain, 'الحبوب', next[1][0])}${costRow(IC.wood, 'الخشب', next[1][1])}${costRow(IC.stone, 'الحديد', next[1][2])}${next[1][3] ? costRow(IC.gold, 'الذهب', next[1][3]) : ''}
${costRow(IC.watch, 'الوقت', fmtTime((next[2] || 0) * 1000))}
${costRow(IC.build, 'المعهد', next[3] || 1)}
</div>` : ''}
${(it && dataResReqs(it.i).length) ? `<div style="padding:${u(2)} ${u(8)}">
<span class="t7" style="opacity:.6">شروط مسبقة</span>
${dataResReqs(it.i).map(r => `<div style="display:flex;gap:${u(8)};padding:${u(3)} 0">
<span class="t7" style="flex:1 1 auto;text-align:start">${r.name}</span>
<span class="t7" style="opacity:.8">المستوى ${r.lv}</span>
<b class="t7" style="color:${(resDataLevel(st, r.id) >= r.lv) ? '#7BE3A2' : '#E06A6A'}">${(resDataLevel(st, r.id) >= r.lv) ? 'مكتمل' : 'ناقص'}</b>
</div>`).join('')}
</div>` : ''}
<div style="display:flex;flex-direction:column;align-items:center;gap:${u(4)};padding-top:${u(2)}">
${why ? `<b class="t7" style="color:#F0C97A;opacity:.9">${why}</b>` : ''}
<button class="uigold t5" ${why ? 'disabled style="width:' + u(440) + ';height:' + u(118) + ';opacity:.5"' : `data-resstart="${it.i}" style="width:${u(440)};height:${u(118)}"`}>ابدأ البحث</button>
</div>
</div></div>
${job ? `<div class="uicard" style="width:100%;flex:0 0 auto"><div class="in" style="display:flex;align-items:center;gap:${u(10)};padding:${u(8)} ${u(14)}">
<span class="t7" style="flex:1 1 auto;text-align:start">${(dataResById(job.id) || {}).n} — المستوى ${job.level}</span>
<b class="t5" dir="ltr" style="color:#FFE7A8">${fmtTime(resDataLeft(st))}</b>
</div></div>` : ''}
</div>`;
}
function palaceScreen(st, tab) {
const t = tab || st.ptab || 'tax';
const lv = (st.lv && st.lv.qasr) || 1;
const b = dataBuilding('qasr');
const max = b ? b.m : 35;
const r = rates(st);
const d = decreeOf(st);
const seats = courtSeats(st), court = courtOf(st);
const tabBtn = (id, label) => `<button data-ptab="${id}" class="t6" style="flex:1 1 0;height:${u(92)};border-radius:${u(10)};border:${u(2)} solid ${t === id ? '#E8B34A' : 'rgba(232,179,74,.3)'};background:${t === id ? 'rgba(232,179,74,.16)' : 'rgba(20,17,14,.6)'};color:${t === id ? '#FFE7A8' : '#CDB894'}">${label}</button>`;
const kv = (k, v, c) => `<div style="display:flex;align-items:center;gap:${u(10)};padding:${u(6)} 0;border-top:${u(1)} solid rgba(232,179,74,.15)">
<span class="t7" style="flex:1 1 auto;text-align:start;opacity:.85">${k}</span>
<b class="t6" dir="ltr" style="color:${c || '#FFE7A8'}">${v}</b></div>`;
const taxBody = `
<div style="display:flex;align-items:center;justify-content:center;gap:${u(18)};padding:${u(8)} 0">
<button data-tax="-1" class="t3" style="width:${u(96)};height:${u(96)};border-radius:${u(12)};border:${u(2)} solid rgba(232,179,74,.5);background:rgba(20,17,14,.7);color:#FFE7A8">−</button>
<div style="text-align:center"><b class="t9" dir="ltr" style="color:#FFE7A8">${taxRate(st)}%</b><div class="t7" style="opacity:.7">نسبة الضريبة</div></div>
<button data-tax="1" class="t3" style="width:${u(96)};height:${u(96)};border-radius:${u(12)};border:${u(2)} solid rgba(232,179,74,.5);background:rgba(20,17,14,.7);color:#FFE7A8">+</button>
</div>
${kv('الذهب ×', taxGoldMult(st).toFixed(2))}
${kv('الحبوب ×', taxFoodMult(st).toFixed(2), taxFoodMult(st) < 1 ? '#E0A96A' : '#7BE3A2')}
${kv('ذهب في الدقيقة', Math.round(r.gold))}
${kv('حبوب في الدقيقة', Math.round(r.food))}
<div class="t7" style="opacity:.7;text-align:start;padding-top:${u(6)}">الضريبة ترفع الذهب وتأكل من الحبوب. صفر يترك الحبوب كاملة ويخفض الذهب للنصف.</div>`;
const decBody = `
${d ? `<div style="display:flex;align-items:center;gap:${u(10)};padding:${u(8)} 0">
<b class="t6" style="flex:1 1 auto;text-align:start;color:#7BE3A2">${DECREES[d.id].name} سارٍ</b>
<b class="t6" dir="ltr">${fmtTime(decreeLeft(st))}</b></div>` : ''}
${Object.entries(DECREES).map(([id, x]) => {
const on = d && d.id === id;
const can = !d && st.res.gold >= x.gold;
const why = on ? 'سارٍ' : d ? 'مرسوم آخر سارٍ' : st.res.gold < x.gold ? 'الذهب لا يكفي' : '';
return `<div style="display:flex;align-items:center;gap:${u(10)};padding:${u(8)} 0;border-top:${u(1)} solid rgba(232,179,74,.15)">
<div style="flex:1 1 auto;min-width:0;text-align:start">
<b class="t6" style="display:block">${x.name}</b>
<span class="t7" style="opacity:.75">${x.what} · ${x.mins / 60} ساعة</span>
</div>
<div style="display:flex;flex-direction:column;align-items:flex-end;gap:${u(2)}">
<span class="t7" dir="ltr" style="color:#FFE7A8">${fmt(x.gold)}</span>
<button data-decree="${id}" class="t7" ${can ? '' : 'disabled'} style="padding:${u(6)} ${u(12)};border-radius:${u(8)};border:${u(1)} solid rgba(232,179,74,${can ? '.7' : '.2'});background:${can ? 'rgba(232,179,74,.18)' : 'transparent'};color:${can ? '#FFE7A8' : '#8b8b8b'}">${why || 'أصدر'}</button>
</div>
</div>`;
}).join('')}`;
const courtBody = `
${kv('المقاعد', court.length + ' / ' + seats)}
${kv('ذهب إضافي', Math.round(courtGoldBonus(st) * 100) + '%')}
<div style="display:flex;flex-direction:column;gap:${u(4)};padding-top:${u(6)}">
${HEROES.filter(h => h.art).map(h => {
const on = court.includes(h.id);
const full = !on && court.length >= seats;
return `<button data-court="${h.id}" style="display:flex;align-items:center;gap:${u(8)};padding:${u(7)} ${u(8)};border-radius:${u(8)};border:${u(1)} solid ${on ? '#E8B34A' : 'rgba(232,179,74,.18)'};background:${on ? 'rgba(232,179,74,.12)' : 'transparent'};opacity:${full ? '.45' : '1'}">
<span class="t7" style="flex:1 1 auto;text-align:start">${h.name}</span>
<span class="t7" style="opacity:.7">${h.cls}</span>
<b class="t7" style="color:${on ? '#7BE3A2' : '#CDB894'};width:${u(80)};text-align:end">${on ? 'في البلاط' : full ? 'ممتلئ' : 'تعيين'}</b>
</button>`;
}).join('')}
</div>`;
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#1a2330 0%,#20232a 40%,#151211 100%)"></div>
<div class="abs uitb" style="left:${u(24)};right:${u(24)};top:${u(24)};height:${u(120)};display:flex;align-items:center;justify-content:center">
<b class="t2" style="color:#FFE7A8">القصر الملكي</b></div>
<button class="abs uibp" style="right:${u(30)};top:${u(34)};width:${u(92)};height:${u(97)};z-index:5" data-close></button>
<div class="scroller abs" style="left:${u(52)};right:${u(52)};top:${u(164)};bottom:${u(20)};display:flex;flex-direction:column;gap:${u(10)}">
<div class="uicard" style="width:100%;flex:0 0 auto"><div class="in" style="display:flex;align-items:center;gap:${u(12)};padding:${u(10)} ${u(16)}">
<span class="t7" style="opacity:.8">المستوى</span>
<b class="t3" dir="ltr" style="color:#FFE7A8">${lv} / ${max}</b>
<div class="p7" style="flex:1 1 auto;height:${u(18)}"><b style="width:${Math.round(lv / max * 100)}%"></b></div>
</div></div>
<div style="display:flex;gap:${u(8)};flex:0 0 auto">${tabBtn('tax', 'الضرائب')}${tabBtn('decree', 'المراسيم')}${tabBtn('court', 'البلاط')}</div>
<div class="uipanel" style="position:relative;width:100%;flex:0 0 auto"><div style="display:flex;flex-direction:column;padding:${u(10)} ${u(14)}">
${t === 'tax' ? taxBody : t === 'decree' ? decBody : courtBody}
</div></div>
</div>`;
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
${card('الحماية', prot ? 'متبقي <span data-cd="' + (Date.now() + prot) + '">…</span> لا يُرسل عليك هجوم مضاد' : 'لا حماية — المدن التي تأخذها تُجاب بهجوم مضاد')}
${card('حاميتك في المدينة', `${tTot} مقاتل · ${tLine}`)}
${held.length ? held.map(c => card('مدينة تحت يدك: ' + c.name,
`حاميتها ${c.garrison} · جزيتها +${c.tax} ذهب/يوم` + (c.hold ? ` · التثبيت متبقي <span data-cd="${Date.now() + c.hold}">…</span>` : ' · مثبّتة'))).join('')
: card('مدن تحت يدك', 'لا مدن بعد — المسير على مدينة والانتصار عليها يبدأ التثبيت')}
${attacks.length ? attacks.map(a => card((a.win ? 'صمدت ' : 'فقدت ') + a.place,
`هجوم مضاد · قواتهم ${a.a0} · خسائرك ${Object.keys(a.enemyLost || {}).reduce((n, k) => n + (a.enemyLost[k] || 0), 0)}`)).join('')
: card('سجل الهجمات', 'لا هجمات على مدنك حتى الآن')}
</div>`;
}
function questsScreen(st = null, justClaimed = null) {
const list = st ? questState(st) : [];
const card = q => `
<div class="p1" style="position:relative;flex:0 0 auto;width:100%;${q.locked ? 'opacity:.62' : ''}"><div class="in" style="display:flex;flex-direction:column;gap:${u(10)};padding:${u(20)}">
<div style="display:flex;align-items:baseline;justify-content:space-between;gap:${u(12)}">
<b class="t5">${q.name}</b>
<span class="t7" style="flex:0 0 auto;opacity:.85">${q.have}/${q.need}</span>
</div>
<span class="t7" style="opacity:.85">${q.desc}${q.repeat === 'weekly' ? ' · ' + q.tag : ''}</span>
<div class="p7"><b style="width:${Math.round((q.prog / q.need) * 100)}%"></b></div>
<span class="t7" style="opacity:.65">المكافأة: ${q.reward[0]} حبوب · ${q.reward[1]} خشب · ${q.reward[2]} حديد · ${q.reward[3]} ذهب</span>
${q.locked ? `<span class="t7" style="opacity:.7">تُفتح بعد: ${q.prereqNames.join('، ')}</span>`
: justClaimed === q.id ? `<span class="t7" style="color:#7BE3A2">استلمت المكافأة</span>`
: q.claimed ? `<span class="t7" style="opacity:.55">${q.repeat ? 'استلمت مكافأة ' + q.tag : 'استلمت المكافأة'}</span>`
: q.done ? `<button class="p3 t6" data-claim="${q.id}" style="width:${u(300)};height:${u(80)}">استلم المكافأة</button>`
: `<span class="t7" style="opacity:.55">لم تكتمل بعد</span>`}
</div></div>`;
const groups = QTYPES.map(t => {
const items = list.filter(q => (q.type || 'main') === t.id);
if (!items.length) return '';
return `<div style="flex:0 0 auto;display:flex;align-items:center;gap:${u(10)};margin-top:${u(6)}">
<b class="t6" style="color:#E8B34A">${t.name}</b>
<div style="flex:1 1 auto;height:${u(2)};background:rgba(232,179,74,.28)"></div>
</div>
${items.map(card).join('')}`;
}).join('');
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#1a2330 0%,#20232a 40%,#151211 100%)"></div>
${heading('المهام', { right: IC.quest })}
<div class="scroller abs" style="left:${u(24)};right:${u(24)};top:${u(240)};bottom:${u(40)};display:flex;flex-direction:column;gap:${u(12)}">
${groups}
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
function eventsScreen(st = null) {
const w = st ? eventWindow(st) : null;
const e = st ? eventOf(st) : null;
const tier = st ? eventTier(st) : null;
const fmtN = n => Math.round(n).toLocaleString('en-US');
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#1c2330 0%,#20232a 40%,#141110 100%)"></div>
<div class="abs" style="inset:0;background:radial-gradient(58% 26% at 50% 6%,rgba(214,169,90,.18),rgba(214,169,90,0) 70%)"></div>
${heading('الفعاليات', { right: IC.event })}
<div class="scroller abs" style="left:${u(24)};right:${u(24)};top:${u(240)};bottom:${u(40)};display:flex;flex-direction:column;gap:${u(12)}">
<div class="p1" style="position:relative;width:100%;flex:0 0 auto"><div class="in" style="display:flex;flex-direction:column;gap:${u(10)};padding:${u(20)}">
<div style="display:flex;align-items:baseline;justify-content:space-between;gap:${u(12)}">
<b class="t3">${EVENT_NAME}</b>
<span class="t7" style="flex:0 0 auto;opacity:.85">${w && w.active ? 'يتبقى <span data-cd="' + (Date.now() + w.left) + '">…</span>' : 'لا فعالية الآن'}</span>
</div>
<span class="t7" style="opacity:.8">${w && w.active ? 'اجمع أكبر قدر من الإنتاج داخل مملكتك قبل أن ينتهي الوقت' : 'الفعالية القادمة تبدأ بعد <span data-cd="' + (Date.now() + (w ? w.left : 0)) + '">…</span>'}</span>
${w && w.active ? `
<span class="t7" style="color:#E8B34A">نقاطك: ${fmtN(e.points)}${tier ? ' · وصلت فئة ' + tier.name : ''}</span>
${!e.joined ? `<button class="p3 t6" data-join="1" style="width:${u(320)};height:${u(88)}">سجّل في السباق</button>`
: EVENT_TIERS.map(t => {
const done = e.points >= t.at, got = !!e.claimed[t.id];
return `<div style="display:flex;align-items:center;gap:${u(12)}">
<span class="t7" style="flex:1 1 auto;opacity:.85">${t.name} · ${fmtN(t.at)} نقطة</span>
${got ? `<span class="t7" style="opacity:.55">استلمت</span>`
: done ? `<button class="p3 t7" data-evclaim="${t.id}" style="flex:0 0 auto;height:${u(72)};padding:0 ${u(18)}">استلم</button>`
: `<span class="t7" style="opacity:.5">لسه</span>`}
</div>`;
}).join('')}` : ''}
</div></div>
<div class="p1" style="position:relative;width:100%;flex:0 0 auto"><div class="in" style="padding:${u(20)}">
<span class="t7" style="opacity:.75">الفعالية تدور كل يومين: يوم للسباق ويوم راحة. النقاط من إنتاج مملكتك وقت الفعالية فقط.</span>
</div></div>
</div>`;
}
function storeScreen(st = null) {
const gold = st ? Math.floor(st.res.gold || 0) : 0;
const bl = st ? boostLeft(st) : 0;
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#1d2230 0%,#20232a 40%,#141110 100%)"></div>
${heading('المتجر', { right: IC.items })}
<div class="scroller abs" style="left:${u(24)};right:${u(24)};top:${u(236)};bottom:${u(40)};display:flex;flex-direction:column;gap:${u(12)}">
<div class="p1" style="position:relative;width:100%;flex:0 0 auto"><div class="in" style="padding:${u(18)};display:flex;align-items:center;justify-content:space-between">
<span class="t7" style="opacity:.8">ذهبك</span>
<b class="t4">${gold.toLocaleString('en-US')}</b>
</div></div>
${STORE.map(it => {
const afford = gold >= it.gold;
const busy = (it.id === 'boost' && bl > 0);
const noQueue = it.id === 'speed' && st && !(st.queue || []).length;
const note = busy ? 'شغال · يتبقى <span data-cd="' + (Date.now() + bl) + '">…</span>' : noQueue ? 'لا شيء قيد البناء' : !afford ? 'الذهب لا يكفي' : null;
return `<div class="p1" style="position:relative;width:100%;flex:0 0 auto"><div class="in" style="display:flex;flex-direction:column;gap:${u(10)};padding:${u(20)}">
<div style="display:flex;align-items:baseline;justify-content:space-between;gap:${u(12)}">
<b class="t5">${it.name}</b>
<span class="t7" style="flex:0 0 auto;color:#E8B34A">${it.gold} ذهب</span>
</div>
<span class="t7" style="opacity:.8">${it.desc}</span>
${note ? `<span class="t7" style="opacity:.62">${note}</span>`
: `<button class="p3 t6" data-buy="${it.id}" style="width:${u(300)};height:${u(84)}">اشترِ</button>`}
</div></div>`;
}).join('')}
<div class="p1" style="position:relative;width:100%;flex:0 0 auto"><div class="in" style="padding:${u(20)}">
<span class="t7" style="opacity:.7">كل ما هنا يُشترى بذهب اللعبة فقط. لا شراء بمال حقيقي ولا إيصالات، لأن التحقق من الإيصال يحتاج خادمًا غير متاح.</span>
</div></div>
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
<div class="abs" style="inset-inline-end:${u(24)};top:${u(132)};height:${u(62)}"><b class="t6" ${r ? `data-cd="${Date.now() + cd * 1000}"` : ''}>${r ? '…' : ''}</b></div>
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
function buildDetailScreen(st, plotId) {
const b = dataBuilding(plotId);
const base = BUILD[plotId] || { name: plotId };
const lv = (st.lv && st.lv[plotId]) || 1;
const max = b ? b.m : (base.max || 10);
const next = b ? dataNext(plotId, lv) : null;
const reqs = b ? dataReqs(plotId, lv) : [];
const busy = (st.queue || []).some(j => j.id === plotId);
const cost = next ? { food: next[1][0], wood: next[1][1], stone: next[1][2], gold: next[1][3] } : null;
const afford = cost ? canPay(st.res, [cost.food, cost.wood, cost.stone, cost.gold]) : false;
const unmet = reqs.filter(r => r.plot && ((st.lv && st.lv[r.plot]) || 1) < r.lv);
const why = busy ? 'قيد الترقية' : !next ? 'أقصى مستوى' : unmet.length ? 'شروط مسبقة غير مكتملة' : !afford ? 'الموارد لا تكفي' : '';
const row = (ic, name, val) => `<div style="display:flex;align-items:center;gap:${u(12)};padding:${u(6)} 0">
<span class="ico" style="width:${u(38)};height:${u(38)};flex:0 0 auto">${ic}</span>
<span class="t6" style="flex:1 1 auto;min-width:0;text-align:start">${name}</span>
<b class="t5" style="flex:0 0 auto;font-variant-numeric:tabular-nums">${val}</b></div>`;
const card = (title, body) => `<div class="uicard" style="position:relative;width:100%;flex:0 0 auto"><div class="in" style="display:flex;flex-direction:column;padding:${u(10)} ${u(18)}">
<b class="t6" style="text-align:center;padding-bottom:${u(4)}">${title}</b>${body}</div></div>`;
const later = b ? b.l.filter(x => x[0] > lv + 1 && x[0] <= lv + 4) : [];
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#1a2330 0%,#20232a 40%,#151211 100%)"></div>
<div class="abs uibl" style="left:${u(8)};top:${u(300)};width:${u(83)};height:${u(245)}"></div>
<div class="abs uibr" style="right:${u(8)};top:${u(300)};width:${u(90)};height:${u(262)}"></div>
<div class="abs uitb" style="left:${u(24)};right:${u(24)};top:${u(24)};height:${u(120)};display:flex;align-items:center;justify-content:center">
<b class="t2" style="color:#FFE7A8;text-shadow:0 ${u(2)} ${u(4)} rgba(0,0,0,.6)">${b ? b.n : base.name}</b>
</div>
<button class="abs uibp" style="right:${u(30)};top:${u(34)};width:${u(92)};height:${u(97)};z-index:5" data-close></button>
<div class="scroller abs" style="left:${u(60)};right:${u(60)};top:${u(168)};bottom:${u(212)};display:flex;flex-direction:column;justify-content:center;gap:${u(12)}">
<div class="uipanel" style="position:relative;width:100%;flex:0 0 auto"><div style="display:flex;flex-direction:column;align-items:center;gap:${u(8)};padding:${u(6)} 0 ${u(10)}">
<div style="width:100%;height:${u(470)};background-image:var(--art-b-${plotId});background-size:contain;background-position:50% 50%;background-repeat:no-repeat"></div>
<div style="display:flex;align-items:baseline;gap:${u(10)}">
<span class="t6" style="color:#E8CFA0">المستوى</span>
<b class="t2" dir="ltr" style="color:#FFE7A8">${lv} / ${max}</b>
</div>
<div class="p7" style="width:80%;height:${u(22)}"><b style="width:${Math.round((lv / max) * 100)}%"></b></div>
</div></div>
${next ? card('تكلفة الترقية', (cost.food > 0 ? row(IC.grain, 'الحبوب', cost.food) : '') + (cost.wood > 0 ? row(IC.wood, 'الخشب', cost.wood) : '') + (cost.stone > 0 ? row(IC.stone, 'الحديد', cost.stone) : '') + (cost.gold > 0 ? row(IC.gold, 'الذهب', cost.gold) : '') + row(IC.watch, 'الوقت', fmtTime(next[2] * 1000))) : ''}
${reqs.length ? card('شروط مسبقة', reqs.map(r => {
const have = r.plot ? ((st.lv && st.lv[r.plot]) || 1) : 0;
const met = r.plot ? have >= r.lv : false;
return `<div style="display:flex;align-items:center;gap:${u(10)};padding:${u(8)} 0;border-top:${u(1)} solid rgba(232,179,74,.18)">
<span class="ico" style="width:${u(34)};height:${u(34)};flex:0 0 auto;opacity:${met ? '1' : '.6'}">${IC.build}</span>
<span class="t6" style="flex:1 1 auto;min-width:0;text-align:start">${r.name}</span>
<span class="t7" style="flex:0 0 auto;opacity:.8">المستوى ${r.lv}</span>
<b class="t7" style="flex:0 0 auto;color:${met ? '#7BE3A2' : r.plot ? '#E06A6A' : '#9AA5AE'}">${met ? 'مكتمل' : r.plot ? 'ناقص' : 'ليس في المدينة'}</b>
</div>`;
}).join('')) : ''}
${later.length ? card('المستويات القادمة', (() => {
const cols = `display:grid;grid-template-columns:${u(104)} ${u(92)} ${u(92)} ${u(92)} ${u(104)};align-items:center;column-gap:${u(4)}`;
const head = `<div style="${cols};padding:${u(2)} 0 ${u(6)}">
<span class="t7" style="opacity:.6;text-align:center">المستوى</span>
<span style="text-align:center"><span class="ico" style="width:${u(30)};height:${u(30)};display:inline-block">${IC.grain}</span></span>
<span style="text-align:center"><span class="ico" style="width:${u(30)};height:${u(30)};display:inline-block">${IC.wood}</span></span>
<span style="text-align:center"><span class="ico" style="width:${u(30)};height:${u(30)};display:inline-block">${IC.stone}</span></span>
<span class="t7" style="opacity:.6;text-align:center">الوقت</span></div>`;
return head + later.map(x => `<div style="${cols};padding:${u(7)} 0;border-top:${u(1)} solid rgba(232,179,74,.18)">
<span class="t7" dir="ltr" style="text-align:center;color:#FFE7A8">${x[0]}</span>
<span class="t7" dir="ltr" style="text-align:center;font-variant-numeric:tabular-nums">${x[1][0]}</span>
<span class="t7" dir="ltr" style="text-align:center;font-variant-numeric:tabular-nums">${x[1][1]}</span>
<span class="t7" dir="ltr" style="text-align:center;font-variant-numeric:tabular-nums">${x[1][2]}</span>
<span class="t7" dir="ltr" style="text-align:center;opacity:.85;font-variant-numeric:tabular-nums">${fmtTime(x[2] * 1000)}</span>
</div>`).join('');
})()) : ''}
</div>
<div class="abs" style="left:0;right:0;bottom:0;height:${u(224)};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${u(8)};padding-bottom:${u(10)};background:linear-gradient(180deg,rgba(12,10,9,0),rgba(12,10,9,.92) 45%)">
${why ? `<b class="t7" style="color:#F0C97A;opacity:.9">${why}</b>` : ''}
<div style="display:flex;align-items:center;gap:${u(12)}">
${why ? `<button class="uigold t4" style="width:${u(400)};height:${u(124)};opacity:.5" disabled>ترقية</button>`
: `<button class="uigold t4" data-bdup="${plotId}" style="width:${u(400)};height:${u(124)}">ترقية</button>`}
${(plotId === 'barracks' || plotId === 'stables') ? `<button class="uiblue t5" data-openrec style="width:${u(230)};height:${u(124)}">التجنيد</button>` : ''}
${plotId === 'academy' ? `<button class="uiblue t5" data-openres style="width:${u(230)};height:${u(124)}">البحث</button>` : ''}
${plotId === 'qasr' ? `<button class="uiblue t5" data-openpalace style="width:${u(230)};height:${u(124)}">البلاط</button>` : ''}
</div>
</div>`;
}
function hospitalScreen(st) {
const lv = hospitalLv(st), cap = hospitalCap(st), hurt = woundedOf(st);
const job = healJob(st), left = healLeft(st);
const n = Math.min(hurt, cap || 0);
const cost = healCost(n || 0);
const affordable = (st.res.food || 0) >= cost.grain && (st.res.gold || 0) >= cost.gold;
const row = (k, v) => `<div class="p1" style="position:relative;width:100%;flex:0 0 auto"><div class="in" style="display:flex;align-items:center;justify-content:space-between;gap:${u(12)};padding:${u(20)}">
<span class="t6" style="opacity:.85">${k}</span><b class="t5" style="flex:0 0 auto">${v}</b></div></div>`;
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#1a2330 0%,#20232a 40%,#151211 100%)"></div>
${heading('المشفى', { right: IC.watch })}
<div class="scroller abs" style="left:${u(24)};right:${u(24)};top:${u(240)};bottom:${u(40)};display:flex;flex-direction:column;gap:${u(12)}">
${!lv ? `<div class="p1" style="position:relative;width:100%"><div class="in" style="padding:${u(22)}"><span class="t6" style="opacity:.85">المشفى غير مبني بعد — ابنِه من قطعة الأرض في المدينة.</span></div></div>` : ''}
${row('المصابون', hurt)}
${row('السعة', cap)}
${row('العلاج الجاري', job ? job.n + ' مقاتل · يتبقى <span data-cd="' + job.end + '">…</span>' : 'لا علاج جارٍ')}
${row('تكلفة الفرد', HEAL_GRAIN + ' حبوب · ' + HEAL_GOLD + ' ذهب')}
${lv ? `<div class="p1" style="position:relative;width:100%;flex:0 0 auto"><div class="in" style="display:flex;flex-direction:column;gap:${u(12)};padding:${u(20)}">
<div style="display:flex;align-items:center;justify-content:space-between;gap:${u(12)}">
<span class="t6" style="opacity:.85">العلاج الجماعي</span>
<b class="t5" style="flex:0 0 auto">${n} مقاتل</b>
</div>
<span class="t7" style="opacity:.75">التكلفة: ${cost.grain} حبوب · ${cost.gold} ذهب · المدة: ${fmtTime((n || 0) * 20000)}</span>
${job ? `<div class="t7" style="opacity:.6">قيد العلاج — يتبقى <span data-cd="${job.end}">…</span></div>`
: !hurt ? `<div class="t7" style="opacity:.6">لا مصابين</div>`
: !cap ? `<div class="t7" style="opacity:.6">ارفع مستوى المشفى ليفتح أسرّة</div>`
: !affordable ? `<div class="t7" style="opacity:.6">الموارد لا تكفي</div>`
: `<button class="p3 t6" data-heal="1" style="width:100%;height:${u(96)}">ابدأ العلاج</button>`}
</div></div>` : ''}
</div>`;
}
const CITY_BUILDINGS = ['qasr', 'academy', 'barracks', 'gold', 'stone', 'grain', 'stables', 'wood', 'market', 'warehouse', 'alliance', 'watchtower', 'wall'];
function buildScreen(st) {
const keys = ['food', 'wood', 'stone', 'gold'];
const RN = { food: 'حبوب', wood: 'خشب', stone: 'حديد', gold: 'ذهب' };
const RI = { food: IC.grain, wood: IC.wood, stone: IC.stone, gold: IC.gold };
const card = id => {
const b = BUILD[id];
if (!b) return '';
const lv = (st.lv && st.lv[id]) || 1;
const max = b.max || 10, maxed = lv >= max;
const cost = costOf(id, lv) || [0, 0, 0, 0], ms = timeOf(id, lv) * 1000;
const job = (st.queue || []).find(j => j.id === id);
const busy = !!job;
const afford = canPay(st.res, cost);
const gate = gateOf(st, id);
const capped = lv >= gate;
const why = busy ? 'قيد البناء · يتبقى <span data-cd="' + job.end + '">…</span>' : maxed ? 'أقصى مستوى' : capped ? (id === 'qasr' ? 'أقصى مستوى' : 'يحتاج القصر مستوى أعلى') : !afford ? 'الموارد لا تكفي' : '';
const rk = Object.keys(RATE).find(x => RATE[x].from === id);
const rate = rk ? '+' + RATE[rk].per * lv + ' ' + RN[rk] + '/د' : '';
return `<div class="p1" style="position:relative;width:100%;flex:0 0 auto"><div class="in" style="display:flex;flex-direction:column;gap:${u(12)};padding:${u(18)}">
<div style="display:flex;align-items:baseline;justify-content:space-between;gap:${u(12)}">
<b class="t5">${b.name}</b>
<span class="t7" style="flex:0 0 auto;opacity:.85">المستوى ${lv}</span>
</div>
${rate ? `<span class="t7" style="opacity:.75">ينتج <span dir="ltr">${rate}</span></span>` : ''}
${maxed || capped ? '' : `<div style="display:flex;align-items:center;gap:${u(10)};flex-wrap:wrap">
${keys.map((k, i) => `<span class="t7" style="display:inline-flex;align-items:center;gap:${u(4)};opacity:${afford ? '.9' : '.55'}"><span class="ico" style="width:${u(32)};height:${u(32)}">${RI[k]}</span>${cost[i]}</span>`).join('')}
<span class="t7" style="opacity:.6;margin-inline-start:auto">${fmtTime(ms)}</span>
</div>`}
${why ? `<div class="t7" style="opacity:.6;padding:${u(10)} 0">${why}</div>`
: `<button class="p3 t7" data-bup="${id}" style="width:100%;height:${u(84)}">ترقية إلى المستوى ${lv + 1}</button>`}
</div></div>`;
};
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#1a2330 0%,#20232a 40%,#151211 100%)"></div>
${heading('البناء', { right: IC.build })}
<div class="scroller abs" style="left:${u(24)};right:${u(24)};top:${u(240)};bottom:${u(40)};display:flex;flex-direction:column;gap:${u(12)}">
${CITY_BUILDINGS.map(card).join('')}
</div>`;
}
const AUDIO_KEY = 'raiat.audio';
const NOTE = n => 440 * Math.pow(2, (n - 69) / 12);
const MUSIC = {
city:   { root: 57, steps: [0, 7, 12, 7, 5, 12], beat: 0.62, wave: 'sine',     vol: .085, bass: 45 },
map:    { root: 53, steps: [0, 5, 7, 12, 7, 5], beat: 0.52, wave: 'sine',     vol: .075, bass: 41 },
battle: { root: 50, steps: [0, 3, 0, 5, 3, 0],   beat: 0.32, wave: 'triangle', vol: .065, bass: 38 },
};
class Sound {
constructor() {
this.ctx = null; this.scene = null; this.step = 0; this.nextAt = 0; this.timer = null;
this.cfg = { music: true, sfx: true, mvol: .5, svol: .7 };
try { const raw = localStorage.getItem(AUDIO_KEY); if (raw) Object.assign(this.cfg, JSON.parse(raw)); } catch (e) { }
}
save() { try { localStorage.setItem(AUDIO_KEY, JSON.stringify(this.cfg)); } catch (e) { } }
ensure() {
if (!this.ctx) {
try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
this.master = this.ctx.createGain(); this.master.gain.value = .9; this.master.connect(this.ctx.destination);
this.musicGain = this.ctx.createGain(); this.musicGain.gain.value = this.cfg.music ? this.cfg.mvol * .22 : 0; this.musicGain.connect(this.master);
this.sfxGain = this.ctx.createGain(); this.sfxGain.gain.value = this.cfg.sfx ? this.cfg.svol * .55 : 0; this.sfxGain.connect(this.master);
}
if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => { });
return this.ctx;
}
get on() { return this.cfg.sfx && this.cfg.svol > 0; }
levels() {
if (this.musicGain) this.musicGain.gain.value = this.cfg.music ? this.cfg.mvol * .22 : 0;
if (this.sfxGain) this.sfxGain.gain.value = this.cfg.sfx ? this.cfg.svol * .55 : 0;
}
tone(f, d, type = 'sine', v = .3, delay = 0, dest = 'sfx') {
const c = this.ensure(); if (!c || !this.on) return;
const o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + delay;
o.type = type; o.frequency.setValueAtTime(f, t0);
g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + Math.min(.02, d * .2));
g.gain.exponentialRampToValueAtTime(.0001, t0 + d);
o.connect(g); g.connect(dest === 'music' ? this.musicGain : this.sfxGain);
o.start(t0); o.stop(t0 + d + .02);
}
noise(d, v = .25, delay = 0) {
const c = this.ensure(); if (!c || !this.on) return;
const len = Math.max(1, Math.floor(c.sampleRate * d)), buf = c.createBuffer(1, len, c.sampleRate), ch = buf.getChannelData(0);
for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
const src = c.createBufferSource(), g = c.createGain(), t0 = c.currentTime + delay;
src.buffer = buf; g.gain.setValueAtTime(v, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + d);
src.connect(g); g.connect(this.sfxGain); src.start(t0);
}
tap() { this.tone(520, .05, 'triangle', .18); }
open() { this.tone(660, .08, 'sine', .2); this.tone(880, .1, 'sine', .12, .05); }
close() { this.tone(420, .09, 'sine', .18); }
refuse() { this.tone(220, .12, 'square', .16); this.tone(180, .14, 'square', .14, .09); }
build() { this.tone(392, .1, 'square', .16); this.tone(523, .12, 'square', .16, .08); }
done() { [523, 659, 784].forEach((f, i) => this.tone(f, .16, 'triangle', .18, i * .09)); }
train() { this.tone(300, .06, 'square', .14); this.noise(.07, .1); this.tone(360, .07, 'square', .13, .06); }
march() { this.tone(240, .16, 'sawtooth', .12); this.noise(.2, .12, .02); }
arrive() { this.tone(330, .1, 'triangle', .16); this.tone(440, .12, 'triangle', .14, .1); }
coin() { this.tone(1046, .07, 'square', .13); this.tone(1318, .1, 'square', .12, .06); }
claim() { [659, 784, 988, 1318].forEach((f, i) => this.tone(f, .14, 'triangle', .16, i * .07)); }
win() { [523, 659, 784, 1046].forEach((f, i) => this.tone(f, .22, 'triangle', .2, i * .11)); this.noise(.3, .1, .02); }
lose() { [392, 349, 294, 220].forEach((f, i) => this.tone(f, .26, 'sawtooth', .16, i * .12)); }
alarm() { [880, 660, 880, 660].forEach((f, i) => this.tone(f, .12, 'square', .18, i * .14)); }
setScene(scene) {
if (this.scene === scene) return;
this.scene = scene; this.step = 0; this.nextAt = 0;
if (this.timer) { clearInterval(this.timer); this.timer = null; }
if (!scene || !MUSIC[scene]) return;
this.ensure();
this.timer = setInterval(() => this._pump(), 240);
this._pump();
}
_pump() {
const m = MUSIC[this.scene], c = this.ensure();
if (!c || !m || !this.cfg.music || this.cfg.mvol <= 0) return;
if (c.state !== 'running') return;
if (this.nextAt < c.currentTime) this.nextAt = c.currentTime + .05;
while (this.nextAt < c.currentTime + .7) {
const off = m.steps[this.step % m.steps.length], t0 = this.nextAt;
this._note(NOTE(m.root + off), m.beat * .9, m.wave, m.vol, t0);
if (this.step % 3 === 0) this._note(NOTE(m.bass), m.beat * 2.6, 'sine', m.vol * 1.5, t0);
this.step++; this.nextAt += m.beat;
}
}
_note(f, d, wave, v, t0) {
const c = this.ctx; if (!c) return;
const o = c.createOscillator(), g = c.createGain();
o.type = wave; o.frequency.setValueAtTime(f, t0);
g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + .03);
g.gain.exponentialRampToValueAtTime(.0001, t0 + d);
o.connect(g); g.connect(this.musicGain); o.start(t0); o.stop(t0 + d + .02);
}
toggleMusic() { this.cfg.music = !this.cfg.music; this.levels(); this.save(); return this.cfg.music; }
toggleSfx() { this.cfg.sfx = !this.cfg.sfx; this.levels(); this.save(); return this.cfg.sfx; }
volume(kind, delta) {
const k = kind === 'music' ? 'mvol' : 'svol';
this.cfg[k] = Math.max(0, Math.min(1, Math.round((this.cfg[k] + delta) * 10) / 10));
this.levels(); this.save(); return this.cfg[k];
}
}
function soundScreen(snd) {
const c = snd.cfg;
const pct = v => Math.round(v * 100) + '%';
const row = (kind, name, ic, on, v) => `
<div class="p1" style="position:relative;width:100%;flex:0 0 auto"><div class="in" style="display:flex;flex-direction:column;gap:${u(14)};padding:${u(20)}">
<div style="display:flex;align-items:center;justify-content:space-between;gap:${u(12)}">
<div style="display:flex;align-items:center;gap:${u(12)};min-width:0">
<span class="ico" style="flex:0 0 auto">${ic}</span>
<b class="t5">${name}</b>
</div>
<button class="p3 t7" data-snd="toggle:${kind}" style="flex:0 0 auto;min-width:${u(150)};height:${u(76)};padding:0 ${u(14)};${on ? '' : 'opacity:.55'}">${on ? 'مُشغَّل' : 'مُغلق'}</button>
</div>
<div style="display:flex;align-items:center;gap:${u(10)}">
<div class="p7" style="flex:1 1 auto;height:${u(26)}"><b style="width:${Math.round(v * 100)}%"></b></div>
<span class="t7" style="flex:0 0 auto;width:${u(96)};text-align:center;opacity:.85;font-variant-numeric:tabular-nums">${pct(v)}</span>
</div>
<div style="display:flex;align-items:center;gap:${u(10)}">
<button class="p2 t7" data-snd="vol:${kind}:-.1" style="flex:1 1 0;height:${u(76)}">أقل 10٪</button>
<button class="p2 t7" data-snd="vol:${kind}:.1" style="flex:1 1 0;height:${u(76)}">أكثر 10٪</button>
</div>
</div></div>`;
return `
<div class="abs" style="inset:0;background:linear-gradient(180deg,#1a2330 0%,#20232a 40%,#151211 100%)"></div>
${heading('الصوت', { right: IC.perks })}
<div class="scroller abs" style="left:${u(24)};right:${u(24)};top:${u(240)};bottom:${u(40)};display:flex;flex-direction:column;gap:${u(12)}">
${row('music', 'الموسيقى', IC.event, c.music, c.mvol)}
${row('sfx', 'المؤثرات', IC.quest, c.sfx, c.svol)}
<span class="t7" style="opacity:.6;padding:${u(8)} ${u(6)}">الموسيقى والمؤثرات تُصنع داخل الجهاز، ولا تُحمَّل أي ملفات صوت. يُحفظ اختيارك مع تقدّمك.</span>
</div>`;
}
__reg['screens'].CHAMPS=CHAMPS;
__reg['screens'].CITY_BUILDINGS=CITY_BUILDINGS;
__reg['screens'].armyScreen=armyScreen;
__reg['screens'].recruitScreen=recruitScreen;
__reg['screens'].researchTreeScreen=researchTreeScreen;
__reg['screens'].palaceScreen=palaceScreen;
__reg['screens'].formScreen=formScreen;
__reg['screens'].defenceScreen=defenceScreen;
__reg['screens'].questsScreen=questsScreen;
__reg['screens'].heroesScreen=heroesScreen;
__reg['screens'].castleScreen=castleScreen;
__reg['screens'].eventsScreen=eventsScreen;
__reg['screens'].storeScreen=storeScreen;
__reg['screens'].allianceScreen=allianceScreen;
__reg['screens'].researchScreen=researchScreen;
__reg['screens'].buildDetailScreen=buildDetailScreen;
__reg['screens'].hospitalScreen=hospitalScreen;
__reg['screens'].buildScreen=buildScreen;
__reg['screens'].Sound=Sound;
__reg['screens'].soundScreen=soundScreen;
})();
__reg['app']={};
(()=>{const exports=__reg['app'];
const {cityScreen, mapScreen, worldSheet, tpBar, marchSheet, mailScreen, resSheet, u, R} = __reg['ui'];
const {load, save, newState, tick, enqueueTrain, resDataStart, setTax, taxRate, TAX_STEP, issueDecree, appointCourt, enqueue, costOf, timeOf, canPay, rates, power, fmtTime, BUILD, RATE, findPlace, canOccupy, canTakeCapital, palaceState, palaceContest, canTeleport, teleportTo, buyTeleport, cards, palaceInfo, worldOf, castleOf, marches, own, RESEARCH, resLevel, canResearch, startResearch, TROOP, train, startMarch, resolveMarches, mail, unread, readMail, garrison, totalTroops, marchSeconds, marchDist, setForm, setRow, formOf, startRally, resolveRallies, rallyOf, rallyIn, foundAlliance, resolveTerritory, holdLeft, cityTax, claimQuest, startHeal, dataUpgrade, resolveHeal, woundedOf, toggleHero, heroAtkBonus, heroOf, gearOwned, heroGear, GEAR, SLOTS, equipItem, unequip, claimSeason, joinEvent, claimEvent, buyStore} = __reg['sim'];
const {armyScreen, allianceScreen, researchScreen, recruitScreen, researchTreeScreen, palaceScreen, formScreen, defenceScreen, questsScreen, heroesScreen, castleScreen, eventsScreen, storeScreen, soundScreen, buildScreen, buildDetailScreen, hospitalScreen, Sound} = __reg['screens'];
const {WorldMap} = __reg['world'];
const $ = s => document.querySelector(s);
let tpMode = false, tpAt = { x: 50, y: 50 }, justClaimed = null, heroSel = null, heroTier = 0;
const fmt = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + ' ألف' : Math.round(n).toString();
const WORLD = {
home: { x: 520, y: 470 },
sites: [
{ x: 300, y: 330, kind: 'camp', name: 'معسكر المغيّرين' },
{ x: 700, y: 300, kind: 'ruin', name: 'أطلال الحرّاس' },
{ x: 260, y: 620, kind: 'node', name: 'غابة الفجر' },
{ x: 720, y: 640, kind: 'camp', name: 'ثكنة الرمل' },
{ x: 500, y: 190, kind: 'node', name: 'معدن الشمال' },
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
let world = null, screen = 'city', snd = new Sound(), qty = 100, champ = 0, bdPlot = null;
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
if ((name === 'army' || name === 'alliance') && !document.getElementById('art2')) {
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
let rDataState = 0;                                   // 0 not asked, 1 loading, 2 ready
function needResearchData(cb) {
if (window.RAIAT_R || rDataState === 2) return cb();
window.__rWait = window.__rWait || [];
window.__rWait.push(cb);
if (rDataState === 1) return;
rDataState = 1;
const s = document.createElement('script');
s.src = 'data-r.js';
s.onload = () => { rDataState = 2; (window.__rWait || []).forEach(f => f()); window.__rWait = []; };
s.onerror = () => { rDataState = 0; toast('تعذّر تحميل شجرة البحث'); };
document.head.appendChild(s);
}
function openPanel(name) {
if (name === 'army' || name === 'alliance') needArt(name);
if (name === 'heroes') needArt(heroSel ? 'herobig' : 'heroes');
panelName = name;
const host = $('#panel');
host.innerHTML = panelHTML(name);
host.classList.add('on');
snd.open();
}
function panelHTML(name) {
return name === 'palace' ? palaceScreen(st, st.ptab) : name === 'restree' ? researchTreeScreen(st) : name === 'recruit' ? recruitScreen(st) : name === 'army' ? armyScreen(champ, st) : name === 'form' ? formScreen(st) : name === 'defence' ? defenceScreen(st) : name === 'quests' ? questsScreen(st, justClaimed) : name === 'heroes' ? heroesScreen(st, heroSel, heroTier) : name === 'castle' ? castleScreen(st) : name === 'events' ? eventsScreen(st) : name === 'store' ? storeScreen(st) : name === 'sound' ? soundScreen(snd) : name === 'build' ? buildScreen(st) : name === 'hospital' ? hospitalScreen(st) : name === 'bd' ? buildDetailScreen(st, bdPlot) : name === 'alliance' ? allianceScreen(st) : name === 'mail' ? mailScreen(st) : researchScreen(st);
}
let panelName = null;
function closePanel() { panelName = null; $('#panel').classList.remove('on'); $('#panel').innerHTML = ''; }
function go(name) {
if (name === 'army') { openPanel('heroes'); return; }
if (name === 'alliance' || name === 'research') { openPanel(name); return; }
if (name === 'mail') { openPanel('mail'); readMail(st); save(st); paintBadge(); return; }
closePanel();
screen = name === 'map' ? 'map' : 'city';
document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === 'screen-' + screen));
if (screen === 'map') { needArt('map'); wireMap(); }
snd.setScene(screen === 'map' ? 'map' : 'city');
snd.tap();
}
function openReport(id) {
const r = mail(st).find(x => x.id === id);
if (!r) return;
const sum = o => Object.keys(o || {}).reduce((n, k) => n + (o[k] || 0), 0);
const list = o => Object.keys(o || {}).filter(k => o[k]).map(k => (TROOP[k] ? TROOP[k].name : k) + ' ' + o[k]).join(' · ') || '—';
const log = r.log || [];
const row = x => `<div class="p2" style="margin-top:${u(8)}"><div class="in" style="padding:${u(10)};display:flex;justify-content:space-between;gap:${u(10)}">
<span class="t7" style="opacity:.8">جولة ${x.r}</span>
<span class="t7">ضربتك ${x.sa} · ضربتهم ${x.sd}</span>
<span class="t7" style="opacity:.85">خسائرك ${x.ka} · خسائرهم ${x.kd}</span>
</div></div>`;
$('#sheet-in').innerHTML = `
<div class="row" style="gap:${u(14)};align-items:flex-start">
<div style="flex:1 1 auto;min-width:0">
<b class="t2" style="display:block">${r.kind === 'counter' ? (r.win ? 'صمدت ' : 'فقدت ') : (r.win ? 'نصر في ' : 'هزيمة في ')}${r.place}</b>
<span class="t7" style="display:block;margin-top:${u(4)}">${r.kind === 'rally' ? 'حشد' : r.kind === 'counter' ? 'هجوم مضاد' : 'مسير'} · ${r.rounds || 0} جولات${r.form ? ' · التشكيل ' + r.form : ''}</span>
</div>
<button class="p5" style="flex:0 0 auto;width:${u(84)};height:${u(84)}" data-close>
<svg viewBox="0 0 96 96" style="width:${u(40)};height:${u(40)}"><path d="M30 30l36 36M66 30L30 66" stroke="#FFE18A" stroke-width="9" stroke-linecap="round"/></svg>
</button>
</div>
<div class="p2" style="margin-top:${u(12)}"><div class="in" style="padding:${u(12)}">
<div class="t7">جيشك ${r.a0} · خسائرك ${sum(r.lost)} · خسائرهم ${sum(r.enemyLost)} من ${r.d0}</div>
<div class="t7" style="margin-top:${u(6)};opacity:.8">أرسلت: ${list(r.sent)}</div>
${r.allies ? `<div class="t7" style="margin-top:${u(4)};opacity:.8">التحالف أرسل: ${list(r.allies)}</div>` : ''}
${r.drop ? `<div class="t7" style="margin-top:${u(4)};color:#E8B34A">غنيمة: ${r.drop}</div>` : ''}
</div></div>
${log.length ? log.map(row).join('') : `<div class="t7" style="margin-top:${u(12)};opacity:.6">التفاصيل جولة بجولة مش محفوظة للتقرير القديم ده</div>`}`;
$('#sheet').classList.add('on');
snd.open();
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
<span class="t7" style="display:block;margin-top:${u(4)}">المستوى ${lv}${(() => { const k = Object.keys(RATE).find(x => RATE[x].from === id); return k ? ' · ينتج <span dir="ltr">+' + RATE[k].per * lv + '</span> ' + ({food:'طعام',wood:'خشب',stone:'حديد',gold:'ذهب'}[k]) + '/د' : ''; })()}</span>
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
${id === 'qasr' ? `<button class="p4 t5" style="margin-top:${u(12)};width:100%;height:${u(120)}" data-act="castlein">ادخل القصر</button>` + tpBar(cards(st).teleport || 0) : ''}
${id === 'hospital' ? `<button class="p4 t5" style="margin-top:${u(12)};width:100%;height:${u(120)}" data-act="hospitalin">ادخل المشفى</button>` : ''}`;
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
if (plot && !marchMode) { bdPlot = plot.dataset.plot; openPanel('bd'); snd.open(); return; }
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
const bz = e.target.closest('[data-buy]');
if (bz) { const r = buyStore(st, bz.dataset.buy); if (!r.ok) return; save(st); paintRes(); openPanel('store'); snd.build(); return; }
const jn = e.target.closest('[data-join]');
if (jn) { const r = joinEvent(st); if (!r.ok) return toast(r.why); save(st); openPanel('events'); snd.build(); return; }
const ec = e.target.closest('[data-evclaim]');
if (ec) { const r = claimEvent(st, ec.dataset.evclaim); if (!r.ok) return toast(r.why); save(st); paintRes(); openPanel('events'); snd.claim(); return; }
const cs = e.target.closest('[data-claimseason]');
if (cs) {
const r = claimSeason(st);
if (!r.ok) return toast(r.why);
save(st); paintRes(); $('#sheet').classList.remove('on');
toast('استلمت مكافأة الموسم');
return;
}
const pl = e.target.closest('[data-palace]');
if (pl) {
const r = palaceContest(st);
if (!r.ok) return toast(r.why);
save(st); $('#sheet').classList.remove('on');
toast('أضفت ' + r.points + ' نقطة · مجموعك ' + r.total); return;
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
const rp = e.target.closest('[data-report]');
if (rp) { openReport(rp.dataset.report); return; }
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
const hl = e.target.closest('[data-heal]');
if (hl) {
const r = startHeal(st);
if (!r.ok) return toast(r.why);
save(st); paintRes(); openPanel('hospital'); snd.build();
toast('بدأ علاج ' + r.n + ' مقاتل');
return;
}
const op = e.target.closest('[data-openpalace]');
if (op) { openPanel('palace'); snd.open(); return; }
const pt = e.target.closest('[data-ptab]');
if (pt) { st.ptab = pt.dataset.ptab; save(st); openPanel('palace'); snd.tap(); return; }
const tx = e.target.closest('[data-tax]');
if (tx) { const r = setTax(st, taxRate(st) + Number(tx.dataset.tax) * TAX_STEP); if (!r.ok) return toast(r.why); save(st); paintRes(); openPanel('palace'); snd.tap(); return; }
const dc = e.target.closest('[data-decree]');
if (dc) { const r = issueDecree(st, dc.dataset.decree); if (!r.ok) return toast(r.why); save(st); paintRes(); openPanel('palace'); snd.build(); return; }
const ct = e.target.closest('[data-court]');
if (ct) { const r = appointCourt(st, ct.dataset.court); if (!r.ok) return toast(r.why); save(st); openPanel('palace'); snd.tap(); return; }
const ors = e.target.closest('[data-openres]');
if (ors) { needResearchData(() => { openPanel('restree'); snd.open(); }); return; }
const rpx = e.target.closest('[data-rpath]');
if (rpx) { st.rpath = rpx.dataset.rpath; st.rsel = null; save(st); openPanel('restree'); snd.tap(); return; }
const ri = e.target.closest('[data-ritem]');
if (ri) { st.rsel = Number(ri.dataset.ritem); save(st); openPanel('restree'); snd.tap(); return; }
const rss = e.target.closest('[data-resstart]');
if (rss) {
const r = resDataStart(st, Number(rss.dataset.resstart));
if (!r.ok) return toast(r.why);
save(st); paintRes(); openPanel('restree'); snd.build(); return;
}
const orr = e.target.closest('[data-openrec]');
if (orr) { openPanel('recruit'); snd.open(); return; }
const rc = e.target.closest('[data-rec]');
if (rc) { st.rsel = rc.dataset.rec; save(st); openPanel('recruit'); snd.tap(); return; }
const rcg = e.target.closest('[data-recgo]');
if (rcg) {
const [rln, rn] = rcg.dataset.recgo.split(':'); const r = enqueueTrain(st, rln, Number(rn) || 100);
if (!r.ok) return toast(r.why);
save(st); paintRes(); openPanel('recruit'); snd.train(); return;
}
const bdu = e.target.closest('[data-bdup]');
if (bdu) {
const r = dataUpgrade(st, bdu.dataset.bdup);
if (!r.ok) return toast(r.why);
save(st); paintRes(); paintCity(); openPanel('bd'); snd.build();
return;
}
const bup = e.target.closest('[data-bup]');
if (bup) {
const id = bup.dataset.bup;
const r = enqueue(st, id, 'build');
if (!r.ok) return toast(r.why);
save(st); paintRes(); paintCity(); openPanel('build'); snd.build();
toast('بدأ البناء: ' + (BUILD[id] ? BUILD[id].name : id));
return;
}
const sb = e.target.closest('[data-snd]');
if (sb) {
const p = sb.dataset.snd.split(':');
if (p[0] === 'toggle') { const on = p[1] === 'music' ? snd.toggleMusic() : snd.toggleSfx(); if (on) snd.tap(); }
else { snd.volume(p[1], Number(p[2]) || 0); snd.tap(); }
openPanel('sound');
return;
}
const cq = e.target.closest('[data-claim]');
if (cq) {
const r = claimQuest(st, cq.dataset.claim);
if (!r.ok) return toast(r.why);
justClaimed = cq.dataset.claim;
save(st); paintRes(); openPanel('quests'); snd.claim();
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
if (!tgt) return toast('لا هدف متاح');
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
save(st); openPanel('army'); paintRes(); snd.train();
toast('تدريب ' + r.n + ' ' + TROOP[TYPE[champ] || 'foot'].name);
return;
}
if (a === 'march') {
if (!totalTroops(st)) return toast('لا توجد قوات — درّب أولًا');
marchMode = true; closePanel(); go('map');
toast('اختر مدينة على الخريطة'); return;
}
if (a === 'form') { openPanel('form'); return; }
if (a === 'watch') { openPanel('defence'); return; }
if (a === 'quests') { openPanel('quests'); return; }
if (a === 'stable') { openPanel('army'); return; }
if (a === 'castlein') { $('#sheet').classList.remove('on'); openPanel('castle'); return; }
if (a === 'events') { openPanel('events'); return; }
if (a === 'store') { openPanel('store'); return; }
if (a === 'sound') { openPanel('sound'); return; }
if (a === 'build') { openPanel('build'); return; }
if (a === 'hospitalin') { $('#sheet').classList.remove('on'); openPanel('hospital'); return; }
if (a === 'campaign') { closePanel(); go('map'); toast('اختر مدينة أو معسكرًا على الخريطة'); return; }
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
if (panelName === 'mail') openPanel('mail');
}
const healed = resolveHeal(st);
if (healed) { save(st); paintRes(); snd.done(); toast('عاد ' + healed.healed + ' مقاتلًا إلى الجيش'); if (panelName === 'hospital') openPanel('hospital'); }
if (rallied.length) { save(st); paintRes(); rallied.forEach(r => { toast(r.win ? 'نجح الحشد على ' + r.place : 'فشل الحشد على ' + r.place); }); paintBadge(); if (panelName === 'alliance') openPanel('alliance'); }
if (done.length) {
save(st); paintCity();
done.forEach(j => {
if (j.kind === 'research2') { toast('اكتمل البحث: ' + (j.name || '') + ' مستوى ' + j.level); snd.done(); if (panelName === 'restree') openPanel('restree'); }
else if (j.kind === 'troop') { toast('اكتمل تدريب ' + j.n + ' ' + (TROOP[j.line] ? TROOP[j.line].name : '')); snd.done(); if (panelName === 'recruit') openPanel('recruit'); }
else if (j.kind === 'research') { toast('اكتمل البحث: ' + RESEARCH[j.id.slice(4)].name + ' مستوى ' + j.level); snd.done(); if (panelName === 'research') openPanel('research'); }
else { toast('اكتمل: ' + (BUILD[j.id] ? BUILD[j.id].name : j.id)); snd.done(); if (panelName === 'build') openPanel('build'); }
});
}
else paintRes();
if (panelName === 'recruit') { const h = $('#panel'); if (h) h.innerHTML = panelHTML('recruit'); }
if (panelName === 'restree') { const h = $('#panel'); if (h) h.innerHTML = panelHTML('restree'); }
if (panelName === 'palace') { const h = $('#panel'); if (h) h.innerHTML = panelHTML('palace'); }
if (fought.length) {
save(st); paintBadge(); paintRes();
const vic = fought.find(f => f.type === 'victory'), def = fought.find(f => f.type === 'defeat');
if (vic) { toast('نصر! ' + vic.report.place + ' بقت تحت يدك'); snd.win(); }
else if (def) { toast('هزيمة في ' + def.report.place + ' — رجعت الباقي'); snd.lose(); }
else if (fought.some(f => f.type === 'lost')) { snd.alarm(); }
else if (fought.some(f => f.type === 'return')) { toast('رجعت قواتك'); snd.arrive(); }
if (screen === 'map') paintMarches();
}
if (screen === 'map') { paintMarches(); markOwned(); }
const want = screen === 'map' ? (marches(st).length ? 'battle' : 'map') : 'city';
if (snd.scene !== want) snd.setScene(want);
}, 1000);
window.addEventListener('beforeunload', () => save(st));
document.addEventListener('pointerdown', () => {
snd.ensure();
if (!snd.scene) snd.setScene(screen === 'map' ? 'map' : 'city');
}, { once: true });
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