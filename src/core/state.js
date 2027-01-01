let db={ing:[],rec:[],cats:[],week:[],mealsPerDay:2,diets:null,allergies:[],custom:'',pics:{},showCal:true,showProt:false,cal:[500,700],prot:[15,30],cur:'€',theme:'Sunset',font:'System',size:'Normal',lang:'en',mode:'list',draft:null};
try{db={...db,...JSON.parse(localStorage.spoons||'{}')}}catch(e){}
if(!db.v){db.v=2;if(db.theme==='Hestia')db.theme='Sunset'}
db.diets||=db.diet&&db.diet!=='omnivore'?[db.diet]:[];
if(!/^\p{Sc}$/u.test(db.cur))db.cur='€';
let tab='recipes',open=null,query='',sort='custom',only=[],onlyCats=[],wiz=1,stepEdit=null,filterOpen=false,folds={},sugg=false;
// user-created recipe categories
function addCategory(name){
  name=String(name||'').trim();
  if(!name)return null;
  const known=db.cats.find(c=>plain(c)===plain(name));
  if(known)return known;
  db.cats.push(name);
  return name;
}
function removeCategory(name){
  db.cats=db.cats.filter(c=>c!==name);
  [...db.rec,db.draft,db.editing].forEach(r=>{if(r?.cats)r.cats=r.cats.filter(c=>c!==name)});
  onlyCats=onlyCats.filter(c=>c!==name);
}
function renameCategory(oldName,newName){
  newName=String(newName||'').trim();
  if(!newName||newName===oldName)return oldName;
  const clash=db.cats.find(c=>c!==oldName&&plain(c)===plain(newName));
  const target=clash||newName;
  db.cats=clash?db.cats.filter(c=>c!==oldName):db.cats.map(c=>c===oldName?newName:c);
  [...db.rec,db.draft,db.editing].forEach(r=>{
    if(!r?.cats)return;
    r.cats=[...new Set(r.cats.map(c=>c===oldName?target:c))];
  });
  onlyCats=[...new Set(onlyCats.map(c=>c===oldName?target:c))];
  return target;
}
const save=()=>{try{localStorage.spoons=JSON.stringify(db)}catch(e){alert('Could not save')}};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const T=k=>(db.lang!=='en'&&TR[k]?.[db.lang==='fr'?0:1])||k;
const num=v=>Math.max(0,parseFloat(v)||0),fmt=v=>+v.toFixed(1);
const find=id=>db.ing.find(i=>i.id===id);

