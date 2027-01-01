// the form holds text, as typed; saving converts it
export const blank=()=>({name:'',kind:0,price:'',pack:'',packU:'g',pw:'',dens:'',n:N.map(()=>''),flags:[],touched:false,source:''});
export const fromIngredient=e=>({...blank(),name:e.name,kind:e.kind,price:e.price??'',pack:e.packQ??e.pack??'',packU:e.packU||'g',
  pw:e.pw||measures(e).pw||'',dens:e.d||'',n:N.map((_,j)=>e.n[j]??''),flags:flagsOf(e)});

// guesses piece weight, unit and allergens from a name
export function suggestFor(form,name){
  const m=measures({name});
  return{...form,name,pw:m.pw||'',packU:form.pack===''?m.def:form.packU,flags:guess(name),touched:false};
}

export function toIngredient(f,old){
  const opt=v=>v===''?null:num(v),name=f.name.trim(),q=opt(f.pack),pw=opt(f.pw),d=opt(f.dens),m={name,pw,d};
  if(!name)return{error:T('Name')};
  if(f.packU==='piece'&&!measures(m).pw)return{error:T('Enter the weight of one piece.')};
  return{value:{id:old?.id||uid(),name,packQ:q,packU:f.packU,pw,d,pack:q?toGrams(q,f.packU,m):null,price:opt(f.price),
    kind:+f.kind,flags:f.touched?f.flags:old?.flags,est:old?.est,n:f.n.map(opt)}};
}

// turns a CIQUAL/USDA search hit into a complete ingredient for db.ing
export const ingredientFromHit=h=>toIngredient({...suggestFor(blank(),h.name),kind:h.kind,n:N.map((_,j)=>h.n[j]??'')}).value;
