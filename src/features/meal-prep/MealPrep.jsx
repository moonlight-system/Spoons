import {useState} from 'react';
import {price} from '../../shared/Summary.jsx';
import {update} from '../../shared/fields.jsx';

const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

function weekPortions(){
  const n={};
  db.week.forEach(day=>day.forEach(s=>{if(s&&s.id)n[s.id]=(n[s.id]||0)+(s.q||1)}));
  return n;
}
function shoppingList(){
  const need={};
  Object.entries(weekPortions()).forEach(([id,p])=>{
    const r=db.rec.find(x=>x.id===id);if(!r)return;
    analyse(r).items.forEach(x=>need[x.id]=(need[x.id]||0)+x.g*p/(r.servings||1));
  });
  return Object.entries(need).filter(([,g])=>g>0).map(([id,g])=>{
    const i=find(id),packs=priced(i)?Math.ceil(g/i.pack-1e-9):0,pw=measures(i).pw;
    const amount=i.packU==='piece'&&pw?fmt(g/pw)+' '+T('piece(s)'):fmt(g)+' g';
    return{id,name:i.name,amount,packs,cost:packs*(i.price||0),priced:priced(i)};
  });
}

function RecipePicker({onPick,onClose,onClear}){
  const [q,setQ]=useState('');
  const term=plain(q.trim());
  const hits=term?db.rec.filter(r=>plain(r.name).includes(term)).slice(0,8):[];
  const pick=id=>{setQ('');onPick(id)};
  return <div className="picker">
    <input type="search" autoFocus placeholder={T('Search recipes')} aria-label={T('Search recipes')} value={q}
      onChange={e=>setQ(e.target.value)}/>
    <div className="hits">{term?(hits.length?hits.map(r=><button key={r.id} onClick={()=>pick(r.id)}>{r.name}</button>):<p>{T('No match')}</p>):null}</div>
    {(onClose||onClear)&&<div className="row">
      {onClear&&<button onClick={onClear}>{T('Clear')}</button>}
      {onClose&&<button onClick={()=>{setQ('');onClose()}}>{T('Cancel')}</button>}
    </div>}
  </div>;
}

export default function MealPrep(){
  const [slot,setSlot]=useState(null);
  const week=weekPortions();
  const list=shoppingList(),total=list.reduce((sum,x)=>sum+x.cost,0);
  const chosen=db.rec.filter(r=>week[r.id]>0);
  const setMeal=n=>{setSlot(null);update(()=>{db.mealsPerDay=Math.min(6,Math.max(1,Math.round(n)||1))})};
  const assign=(d,m,id)=>{update(()=>{db.week[d][m]={id,q:1}});setSlot(null)};
  const clear=(d,m)=>update(()=>{db.week[d][m]=null});
  const slotServings=(d,m,q)=>update(()=>{
    if(!db.week[d][m])return;
    db.week[d][m]={id:db.week[d][m].id,q:Math.max(1,Math.round(num(q)||1))};
  });
  return <>
    <h2>{T('Week planner')}</h2>
    <div className="row">
      <label>{T('Meals per day')}<input id="r-perday" type="number" min="1" max="6" key={db.mealsPerDay} defaultValue={db.mealsPerDay}
        onBlur={e=>e.target.value!==String(db.mealsPerDay)&&setMeal(e.target.value)}
        onKeyDown={e=>e.key==='Enter'&&e.target.blur()}/></label>
    </div>
    <div className="week">{DAYS.map((day,d)=><div className="day" key={day}>
      <h3>{T(day)}</h3>
      {db.week[d].map((s,m)=>{
        const r=s&&db.rec.find(x=>x.id===s.id),key=d+':'+m;
        return <div className="meal" key={m}>
          {slot===key?<RecipePicker onPick={id=>assign(d,m,id)} onClear={()=>{clear(d,m);setSlot(null)}}
            onClose={()=>setSlot(null)}/>
            :<div className="item">
              <button className={r?'on':''} onClick={()=>setSlot(key)}>{r?r.name:T('Choose a recipe')}</button>
              {r&&<span>
                <label className="qty">{T('Servings')}
                  <input key={s.q||1} type="number" min="1" defaultValue={s.q||1} aria-label={`${r.name} ${T('Servings')}`}
                    onBlur={e=>e.target.value!==String(s.q||1)&&slotServings(d,m,e.target.value)}
                    onKeyDown={e=>e.key==='Enter'&&e.target.blur()}/></label>
                <button onClick={()=>clear(d,m)}>{T('Remove')}</button></span>}
            </div>}
        </div>
      })}
      </div>)}
    </div>

    <section className="card">
      <h2>{T('Portions to cook')}</h2>
      {chosen.length?chosen.map(r=><div className="item" key={r.id}>
        <span>{r.name}</span><b>{week[r.id]} {T('portion(s)')}</b>
      </div>):<p><small>{T('Place recipes in the week planner to see portions.')}</small></p>}
    </section>
    <section className="card">
      <h2>{T('Shopping list')}</h2>
      {list.map(x=><div className="item" key={x.id}><span>{x.name}: {x.amount}</span>
        <span>{x.priced?`${x.packs} ${T('pack(s)')}, ${price(x.cost)}`:T('No price')}</span></div>)}
      <p><b>{T('Total')} {price(total)}</b> <small>{T('Unpriced items are not included.')}</small></p>
    </section>
  </>;
}
