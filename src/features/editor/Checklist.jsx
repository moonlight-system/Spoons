export default function Checklist({items,tot,gaps}){
  const at=k=>tot[N.findIndex(n=>n[0]===k)];
  const check=(key,ok,text)=><label className="check" key={key}><input type="checkbox" disabled checked={!!ok}/>{text}</label>;
  return <>
    <h3>{T('Balance checklist')}</h3>
    {check('fats',items.length&&at('mono')+at('poly')>=2*at('sat'),T('Fats mostly unsaturated'))}
    {N.map(([k,label,,d],j)=>{
      if(LOW.includes(k))return check(k,items.length&&tot[j]>=d*MIN,`${T('Enough')} ${T(label).toLowerCase()}${gaps[j]?' (?)':''}`);
      if(HIGH.includes(k))return check(k,items.length&&tot[j]<=d*MAX,`${T('Not too much')} ${T(label).toLowerCase()}`);
      return null;
    })}
  </>;
}
