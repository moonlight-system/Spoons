import {useEffect,useState} from 'react';
import {priceText} from '../../shared/Summary.jsx';
import {Chips,update} from '../../shared/fields.jsx';

function visible(text){
  const cost=r=>{const c=analyse(r).cost;return c===null?1e12:c/(r.servings||1)};
  return db.rec.filter(r=>r.name.toLowerCase().includes(text.toLowerCase())&&only.every(d=>!violations(analyse(r).items,d).length))
    .sort((a,b)=>sort==='price'?cost(a)-cost(b):sort==='diet'?analyse(a).kind-analyse(b).kind:a.name.localeCompare(b.name));
}

export default function RecipeList(){
  const [text,setText]=useState(query),[menu,setMenu]=useState(null),[sure,setSure]=useState(false);
  const close=()=>{setMenu(null);setSure(false)};
  useEffect(()=>{
    if(!menu)return;
    const outside=e=>{if(!e.target.closest('.menu,.more'))close()},escape=e=>{if(e.key==='Escape')close()};
    document.addEventListener('click',outside);document.addEventListener('keydown',escape);
    return()=>{document.removeEventListener('click',outside);document.removeEventListener('keydown',escape)};
  },[menu]);
  const remove=id=>{
    if(!sure){setSure(true);return}
    close();update(()=>{delete db.pics[id];db.rec=db.rec.filter(r=>r.id!==id);if(open===id)open=null;if(db.editing?.id===id)db.editing=null});
  };
  return <aside>
    <input id="r-search" type="search" placeholder={T('Search')} aria-label={T('Search')} value={text} onChange={e=>{query=e.target.value;setText(query)}}/>
    <select id="r-sort" aria-label={T('Diet')} defaultValue={sort} onChange={e=>{sort=e.target.value;setTimeout(render)}}>
      {[['name','Name'],['price','Price'],['diet','Diet']].map(([v,l])=><option key={v} value={v}>{T(l)}</option>)}</select>
    <details open={filterOpen}><summary>{T('Diet')}</summary>
      <Chips values={DIETS} selected={only} onToggle={d=>{only=only.includes(d)?only.filter(x=>x!==d):[...only,d];setTimeout(render)}}/></details>
    <div>{visible(text).map(r=><div className="entry" key={r.id}>
      <button className={r.id===open?'on':''} onClick={()=>{open=r.id;sugg=false;setTimeout(render)}}>{r.name}<br/><small className="muted">{priceText(r)}</small></button>
      <button className="more" aria-label={`${T('More actions')}: ${r.name}`} aria-expanded={menu===r.id} onClick={()=>{setSure(false);setMenu(menu===r.id?null:r.id)}}>⋯</button>
      {menu===r.id&&<div className="menu">
        <button onClick={()=>{close();pickPicture(r.id)}}>{T(db.pics[r.id]?'Change picture':'Add picture')}</button>
        {db.pics[r.id]&&<button onClick={()=>{close();update(()=>{delete db.pics[r.id]})}}>{T('Remove picture')}</button>}
        <button onClick={()=>{wiz=1;stepEdit=null;if(db.editing?.id!==r.id)db.editing=structuredClone(r);tab='edit';save();setTimeout(render)}}>{T('Edit')}</button>
        <button onClick={()=>remove(r.id)}>{T(sure?'Tap again to delete':'Delete')}</button>
      </div>}
    </div>)}</div>
    <button className="main add-recipe" onClick={()=>{wiz=1;stepEdit=null;tab='create';setTimeout(render)}}>+ {T('Add recipe')}</button>
  </aside>;
}
