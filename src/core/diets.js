const KIND=['plant','dairy, egg or honey','fish or seafood','meat'];
const DIETS=['vegan','vegetarian','pescetarian','halal','kosher','gluten free'];
const ALLERGENS=['gluten','milk','egg','fish','crustaceans','molluscs','peanuts','tree nuts','soy','sesame','mustard','celery','sulphites','lupin'];
const FLAGS=[...ALLERGENS,'pork','alcohol','certified halal','certified kosher'];
// guesses from the name (English and French); the person can correct them per ingredient
const GUESS={gluten:/wheat|pasta|couscous|bulgur|bread|flour|barley|rye\b|\boat|egg noodle|soy sauce|oyster sauce|seitan|\bblé\b|farine|pâtes|\bpain\b/,
milk:/\bmilk|cream|butter|cheese|yogh?urt|emmental|mozzarella|parmesan|fromage|\blait\b|beurre|crème|pesto|béchamel/,
egg:/\begg(s| |,|$)|mayonnaise|œuf|oeuf/,fish:/fish|salmon|\bcod\b|tuna|sardine|mackerel|anchov|saumon|\bthon\b|poisson/,
crustaceans:/prawn|shrimp|crab|lobster|crevette/,molluscs:/mussel|oyster(?! mushroom)|squid|octopus|scallop|moule|huître/,
peanuts:/peanut|cacahu|arachide/,'tree nuts':/walnut|almond|hazelnut|cashew|pistachio|pecan|amande|noisette|pesto/,
soy:/\bsoy|soja|tofu|tempeh|miso/,sesame:/sesame|sésame|tahini/,mustard:/mustard|moutarde/,celery:/celery|céleri/,sulphites:/\bwine\b|\bvin\b|vinegar|vinaigre/,lupin:/lupin/,
pork:/pork|bacon|\bham\b|lardon|porc|jambon|chorizo|saucisson/,alcohol:/\bwine\b|\bbeer\b|\brum\b|\bvin\b|\bbière\b|liqueur|brandy/};
function guess(name){
  let n=name.toLowerCase();
  const plant=/(coconut|soy|soya|almond|oat|rice) (milk|cream|drink)|peanut butter|cocoa butter|lait de (coco|soja|amande)/;
  return Object.keys(GUESS).filter(k=>GUESS[k].test(k==='milk'?n.replace(plant,''):n)&&!(k==='gluten'&&/rice|buckwheat|gluten.free|sans gluten/.test(n)));
}
const flagsOf=i=>i.flags||guess(i.name);
function violations(items,d){
  const has=(x,f)=>flagsOf(x.i).includes(f),names=test=>items.filter(test).map(x=>x.i.name);
  if(d==='vegan')return names(x=>x.i.kind>0);
  if(d==='vegetarian')return names(x=>x.i.kind>1);
  if(d==='pescetarian')return names(x=>x.i.kind>2);
  if(d==='gluten free')return names(x=>has(x,'gluten'));
  if(d==='halal')return names(x=>has(x,'pork')||has(x,'alcohol')||x.i.kind===3&&!has(x,'certified halal'));
  const bad=names(x=>has(x,'pork')||has(x,'crustaceans')||has(x,'molluscs')||x.i.kind===3&&!has(x,'certified kosher'));
  if(items.some(x=>x.i.kind===3)&&items.some(x=>has(x,'milk')))bad.push(T('meat with dairy'));
  return bad;
}
