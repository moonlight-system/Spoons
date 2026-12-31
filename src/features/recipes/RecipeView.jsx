import {Meters,Tags,priceText} from '../../shared/Summary.jsx';
import {update} from '../../shared/fields.jsx';
import RecipeTable,{amount} from './RecipeTable.jsx';
import Facts from './Facts.jsx';

export default function RecipeView({recipe:r}){
  const {items,tot}=analyse(r),picture=db.pics[r.id],unpriced=[...new Set(items.filter(x=>!priced(x.i)).map(x=>x.i.name))],cost=priceText(r);
  return <>
    <button className="back" onClick={()=>{open=null;setTimeout(render)}}>{T('Back')}</button>
    <div className={picture?'hero':'hero nopic'}>
      {picture&&<img className="picture" src={picture} alt={r.name}/>}
      <div className="summary">
        <div className="head">
          <div><h2>{r.name}</h2>
            <p>{T('Servings')}: {r.servings}<span className="muted">{cost&&' · '+cost}{unpriced.length>0&&` · ${T('No price yet for:')} ${unpriced.join(', ')}`}</span></p>
            <Tags items={items}/><Meters tot={tot}/></div>
          <div className="segmented">{[['list','List'],['table','Table']].map(([mode,label])=>
            <button key={mode} className={db.mode===mode?'on':''} onClick={()=>update(()=>{db.mode=mode})}>{T(label)}</button>)}</div>
        </div>
        {db.mode==='table'?<RecipeTable recipe={r} items={items}/>:<div className="cols">
          <div><h3>{T('Ingredients')}</h3><ul>{items.map(x=><li key={x.k}>{amount(x)}</li>)}</ul></div>
          <div><h3>{T('Steps')}</h3><ol>{r.steps.map(s=><li key={s.id}>{s.text}</li>)}</ol></div></div>}
      </div>
    </div>
    <Facts recipe={r}/>
  </>;
}
