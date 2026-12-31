const LINKS=[['recipes','Recipes'],['ingredients','Ingredients'],['prep','Meal prep'],['settings','Settings']];

export default function Sidebar(){
  const go=id=>{tab=id;stepEdit=null;save();setTimeout(render)};
  const active=id=>tab===id||id==='recipes'&&(tab==='create'||tab==='edit');
  return <nav><h1>Spoons</h1>{LINKS.map(([id,label])=>
    <button key={id} className={[active(id)&&'on',id==='settings'&&'bottom'].filter(Boolean).join(' ')} onClick={()=>go(id)}>{T(label)}</button>)}</nav>;
}
