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

function grain() {
  return group('rotate(38 12 12)',
    line('M12 8V23', '#a45c28', 1.7)
    + path('M12 .6Q7.7 5 12 8Q16.3 5 12 .6', gold, '#b47623', .85)
    + [0, 1, 2].map(i => group(`translate(0 ${i * 4.6})`,
      path('M11.6 11.7Q6 11.5 6 5.9Q11.5 6.4 11.6 11.7Z', '#f6c255', '#ae6329', .75)
      + path('M12.4 11.7Q18 11.5 18 5.9Q12.5 6.4 12.4 11.7Z', '#e98a34', '#a8582b', .75)
    )).join(''));
}

function kente() {
  return group('rotate(9 12 12)',
    path('M4 3H20V21H4Z', '#f8ba30', '#ae641d', 1)
    + path('M4 4H20V7H4ZM4 17H20V20H4Z', '#197561')
    + path('M4 8H20V10H4ZM4 14H20V16H4Z', '#cf3b34')
    + path('M7 12L12 7 17 12 12 17Z', '#2c2133')
    + path('M10 12L12 10 14 12 12 14Z', gold)
    + line('M7 4V7M12 4V7M17 4V7M7 17V20M12 17V20M17 17V20', gold, 1.25));
}

function ladybird() {
  return group('rotate(32 12 12)',
    line('M11 5 8.7 2M13 5 15.3 2M5 12 2.5 11M5 16 3 17M19 12 21.5 11M19 16 21 17', '#536487', 1.6)
    + dot(12, 7, 4.6, ink)
    + path('M12 6C1.5 6 1 21.5 12 21.5S22.5 6 12 6Z', '#ed5143', ink, 1.2)
    + line('M12 6V21', ink, 1.3)
    + dot(8.6, 10.6, 1.35, ink) + dot(15.4, 10.6, 1.35, ink)
    + dot(7.6, 15.7, 1.8, ink) + dot(16.4, 15.7, 1.8, ink)
    + dot(10.3, 4.8, .85, ivory) + dot(13.7, 4.8, .85, ivory));
}

function mimosa() {
  return line('M5.5 21Q9.5 12 17 5', jade, 1.6)
    + path('M7.7 17Q1 15 2.4 7Q8 8 7.7 17ZM8 18Q14 13 20.7 16Q16 21 8 18Z', '#3b9973')
    + dot(17.7, 5.2, 3.4, '#dfa023') + dot(10.4, 5, 3.2, '#fbc64e')
    + dot(17.2, 11.2, 3.05, '#f9bd2c') + dot(10.9, 11, 3.5, '#ed8c29')
    + dot(9.9, 10, 1.05, '#ffdf74');
}

function ketupat() {
  return line('M11 7C4.5 1.4 16 -.8 13 6.1', '#448659', 1.8)
    + path('M14 11 21 20 17 19 15 22 11 15Z', '#82b951')
    + path('M10 12 8 22 6 19 3 20 7 12Z', '#26845c')
    + group('rotate(45 11.8 11.5)',
      path('M6 5.7H17.6V17.3H6Z', '#ffdb72', '#1b7859', 1.3)
      + path('M6 9.6H9.9V13.4H6ZM9.9 5.7H13.7V9.6H9.9ZM9.9 13.4H13.7V17.3H9.9ZM13.7 9.6H17.6V13.4H13.7Z', '#23865e'));
}

function sabzeh() {
  return path('M6.4 19Q6 11 2 6Q7 7 9 12L7 2Q10 3 12 10L15.5 1.8L15.4 10Q18 5 22 4Q18 11 17.8 19Z', '#3c9250')
    + path('M10 15Q9 11 5.5 8L11.2 11.5L12 4L13.4 12L18 8L15.5 15Z', '#99c84d')
    + line('M5.5 17Q12 18.6 18.5 17', '#b65239', 2.6)
    + path('M12 16Q4 10 7 19L12 17L17 20Q21 12 12 16Z', '#e34e51')
    + dot(12, 16.3, 1.65, '#ffb852');
}

function umbrella() {
  return group('rotate(-15 12 12)',
    line('M12 3V18C12 22.5 6.8 22 6.8 18.4', '#ae6a36', 1.9)
    + path('M1.5 12Q3 4 12 4Q21 4 22.5 12Q19 10 16.3 12Q12 10 7.7 12Q5 10 1.5 12Z', '#65b79a', '#167564', 1.25)
    + path('M7.7 12Q8 5 12 4Q16 5 16.3 12Q12 10 7.7 12Z', '#258878'));
}

function book() {
  return path('M1.3 6Q6 5 12 8Q18 5 22.7 6V19Q17 18 12 21Q7 18 1.3 19Z', '#31718c')
    + path('M2.9 4Q7 3 12 6.1Q17 3 21.1 4V16.8Q17 16 12 18.8Q7 16 2.9 16.8Z', ivory, '#986838', 1.1)
    + line('M12 6V18.4', '#b28756', 1.35)
    + path('M15 4.2L18.2 3.3V12L16.5 10.5L15 12Z', '#dc5652');
}

function workers() {
  // Three people shoulder to shoulder, readable without a trade-specific tool.
  return dot(5.1, 8.3, 2.95, '#2e9999') + dot(18.9, 8.3, 2.95, '#e5a126')
    + path('M1 17.6v-1.5a4.2 4.2 0 0 1 7.5-2.7Q6.3 15 6 18.7Z', '#258789')
    + path('M23 17.6v-1.5a4.2 4.2 0 0 0-7.5-2.7Q17.7 15 18 18.7Z', '#e5a126')
    + dot(12, 6.5, 3.55, '#ed6746')
    + path('M6.8 19.4V17a5.2 5.2 0 0 1 10.4 0v2.4Q12 21.7 6.8 19.4Z', '#d9573e');
}

function runningShoe() {
  return group('rotate(-13 12 12)',
    path('M2.2 15.4L4.4 6.2Q7.5 11 11.5 6L15 10Q16.5 12 20.8 13Q23 14 22 17L4 18Z', '#ed6346', '#bb422d', 1.3)
    + path('M2.5 14L8 15.3Q16.1 17 22 14.8V17.7Q18 20 3.4 18Z', ivory, '#337288', 1.25)
    + line('M9.7 10.2 12.3 8.8M12.1 12.4 14.4 11', ivory, 1.55)
    + line('M3 3.7H9M1.5 7H2', '#428f9e', 1.6));
}

function notes() {
  return path('M7.5 6 20.7 2.4V16H18.2V8L10 10V18.3H7.5Z', '#197e85')
    + group('rotate(-21 6 18.2)', path('M2 18.2a4.1 3 0 1 0 8.2 0a4.1 3 0 1 0-8.2 0', '#e15b4a'))
    + group('rotate(-21 16.8 15.6)', path('M12.7 15.6a4.1 3 0 1 0 8.2 0a4.1 3 0 1 0-8.2 0', '#e7a22b'));
}

function pennants() {
  return line('M1 4Q11 10.5 23 5', '#8e5c35', 1.6)
    + path('M2.2 5 8.4 7.2 6.3 16 4 12.8 1 14Z', '#dd5340')
    + path('M8.4 7.2Q12 8.3 15.6 7.6L15.6 19.8 12 16.6 8.4 19.8Z', gold)
    + path('M15.6 7.6 21.8 5.6 23 15 19.9 13.3 17.7 16.5Z', '#308d88');
}

function wish() {
  return line('M2 7Q11 7 19 2', jade, 1.55)
    + path('M9 6Q5 14 1 13Q3 8 9 6ZM13 5Q21 4 23 12Q18 11 13 5Z', '#3f976b')
    + line('M13 5L12 10', '#a6722b', 1.1)
    + path('M9 9L15 10Q14 16 10 22L4 20Q9 15 9 9Z', '#e26066')
    + dot(11.7, 11.2, .85, ivory)
    + path('M19.5 13 20.5 16 23 17 20.5 18 19.5 21 18.5 18 16 17 18.5 16Z', gold);
}

function conversation() {
  return path('M2 9C2 1.7 15.8 1 15.8 9Q15.8 15 7.5 15L3 18 4 13Q2 12 2 9Z', '#2e969a')
    + path('M22.2 14C22.2 6.5 9 6.5 9 14Q9 20 16.5 20L21 22 20 18Q22.2 17 22.2 14Z', '#ef8c4e', '#fff3d0', 1)
    + dot(13, 14, 1, ivory) + dot(17.4, 14, 1, ivory);
}

function magpie() {
  return path('M5 15 1 10 7 11Q8 4 15 7Q19 7 19 13L22.8 14 19 15C17 21 9 22 5 15Z', ink)
    + path('M6.1 14Q10 8.2 15.8 15.1Q13.2 22 6.1 14Z', ivory)
    + path('M2 21Q5 14 8 11Q11 9 14 13Q10 17 2 21Z', '#3f92be')
    + dot(16.6, 11.2, 1, ivory)
    + path('M6 1Q6.4 5 10 5.4Q6.7 5.8 6 9Q5.5 5.8 2 5.4Q5.5 5 6 1ZM19 1L20 3 22 4 20 5 19 7 18 5 16 4 18 3Z', gold);
}

function dew() {
  return path('M1.5 18Q9 14 22.5 12Q17 24 1.5 18Z', '#328464')
    + path('M12.3 2C10 6 6.9 8.4 6.9 11.4A5.35 5.35 0 0 0 17.6 11.4C17.6 8.3 14.5 5.7 12.3 2Z', '#79cdeb', '#267e9b', 1.2)
    + line('M9.2 11.5Q9.1 10 10.5 8.8', ivory, 1.7);
}

function profiles() {
  // Mutual gaze, with no imitation of a specific signed exchange.
  const face = color => path('M2 21V10C2 .8 10.2 2 10.2 9L11.6 12L9.8 12.5Q10.3 16.4 7 16L7.8 20Z', color)
    + dot(8.1, 9.3, .96, ink);
  return face('#dd7846') + group('translate(24 0) scale(-1 1)', face('#42999c'))
    + path('M12 1 13 3 14.8 4 13 5 12 7 11 5 9.2 4 11 3Z', gold);
}

function chrysanthemum() {
  return Array.from({ length: 12 }, (_, i) => group(`rotate(${i * 30} 12 12)`,
    path('M12 12Q8 3.6 12 1.6Q16 3.6 12 12Z', i % 2 ? '#ed862b' : '#fec041')
  )).join('') + dot(12, 12, 4.4, '#df6427') + dot(12, 12, 2.25, '#ffcf47');
}

function vigil() {
  return path('M9 10H16V21H9Z', '#ffdda0', '#c47b3d', 1.25)
    + line('M12.5 8V11', '#98543a', 1.2)
    + path('M13 1C12 3 7 6.7 12 9Q18 9 13 1Z', '#e7622f')
    + dot(12.7, 7.2, 1.7, '#ffcf32')
    + group('translate(-1.8 10.4) scale(.55)', chrysanthemum())
    + group('translate(12 12.3) scale(.47)', chrysanthemum());
}

function frost() {
  return Array.from({ length: 6 }, (_, i) => group(`rotate(${i * 60} 12 12)`,
    line('M12 12V1.8M9 4.4 12 7.3 15 4.4', '#509bc6', 1.8)
  )).join('') + dot(12, 12, 2.5, '#9dddef');
}

function peaks() {
  return path('M1 19 10.7 3 15.1 11 17 8.5 23 19Z', '#378092', '#235479', 1.2)
    + path('M10.7 4.2 15.4 13.2 10.8 10.6 8.7 12.8 6.8 11Z', ivory)
    + path('M11 19 17 9.5 22 19Z', '#39709c')
    + path('M14.2 14 17 9.5 19.6 14.8 16.8 13.6Z', '#b5deee')
    + dot(18.9, 4.8, 2.4, gold);
}

const pins = {
  'new-year': newYear,
  laba: grain,
  'african-culture': kente,
  spring,
  lantern,
  jingzhe: ladybird,
  women: mimosa,
  'eid-al-fitr': ketupat,
  pi: piDay,
  nowruz: sabzeh,
  qingming: umbrella,
  'world-book': book,
  tsinghua: redbud,
  'may-day': workers,
  light: daylight,
  accessibility: keyboard,
  running: runningShoe,
  'dragon-boat': zongzi,
  music: notes,
  'sao-joao': pennants,
  pride,
  tanabata: wish,
  moon: lunar,
  friendship: conversation,
  qixi: magpie,
  photography: camera,
  'white-dew': dew,
  'mid-autumn': moonRabbit,
  'sign-languages': profiles,
  chongyang: chrysanthemum,
  sight,
  halloween,
  'dia-de-muertos': vigil,
  science,
  'light-snow': frost,
  mountain: peaks,
  christmas,
};

export function emblem(id, theme) {
  if (id === 'lantern' && theme === 'dark') return fishLantern();
  return pins[id]();
}
