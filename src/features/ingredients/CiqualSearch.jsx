import {useState} from 'react';

function search(query){
  const q=plain(query),words=q.split(/\s+/).filter(Boolean),hits=[];
  if(q.length<2)return null;
  const fr=db.lang==='fr';
  CIQUAL.forEach(f=>{const t=plain(f[0]+' '+f[1]);
    if(words.every(w=>t.includes(w)))hits.push({name:(fr&&f[1])||f[0],kind:f[2],n:f[3],source:'ANSES CIQUAL 2025. '})});
  // built-in foods that CIQUAL lacks
  FOODS.forEach(f=>{if(f[4]===2&&words.every(w=>plain(f[0]).includes(w)))hits.push({name:f[0],kind:f[2],n:f[3],source:'USDA SR28. '})});
  return hits.sort((a,b)=>a.name.length-b.name.length).slice(0,40);
}

export default function CiqualSearch({onPick,id='r-csearch',label='Search ingredients',placeholder='Search the CIQUAL database'}){
  const [query,setQuery]=useState(''),[open,setOpen]=useState(false);
  const hits=open?search(query):null;
  return <>
    <label>{T(label)}<input id={id} type="search" placeholder={T(placeholder)} value={query}
      onChange={e=>{setQuery(e.target.value);setOpen(true)}}/></label>
    <div className="hits">{hits&&(hits.length?hits.map((h,i)=><button key={i} onClick={()=>{setQuery(h.name);setOpen(false);onPick(h)}}>{h.name}</button>):<p>{T('No match')}</p>)}</div>
  </>;
}
