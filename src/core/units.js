const MASS={g:1,kg:1000},VOL={ml:1,cl:10,l:1000,tsp:5,tbsp:15,cup:240};
const PIECES=[[/^egg white/,33],[/^egg yolk/,18],[/^(egg|whole egg|œuf|oeuf)s?\b(?! pasta)/,50],[/^(sweet potato|patate douce)/,200],[/^(potato|pomme de terre)/,150],[/^(onion|oignon)/,110],[/^(shallot|échalote)/,30],[/^(garlic|ail\b)/,5],[/^(tomato|tomate)/,120],[/^(carrot|carotte)/,80],[/^(zucchini|courgette)/,200],[/^(eggplant|aubergine)/,300],[/^(sweet pepper|poivron)/,150],[/^(cucumber|concombre)/,300],[/^(lemon|citron)/,100],[/^lime/,65],[/^orange/,150],[/^(apple|pomme)\b/,150],[/^banan/,120],[/^(pear|poire)/,160],[/^(avocado|avocat)/,150],[/^(peach|pêche)/,130],[/^kiwi/,75]];
const DENSITY=[[/\b(oil|huile)/,.92],[/honey|syrup|miel|sirop/,1.4],[/flour|farine|starch/,.55],[/sugar|sucre/,.85],[/oat|flocons/,.4],[/\b(salt|sel)\b/,1.2],[/butter|beurre/,.95],[/cocoa|cacao|powder/,.5],[/rice|riz|lentil|quinoa|couscous|bulgur|semolina/,.8]];
const LIQUID=/\b(milk|cream|drink|juice|vinegar|oil|sauce|water|stock|syrup|wine|lait|crème|huile|jus)\b/;
function measures(i){
  const n=(i?.name||'').toLowerCase(),solid=/powder|flour|canned|sauce|juice|dried|oil|paste|purée|frozen|seed/.test(n);
  const pw=i?.pw||(solid?0:PIECES.find(p=>p[0].test(n))?.[1])||0;
  const liquid=LIQUID.test(n)&&!/powder|cheese|butter/.test(n);
  return{pw,d:i?.d||(DENSITY.find(p=>p[0].test(n))?.[1])||1,def:pw?'piece':liquid?'ml':'g'};
}
const unitName=u=>u==='piece'?T('piece(s)'):u==='l'?'L':['tsp','tbsp','cup'].includes(u)?T(u):u;
const unitList=i=>[...Object.keys(MASS),...Object.keys(VOL),...(measures(i).pw?['piece']:[])].map(u=>[u,unitName(u)]);
const toGrams=(q,u,i)=>q*(u==='piece'?measures(i).pw:VOL[u]?VOL[u]*measures(i).d:MASS[u]||1);
