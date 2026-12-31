import {useRef} from 'react';
import {Chips} from '../../shared/fields.jsx';
import CiqualSearch from './CiqualSearch.jsx';
import {suggestFor} from './form.js';

const GROUPS=[['Energy and macros',['kcal','protein','fibre','sugar','salt']],['Fats',['fat','sat','mono','poly','omega3']],
  ['Vitamins',['vitA','vitC','vitD','vitE','vitK','b6','b9','b12']],['Minerals',['calcium','iron','magnesium','zinc','potassium','iodine','selenium']]];
const numeric={type:'number',min:'0',step:'any'};

export default function IngredientForm({form,setForm,old,onSave,onNew}){
  const lastName=useRef(form.name);
  const set=(key,value)=>setForm(f=>({...f,[key]:value}));
  const input=(key,label,props=numeric)=><label>{label}<input value={form[key]} onChange={e=>set(key,e.target.value)} {...props}/></label>;
  const nameDone=()=>{
    if(form.name===lastName.current)return;
    lastName.current=form.name;
    if(!form.touched&&!old?.flags)setForm(f=>suggestFor(f,f.name));
  };
  const pick=h=>{
    lastName.current=h.name;
    setForm(f=>({...suggestFor(f,h.name),kind:h.kind,n:N.map((_,j)=>h.n[j]??''),source:h.source+T('Check the type and what it contains.')}));
  };
  return <section className="card add">
    <h3>{T(old?'Edit ingredient':'Add an ingredient')}</h3>
    <CiqualSearch onPick={pick}/>
    <p><small>{form.source}</small></p>
    <div className="grid">
      {input('name',T('Name'),{onBlur:nameDone})}
      <label>{T('Type')}<select value={form.kind} onChange={e=>set('kind',+e.target.value)}>{KIND.map((k,i)=><option key={k} value={i}>{T(k)}</option>)}</select></label>
      {input('price',`${T('Price paid')} (${db.cur}, ${T('optional')})`)}
      {input('pack',`${T('For what quantity')} (${T('optional')})`)}
      <label>{T('Unit')}<select value={form.packU} onChange={e=>set('packU',e.target.value)}>
        {[...Object.keys(MASS),...Object.keys(VOL),'piece'].map(u=><option key={u} value={u}>{unitName(u)}</option>)}</select></label>
      {input('pw',T('Weight of one piece (g)'))}
      {input('dens',T('Weight of 1 ml (g)'))}
    </div>
    <details data-fold="nut" open={!!folds.nut}><summary>{T('Nutrition per 100 g')}</summary>
      {GROUPS.map(([title,keys])=><fieldset key={title}><legend>{T(title)}</legend><div className="grid small">{keys.map(k=>{
        const j=N.findIndex(x=>x[0]===k);
        return <label key={k}>{T(N[j][1])} ({N[j][2]})<input {...numeric} value={form.n[j]}
          onChange={e=>{const v=e.target.value;setForm(f=>({...f,n:f.n.map((x,i)=>i===j?v:x)}))}}/></label>})}</div></fieldset>)}
    </details>
    <details data-fold="flags" open={!!folds.flags}><summary>{T('Contains (check the label)')}</summary>
      <Chips values={FLAGS} selected={form.flags} onToggle={v=>setForm(f=>({...f,touched:true,flags:f.flags.includes(v)?f.flags.filter(x=>x!==v):[...f.flags,v]}))}/>
    </details>
    <div className="row"><button className="main" onClick={onSave}>{T('Save ingredient')}</button><button onClick={onNew}>{T('New')}</button></div>
  </section>;
}
