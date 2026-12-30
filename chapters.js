/* Chapter list. f = chapter module suffix (ch_<f>.js) or 'core' if registered in ch_all.js */
const BR = {
  ar: ['পাটিগণিত', 'Arithmetic', '#fbbf24', '#b45309'],
  al: ['বীজগণিত', 'Algebra', '#2dd4bf', '#0f766e'],
  ge: ['জ্যামিতি', 'Geometry', '#a78bfa', '#6d28d9'],
  tr: ['ত্রিকোণমিতি', 'Trigonometry', '#38bdf8', '#0369a1'],
  me: ['পরিমিতি', 'Mensuration', '#4ade80', '#15803d'],
  st: ['পরিসংখ্যান', 'Statistics', '#fb923c', '#c2410c']
};

const CHS = [
  {id:'si',      b:'ar', t:'সরল সুদকষা',                        en:'Simple Interest',            i:'🏦', f:'si'},
  {id:'ci',      b:'ar', t:'চক্রবৃদ্ধি সুদ ও সমহার বৃদ্ধি/হ্রাস', en:'Compound Interest',          i:'💰', f:'ci'},
  {id:'ratio',   b:'ar', t:'অনুপাত ও সমানুপাত',                  en:'Ratio & Proportion',         i:'⚖️', f:'all'},
  {id:'part',    b:'ar', t:'অংশীদারি কারবার',                    en:'Partnership',                i:'🤝', f:'all'},
  {id:'quad',    b:'al', t:'দ্বিঘাত সমীকরণ',                     en:'Quadratic Equations',        i:'🧮', f:'quad'},
  {id:'sim',     b:'ge', t:'সদৃশতা ও পিথাগোরাস',                 en:'Similarity & Pythagoras',    i:'📐', f:'all'},
  {id:'circle',  b:'ge', t:'বৃত্ত সংক্রান্ত উপপাদ্য',              en:'Circle Theorems',            i:'⭕', f:'all'},
  {id:'tangent', b:'ge', t:'বৃত্তের স্পর্শক',                      en:'Tangents to a Circle',       i:'🎯', f:'all'},
  {id:'cons',    b:'ge', t:'জ্যামিতিক অঙ্কন',                     en:'Constructions',              i:'✏️', f:'all'},
  {id:'trig',    b:'tr', t:'ত্রিকোণমিতিক অনুপাত ও অভেদ',           en:'Trigonometric Ratios',       i:'🔺', f:'all'},
  {id:'hd',      b:'tr', t:'উচ্চতা ও দূরত্ব',                     en:'Heights & Distances',        i:'🗼', f:'all'},
  {id:'cuboid',  b:'me', t:'আয়তঘন ও ঘনক',                       en:'Cuboid & Cube',              i:'📦', f:'all'},
  {id:'cyl',     b:'me', t:'লম্ব বৃত্তাকার চোঙ',                   en:'Right Circular Cylinder',    i:'🥫', f:'all'},
  {id:'cone',    b:'me', t:'লম্ব বৃত্তাকার শঙ্কু',                  en:'Right Circular Cone',        i:'🍦', f:'all'},
  {id:'sph',     b:'me', t:'গোলক ও অর্ধগোলক',                    en:'Sphere & Hemisphere',        i:'🔮', f:'all'},
  {id:'mean',    b:'st', t:'গড় (Mean)',                         en:'Mean',                       i:'📊', f:'all'},
  {id:'median',  b:'st', t:'মধ্যমা ও ওজিভ',                       en:'Median & Ogive',             i:'📈', f:'all'},
  {id:'mode',    b:'st', t:'ভূয়িষ্ঠক (Mode)',                    en:'Mode',                       i:'🏆', f:'all'}
];