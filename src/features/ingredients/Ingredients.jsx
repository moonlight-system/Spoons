import {useState} from 'react';
import IngredientForm from './IngredientForm.jsx';
import IngredientList from './IngredientList.jsx';
import {blank,fromIngredient,toIngredient} from './form.js';

export default function Ingredients(){
  // version changes whenever a different ingredient is loaded, which resets the form
  const [state,setState]=useState({id:null,form:blank(),version:0});
  const load=id=>setState(s=>({id,form:id?fromIngredient(find(id)):blank(),version:s.version+1}));
  const setForm=change=>setState(s=>({...s,form:change(s.form)}));
  const onSave=()=>{
    const {value,error}=toIngredient(state.form,find(state.id));
    if(error){alert(error);return}
    const n=db.ing.findIndex(i=>i.id===value.id);
    n<0?db.ing.push(value):db.ing[n]=value;
    save();load(null);
  };
  const onDelete=id=>{db.ing=db.ing.filter(i=>i.id!==id);save();load(null)};
  return <>
    <h2>{T('Ingredients')}</h2>
    <IngredientForm key={state.version} form={state.form} setForm={setForm} old={find(state.id)} onSave={onSave} onNew={()=>load(null)}/>
    <IngredientList onEdit={load} onDelete={onDelete}/>
  </>;
}
