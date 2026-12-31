import {Field} from '../../shared/fields.jsx';

function shoppingList(){
  const need={};
  db.rec.forEach(r=>analyse(r).items.forEach(x=>need[x.id]=(need[x.id]||0)+x.g*(plan[r.id]||0)/(r.servings||1)));
  return Object.entries(need).filter(([,g])=>g>0).map(([id,g])=>{
    const i=find(id),packs=priced(i)?Math.ceil(g/i.pack-1e-9):0;
    const amount=i.packU==='piece'?fmt(g/measures(i).pw)+' '+T('piece(s)'):fmt(g)+' g';
    return{id,name:i.name,amount,packs,cost:packs*(i.price||0),priced:priced(i)};
  });
}
// money() returns HTML-escaped text for the older pages
const price=v=>v.toFixed(2)+' '+db.cur;

export default function MealPrep(){
  const list=shoppingList(),total=list.reduce((sum,x)=>sum+x.cost,0);
  return <>
    <h2>{T('Portions to cook')}</h2>
    {db.rec.map(r=><div className="item" key={r.id}><span>{r.name}</span>
      <input key={plan[r.id]||0} id={`r-plan-${r.id}`} type="number" min="0" defaultValue={plan[r.id]||0} aria-label={r.name}
        onBlur={e=>{const n=num(e.target.value);if(n!==(plan[r.id]||0)){plan[r.id]=n;setTimeout(render)}}}
        onKeyDown={e=>e.key==='Enter'&&e.target.blur()}/></div>)}
    <h2>{T('Shopping list')}</h2>
    {list.map(x=><div className="item" key={x.id}><span>{x.name}: {x.amount}</span>
      <span>{x.priced?`${x.packs} ${T('pack(s)')}, ${price(x.cost)}`:T('No price')}</span></div>)}
    <p><b>Total {price(total)}</b> <small>{T('Unpriced items are not included.')}</small></p>
  </>;
}
