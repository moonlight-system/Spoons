import {useState} from 'react';
import {Meters,Tags} from '../../shared/Summary.jsx';
import {Chips} from '../../shared/fields.jsx';
import Facts from '../recipes/Facts.jsx';
import IngredientsStep from './IngredientsStep.jsx';
import StepsStep from './StepsStep.jsx';
import Checklist from './Checklist.jsx';

const blank=()=>({id:uid(),name:'',servings:1,items:[],steps:[],cats:[]});

export default function Editor(){
  const key=tab==='edit'?'editing':'draft',r=db[key]||(db[key]=blank());
  const [newCat,setNewCat]=useState('');
  const {items,tot,gaps}=analyse(r),ready=items.length&&r.steps.length;
  const change=fn=>{fn();save();setTimeout(render)};
  const leave=()=>{db[key]=null;wiz=1;stepEdit=null;tab='recipes'};
  const toggleCat=c=>change(()=>{r.cats||=[];r.cats=r.cats.includes(c)?r.cats.filter(x=>x!==c):[...r.cats,c]});
  const createCat=()=>change(()=>{
    const c=addCategory(newCat);setNewCat('');
    if(c){r.cats||=[];if(!r.cats.includes(c))r.cats.push(c)}
  });
  const finish=()=>change(()=>{
    r.name=r.name.trim()||T('New');
    const n=db.rec.findIndex(x=>x.id===r.id);
    n<0?db.rec.push(r):db.rec[n]=r;
    open=r.id;leave();
  });
  return <>
    <h2>{T(tab==='edit'?'Edit recipe':'Create recipe')}</h2>
    <div className="wizard">
      <div>
        <p className="dots">{[1,2,3].map(n=><span key={n} className={n===wiz?'on':''}>{n}</span>)}</p>
        {wiz===1&&<IngredientsStep recipe={r} items={items}/>}
        {wiz===2&&<StepsStep recipe={r} items={items}/>}
        {wiz===3&&<>
          <h3>{T('Finish')}</h3>
          <div className="row">
            <label>{T('Name')}<input id="r-rname" value={r.name} onChange={e=>change(()=>{r.name=e.target.value})}/></label>
            <label>{T('Servings')}<input type="number" min="1" defaultValue={r.servings} onBlur={e=>change(()=>{r.servings=num(e.target.value)||1})} onKeyDown={e=>e.key==='Enter'&&e.target.blur()}/></label>
          </div>
          <Tags items={items} note/>
          <h3>{T('Categories')}</h3>
          {db.cats.length>0&&<Chips values={db.cats} selected={r.cats||[]} onToggle={toggleCat}/>}
          <div className="row">
            <label className="grow">{T('New category')}<input id="r-newcat" value={newCat} placeholder={T('New category')}
              onChange={e=>setNewCat(e.target.value)} onKeyDown={e=>e.key==='Enter'&&newCat.trim()&&createCat()}/></label>
            <button disabled={!newCat.trim()} onClick={createCat}>{T('Add category')}</button>
          </div>
        </>}
        <div className="row nav-row">
          {wiz>1&&<button onClick={()=>change(()=>{wiz--})}>{T('Previous')}</button>}
          {wiz<3?<button className="main" disabled={!(wiz===1?items.length:r.steps.length)} onClick={()=>change(()=>{wiz++})}>{T('Next')}</button>
            :<button className="main" disabled={!ready} onClick={finish}>{T('Save recipe')}</button>}
          <button onClick={()=>change(leave)}>{T('Cancel')}</button>
        </div>
      </div>
      <div><Meters tot={tot} note/><Checklist items={items} tot={tot} gaps={gaps}/><Facts recipe={r}/></div>
    </div>
  </>;
}
