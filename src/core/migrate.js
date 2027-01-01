// updates recipes saved by earlier versions
function normalize(){
  db.ing=Array.isArray(db.ing)?db.ing:[];
  db.rec=Array.isArray(db.rec)?db.rec:[];
  db.cats=Array.isArray(db.cats)?db.cats:[];
  db.allergies=Array.isArray(db.allergies)?db.allergies:[];
  db.pics=db.pics&&typeof db.pics==='object'?db.pics:{};
  const renamed={Bubblegum:'Sunset',Prism:'Sunset',Synthwave:'Sunset',Sage:'Mint',Jade:'Mint'};
  if(renamed[db.theme])db.theme=renamed[db.theme];
  if(!THEMES.some(t=>t[0]===db.theme))db.theme='Sunset';
  db.mealsPerDay=Math.min(6,Math.max(1,Math.round(num(db.mealsPerDay)||2)));
  const days=Array.isArray(db.week)?db.week:[];
  db.week=Array.from({length:7},(_,d)=>Array.from({length:db.mealsPerDay},(_,m)=>{
    const v=days[d]?.[m];
    return v&&db.rec.some(r=>r.id===v.id)?{id:v.id,q:Math.max(1,Math.round(num(v.q)||1))}:null;
  }));
  [...db.rec,db.draft,db.editing].forEach(r=>{
    if(!r)return;
    r.items=Array.isArray(r.items)?r.items:[];
    r.items.forEach(x=>x.k||=uid());
    r.steps=Array.isArray(r.steps)?r.steps:[];
    r.steps.forEach(st=>st.ids||=r.items.filter(x=>x.s===st.id).map(x=>x.k));
    r.items.forEach(x=>delete x.s);
    r.cats=(Array.isArray(r.cats)?r.cats:[]).filter(c=>db.cats.includes(c));
  });
}
