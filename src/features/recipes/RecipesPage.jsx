import RecipeList from './RecipeList.jsx';
import RecipeView from './RecipeView.jsx';

export default function RecipesPage(){
  const recipe=db.rec.find(r=>r.id===open);
  return <><RecipeList/><main key={open}>{recipe?<RecipeView key={recipe.id} recipe={recipe}/>:<p>{T('Choose a recipe')}</p>}</main></>;
}
