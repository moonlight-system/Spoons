import {useState} from 'react';
import {update} from '../../shared/fields.jsx';

export default function StepsStep({recipe,items}){
  const steps=recipe.steps,editing=steps.find(s=>s.id===stepEdit);
  const [draft,setDraft]=useState({text:editing?.text||'',ids:editing?.ids||[]});
  const toggle=k=>setDraft(d=>({...d,ids:d.ids.includes(k)?d.ids.filter(i=>i!==k):[...d.ids,k]}));
  const load=step=>{stepEdit=step?.id||null;setDraft({text:step?.text||'',ids:step?.ids||[]});setTimeout(render)};
  const commit=()=>{
    const text=draft.text.trim(),ids=draft.ids.filter(k=>items.some(x=>x.k===k));
    if(!text)return;
    editing?Object.assign(editing,{text,ids}):steps.push({id:uid(),text,ids});
    save();load(null);
  };
  const up=n=>update(()=>{[steps[n-1],steps[n]]=[steps[n],steps[n-1]]});
  const remove=id=>update(()=>{
    recipe.steps=steps.filter(s=>s.id!==id);
    if(stepEdit===id){stepEdit=null;setDraft({text:'',ids:[]})}
  });
  return <>
    <h3>{T('Steps')}</h3>
    {steps.map((s,n)=><div className="item" key={s.id}>
      <span className="grow">{n+1}. {s.text}<br/><small>{items.filter(x=>s.ids.includes(x.k)).map(x=>x.i.name).join(', ')}</small></span>
      <span>{n>0&&<button onClick={()=>up(n)}>↑</button>} <button onClick={()=>load(s)}>{T('Edit')}</button> <button onClick={()=>remove(s.id)}>{T('Remove')}</button></span>
    </div>)}
    <section className="card">
      <label>{T('Step')} {editing?steps.indexOf(editing)+1:steps.length+1}<textarea rows="2" value={draft.text} onChange={e=>setDraft({...draft,text:e.target.value})}/></label>
      <p>{T('Ingredients used in this step')}</p>
      <div className="chips">{items.map(x=><label className="chip" key={x.k}><input type="checkbox" checked={draft.ids.includes(x.k)} onChange={()=>toggle(x.k)}/>{x.i.name}</label>)}</div>
      <button className="main" onClick={commit}>{T(editing?'Update step':'Add step')}</button>
    </section>
  </>;
}
