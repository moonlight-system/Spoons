import {useEffect,useRef,useState} from 'react';
import {priceText} from '../../shared/Summary.jsx';
import {Chips,update} from '../../shared/fields.jsx';

const primaryCat=r=>r.cats?.length?[...r.cats].sort((a,b)=>a.localeCompare(b))[0]:'\uffff';
function visible(text){
  const cost=r=>{const c=analyse(r).cost;return c===null?1e12:c/(r.servings||1)};
  const rows=db.rec.filter(r=>r.name.toLowerCase().includes(text.toLowerCase())
      &&only.every(d=>!violations(analyse(r).items,d).length)
      &&(!onlyCats.length||r.cats?.some(c=>onlyCats.includes(c))));
  if(sort==='custom')return rows;
  return rows.sort((a,b)=>sort==='price'?cost(a)-cost(b)
      :sort==='diet'?analyse(a).kind-analyse(b).kind
      :sort==='category'?primaryCat(a).localeCompare(primaryCat(b))||a.name.localeCompare(b.name)
      :a.name.localeCompare(b.name));
}

const Icon=({children})=><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor"
  strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
const PencilIcon=()=><Icon><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></Icon>;
const TrashIcon=()=><Icon><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></Icon>;
const ImageIcon=()=><Icon><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/>
  <path d="m21 15-4.5-4.5L5 21"/></Icon>;
const ImageOffIcon=()=><Icon><path d="m3 3 18 18"/><rect x="3" y="4" width="18" height="16" rx="2"/>
  <circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-4-4L5 21"/></Icon>;
const CheckIcon=()=><Icon><path d="M20 6 9 17l-5-5"/></Icon>;
const XIcon=()=><Icon><path d="M18 6 6 18"/><path d="M6 6l12 12"/></Icon>;

export default function RecipeList(){
  const [text,setText]=useState(query),[menu,setMenu]=useState(null),[sure,setSure]=useState(false);
  const [newCat,setNewCat]=useState(''),[delCat,setDelCat]=useState(null);
  const [editCat,setEditCat]=useState(null),[editVal,setEditVal]=useState('');
  const [drag,setDrag]=useState(null),[preview,setPreview]=useState(null);
  const activeRef=useRef(null),previewRef=useRef(null),suppressClick=useRef(false);
  const close=()=>{setMenu(null);setSure(false)};
  useEffect(()=>{
    if(!menu)return;
    const outside=e=>{if(!e.target.closest('.menu,.more'))close()},escape=e=>{if(e.key==='Escape')close()};
    document.addEventListener('click',outside);document.addEventListener('keydown',escape);
    return()=>{document.removeEventListener('click',outside);document.removeEventListener('keydown',escape)};
  },[menu]);
  const remove=id=>{
    if(!sure){setSure(true);return}
    close();update(()=>{
      delete db.pics[id];db.rec=db.rec.filter(r=>r.id!==id);
      db.week=db.week.map(day=>day.map(s=>s&&s.id===id?null:s));
      if(open===id)open=null;if(db.editing?.id===id)db.editing=null;
    });
  };
  const createCat=()=>update(()=>{
    addCategory(newCat);setNewCat('');
  });
  const startEdit=c=>{setDelCat(null);setEditCat(c);setEditVal(c)};
  const cancelEdit=()=>{setEditCat(null);setEditVal('')};
  const saveEdit=()=>{
    const name=editVal.trim(),old=editCat;
    if(!old)return;
    cancelEdit();
    if(name&&name!==old)update(()=>renameCategory(old,name));
  };
  const deleteCat=c=>{
    if(delCat!==c){setDelCat(c);setEditCat(null);return}
    setDelCat(null);update(()=>removeCategory(c));
  };
  const clearDrag=()=>{
    activeRef.current=null;previewRef.current=null;
    setDrag(null);setPreview(null);
    document.documentElement.classList.remove('reci-dragging');
  };
  const startDrag=(e,r)=>{
    if(e.pointerType==='mouse'&&e.button!==0)return;
    if(e.target.closest('.more,.menu'))return;
    const box=e.currentTarget.getBoundingClientRect();
    const start={id:r.id,x:e.clientX,y:e.clientY,pointerId:e.pointerId,
      offsetX:e.clientX-box.left,offsetY:e.clientY-box.top,width:box.width,height:box.height};
    let active=false,initialOrder=null;
    const place=y=>{
      const order=previewRef.current;
      if(!order)return;
      const others=[...document.querySelectorAll('aside .entries .entry')].filter(el=>el.dataset.id!==r.id);
      let index=others.length;
      for(let i=0;i<others.length;i++){
        const rect=others[i].getBoundingClientRect();
        if(y<rect.top+rect.height/2){index=i;break}
      }
      const next=order.filter(id=>id!==r.id);
      next.splice(index,0,r.id);
      if(next.join()!==order.join()){previewRef.current=next;setPreview(next)}
    };
    const move=ev=>{
      if(ev.pointerId!==start.pointerId)return;
      if(!active){
        if(Math.hypot(ev.clientX-start.x,ev.clientY-start.y)<6)return;
        active=true;activeRef.current=start;close();
        initialOrder=[...document.querySelectorAll('aside .entries .entry')].map(el=>el.dataset.id);
        previewRef.current=initialOrder;setPreview(initialOrder);
        setDrag({...start});
        document.documentElement.classList.add('reci-dragging');
      }
      ev.preventDefault();
      setDrag(d=>d?{...d,x:ev.clientX,y:ev.clientY}:d);
      place(ev.clientY);
      const aside=document.querySelector('aside');
      if(aside){
        const rect=aside.getBoundingClientRect(),edge=44;
        if(ev.clientY<rect.top+edge)aside.scrollTop-=12;
        else if(ev.clientY>rect.bottom-edge)aside.scrollTop+=12;
      }
    };
    const finish=(ev,cancelled)=>{
      if(ev&&ev.pointerId!==start.pointerId)return;
      window.removeEventListener('pointermove',move);
      window.removeEventListener('pointerup',finish);
      window.removeEventListener('pointercancel',cancel);
      if(!active){activeRef.current=null;return}
      suppressClick.current=true;setTimeout(()=>{suppressClick.current=false},0);
      const order=previewRef.current;
      const changed=!cancelled&&order&&initialOrder&&order.join()!==initialOrder.join();
      clearDrag();
      if(!changed)return;
      const moved=db.rec.find(x=>x.id===r.id);
      if(!moved)return;
      const at=order.indexOf(r.id),rest=db.rec.filter(x=>x.id!==r.id);
      let to=-1;
      if(at>0){
        const prev=rest.findIndex(x=>x.id===order[at-1]);
        if(prev>=0)to=prev+1;
      }
      if(to<0&&at<order.length-1){
        const next=rest.findIndex(x=>x.id===order[at+1]);
        if(next>=0)to=next;
      }
      if(to<0)return;
      rest.splice(to,0,moved);
      update(()=>{db.rec=rest;sort='custom'});
    };
    const cancel=()=>finish(null,true);
    window.addEventListener('pointermove',move);
    window.addEventListener('pointerup',finish);
    window.addEventListener('pointercancel',cancel);
  };
  const rows=visible(text);
  const shown=preview?[
    ...preview.map(id=>rows.find(r=>r.id===id)).filter(Boolean),
    ...rows.filter(r=>!preview.includes(r.id))
  ]:rows;
  const ghost=drag?db.rec.find(r=>r.id===drag.id):null;
  return <><aside>
    <input id="r-search" type="search" placeholder={T('Search')} aria-label={T('Search')} value={text} onChange={e=>{query=e.target.value;setText(query)}}/>
    <select id="r-sort" aria-label={T('Sort by')} value={sort} onChange={e=>{sort=e.target.value;setTimeout(render)}}>
      {[['custom','Custom'],['name','Name'],['price','Price'],['diet','Diet'],['category','Category']].map(([v,l])=><option key={v} value={v}>{T(l)}</option>)}</select>
    <details open={filterOpen}><summary>{T('Diet')}</summary>
      <Chips values={DIETS} selected={only} onToggle={d=>{only=only.includes(d)?only.filter(x=>x!==d):[...only,d];setTimeout(render)}}/></details>
    <details data-fold="cats" open={!!folds.cats}><summary>{T('Categories')}</summary>
      {db.cats.length?<div className="cat-list">{db.cats.map(c=>editCat===c
        ?<div className="cat-row cat-editing" key={c}>
          <input className="cat-edit" autoFocus value={editVal} aria-label={`${T('Edit')}: ${c}`}
            onChange={e=>setEditVal(e.target.value)}
            onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();saveEdit()}else if(e.key==='Escape'){e.preventDefault();cancelEdit()}}}/>
          <div className="cat-actions">
            <button type="button" className="cat-icon cat-ok" disabled={!editVal.trim()} title={T('Save')} aria-label={T('Save')} onClick={saveEdit}><CheckIcon/></button>
            <button type="button" className="cat-icon" title={T('Cancel')} aria-label={T('Cancel')} onClick={cancelEdit}><XIcon/></button>
          </div>
        </div>
        :<div className="cat-row" key={c}>
          <label className="cat-check">
            <input type="checkbox" checked={onlyCats.includes(c)}
              onChange={()=>{onlyCats=onlyCats.includes(c)?onlyCats.filter(x=>x!==c):[...onlyCats,c];setTimeout(render)}}/>
            <span>{c}</span>
          </label>
          <div className="cat-actions">
            <button type="button" className="cat-icon" title={T('Edit')} aria-label={`${T('Edit')}: ${c}`} onClick={()=>startEdit(c)}><PencilIcon/></button>
            <button type="button" className={'cat-icon cat-del'+(delCat===c?' armed':'')}
              aria-label={delCat===c?`${T('Tap again to delete')}: ${c}`:`${T('Delete')}: ${c}`}
              title={delCat===c?T('Tap again to delete'):T('Delete')} onClick={()=>deleteCat(c)}>{delCat===c?<CheckIcon/>:<TrashIcon/>}</button>
          </div>
        </div>)}
      </div>:<p><small>{T('No categories yet.')}</small></p>}
      <div className="cat-new">
        <input id="r-newcat" placeholder={T('New category')} aria-label={T('New category')} value={newCat}
          onChange={e=>setNewCat(e.target.value)} onKeyDown={e=>e.key==='Enter'&&newCat.trim()&&createCat()}/>
        <button disabled={!newCat.trim()} onClick={createCat}>{T('Add')}</button>
      </div>
    </details>
    <div className="entries">{shown.map(r=><div className={'entry'+(drag?.id===r.id?' dragging':'')}
      key={r.id} data-id={r.id} onPointerDown={e=>startDrag(e,r)}>
      <button className={'entry-main'+(r.id===open?' on':'')} onClick={()=>{if(suppressClick.current){suppressClick.current=false;return}open=r.id;sugg=false;setTimeout(render)}}>{r.name}<br/>
        <small className="muted">{priceText(r)}{r.cats?.length?' · '+r.cats.join(', '):''}</small></button>
      <button className="more" aria-label={`${T('More actions')}: ${r.name}`} aria-expanded={menu===r.id} onClick={()=>{setSure(false);setMenu(menu===r.id?null:r.id)}}>⋯</button>
      {menu===r.id&&<div className="menu" role="menu">
        <button type="button" role="menuitem" onClick={()=>{close();pickPicture(r.id)}}><ImageIcon/><span>{T(db.pics[r.id]?'Change picture':'Add picture')}</span></button>
        {db.pics[r.id]&&<button type="button" role="menuitem" onClick={()=>{close();update(()=>{delete db.pics[r.id]})}}><ImageOffIcon/><span>{T('Remove picture')}</span></button>}
        <button type="button" role="menuitem" onClick={()=>{wiz=1;stepEdit=null;if(db.editing?.id!==r.id)db.editing=structuredClone(r);tab='edit';save();setTimeout(render)}}><PencilIcon/><span>{T('Edit')}</span></button>
        <div className="menu-sep" role="separator"/>
        <button type="button" role="menuitem" className={'danger'+(sure?' armed':'')} onClick={()=>remove(r.id)}><TrashIcon/><span>{T(sure?'Tap again to delete':'Delete')}</span></button>
      </div>}
    </div>)}</div>
    <button className="main add-recipe" onClick={()=>{wiz=1;stepEdit=null;tab='create';setTimeout(render)}}>+ {T('Add recipe')}</button>
  </aside>
  {drag&&ghost&&<div className="drag-ghost" style={{width:drag.width,height:drag.height,
    transform:`translate3d(${drag.x-drag.offsetX}px, ${drag.y-drag.offsetY}px, 0)`}}>
    <button tabIndex={-1} className={'entry-main'+(ghost.id===open?' on':'')}>{ghost.name}<br/>
      <small className="muted">{priceText(ghost)}{ghost.cats?.length?' · '+ghost.cats.join(', '):''}</small></button>
    <span className="drag-ghost-more">⋯</span>
  </div>}
  </>;
}
