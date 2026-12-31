const PORTION={Pasta:70,'Rice and grains':70,'Legumes and soy':60,Vegetables:80,'Fruit, nuts and seeds':100,'White meat':100,'Red meat':100,'Fish and seafood':100,Eggs:50,Dairy:125,'Plant drinks':150,'Fats and oils':10};
const portionOf=(name,cat)=>/walnut|almond|peanut|seed|hazelnut|cashew|pistachio|flax|tahini|raisin|date/i.test(name)?30:/emmental|parmesan|mozzarella|cheese|butter|cream/i.test(name)?30:PORTION[cat]||0;
function balance(tot){
  const at=k=>tot[N.findIndex(n=>n[0]===k)];let score=0;
  N.forEach(([k,,,d],j)=>{
    if(LOW.includes(k))score+=Math.min(1,tot[j]/(d*MIN));
    if(HIGH.includes(k))score-=3*Math.max(0,tot[j]/(d*MAX)-1);
  });
  return score+Math.min(1,(at('mono')+at('poly'))/(2*at('sat')||1))-3*Math.max(0,tot[0]/db.cal[1]-1);
}
const unbalanced=tot=>{const at=k=>tot[N.findIndex(n=>n[0]===k)];
  return N.some(([k,,,d],j)=>LOW.includes(k)&&tot[j]<d*MIN||HIGH.includes(k)&&tot[j]>d*MAX)||at('mono')+at('poly')<2*at('sat')};
function suggestions(r){
  const{items,tot}=analyse(r),s=r.servings||1,base=balance(tot);
  const used=new Set(items.map(x=>x.i.name.toLowerCase()));
  const custom=db.custom.toLowerCase().split(',').map(c=>c.trim()).filter(Boolean);
  const pool=[...db.ing.map(i=>{const cat=FOODS.find(f=>f[0]===i.name)?.[1];return{i,mine:true,g:measures(i).pw||portionOf(i.name,cat)||(i.kind>=2?100:60)}}),
    ...FOODS.map(f=>({i:{name:f[0],kind:f[2],n:f[3]},g:portionOf(f[0],f[1])}))];
  const found=[];
  pool.forEach(c=>{
    const name=c.i.name.toLowerCase();
    if(!c.g||used.has(name)||flagsOf(c.i).some(f=>db.allergies.includes(f))||custom.some(w=>name.includes(w)))return;
    if(db.diets.some(d=>violations([...items,{i:c.i}],d).length>violations(items,d).length))return;
    const next=tot.map((v,j)=>v+(c.i.n[j]||0)*c.g/100),gain=balance(next)-base;
    if(gain<.2)return;
    const adds=N.map(([k,l,,d],j)=>LOW.includes(k)?[l,Math.min(1,next[j]/(d*MIN))-Math.min(1,tot[j]/(d*MIN))]:[l,0]).filter(a=>a[1]>=.2).sort((a,b)=>b[1]-a[1]).slice(0,4).map(a=>T(a[0]).toLowerCase());
    if(!adds.length)return;
    used.add(name);found.push({...c,gain,adds});
  });
  return found.sort((a,b)=>b.gain-a.gain).slice(0,8);
}
