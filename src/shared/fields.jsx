export const Card=({title,children})=><section className="card"><h3>{T(title)}</h3><div className="row">{children}</div></section>;

export const Chips=({values,selected,onToggle})=><div className="chips">{values.map(v=>
  <label className="chip" key={v}><input type="checkbox" checked={selected.includes(v)} onChange={()=>onToggle(v)}/>{T(v)}</label>)}</div>;

// saves when the person leaves the field or presses Enter
export const Field=({label,value,onCommit,...props})=><label>{label}<input key={value} defaultValue={value}
  onBlur={e=>e.target.value!==String(value)&&onCommit(e.target.value)}
  onKeyDown={e=>e.key==='Enter'&&e.target.blur()} {...props}/></label>;

export const update=change=>{change();save();setTimeout(render)};
