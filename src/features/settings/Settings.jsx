import {Card,Chips,Field,update} from '../../shared/fields.jsx';

const toggle=key=>v=>update(()=>{db[key]=db[key].includes(v)?db[key].filter(x=>x!==v):[...db[key],v]});
const family=f=>({System:'system-ui',Serif:'serif',Monospace:'monospace'}[f]||`'${f}'`);
const TARGETS=[['showCal','Calorie range','cal','kcal'],['showProt','Protein counter','prot','g']];

function Options({setting,items}){
  return items.map(([value,label,style])=><button key={value} className={db[setting]===value?'on':''}
    aria-pressed={db[setting]===value} style={style} onClick={()=>update(()=>{db[setting]=value})}>{label}</button>);
}

function ThemeButton({theme:t,current}){
  const[name,accent,bg,,,text,,accent2,accent3]=t;
  const accents=accent2?[accent,accent2,accent3].filter((c,i,a)=>c&&a.indexOf(c)===i):null;
  return <button type="button" className={current===name?'on':''} aria-pressed={current===name}
    style={{background:bg,color:text,'--swatch-accent':accent}}
    onClick={()=>update(()=>{db.theme=name})}>
    {accents?<span className="swatches">{accents.map((c,i)=><i key={i} style={{background:c}}/>)}</span>
      :<span className="dot" style={{background:accent}}/>}{name}</button>;
}

function ThemePicker(){
  const byName=new Map(THEMES.map(t=>[t[0],t]));
  return <div className="theme-scroll"><div className="theme-grid">
    <span className="theme-row-label">{T('Dark themes')}</span>
    {THEME_PAIRS.map(([name])=>byName.get(name)).filter(Boolean)
      .map(t=><ThemeButton key={t[0]} theme={t} current={db.theme}/>)}
    <span className="theme-row-label">{T('Light themes')}</span>
    {THEME_PAIRS.map(([,name])=>byName.get(name)).filter(Boolean)
      .map(t=><ThemeButton key={t[0]} theme={t} current={db.theme}/>)}
  </div></div>;
}

function Target({toggleKey,label,range,unit}){
  const field=(i,text)=><Field id={`r-${range}${i}`} label={`${T(text)} (${unit})`} type="number" min="0" step="any" value={db[range][i]}
    onCommit={v=>update(()=>{db[range][i]=num(v);db[range].sort((a,b)=>a-b)})}/>;
  return <div className="row target-row"><label className="check"><input type="checkbox" checked={db[toggleKey]}
    onChange={e=>{const on=e.target.checked;update(()=>{db[toggleKey]=on})}}/>{T(label)}</label>{field(0,'From')}{field(1,'To')}</div>;
}

export default function Settings(){
  return <>
    <h2>{T('Settings')}</h2>
    <Card title="My diet"><Chips values={DIETS} selected={db.diets} onToggle={toggle('diets')}/></Card>
    <Card title="Allergies"><Chips values={ALLERGENS} selected={db.allergies} onToggle={toggle('allergies')}/>
      <Field id="r-custom" label={T('Other (comma separated)')} value={db.custom} onCommit={v=>update(()=>{db.custom=v})}/></Card>
    <Card title="Meal targets">{TARGETS.map(([key,label,range,unit])=><Target key={key} toggleKey={key} label={label} range={range} unit={unit}/>)}</Card>
    <Card title="Theme"><ThemePicker/></Card>
    <Card title="Language"><Options setting="lang" items={Object.entries(LANGS)}/></Card>
    <Card title="Font"><Options setting="font" items={FONTS.map(f=>[f,f,{fontFamily:family(f)}])}/></Card>
    <Card title="Font size"><Options setting="size" items={Object.keys(SIZES).map(k=>[k,T(k)])}/></Card>
    <Card title="Currency"><div className="chips">{symbols().map(c=><label className="chip" key={c}>
      <input type="radio" name="currency" checked={c===db.cur} onChange={()=>update(()=>{db.cur=c})}/>{c}</label>)}</div></Card>
  </>;
}
