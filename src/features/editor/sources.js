// Suggests a food to cover one of the major components of a balanced meal.
// [id, button label, nutrient keys]
const SOURCE_GROUPS=[
  ['fibre','Suggest fibre source',['fibre']],
  ['protein','Suggest protein source',['protein']],
  ['vitamins','Suggest vitamin source',['vitC','vitA','vitD','vitE','vitK','b6','b9','b12']],
  ['minerals','Suggest mineral source',['iron','calcium','magnesium','zinc','potassium','iodine','selenium']],
  ['fats','Suggest healthy fat source',['mono','poly','omega3']],
  ['energy','Suggest energy source',['kcal']]
];
const idx=k=>N.findIndex(n=>n[0]===k);

function groupGain(tot,keys,add){
  if(keys[0]==='kcal')return add[idx('kcal')]/500-add[idx('sugar')]/40-Math.max(0,add[idx('sat')]-1)/5;
  if(keys[0]==='mono'){
    const unsat=add[idx('mono')]+add[idx('poly')],delta=unsat-2*add[idx('sat')];
    return delta/((2*tot[idx('sat')])||20)+add[idx('omega3')]/(N[idx('omega3')][3]*MIN);
  }
  return keys.reduce((a,k)=>{const j=idx(k),d=N[j][3];return d?a+add[j]/(d*MIN):a},0);
}

function sourceSuggestions(recipe,group){
  const entry=SOURCE_GROUPS.find(g=>g[0]===group);
  if(!entry)return[];
  const keys=entry[2],{items,tot}=analyse(recipe);
  const used=new Set(items.map(x=>plain(x.i.name)));
  const custom=db.custom.toLowerCase().split(',').map(c=>c.trim()).filter(Boolean);
  const pool=[
    ...db.ing.map(i=>{const cat=FOODS.find(f=>f[0]===i.name)?.[1];return{
      i,mine:true,id:i.id,g:measures(i).pw||portionOf(i.name,cat)||(i.kind>=2?100:60),source:''}}),
    ...FOODS.map(f=>({i:{name:f[0],kind:f[2],n:f[3]},mine:false,
      g:portionOf(f[0],f[1]),source:f[4]===2?'USDA SR28. ':'ANSES CIQUAL 2025. '}))
  ];
  const found=[];
  pool.forEach(c=>{
    const name=c.i.name.toLowerCase();
    if(!c.g||used.has(plain(name))||flagsOf(c.i).some(f=>db.allergies.includes(f))||custom.some(w=>name.includes(w)))return;
    if(db.diets.some(d=>violations([...items,{i:c.i}],d).length>violations(items,d).length))return;
    const add=N.map((_,j)=>(c.i.n[j]||0)*c.g/100),gain=groupGain(tot,keys,add);
    if(gain<=0)return;
    const main=keys.map(k=>{const j=idx(k);return{k,j,g:add[j],rel:add[j]/(N[j][3]||1)}}).sort((a,b)=>b.rel-a.rel)[0];
    found.push({...c,gain,main,added:main.g});
  });
  return found.sort((a,b)=>(b.gain+(b.mine?.15:0))-(a.gain+(a.mine?.15:0))).slice(0,3);
}
