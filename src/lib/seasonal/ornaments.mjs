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
  } else if (['iris','orbit','aperture','pi','prism','access'].includes(name)) {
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
