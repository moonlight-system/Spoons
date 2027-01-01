import {useState} from 'react';
import {Field,update} from '../../shared/fields.jsx';
import CiqualSearch from '../ingredients/CiqualSearch.jsx';
import {ingredientFromHit} from '../ingredients/form.js';
import SuggestSources from './SuggestSources.jsx';

const Options=({list})=>list.map(([v,label])=><option key={v} value={v}>{label}</option>);
const names=()=>db.ing.map(i=>[i.id,i.name]);
const fresh=(id='')=>({id,qty:'',unit:measures(find(id)).def});

export default function IngredientsStep({recipe,items}){
  const [row,setRow]=useState(()=>fresh()),[added,setAdded]=useState('');
  const pick=h=>{
    const known=db.ing.find(i=>plain(i.name)===plain(h.name));
    const ing=known||ingredientFromHit(h);
    if(!known)update(()=>db.ing.push(ing));
    setRow(fresh(ing.id));
    setAdded((known?T('Already in your ingredients:'):T('Added to your ingredients:'))+' '+ing.name);
  };
  const add=()=>{
    const q=num(row.qty);
    if(!q||!row.id)return;
    update(()=>recipe.items.push({k:uid(),id:row.id,q,u:row.unit,g:toGrams(q,row.unit,find(row.id))}));
    setRow(fresh());
    setAdded('');
  };
  const change=(x,key,value)=>update(()=>{
    const item=recipe.items.find(i=>i.k===x.k);
    if(!item)return;
    item.q??=item.g;item.u??='g';
    if(key==='q')item.q=num(value)||item.q;
    else if(key==='u'&&value!==item.u){
      const ing=find(item.id),per=toGrams(1,value,ing);
      if(!per)return;
      const grams=item.g??toGrams(item.q,item.u,ing);
      item.u=value;item.q=Math.round(grams/per*1000)/1000;
    }else{
      item[key]=value;
      if(key==='id'&&item.u==='piece'&&!measures(find(value)).pw)Object.assign(item,{u:'g',q:item.g});
    }
    item.g=toGrams(item.q,item.u,find(item.id));
    delete item.m;
  });
  const remove=k=>update(()=>{recipe.items=recipe.items.filter(i=>i.k!==k);recipe.steps.forEach(s=>s.ids=s.ids.filter(i=>i!==k))});
  return <>
    <h3>{T('Ingredients')}</h3>
    <div className="row">
      <label>{T('Ingredient')}<select value={row.id} onChange={e=>{setRow({...fresh(e.target.value),qty:row.qty});setAdded('')}}>
        <option value="">{T('Select an ingredient')}</option><Options list={names()}/></select></label>
      <label>{T('Quantity')}<input id="r-qty" type="number" min="0" step="any" value={row.qty} onChange={e=>setRow({...row,qty:e.target.value})}/></label>
      <label>{T('Unit')}<select value={row.unit} onChange={e=>setRow({...row,unit:e.target.value})}><Options list={unitList(find(row.id))}/></select></label>
      <button className="main" onClick={add}>{T('Add ingredient')}</button>
    </div>
    <details className="card" data-fold="csearch" open={folds.csearch!==false}><summary>{T('Search for more ingredients')}</summary>
      <p><small>{T('Picked items are also added to your ingredients list.')}</small></p>
      <CiqualSearch id="r-csearch-editor" onPick={pick}/>
      {added&&<p><small>{added}</small></p>}
    </details>
    <SuggestSources recipe={recipe}/>
    {!db.ing.length&&<p>{T('Add items in the Ingredients page first.')}</p>}
    {items.map(x=><div className="row edit-item" key={x.k}>
      <label>{T('Ingredient')}<select value={x.id} onChange={e=>change(x,'id',e.target.value)}><Options list={names()}/></select></label>
      <Field label={T('Quantity')} id={'r-q'+x.k} type="number" min="0" step="any" value={x.q??x.g} onCommit={v=>change(x,'q',v)}/>
      <label>{T('Unit')}<select value={x.u||'g'} onChange={e=>change(x,'u',e.target.value)}><Options list={unitList(x.i)}/></select></label>
      <button onClick={()=>remove(x.k)}>{T('Remove')}</button>
    </div>)}
  </>;
}
