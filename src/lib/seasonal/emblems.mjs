// Seasonal pins. The 24 × 24 canvas includes a little air around each silhouette.
// Designed to sit beside 20 px bold type. Paths are local to one SVG data URL.
const ink = '#253355';
const gold = '#f8b43c';
const ivory = '#fff8dc';
const jade = '#117c73';

const path = (d, fill, stroke, width = 1.35) =>
  `<path d="${d}" fill="${fill}"` +
  (stroke ? ` stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"` : '') + '/>';
const line = (d, color, width) => path(d, 'none', color, width);
const dot = (cx, cy, r, fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const group = (transform, art) => `<g transform="${transform}">${art}</g>`;

function newYear() {
  // A striped cracker with two curled streamers.
  return path('M2.6 20.5 7.9 7.2 17 16.1 3.5 21.4Q2 22 2.6 20.5Z', gold, '#a66428')
    + path('M4.5 16.9 5.9 13.4 10.4 18 6.9 19.4ZM6.7 11.1 7.9 8.1 15.8 16 12.6 17.2Z', '#dd4750')
    + path('M8 7.3C11.4 5.9 18.1 12.4 16.9 16.1 13.6 17.2 6.8 10.4 8 7.3Z', '#713b60', '#fbd378', 1.1)
    + line('M12 10Q15 7 13.5 5T14 2.5', '#438ede', 2.2)
    + line('M14.6 12.2C19 7 19 14.1 22 9.6', '#ce555e', 1.9)
    + path('M18.3 2.4 21.4 4 19.8 7.1 16.8 5.5Z', '#efab30')
    + dot(7.6,3.5,1.5,'#5ba599') + dot(20.6,16,1.4,'#755abb');
}

function spring() {
  // A cinnabar lantern with gilt fittings.
  return line('M12 2.8V20', '#b46a22', 1.7)
    + path('M8 3H16V6H8ZM8 16H16V19H8Z',gold,'#b7601d',1)
    + path('M12 4.9C24.5 4.9 24.5 17.1 12 17.1S-.5 4.9 12 4.9Z','#ca3442','#9d3039',1.1)
    + path('M12 5.4C19.5 5.4 19.5 16.6 12 16.6S4.5 5.4 12 5.4Z','#f45640','#edac49',1.2)
    + line('M12 5.7V16.2','#ffcf70',1.5)
    + line('M8.8 3.1H15.2M9.4 18.2H14.6','#ffcd6d',1.5)
    + path('M11 19.1H13L14 22.1H10Z','#e34d38');
}

function lantern() {
  // A bowl of steaming tangyuan, distinct from the Spring Festival lantern.
  const riceBall = (x,y) => dot(x,y,3.55,'#be712e') + dot(x,y,2.72,ivory)
    + dot(x-.6,y-1,1.2,'#ffffff');
  return line('M9 5C6.8 3.8 10 3 8.9 1.8M15.6 5.1C13.4 3.9 16.5 3.2 15.4 2','#e4a044',1.5)
    + path('M2 11Q12 5 22 11L12 15Z','#f4aa3c','#ba512a',1.15)
    + riceBall(12,8.5) + riceBall(6.6,10.7) + riceBall(17.4,10.7)
    + line('M8 21H16','#b03736',2.3)
    + path('M2 11.6Q12 15.1 22 11.6Q20.7 20.6 12 20.6T2 11.6Z','#cd3643','#9c293b',1.1)
    + path('M4.4 13.2Q10 14.6 18 13.5C15 19.5 6.8 19.5 4.4 13.2Z','#f05a38')
    + line('M2 11.5Q12 14.8 22 11.5','#ffca62',1.8)
    + path('M12 14.3 14.2 16.5 12 18.7 9.8 16.5Z',ivory);
}

function fishLantern() {
  // The illuminated goldfish in the nighttime Lantern Festival prints.
  return path('M9.4 8Q12 1.4 17.9 4.7L14.6 10.8 15.7 15Q15.3 20.6 9.3 20L10.8 15Z','#ea5940','#aa462d',1)
    + path('M15.2 12Q17.9 6.9 22.3 6.4C20.2 10.3 21 12.3 22.3 16.9Q17.8 16.6 15.2 12Z',gold,'#ca482f',1.2)
    + path('M1.7 12.2C4.5 4 13.5 5.1 17 11.7 13.6 18.3 5.3 20 1.7 12.2Z','#fa9239','#bf4627')
    + path('M3.4 13Q9.5 15.6 15.4 12C11.4 18.1 5.7 17.6 3.4 13Z','#ffdd82')
    + path('M11.5 10Q12.3 13.3 8.7 13.6Q12 15.5 14 11.9Z','#d7492d')
    + dot(6.3,10.9,1.95,ivory) + dot(6,10.8,1.23,ink);
}

function piDay() {
  // Three quarters of a berry pie and a lifted slice.
  return path('M10.7 2.6A9.3 9.3 0 1 0 21.4 13.3H10.7Z','#ffcb69','#af6035',1.25)
    + path('M9.2 5A7.1 7.1 0 1 0 19 14.8H9.2Z','#a13459')
    + line('M5.3 8.2 15.9 18.8M4.3 13.7 10.3 19.5M13.4 14.4 8.9 19M9.3 11.5 5.1 15.7','#ffcb69',1.5)
    + path('M13.5 10.5V2Q20.8 3.2 22 10.5Z','#faa84b','#b15a30',1.3)
    + path('M15.2 8.9V5Q17.9 6.3 18.9 8.9Z','#b43a56');
}

function redbud() {
  // The flowers sit close to the wood. Use two tones to separate the folded petals.
  const bloom = (x,y,r,s) => group(`translate(${x} ${y}) rotate(${r}) scale(${s})`,
    path('M0 .5C-6-1-4.9-6.3-1.7-4.7C-2-9.1 3.5-8.6 2.4-4.2C6.8-5.8 6.3-.2 0 .5Z','#a32776')
    + path('M0-.7C-1.1-4.4-5.5-1.9-4-4.4Q-2.5-6.6-.3-3.7C-.6-8.4 4.7-8.6 2-3.2Q7-5 4.4-1.8Q2.3-.2 0-.7Z','#ea4b98')
    + path('M.1-.5C-4.9-1.7-3-4.6-.1-2.9C2.1-5 3.4-2.2.1-.5Z','#ff93bb')
    + dot(.1,-2.1,.8,'#fff3be'));
  return line('M3.2 21.1Q9 13 19.4 6M9.8 13.8 6.2 9.6M13.3 10.6 17.8 13.5','#91516b',2)
    + path('M8.6 16.2Q5.4 15.8 2 11.7C.3 20.3 6.6 20.4 8.6 16.2Z',jade)
    + path('M9 16.3C16 14.4 13.8 20.6 18.2 20.1C14.3 23.2 8.3 22.2 9 16.3Z','#429e83')
    + bloom(8.7,12.1,-29,1) + bloom(15.2,9.1,16,1) + bloom(13.2,12,89,.94);
}

function daylight() {
  // The incident beam bends at the entry face and meets the spectrum at the exit.
  return path('M9.9 2.3 2.2 19.8H16.5L20 17.6 13.3 3.4Z','#266294','#2e5785',1.15)
    + path('M9.9 2.3 16.5 19.8 20 17.6 13.3 3.4Z','#72cdda')
    + path('M9.9 2.3 10.3 10.4 3.4 18.2Z','#55b7d3')
    + path('M4 18.1 13.5 14.7 15.2 18.1Z','#489cc0')
    + line('M4.1 18.9H15.9L9.8 3.3','#bbebf6',1.3)
    + line('M1.8 13.6 6.3 10.3 13 10.3','#db8930',2.5)
    + line('M1.8 13.6 6.3 10.3 13 10.3','#fffbed',1.5)
    + path('M12 9.2 23 9.2V12.4L12.5 11Z','#ec4852')
    + path('M12.3 9.9 23 12V15.2L12.8 11.3Z','#ffc43f')
    + path('M12.5 10.6 23 14.6V18L13 11.7Z','#25bba0')
    + path('M12.8 11.3 23 17.5V20.9L13.2 12.2Z','#7463cc');
}

function zongzi() {
  return path('M2.4 15.2 9.9 4.2Q11.7 1 14.1 4.2L21.6 15.2Q23 17.6 20.2 18.6L13 21Q12 21.4 10.9 21L3.6 18.6Q1 17.6 2.4 15.2Z','#47ba8f','#0a695a')
    + path('M3.9 13.9 19.7 18 12.2 20.6 3.6 17.7Q2.6 16.8 3.9 13.9Z','#137768')
    + path('M20.4 14.6 8.3 19.4 12.3 20.7 20.3 17.9Q21.9 17.2 20.4 14.6Z','#219775')
    + path('M7.4 9.6 10.9 4.3Q12.2 2.9 13.2 4.3L16.5 9.4 11.7 11Z','#fff0c7')
    + line('M5.6 11.9Q12 15.2 18.4 11.9M12 14V20.7','#fbd567',1.65)
    + path('M11.8 13.9C2.5 10.9 10 7.3 11.8 13.9 14.5 7.1 20.5 12.4 11.8 13.9Z','none','#ffdd75',1.4);
}

function lunar() {
  return dot(12,12,9.9,'#657fab')
    + path('M15.9 4A8.9 8.9 0 1 0 15.3 20.2Q21.2 11.6 15.9 4Z','#d7e2f2')
    + path('M13.2 3.4A8.8 8.8 0 0 0 4.9 17.1Q4.8 5.4 13.2 3.4Z','#fff9e5')
    + dot(13.7,8.1,2.6,'#859dbf')+dot(8.5,14,2.1,'#94a9c9')
    + dot(14.8,16.8,1.4,'#aabdd4')+dot(8,8.9,1,'#b1c2d8');
}

function camera() {
  return path('M4.3 6.3H7L8.1 3.7H14.8L16.5 6.3H20Q22 6.3 22 8.6V17.6Q22 20 19.6 20H4.3Q2 20 2 17.6V8.6Q2 6.3 4.3 6.3Z','#f7d191','#5f6284',1.3)
    + path('M2.4 9.2H21.6V17.6Q21.6 19.5 19.7 19.5H4.3Q2.4 19.5 2.4 17.6Z',ink)
    + dot(12.5,12.8,6.5,'#dce7ef')+dot(12.5,12.8,5,ink)
    + dot(12.5,12.8,3.5,'#318ca4')+dot(13.3,13.4,2.4,'#16537f')
    + dot(11.3,11.3,1.2,'#e7fffb')+dot(5.1,11.8,1,'#ff8853');
}

function moonRabbit() {
  return dot(12,12,9.9,'#d9882c')+dot(12,12,9,'#ffbd49')
    + path('M7.6 8.5C.5 6.2 2.2 2.9 9.3 6.9 5.3 1.1 9.8.2 12.7 9.4Q16.9 9.3 18.2 13 20.8 12.6 20.2 15.1Q19.9 16.9 18.2 17.1C16.9 19.5 9.9 19 6.8 18.3Q5.5 16.7 8.8 15.1Q3.3 15 5.8 10.3Q6.6 9 7.6 8.5Z',ivory,'#b3672d',1.1)
    + path('M9.8 18Q9.4 12 15.4 12.6Q11.4 13 12.8 16.2L15.6 17.8Z','#f0cfa7')
    + dot(8.3,11.6,1.08,ink);
}

function sight() {
  return path('M1.2 12Q12-4.1 22.8 12Q12 28.1 1.2 12Z','#e9fff9','#176171',1.5)
    + dot(12,12,6.9,'#157186')+dot(12,12,5.4,'#44c5ba')
    + path('M6.8 11.5Q9 7.9 12.9 9Q16 9.7 17.5 13A5.5 5.5 0 0 0 6.8 11.5Z','#2b969e')
    + dot(12,12,3.7,'#142c4d')+dot(10,9.8,1.9,'#f6fff8')
    + dot(14.8,14.6,.85,'#caefe1');
}

function halloween() {
  return dot(12,12,9.8,'#fb973e')
    + path('M3.6 5 9.1 8.7Q12.1 8 15.1 8.7L20.1 5 20.6 14Q20.2 20.6 12 21.1 3.7 20.8 3.3 14Z','#29243b','#ea853b',1.2)
    + path('M5 8 7 9.8 5 11ZM19.1 8 17 9.9 19.1 11Z','#ec7760')
    + path('M5.7 12Q10.5 11.8 10.7 15 6.7 16.2 5.7 12ZM18.4 12Q13.8 11.8 13.4 15 17.5 16.2 18.4 12Z','#ffdd68')
    + path('M10.6 16.2H13.4L12 17.9Z','#ed8d85');
}

function science() {
  return path('M9 3.6V9.3L3.9 17.7Q2.4 21 6.1 21H17.9Q21.6 21 20.1 17.7L15 9.3V3.6Z','#eaf9ff','#356593',1.5)
    + path('M7.8 12.8C10.7 10.3 13 15.8 16.2 12.8L19.3 18.4Q20.2 20 17.9 20H6.1Q3.8 20 4.7 18.4Z','#39bbba')
    + path('M5 19.6Q10 19.8 17 14L19.2 18.5Q19.8 20 18 20H6Z','#2689aa')
    + line('M8 3H16','#3c70a8',2.5)
    + dot(10.7,16.9,1.25,'#c8ffff')+dot(13.2,10,1,'#49babb');
}

function christmas() {
  return path('M10 16H14V21.7H10Z','#a55a30')
    + path('M12 1.9 18.4 9H16.1L20 14.3H17.7L21.2 18.7Q12 21 2.8 18.7L6.7 14.3H4.1L8 9H5.5Z','#118069','#086456',1)
    + path('M12 3.2 6.7 8.6Q11 9.3 14.4 8L8 13.1 16 13.4Q8.4 14 4.6 18.3L7.7 14H5L9.3 8.6Z','#3eb47a')
    + path('M12 1 13.2 3 15.7 3.4 13.9 5.3 14.3 7.4 12 6.5 9.7 7.4 10 5.3 8.3 3.4 10.8 3Z','#ffc34e')
    + dot(8.7,12.2,1.3,'#ffda78')+dot(14.3,10.9,1.35,'#f65250')
    + dot(15.9,16.3,1.3,'#ffda78')+dot(9.8,17,1.35,'#f65250');
}

function pride() {
  // Slight overlap along the wave avoids antialias seams at 1×.
  const stripes = ['#e44856','#ff833b','#ffd34b','#2fb588','#2581d0','#7b4eb4'];
  return stripes.map((color,i) => group(`translate(0 ${i*2.3})`,
    path('M2 7C10.3 9.9 12.7-.3 22 3.8V6.6C13 2.5 10.3 12.7 2 9.8Z',color))).join('')
    + path('M11.6 6Q14.3 4 17.2 3V17.3Q14.3 18.1 11.6 20Z','#ffffff26');
}

function keyboard() {
  // Tab key with a single, optically centered key legend.
  return path('M2 7Q2 3 6 3H18Q22 3 22 7V17Q22 21 18 21H6Q2 21 2 17Z','#62539c','#433879',1.1)
    + path('M2.5 7Q2.5 3.6 6 3.6H18Q21.5 3.6 21.5 7V14.3Q21.5 17.7 18 17.7H6Q2.5 17.7 2.5 14.3Z','#b9adff')
    + path('M3 7Q3 4 6 4H18Q21 4 21 7V9L3 13Z','#dbd4ff')
    + line('M5.9 10.8H13.4M10.2 7.3 13.8 10.8 10.2 14.3M17.2 7.3V14.3','#382c69',2);
}

const pins = {
  'new-year': newYear, spring, lantern, pi: piDay, tsinghua: redbud, light: daylight,
  'dragon-boat': zongzi, moon: lunar, photography: camera, 'mid-autumn': moonRabbit,
  sight, halloween, science, christmas, pride, accessibility: keyboard,
};

export function emblem(id, theme) {
  if (id === 'lantern' && theme === 'dark') return fishLantern();
  return pins[id]();
}
