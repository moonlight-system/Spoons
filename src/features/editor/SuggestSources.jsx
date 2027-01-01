import {useState} from 'react';
import {update} from '../../shared/fields.jsx';
import {ingredientFromHit} from '../ingredients/form.js';

export default function SuggestSources({recipe}){
  const [open,setOpen]=useState(null);
  const found=open?sourceSuggestions(recipe,open):[];
  const add=c=>update(()=>{
    let ing=c.mine?find(c.id):db.ing.find(i=>plain(i.name)===plain(c.i.name));
    if(!ing){ing=ingredientFromHit({name:c.i.name,kind:c.i.kind,n:c.i.n,source:c.source});db.ing.push(ing)}
    recipe.items.push({k:uid(),id:ing.id,q:c.g,u:'g',g:c.g});
    setOpen(null);
  });
  return <section className="card sources">
    <h3>{T('Suggest a nutrient source')}</h3>
    <div className="chips">{SOURCE_GROUPS.map(([id,label])=>
      <button key={id} className={open===id?'on':''} aria-expanded={open===id}
        onClick={()=>setOpen(open===id?null:id)}>{T(label)}</button>)}</div>
    {open&&<div className="suggest-list">{found.length?found.map((c,i)=>{
      const known=c.mine?find(c.id):db.ing.find(x=>plain(x.name)===plain(c.i.name));
      const unit=N[c.main.j][2],label=T(N[c.main.j][1]);
      return <div className="item" key={c.i.name+' '+i}>
        <span><b>{c.i.name}</b> <span className="muted">+{fmt(c.added)} {unit} {label.toLowerCase()} · {fmt(c.g)} g</span></span>
        <span><small className="muted">{known?T('in your ingredients'):T('new ingredient')}</small>{' '}
          <button onClick={()=>add(c)}>{T('Add ingredient')}</button></span>
      </div>
    }):<p>{T('No suggestion found')}</p>}</div>}
  </section>;
}
