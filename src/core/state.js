let db={ing:[],rec:[],diets:null,allergies:[],custom:'',pics:{},showCal:true,showProt:false,cal:[500,700],prot:[15,30],cur:'€',theme:'Sunset',font:'System',size:'Normal',lang:'en',mode:'list',draft:null};
try{db={...db,...JSON.parse(localStorage.spoons||'{}')}}catch(e){}
if(!db.v){db.v=2;if(db.theme==='Hestia')db.theme='Sunset'}
db.diets||=db.diet&&db.diet!=='omnivore'?[db.diet]:[];
if(!/^\p{Sc}$/u.test(db.cur))db.cur='€';
const CATS=[...new Set(FOODS.map(f=>f[1]))];
let tab='recipes',open=null,editIng=null,query='',sort='name',only=[],plan={},wiz=1,stepEdit=null,touched=false,menuFor=null,filterOpen=false,folds={},sugg=false,lastView='';
const save=()=>{try{localStorage.spoons=JSON.stringify(db)}catch(e){alert('Could not save')}};
const $=s=>document.querySelector(s),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T=k=>(db.lang!=='en'&&TR[k]?.[db.lang==='fr'?0:1])||k;
const num=v=>Math.max(0,parseFloat(v)||0),fmt=v=>+v.toFixed(1),money=v=>v.toFixed(2)+' '+esc(db.cur);
const find=id=>db.ing.find(i=>i.id===id);
const blank=()=>({id:uid(),name:'',servings:1,items:[],steps:[]});

