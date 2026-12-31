// English|French|Spanish
const TR=Object.fromEntries(`Recipes|Recettes|Recetas
Ingredients|Ingrédients|Ingredientes
Create recipe|Créer une recette|Crear receta
Meal prep|Repas à l’avance|Preparar comidas
Settings|Réglages|Ajustes
Search|Rechercher|Buscar
Name|Nom|Nombre
Price|Prix|Precio
Diet|Régime|Dieta
All diets|Tous les régimes|Todas las dietas
omnivore|omnivore|omnívora
pescetarian|pescétarien|pescetariana
vegetarian|végétarien|vegetariana
vegan|végan|vegana
List|Liste|Lista
Table|Tableau|Tabla
Steps|Étapes|Pasos
Edit|Modifier|Editar
Delete|Supprimer|Borrar
Tap again to delete|Touchez encore pour supprimer|Toca otra vez para borrar
Remove|Retirer|Quitar
Back|Retour|Volver
Choose a recipe|Choisissez une recette|Elige una receta
per serving|par portion|por ración
Servings|Portions|Raciones
Grams (ml)|Grammes (ml)|Gramos (ml)
Measure (optional)|Mesure (facultatif)|Medida (opcional)
Add ingredient|Ajouter l’ingrédient|Añadir ingrediente
Add step|Ajouter l’étape|Añadir paso
Step|Étape|Paso
No step|Sans étape|Sin paso
Save recipe|Enregistrer la recette|Guardar receta
Save ingredient|Enregistrer l’ingrédient|Guardar ingrediente
New|Nouveau|Nuevo
Balance checklist|Liste d’équilibre|Lista de equilibrio
At least one ingredient|Au moins un ingrédient|Al menos un ingrediente
At least one step|Au moins une étape|Al menos un paso
Enough|Assez de|Suficiente
Not too much|Pas trop de|Sin exceso de
Low in|Pauvre en|Bajo en
High in|Riche en (excès)|Exceso de
Not suitable for this diet:|Incompatible avec ce régime :|No apto para esta dieta:
Where it comes from|D’où ça vient|De dónde viene
Per serving, % of daily reference|Par portion, % de la référence journalière|Por ración, % de la referencia diaria
Price paid|Prix payé|Precio pagado
For how many g or ml|Pour combien de g ou ml|Por cuántos g o ml
Type|Type|Tipo
plant|végétal|vegetal
dairy, egg or honey|laitage, œuf ou miel|lácteo, huevo o miel
fish or seafood|poisson ou fruits de mer|pescado o marisco
meat|viande|carne
Start from|Partir de|Partir de
Blank|Vide|En blanco
Nutrition per 100 g|Nutrition pour 100 g|Nutrición por 100 g
Portions to cook|Portions à cuisiner|Raciones a cocinar
Shopping list|Liste de courses|Lista de la compra
pack(s)|paquet(s)|paquete(s)
Theme|Thème|Tema
Language|Langue|Idioma
Font|Police|Fuente
Font size|Taille du texte|Tamaño de letra
Small|Petite|Pequeña
Normal|Normale|Normal
Large|Grande|Grande
Currency|Monnaie|Moneda
Energy|Énergie|Energía
Protein|Protéines|Proteínas
Fibre|Fibres|Fibra
Fat|Lipides|Grasas
Saturates|Saturés|Saturadas
Sugars|Sucres|Azúcares
Salt|Sel|Sal
Vitamin C|Vitamine C|Vitamina C
Vitamin A|Vitamine A|Vitamina A
Vitamin B12|Vitamine B12|Vitamina B12
Iron|Fer|Hierro
Calcium|Calcium|Calcio`.split('\n').map(l=>{const[k,...v]=l.split('|');return[k,v]}));
Object.assign(TR,Object.fromEntries(`Monounsaturated|Mono-insaturés|Monoinsaturadas
Polyunsaturated|Poly-insaturés|Poliinsaturadas
Omega-3|Oméga-3|Omega-3
Vitamin D|Vitamine D|Vitamina D
Vitamin E|Vitamine E|Vitamina E
Vitamin K|Vitamine K|Vitamina K
Folate (B9)|Folates (B9)|Folatos (B9)
Vitamin B6|Vitamine B6|Vitamina B6
Magnesium|Magnésium|Magnesio
Zinc|Zinc|Zinc
Potassium|Potassium|Potasio
Iodine|Iode|Yodo
Selenium|Sélénium|Selenio
Shaded: usual range for a main meal|Zone colorée : plage habituelle d’un repas principal|Zona coloreada: rango habitual de una comida principal
Fats mostly unsaturated|Graisses surtout insaturées|Grasas sobre todo insaturadas
Some values are unknown for:|Valeurs inconnues pour :|Valores desconocidos para:
Add at least one step and one ingredient to save.|Ajoutez au moins une étape et un ingrédient pour enregistrer.|Añade al menos un paso y un ingrediente para guardar.
Add an ingredient|Ajouter un ingrédient|Añadir un ingrediente
Edit ingredient|Modifier l’ingrédient|Editar ingrediente
Your ingredients|Vos ingrédients|Tus ingredientes
Or estimate from a food type|Ou estimer d’après un type d’aliment|O estimar por tipo de alimento
optional|facultatif|opcional
estimated|estimé|estimado
No price|Sans prix|Sin precio
Unpriced items are not included.|Les articles sans prix ne sont pas comptés.|Los artículos sin precio no se incluyen.
Energy and macros|Énergie et macros|Energía y macros
Fats|Matières grasses|Grasas
Vitamins|Vitamines|Vitaminas
Minerals|Minéraux|Minerales
main values agree|les valeurs principales concordent|los valores principales coinciden
sources differ, check the package label|les sources diffèrent, vérifiez l’étiquette|las fuentes difieren, revisa la etiqueta
Single source:|Source unique :|Fuente única:
Estimate: typical (median) values for this food type. Enter the name yourself.|Estimation : valeurs médianes de ce type d’aliment. Saisissez le nom.|Estimación: valores medianos de este tipo. Escribe el nombre.
Pasta|Pâtes|Pasta
Rice and grains|Riz et céréales|Arroz y cereales
Legumes and soy|Légumineuses et soja|Legumbres y soja
Vegetables|Légumes|Verduras
Fruit, nuts and seeds|Fruits, noix et graines|Fruta, frutos secos y semillas
White meat|Viande blanche|Carne blanca
Red meat|Viande rouge|Carne roja
Fish and seafood|Poisson et fruits de mer|Pescado y marisco
Eggs and dairy|Œufs et laitages|Huevos y lácteos
Plant drinks|Boissons végétales|Bebidas vegetales
Fats and oils|Huiles et graisses|Aceites y grasas
Sauces and pantry|Sauces et épicerie|Salsas y despensa`.split('\n').map(l=>{const[k,...v]=l.split('|');return[k,v]})));
Object.assign(TR,Object.fromEntries(`Eggs|Œufs|Huevos
Dairy|Laitages|Lácteos
Milk|Lait|Leche
Yogurt|Yaourt|Yogur
Cheese|Fromage|Queso
Cream and butter|Crème et beurre|Nata y mantequilla
Coconut and plant alternatives|Coco et alternatives végétales|Coco y alternativas vegetales
Sauces|Sauces|Salsas
halal|halal|halal
kosher|casher|kosher
gluten free|sans gluten|sin gluten
gluten|gluten|gluten
milk|lait|leche
egg|œuf|huevo
fish|poisson|pescado
crustaceans|crustacés|crustáceos
molluscs|mollusques|moluscos
peanuts|arachides|cacahuetes
tree nuts|fruits à coque|frutos secos
soy|soja|soja
sesame|sésame|sésamo
mustard|moutarde|mostaza
celery|céleri|apio
sulphites|sulfites|sulfitos
lupin|lupin|altramuz
pork|porc|cerdo
alcohol|alcool|alcohol
certified halal|certifié halal|certificado halal
certified kosher|certifié casher|certificado kosher
meat with dairy|viande avec laitage|carne con lácteos
Not|Non|No
Allergy|Allergie|Alergia
Allergies|Allergies|Alergias
My diet|Mon régime|Mi dieta
Other (comma separated)|Autres (séparés par des virgules)|Otras (separadas por comas)
Guessed from ingredients. Always check the labels.|Déduit des ingrédients. Vérifiez toujours les étiquettes.|Deducido de los ingredientes. Revisa siempre las etiquetas.
Ingredient|Ingrédient|Ingrediente
Add items in the Ingredients page first.|Ajoutez d’abord des ingrédients dans la page Ingrédients.|Primero añade ingredientes en la página Ingredientes.
Ingredients used in this step|Ingrédients de cette étape|Ingredientes de este paso
Update step|Mettre à jour|Actualizar paso
Finish|Terminer|Terminar
Previous|Précédent|Anterior
Next|Suivant|Siguiente
Contains (check the label)|Contient (vérifiez l’étiquette)|Contiene (revisa la etiqueta)
Estimate: median of|Estimation : médiane de|Estimación: mediana de
matching foods|aliments correspondants|alimentos similares`.split('\n').map(l=>{const[k,...v]=l.split('|');return[k,v]})));
Object.assign(TR,{'Edit recipe':['Modifier la recette','Editar receta'],Cancel:['Annuler','Cancelar'],'More actions':['Plus d’actions','Más acciones']});
Object.assign(TR,{'Add recipe':['Ajouter une recette','Añadir receta']});
Object.assign(TR,{'Meal targets':['Objectifs par repas','Objetivos por comida'],'Calorie range':['Plage de calories','Rango de calorías'],'Protein counter':['Compteur de protéines','Contador de proteínas'],From:['De','Desde'],To:['À','Hasta'],'Shaded: your target range':['Zone colorée : votre plage cible','Zona coloreada: tu rango objetivo']});
Object.assign(TR,{'Calories per ingredient':['Calories par ingrédient','Calorías por ingrediente'],'Add picture':['Ajouter une photo','Añadir foto'],'Change picture':['Changer la photo','Cambiar foto'],'Remove picture':['Retirer la photo','Quitar foto'],'Could not use this picture':['Impossible d’utiliser cette photo','No se pudo usar esta foto'],'Not enough storage for this picture':['Espace insuffisant pour cette photo','No hay espacio para esta foto']});
Object.assign(TR,{"piece(s)": ["pièce(s)", "unidad(es)"], "tsp": ["c. à c.", "cdta."], "tbsp": ["c. à s.", "cda."], "cup": ["tasse", "taza"], "Quantity": ["Quantité", "Cantidad"], "Unit": ["Unité", "Unidad"], "For what quantity": ["Pour quelle quantité", "Para qué cantidad"], "Weight of one piece (g)": ["Poids d’une pièce (g)", "Peso de una unidad (g)"], "Weight of 1 ml (g)": ["Poids d’1 ml (g)", "Peso de 1 ml (g)"], "Enter the weight of one piece.": ["Indiquez le poids d’une pièce.", "Indica el peso de una unidad."], "Search for more ingredients": ["Chercher d’autres ingrédients", "Buscar más ingredientes"], "Search the CIQUAL database": ["Chercher dans la base CIQUAL", "Buscar en la base CIQUAL"], "No match": ["Aucun résultat", "Sin resultados"], "Check the type and what it contains.": ["Vérifiez le type et le contenu.", "Revisa el tipo y el contenido."], "Flours and baking": ["Farines et pâtisserie", "Harinas y repostería"], "Herbs and spices": ["Herbes et épices", "Hierbas y especias"]});
Object.assign(TR,{"Suggestions to improve this recipe": ["Suggestions pour améliorer cette recette", "Sugerencias para mejorar esta receta"], "adds": ["apporte", "aporta"], "in your ingredients": ["dans vos ingrédients", "en tus ingredientes"], "No single ingredient would help much. Try reducing what is too high.": ["Aucun ingrédient seul n’aiderait vraiment. Essayez de réduire ce qui est en excès.", "Ningún ingrediente por sí solo ayudaría mucho. Prueba a reducir lo que sobra."]});
Object.assign(TR,{'Search ingredients':['Chercher un ingrédient','Buscar ingredientes']});
Object.assign(TR,{'No price yet for:':['Pas encore de prix pour :','Aún sin precio:']});
Object.assign(TR,{'at least':['au moins','al menos']});
