export const amount=x=>(x.u&&x.u!=='g'?`${x.q} ${unitName(x.u)}`:x.m?`${x.m} (${fmt(x.g)} g)`:`${fmt(x.g)} g`)+' '+x.i.name;

// each step column covers every ingredient added up to that step
export default function RecipeTable({recipe,items}){
  const steps=recipe.steps||[],prep=[],cols=[],rows=[];
  const first=x=>steps.find(s=>s.ids.includes(x.k));
  steps.forEach(step=>{
    const mine=items.filter(x=>first(x)===step);
    const again=items.some(x=>step.ids.includes(x.k)&&first(x)!==step);
    if(!rows.length&&!mine.length&&!again){prep.push(step);return}
    mine.forEach((x,n)=>rows.push({x,gap:n?0:cols.length,size:mine.length}));
    cols.push({id:step.id,text:step.text,span:rows.length||1});
  });
  const loose=items.filter(x=>!first(x));
  loose.forEach((x,n)=>rows.push({x,gap:n?0:cols.length,size:loose.length}));
  return <div className="scroll"><table><tbody>
    {prep.map(p=><tr key={p.id}><td colSpan={cols.length+1}>{p.text}</td></tr>)}
    {rows.map((o,n)=><tr key={o.x.k}><td className="ing">{amount(o.x)}</td>{o.gap>0&&<td colSpan={o.gap} rowSpan={o.size}/>}
      {!n&&cols.map(c=><td key={c.id} rowSpan={c.span}>{c.text}</td>)}</tr>)}
  </tbody></table></div>;
}
