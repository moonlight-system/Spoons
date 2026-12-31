function theme(){
  const[,accent,bg,darker,darkest,text,at]=THEMES.find(t=>t[0]===db.theme)||THEMES[0],root=document.documentElement;
  const lum=[1,3,5].reduce((a,i,n)=>a+parseInt(accent.slice(i,i+2),16)*[.299,.587,.114][n],0),light=parseInt(bg.slice(1,3),16)>128;
  Object.entries({accent,bg,darker,darkest,text,accentText:at||accent,title:at||accent,onAccent:lum>140?'#141414':'#fff',danger:light?'#a32010':'#ff8a75',
    font:{System:'system-ui,sans-serif',Serif:'Georgia,serif',Monospace:'monospace'}[db.font]||`"${db.font}",system-ui`}).forEach(([k,v])=>root.style.setProperty('--'+k,v));
  root.style.colorScheme=light?'light':'dark';root.style.fontSize=SIZES[db.size]+'px';root.lang=db.lang;
}
