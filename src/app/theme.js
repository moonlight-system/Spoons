function theme(){
  const[,accent,bg,darker,darkest,text,at,accent2,accent3]=THEMES.find(t=>t[0]===db.theme)||THEMES[0],root=document.documentElement;
  const lum=h=>[1,3,5].reduce((a,i,n)=>a+parseInt(h.slice(i,i+2),16)*[.299,.587,.114][n],0);
  const light=parseInt(bg.slice(1,3),16)>128;
  const a2=accent2||accent,a3=accent3||a2;
  const on=h=>lum(h)>140?'#141414':'#fff';
  Object.entries({accent,bg,darker,darkest,text,accent2:a2,accent3:a3,
    accentText:at||accent,title:at||accent,onAccent:on(accent),onAccent2:on(a2),onAccent3:on(a3),
    marker:accent3||accent2||text,danger:light?'#a32010':'#ff8a75',
    font:{System:'system-ui,sans-serif',Serif:'Georgia,serif',Monospace:'monospace'}[db.font]||`"${db.font}",system-ui`}).forEach(([k,v])=>root.style.setProperty('--'+k,v));
  root.style.colorScheme=light?'light':'dark';root.style.fontSize=SIZES[db.size]+'px';root.lang=db.lang;
}
