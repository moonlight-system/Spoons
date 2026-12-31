const priced=i=>i.price>0&&i.pack>0;
const form=()=>tab==='edit'?'editing':'draft';
function analyse(r){
  const items=r.items.map(x=>({...x,i:find(x.id)})).filter(x=>x.i),s=r.servings||1;
  const tot=N.map((_,k)=>items.reduce((a,x)=>a+(x.i.n[k]||0)*x.g/100,0)/s);
  const gaps=N.map((_,k)=>items.some(x=>x.i.n[k]==null));
  const known=items.filter(x=>priced(x.i)),partial=known.length<items.length;
  const cost=known.length?known.reduce((a,x)=>a+x.i.price*x.g/x.i.pack,0):null;
  return{items,tot,gaps,cost,partial,kind:Math.max(0,...items.map(x=>x.i.kind))};
}
const perServing=r=>{const{cost:c,partial}=analyse(r);return c===null?'':(partial?T('at least')+' ':'')+money(c/(r.servings||1))+' '+T('per serving')};
// units: grams stay the stored basis, other units convert to them
