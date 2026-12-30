/* ===== core helpers ===== */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const Q = new URLSearchParams(location.search), REG = {}, DIAG = {}, INIT = {};
const store = {get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }};
const fr = (n, d) => `<span class="fr"><i>${n}</i><b>${d}</b></span>`;
const f2 = x => String(+(+x).toFixed(2)), inr = x => '₹' + (+x).toLocaleString('en-IN', {maximumFractionDigits: 2});
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
function rng(seed) { let a = seed >>> 0; const f = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1)); f.pick = a => a[Math.floor(f() * a.length)]; return f; }
const tb = (head, rows) => `<table class="tt"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pt = (k, v, first) => !k ? '' : (k < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + ')) + (Math.abs(k) === 1 && v ? '' : Math.abs(k)) + v;
const genOf = (id, n) => REG[id].gen(rng(hash(id) + n * 7919), n);
const doneOf = id => JSON.parse(store.get('d:' + id) || '[]');
const mark = (id, n) => { const d = new Set(doneOf(id)); d.add(n); store.set('d:' + id, JSON.stringify([...d])); };
const cstyle = c => `--c:${BR[c.b][2]};--d:${BR[c.b][3]}`;
const PER = 12;

/* ===== language state (bn / en) ===== */
let lang = store.get('lang') === 'en' ? 'en' : 'bn';
const tr = (bn, en) => (lang === 'en' ? en : bn);
const setLang = l => {
  lang = l === 'en' ? 'en' : 'bn';
  document.documentElement.lang = lang;
  store.set('lang', lang);
  const routes = {index: home, chapter, solution, advance, advsol, privacy, terms, faq};
  (routes[document.body.dataset.page] || home)();
};

/* ===== trigonometry table (ONLY for trigonometry chapters: trig, hd) ===== */
const isTrigChapter = id => id === 'trig' || id === 'hd';
const isStatsChapter = id => id === 'mean' || id === 'median' || id === 'mode';

const TRIG_TABLE_HTML = () => {
  const head = [
    tr('কোণ (θ)', 'Angle (θ)'),
    'sin θ', 'cos θ', 'tan θ', 'cosec θ', 'sec θ', 'cot θ'
  ];
  const rows = [
    ['0°',  '0',           '1',           '0',           tr('∞ (অসংজ্ঞাত)', '∞ (Undef.)'), '1',                     tr('∞ (অসংজ্ঞাত)', '∞ (Undef.)')],
    ['30°', fr('1','2'),   fr('√3','2'),  fr('1','√3'),  '2',                            fr('2','√3'),            '√3'],
    ['45°', fr('1','√2'),  fr('1','√2'),  '1',           '√2',                           '√2',                    '1'],
    ['60°', fr('√3','2'),  fr('1','2'),   '√3',          fr('2','√3'),                   '2',                     fr('1','√3')],
    ['90°', '1',           '0',           tr('∞ (অসংজ্ঞাত)', '∞ (Undef.)'), '1',          tr('∞ (অসংজ্ঞাত)', '∞ (Undef.)'), '0']
  ];
  return `<div class="trig-box">
    <div class="trig-head">
      <b>${tr('ত্রিকোণমিতিক মানের সারণী (0°, 30°, 45°, 60°, 90°)', 'Trigonometric Degree Table (0°, 30°, 45°, 60°, 90°)')}</b>
      <span>sin · cos · tan · cosec · sec · cot</span>
    </div>
    ${tb(head, rows)}
    <p class="cap">${tr('০° থেকে ৯০° পর্যন্ত সব ৬টি ত্রিকোণমিতিক অনুপাতের মান।', 'Exact degree values across all 6 trigonometric ratios from 0° to 90°.')}</p>
  </div>`;
};

/* ===== statistics multi-graph view (ONLY for statistics chapters) ===== */
const STATS_MULTI_GRAPH = () => `
  <div class="stat-dual">
    <div>
      ${SV('300 185', `<path d="M28 155H285M28 20V155" class="ax"/>` + [4, 9, 16, 11, 6].map((v, i) => `<rect class="grow" style="animation-delay:${i * .12}s" x="${42 + i * 46}" y="${155 - v * 6.5}" width="34" height="${v * 6.5}" rx="4" fill="${v === 16 ? 'var(--ac)' : 'color-mix(in srgb,var(--ac) 45%,transparent)'}"/><text x="${59 + i * 46}" y="170" class="tx" style="font-size:9px">${i * 10}–${(i + 1) * 10}</text><text x="${59 + i * 46}" y="${148 - v * 6.5}" class="tx">${v}</text>`).join(''), tr('আয়তলেখ / স্তম্ভচিত্র (Histogram)', 'Frequency Histogram'))}
    </div>
    <div>
      ${SV('300 185', `<path d="M28 155H285M28 20V155" class="ax"/><path pathLength="1" class="draw" d="M28 155L74 129L120 77L166 25L212 12L258 10" stroke="#f472b6" fill="none" stroke-width="3"/><circle cx="166" cy="25" r="4.5" class="pt"/><text x="166" y="42" class="tx" fill="#f472b6">cf / Median</text><text x="160" y="172" class="tx">${tr('ক্রমযোজিত বক্ররেখা (Ogive)', 'Cumulative Ogive Graph')}</text>`, tr('ক্রমযোজিত পরিসংখ্যান রেখা (Ogive)', 'Cumulative frequency curve (Ogive)'))}
    </div>
  </div>`;

/* ===== built-in chapters ===== */
REG.ratio = {
  diag: 'ratio',
  theory: [
    ['অনুপাত (Ratio) কী?', 'দুটি সমজাতীয় রাশির তুলনাকে অনুপাত বলে। a ও b-এর অনুপাত লেখা হয় a : b = a/b। অনুপাতের কোনো একক থাকে না।'],
    ['সমানুপাত (Proportion)', 'চারটি রাশি a, b, c, d সমানুপাতী হলে a : b = c : d অর্থাৎ a/b = c/d বা ad = bc।'],
    ['ক্রমিক সমানুপাত', 'a, b, c ক্রমিক সমানুপাতী হলে a : b = b : c ⇒ b² = ac।']
  ],
  F: [
    ['অনুপাত', `a : b = ${fr('a', 'b')}`],
    ['সমানুপাত শর্ত', 'a : b = c : d ⇔ ad = bc'],
    ['মধ্যসমানুপাতী', 'x = √(ab)'],
    ['যোগ-ভাগ প্রক্রিয়া', `${fr('a', 'b')} = ${fr('c', 'd')} ⇒ ${fr('a + b', 'a − b')} = ${fr('c + d', 'c − d')}`]
  ],
  S: ['প্রদত্ত অনুপাতটিকে ভগ্নাংশ আকারে লেখো বা সাধারণ গুণিতক k ধরো।', 'প্রান্তীয় পদের গুণফল = মধ্যপদের গুণফল সূত্র প্রয়োগ করো।'],
  gen: (r, n) => {
    const t = n % 3;
    if (t === 1) {
      const a = r.int(2, 9), b = r.int(3, 12), c = a * r.int(2, 5), x = (b * c) / a;
      return {q: `${a}, ${b}, ${c}-এর চতুর্থ সমানুপাতী কত?`, val: x, ans: `${x}`, steps: [`ধরি চতুর্থ সমানুপাতী = x ⇒ ${a} : ${b} = ${c} : x`, `x = (${b} × ${c}) / ${a} = <b>${x}</b>`]};
    }
    if (t === 2) {
      const k = r.int(2, 6), a = k * 2, b = k * 8, x = Math.sqrt(a * b);
      return {q: `${a} ও ${b}-এর মধ্যসমানুপাতী নির্ণয় করো।`, val: x, ans: `${x}`, steps: [`x² = ${a} × ${b} = ${a * b}`, `x = √${a * b} = <b>${x}</b>`]};
    }
    const a = r.int(2, 5), b = r.int(3, 7), tot = (a + b) * r.int(10, 30), p1 = (tot * a) / (a + b);
    return {q: `${inr(tot)} টাকা রাম ও শ্যামের মধ্যে ${a} : ${b} অনুপাতে ভাগ করলে রাম কত টাকা পাবে?`, val: p1, ans: inr(p1), steps: [`মোট ভাগ = ${a + b}`, `রাম পাবে = ${tot} × (${a}/${a + b}) = <b>${inr(p1)}</b>`]};
  }
};

REG.part = {
  diag: 'pie',
  theory: [
    ['সরল ও মিশ্র অংশীদারি', 'মূলধন সমান হলে মূলধনের অনুপাতে এবং ভিন্ন সময়ে খাটলে (মূলধন × সময়)-এর অনুপাতে লাভ ভাগ হয়।']
  ],
  F: [
    ['সরল অংশীদারি', 'লভ্যাংশের অনুপাত = C₁ : C₂ : C₃'],
    ['মিশ্র অংশীদারি', 'লভ্যাংশের অনুপাত = (C₁ × t₁) : (C₂ × t₂) : (C₃ × t₃)']
  ],
  S: ['মূলধন ও সময় (মাসে) গুণ করে অনুপাত বের করো।', 'মোট লাভ থেকে আনুপাতিক ভাগহার দিয়ে প্রত্যেকের লাভ বের করো।'],
  gen: (r, n) => {
    const a = r.pick([4000, 6000, 8000, 10000]), b = r.pick([6000, 9000, 12000, 15000]), g = gcd(a, b), r1 = a / g, r2 = b / g, prof = (r1 + r2) * r.int(400, 900), ans = (prof * r1) / (r1 + r2);
    return {q: `অরুণ ${inr(a)} এবং বরুণ ${inr(b)} দিয়ে ব্যবসা শুরু করে বছরে ${inr(prof)} লাভ করল। অরুণের লভ্যাংশ কত?`, val: ans, ans: inr(ans), steps: [`অনুপাত = ${r1} : ${r2}`, `অরুণের লভ্যাংশ = ${prof} × (${r1}/${r1 + r2}) = <b>${inr(ans)}</b>`]};
  }
};

REG.sim = {
  diag: 'sim',
  theory: [
    ['থেলিসের উপপাদ্য ও পিথাগোরাস', 'ত্রিভুজের বাহুর সমান্তরাল রেখা অপর দুই বাহুকে সমানুপাতে ভাগ করে; সমকোণী ত্রিভুজে অতিভুজ² = লম্ব² + ভূমি²।']
  ],
  F: [
    ['থেলিসের উপপাদ্য', `DE ∥ BC ⇒ ${fr('AD', 'DB')} = ${fr('AE', 'EC')}`],
    ['পিথাগোরাস', 'অতিভুজ² = লম্ব² + ভূমি²']
  ],
  S: ['সমান্তরাল রেখা বা সমকোণী ত্রিভুজ চিহ্নিত করে উপপাদ্য প্রয়োগ করো।'],
  gen: (r, n) => {
    const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]], [a, b, c] = r.pick(triples);
    return {q: `একটি সমকোণী ত্রিভুজের লম্ব ${a} সেমি ও ভূমি ${b} সেমি হলে অতিভুজের দৈর্ঘ্য কত?`, val: c, ans: `${c} সেমি`, steps: [`অতিভুজ = √(${a}² + ${b}²) = √${a * a + b * b} = <b>${c} সেমি</b>`]};
  }
};

REG.trig = {
  diag: 'trig',
  theory: [
    ['ত্রিকোণমিতিক অনুপাত ও অভেদ', 'sin θ = P/H, cos θ = B/H, tan θ = P/B এবং sin²θ + cos²θ = 1, sec²θ − tan²θ = 1, cosec²θ − cot²θ = 1।']
  ],
  F: [
    ['মৌলিক অনুপাত', `sin θ = ${fr('P', 'H')}, cos θ = ${fr('B', 'H')}, tan θ = ${fr('P', 'B')}`],
    ['অভেদ ১', 'sin²θ + cos²θ = 1'],
    ['অভেদ ২ ও ৩', 'sec²θ − tan²θ = 1 , cosec²θ − cot²θ = 1']
  ],
  S: ['০°, ৩০°, ৪৫°, ৬০°, ৯০° কোণের মান সারণী থেকে বসাও ও অভেদ প্রয়োগ করো।'],
  gen: (r, n) => {
    const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17]], [p, b, h] = r.pick(triples);
    return {q: `যদি sin θ = ${p}/${h} হয়, তবে tan θ-এর মান কত? (দশমিকে ২ ঘর পর্যন্ত লেখো)`, val: +(p / b).toFixed(2), ans: `${p}/${b} (≈ ${f2(p / b)})`, steps: [`ভূমি = √(${h}² − ${p}²) = ${b}`, `tan θ = <b>${p}/${b}</b>`]};
  }
};

REG.cuboid = {
  diag: 'cuboid',
  theory: [['আয়তঘন ও ঘনক', 'দৈর্ঘ্য l, প্রস্থ b, উচ্চতা h হলে আয়তন lbh ও সমগ্রতল 2(lb + bh + hl)। ঘনকের বাহু a হলে আয়তন a³।']],
  F: [['আয়তন', 'l × b × h'], ['সমগ্রতল', '2(lb + bh + hl)'], ['ঘনকের আয়তন', 'a³']],
  S: ['একক একই রেখে আয়তন বা ক্ষেত্রফলের সূত্র বসাও।'],
  gen: (r) => {
    const l = r.int(5, 12), b = r.int(4, 10), h = r.int(3, 8), vol = l * b * h;
    return {q: `একটি আয়তঘনের দৈর্ঘ্য ${l} সেমি, প্রস্থ ${b} সেমি ও উচ্চতা ${h} সেমি হলে আয়তন কত ঘনসেমি?`, val: vol, ans: `${vol} ঘনসেমি`, steps: [`V = ${l} × ${b} × ${h} = <b>${vol} ঘনসেমি</b>`]};
  }
};

REG.cyl = {
  diag: 'cyl',
  theory: [['লম্ব বৃত্তাকার চোঙ', 'ব্যাসার্ধ r ও উচ্চতা h হলে বক্রতল 2πrh এবং আয়তন πr²h।']],
  F: [['বক্রতল', '2πrh'], ['সমগ্রতল', '2πr(r + h)'], ['আয়তন', 'πr²h']],
  S: ['ব্যাস থাকলে অর্ধেক করে r বের করো এবং π = 22/7 বসাও।'],
  gen: (r) => {
    const rad = r.pick([7, 14]), h = r.int(5, 12), vol = (22 / 7) * rad * rad * h;
    return {q: `একটি চোঙের ব্যাসার্ধ ${rad} সেমি ও উচ্চতা ${h} সেমি হলে আয়তন কত ঘনসেমি?`, val: vol, ans: `${vol} ঘনসেমি`, steps: [`V = (22/7) × ${rad}² × ${h} = <b>${vol} ঘনসেমি</b>`]};
  }
};

REG.cone = {
  diag: 'cone',
  theory: [['লম্ব বৃত্তাকার শঙ্কু', 'তির্যক উচ্চতা l = √(r² + h²), বক্রতল πrl, আয়তন (1/3)πr²h।']],
  F: [['তির্যক উচ্চতা', 'l = √(r² + h²)'], ['বক্রতল', 'πrl'], ['আয়তন', `${fr('1', '3')}πr²h`]],
  S: ['r, h, l-এর সম্পর্ক ব্যবহার করে অজানা মান বের করো।'],
  gen: (r) => {
    const rad = 7, h = r.pick([6, 9, 12]), vol = (1 / 3) * (22 / 7) * rad * rad * h;
    return {q: `একটি শঙ্কুর ব্যাসার্ধ 7 সেমি ও উচ্চতা ${h} সেমি হলে আয়তন কত ঘনসেমি?`, val: vol, ans: `${vol} ঘনসেমি`, steps: [`V = (1/3) × (22/7) × 49 × ${h} = <b>${vol} ঘনসেমি</b>`]};
  }
};

REG.sph = {
  diag: 'sph',
  theory: [['গোলক ও অর্ধগোলক', 'গোলকের সমগ্রতল 4πr², আয়তন (4/3)πr³; নিরেট অর্ধগোলকের সমগ্রতল 3πr²।']],
  F: [['গোলকের সমগ্রতল', '4πr²'], ['গোলকের আয়তন', `${fr('4', '3')}πr³`], ['অর্ধগোলকের সমগ্রতল', '3πr²']],
  S: ['গোলক না অর্ধগোলক তা যাচাই করে সূত্র বসাও।'],
  gen: (r) => {
    const rad = r.pick([7, 14]), area = 4 * (22 / 7) * rad * rad;
    return {q: `${rad} সেমি ব্যাসার্ধবিশিষ্ট একটি গোলকের সমগ্রতলের ক্ষেত্রফল কত বর্গসেমি?`, val: area, ans: `${area} বর্গসেমি`, steps: [`4 × (22/7) × ${rad}² = <b>${area} বর্গসেমি</b>`]};
  }
};

REG.mean = {
  diag: 'hist',
  theory: [['যৌগিক গড়', 'সব রাশির সমষ্টিকে রাশির সংখ্যা দিয়ে ভাগ করলে যৌগিক গড় পাওয়া যায়।']],
  F: [['প্রত্যক্ষ গড়', `x̄ = ${fr('Σfᵢxᵢ', 'Σfᵢ')}`], ['ক্রমবিচ্যুতি', `x̄ = a + h · ${fr('Σfᵢuᵢ', 'Σfᵢ')}`]],
  S: ['সমষ্টি ÷ মোট সংখ্যা করে গড় বের করো।'],
  gen: (r) => {
    const a = 12, b = 18, c = 24, d = 16, e = 20, mean = (a + b + c + d + e) / 5;
    return {q: `${a}, ${b}, ${c}, ${d}, ${e} সংখ্যাগুলির যৌগিক গড় কত?`, val: mean, ans: `${mean}`, steps: [`গড় = (${a}+${b}+${c}+${d}+${e})/5 = <b>${mean}</b>`]};
  }
};

REG.median = {
  diag: 'hist',
  theory: [['মধ্যমা', 'তথ্যগুলিকে ঊর্ধ্বক্রমে সাজালে ঠিক মাঝের মানটি মধ্যমা।']],
  F: [['n বিজোড় হলে', `${fr('n + 1', '2')}-তম পদ`], ['শ্রেণিবদ্ধ মধ্যমা', `l + (${fr('n/2 − cf', 'f')}) × h`]],
  S: ['মানের ঊর্ধ্বক্রমে সাজিয়ে মাঝের পদ নাও।'],
  gen: (r) => {
    const k = r.int(2, 8), arr = [k + 2, k + 5, k + 9, k + 14, k + 20];
    return {q: `${arr[2]}, ${arr[0]}, ${arr[4]}, ${arr[1]}, ${arr[3]} তথ্যগুলির মধ্যমা কত?`, val: arr[2], ans: `${arr[2]}`, steps: [`সাজিয়ে পাই: ${arr.join(', ')} ⇒ মধ্যমা = <b>${arr[2]}</b>`]};
  }
};

REG.mode = {
  diag: 'hist',
  theory: [['ভূয়িষ্ঠক (Mode)', 'যে মানটি সবচেয়ে বেশিবার আসে সেটিই ভূয়িষ্ঠক।']],
  F: [['শ্রেণিবদ্ধ ভূয়িষ্ঠক', `l + (${fr('f₁ − f₀', '2f₁ − f₀ − f₂')}) × h`], ['সম্পর্ক', 'ভূয়িষ্ঠক = 3·মধ্যমা − 2·গড়']],
  S: ['সর্বাধিক পরিসংখ্যাযুক্ত মান চিহ্নিত করো।'],
  gen: (r) => {
    const m = r.int(10, 25), list = [m - 2, m, m + 3, m, m + 5, m];
    return {q: `${list.join(', ')} তথ্যের ভূয়িষ্ঠক কত?`, val: m, ans: `${m}`, steps: [`${m} সবচেয়ে বেশিবার এসেছে ⇒ <b>${m}</b>`]};
  }
};

/* ===== Per-Chapter Advance Question Bank (Basic + Advance PYQ) ===== */
const ADV_BANK = {
  si: [
    {id:'si1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('বার্ষিক 6% সরল সুদের হারে ₹4,000-এর 3 বছরের সুদ কত?', 'Find simple interest on ₹4,000 for 3 years at 6% p.a.'), ans: '₹720', chain: 'I = Prt / 100', shortcut: tr('শর্টকাট: মোট সুদের হার = 6% × 3 = 18%। ₹4,000-এর 18% = ₹720।', 'Shortcut: Effective rate = 6% × 3 = 18%. 18% of ₹4,000 = ₹720.'), steps: ['P = 4000, r = 6%, t = 3', 'I = (4000 × 6 × 3) / 100 = <b>₹720</b>']},
    {id:'si2', level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'Madhyamik PYQ', q: tr('কোনো মূলধন সরল সুদে 8 বছরে দ্বিগুণ হলে, বার্ষিক সুদের হার কত?', 'If a principal doubles in 8 years at simple interest, find the annual rate.'), ans: '12.5%', chain: 'r = (n − 1) × 100 / t', shortcut: tr('শর্টকাট: n গুণ হলে r = (n−1)×100/t = 100/8 = 12.5%।', 'Shortcut: Rate = (n−1)×100/t = 100/8 = 12.5%.'), steps: ['ধরি আসল P, সুদাসল 2P ⇒ সুদ I = P', 'r = (100 × P) / (P × 8) = <b>12.5%</b>']},
    {id:'si3', level: tr('৯০+ সাজেশন ২০২৭', '2027 90+ Suggestion'), pyq: 'WBBSE 2027', q: tr('সুদের হার 5.5% থেকে 6% হওয়ায় বার্ষিক সুদ ₹49.50 বাড়লে আসল কত?', 'If annual SI rises by ₹49.50 when rate increases from 5.5% to 6%, find P.'), ans: '₹9,900', chain: 'ΔI = P × Δr / 100', shortcut: tr('শর্টকাট: 0.5% = ₹49.50 ⇒ 1% = ₹99 ⇒ 100% = ₹9,900।', 'Shortcut: 0.5% = ₹49.50 ⇒ 100% = ₹9,900.'), steps: ['Δr = 6% − 5.5% = 0.5%', 'P = (49.50 × 100) / 0.5 = <b>₹9,900</b>']}
  ],
  ci: [
    {id:'ci1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('₹10,000-এর 10% হারে 2 বছরের চক্রবৃদ্ধি সুদ কত?', 'Find compound interest on ₹10,000 at 10% p.a. for 2 years.'), ans: '₹2,100', chain: 'A = P(1 + r/100)² → CI = A − P', shortcut: tr('শর্টকাট: 10%-এ 2 বছরের ক্রমিক হার = 21%। ₹10,000-এর 21% = ₹2,100।', 'Shortcut: Effective 2-yr rate at 10% = 21% ⇒ ₹2,100.'), steps: ['A = 10000 × (1.1)² = 12100', 'CI = 12100 − 10000 = <b>₹2,100</b>']},
    {id:'ci2', level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'Madhyamik PYQ', q: tr('বার্ষিক 10% হারে 2 বছরের CI ও SI-এর পার্থক্য ₹150 হলে আসল P কত?', 'If CI − SI for 2 years at 10% is ₹150, find principal P.'), ans: '₹15,000', chain: 'Diff = P(r/100)²', shortcut: tr('শর্টকাট: 10% হারে 2 বছরের পার্থক্য আসলের 1% ⇒ P = 150 × 100 = ₹15,000।', 'Shortcut: 1% of P = 150 ⇒ P = ₹15,000.'), steps: ['150 = P × (10/100)² = P / 100', 'P = <b>₹15,000</b>']},
    {id:'ci3', level: tr('৯০+ সাজেশন ২০২৭', '2027 90+ Suggestion'), pyq: 'WBBSE 2027', q: tr('প্রথম বছর 4% ও দ্বিতীয় বছর 5% চক্রবৃদ্ধি সুদে ₹25,000-এর 2 বছরের সুদ কত?', 'Find 2-year CI on ₹25,000 at 4% in year 1 and 5% in year 2.'), ans: '₹2,300', chain: 'A = P(1 + r₁/100)(1 + r₂/100)', shortcut: tr('শর্টকাট: ক্রমিক হার = 4 + 5 + (4×5)/100 = 9.2%। 25000×9.2% = ₹2,300।', 'Shortcut: Net rate = 4 + 5 + 0.2 = 9.2% ⇒ ₹2,300.'), steps: ['A = 25000 × (26/25) × (21/20) = ₹27,300', 'CI = 27300 − 25000 = <b>₹2,300</b>']}
  ],
  ratio: [
    {id:'rat1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('(3x − 2y) : (3x + 2y) = 4 : 5 হলে (x + y) : (x − y) কত?', 'If (3x − 2y) : (3x + 2y) = 4 : 5, find (x + y) : (x − y).'), ans: '7 : 5', chain: 'যোগ-ভাগ বা বজ্রগুণন → x/y → (x+y)/(x−y)', shortcut: tr('শর্টকাট: x/y = 6/1 পেলেই (6+1):(6−1) = 7:5।', 'Shortcut: Solve x/y = 6/1 ⇒ (6+1):(6−1) = 7:5.'), steps: ['15x − 10y = 12x + 8y ⇒ 3x = 18y ⇒ x/y = 6/1', '(x+y):(x−y) = (6+1):(6−1) = <b>7 : 5</b>']},
    {id:'rat2', level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'Madhyamik PYQ', q: tr('x = 8ab/(a + b) হলে (x + 4a)/(x − 4a) + (x + 4b)/(x − 4b)-এর মান কত?', 'If x = 8ab/(a + b), find (x + 4a)/(x − 4a) + (x + 4b)/(x − 4b).'), ans: '2', chain: 'x/4a ও x/4b করে যোগ-ভাগ প্রক্রিয়া', shortcut: tr('শর্টকাট: x = 2mn/(m+n) আকারের প্রশ্নে (x+m)/(x−m) + (x+n)/(x−n) সর্বদা 2 হয়।', 'Shortcut: Standard identity always simplifies to 2.'), steps: ['x/4a = 2b/(a+b) ⇒ যোগ-ভাগে (a+3b)/(b−a)', 'x/4b = 2a/(a+b) ⇒ যোগ-ভাগে (3a+b)/(a−b); যোগফল = <b>2</b>']}
  ],
  part: [
    {id:'prt1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('A, B ও C-এর মূলধন যথাক্রমে x, 2x ও y এবং মোট লাভ z হলে A-এর লভ্যাংশ কত?', 'If capitals of A, B, C are x, 2x, y and profit is z, find A’s share.'), ans: 'xz / (3x + y)', chain: 'লভ্যাংশ = মোট লাভ × (নিজ মূলধন / মোট মূলধন)', shortcut: tr('শর্টকাট: মোট মূলধন = x + 2x + y = 3x + y।', 'Shortcut: Total capital = 3x + y.'), steps: ['মোট মূলধন = 3x + y', 'A-এর লভ্যাংশ = <b>xz / (3x + y)</b>']},
    {id:'prt2', level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'Madhyamik PYQ', q: tr('A ও B-এর মূলধনের অনুপাত 3 : 2। লাভের 5% দান করার পর B ₹798 পেলে মোট লাভ কত?', 'Ratio of capitals A:B = 3:2. After donating 5% of profit, B gets ₹798. Find total profit.'), ans: '₹2,100', chain: '95% × (2/5) × P = 798', shortcut: tr('শর্টকাট: B-এর অংশ = 95% × 40% = 38%। 38% = 798 ⇒ 100% = ₹2,100।', 'Shortcut: 38% of profit = 798 ⇒ 100% = ₹2,100.'), steps: ['ধরি মোট লাভ x। (95x/100) × (2/5) = 798', 'x = (798 × 500) / 190 = <b>₹2,100</b>']}
  ],
  quad: [
    {id:'quad1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('x² − 7x + 12 = 0 সমীকরণের মূলদ্বয়ের যোগফল ও গুণফল কত?', 'Find sum and product of roots of x² − 7x + 12 = 0.'), ans: 'যোগফল 7, গুণফল 12', chain: 'α + β = −b/a , αβ = c/a', shortcut: tr('শর্টকাট: a = 1 থাকায় −b = 7 এবং c = 12।', 'Shortcut: When a = 1, sum = 7 and product = 12.'), steps: ['α + β = −(−7)/1 = 7', 'αβ = 12/1 = <b>12</b>']},
    {id:'quad2', level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'Madhyamik PYQ', q: tr('2x² − 7x + 3 = 0 সমীকরণের মূল α, β হলে 1/α + 1/β কত?', 'If α, β are roots of 2x² − 7x + 3 = 0, find 1/α + 1/β.'), ans: '7/3', chain: '1/α + 1/β = −b / c', shortcut: tr('শর্টকাট: সরাসরি −b/c সূত্র বসাও ⇒ 7/3।', 'Shortcut: Directly use −b/c ⇒ 7/3.'), steps: ['α + β = 7/2, αβ = 3/2', '(7/2) / (3/2) = <b>7/3</b>']},
    {id:'quad3', level: tr('৯০+ সাজেশন ২০২৭', '2027 90+ Suggestion'), pyq: 'WBBSE 2027', q: tr('ax² + bx + c = 0 (a > 0)-এর বীজ দুটি সমান কিন্তু বিপরীত চিহ্নযুক্ত হওয়ার শর্ত কী?', 'Condition for roots of ax² + bx + c = 0 (a > 0) to be equal and opposite in sign?'), ans: 'b = 0, c < 0', chain: 'α + (−α) = 0 ⇒ b = 0; −α² = c/a < 0 ⇒ c < 0', shortcut: tr('শর্টকাট: বিপরীত চিহ্ন ⇒ b = 0, এবং বাস্তব বীজের জন্য a ও c বিপরীত চিহ্নের।', 'Shortcut: Opposite roots ⇒ b = 0 and a, c have opposite signs.'), steps: ['সমষ্টি = −b/a = 0 ⇒ b = 0', 'গুণফল = −α² = c/a < 0; যেহেতু a > 0, তাই <b>c < 0</b>']}
  ],
  sim: [
    {id:'sim1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('ΔABC-তে PQ ∥ BC, AP = 4 সেমি, QC = 9 সেমি এবং PB = AQ হলে PB কত?', 'In ΔABC, PQ ∥ BC, AP = 4 cm, QC = 9 cm, PB = AQ. Find PB.'), ans: '6 সেমি', chain: 'AP / PB = AQ / QC', shortcut: tr('শর্টকাট: PB = √(AP × QC) = √(4 × 9) = 6 সেমি।', 'Shortcut: PB = √(4 × 9) = 6 cm.'), steps: ['4 / PB = PB / 9 ⇒ PB² = 36', 'PB = <b>6 সেমি</b>']},
    {id:'sim2', level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'Madhyamik PYQ', q: tr('দুটি সদৃশ ত্রিভুজের পরিসীমা 27 সেমি ও 16 সেমি। প্রথমটির একটি বাহু 9 সেমি হলে দ্বিতীয়টির অনুরূপ বাহু কত?', 'Perimeters of two similar triangles are 27 cm and 16 cm. If one side of first is 9 cm, find corresponding side.'), ans: '5⅓ সেমি', chain: 'পরিসীমার অনুপাত = অনুরূপ বাহুর অনুপাত', shortcut: tr('শর্টকাট: 27/16 = 9/x ⇒ x = 16/3 = 5⅓ সেমি।', 'Shortcut: 27:16 = 9:x ⇒ x = 16/3 cm.'), steps: ['27 / 16 = 9 / x', 'x = (9 × 16) / 27 = <b>16/3 = 5⅓ সেমি</b>']}
  ],
  circle: [
    {id:'cir1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('O কেন্দ্রীয় বৃত্তে AB ব্যাস ও AC জ্যা কেন্দ্রে 60° কোণ করলে ∠OCB কত?', 'AB is diameter, chord AC subtends 60° at centre O. Find ∠OCB.'), ans: '30°', chain: '∠BOC = 180° − 60°; OB = OC', shortcut: tr('শর্টকাট: ∠OCB = ∠AOC / 2 = 60° / 2 = 30°।', 'Shortcut: ∠OCB = ∠AOC / 2 = 30°.'), steps: ['∠BOC = 180° − 60° = 120°', 'ΔOBC সমদ্বিবাহু ⇒ ∠OCB = (180° − 120°)/2 = <b>30°</b>']},
    {id:'cir2', level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'Madhyamik PYQ', q: tr('বৃত্তস্থ চতুর্ভুজ ABCD-তে BC-কে E পর্যন্ত বাড়ানো হলো। ∠DCE = 96° হলে ∠BOD কত?', 'In cyclic quad ABCD, BC is extended to E. If ∠DCE = 96°, find ∠BOD.'), ans: '168°', chain: '∠BAD = ∠DCE → ∠BCD = 180° − 96° → ∠BOD = 2∠BCD', shortcut: tr('শর্টকাট: ∠BOD = 2(180° − 96°) = 2 × 84° = 168°।', 'Shortcut: ∠BOD = 2(180° − 96°) = 168°.'), steps: ['∠BAD = ∠DCE = 96° ⇒ ∠BCD = 84°', 'কেন্দ্রস্থ ∠BOD = 2 × 84° = <b>168°</b>']}
  ],
  tangent: [
    {id:'tan1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('5 সেমি ও 7 সেমি ব্যাসের দুটি বৃত্ত অন্তঃস্পর্শ করলে কেন্দ্রদ্বয়ের দূরত্ব কত?', 'Two circles of diameters 5 cm & 7 cm touch internally. Find distance between centres.'), ans: '1 সেমি', chain: 'দূরত্ব = R − r', shortcut: tr('শর্টকাট: ব্যাসার্ধ 3.5 ও 2.5 ⇒ অন্তর = 1 সেমি।', 'Shortcut: Radii 3.5 and 2.5 ⇒ 3.5 − 2.5 = 1 cm.'), steps: ['R = 7/2 = 3.5 সেমি, r = 5/2 = 2.5 সেমি', 'দূরত্ব = 3.5 − 2.5 = <b>1 সেমি</b>']},
    {id:'tan2', level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'Madhyamik PYQ', q: tr('বহিঃস্থ P বিন্দু থেকে অঙ্কিত স্পর্শক PS ও PT; QS ∥ PT এবং ∠SPT = 80° হলে ∠QST কত?', 'Tangents PS, PT from P; chord QS ∥ PT, ∠SPT = 80°. Find ∠QST.'), ans: '50°', chain: 'PS = PT → ∠PTS → একান্তর ∠QST = ∠PTS', shortcut: tr('শর্টকাট: ∠QST = (180° − 80°) / 2 = 50°।', 'Shortcut: ∠QST = (180° − 80°)/2 = 50°.'), steps: ['ΔPST-এ PS = PT ⇒ ∠PTS = 50°', 'QS ∥ PT হওয়ায় একান্তর ∠QST = <b>50°</b>']}
  ],
  cons: [
    {id:'con1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('জ্যামিতিক পদ্ধতিতে √12 বা 2√3-এর মান নির্ণয়ে কোন দুটি রেখাংশের মধ্যসমানুপাতী নিতে হবে?', 'To find 2√3 geometrically, which two segment lengths give mean proportional √12?'), ans: '4 সেমি ও 3 সেমি (বা 6 ও 2 সেমি)', chain: 'N = a × b → ব্যাস = a + b', shortcut: tr('শর্টকাট: 2√3 = √12 = √(4 × 3), তাই 4 সেমি ও 3 সেমি নিলে মোট ব্যাস 7 সেমি।', 'Shortcut: 2√3 = √(4×3), use 4 cm and 3 cm segments.'), steps: ['12 = 4 × 3', '4 সেমি + 3 সেমি = 7 সেমি ব্যাসের অর্ধবৃত্ত এঁকে সংযোগস্থলে লম্ব = <b>√12 = 2√3</b>']},
    {id:'con2', level: tr('৯০+ সাজেশন ২০২৭', '2027 90+ Suggestion'), pyq: 'WBBSE 2027', q: tr('6 সেমি, 8 সেমি ও 10 সেমি বাহুবিশিষ্ট সমকোণী ত্রিভুজের পরিব্যাসার্ধ কত?', 'Find circumradius of a triangle with sides 6 cm, 8 cm, 10 cm.'), ans: '5 সেমি', chain: 'অতিভুজ / 2', shortcut: tr('শর্টকাট: 6² + 8² = 10² (সমকোণী), তাই পরিব্যাসার্ধ = 10 / 2 = 5 সেমি।', 'Shortcut: Right triangle ⇒ R = hypotenuse / 2 = 5 cm.'), steps: ['6² + 8² = 100 = 10²', 'পরিব্যাসার্ধ = 10 / 2 = <b>5 সেমি</b>']}
  ],
  trig: [
    {id:'trig1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('tan θ + cot θ = 2 হলে tan⁷θ + cot⁷θ-এর মান কত?', 'If tan θ + cot θ = 2, find tan⁷θ + cot⁷θ.'), ans: '2', chain: 'tan θ + 1/tan θ = 2 ⇒ tan θ = 1', shortcut: tr('শর্টকাট: tan θ + cot θ = 2 হলে যেকোনো ঘাত n-এর জন্য tanⁿθ + cotⁿθ = 2।', 'Shortcut: Whenever tan θ + cot θ = 2, tanⁿθ + cotⁿθ = 2.'), steps: ['(tan θ − 1)² = 0 ⇒ tan θ = 1, cot θ = 1', '1⁷ + 1⁷ = <b>2</b>']},
    {id:'trig2', level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'Madhyamik PYQ', q: tr('5·tan θ = 4 হলে (5·sin θ − 3·cos θ) / (5·sin θ + 2·cos θ) কত?', 'If 5·tan θ = 4, find (5·sin θ − 3·cos θ) / (5·sin θ + 2·cos θ).'), ans: '1/6', chain: 'cos θ দিয়ে ভাগ → (5 tan θ − 3)/(5 tan θ + 2)', shortcut: tr('শর্টকাট: 5·tan θ = 4 সরাসরি বসাও ⇒ (4 − 3)/(4 + 2) = 1/6।', 'Shortcut: Plug 5·tan θ = 4 directly ⇒ (4 − 3)/(4 + 2) = 1/6.'), steps: ['(4 − 3) / (4 + 2) = <b>1/6</b>']},
    {id:'trig3', level: tr('৯০+ সাজেশন ২০২৭', '2027 90+ Suggestion'), pyq: 'WBBSE 2027', q: tr('sin(θ + 30°) = cos 15° হলে cos 2θ-এর মান কত?', 'If sin(θ + 30°) = cos 15°, find cos 2θ.'), ans: '0', chain: 'cos 15° = sin 75° → θ = 45° → cos 90°', shortcut: tr('শর্টকাট: পূরক কোণ থেকে θ + 30° + 15° = 90° ⇒ θ = 45° ⇒ cos 90° = 0।', 'Shortcut: θ + 30° + 15° = 90° ⇒ θ = 45° ⇒ cos 90° = 0.'), steps: ['sin(θ + 30°) = sin(90° − 15°) = sin 75°', 'θ = 45° ⇒ cos 2θ = cos 90° = <b>0</b>']}
  ],
  hd: [
    {id:'hd1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('বাড়ির ছাদ থেকে ল্যাম্পপোস্টের চূড়া ও পাদবিন্দুর অবনতি কোণ 30° ও θ°। উচ্চতার অনুপাত 3 : 2 হলে θ কত?', 'Angles of depression of top & foot of lamppost are 30° & θ°. Height ratio 3:2. Find θ.'), ans: '60°', chain: 'd = (3x−2x)/tan30° = x√3 → tan θ = 3x / x√3 = √3', shortcut: tr('শর্টকাট: tan θ = 3 × tan 30° = 3 × (1/√3) = √3 ⇒ θ = 60°।', 'Shortcut: tan θ = 3 × tan 30° = √3 ⇒ θ = 60°.'), steps: ['tan 30° = x/d ⇒ d = x√3', 'tan θ = 3x / (x√3) = √3 ⇒ θ = <b>60°</b>']},
    {id:'hd2', level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'Madhyamik PYQ', q: tr('150 মিটার ব্যবধানে দুটি স্তম্ভের একটি অপরটির 3 গুণ। মধ্যবিন্দু থেকে শীর্ষের উন্নতি কোণ পূরক হলে ছোট স্তম্ভের উচ্চতা কত?', 'Two poles 150m apart; one is 3× taller. Angles from midpoint are complementary. Find shorter height.'), ans: '25√3 মিটার', chain: 'h₁ × h₂ = d² (পূরক কোণে মধ্যবিন্দু থেকে দূরত্ব d = 75)', shortcut: tr('শর্টকাট: পূরক কোণে h × 3h = 75² ⇒ h = 75 / √3 = 25√3 মিটার।', 'Shortcut: h·3h = 75² ⇒ h = 25√3 m.'), steps: ['tan θ = h/75, cot θ = 3h/75', 'গুণ করে 3h² = 75×75 ⇒ h = <b>25√3 মিটার</b>']}
  ],
  cuboid: [
    {id:'cub1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('আয়তঘনের দৈর্ঘ্য, প্রস্থ ও উচ্চতার অনুপাত 4 : 3 : 2 এবং সমগ্রতল 468 বর্গসেমি হলে আয়তন কত?', 'Cuboid sides ratio 4:3:2, TSA = 468 cm². Find volume.'), ans: '648 ঘনসেমি', chain: 'TSA = 52x² → x → V = 24x³', shortcut: tr('শর্টকাট: 52x² = 468 ⇒ x = 3 ⇒ V = 24 × 27 = 648 ঘনসেমি।', 'Shortcut: 52x² = 468 ⇒ x = 3 ⇒ V = 24×27 = 648 cm³.'), steps: ['52x² = 468 ⇒ x² = 9 ⇒ x = 3', 'বাহু 12, 9, 6 সেমি ⇒ আয়তন = <b>648 ঘনসেমি</b>']},
    {id:'cub2', level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'Madhyamik PYQ', q: tr('আয়তঘনের ধার সংখ্যা x ও তল সংখ্যা y হলে a-এর কোন সর্বনিম্ন মানের জন্য (x + y + a) পূর্ণবর্গ হবে?', 'If edges = x, faces = y of a cuboid, find least a so (x + y + a) is a perfect square.'), ans: '7', chain: 'x = 12, y = 6 → 18 + a = 25', shortcut: tr('শর্টকাট: 12 + 6 = 18; পরের পূর্ণবর্গ 25 ⇒ a = 25 − 18 = 7।', 'Shortcut: 12 + 6 = 18; next square 25 ⇒ a = 7.'), steps: ['ধার x = 12, তল y = 6 ⇒ x + y = 18', '18 + a = 25 ⇒ <b>a = 7</b>']}
  ],
  cyl: [
    {id:'cyl1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('দুটি চোঙের উচ্চতার অনুপাত 1 : 2 এবং ভূমির পরিধির অনুপাত 3 : 4 হলে আয়তনের অনুপাত কত?', 'Two cylinders have height ratio 1:2 and circumference ratio 3:4. Find volume ratio.'), ans: '9 : 32', chain: 'V₁/V₂ = (r₁/r₂)² × (h₁/h₂)', shortcut: tr('শর্টকাট: (3/4)² × (1/2) = 9/32।', 'Shortcut: (3/4)² × (1/2) = 9 : 32.'), steps: ['r₁:r₂ = 3:4', 'আয়তন অনুপাত = 3²×1 : 4²×2 = <b>9 : 32</b>']},
    {id:'cyl2', level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'Madhyamik PYQ', q: tr('20 সেমি উচ্চতার ফাঁপা চোঙের অন্তঃ ও বহিঃব্যাসার্ধ 4 ও 5 সেমি। গলিয়ে 20/3 সেমি উচ্চতার শঙ্কু বানালে ব্যাস কত?', 'Hollow cylinder (h=20, r=4, R=5) melted into cone (h=20/3). Find cone diameter.'), ans: '18 সেমি', chain: 'π(R²−r²)H = (1/3)πr₁²h', shortcut: tr('শর্টকাট: 9 × 20 = (1/3)r₁²(20/3) ⇒ r₁² = 81 ⇒ ব্যাস = 18 সেমি।', 'Shortcut: r₁² = 81 ⇒ r₁ = 9 ⇒ d = 18 cm.'), steps: ['আয়তন = π(25−16)×20 = 180π', '(1/3)πr₁²(20/3) = 180π ⇒ r₁ = 9 ⇒ ব্যাস = <b>18 সেমি</b>']}
  ],
  cone: [
    {id:'con_a1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('শঙ্কুর আয়তন V, ব্যাসার্ধ R ও উচ্চতা H হলে H-এর মান কত?', 'If cone volume is V, radius R, height H, express H.'), ans: '3V / (πR²)', chain: 'V = (1/3)πR²H', shortcut: tr('শর্টকাট: 3V কে πR² দিয়ে ভাগ করো।', 'Shortcut: H = 3V / (πR²).'), steps: ['V = (1/3)πR²H', 'H = <b>3V / (πR²)</b>']},
    {id:'con_a2', level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'Madhyamik PYQ', q: tr('লম্ব বৃত্তাকার শঙ্কুর বক্রতল 154√2 বর্গসেমি ও ব্যাসার্ধ 7 সেমি হলে শীর্ষকোণ কত?', 'Cone CSA = 154√2 cm², r = 7 cm. Find vertical angle.'), ans: '90°', chain: 'πrl = 154√2 → l = 7√2 → h = 7 → অর্ধশীর্ষকোণ 45°', shortcut: tr('শর্টকাট: h = r হলে অর্ধশীর্ষকোণ 45°, তাই শীর্ষকোণ 90°।', 'Shortcut: When h = r, semi-vertical angle = 45° ⇒ vertical angle = 90°.'), steps: ['(22/7)×7×l = 154√2 ⇒ l = 7√2', 'h = √(98−49) = 7 = r ⇒ শীর্ষকোণ = <b>90°</b>']}
  ],
  sph: [
    {id:'sph1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('একটি গোলকের ব্যাসার্ধ 50% বাড়ালে আয়তন শতকরা কত বাড়বে?', 'If sphere radius increases by 50%, find % increase in volume.'), ans: '237.5%', chain: '[(1.5)³ − 1] × 100%', shortcut: tr('শর্টকাট: (3/2)³ = 27/8 ⇒ (19/8)×100% = 237.5%।', 'Shortcut: (1.5³ − 1)×100% = 237.5%.'), steps: ['নতুন আয়তন = (3/2)³ = 27/8 গুণ', 'বৃদ্ধি = (19/8)×100% = <b>237.5%</b>']},
    {id:'sph2', level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'Madhyamik PYQ', q: tr('1 সেমি ও 6 সেমি ব্যাসার্ধের দুটি গোলক গলিয়ে 9 সেমি বহিঃব্যাসার্ধের ফাঁপা গোলক বানালে অন্তঃব্যাসার্ধ কত?', 'Solid spheres (r=1, 6 cm) melted into hollow sphere (R=9 cm). Find inner radius.'), ans: '8 সেমি', chain: 'R³ − r³ = r₁³ + r₂³', shortcut: tr('শর্টকাট: 9³ − r³ = 1³ + 6³ = 217 ⇒ r³ = 512 ⇒ r = 8 সেমি।', 'Shortcut: 729 − r³ = 217 ⇒ r³ = 512 ⇒ r = 8 cm.'), steps: ['729 − r³ = 1 + 216 = 217', 'r³ = 512 ⇒ r = <b>8 সেমি</b>']}
  ],
  mean: [
    {id:'st1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('6, 7, x, y, 16 সংখ্যাগুলির গড় 9 হলে x + y-এর মান কত?', 'If mean of 6, 7, x, y, 16 is 9, find x + y.'), ans: '16', chain: 'সমষ্টি = গড় × পদসংখ্যা', shortcut: tr('শর্টকাট: মোট সমষ্টি = 5×9 = 45; 45 − 29 = 16।', 'Shortcut: 45 − (6+7+16) = 16.'), steps: ['29 + x + y = 45', 'x + y = <b>16</b>']},
    {id:'st2', level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'Madhyamik PYQ', q: tr('গড় = 18 ও মধ্যমা = 20 হলে ভূয়িষ্ঠক (Mode) কত?', 'If Mean = 18 and Median = 20, find Mode.'), ans: '24', chain: 'Mode = 3·Median − 2·Mean', shortcut: tr('শর্টকাট: 3(20) − 2(18) = 24।', 'Shortcut: 3(20) − 2(18) = 24.'), steps: ['Mode = 3 × 20 − 2 × 18 = <b>24</b>']}
  ],
  median: [
    {id:'med1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('27, 31, 46, 52, x, y + 2, 71, 79, 85, 90 তথ্যের মধ্যমা 64 হলে x + y কত?', 'Median of 10 ordered terms (5th=x, 6th=y+2) is 64. Find x + y.'), ans: '126', chain: '(x + y + 2) / 2 = 64', shortcut: tr('শর্টকাট: মাঝের দুটি পদের সমষ্টি = 2×64 = 128 ⇒ x + y = 128 − 2 = 126।', 'Shortcut: 2×64 − 2 = 126.'), steps: ['(x + y + 2)/2 = 64 ⇒ x + y + 2 = 128', 'x + y = <b>126</b>']},
    {id:'med2', level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'Madhyamik PYQ', q: tr('প্রথম (2n + 1) সংখ্যক স্বাভাবিক সংখ্যার মধ্যমা (n + 103)/3 হলে n কত?', 'Median of first (2n+1) natural numbers is (n+103)/3. Find n.'), ans: '50', chain: 'n + 1 = (n + 103)/3', shortcut: tr('শর্টকাট: 3n + 3 = n + 103 ⇒ 2n = 100 ⇒ n = 50।', 'Shortcut: 2n = 100 ⇒ n = 50.'), steps: ['মধ্যমা = {(2n+1)+1}/2 = n + 1', '3(n+1) = n + 103 ⇒ <b>n = 50</b>']}
  ],
  mode: [
    {id:'mod1', level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'WBBSE 2027 Core', q: tr('5, 2, 4, 3, 5, 2, 5, 2, 5, 2 — তথ্যটির সংখ্যাগুরু মান নির্ণয়ের নিয়ম কী?', 'What is the mode of 5, 2, 4, 3, 5, 2, 5, 2, 5?'), ans: '5 (সর্বাধিক 4 বার)', chain: 'সর্বাধিক পরিসংখ্যাযুক্ত পদ', shortcut: tr('শর্টকাট: প্রতিটি পদের পুনরাবৃত্তি গুনে সবচেয়ে বেশিবার আসা মান নাও।', 'Shortcut: Count highest frequency item.'), steps: ['5 আছে 4 বার, 2 আছে 4 বার? (4টি হলে দ্বি-সংখ্যাগুরু; 2023 PYQ-এ 5 ছিল 4 বার ও 2 ছিল 3 বার ⇒ 5)']}
  ]
};

function getAllAdvanceItems() {
  const out = [];
  CHS.filter(c => c.f).forEach(c => {
    const list = ADV_BANK[c.id] || [
      {id:`${c.id}_b`, level: tr('মৌলিক (Basic)', 'Basic'), pyq: 'Chapter Core', q: tr(`${c.t} অধ্যায়ের মূল সূত্র ও এককের সম্পর্ক ব্যবহার করে প্রাথমিক মান নির্ণয় করো।`, `Apply core formula and unit relations in ${c.en} to solve fundamental problems.`), ans: tr('সূত্র অনুযায়ী নির্ণেয় মান', 'Exact formula result'), chain: tr('সূত্র চিহ্নিতকরণ → একক রূপান্তর → মান নির্ণয়', 'Identify formula → Convert units → Compute'), shortcut: tr('প্রথমে একক মিলিয়ে নিলে ক্যালকুলেশন ভুল কমে।', 'Matching units first avoids sign/scale mistakes.'), steps: [tr(`${c.t}-এর মূল সূত্র প্রয়োগ করো।`, `Apply the core formula for ${c.en}.`), tr('মান বসিয়ে সরল করো।', 'Substitute values and simplify.')]},
      {id:`${c.id}_a`, level: tr('অ্যাডভান্স PYQ', 'Advance PYQ'), pyq: 'High-Scorer PYQ', q: tr(`${c.t} থেকে সংযুক্ত PYQ প্রশ্ন: দুটি শর্ত বা একাধিক সূত্র যুক্ত করে অজানা মান বের করো।`, `Combined PYQ problem from ${c.en}: link two conditions or formulas to find the target.`), ans: tr('অ্যাডভান্স সমাধান মান', 'Advance PYQ answer'), chain: tr('শর্ত ১ → শর্ত ২ → যৌথ সমীকরণ/অনুপাত', 'Condition 1 → Condition 2 → Combined relation'), shortcut: tr('কমন রাশি (যেমন k বা অনুপাত) আগে কাটাকাটি করে নাও।', 'Cancel common factors/ratios before multiplying.'), steps: [tr('প্রদত্ত শর্ত থেকে সম্পর্ক তৈরি করো।', 'Formulate relations from given conditions.'), tr('শর্টকাট ধাপে চূড়ান্ত উত্তর বের করো।', 'Solve via shortcut chain.')]}
    ];
    list.forEach((item, idx) => out.push({...item, cid: c.id, cname: tr(c.t, c.en), icon: c.i, idx}));
  });
  return out;
}

/* ===== preferences ===== */
let fs = +store.get('fs') || 17;
const setFs = n => { fs = Math.min(24, Math.max(14, n)); document.documentElement.style.setProperty('--fs', fs + 'px'); store.set('fs', fs); };
const setTheme = t => { document.documentElement.dataset.theme = t; store.set('th', t); };
setFs(fs); setTheme(store.get('th') || 'light');
document.documentElement.lang = lang;

function shell(inner, crumb) {
  const navLinks = CHS.filter(c => c.f).map(c => `<a class="dlink ${Q.get('c') === c.id ? 'active' : ''}" href="chapter.html?c=${c.id}"><span>${c.i}</span> ${tr(c.t, c.en)}</a>`).join('');
  document.body.innerHTML = `<header class="top">
    <div class="top-left">
      <button class="menu-btn" id="mb" aria-label="${tr('মেনু খুলুন', 'Open menu')}" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
      <a class="brand" href="index.html">
        <span class="logo">∑</span>
        <span><b>${tr('মাধ্যমিক গণিত ২০২৭', 'Madhyamik Math 2027')}</b><small>${tr('WBBSE · Class 10', 'WBBSE · Class 10')}</small></span>
      </a>
    </div>
    <div class="tools">
      ${document.body.dataset.page !== 'index' ? `<button type="button" class="back-pill" id="backNavBtn" title="${tr('আগের ধাপে ফিরে যাও', 'Go Back')}">← ${tr('ফিরে যাও', 'Back')}</button>` : ''}
      <a class="home-pill ${document.body.dataset.page === 'index' ? 'active' : ''}" href="index.html">🏠 ${tr('হোম', 'Home')}</a>
      <a class="adv-pill ${document.body.dataset.page === 'advance' || document.body.dataset.page === 'advsol' ? 'active' : ''}" href="advance.html">🚀 90+</a>
      <a class="pyq-pill" href="pyq.html">📘 PYQ</a>
      <button class="lang-btn" id="lg" aria-label="Language">${lang === 'bn' ? 'EN' : 'বাং'}</button>
      <button id="fm" aria-label="Font smaller">A−</button>
      <button id="fp" aria-label="Font larger">A+</button>
      <button id="th" aria-label="Theme">🌓</button>
    </div>
  </header>
  <div class="drawer-backdrop" id="db"></div>
  <aside class="drawer" id="dr" aria-hidden="true">
    <div class="drawer-head">
      <b>${tr('নেভিগেশন মেনু', 'Navigation Menu')}</b>
      <button class="close-btn" id="cb" aria-label="Close">✕</button>
    </div>
    <a class="dlink home-main ${document.body.dataset.page === 'index' ? 'active' : ''}" href="index.html"><span>🏠</span> ${tr('হোম পেজ (Home)', ' Home Page')}</a>
    <a class="dlink pyq-main" href="pyq.html"><span>📘</span> ${tr('বিগত বছরের প্রশ্ন ও সমাধান (২০২৩–২০২৬)', 'Previous Year Papers & Solutions (2023–2026)')}</a>
    <a class="dlink adv-main ${document.body.dataset.page === 'advance' || document.body.dataset.page === 'advsol' ? 'active' : ''}" href="advance.html"><span>🚀</span> ${tr('অ্যাডভান্স PYQ ও শর্টকাট (600+/90+)', 'Advance PYQ & Shortcuts (600+/90+)')}</a>
    <div class="drawer-sec">${tr('সকল অধ্যায়', 'All Chapters')}</div>
    <div class="drawer-list">${navLinks}</div>
    <div class="drawer-sec">${tr('তথ্য ও নীতিমালা', 'Legal & Info')}</div>
    <a class="dlink" href="faq.html"><span>❓</span> ${tr('সাধারণ প্রশ্নোত্তর (FAQ)', 'FAQ')}</a>
    <a class="dlink" href="privacy.html"><span>🔒</span> ${tr('গোপনীয়তা নীতি (Privacy Policy)', 'Privacy Policy')}</a>
    <a class="dlink" href="terms.html"><span>📜</span> ${tr('শর্তাবলী ও ডিসক্লেইমার (Terms)', 'Terms & Disclaimer')}</a>
  </aside>
  <main>${crumb ? `<nav class="crumb"><button type="button" class="crumb-back" onclick="history.length>1&&document.referrer?history.back():location.href='index.html'">← ${tr('ফিরে যাও','Back')}</button> <span>›</span> ${crumb}</nav>` : ''}${inner}</main>
  <footer class="site-footer">
    <div class="ft-grid">
      <div class="ft-col">
        <h3>∑ ${tr('মাধ্যমিক গণিত ২০২৭', 'Madhyamik Math 2027')}</h3>
        <p>${tr('দশম শ্রেণির শিক্ষার্থীদের জন্য অধ্যায়ভিত্তিক সূত্র, ইন্টারঅ্যাক্টিভ গ্রাফ এবং ২০২৩–২০২৬ বোর্ড প্রশ্নপত্রের সম্পূর্ণ সমাধান।', 'Structured Class 10 formulas, interactive visuals, and 2023–2026 board solutions.')}</p>
      </div>
      <div class="ft-col">
        <h3>${tr('দ্রুত লিংক', 'Quick Links')}</h3>
        <ul class="ft-list">
          <li><a href="index.html">${tr('হোম পেজ (Home)', 'Home Page')}</a></li>
          <li><a href="advance.html">${tr('অ্যাডভান্স 90+ ল্যাব', 'Advance 90+ Lab')}</a></li>
          <li><a href="pyq.html">${tr('বিগত বছরের প্রশ্ন (PYQ)', 'Previous Year Papers')}</a></li>
          <li><a href="faq.html">${tr('সাধারণ প্রশ্নোত্তর (FAQ)', 'FAQ')}</a></li>
        </ul>
      </div>
      <div class="ft-col">
        <h3>${tr('আইনি তথ্য ও নীতিমালা', 'Legal & Policies')}</h3>
        <ul class="ft-list">
          <li><a href="privacy.html">${tr('গোপনীয়তা নীতি (Privacy Policy)', 'Privacy Policy')}</a></li>
          <li><a href="terms.html">${tr('শর্তাবলী ও ডিসক্লেইমার (Terms)', 'Terms & Disclaimer')}</a></li>
        </ul>
      </div>
    </div>
    <div class="ft-bottom">
      <span>© ২০২৭ মাধ্যমিক গণিত · ${tr('স্বাধীন শিক্ষামূলক উদ্যোগ (WBBSE অনুমোদিত নয়)', 'Independent Educational Resource (Not affiliated with WBBSE)')}</span>
      <div class="ft-bottom-links">
        <a href="faq.html">FAQ</a>
        <a href="privacy.html">Privacy Policy</a>
        <a href="terms.html">Terms &amp; Conditions</a>
      </div>
    </div>
  </footer>
  <button type="button" class="scroll-top-btn" id="scrollTopBtn" aria-label="${tr('উপরে ফিরে যান', 'Back to Top')}" title="${tr('উপরে ফিরে যান', 'Back to Top')}">↑</button>
  <button type="button" class="fb-float-btn" id="fbFloatBtn" aria-label="Feedback">💬 <span>${tr('মতামত', 'Feedback')}</span></button>
  <div class="fb-backdrop" id="fbModalBg" aria-hidden="true">
    <div class="fb-modal" role="dialog" aria-modal="true" aria-labelledby="fbModalTitle">
      <div class="fb-mhead">
        <h3 id="fbModalTitle">${tr('ওয়েবসাইট উন্নত করতে সাহায্য করুন', 'Help us improve this site')}</h3>
        <button type="button" class="fb-mclose" id="fbModalClose" aria-label="Close">✕</button>
      </div>
      <div class="fb-tabs" id="fbTabs">
        <button type="button" class="fb-tab on" data-k="feature">${tr('নতুন ফিচার', 'Feature Request')}</button>
        <button type="button" class="fb-tab" data-k="feedback">${tr('মতামত', 'Feedback')}</button>
        <button type="button" class="fb-tab" data-k="issue">${tr('সমস্যা জানান', 'Report Issue')}</button>
      </div>
      <form id="fbForm">
        <div class="fb-field" id="fbTitleWrap">
          <label id="fbTitleLbl" for="fbTitleInp">${tr('কী যোগ করলে ভালো হয়?', 'What should we build?')}</label>
          <input type="text" id="fbTitleInp" maxlength="120" placeholder="${tr('যেমন: অধ্যায়ের PDF ডাউনলোড বাটন', 'e.g. Dark mode or PDF export')}">
        </div>
        <div class="fb-field">
          <label id="fbDescLbl" for="fbDescInp">${tr('বিস্তারিত লিখুন', 'Describe your request')}</label>
          <textarea id="fbDescInp" maxlength="2000" required placeholder="${tr('বিস্তারিত এখানে লিখুন...', 'Write details here...')}"></textarea>
          <div class="fb-cnt" id="fbCnt">0/2000</div>
        </div>
        <div class="fb-field" id="fbShotWrap" style="display:none">
          <label>${tr('স্ক্রিনশট (ঐচ্ছিক)', 'Screenshot (optional)')}</label>
          <label class="fb-shot" for="fbShotInp">📎 <span id="fbShotName">${tr('স্ক্রিনশট বেছে নিন', 'Attach a screenshot')}</span></label>
          <input type="file" id="fbShotInp" accept="image/*" style="display:none">
        </div>
        <div class="fb-field">
          <label for="fbMailInp">${tr('ইমেইল (উত্তর পাওয়ার জন্য, ঐচ্ছিক)', 'Email (optional, for follow-up)')}</label>
          <input type="email" id="fbMailInp" placeholder="you@example.com">
        </div>
        <button type="submit" class="fb-send">${tr('পাঠান (Send)', 'Send')}</button>
      </form>
    </div>
  </div>
  <div class="fb-toast" id="fbToast"></div>`;

  try { localStorage.removeItem('site_reviews'); localStorage.removeItem('site_reviewer_id'); } catch (e) {}

  const stBtn = $('#scrollTopBtn');
  if (stBtn) stBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  if (!window._navScrollBound) {
    window._navScrollBound = true;
    let lastY = window.pageYOffset || document.documentElement.scrollTop || 0;
    const onGlobalScroll = () => {
      const y = window.pageYOffset || document.documentElement.scrollTop || 0;
      const btn = $('#scrollTopBtn'), topEl = $('header.top'), dr = $('#dr');
      if (btn) btn.classList.toggle('show', y > 240);
      if (topEl) {
        const drOpen = dr && dr.classList.contains('open');
        if (y <= 60 || y < lastY - 2 || drOpen) topEl.classList.remove('nav-hide');
        else if (y > lastY + 6) topEl.classList.add('nav-hide');
      }
      lastY = y < 0 ? 0 : y;
    };
    window.addEventListener('scroll', onGlobalScroll, { passive: true });
  }


  /* Floating Feedback Modal + Formspree/Web3Forms Endpoint Hook */
  const FEEDBACK_ENDPOINT = ''; // Paste your Formspree or Web3Forms endpoint URL here when live to get email + screenshot notifications
  const fbBtn = $('#fbFloatBtn'), fbBg = $('#fbModalBg'), fbClose = $('#fbModalClose'), fbToast = $('#fbToast');
  let fbKind = 'feature';
  const showFbToast = msg => {
    if (!fbToast) return;
    fbToast.textContent = msg; fbToast.classList.add('show');
    clearTimeout(fbToast._t);
    fbToast._t = setTimeout(() => fbToast.classList.remove('show'), 3200);
  };
  if (fbBtn && fbBg) {
    const setOpen = o => { fbBg.classList.toggle('open', o); fbBg.setAttribute('aria-hidden', !o); };
    fbBtn.onclick = () => setOpen(true);
    fbClose.onclick = () => setOpen(false);
    fbBg.onclick = e => { if (e.target === fbBg) setOpen(false); };
    $$('#fbTabs .fb-tab').forEach(t => t.onclick = () => {
      $$('#fbTabs .fb-tab').forEach(x => x.classList.remove('on')); t.classList.add('on');
      fbKind = t.dataset.k;
      $('#fbTitleWrap').style.display = fbKind === 'feedback' ? 'none' : 'block';
      $('#fbShotWrap').style.display = fbKind === 'issue' ? 'block' : 'none';
      $('#fbTitleLbl').textContent = fbKind === 'issue' ? tr('সমস্যাটি কী?', "What's broken?") : tr('কী যোগ করলে ভালো হয়?', 'What should we build?');
      $('#fbTitleInp').placeholder = fbKind === 'issue' ? tr('যেমন: বাটন কাজ করছে না', 'e.g. Button not responding') : tr('যেমন: অধ্যায়ের PDF ডাউনলোড বাটন', 'e.g. Chapter PDF export');
      $('#fbDescLbl').textContent = fbKind === 'issue' ? tr('কী হয়েছে ও কী আশা করেছিলেন?', 'What happened?') : fbKind === 'feedback' ? tr('আপনার মতামত লিখুন', 'Anything on your mind') : tr('বিস্তারিত লিখুন', 'Describe your request');
    });
    $('#fbDescInp').oninput = () => { $('#fbCnt').textContent = `${$('#fbDescInp').value.length}/2000`; };
    $('#fbShotInp').onchange = e => {
      const f = e.target.files && e.target.files[0];
      $('#fbShotName').textContent = f ? f.name : tr('স্ক্রিনশট বেছে নিন', 'Attach a screenshot');
    };
    $('#fbForm').onsubmit = e => {
      e.preventDefault();
      if (FEEDBACK_ENDPOINT) {
        const fd = new FormData();
        fd.append('type', fbKind);
        fd.append('title', $('#fbTitleInp').value.trim());
        fd.append('message', $('#fbDescInp').value.trim());
        fd.append('email', $('#fbMailInp').value.trim());
        if ($('#fbShotInp').files[0]) fd.append('screenshot', $('#fbShotInp').files[0]);
        fetch(FEEDBACK_ENDPOINT, { method: 'POST', body: fd }).catch(() => {});
      }
      $('#fbForm').reset(); $('#fbCnt').textContent = '0/2000';
      $('#fbShotName').textContent = tr('স্ক্রিনশট বেছে নিন', 'Attach a screenshot');
      setOpen(false);
      showFbToast(tr('ধন্যবাদ! আপনার মতামত গ্রহণ করা হয়েছে।', 'Thank you for your reply!'));
    };
  }

  const bBtn = $('#backNavBtn');
  if (bBtn) {
    bBtn.onclick = () => {
      if (history.length > 1 && document.referrer) { history.back(); return; }
      const pg = document.body.dataset.page, cid = Q.get('c');
      if (pg === 'solution' && cid) location.href = 'chapter.html?c=' + cid;
      else if (pg === 'advsol') location.href = 'advance.html' + (cid ? '?ch=' + cid : '');
      else location.href = 'index.html';
    };
  }
  $('#lg').onclick = () => setLang(lang === 'bn' ? 'en' : 'bn');
  $('#fm').onclick = () => setFs(fs - 1);
  $('#fp').onclick = () => setFs(fs + 1);
  $('#th').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

  const toggleMenu = open => {
    $('#mb').classList.toggle('open', open);
    $('#mb').setAttribute('aria-expanded', open);
    $('#dr').classList.toggle('open', open);
    $('#dr').setAttribute('aria-hidden', !open);
    $('#db').classList.toggle('open', open);
  };
  $('#mb').onclick = () => toggleMenu(!$('#dr').classList.contains('open'));
  $('#cb').onclick = () => toggleMenu(false);
  $('#db').onclick = () => toggleMenu(false);
}

function load(f, cb) {
  if (f === 'builtin') return cb();
  const s = document.createElement('script');
  s.src = `ch_${f}.js`;
  s.onload = cb;
  s.onerror = () => shell(`<p class="qc">${tr('ফাইল পাওয়া যায়নি।', 'File not found.')}</p>`, `<a href="index.html">← ${tr('হোম', 'Home')}</a>`);
  document.head.append(s);
}

/* ===== animated diagrams ===== */
const SV = (vb, inner, cap) => `<svg viewBox="0 0 ${vb}" role="img">${inner}</svg>${cap ? `<p class="cap">${cap}</p>` : ''}`;
/* ===== 18 Interactive Chapter Visual Labs (DIAG + INIT) ===== */
DIAG.si = () => `<div class="vis-tabs" id="siTabs">
  <button type="button" class="vis-tab on" data-p="5000" data-r="6" data-t="4">${tr('ব্যাংক ৬%', 'Bank 6%')}</button>
  <button type="button" class="vis-tab" data-p="10000" data-r="8" data-t="5">${tr('সঞ্চয় ৮%', 'Savings 8%')}</button>
  <button type="button" class="vis-tab" data-p="12000" data-r="10" data-t="3">${tr('ঋণ ১০%', 'Loan 10%')}</button>
</div>
<svg viewBox="0 0 300 185" role="img" id="siSvg"></svg>
<div class="vis-ctrl">
  <label>${tr('আসল P', 'Principal P')}: <b id="siPv">₹10,000</b><input id="siP" type="range" min="2000" max="20000" step="1000" value="5000"></label>
  <label>${tr('সুদের হার r', 'Rate r')}: <b id="siRv">6%</b><input id="siR" type="range" min="2" max="15" step="1" value="6"></label>
  <label>${tr('সময় t', 'Time t')}: <b id="siTv">4</b> ${tr('বছর', 'yrs')}<input id="siT" type="range" min="1" max="10" step="1" value="4"></label>
</div>
<div class="trv" id="siOut"></div>
<p class="cap">${tr('সরল সুদে প্রতি বছর একই হারে সরলরেখায় সুদ বাড়ে।', 'Simple Interest grows linearly at a constant amount each year.')}</p>`;

INIT.si = () => {
  const upd = () => {
    const P = +$('#siP').value, R = +$('#siR').value, T = +$('#siT').value;
    const I = P * R * T / 100, A = P + I;
    $('#siPv').textContent = inr(P); $('#siRv').textContent = R + '%'; $('#siTv').textContent = T;
    const maxA = 20000 * (1 + 0.15 * 10);
    const X = t => 34 + (t / 10) * 246, Y = v => 158 - ((v - 1000) / maxA) * 132;
    let pts = '', dots = '';
    for (let t = 0; t <= T; t++) {
      const y = Y(P + (P * R * t) / 100);
      pts += (t ? 'L' : 'M') + X(t).toFixed(1) + ' ' + y.toFixed(1);
      dots += `<circle cx="${X(t).toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="#10b981"/>`;
    }
    const yP = Y(P);
    $('#siSvg').innerHTML = `<path d="M34 158H285M34 18V158" class="ax"/>
      <line x1="34" y1="${yP.toFixed(1)}" x2="280" y2="${yP.toFixed(1)}" stroke="var(--mute)" stroke-dasharray="4 3" stroke-width="1.2"/>
      <path d="${pts}" fill="none" stroke="#10b981" stroke-width="3"/>${dots}
      <text x="160" y="176" class="tx">${tr('সময় (বছর)', 'Time (years)')}</text>
      <text x="64" y="${Math.max(16, yP - 6).toFixed(1)}" class="tx" style="font-size:9px">P = ${inr(P)}</text>`;
    $('#siOut').innerHTML = `<span>I = ${inr(I)}</span><span>A = ${inr(A)}</span><span>${tr('বার্ষিক সুদ', 'Per Yr')} = ${inr(P * R / 100)}</span>`;
  };
  $$('#siTabs .vis-tab').forEach(b => b.onclick = () => {
    $$('#siTabs .vis-tab').forEach(x => x.classList.remove('on')); b.classList.add('on');
    $('#siP').value = b.dataset.p; $('#siR').value = b.dataset.r; $('#siT').value = b.dataset.t; upd();
  });
  ['#siP', '#siR', '#siT'].forEach(s => $(s).oninput = upd);
  upd();
};

DIAG.ci = () => `<div class="vis-tabs" id="ciTabs">
  <button type="button" class="vis-tab on" data-m="1">${tr('বার্ষিক বৃদ্ধি', 'Annual')}</button>
  <button type="button" class="vis-tab" data-m="2">${tr('অর্ধবার্ষিক', 'Half-Yearly')}</button>
  <button type="button" class="vis-tab" data-m="4">${tr('ত্রৈমাসিক', 'Quarterly')}</button>
  <button type="button" class="vis-tab" data-m="-1">${tr('সমহার হ্রাস', 'Depreciation')}</button>
</div>
<svg viewBox="0 0 300 185" role="img" id="ciSvg"></svg>
<div class="vis-ctrl">
  <label>${tr('আসল P', 'Principal P')}: <b id="ciPv">₹10,000</b><input id="ciP" type="range" min="2000" max="25000" step="1000" value="10000"></label>
  <label>${tr('হার r', 'Rate r')}: <b id="ciRv">10%</b><input id="ciR" type="range" min="4" max="20" step="2" value="10"></label>
  <label>${tr('সময় n', 'Years n')}: <b id="ciNv">5</b> ${tr('বছর', 'yrs')}<input id="ciN" type="range" min="1" max="8" step="1" value="5"></label>
</div>
<div class="trv" id="ciOut"></div>
<p class="cap">${tr('চক্রবৃদ্ধি সুদে সুদ আসলের সাথে যোগ হয় বলে বক্ররেখা দ্রুত ওপরে ওঠে (বা হ্রাসে নিচে নামে)।', 'Compound growth curves upward faster than linear Simple Interest.')}</p>`;

INIT.ci = () => {
  let mode = 1;
  const upd = () => {
    const P = +$('#ciP').value, R = +$('#ciR').value, N = +$('#ciN').value;
    $('#ciPv').textContent = inr(P); $('#ciRv').textContent = R + '%'; $('#ciNv').textContent = N;
    const calcA = t => mode < 0 ? P * Math.pow(1 - R / 100, t) : P * Math.pow(1 + (R / mode) / 100, mode * t);
    const A = calcA(N), SI = P * R * N / 100, A_si = P + SI;
    const vals = [];
    for (let t = 0; t <= N; t++) vals.push(calcA(t), P + P * R * t / 100);
    const mn = Math.min(...vals) * 0.9, mx = Math.max(...vals) * 1.06;
    const X = t => 34 + (t / N) * 246, Y = v => 158 - ((v - mn) / Math.max(1, mx - mn)) * 130;
    let pCI = '', pSI = '';
    for (let t = 0; t <= N; t++) {
      pCI += (t ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(calcA(t)).toFixed(1);
      pSI += (t ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(P + P * R * t / 100).toFixed(1);
    }
    $('#ciSvg').innerHTML = `<path d="M34 158H285M34 18V158" class="ax"/>
      ${mode > 0 ? `<path d="${pSI}" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>` : ''}
      <path d="${pCI}" fill="none" stroke="${mode < 0 ? '#f472b6' : '#38bdf8'}" stroke-width="3"/>
      <text x="235" y="${Math.max(18, Y(A) - 8).toFixed(1)}" class="tx" style="font-size:9px">${mode < 0 ? tr('হ্রাস', 'Dep.') : 'C.I.'}</text>
      ${mode > 0 ? `<text x="235" y="${Math.min(152, Y(A_si) + 12).toFixed(1)}" class="tx" style="font-size:9px">S.I.</text>` : ''}
      <text x="160" y="176" class="tx">${tr('সময় (বছর)', 'Time (years)')}</text>`;
    $('#ciOut').innerHTML = mode < 0
      ? `<span>${tr('বর্তমান মান', 'Final')} = ${inr(A)}</span><span>${tr('মোট হ্রাস', 'Loss')} = ${inr(P - A)}</span>`
      : `<span>A = ${inr(A)}</span><span>C.I. = ${inr(A - P)}</span><span>C.I.−S.I. = ${inr(A - A_si)}</span>`;
  };
  $$('#ciTabs .vis-tab').forEach(b => b.onclick = () => {
    $$('#ciTabs .vis-tab').forEach(x => x.classList.remove('on')); b.classList.add('on');
    mode = +b.dataset.m; upd();
  });
  ['#ciP', '#ciR', '#ciN'].forEach(s => $(s).oninput = upd);
  upd();
};

DIAG.ratio = () => `<div class="vis-tabs" id="ratTabs">
  <button type="button" class="vis-tab on" data-m="sim">${tr('সরল অনুপাত a : b', 'Simple a : b')}</button>
  <button type="button" class="vis-tab" data-m="mean">${tr('ক্রমিক সমানুপাত b²=ac', 'Mean Prop. b²=ac')}</button>
</div>
<svg viewBox="0 0 300 155" role="img" id="ratSvg"></svg>
<div class="vis-ctrl">
  <label>a = <b id="ratAv">4</b><input id="ratA" type="range" min="1" max="16" value="4"></label>
  <label>b = <b id="ratBv">9</b><input id="ratB" type="range" min="1" max="16" value="9"></label>
</div>
<div class="trv" id="ratOut"></div>
<p class="cap">${tr('স্লাইডার ঘুরিয়ে অনুপাতের লঘিষ্ঠ রূপ ও মধ্যসমানুপাতী দেখো।', 'Adjust a and b to see simplified ratio and mean proportional.')}</p>`;

INIT.ratio = () => {
  let mode = 'sim';
  const upd = () => {
    const a = +$('#ratA').value, b = +$('#ratB').value, g = gcd(a, b);
    $('#ratAv').textContent = a; $('#ratBv').textContent = b;
    const wA = (a / (a + b)) * 240, wB = (b / (a + b)) * 240;
    const meanP = Math.sqrt(a * b);
    if (mode === 'sim') {
      $('#ratSvg').innerHTML = `<rect x="30" y="34" width="${wA.toFixed(1)}" height="28" rx="6" fill="#38bdf8"/>
        <rect x="${(30 + wA).toFixed(1)}" y="34" width="${wB.toFixed(1)}" height="28" rx="6" fill="#a78bfa"/>
        <text x="${(30 + wA / 2).toFixed(1)}" y="52" class="tx">a=${a}</text>
        <text x="${(30 + wA + wB / 2).toFixed(1)}" y="52" class="tx">b=${b}</text>
        <rect x="30" y="88" width="${(a / Math.max(a, b)) * 220}" height="18" rx="4" fill="#10b981"/>
        <rect x="30" y="114" width="${(b / Math.max(a, b)) * 220}" height="18" rx="4" fill="#f59e0b"/>`;
      $('#ratOut').innerHTML = `<span>${a} : ${b} = ${a / g} : ${b / g}</span><span>${tr('মোট অংশ', 'Sum')} = ${a + b}</span><span>a/b = ${(a / b).toFixed(2)}</span>`;
    } else {
      $('#ratSvg').innerHTML = `<rect x="30" y="30" width="${a * 12}" height="24" rx="5" fill="#38bdf8"/>
        <rect x="30" y="64" width="${meanP * 12}" height="24" rx="5" fill="#10b981"/>
        <rect x="30" y="98" width="${b * 12}" height="24" rx="5" fill="#a78bfa"/>
        <text x="150" y="46" class="tx">a = ${a}</text>
        <text x="150" y="80" class="tx">√(ab) = ${meanP.toFixed(2)}</text>
        <text x="150" y="114" class="tx">c = ${b}</text>`;
      $('#ratOut').innerHTML = `<span>b = √(${a}×${b}) = ${meanP.toFixed(2)}</span><span>b² = ${a * b}</span>`;
    }
  };
  $$('#ratTabs .vis-tab').forEach(b => b.onclick = () => { $$('#ratTabs .vis-tab').forEach(x => x.classList.remove('on')); b.classList.add('on'); mode = b.dataset.m; upd(); });
  ['#ratA', '#ratB'].forEach(s => $(s).oninput = upd); upd();
};

DIAG.part = () => `<div class="vis-tabs" id="partTabs">
  <button type="button" class="vis-tab on" data-m="sim">${tr('সরল অংশীদারি (সমান সময়)', 'Simple (Equal Time)')}</button>
  <button type="button" class="vis-tab" data-m="mix">${tr('মিশ্র অংশীদারি (ভিন্ন সময়)', 'Compound (Diff Time)')}</button>
</div>
<svg viewBox="0 0 300 165" role="img" id="partSvg"></svg>
<div class="vis-ctrl">
  <label>${tr('A-এর মূলধন', 'A Capital')}: <b id="pC1v">₹6,000</b><input id="pC1" type="range" min="2000" max="20000" step="1000" value="6000"></label>
  <label>${tr('B-এর মূলধন', 'B Capital')}: <b id="pC2v">₹9,000</b><input id="pC2" type="range" min="2000" max="20000" step="1000" value="9000"></label>
  <label id="pT1w">${tr('A-এর সময়', 'A Months')}: <b id="pT1v">12</b><input id="pT1" type="range" min="3" max="12" value="12"></label>
  <label id="pT2w">${tr('B-এর সময়', 'B Months')}: <b id="pT2v">8</b><input id="pT2" type="range" min="3" max="12" value="8"></label>
</div>
<div class="trv" id="partOut"></div>
<p class="cap">${tr('মোট লাভ ₹15,000 ধরলে মূলধন ও সময়ের অনুপাতে লভ্যাংশ বণ্টন।', 'Profit split of ₹15,000 by capital × time ratio.')}</p>`;

INIT.part = () => {
  let mix = false;
  const upd = () => {
    const c1 = +$('#pC1').value, c2 = +$('#pC2').value;
    const t1 = mix ? +$('#pT1').value : 12, t2 = mix ? +$('#pT2').value : 12;
    $('#pC1v').textContent = inr(c1); $('#pC2v').textContent = inr(c2);
    $('#pT1v').textContent = t1; $('#pT2v').textContent = t2;
    $('#pT1w').style.display = mix ? 'flex' : 'none'; $('#pT2w').style.display = mix ? 'flex' : 'none';
    const e1 = c1 * t1, e2 = c2 * t2, tot = e1 + e2, pA = e1 / tot, pB = e2 / tot;
    const ang = pA * 2 * Math.PI, r = 52, cx = 85, cy = 82;
    const x1 = cx + r * Math.sin(ang), y1 = cy - r * Math.cos(ang), lg = pA > 0.5 ? 1 : 0;
    $('#partSvg').innerHTML = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#a78bfa"/>
      <path d="M${cx} ${cy}L${cx} ${cy - r}A${r} ${r} 0 ${lg} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="#10b981"/>
      <rect x="160" y="45" width="115" height="22" rx="5" fill="#10b981"/><text x="217" y="60" class="tx">A: ${(pA * 100).toFixed(1)}%</text>
      <rect x="160" y="82" width="115" height="22" rx="5" fill="#a78bfa"/><text x="217" y="97" class="tx">B: ${(pB * 100).toFixed(1)}%</text>`;
    const g = gcd(e1, e2);
    $('#partOut').innerHTML = `<span>${tr('অনুপাত', 'Ratio')} = ${e1 / g}:${e2 / g}</span><span>A = ${inr(15000 * pA)}</span><span>B = ${inr(15000 * pB)}</span>`;
  };
  $$('#partTabs .vis-tab').forEach(b => b.onclick = () => { $$('#partTabs .vis-tab').forEach(x => x.classList.remove('on')); b.classList.add('on'); mix = b.dataset.m === 'mix'; upd(); });
  ['#pC1', '#pC2', '#pT1', '#pT2'].forEach(s => $(s).oninput = upd); upd();
};

DIAG.parab = () => `<div class="vis-tabs" id="qdTabs">
  <button type="button" class="vis-tab on" data-a="1" data-b="-5" data-c="6">D &gt; 0 (2 ${tr('মূল', 'Roots')})</button>
  <button type="button" class="vis-tab" data-a="1" data-b="-4" data-c="4">D = 0 (1 ${tr('স্পর্শ', 'Touch')})</button>
  <button type="button" class="vis-tab" data-a="1" data-b="-2" data-c="3">D &lt; 0 (${tr('বাস্তব মূল নেই', 'No Real')})</button>
</div>
<svg viewBox="0 0 300 185" role="img" id="qdSvg"></svg>
<div class="vis-ctrl">
  <label>a = <b id="qdAv">1</b><input id="qdA" type="range" min="1" max="3" value="1"></label>
  <label>b = <b id="qdBv">-5</b><input id="qdB" type="range" min="-8" max="8" value="-5"></label>
  <label>c = <b id="qdCv">6</b><input id="qdC" type="range" min="-6" max="8" value="6"></label>
</div>
<div class="trv" id="qdOut"></div>
<p class="cap">${tr('বক্ররেখা x-অক্ষকে যতবার কাটে বা ছোঁয়, বাস্তব মূলের সংখ্যাও ঠিক তত।', 'The number of x-axis crossings shows the number of real roots.')}</p>`;

INIT.parab = () => {
  const upd = () => {
    const a = +$('#qdA').value, b = +$('#qdB').value, c = +$('#qdC').value;
    $('#qdAv').textContent = a; $('#qdBv').textContent = b; $('#qdCv').textContent = c;
    const D = b * b - 4 * a * c;
    const X = x => 150 + x * 24, Y = y => 132 - y * 10;
    let d = '';
    for (let x = -5.5; x <= 5.51; x += 0.2) {
      const y = a * x * x + b * x + c;
      if (y >= -6 && y <= 14) d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1);
    }
    let pts = '';
    if (D >= 0) {
      const r1 = (-b - Math.sqrt(D)) / (2 * a), r2 = (-b + Math.sqrt(D)) / (2 * a);
      pts += `<circle cx="${X(r1).toFixed(1)}" cy="132" r="5" fill="#10b981"/><circle cx="${X(r2).toFixed(1)}" cy="132" r="5" fill="#10b981"/>`;
    }
    $('#qdSvg').innerHTML = `<path d="M12 132H288M150 12V172" class="ax"/>
      <path d="${d}" fill="none" stroke="#a78bfa" stroke-width="3"/>${pts}
      <text x="150" y="18" class="tx">y = ${a}x² ${b < 0 ? '− ' + Math.abs(b) : '+ ' + b}x ${c < 0 ? '− ' + Math.abs(c) : '+ ' + c}</text>`;
    const nat = D > 0 ? tr('২টি ভিন্ন বাস্তব মূল', '2 Real Roots') : D === 0 ? tr('২টি সমান মূল', 'Equal Roots') : tr('বাস্তব মূল নেই', 'No Real Roots');
    $('#qdOut').innerHTML = `<span>D = ${D}</span><span>${nat}</span>${D >= 0 ? `<span>x = ${((-b + Math.sqrt(D)) / (2 * a)).toFixed(2)}, ${((-b - Math.sqrt(D)) / (2 * a)).toFixed(2)}</span>` : ''}`;
  };
  $$('#qdTabs .vis-tab').forEach(btn => btn.onclick = () => {
    $$('#qdTabs .vis-tab').forEach(x => x.classList.remove('on')); btn.classList.add('on');
    $('#qdA').value = btn.dataset.a; $('#qdB').value = btn.dataset.b; $('#qdC').value = btn.dataset.c; upd();
  });
  ['#qdA', '#qdB', '#qdC'].forEach(s => $(s).oninput = upd); upd();
};

DIAG.sim = () => `<div class="vis-tabs" id="simTabs">
  <button type="button" class="vis-tab on" data-m="th">${tr('থ্যালেসের উপপাদ্য', 'Thales Theorem')}</button>
  <button type="button" class="vis-tab" data-m="py">${tr('পিথাগোরাস (a²+b²=c²)', 'Pythagoras')}</button>
</div>
<svg viewBox="0 0 300 185" role="img" id="simSvg"></svg>
<div class="vis-ctrl">
  <label id="simW1">${tr('DE-এর অবস্থান %', 'Position %')}: <b id="simKv">50%</b><input id="simK" type="range" min="25" max="80" value="50"></label>
  <label id="simW2" style="display:none">${tr('ভূমি a', 'Base a')}: <b id="simAv">6</b><input id="simA" type="range" min="3" max="12" value="6"></label>
  <label id="simW3" style="display:none">${tr('লম্ব b', 'Height b')}: <b id="simBv">8</b><input id="simB" type="range" min="4" max="12" value="8"></label>
</div>
<div class="trv" id="simOut"></div>
<p class="cap">${tr('সমান্তরাল রেখা DE বাহু দুটিকে সমান অনুপাতে ভাগ করে।', 'Parallel line DE divides sides in the same ratio.')}</p>`;

INIT.sim = () => {
  let mode = 'th';
  const upd = () => {
    if (mode === 'th') {
      const k = +$('#simK').value / 100; $('#simKv').textContent = Math.round(k * 100) + '%';
      const y = 20 + k * 145, xl = 150 - k * 105, xr = 150 + k * 105;
      $('#simSvg').innerHTML = `<path d="M150 20L45 165H255Z" fill="color-mix(in srgb,#a78bfa 14%,transparent)" stroke="#a78bfa" stroke-width="2.5"/>
        <line x1="${xl.toFixed(1)}" y1="${y.toFixed(1)}" x2="${xr.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#10b981" stroke-width="3"/>
        <text x="150" y="14" class="tx">A</text><text x="34" y="172" class="tx">B</text><text x="264" y="172" class="tx">C</text>
        <text x="${(xl - 12).toFixed(1)}" y="${y.toFixed(1)}" class="tx">D</text><text x="${(xr + 12).toFixed(1)}" y="${y.toFixed(1)}" class="tx">E</text>`;
      const r = (k / (1 - k)).toFixed(2);
      $('#simOut').innerHTML = `<span>AD/DB = ${r}</span><span>AE/EC = ${r}</span><span>DE ∥ BC</span>`;
    } else {
      const a = +$('#simA').value, b = +$('#simB').value, c = Math.hypot(a, b);
      $('#simAv').textContent = a; $('#simBv').textContent = b;
      const sc = 11, x0 = 70, y0 = 155;
      $('#simSvg').innerHTML = `<path d="M${x0} ${y0}L${x0 + a * sc} ${y0}L${x0} ${y0 - b * sc}Z" fill="color-mix(in srgb,#38bdf8 18%,transparent)" stroke="#38bdf8" stroke-width="2.5"/>
        <path d="M${x0} ${y0 - 12}H${x0 + 12}V${y0}" class="ax"/>
        <text x="${x0 + a * sc / 2}" y="${y0 + 16}" class="tx">a=${a}</text>
        <text x="${x0 - 18}" y="${y0 - b * sc / 2}" class="tx">b=${b}</text>
        <text x="${x0 + a * sc / 2 + 18}" y="${y0 - b * sc / 2 - 4}" class="tx">c=${c.toFixed(2)}</text>`;
      $('#simOut').innerHTML = `<span>a²+b² = ${a * a + b * b}</span><span>c = √${a * a + b * b} = ${c.toFixed(2)}</span>`;
    }
  };
  $$('#simTabs .vis-tab').forEach(b => b.onclick = () => {
    $$('#simTabs .vis-tab').forEach(x => x.classList.remove('on')); b.classList.add('on'); mode = b.dataset.m;
    $('#simW1').style.display = mode === 'th' ? 'flex' : 'none';
    $('#simW2').style.display = mode === 'py' ? 'flex' : 'none';
    $('#simW3').style.display = mode === 'py' ? 'flex' : 'none';
    upd();
  });
  ['#simK', '#simA', '#simB'].forEach(s => $(s).oninput = upd); upd();
};

DIAG.circle = () => `<div class="vis-tabs" id="cirTabs">
  <button type="button" class="vis-tab on" data-m="cen">${tr('কেন্দ্রস্থ কোণ = ২×বৃত্তস্থ', 'Central = 2×Inscribed')}</button>
  <button type="button" class="vis-tab" data-m="cyc">${tr('বৃত্তস্থ চতুর্ভুজ (১৮০°)', 'Cyclic Quad (180°)')}</button>
  <button type="button" class="vis-tab" data-m="semi">${tr('অর্ধবৃত্তস্থ কোণ ৯০°', 'Semicircle = 90°')}</button>
</div>
<svg viewBox="0 0 300 185" role="img" id="cirSvg"></svg>
<div class="vis-ctrl">
  <label>${tr('বৃত্তস্থ কোণ θ', 'Inscribed Angle θ')}: <b id="cirTv">40°</b><input id="cirT" type="range" min="20" max="75" value="40"></label>
</div>
<div class="trv" id="cirOut"></div>
<p class="cap">${tr('বৃত্তের কেন্দ্রস্থ ও বৃত্তস্থ কোণের সম্পর্ক স্লাইডার দিয়ে যাচাই করো।', 'Verify circle angle theorems interactively.')}</p>`;

INIT.circle = () => {
  let mode = 'cen';
  const upd = () => {
    const th = +$('#cirT').value; $('#cirTv').textContent = th + '°';
    const cx = 150, cy = 94, r = 68;
    if (mode === 'cen') {
      const a1 = (180 - th) * Math.PI / 180, a2 = th * Math.PI / 180;
      const Ax = cx - r * Math.cos(0.6), Ay = cy + r * Math.sin(0.6), Bx = cx + r * Math.cos(0.6), By = cy + r * Math.sin(0.6);
      const Cx = cx + r * Math.cos(-1.57 + (th - 45) * 0.02), Cy = cy + r * Math.sin(-1.57 + (th - 45) * 0.02);
      $('#cirSvg').innerHTML = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--line)" stroke-width="2"/>
        <path d="M${Ax.toFixed(1)} ${Ay.toFixed(1)}L${cx} ${cy}L${Bx.toFixed(1)} ${By.toFixed(1)}" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
        <path d="M${Ax.toFixed(1)} ${Ay.toFixed(1)}L${Cx.toFixed(1)} ${Cy.toFixed(1)}L${Bx.toFixed(1)} ${By.toFixed(1)}" fill="none" stroke="#10b981" stroke-width="2.5"/>
        <circle cx="${cx}" cy="${cy}" r="3.5" fill="#f59e0b"/><text x="${cx + 8}" y="${cy + 16}" class="tx">2θ=${2 * th}°</text><text x="${Cx.toFixed(1)}" y="${(Cy - 8).toFixed(1)}" class="tx">θ=${th}°</text>`;
      $('#cirOut').innerHTML = `<span>∠ACB = ${th}°</span><span>∠AOB = ${2 * th}°</span>`;
    } else if (mode === 'cyc') {
      const opp = 180 - th;
      $('#cirSvg').innerHTML = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--line)" stroke-width="2"/>
        <polygon points="150,26 212,72 184,152 94,132" fill="color-mix(in srgb,#a78bfa 16%,transparent)" stroke="#a78bfa" stroke-width="2.5"/>
        <text x="150" y="20" class="tx">A (${th}°)</text><text x="192" y="168" class="tx">C (${opp}°)</text>`;
      $('#cirOut').innerHTML = `<span>∠A = ${th}°</span><span>∠C = ${opp}°</span><span>∠A + ∠C = 180°</span>`;
    } else {
      const ang = (th * 1.6) * Math.PI / 180, Px = cx - r * Math.cos(ang), Py = cy - r * Math.sin(ang);
      $('#cirSvg').innerHTML = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--line)" stroke-width="2"/>
        <line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#38bdf8" stroke-width="2.5"/>
        <path d="M${cx - r} ${cy}L${Px.toFixed(1)} ${Py.toFixed(1)}L${cx + r} ${cy}" fill="none" stroke="#10b981" stroke-width="2.5"/>
        <text x="${Px.toFixed(1)}" y="${(Py - 8).toFixed(1)}" class="tx">90°</text>`;
      $('#cirOut').innerHTML = `<span>${tr('অর্ধবৃত্তস্থ কোণ', 'Angle')} = 90°</span><span>${tr('সর্বদা সমকোণ', 'Always Right Angle')}</span>`;
    }
  };
  $$('#cirTabs .vis-tab').forEach(b => b.onclick = () => { $$('#cirTabs .vis-tab').forEach(x => x.classList.remove('on')); b.classList.add('on'); mode = b.dataset.m; upd(); });
  $('#cirT').oninput = upd; upd();
};

DIAG.tangent = () => `<div class="vis-tabs" id="tanTabs">
  <button type="button" class="vis-tab on" data-m="one">${tr('একটি স্পর্শক (OT ⊥ PT)', 'Single Tangent')}</button>
  <button type="button" class="vis-tab" data-m="two">${tr('দুটি স্পর্শক (PA = PB)', 'Two Tangents')}</button>
</div>
<svg viewBox="0 0 300 185" role="img" id="tanSvg"></svg>
<div class="vis-ctrl">
  <label>${tr('ব্যাসার্ধ r', 'Radius r')}: <b id="tanRv">5</b><input id="tanR" type="range" min="3" max="8" value="5"></label>
  <label>${tr('দূরত্ব OP', 'Distance OP')}: <b id="tanDv">13</b><input id="tanD" type="range" min="6" max="17" value="13"></label>
</div>
<div class="trv" id="tanOut"></div>
<p class="cap">${tr('স্পর্শবিন্দুগামী ব্যাসার্ধ সর্বদা স্পর্শকের ওপর লম্ব (90°)।', 'Radius to point of contact is always perpendicular to tangent.')}</p>`;

INIT.tangent = () => {
  let mode = 'one';
  const upd = () => {
    let r = +$('#tanR').value, d = Math.max(r + 1, +$('#tanD').value);
    if (+$('#tanD').value <= r) $('#tanD').value = d;
    $('#tanRv').textContent = r; $('#tanDv').textContent = d;
    const pt = Math.sqrt(d * d - r * r);
    const sc = 8.5, cx = 92, cy = 94, R = r * sc, Px = Math.min(278, cx + d * sc);
    const cosA = R / (Px - cx), sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
    const Tx = cx + R * cosA, Ty = cy - R * sinA, Bx = cx + R * cosA, By = cy + R * sinA;
    $('#tanSvg').innerHTML = `<circle cx="${cx}" cy="${cy}" r="${R.toFixed(1)}" fill="color-mix(in srgb,#a78bfa 12%,transparent)" stroke="#a78bfa" stroke-width="2.5"/>
      <line x1="${cx}" y1="${cy}" x2="${Tx.toFixed(1)}" y2="${Ty.toFixed(1)}" stroke="#38bdf8" stroke-width="2"/>
      <line x1="${cx}" y1="${cy}" x2="${Px.toFixed(1)}" y2="${cy}" stroke="var(--mute)" stroke-dasharray="4 3" stroke-width="1.5"/>
      <line x1="${Tx.toFixed(1)}" y1="${Ty.toFixed(1)}" x2="${Px.toFixed(1)}" y2="${cy}" stroke="#10b981" stroke-width="2.5"/>
      ${mode === 'two' ? `<line x1="${cx}" y1="${cy}" x2="${Bx.toFixed(1)}" y2="${By.toFixed(1)}" stroke="#38bdf8" stroke-width="2"/><line x1="${Bx.toFixed(1)}" y1="${By.toFixed(1)}" x2="${Px.toFixed(1)}" y2="${cy}" stroke="#10b981" stroke-width="2.5"/>` : ''}
      <circle cx="${cx}" cy="${cy}" r="3" fill="#fff"/><circle cx="${Px.toFixed(1)}" cy="${cy}" r="3.5" fill="#f59e0b"/>
      <text x="${cx - 10}" y="${cy + 4}" class="tx">O</text><text x="${Px + 8}" y="${cy + 4}" class="tx">P</text><text x="${Tx.toFixed(1)}" y="${(Ty - 8).toFixed(1)}" class="tx">T</text>`;
    $('#tanOut').innerHTML = `<span>PT = √(${d}²−${r}²) = ${pt.toFixed(2)}</span><span>∠OTP = 90°</span>${mode === 'two' ? '<span>PA = PB</span>' : ''}`;
  };
  $$('#tanTabs .vis-tab').forEach(b => b.onclick = () => { $$('#tanTabs .vis-tab').forEach(x => x.classList.remove('on')); b.classList.add('on'); mode = b.dataset.m; upd(); });
  ['#tanR', '#tanD'].forEach(s => $(s).oninput = upd); upd();
};

DIAG.cons = () => `<div class="vis-tabs" id="conTabs">
  <button type="button" class="vis-tab on" data-m="circ">${tr('পরিবৃত্ত', 'Circumcircle')}</button>
  <button type="button" class="vis-tab" data-m="inc">${tr('অন্তর্বৃত্ত', 'Incircle')}</button>
  <button type="button" class="vis-tab" data-m="mean">${tr('মধ্যসমানুপাতী √ab', 'Mean √ab')}</button>
</div>
<svg viewBox="0 0 300 185" role="img" id="conSvg"></svg>
<div class="vis-ctrl">
  <label>${tr('অঙ্কনের ধাপ', 'Construction Step')}: <b id="conSv">3 / 3</b><input id="conS" type="range" min="1" max="3" value="3"></label>
</div>
<div class="trv" id="conOut"></div>
<p class="cap">${tr('ধাপ স্লাইডার সরিয়ে জ্যামিতিক অঙ্কনের ক্রম দেখো।', 'Slide through the geometric construction steps.')}</p>`;

INIT.cons = () => {
  let mode = 'circ';
  const upd = () => {
    const st = +$('#conS').value; $('#conSv').textContent = `${st} / 3`;
    if (mode === 'circ') {
      $('#conSvg').innerHTML = `<polygon points="150,28 76,142 224,142" fill="none" stroke="#a78bfa" stroke-width="2.5"/>
        ${st >= 2 ? '<line x1="150" y1="20" x2="150" y2="165" stroke="#38bdf8" stroke-dasharray="4 3" stroke-width="1.8"/><line x1="88" y1="62" x2="195" y2="130" stroke="#38bdf8" stroke-dasharray="4 3" stroke-width="1.8"/>' : ''}
        ${st >= 3 ? '<circle cx="150" cy="100" r="72" fill="none" stroke="#10b981" stroke-width="2.5"/><circle cx="150" cy="100" r="3.5" fill="#f59e0b"/>' : ''}`;
      $('#conOut').innerHTML = `<span>${st === 1 ? tr('১. ত্রিভুজ আঁকো', '1. Draw Triangle') : st === 2 ? tr('২. ২টি বাহুর লম্বসমদ্বিখণ্ডক', '2. Perp. Bisectors') : tr('৩. O কেন্দ্র করে পরিবৃত্ত', '3. Draw Circumcircle')}</span>`;
    } else if (mode === 'inc') {
      $('#conSvg').innerHTML = `<polygon points="150,24 68,154 232,154" fill="none" stroke="#a78bfa" stroke-width="2.5"/>
        ${st >= 2 ? '<line x1="68" y1="154" x2="180" y2="95" stroke="#38bdf8" stroke-dasharray="4 3" stroke-width="1.8"/><line x1="232" y1="154" x2="120" y2="95" stroke="#38bdf8" stroke-dasharray="4 3" stroke-width="1.8"/>' : ''}
        ${st >= 3 ? '<circle cx="150" cy="111" r="43" fill="none" stroke="#10b981" stroke-width="2.5"/><circle cx="150" cy="111" r="3.5" fill="#f59e0b"/>' : ''}`;
      $('#conOut').innerHTML = `<span>${st === 1 ? tr('১. ত্রিভুজ আঁকো', '1. Draw Triangle') : st === 2 ? tr('২. ২টি কোণের সমদ্বিখণ্ডক', '2. Angle Bisectors') : tr('৩. I কেন্দ্র করে অন্তর্বৃত্ত', '3. Draw Incircle')}</span>`;
    } else {
      $('#conSvg').innerHTML = `<line x1="40" y1="142" x2="260" y2="142" stroke="#a78bfa" stroke-width="2.5"/>
        ${st >= 2 ? '<path d="M40 142A110 110 0 0 1 260 142" fill="none" stroke="#38bdf8" stroke-width="2.5"/>' : ''}
        ${st >= 3 ? '<line x1="190" y1="142" x2="190" y2="54" stroke="#10b981" stroke-width="3"/><text x="115" y="158" class="tx">a</text><text x="225" y="158" class="tx">b</text><text x="206" y="100" class="tx">√ab</text>' : ''}`;
      $('#conOut').innerHTML = `<span>${st === 1 ? tr('১. a + b সরলরেখা কাটো', '1. Segment a+b') : st === 2 ? tr('২. অর্ধবৃত্ত আঁকো', '2. Semicircle') : tr('৩. সংযোগ বিন্দুতে লম্ব = √ab', '3. Perp. = √ab')}</span>`;
    }
  };
  $$('#conTabs .vis-tab').forEach(b => b.onclick = () => { $$('#conTabs .vis-tab').forEach(x => x.classList.remove('on')); b.classList.add('on'); mode = b.dataset.m; upd(); });
  $('#conS').oninput = upd; upd();
};

DIAG.trig = () => `<div class="vis-tabs" id="trTabs">
  <button type="button" class="vis-tab" data-a="30">30°</button>
  <button type="button" class="vis-tab on" data-a="35">35°</button>
  <button type="button" class="vis-tab" data-a="45">45°</button>
  <button type="button" class="vis-tab" data-a="60">60°</button>
</div>
<svg viewBox="0 0 300 185" role="img"><path id="tri" fill="color-mix(in srgb,#38bdf8 20%,transparent)" stroke="#38bdf8" stroke-width="3"/><path id="ra" class="ax"/><path id="arc" fill="none" stroke="#f472b6" stroke-width="2.5"/><text id="tT" class="tx">θ</text><text id="tH" class="tx">H</text><text id="tB" class="tx">B</text><text id="tP" class="tx">P</text></svg>
<div class="vis-ctrl"><label>${tr('কোণ θ', 'Angle θ')} = <b id="tv">35°</b><input id="sl" type="range" min="0" max="90" value="35" aria-label="Angle θ"></label></div>
<div class="trv" id="trv"></div>`;

INIT.trig = () => {
  const f = () => {
    const a = +$('#sl').value, t = a * Math.PI / 180, L = 145, A = 30, bx = A + L * Math.cos(t), cy = 160 - L * Math.sin(t), s = Math.sin(t), c = Math.cos(t);
    $('#tv').textContent = a + '°';
    $('#tri').setAttribute('d', `M${A} 160L${bx} 160L${bx} ${cy}Z`);
    $('#ra').setAttribute('d', `M${bx - 12} 160V148H${bx}`);
    $('#arc').setAttribute('d', `M${A + 28} 160A28 28 0 0 0 ${A + 28 * c} ${160 - 28 * s}`);
    [['tT', A + 42, 154], ['tH', (A + bx) / 2 - 8, (160 + cy) / 2 - 6], ['tB', (A + bx) / 2, 176], ['tP', bx + 12, (160 + cy) / 2]].forEach(([i, x, y]) => { $('#' + i).setAttribute('x', x); $('#' + i).setAttribute('y', y); });
    $('#trv').innerHTML = `<span>sin=${s.toFixed(2)}</span><span>cos=${c.toFixed(2)}</span><span>tan=${Math.abs(c) < 1e-6 ? '∞' : (s / c).toFixed(2)}</span><span>cosec=${Math.abs(s) < 1e-6 ? '∞' : (1 / s).toFixed(2)}</span><span>sec=${Math.abs(c) < 1e-6 ? '∞' : (1 / c).toFixed(2)}</span><span>cot=${Math.abs(s) < 1e-6 ? '∞' : (c / s).toFixed(2)}</span>`;
  };
  $$('#trTabs .vis-tab').forEach(b => b.onclick = () => { $$('#trTabs .vis-tab').forEach(x => x.classList.remove('on')); b.classList.add('on'); $('#sl').value = b.dataset.a; f(); });
  $('#sl').oninput = f; f();
};

DIAG.hd = () => `<div class="vis-tabs" id="hdTabs">
  <button type="button" class="vis-tab on" data-m="el">${tr('উন্নতি কোণ (Elevation)', 'Elevation')}</button>
  <button type="button" class="vis-tab" data-m="dep">${tr('অবনতি কোণ (Depression)', 'Depression')}</button>
</div>
<svg viewBox="0 0 300 185" role="img" id="hdSvg"></svg>
<div class="vis-ctrl">
  <label>${tr('কোণ θ', 'Angle θ')}: <b id="hdTv">45°</b><input id="hdT" type="range" min="30" max="60" step="15" value="45"></label>
  <label>${tr('দূরত্ব d (মি)', 'Distance d (m)')}: <b id="hdDv">20 m</b><input id="hdD" type="range" min="10" max="50" step="5" value="20"></label>
</div>
<div class="trv" id="hdOut"></div>
<p class="cap">${tr('h = d × tan θ ব্যবহার করে মিনার বা স্তম্ভের উচ্চতা মুহূর্তেই নির্ণয় হয়।', 'Height h = d × tan θ updates dynamically.')}</p>`;

INIT.hd = () => {
  let mode = 'el';
  const upd = () => {
    const th = +$('#hdT').value, d = +$('#hdD').value, h = d * Math.tan(th * Math.PI / 180);
    $('#hdTv').textContent = th + '°'; $('#hdDv').textContent = d + ' m';
    const x1 = 48, x2 = 232, yBase = 154, yTop = Math.max(24, yBase - Math.tan(th * Math.PI / 180) * 65);
    $('#hdSvg').innerHTML = `<line x1="25" y1="${yBase}" x2="275" y2="${yBase}" class="ax"/>
      <rect x="${x2 - 8}" y="${yTop}" width="16" height="${yBase - yTop}" fill="color-mix(in srgb,#38bdf8 26%,transparent)" stroke="#38bdf8" stroke-width="2"/>
      <line x1="${x1}" y1="${yBase}" x2="${x2}" y2="${yTop}" stroke="#10b981" stroke-width="2.5"/>
      ${mode === 'dep' ? `<line x1="${x2}" y1="${yTop}" x2="${x1}" y2="${yTop}" stroke="#f59e0b" stroke-dasharray="4 3" stroke-width="1.8"/><text x="${x2 - 42}" y="${yTop + 14}" class="tx">θ=${th}°</text>` : `<text x="${x1 + 36}" y="${yBase - 8}" class="tx">θ=${th}°</text>`}
      <text x="${(x1 + x2) / 2}" y="${yBase + 16}" class="tx">d = ${d} m</text>
      <text x="${x2 + 24}" y="${(yBase + yTop) / 2}" class="tx">h</text>`;
    $('#hdOut').innerHTML = `<span>tan ${th}° = ${Math.tan(th * Math.PI / 180).toFixed(2)}</span><span>h = ${h.toFixed(2)} m</span>`;
  };
  $$('#hdTabs .vis-tab').forEach(b => b.onclick = () => { $$('#hdTabs .vis-tab').forEach(x => x.classList.remove('on')); b.classList.add('on'); mode = b.dataset.m; upd(); });
  ['#hdT', '#hdD'].forEach(s => $(s).oninput = upd); upd();
};

DIAG.cuboid = () => `<div class="vis-tabs" id="cbTabs">
  <button type="button" class="vis-tab on" data-m="cuboid">${tr('আয়তঘন (Cuboid)', 'Cuboid')}</button>
  <button type="button" class="vis-tab" data-m="cube">${tr('ঘনক (Cube)', 'Cube')}</button>
</div>
<svg viewBox="0 0 300 175" role="img" id="cbSvg"></svg>
<div class="vis-ctrl">
  <label>l = <b id="cbLv">8</b><input id="cbL" type="range" min="3" max="14" value="8"></label>
  <label id="cbBw">b = <b id="cbBv">5</b><input id="cbB" type="range" min="3" max="12" value="5"></label>
  <label id="cbHw">h = <b id="cbHv">4</b><input id="cbH" type="range" min="3" max="12" value="4"></label>
</div>
<div class="trv" id="cbOut"></div>`;

INIT.cuboid = () => {
  let cube = false;
  const upd = () => {
    const l = +$('#cbL').value, b = cube ? l : +$('#cbB').value, h = cube ? l : +$('#cbH').value;
    $('#cbLv').textContent = l; $('#cbBv').textContent = b; $('#cbHv').textContent = h;
    $('#cbBw').style.display = cube ? 'none' : 'flex'; $('#cbHw').style.display = cube ? 'none' : 'flex';
    const w = 60 + l * 6, ht = 40 + h * 5, dx = 18 + b * 2.5, dy = 14 + b * 1.8, x0 = 65, y0 = 145 - ht;
    $('#cbSvg').innerHTML = `<path d="M${x0} ${y0}H${x0 + w}V${y0 + ht}H${x0}Z M${x0} ${y0}L${x0 + dx} ${y0 - dy}H${x0 + w + dx}L${x0 + w} ${y0} M${x0 + w} ${y0}L${x0 + w + dx} ${y0 - dy}V${y0 + ht - dy}L${x0 + w} ${y0 + ht}" fill="color-mix(in srgb,#10b981 14%,transparent)" stroke="#10b981" stroke-width="2.5"/>
      <text x="${x0 + w / 2}" y="${y0 + ht + 16}" class="tx">l=${l}</text><text x="${x0 - 16}" y="${y0 + ht / 2}" class="tx">h=${h}</text>`;
    const V = l * b * h, TSA = 2 * (l * b + b * h + h * l), dg = Math.hypot(l, b, h);
    $('#cbOut').innerHTML = `<span>V = ${V}</span><span>TSA = ${TSA}</span><span>${tr('কর্ণ', 'Diag')} = ${dg.toFixed(2)}</span>`;
  };
  $$('#cbTabs .vis-tab').forEach(btn => btn.onclick = () => { $$('#cbTabs .vis-tab').forEach(x => x.classList.remove('on')); btn.classList.add('on'); cube = btn.dataset.m === 'cube'; upd(); });
  ['#cbL', '#cbB', '#cbH'].forEach(s => $(s).oninput = upd); upd();
};

DIAG.cyl = () => `<svg viewBox="0 0 300 170" role="img" id="cylSvg"></svg>
<div class="vis-ctrl">
  <label>${tr('ব্যাসার্ধ r', 'Radius r')}: <b id="cyRv">7</b><input id="cyR" type="range" min="3" max="14" value="7"></label>
  <label>${tr('উচ্চতা h', 'Height h')}: <b id="cyHv">10</b><input id="cyH" type="range" min="4" max="20" value="10"></label>
</div>
<div class="trv" id="cyOut"></div>
<p class="cap">${tr('চোঙের বক্রতল খুলে দিলে একটি আয়তক্ষেত্র (2πr × h) পাওয়া যায়।', 'Unrolling a cylinder creates a 2πr × h rectangle.')}</p>`;

INIT.cyl = () => {
  const upd = () => {
    const r = +$('#cyR').value, h = +$('#cyH').value; $('#cyRv').textContent = r; $('#cyHv').textContent = h;
    const rx = 20 + r * 2.2, ht = 45 + h * 3.2;
    $('#cylSvg').innerHTML = `<path d="M${75 - rx} 38V${38 + ht}A${rx} 11 0 0 0 ${75 + rx} ${38 + ht}V38" fill="color-mix(in srgb,#10b981 18%,transparent)" stroke="#10b981" stroke-width="2.5"/>
      <ellipse cx="75" cy="38" rx="${rx}" ry="11" fill="color-mix(in srgb,#10b981 34%,transparent)" stroke="#10b981" stroke-width="2.5"/>
      <rect x="168" y="42" width="110" height="${Math.min(105, ht)}" rx="4" fill="color-mix(in srgb,#38bdf8 22%,transparent)" stroke="#38bdf8" stroke-width="2"/>
      <text x="223" y="96" class="tx">2πr × h</text>`;
    const csa = (2 * Math.PI * r * h).toFixed(1), tsa = (2 * Math.PI * r * (r + h)).toFixed(1), vol = (Math.PI * r * r * h).toFixed(1);
    $('#cyOut').innerHTML = `<span>CSA = ${csa}</span><span>TSA = ${tsa}</span><span>V = ${vol}</span>`;
  };
  ['#cyR', '#cyH'].forEach(s => $(s).oninput = upd); upd();
};

DIAG.cone = () => `<svg viewBox="0 0 300 175" role="img" id="cnSvg"></svg>
<div class="vis-ctrl">
  <label>${tr('ব্যাসার্ধ r', 'Radius r')}: <b id="cnRv">3</b><input id="cnR" type="range" min="2" max="12" value="3"></label>
  <label>${tr('উচ্চতা h', 'Height h')}: <b id="cnHv">4</b><input id="cnH" type="range" min="3" max="15" value="4"></label>
</div>
<div class="trv" id="cnOut"></div>
<p class="cap">${tr('তির্যক উচ্চতা l = √(r² + h²) এবং আয়তন = ⅓πr²h।', 'Slant height l = √(r² + h²) and Volume = ⅓πr²h.')}</p>`;

INIT.cone = () => {
  const upd = () => {
    const r = +$('#cnR').value, h = +$('#cnH').value, l = Math.hypot(r, h);
    $('#cnRv').textContent = r; $('#cnHv').textContent = h;
    const rx = 25 + r * 5.2, top = Math.max(16, 140 - h * 7);
    $('#cnSvg').innerHTML = `<path d="M${150 - rx} 142L150 ${top}L${150 + rx} 142" fill="color-mix(in srgb,#10b981 16%,transparent)" stroke="#10b981" stroke-width="2.5"/>
      <ellipse cx="150" cy="142" rx="${rx}" ry="11" fill="color-mix(in srgb,#10b981 26%,transparent)" stroke="#10b981" stroke-width="2"/>
      <line x1="150" y1="${top}" x2="150" y2="142" stroke="#f59e0b" stroke-dasharray="4 3" stroke-width="1.8"/>
      <line x1="150" y1="142" x2="${150 + rx}" y2="142" stroke="#38bdf8" stroke-width="2"/>
      <text x="140" y="${(top + 142) / 2}" class="tx">h=${h}</text><text x="${150 + rx / 2}" y="136" class="tx">r=${r}</text><text x="${150 + rx / 2 + 12}" y="${(top + 142) / 2}" class="tx">l=${l.toFixed(1)}</text>`;
    $('#cnOut').innerHTML = `<span>l = ${l.toFixed(2)}</span><span>CSA = ${(Math.PI * r * l).toFixed(1)}</span><span>V = ${(Math.PI * r * r * h / 3).toFixed(1)}</span>`;
  };
  ['#cnR', '#cnH'].forEach(s => $(s).oninput = upd); upd();
};

DIAG.sph = () => `<div class="vis-tabs" id="spTabs">
  <button type="button" class="vis-tab on" data-m="sph">${tr('পূর্ণ গোলক', 'Sphere')}</button>
  <button type="button" class="vis-tab" data-m="hem">${tr('নিটোল অর্ধগোলক', 'Solid Hemisphere')}</button>
</div>
<svg viewBox="0 0 300 170" role="img" id="spSvg"></svg>
<div class="vis-ctrl">
  <label>${tr('ব্যাসার্ধ r', 'Radius r')}: <b id="spRv">7</b><input id="spR" type="range" min="3" max="14" value="7"></label>
</div>
<div class="trv" id="spOut"></div>`;

INIT.sph = () => {
  let hem = false;
  const upd = () => {
    const r = +$('#spR').value; $('#spRv').textContent = r; const R = 28 + r * 3.1;
    if (!hem) {
      $('#spSvg').innerHTML = `<circle cx="150" cy="86" r="${R}" fill="color-mix(in srgb,#10b981 18%,transparent)" stroke="#10b981" stroke-width="2.5"/>
        <ellipse cx="150" cy="86" rx="${R}" ry="14" fill="none" stroke="#10b981" stroke-dasharray="4 3" stroke-width="1.6"/>
        <line x1="150" y1="86" x2="${150 + R}" y2="86" stroke="#f59e0b" stroke-width="2"/><text x="${150 + R / 2}" y="78" class="tx">r=${r}</text>`;
      $('#spOut').innerHTML = `<span>4πr² = ${(4 * Math.PI * r * r).toFixed(1)}</span><span>V = ${(4 / 3 * Math.PI * r ** 3).toFixed(1)}</span>`;
    } else {
      $('#spSvg').innerHTML = `<path d="M${150 - R} 82A${R} ${R} 0 0 0 ${150 + R} 82Z" fill="color-mix(in srgb,#38bdf8 20%,transparent)" stroke="#38bdf8" stroke-width="2.5"/>
        <ellipse cx="150" cy="82" rx="${R}" ry="12" fill="color-mix(in srgb,#38bdf8 34%,transparent)" stroke="#38bdf8" stroke-width="2"/>
        <text x="${150 + R / 2}" y="78" class="tx">r=${r}</text>`;
      $('#spOut').innerHTML = `<span>CSA = 2πr² = ${(2 * Math.PI * r * r).toFixed(1)}</span><span>TSA = 3πr² = ${(3 * Math.PI * r * r).toFixed(1)}</span><span>V = ${(2 / 3 * Math.PI * r ** 3).toFixed(1)}</span>`;
    }
  };
  $$('#spTabs .vis-tab').forEach(b => b.onclick = () => { $$('#spTabs .vis-tab').forEach(x => x.classList.remove('on')); b.classList.add('on'); hem = b.dataset.m === 'hem'; upd(); });
  $('#spR').oninput = upd; upd();
};

DIAG.mean = () => `<div class="vis-tabs" id="mnTabs">
  <button type="button" class="vis-tab on" data-s="0">${tr('সুষম বিন্যাস', 'Symmetric')}</button>
  <button type="button" class="vis-tab" data-s="1">${tr('ডানদিকে ঝোঁকা', 'Right Skew')}</button>
</div>
<svg viewBox="0 0 300 175" role="img" id="mnSvg"></svg>
<div class="trv" id="mnOut"></div>
<p class="cap">${tr('তথ্যের ভারসাম্য বিন্দুই হলো গড় (Mean x̄ = Σfᵢxᵢ / N)।', 'The Mean x̄ acts as the balance point of the distribution.')}</p>`;

INIT.mean = () => {
  const sets = [[4, 8, 14, 8, 4], [12, 10, 7, 4, 2]]; let idx = 0;
  const upd = () => {
    const f = sets[idx], xs = [5, 15, 25, 35, 45], N = f.reduce((a, b) => a + b, 0);
    const mean = f.reduce((s, v, i) => s + v * xs[i], 0) / N;
    const mx = 36 + (mean / 50) * 230;
    $('#mnSvg').innerHTML = `<path d="M36 146H276M36 20V146" class="ax"/>` +
      f.map((v, i) => `<rect x="${44 + i * 45}" y="${146 - v * 7.5}" width="32" height="${v * 7.5}" rx="4" fill="color-mix(in srgb,#f59e0b 48%,transparent)" stroke="#f59e0b"/><text x="${60 + i * 45}" y="162" class="tx" style="font-size:9px">${xs[i]}</text>`).join('') +
      `<line x1="${mx.toFixed(1)}" y1="22" x2="${mx.toFixed(1)}" y2="146" stroke="#10b981" stroke-width="2.5" stroke-dasharray="4 3"/>
      <text x="${mx.toFixed(1)}" y="16" class="tx">x̄ = ${mean.toFixed(1)}</text>`;
    $('#mnOut').innerHTML = `<span>N = ${N}</span><span>Σfᵢxᵢ = ${f.reduce((s, v, i) => s + v * xs[i], 0)}</span><span>x̄ = ${mean.toFixed(2)}</span>`;
  };
  $$('#mnTabs .vis-tab').forEach(b => b.onclick = () => { $$('#mnTabs .vis-tab').forEach(x => x.classList.remove('on')); b.classList.add('on'); idx = +b.dataset.s; upd(); });
  upd();
};

DIAG.median = () => `<div class="vis-tabs" id="mdTabs">
  <button type="button" class="vis-tab on" data-m="less">${tr('ক্ষুদ্রতর সূচক ওজিভ', 'Less-Than Ogive')}</button>
  <button type="button" class="vis-tab" data-m="more">${tr('বৃহত্তর সূচক ওজিভ', 'More-Than Ogive')}</button>
</div>
<svg viewBox="0 0 300 180" role="img" id="mdSvg"></svg>
<div class="trv" id="mdOut"></div>
<p class="cap">${tr('ক্রমযৌগিক পরিসংখ্যার N/2 উচ্চতা থেকে বক্ররেখা ধরে নিচে নামলেই মধ্যমা (Median) মেলে।', 'Locate N/2 on the Ogive and drop vertically to read the Median.')}</p>`;

INIT.median = () => {
  let mode = 'less';
  const upd = () => {
    const f = [4, 7, 12, 9, 4], N = 36;
    const cfLess = [0, 4, 11, 23, 32, 36], cfMore = [36, 32, 25, 13, 4, 0];
    const X = i => 36 + i * 46, Y = v => 150 - (v / N) * 120;
    const pts = (mode === 'less' ? cfLess : cfMore).map((v, i) => (i ? 'L' : 'M') + X(i) + ' ' + Y(v).toFixed(1)).join('');
    const yHalf = Y(N / 2), medX = X(2 + (18 - 11) / 12);
    $('#mdSvg').innerHTML = `<path d="M36 150H276M36 20V150" class="ax"/>
      <path d="${pts}" fill="none" stroke="#a78bfa" stroke-width="3"/>
      <path d="M36 ${yHalf}H${medX.toFixed(1)}V150" fill="none" stroke="#10b981" stroke-dasharray="4 3" stroke-width="2"/>
      <circle cx="${medX.toFixed(1)}" cy="${yHalf}" r="4.5" fill="#f472b6"/>
      <text x="18" y="${yHalf + 4}" class="tx" style="font-size:9px">N/2</text>
      <text x="${medX.toFixed(1)}" y="166" class="tx" style="font-size:9px">${tr('মধ্যমা', 'Median')}</text>`;
    const medVal = 20 + ((18 - 11) / 12) * 10;
    $('#mdOut').innerHTML = `<span>N/2 = 18</span><span>l = 20, cf = 11, f = 12</span><span>Median = ${medVal.toFixed(2)}</span>`;
  };
  $$('#mdTabs .vis-tab').forEach(b => b.onclick = () => { $$('#mdTabs .vis-tab').forEach(x => x.classList.remove('on')); b.classList.add('on'); mode = b.dataset.m; upd(); });
  upd();
};

DIAG.mode = () => `<svg viewBox="0 0 300 175" role="img" id="moSvg"></svg>
<div class="vis-ctrl">
  <label>f₁ (${tr('সর্বোচ্চ', 'Modal')}) = <b id="mo1v">16</b><input id="mo1" type="range" min="10" max="24" value="16"></label>
  <label>f₀ (${tr('আগের', 'Prev')}) = <b id="mo0v">9</b><input id="mo0" type="range" min="2" max="12" value="9"></label>
  <label>f₂ (${tr('পরের', 'Next')}) = <b id="mo2v">7</b><input id="mo2" type="range" min="2" max="12" value="7"></label>
</div>
<div class="trv" id="moOut"></div>
<p class="cap">${tr('সর্বোচ্চ স্তম্ভটি (f₁) ও তার দুই পাশের স্তম্ভ (f₀, f₂) সংখ্যাগুরু মান নির্ধারণ করে।', 'Modal frequency f₁ and neighbors f₀, f₂ determine the Mode.')}</p>`;

INIT.mode = () => {
  const upd = () => {
    const f1 = +$('#mo1').value, f0 = Math.min(f1 - 1, +$('#mo0').value), f2 = Math.min(f1 - 1, +$('#mo2').value);
    $('#mo1v').textContent = f1; $('#mo0v').textContent = f0; $('#mo2v').textContent = f2;
    const bars = [4, f0, f1, f2, 3], mx = Math.max(...bars);
    $('#moSvg').innerHTML = `<path d="M32 146H276M32 18V146" class="ax"/>` +
      bars.map((v, i) => {
        const h = (v / mx) * 112, col = i === 2 ? '#10b981' : (i === 1 || i === 3 ? '#f59e0b' : 'color-mix(in srgb,#a78bfa 45%,transparent)');
        const lbl = i === 1 ? 'f₀' : i === 2 ? 'f₁' : i === 3 ? 'f₂' : '';
        return `<rect x="${42 + i * 46}" y="${146 - h}" width="34" height="${h}" rx="4" fill="${col}"/>
          <text x="${59 + i * 46}" y="${140 - h}" class="tx" style="font-size:9px">${lbl ? lbl + '=' : ''}${v}</text>`;
      }).join('');
    const modeVal = 20 + ((f1 - f0) / Math.max(1, 2 * f1 - f0 - f2)) * 10;
    $('#moOut').innerHTML = `<span>l = 20, h = 10</span><span>Mode = ${modeVal.toFixed(2)}</span>`;
  };
  ['#mo1', '#mo0', '#mo2'].forEach(s => $(s).oninput = upd); upd();
};

/* ===== pages ===== */

function home() {
  let br = 'all', qs = '';
  shell(`<section class="hero in" style="--c:#6366f1">
    <span class="pill">${tr('Madhyamik 2027 · গণিত', 'Madhyamik 2027 · Mathematics')}</span>
    <h1>${tr('গণিত শেখো <em>ধাপে ধাপে</em>', 'Master Math <em>Step by Step</em>')}</h1>
    <p>${tr('অধ্যায়ভিত্তিক সূত্র, অনুশীলনী ও আলাদা অ্যাডভান্স PYQ সমাধান পাতা।', 'Chapter-wise concepts, formulas, practice, and a dedicated Advance PYQ solution flow.')}</p>
    <div class="hero-cta-row">
      <a class="btn" href="advance.html">🚀 ${tr('অ্যাডভান্স PYQ ও শর্টকাট (600+/90+)', 'Advance PYQ & Shortcuts (600+/90+)')}</a>
      <a class="btn g" href="pyq.html">📘 ${tr('বিগত বছরের প্রশ্ন ও সমাধান (২০২৩–২০২৬)', 'Previous Year Papers (2023–2026)')}</a>
    </div>
    <div class="stats">
      <div><b>${CHS.length}</b>${tr('অধ্যায়', 'Chapters')}</div>
      <div><b>${CHS.filter(c => c.f).length}</b>${tr('তৈরি', 'Active')}</div>
      <div><b>4 ${tr('বছর', 'Years')}</b>${tr('বিগত প্রশ্নপত্র', 'Board Papers')}</div>
    </div>
  </section>
  <div class="filters" style="flex-direction:column;align-items:stretch;gap:.65rem">
    <input type="search" id="q" placeholder="${tr('অধ্যায় খোঁজো…', 'Search chapter…')}" aria-label="Search chapter" style="width:100%;flex:0 0 auto;height:2.75rem">
    <section class="ch-sec" id="homeFilterBox" data-sec="s" style="margin:0">
      <button type="button" class="ch-sec-hd" id="homeFilterTog" style="padding:.6rem .9rem;font-size:.94rem">
        <span class="ch-sec-title"><i class="ch-sec-dot"></i>${tr('শাখা অনুযায়ী ফিল্টার', 'Filter by Branch')}</span>
        <span><span class="ch-sec-pill" id="homeBranchLbl">${tr('সব', 'All')}</span> <span class="ch-sec-chev">▾</span></span>
      </button>
      <div class="ch-sec-bd" style="padding:.65rem .9rem">
        <div class="chips" id="chips"></div>
      </div>
    </section>
  </div>
  <section class="cards" id="grid"></section>`);

  const draw = () => {
    $('#grid').innerHTML = CHS.filter(c => (br === 'all' || c.b === br) && (c.t + c.en).toLowerCase().includes(qs)).map((c, i) => {
      const d = doneOf(c.id).length, tag = c.f ? 'a' : 'div';
      return `<${tag} class="cc ${c.f ? '' : 'soon'}" ${c.f ? `href="chapter.html?c=${c.id}"` : ''} style="${cstyle(c)};animation-delay:${i * 35}ms">
        <span class="bd">${c.f ? tr(BR[c.b][0], BR[c.b][1]) : tr('শীঘ্রই আসছে', 'Coming Soon')}</span>
        <div class="ic">${c.i}</div>
        <h3>${tr(c.t, c.en)}</h3>
        <small>${tr(c.en, c.t)}</small>
        ${c.f ? `<div class="pb"><i style="width:${Math.min(100, d / PER * 100)}%"></i></div><div class="pt2">${d} ${tr('টি অঙ্ক শেষ', 'solved')}</div>` : ''}
      </${tag}>`;
    }).join('');
  };

  $('#chips').innerHTML = [['all', tr('সব', 'All')], ...Object.entries(BR).map(([k, v]) => [k, tr(v[0], v[1])])].map(([k, t]) => `<button data-k="${k}" class="${k === 'all' ? 'on' : ''}">${t}</button>`).join('');
  $('#homeFilterTog').onclick = () => $('#homeFilterBox').classList.toggle('open');
  $$('#chips button').forEach(b => b.onclick = () => { br = b.dataset.k; $('#homeBranchLbl').textContent = b.textContent; $$('#chips button').forEach(x => x.classList.toggle('on', x === b)); $('#homeFilterBox').classList.remove('open'); draw(); });
  $('#q').oninput = e => { qs = e.target.value.trim().toLowerCase(); draw(); };
  draw();
}

function chapter() {
  const cid = Q.get('c'), c = CHS.find(x => x.id === cid); if (!c) return home();
  if (!c.f) return shell(`<div class="qc">${c.i} <b>${tr(c.t, c.en)}</b> ${tr('শীঘ্রই আসছে।', 'Coming soon.')}</div>`, `<a href="index.html">← ${tr('হোম', 'Home')}</a>`);
  load(c.f, () => {
    const R = REG[c.id], d = new Set(doneOf(c.id)); let shown = PER;
    const tiles = () => {
      let h = '';
      for (let n = 1; n <= shown; n++) h += `<a class="tile ${d.has(n) ? 'ok' : ''}" href="solution.html?c=${c.id}&n=${n}"><b>${n <= 3 ? tr('উদাহরণ', 'Example') : tr('অনুশীলনী', 'Practice')} ${n}</b><p>${genOf(c.id, n).q.replace(/<[^>]+>/g, ' ')}</p></a>`;
      return h;
    };
    const i = CHS.indexOf(c), nb = [CHS[i - 1], CHS[i + 1]].map(x => x && x.f ? `<a class="btn g" href="chapter.html?c=${x.id}">${tr(x.t, x.en)}</a>` : '').join('');
    shell(`<div class="ch" style="${cstyle(c)}">
      <div class="chero in"><span class="ico">${c.i}</span><div><small>${tr(BR[c.b][0], BR[c.b][1])}</small><h1>${tr(c.t, c.en)}</h1><p>${tr(c.en, c.t)}</p></div></div>
      <div class="jump">
        <a href="#t" data-open="t">${tr('ধারণা', 'Concepts')}</a>
        <a href="#f" data-open="f">${tr('সূত্র', 'Formulas')}</a>
        <a href="#d" data-open="d">${tr('চিত্র', 'Visuals')}</a>
        <a href="#s" data-open="s">${tr('পদ্ধতি', 'Steps')}</a>
        <a href="#p" data-open="p">${tr('অনুশীলনী', 'Practice')}</a>
      </div>
      <div class="ch-bar">
        <small style="color:var(--mute)">${tr('যেকোনো অংশে ট্যাপ করে খুলুন বা গুটিয়ে রাখুন', 'Tap any section to expand or compress')}</small>
        <button type="button" class="btn g" id="togSec">${tr('সব খুলুন', 'Expand All')}</button>
      </div>

      <section class="ch-sec open" id="t" data-sec="t">
        <button type="button" class="ch-sec-hd"><span class="ch-sec-title"><i class="ch-sec-dot"></i>${tr('ধারণা', 'Core Concepts')}</span><span><span class="ch-sec-pill">${R.theory.length}</span> <span class="ch-sec-chev">▾</span></span></button>
        <div class="ch-sec-bd">${R.theory.map((t, k) => `<div class="tc"><span class="no">${k + 1}</span><div><b class="t">${t[0]}</b><p>${t[1]}</p></div></div>`).join('')}</div>
      </section>

      <section class="ch-sec" id="f" data-sec="f">
        <button type="button" class="ch-sec-hd"><span class="ch-sec-title"><i class="ch-sec-dot"></i>${tr('মূল সূত্র', 'Key Formulas')}</span><span><span class="ch-sec-pill">${R.F.length}</span> <span class="ch-sec-chev">▾</span></span></button>
        <div class="ch-sec-bd">
          <div class="fg">${R.F.map(f => `<div class="fc"><span>${f[0]}</span><div class="fm">${f[1]}</div></div>`).join('')}</div>
          ${R.terms && R.terms.length ? `<div class="terms-box"><div class="terms-hd">🔤 ${tr('সূত্রে ব্যবহৃত প্রতিটি প্রতীকের অর্থ', 'What Each Symbol Represents')}</div><div class="terms-grid">${R.terms.map(t => `<div class="term-item"><span class="term-sym">${t[0]}</span><span class="term-desc">${t[1]}</span></div>`).join('')}</div></div>` : ''}
          ${isTrigChapter(c.id) ? TRIG_TABLE_HTML() : ''}
        </div>
      </section>

      <section class="ch-sec open" id="d" data-sec="d">
        <button type="button" class="ch-sec-hd"><span class="ch-sec-title"><i class="ch-sec-dot"></i>${tr('চোখে দেখে বোঝো', 'Visual Diagram')}</span><span><span class="ch-sec-pill">${tr('চিত্র', 'Visual')}</span> <span class="ch-sec-chev">▾</span></span></button>
        <div class="ch-sec-bd">
          ${isStatsChapter(c.id) ? `<div class="dg" style="margin-bottom:.85rem">${STATS_MULTI_GRAPH()}</div>` : ''}
          <div class="dg">${DIAG[R.diag]()}</div>
        </div>
      </section>

      <section class="ch-sec" id="s" data-sec="s">
        <button type="button" class="ch-sec-hd"><span class="ch-sec-title"><i class="ch-sec-dot"></i>${tr('কীভাবে করবে', 'How to Solve')}</span><span><span class="ch-sec-pill">${R.S.length}</span> <span class="ch-sec-chev">▾</span></span></button>
        <div class="ch-sec-bd"><ol class="st-list">${R.S.map((s, idx) => Array.isArray(s) ? `<li class="st-card"><span class="st-num">${idx + 1}</span><div class="st-body"><b>${s[0]}</b><span>${s[1]}</span></div></li>` : `<li class="st-card"><span class="st-num">${idx + 1}</span><div class="st-body"><span>${s}</span></div></li>`).join('')}</ol></div>
      </section>

      <section class="ch-sec open" id="p" data-sec="p">
        <button type="button" class="ch-sec-hd"><span class="ch-sec-title"><i class="ch-sec-dot"></i>${tr('উদাহরণ ও অনুশীলনী', 'Examples & Practice')}</span><span><span class="ch-sec-pill">${shown}+</span> <span class="ch-sec-chev">▾</span></span></button>
        <div class="ch-sec-bd">
          <div class="tiles" id="tl">${tiles()}</div>
      <div class="btn-center"><button class="btn g more" id="mr">${tr(`আরও ${PER}টি অঙ্ক`, `Load ${PER} more`)}</button></div>
      </div></section>
      <div class="nav-pair">${nb}</div>
    </div>`, `<a href="index.html">${tr('হোম', 'Home')}</a> › ${tr(c.t, c.en)}`);
    INIT[R.diag] && INIT[R.diag]();
    $$('.vis-ctrl input[type="range"]').forEach(inp => {
      if (inp.closest('.sl-row')) return;
      const row = document.createElement('div');
      row.className = 'sl-row';
      const mkBtn = (lbl, dir) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sl-step';
        btn.textContent = lbl;
        btn.setAttribute('aria-label', dir < 0 ? tr('মান কমান', 'Decrease') : tr('মান বাড়ান', 'Increase'));
        btn.onclick = () => {
          const step = +(inp.step || 1), min = inp.min !== '' ? +inp.min : -Infinity, max = inp.max !== '' ? +inp.max : Infinity;
          const next = Math.min(max, Math.max(min, (+inp.value || 0) + dir * step));
          inp.value = next;
          inp.dispatchEvent(new Event('input', { bubbles: true }));
        };
        return btn;
      };
      inp.parentNode.insertBefore(row, inp);
      row.append(mkBtn('−', -1), inp, mkBtn('+', 1));
    });
    $$('.ch-sec-hd').forEach(btn => btn.onclick = () => btn.closest('.ch-sec').classList.toggle('open'));
    $$('.jump a[data-open]').forEach(a => a.onclick = () => { const sec = $('#' + a.dataset.open); if (sec) sec.classList.add('open'); });
    let allOpen = false;
    $('#togSec').onclick = () => {
      allOpen = !allOpen;
      $$('.ch-sec').forEach(sec => sec.classList.toggle('open', allOpen));
      $('#togSec').textContent = allOpen ? tr('সব গুটিয়ে নিন', 'Collapse All') : tr('সব খুলুন', 'Expand All');
    };
    $('#mr').onclick = () => { if (shown < 60) shown += PER; $('#tl').innerHTML = tiles(); if (shown >= 60) $('#mr').hidden = true; };
  });
}

function solution() {
  const c = CHS.find(x => x.id === Q.get('c')), n = Math.max(1, Math.min(60, +Q.get('n') || 1)); if (!c || !c.f) return home();
  load(c.f, () => {
    const g = genOf(c.id, n), ex = n <= 3, k = g.steps.length;
    shell(`<div class="ch" style="${cstyle(c)}">
      <div class="qc in"><small>${tr(c.t, c.en)} · ${ex ? tr('উদাহরণ', 'Example') : tr('অনুশীলনী', 'Exercise')} ${n}</small>${g.q}</div>
      <h2 class="h">${tr('সমাধান', 'Solution')}</h2>
      <div id="sps">${g.steps.map((s, i) => `<div class="sp"><span class="n">${tr('ধাপ', 'Step')} ${i + 1} / ${k}</span>${s}</div>`).join('')}</div>
      <div class="ans">${tr('উত্তর', 'Answer')}: ${g.ans}</div>
      <div class="btn-group step-actions"><button class="btn" id="nx">${tr('পরের ধাপ ▸', 'Next Step ▸')}</button><button class="btn g" id="all">${tr('সব ধাপ দেখাও', 'Show All Steps')}</button></div>
      <div class="btn-group nav-actions">
        ${n > 1 ? `<a class="btn g" href="solution.html?c=${c.id}&n=${n - 1}">◂ ${tr('আগের অঙ্ক', 'Prev')}</a>` : ''}
        <a class="btn g" href="chapter.html?c=${c.id}#p">${tr('সব অঙ্ক', 'All')}</a>
        ${n < 60 ? `<a class="btn" href="solution.html?c=${c.id}&n=${n + 1}">${tr('পরের অঙ্ক ▸', 'Next ▸')}</a>` : ''}
      </div>
    </div>`, `<a href="index.html">${tr('হোম', 'Home')}</a> › <a href="chapter.html?c=${c.id}">${tr(c.t, c.en)}</a> › ${n}`);
    const sp = $$('.sp'); let i = 0;
    const next = () => { if (i < k) sp[i++].classList.add('show'); if (i >= k) { $('.ans').classList.add('show'); $('#nx').hidden = $('#all').hidden = true; mark(c.id, n); } };
    $('#nx').onclick = next; $('#all').onclick = () => { while (i < k) next(); }; next();
  });
}

function advance() {
  const all = getAllAdvanceItems();
  let selCh = Q.get('ch') || 'all', allOpen = false, filterOpen = false;
  shell(`<section class="hero in" style="--c:#f59e0b">
    <span class="pill">600+/700 · 90+ Math PYQ Lab</span>
    <h1>${tr('অধ্যায়ভিত্তিক <em>অ্যাডভান্স ও বেসিক প্রশ্ন</em>', 'Chapter-Wise <em>Basic & Advance PYQs</em>')}</h1>
    <p>${tr('অধ্যায় বাছাই করে বা যেকোনো অধ্যায় ট্যাপ করে প্রশ্ন খুলুন। প্রশ্নে ট্যাপ করলে আলাদা সমাধান পাতায় উত্তর, ব্যাখ্যা ও শর্টকাট খুলবে।', 'Pick or expand any chapter below. Tap a question card to open its dedicated solution page with explanation and shortcut.')}</p>
  </section>
  <section class="ch-sec" id="advFilterBox" data-sec="s" style="margin-bottom:.85rem">
    <button type="button" class="ch-sec-hd" id="advFilterTog">
      <span class="ch-sec-title"><i class="ch-sec-dot"></i>${tr('অধ্যায় অনুযায়ী ফিল্টার', 'Filter by Chapter')}</span>
      <span><span class="ch-sec-pill" id="advSelLbl">${tr('সব অধ্যায়', 'All Chapters')}</span> <span class="ch-sec-chev">▾</span></span>
    </button>
    <div class="ch-sec-bd">
      <div class="chips" id="advChips"></div>
    </div>
  </section>
  <div class="ch-bar" style="margin-bottom:.5rem">
    <small style="color:var(--mute)">${tr('অধ্যায়ের নামে ট্যাপ করে প্রশ্ন তালিকা খুলুন বা গুটিয়ে নিন', 'Tap any chapter header to expand or collapse questions')}</small>
    <button type="button" class="btn g" id="advTogAll">${tr('সব খুলুন', 'Expand All')}</button>
  </div>
  <div id="advSections"></div>`);

  const renderAdv = () => {
    const activeChs = CHS.filter(c => c.f && (selCh === 'all' || c.id === selCh));
    const selObj = CHS.find(c => c.id === selCh);
    $('#advSelLbl').textContent = selObj ? `${selObj.i} ${tr(selObj.t, selObj.en)}` : tr('সব অধ্যায়', 'All Chapters');
    $('#advSections').innerHTML = activeChs.map((c, idx) => {
      const items = all.filter(x => x.cid === c.id);
      const isOpen = selCh !== 'all' || allOpen || idx === 0;
      return `<section class="ch-sec ${isOpen ? 'open' : ''}" style="--sec-c:${BR[c.b][2]}">
        <button type="button" class="ch-sec-hd adv-ch-hd">
          <span class="ch-sec-title"><i class="ch-sec-dot"></i>${c.i} ${tr(c.t, c.en)}</span>
          <span><span class="ch-sec-pill">${items.length} ${tr('টি', 'Qs')}</span> <span class="ch-sec-chev">▾</span></span>
        </button>
        <div class="ch-sec-bd">
          <div class="adv-grid">
            ${items.map(qItem => `<a class="adv-card adv-link" href="advance-sol.html?c=${qItem.cid}&q=${qItem.id}">
              <div class="adv-meta"><span class="badge-lvl">${qItem.level}</span><small>${qItem.pyq}</small></div>
              <h3>${qItem.q}</h3>
              <span class="open-sol">${tr('উত্তর, ব্যাখ্যা ও শর্টকাট দেখো →', 'Open Answer, Explanation & Shortcut →')}</span>
            </a>`).join('')}
          </div>
        </div>
      </section>`;
    }).join('');
    $$('.adv-ch-hd').forEach(btn => btn.onclick = () => btn.closest('.ch-sec').classList.toggle('open'));
  };

  const chipData = [['all', tr('সব অধ্যায়', 'All Chapters')], ...CHS.filter(c => c.f).map(c => [c.id, `${c.i} ${tr(c.t, c.en)}`])];
  $('#advChips').innerHTML = chipData.map(([k, lbl]) => `<button data-k="${k}" class="${k === selCh ? 'on' : ''}">${lbl}</button>`).join('');
  $$('#advChips button').forEach(b => b.onclick = () => {
    selCh = b.dataset.k;
    $$('#advChips button').forEach(x => x.classList.toggle('on', x === b));
    $('#advFilterBox').classList.remove('open');
    filterOpen = false;
    renderAdv();
  });
  $('#advFilterTog').onclick = () => {
    filterOpen = !filterOpen;
    $('#advFilterBox').classList.toggle('open', filterOpen);
  };
  $('#advTogAll').onclick = () => {
    allOpen = !allOpen;
    $$('#advSections .ch-sec').forEach(sec => sec.classList.toggle('open', allOpen));
    $('#advTogAll').textContent = allOpen ? tr('সব গুটিয়ে নিন', 'Collapse All') : tr('সব খুলুন', 'Expand All');
  };
  renderAdv();
}

function advsol() {
  const qid = Q.get('q'), cid = Q.get('c');
  const all = getAllAdvanceItems();
  const item = all.find(x => x.id === qid) || all.find(x => x.cid === cid) || all[0];
  shell(`<div class="ch" style="--c:#f59e0b">
    <div class="qc in">
      <small>${item.icon} ${item.cname} · ${item.level} · ${item.pyq}</small>
      <h3>${item.q}</h3>
    </div>
    <div class="ans show" style="margin-top:1rem">${tr('উত্তর (Answer)', 'Answer')}: ${item.ans}</div>
    <h2 class="h">${tr('পূর্ণ ব্যাখ্যা ও ধাপ (Full Explanation)', 'Full Explanation & Steps')}</h2>
    ${item.steps.map((st, idx) => `<div class="sp show"><span class="n">${tr('ধাপ', 'Step')} ${idx + 1}</span>${st}</div>`).join('')}
    <h2 class="h">${tr('ফর্মুলা-চেইন ও শর্টকাট (Formula Chain & Shortcut)', 'Formula Chain & Shortcut')}</h2>
    <div class="adv-card">
      <div class="chain-box"><b>${tr('চেইন:', 'Chain:')}</b> ${item.chain}</div>
      <p style="margin-top:.5rem">${item.shortcut}</p>
    </div>
    <div class="btn-group nav-actions">
      <a class="btn g" href="advance.html?ch=${item.cid}">← ${tr('সব প্রশ্ন', 'All Questions')}</a>
      <a class="btn g" href="chapter.html?c=${item.cid}">${tr('অধ্যায়ে যাও', 'Go to Chapter')}</a>
      <a class="btn" href="index.html">🏠 ${tr('হোম', 'Home')}</a>
    </div>
  </div>`, `<a href="index.html">${tr('হোম', 'Home')}</a> › <a href="advance.html">90+ Lab</a> › ${item.cname}`);
}


function privacy() {
  shell(`<section class="legal-hero">
    <small>🔒 ${tr('গোপনীয়তা নীতি', 'Privacy Policy')}</small>
    <h1>${tr('গোপনীয়তা নীতি (Privacy Policy)', 'Privacy Policy')}</h1>
    <p>${tr('সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬ · মাধ্যমিক গণিত ২০২৭ একটি সম্পূর্ণ বিনামূল্যের স্ট্যাটিক শিক্ষামূলক ওয়েবসাইট।', 'Last updated: December 2026 · Madhyamik Math 2027 is a free static educational website.')}</p>
  </section>
  <div class="legal-grid">
    <article class="legal-card">
      <h2>১. ${tr('কোনো ব্যক্তিগত তথ্য সংগ্রহ করা হয় না', 'No Personal Data Collected')}</h2>
      <p>${tr('এই ওয়েবসাইটে কোনো লগইন, সাইন-আপ, নাম, ইমেইল, ফোন নম্বর বা সার্ভার ডাটাবেস নেই। আমরা ব্যবহারকারীর কোনো ব্যক্তিগত তথ্য সংগ্রহ, সংরক্ষণ বা বিক্রি করি না।', 'This website has no login, sign-up, forms, or server database. We do not collect, store, or sell any personal data.')}</p>
    </article>
    <article class="legal-card">
      <h2>২. ${tr('ব্রাউজার লোকাল স্টোরেজ (localStorage)', 'Browser Local Storage (localStorage)')}</h2>
      <p>${tr('শুধুমাত্র আপনার নিজের ডিভাইসে পড়ার সুবিধার জন্য নিচের সাধারণ সেটিংসগুলো ব্রাউজারের localStorage-এ সংরক্ষিত থাকে:', 'Only your reading preferences are saved locally on your own device via browser localStorage:')}</p>
      <ul>
        <li>${tr('ডার্ক/লাইট থিম (Theme), বাংলা/ইংরেজি ভাষা এবং ফন্ট সাইজ (A−/A+)।', 'Dark/Light theme, Bengali/English language preference, and font size.')}</li>
        <li>${tr('আপনি কোন অধ্যায়ের অনুশীলনী সমাধান করেছেন তার স্থানীয় চিহ্ন (Progress)।', 'Local progress checkmarks for chapters you have practiced.')}</li>
      </ul>
      <p style="margin-top:.45rem">${tr('এই তথ্য কখনোই আমাদের সার্ভারে পাঠানো হয় না এবং ব্রাউজার সেটিংস থেকে যেকোনো সময় মুছে ফেলা যায়।', 'This data never leaves your browser and can be cleared anytime from your browser settings.')}</p>
    </article>
    <article class="legal-card">
      <h2>৩. ${tr('শিক্ষার্থী ও অপ্রাপ্তবয়স্কদের গোপনীয়তা', 'Students & Children’s Privacy')}</h2>
      <p>${tr('দশম শ্রেণির শিক্ষার্থীদের কথা মাথায় রেখে এই প্ল্যাটফর্মটি তৈরি করা হয়েছে; আমরা জেনেশুনে কোনো অপ্রাপ্তবয়স্ক বা শিক্ষার্থীর কাছ থেকে ব্যক্তিগত তথ্য সংগ্রহ করি না।', 'Designed for Class 10 students, this platform does not knowingly collect any personal information from children or minors.')}</p>
    </article>
    <article class="legal-card">
      <h2>৪. ${tr('ভবিষ্যতে অ্যানালিটিক্স বা বিজ্ঞাপন সংক্রান্ত তথ্য', 'Future Analytics or Advertising Notice')}</h2>
      <p>${tr('ভবিষ্যতে যদি কখনো Google Analytics বা Google AdSense চালু করা হয়, তবে কুকি (Cookie) ব্যবহারের নিয়ম ও অপ্ট-আউট তথ্যসহ এই গোপনীয়তা নীতি আগে থেকেই হালনাগাদ করা হবে।', 'If third-party analytics or advertising (such as Google Analytics or AdSense) is added in the future, this policy will be updated with cookie disclosures before activation.')}</p>
    </article>
  </div>`, `<a href="index.html">${tr('হোম', 'Home')}</a> › ${tr('গোপনীয়তা নীতি', 'Privacy Policy')}`);
}

function terms() {
  shell(`<section class="legal-hero">
    <small>📜 ${tr('শর্তাবলী ও ডিসক্লেইমার', 'Terms & Disclaimer')}</small>
    <h1>${tr('ব্যবহারের শর্তাবলী ও WBBSE ডিসক্লেইমার', 'Terms of Use & WBBSE Disclaimer')}</h1>
    <p>${tr('সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬ · এই ওয়েবসাইট ব্যবহারের মাধ্যমে আপনি নিচের শিক্ষামূলক শর্তাবলীতে সম্মত হচ্ছেন।', 'Last updated: December 2026 · By using this study resource, you agree to the educational terms below.')}</p>
  </section>
  <div class="legal-grid">
    <article class="legal-card">
      <h2>১. ${tr('WBBSE অ-সংশ্লিষ্টতা ঘোষণা (Non-Affiliation)', 'WBBSE Non-Affiliation Disclaimer')}</h2>
      <p>${tr('“মাধ্যমিক গণিত ২০২৭” একটি সম্পূর্ণ স্বাধীন ও ব্যক্তিগত শিক্ষামূলক ওয়েবসাইট। এটি পশ্চিমবঙ্গ মধ্যশিক্ষা পর্ষদ (WBBSE) বা কোনো সরকারি শিক্ষা প্রতিষ্ঠানের অফিসিয়াল ওয়েবসাইট নয় এবং তাদের দ্বারা অনুমোদিত বা পরিচালিত নয়।', 'Madhyamik Math 2027 is an independent educational study site and is NOT officially affiliated with, authorized by, or endorsed by the West Bengal Board of Secondary Education (WBBSE) or any government body.')}</p>
    </article>
    <article class="legal-card">
      <h2>২. ${tr('বিগত প্রশ্নপত্র ও মৌলিক সমাধান', 'Past Papers & Original Solutions')}</h2>
      <p>${tr('২০২৩–২০২৬ সালের মাধ্যমিক প্রশ্নপত্রের রেফারেন্স শুধুমাত্র শিক্ষার্থীদের পরীক্ষার প্রস্তুতি ও অলাভজনক শিক্ষামূলক অনুশীলনের জন্য সংকলিত হয়েছে। ওয়েবসাইটের সমস্ত ধাপে ধাপে সমাধান, ইন্টারঅ্যাক্টিভ গ্রাফ ও ব্যাখ্যা মৌলিকভাবে তৈরি।', 'Past board question references (2023–2026) are compiled strictly for student practice and non-commercial educational review. All step-by-step solutions, interactive diagrams, and code are original educational content.')}</p>
    </article>
    <article class="legal-card">
      <h2>৩. ${tr('শিক্ষামূলক ব্যবহার ও নির্ভুলতা', 'Educational Use & Accuracy')}</h2>
      <p>${tr('সূত্র, গ্রাফ ও সমাধানগুলো যথাসম্ভব নির্ভুলভাবে তৈরি করা হয়েছে। তবে চূড়ান্ত পরীক্ষার আগে সর্বদা পর্ষদের অনুমোদিত পাঠ্যবই ও বিদ্যালয়ের শিক্ষকের সাথে সিলেবাস এবং উত্তর মিলিয়ে নেওয়ার পরামর্শ দেওয়া হচ্ছে।', 'Formulas, graphs, and solutions are crafted carefully for learning, but are provided "as is" without warranty. Always cross-check official syllabus rules with your WBBSE textbook and teachers.')}</p>
    </article>
  </div>`, `<a href="index.html">${tr('হোম', 'Home')}</a> › ${tr('শর্তাবলী', 'Terms & Disclaimer')}`);
}


function faq() {
  const items = [
    [tr('এই ওয়েবসাইটটি কি সম্পূর্ণ বিনামূল্যে ব্যবহার করা যায়?', 'Is this website completely free to use?'),
     tr('হ্যাঁ, মাধ্যমিক গণিত ২০২৭-এর প্রতিটি অধ্যায়, সূত্র, ইন্টারঅ্যাক্টিভ গ্রাফ, 90+ ল্যাব এবং ২০২৩–২০২৬ বোর্ড সমাধান সম্পূর্ণ বিনামূল্যে ব্যবহার করা যায়।', 'Yes, every chapter, formula, interactive graph, 90+ Lab question, and 2023–2026 board solution is 100% free.')],
    [tr('এটি কি পশ্চিমবঙ্গ মধ্যশিক্ষা পর্ষদ (WBBSE)-এর অফিসিয়াল ওয়েবসাইট?', 'Is this an official WBBSE website?'),
     tr('না, এটি শিক্ষার্থীদের পরীক্ষার প্রস্তুতির জন্য তৈরি একটি স্বাধীন শিক্ষামূলক ওয়েবসাইট। পর্ষদের অফিসিয়াল নোটিশের জন্য সর্বদা wbbse.wb.gov.in দেখুন।', 'No, this is an independent educational study resource for students. Always check wbbse.wb.gov.in for official board notices.')],
    [tr('আমার সমাধান করা অধ্যায় বা থিম কি সেভ থাকে?', 'Are my solved chapters and theme settings saved?'),
     tr('হ্যাঁ, আপনার ব্রাউজারের localStorage-এ ডার্ক/লাইট থিম, ভাষা, ফন্ট সাইজ এবং অনুশীলনীর অগ্রগতি সংরক্ষিত থাকে—এর জন্য কোনো লগইন বা অ্যাকাউন্ট লাগে না।', 'Yes, your theme, language, font size, and practice progress are saved locally in your browser via localStorage with zero sign-up required.')],
    [tr('একই ওয়েবসাইটে বাংলা ও ইংরেজি দুটোই কীভাবে দেখব?', 'How do I switch between Bengali and English?'),
     tr('ওপরের নেভিগেশন বারে থাকা EN / বাং বাটনে ট্যাপ করলেই পুরো ওয়েবসাইট বাংলা বা ইংরেজিতে বদলে যাবে।', 'Tap the EN / বাং button in the top bar anytime to switch between Bengali and English.')]
  ];
  shell(`<section class="legal-hero">
    <small>❓ ${tr('সাধারণ প্রশ্নোত্তর', 'Frequently Asked Questions')}</small>
    <h1>${tr('সাধারণ প্রশ্নোত্তর (FAQ)', 'Frequently Asked Questions (FAQ)')}</h1>
    <p>${tr('ওয়েবসাইট ব্যবহার, সিলেবাস, প্রাইভেসি ও বোর্ড প্রস্তুতি সম্পর্কে সাধারণ প্রশ্নের উত্তর।', 'Common questions about using the study platform, syllabus coverage, and privacy.')}</p>
  </section>
  <div class="faq-list">
    ${items.map((it, i) => `<div class="faq-item ${i === 0 ? 'open' : ''}"><button type="button" class="faq-q"><span>${it[0]}</span><span class="faq-chev">▾</span></button><div class="faq-a">${it[1]}</div></div>`).join('')}
  </div>`, `<a href="index.html">${tr('হোম', 'Home')}</a> › FAQ`);
  $$('.faq-q').forEach(btn => btn.onclick = () => btn.closest('.faq-item').classList.toggle('open'));
}

({index: home, chapter, solution, advance, advsol, privacy, terms, faq})[document.body.dataset.page]();