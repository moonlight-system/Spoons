export const price=v=>v.toFixed(2)+' '+db.cur;
export const priceText=r=>{const{cost,partial}=analyse(r);return cost===null?'':(partial?T('at least')+' ':'')+price(cost/(r.servings||1))+' '+T('per serving')};

function Meter({label,value,unit,range:[lo,hi],note}){
  const scale=Math.max(hi*1.7,1),pc=v=>Math.min(100,v/scale*100),text=`${T(label)}: ${Math.round(value)} ${unit}`;
  return <div className="target"><b>{text}</b> <small>{T('per serving')}</small>
    <div className="meter" role="img" aria-label={`${text}, ${lo}-${hi}`}><i style={{left:pc(lo)+'%',width:Math.max(0,pc(hi)-pc(lo))+'%'}}/><b style={{left:pc(value)+'%'}}/></div>
    <div className="ticks"><span style={{left:pc(lo)+'%'}}>{lo}</span><span style={{left:pc(hi)+'%'}}>{hi}</span></div>{note&&<small>{T('Shaded: your target range')}</small>}</div>;
}
export const Meters=({tot,note})=><div className="meters">
  {db.showCal&&<Meter label="Energy" note={note} value={tot[0]||0} unit="kcal" range={db.cal}/>}
  {db.showProt&&<Meter label="Protein" note={note} value={tot[1]||0} unit="g" range={db.prot}/>}
</div>;

export const Tags=({items,note})=><><p>{DIETS.filter(d=>!violations(items,d).length).map(d=><span className="tag" key={d}>{T(d)}</span>)}</p>{note&&<small>{T('Guessed from ingredients. Always check the labels.')}</small>}</>;
