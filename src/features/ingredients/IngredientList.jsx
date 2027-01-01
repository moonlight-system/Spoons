import {useState} from 'react';

export default function IngredientList({onEdit,onDelete}){
  const [sure,setSure]=useState(null);
  const remove=i=>{
    if([...db.rec,db.draft,db.editing].some(r=>r?.items?.some(x=>x.id===i.id))){alert(i.name+': '+T('Used in recipes'));return}
    if(sure!==i.id){setSure(i.id);return}
    onDelete(i.id);
  };
  return <section className="card stock"><h3>{T('Your ingredients')} ({db.ing.length})</h3>
    {db.ing.map(i=><div className="item" key={i.id}>
      <span><b>{i.name}</b>{i.est?` (${T('estimated')})`:''}<br/><small>{priced(i)?`${i.price.toFixed(2)} ${db.cur} / ${i.packQ??i.pack} ${unitName(i.packU||'g')}`:T('No price')}</small></span>
      <span><button onClick={()=>onEdit(i.id)}>{T('Edit')}</button> <button onClick={()=>remove(i)}>{T(sure===i.id?'Tap again to delete':'Delete')}</button></span>
    </div>)}
  </section>;
}
