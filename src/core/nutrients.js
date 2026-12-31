// key, label, unit, daily reference (EU 1169/2011; fibre EFSA)
const N=[['kcal','Energy','kcal',2000],['protein','Protein','g',50],['fibre','Fibre','g',25],['fat','Fat','g',70],['sat','Saturates','g',20],['sugar','Sugars','g',90],['salt','Salt','g',6],['vitC','Vitamin C','mg',80],['vitA','Vitamin A','µg',800],['b12','Vitamin B12','µg',2.5],['iron','Iron','mg',14],['calcium','Calcium','mg',800],['mono','Monounsaturated','g',0],['poly','Polyunsaturated','g',0],['omega3','Omega-3','g',1.35],
['vitD','Vitamin D','µg',5],['vitE','Vitamin E','mg',12],['vitK','Vitamin K','µg',75],['b9','Folate (B9)','µg',200],['b6','Vitamin B6','mg',1.4],['magnesium','Magnesium','mg',375],['zinc','Zinc','mg',10],['potassium','Potassium','mg',2000],['iodine','Iodine','µg',150],['selenium','Selenium','µg',55]];
// app choice: per serving, below 25% of daily = low; above 40% = high
const LOW=['protein','fibre','vitC','vitA','b12','iron','calcium','omega3','vitD','vitE','vitK','b9','b6','magnesium','zinc','potassium','iodine','selenium'],HIGH=['sat','sugar','salt'],MIN=.25,MAX=.4;
// usual lunch or dinner: 25-35% of 2000 kcal
const MEAL=[500,700],SCALE=1200;
