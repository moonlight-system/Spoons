import {useState} from 'react';

function warnings(items,tot,gaps){
  const list=[];
  db.diets.forEach(d=>{const v=violations(items,d);if(v.length)list.push(`${T('Not')} ${T(d)}: ${v.join(', ')}`)});
  const custom=db.custom.toLowerCase().split(',').map(c=>c.trim()).filter(Boolean);
  items.forEach(x=>{
    const hit=[...flagsOf(x.i).filter(f=>db.allergies.includes(f)).map(T),...custom.filter(c=>x.i.name.toLowerCase().includes(c))];
    if(hit.length)list.push(`${T('Allergy')}: ${x.i.name} (${hit.join(', ')})`);
  });
  const pick=(set,test)=>N.filter(([k,,,d],j)=>set.includes(k)&&test(tot[j],d,j)).map(n=>T(n[1]).toLowerCase()).join(', ');
  const low=pick(LOW,(v,d,j)=>!gaps[j]&&v<d*MIN),high=pick(HIGH,(v,d)=>v>d*MAX);
  if(low)list.push(`${T('Low in')}: ${low}`);
  if(high)list.push(`${T('High in')}: ${high}`);
  return list;
}

function Suggestions({recipe}){
  const [limit,setLimit]=useState(8);
  const shown=sugg; // stays open when the page is redrawn
  const found=shown?suggestions(recipe):[];
  const visible=found.slice(0,limit);
  return <section className="card suggestions">
    <button className="main" aria-expanded={shown} onClick={()=>{sugg=!sugg;setTimeout(render)}}>{T('Suggestions to improve this recipe')}</button>
    {shown&&<div className="suggest-list">{visible.length?visible.map(c=><div className="item" key={c.i.name}>
      <span><b>{c.i.name}</b> <span className="muted">{T('adds')} {c.adds.join(', ')}</span></span>
      <small className="muted">{fmt(c.g)} g {T('per serving')}{c.mine?' · '+T('in your ingredients'):''}</small></div>)
      :<p>{T('No single ingredient would help much. Try reducing what is too high.')}</p>}
      {found.length>visible.length&&<button className="load-more" onClick={()=>setLimit(n=>n+8)}>{T('Load more suggestions')}</button>}
    </div>}
  </section>;
}

export default function Facts({recipe}){
  const {items,tot,gaps}=analyse(recipe),s=recipe.servings||1;
  if(!items.length)return null;
  const missing=[...new Set(items.filter(x=>N.some((_,k)=>x.i.n[k]==null)).map(x=>x.i.name))];
  const sources=N.map(([k,label,,d],j)=>{
    if(!LOW.includes(k)||!tot[j])return null;
    const [name,value]=items.map(x=>[x.i.name,(x.i.n[j]||0)*x.g/100/s]).sort((a,b)=>b[1]-a[1])[0];
    return value>=d*.1?<li key={k}>{T(label)}: <b>{name}</b> ({Math.round(value/tot[j]*100)}%)</li>:null;
  }).filter(Boolean);
  return <>
    {warnings(items,tot,gaps).map(w=><p className="warn" key={w}>⚠ {w}</p>)}
    {unbalanced(tot)&&<Suggestions recipe={recipe}/>}
    {missing.length>0&&<p><small>{T('Some values are unknown for:')} {missing.join(', ')}</small></p>}
    <div className="cols card"><div>{sources.length>0&&<><h3>{T('Where it comes from')}</h3><ul>{sources}</ul></>}</div>
      {db.showCal&&<div><h3>{T('Calories per ingredient')}</h3>{items.map(x=><div className="item" key={x.k}><span>{x.i.name}</span><span>{x.i.n[0]==null?'?':Math.round(x.i.n[0]*x.g/100/s)} kcal</span></div>)}<small>{T('per serving')}</small></div>}</div>
    <section className="card">
      <h3>{T('Per serving, % of daily reference')}</h3>
      <div className="ref">{N.map(([k,label,unit,d],j)=><div className="item" key={k}><span>{T(label)}: {fmt(tot[j])} {unit}{gaps[j]?' +?':''}</span><span>{d?Math.round(tot[j]/d*100)+'%':''}</span></div>)}</div>
    </section>
  </>;
}
