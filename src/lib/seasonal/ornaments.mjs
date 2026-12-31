import { emblem } from './emblems.mjs';

// Original small-scale vector work for the page margins, signature and flourish.
// All inputs below come from this module. No DOM, external images or animation.
const rainbow = ['#e85961', '#f69149', '#f7c54e', '#3fa881', '#4085d6', '#8b5ac7'];
const sea = ['#66bbb3', '#278f9b', '#25627e', '#dfab55'];
const sky = ['#96a9d9', '#6788ba', '#787abe', '#e1b361'];
const pine = ['#4aa591', '#1f7b68', '#0e6459', '#c25152'];
const blossom = ['#e9856e', '#d65547', '#a7383b', '#e1aa4e'];
const violet = ['#9473bf', '#6d56aa', '#ba87c7', '#4e998c'];
const redbud = ['#cb5b93', '#86439e', '#e485ad', '#3d9480'];
const blue = ['#75bbd7', '#4783c1', '#3955a0', '#c69851'];

const harvest = ['#d56a43', '#c28338', '#948244', '#e7ac47'];

// Accent, page tint, dark ground, palette and border motif.
const themes = {
  pride:         ['#7452aa', '#f6f3fd', '#101831', rainbow, 'flag'],
  'dragon-boat': ['#087a78', '#eff8f5', '#0b202e', sea, 'wave'],
  christmas:     ['#107361', '#f1f7f5', '#0a1d29', pine, 'holly'],
  spring:        ['#ac3928', '#fff6ec', '#1d1725', blossom, 'lantern'],
  lantern:       ['#a33f29', '#fff8ec', '#13172b', blossom, 'lantern'],
  'mid-autumn':  ['#7854a1', '#f7f5ff', '#131b33', sky, 'moon'],
  'new-year':    ['#865420', '#fff9f2', '#0c192b', sky, 'firework'],
  halloween:     ['#a74918', '#fff8f0', '#17182b', ['#e38440','#edac46','#63488d','#805598'], 'bat'],
  tsinghua:      ['#714097', '#fbf6ff', '#14192d', redbud, 'flower'],
  moon:          ['#435c9e', '#f1f7ff', '#0c192b', sky, 'moon'],
  light:         ['#135e9c', '#eef7fd', '#0c192b', rainbow, 'prism'],
  sight:         ['#126f7d', '#eff9fa', '#0c192b', sea, 'iris'],
  pi:            ['#4d5999', '#f4f6ff', '#0c192b', sky, 'pi'],
  photography:   ['#446193', '#f2f7ff', '#0c192b', blue, 'aperture'],
  science:       ['#355e99', '#f0f8ff', '#0c192b', blue, 'orbit'],
  accessibility: ['#454a9b', '#f5f4fe', '#0c192b', violet, 'access'],
  laba:               ['#96532e', '#fff8ef', '#211c26', harvest, 'sprig'],
  'african-culture':  ['#935019', '#fff9ec', '#0b2026', ['#dd582c','#d89a16','#157955','#34334a'], 'weave'],
  jingzhe:            ['#306f59', '#f4faf3', '#122330', ['#69a388','#da8193','#2d7e6a','#e3ae50'], 'rain'],
  women:              ['#74438a', '#fbf6fe', '#1b162d', ['#9871b6','#be5f89','#438671','#e8aa3b'], 'sprig'],
  'eid-al-fitr':      ['#126a53', '#f0f8f3', '#092330', ['#40a688','#43925a','#256b62','#dcad4b'], 'weave'],
  nowruz:             ['#377237', '#f3faef', '#111f27', ['#5da548','#32755c','#8376b9','#d05952'], 'sprig'],
  qingming:           ['#346956', '#eff7f6', '#10202a', pine, 'rain'],
  'world-book':       ['#88512e', '#fff9ec', '#152134', harvest, 'pages'],
  'may-day':          ['#a3412c', '#fff8ee', '#0e2029', ['#d9573e','#258789','#e5a126','#357b92'], 'braid'],
  running:            ['#0a6d73', '#eef8f9', '#0b202d', ['#f17850','#4d9eb0','#327a80','#edb95b'], 'track'],
  music:              ['#915223', '#fff8f0', '#191c33', ['#d7814f','#397b92','#63559c','#dda444'], 'staff'],
  'sao-joao':         ['#a04429', '#fff7ef', '#13202b', ['#e86c40','#efb837','#228e92','#5371ad'], 'flags'],
  tanabata:           ['#416647', '#f3faf5', '#102130', ['#78a242','#d95b70','#4a91aa','#d6a035'], 'stars'],
  friendship:         ['#8e502b', '#fff7ef', '#0c1b35', ['#e58750','#4c819c','#508479','#e0aa55'], 'braid'],
  qixi:               ['#6d4b93', '#f9f5ff', '#111a32', violet, 'stars'],
  'white-dew':        ['#206c66', '#f1f9f6', '#0e1e2f', sea, 'rain'],
  'sign-languages':   ['#1d6575', '#f1f7fa', '#0b1d30', ['#e18054','#208b92','#815fa9','#d5a144'], 'braid'],
  chongyang:          ['#924c21', '#fff8ed', '#151c30', harvest, 'ridge'],
  'dia-de-muertos':   ['#834180', '#fff5f0', '#201731', ['#d86826','#93589e','#168a81','#eaa127'], 'lace'],
  'light-snow':       ['#395c8b', '#f1f7ff', '#0b1a32', blue, 'frost'],
  mountain:           ['#315f82', '#eef7fa', '#0e1a2d', blue, 'ridge'],
};

const many = (n, draw) => Array.from({length: n}, (_, i) => draw(i)).join('');
const circle = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const fill = (d,c) => `<path d="${d}" fill="${c}"/>`;
const line = (d,c,w=1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const group = (tf,body) => `<g transform="${tf}">${body}</g>`;
const at = (x,y,s,body) => group(`translate(${x} ${y}) scale(${s})`,body);
const repeat = (n,x,y,f) => many(n,i=>group(`rotate(${360*i/n} ${x} ${y})`,f(i)));
const star = (x,y,r,c='#dca345') => at(x,y,r,fill('M0-1Q.1-.1.83 0Q.1.1 0 1Q-.1.1-.83 0Q-.1-.1 0-1',c));
const url = (w,h,body) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">${body}</svg>`;
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
};

// The short stroke sits under the last word of “Beyond the Lab”.
function flourish(name, p) {
  if (name === 'flag') return many(6,i => group('translate(0 '+i*1.45+')',
      fill('M1 9C41-2 112 13 157 2C121 15 41 1 1 9',p[i])))
      +star(162,7,6);
  if (name === 'wave') return many(3,i => group('translate(0 '+i*3+')',
      line('M3 7Q20-2 41 6T79 6T117 6T154 6',p[i],1.8))) + circle(161,8,3,p[3]);
  if (name === 'holly') return line('M3 15Q66-2 148 9',p[1],2)
      +many(8,i=>at(116-i*8,7-i*.17,.75,fill('M0 0L-17-8Q-13-1 0 0L-12 9Q-3 8 0 0',p[i%3])))
      +circle(146,7,4,p[3])+circle(154,11,4,p[3])+circle(155,3,3,p[3]);
  return fill('M1 13Q52-5 150 8Q63 5 1 13',p[0])
    +line('M54 14Q93 8 134 11',p[1],1.4)+star(155,8,7,p[3])+star(165,4,3,p[0]);
}

function snow(x,y,r,c) {
  return at(x,y,r/10,repeat(6,0,0,()=>line('M0 0V-10M-3-8L0-5L3-8',c,1.15)));
}

// Two separate sweeps track the top and bottom of the grid at any page height.
// The central area stays clear of the research, bio and hobbies copy.
function borders(name, p, mark) {
  const detail = at(4,0,5/3,mark);
  const [a,b,c,d] = p;
  let upper = '', lower = '';
  if (name === 'flag') {
    upper = many(6,i => fill(
      `M-10 ${84+i*18}C240 ${-120+i*8} 420 ${480+i*6} 990 ${99+i*8}Q1260 ${-79+i*10} 1450 ${70+i*23}V${93+i*23}Q1260 ${-69+i*10} 990 ${107+i*8}C420 ${486+i*6} 240 ${-112+i*8} -10 ${102+i*18}Z`,p[i]));
    lower = many(6,i => fill(
      `M-10 ${22+i*15}C230 ${-89+i*20} 746 ${359+i*6} 1450 ${33+i*15}V${48+i*15}C746 ${365+i*6} 230 ${-69+i*20} -10 ${37+i*15}Z`,p[5-i]));
  } else if (name === 'wave') {
    const crest = fill('M-12 107Q30 115 62 69C112-6 163 0 163 51C141 20 111 48 125 67Q111 56 104 75Q126 143 216 70Q172 147 63 148L-12 174Z',a)
      + fill('M-8 161Q37 152 69 91Q88 53 108 51Q97 57 99 83C122 159 230 63 334 111L403 156L-8 193Z',b)
      + fill('M-12 178Q65 174 88 88Q84 196 190 140Q341 61 486 171L-12 210Z',c)
      + many(6,i=>group('translate('+(-i*7)+' '+i*5+')',line('M-3 124Q39 109 71 68T137 27','#ecfffd',1.7)))
      + many(5,i=>group('translate(0 '+i*9+')',line('M-1 177Q68 155 86 106M106 135Q147 167 234 127T420 141','#f2ffff',2)))
      + circle(51,52,5,b)+circle(75,32,3,c)+circle(107,15,5,a)+circle(167,66,3,b);
    upper = circle(1296,97,76,d) + at(0,-20,1.08,crest)
      + group('translate(1440 9) scale(-.81 .81)',crest)
      + many(4,i=>group('translate(0 '+(i*7)+')',line('M220 56Q361 10 580 60T938 47T1270 57',i===0?d:b,1.8)));
    lower = at(-32,35,1.08,crest)+group('translate(1440 15) scale(-1.17 1.17)',crest)
      + many(6,i=>group('translate(0 '+(i*7)+')',line('M-14 201C336-20 714 268 1121 157T1489 124',i===0?d:a,2)));
  } else if (name === 'holly') {
    const twig = line('M-5 4Q86 53 308 31',c,3)
      +many(16,i=>group(`translate(${12+i*18} ${10+37*i/16}) rotate(${16-i})`,
        line('M0 0L-30-17M0 0L-32 17M0 0L-31-10M0 0L-30 10',p[i%3],2.8)))
      +at(99,6,1.5,detail)+at(255,20,1,detail);
    upper = twig+group('translate(1440 0) scale(-1 1)',twig)
      + many(14,i=>snow(57+i*100,i%2?42:19,9+(i%3)*5,p[i%3]));
    lower = many(13,i=>snow(16+i*117,90+(i*57)%111,10+(i%4)*6,p[i%3]));
  } else if (name === 'weave') {
    const band = many(16,i => group(`translate(${i*23} 0)`,
      fill('M0 14 11 3 22 14 11 25Z',p[i%4]) + fill('M7 14 11 10 15 14 11 18Z',p[(i+2)%4])))
      + line('M0 0H368M0 28H368',b,2);
    upper = group('translate(-10 8) rotate(5)',band)+group('translate(1450 8) scale(-1 1) rotate(5)',band);
    lower = group('translate(1440 195) rotate(180)',upper);
  } else if (name === 'sprig' || name === 'rain') {
    const branch = line('M-8 8Q126 52 316 26',b,2)
      + many(12,i => group(`translate(${i*24} ${10+(.67*i-.041*i*i)*9}) rotate(${26-i*4})`,
        fill('M0 0Q11-18 26-16Q17-4 0 0M0 0Q12 3 18 22Q3 18 0 0',p[i%3])))
      + (name === 'rain' ? many(9,i=>line(`M${30+i*45} 9l-10 28`,a,2)) : many(6,i=>circle(i*50,17+(i%3)*14,5,d)));
    upper = branch + group('translate(1440 0) scale(-1 1)',branch);
    lower = group('translate(1440 190) rotate(180)',upper);
  } else if (name === 'flags' || name === 'lace') {
    const flags = line('M0 4Q180 74 360 4',c,2)
      + many(10,i => group(`translate(${i*36+18} ${10+1.4*i*(9-i)}) rotate(${18-4*i})`,
        name === 'flags'
          ? fill('M-14 0H14V33L0 23-14 33Z',p[i%4])
          : fill('M-15 0H15V22Q8 35 0 27Q-8 35-15 22ZM0 21L8 13 0 5-8 13Z',p[i%4])));
    upper = many(4,i=>group(`translate(${i*360} 0)`,flags));
    lower = group('translate(0 90)',upper);
  } else if (name === 'ridge') {
    const ridges = many(3,i=>group(`translate(0 ${i*19})`,
      fill('M0 80 90 16 143 58 197 31 331 101 520 145H0Z',p[i])));
    upper = ridges + group('translate(1440 -4) scale(-1 1)',ridges) + circle(1190,31,22,d);
    lower = group('translate(0 62)',upper);
  } else if (name === 'frost') {
    const flakes = many(17,i=>snow(23+i*87,17+(i*47)%58,8+(i%5)*4,p[i%3]));
    upper = flakes;
    lower = group('translate(0 103)',flakes);
  } else if (name === 'staff' || name === 'stars' || name === 'braid') {
    const count = name === 'staff' ? 5 : 3;
    const sweep = many(count,i=>group(`translate(0 ${i*8})`,
      line(`M-10 45Q125 ${-5+i*9} 350 31T794 67T1250 ${33-i*13}T1450 50`,p[i%4],name === 'braid'?5:1.6)));
    upper = sweep + (name === 'staff'
      ? at(62,5,1.36,detail)+at(1308,15,1.05,detail)
      : name === 'stars' ? star(140,38,22,d)+star(1260,30,19,d) : '');
    lower = group('translate(1440 205) rotate(180)',sweep);
  } else if (['iris','orbit','aperture','pi','prism','access','pages','track'].includes(name)) {
    const arc = many(9,i=>line(`M-5 ${66+i*10}C240 ${-36+i*7} 516 ${10+i*9} 768 ${85+i*28}S1140 ${2-i*6} 1460 ${34+i*10}`,p[i%p.length],2));
    upper = arc+circle(110,23,9,d)+circle(1310,41,7,c);
    lower = group('translate(1440 220) rotate(180)',arc);
  } else {
    upper = circle(1288,118,98,d)+many(4,i=>group(`translate(0 ${i*9})`,
      line('M-20 80Q100 4 230 39C511 106 816 140 1234 47Q1352 20 1468 80',p[i],2)));
    lower = many(5,i=>group(`translate(0 ${i*9})`,
      line('M-7 116C273 280 650 10 1091 154Q1287 217 1460 129',p[i%4],2)));
    if (name === 'lantern' || name === 'flower' || name === 'bat') {
      upper += at(42,1,1.7,detail) + at(1324,14,1.45,detail);
      lower += at(1390,110,1.1,detail);
    }
  }
  const glints = many(15,i=>star(24+i*99,14+(i*79)%42,4+(i*5)%11,i%2?'#cc8a28':p[1]));
  return {
    sky: url(1440,310,upper + glints),
    shore: url(1440,310,lower + group('translate(0 113)',glints)),
  };
}

export function pageTreatment(id, theme = 'light') {
  const mark = emblem(id, theme);
  const [tone,tint,ink,colors,name] = themes[id];
  return {
    tone,tint,ink,
    emblem: url(24,24,mark),
    ribbon: url(168,20,flourish(name,colors)),
    ...borders(name,colors,mark),
  };
}
