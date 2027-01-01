// Themes adapted from Hestia: name, accent, bg, darker, darkest, text, accent-as-text, optional accent2, accent3
const THEMES=`Hestia,#eb0047,#312e2e,#201e1e,#131212,#ffffff,#ff4d7d
Bragi,#00ff9d,#25252b,#1c1c20,#141418,#ffffff
Midnight,#5c7aff,#1b1f33,#151827,#0f1220,#ffffff,#8aa0ff
Sunset,#ff5a2e,#2a1f26,#221a20,#1a1418,#ffffff,#ff8f5c,#ffc857
Espresso,#d9a066,#2b1f19,#231915,#1a110e,#efe3d0
Red Velvet,#e5383b,#2e1218,#1d0b0f,#120608,#f7e8e9,#ff6468
Forest,#34c17b,#16251c,#101c15,#0b130e,#e6f2e4
Graphite,#f5f5f5,#262626,#1c1c1c,#121212,#c4c4c4
Amethyst,#b794f6,#231a33,#1a1327,#120c1c,#e9e1f5
Ocean,#ff8a75,#0f2a33,#0b2028,#07161c,#e0f2f1,#ffb09f,#5fd6cc
Amber,#ffa94d,#331a10,#27130a,#1c0d06,#ecd5b0
Black Pink,#f038e7,#382e35,#281b23,#180612,#f5dede,#f65aee
Steel,#88c0d0,#2e3440,#262b35,#1d2129,#e5e9f0
Sakura Night,#f4a6c0,#2a2030,#211828,#181020,#f5e6ee
Angel,#009baf,#f4f2ee,#dae5e6,#becccf,#2b2b2e,#006f81
Latte,#a55c2e,#efe3d0,#e1d0b8,#d2bd9f,#3b2a20,#8f4a1f
Matcha,#3f6b2a,#e8efd9,#d8e3c2,#c6d4a8,#25331b
Lilac,#7048b8,#f1ecf8,#e5ddf1,#d7cbe6,#2e2640,#5f3aa3
Vanilla,#e49400,#f2e6d5,#e4d2b8,#cdb495,#3d2a1c,#8f5400
Mint,#00c896,#f2f3f3,#e3e6e5,#cfd4d3,#111a17,#007a5c
Coral,#c9182b,#f2f0f0,#e4e0e0,#d0caca,#241c1c,#a50f21
Daybreak,#1a3fd0,#f7f9ff,#e6edfa,#ccdaf2,#0a1630,#1737a8
Sunrise,#d9532b,#f7eee9,#eedcd3,#ddc5b8,#31201b,#a83a17,#b07d00
Cherry,#bf1530,#f8efef,#efdedf,#dfc8ca,#2e1719,#961026
Paper,#5c5c5c,#f5f5f5,#e8e8e8,#d6d6d6,#222222,#444444
Peony,#e6007a,#f4f4f4,#e7e7e7,#d4d4d4,#111111,#a80059
Sakura,#c95d84,#fff3f7,#ffe4ee,#f5cdd9,#3d2330,#b3436a
Lagoon,#d2604a,#edf7f6,#d9eae8,#bfd6d4,#143235,#a34330,#0b8a99`.split('\n').map(l=>l.split(','));
const THEME_PAIRS=[
  ['Hestia','Coral'],['Bragi','Mint'],['Midnight','Daybreak'],['Sunset','Sunrise'],
  ['Red Velvet','Cherry'],['Graphite','Paper'],['Amber','Vanilla'],
  ['Black Pink','Peony'],['Sakura Night','Sakura'],['Steel','Angel'],['Espresso','Latte'],
  ['Forest','Matcha'],['Amethyst','Lilac'],['Ocean','Lagoon']
];
const FONTS=['System','OpenDyslexic','Serif','Monospace','Atkinson Hyperlegible','Lexend','Inter','Nunito','Space Grotesk','Merriweather','Lora','JetBrains Mono','Fira Code','Caveat'];
const SIZES={Small:14,Normal:16,Large:18};
const LANGS={en:'English',fr:'Français',es:'Español'};
