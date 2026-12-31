// Themes adapted from Hestia: name, accent, bg, darker, darkest, text, accent-as-text
const THEMES=`Hestia,#eb0047,#312e2e,#201e1e,#131212,#ffffff,#ff4d7d
Bragi,#00ff9d,#25252b,#1c1c20,#141418,#ffffff
Midnight,#5c7aff,#1b1f33,#151827,#0f1220,#ffffff,#8aa0ff
Sunset,#ff9f50,#2a1f26,#221a20,#1a1418,#ffffff
Espresso,#d9a066,#2b1f19,#231915,#1a110e,#efe3d0
Red Velvet,#e5383b,#1a0b0d,#130709,#0c0405,#f2e6e6,#ff5a5f
Forest,#34c17b,#16251c,#101c15,#0b130e,#e6f2e4
Synthwave,#ff3cac,#241734,#1b1027,#130a1c,#f3e9ff
Graphite,#f5f5f5,#262626,#1c1c1c,#121212,#c4c4c4
Amethyst,#b794f6,#231a33,#1a1327,#120c1c,#e9e1f5
Ocean,#ff8a75,#0f2a33,#0b2028,#07161c,#e0f2f1
Amber,#ffa94d,#331a10,#27130a,#1c0d06,#ecd5b0
Black Pink,#f038e7,#382e35,#281b23,#180612,#f5dede,#f65aee
Steel,#88c0d0,#2e3440,#262b35,#1d2129,#e5e9f0
Sakura Night,#f4a6c0,#2a2030,#211828,#181020,#f5e6ee
Count,#bd93f9,#282a36,#21222c,#191a21,#f8f8f2
Angel,#009baf,#f4f2ee,#dae5e6,#becccf,#2b2b2e,#006f81
Latte,#a55c2e,#efe3d0,#e1d0b8,#d2bd9f,#3b2a20,#8f4a1f
Matcha,#3f6b2a,#e8efd9,#d8e3c2,#c6d4a8,#25331b
Lilac,#7048b8,#f1ecf8,#e5ddf1,#d7cbe6,#2e2640,#5f3aa3
Vanilla,#e49400,#fdf3d8,#f8e6b8,#f0d796,#5c3d0a,#8f5400
Mint,#1f9d7a,#eaf7f1,#d5ede3,#bfe0d1,#1c3a30,#147a5e`.split('\n').map(l=>l.split(','));
const FONTS=['System','OpenDyslexic','Serif','Monospace','Atkinson Hyperlegible','Lexend','Inter','Nunito','Space Grotesk','Merriweather','Lora','JetBrains Mono','Fira Code','Caveat'];
const SIZES={Small:14,Normal:16,Large:18};
const LANGS={en:'English',fr:'Français',es:'Español'};
