import Sidebar from './Sidebar.jsx';
import RecipesPage from '../features/recipes/RecipesPage.jsx';
import Editor from '../features/editor/Editor.jsx';
import Ingredients from '../features/ingredients/Ingredients.jsx';
import MealPrep from '../features/meal-prep/MealPrep.jsx';
import Settings from '../features/settings/Settings.jsx';

function Page(){
  if(tab==='recipes')return <div className={db.rec.some(r=>r.id===open)?'split has':'split'}><RecipesPage/></div>;
  if(tab==='settings')return <main className="settings"><Settings/></main>;
  const Content={create:Editor,edit:Editor,ingredients:Ingredients,prep:MealPrep}[tab];
  return <main key={tab}><Content/></main>;
}

export default function App(){
  return <div className="app fresh"><Sidebar/><Page/></div>;
}
