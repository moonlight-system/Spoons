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
Add ingredient|Ajouter l’ingrédient|Añadir ingrediente
Add step|Ajouter l’étape|Añadir paso
Step|Étape|Paso
Save recipe|Enregistrer la recette|Guardar receta
Save ingredient|Enregistrer l’ingrédient|Guardar ingrediente
New|Nouveau|Nuevo
Balance checklist|Liste d’équilibre|Lista de equilibrio
Enough|Assez de|Suficiente
Not too much|Pas trop de|Sin exceso de
Low in|Pauvre en|Bajo en
High in|Riche en (excès)|Exceso de
Where it comes from|D’où ça vient|De dónde viene
Per serving, % of daily reference|Par portion, % de la référence journalière|Por ración, % de la referencia diaria
Price paid|Prix payé|Precio pagado
Type|Type|Tipo
plant|végétal|vegetal
dairy, egg or honey|laitage, œuf ou miel|lácteo, huevo o miel
fish or seafood|poisson ou fruits de mer|pescado o marisco
meat|viande|carne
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
Fats mostly unsaturated|Graisses surtout insaturées|Grasas sobre todo insaturadas
Some values are unknown for:|Valeurs inconnues pour :|Valores desconocidos para:
Add an ingredient|Ajouter un ingrédient|Añadir un ingrediente
Edit ingredient|Modifier l’ingrédient|Editar ingrediente
Your ingredients|Vos ingrédients|Tus ingredientes
optional|facultatif|opcional
estimated|estimé|estimado
No price|Sans prix|Sin precio
Unpriced items are not included.|Les articles sans prix ne sont pas comptés.|Los artículos sin precio no se incluyen.
Energy and macros|Énergie et macros|Energía y macros
Fats|Matières grasses|Grasas
Vitamins|Vitamines|Vitaminas
Minerals|Minéraux|Minerales`.split('\n').map(l=>{const[k,...v]=l.split('|');return[k,v]})));
Object.assign(TR,Object.fromEntries(`halal|halal|halal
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
Contains (check the label)|Contient (vérifiez l’étiquette)|Contiene (revisa la etiqueta)`.split('\n').map(l=>{const[k,...v]=l.split('|');return[k,v]})));
Object.assign(TR,{'Edit recipe':['Modifier la recette','Editar receta'],Cancel:['Annuler','Cancelar'],'More actions':['Plus d’actions','Más acciones']});
Object.assign(TR,{'Add recipe':['Ajouter une recette','Añadir receta']});
Object.assign(TR,{'Meal targets':['Objectifs par repas','Objetivos por comida'],'Calorie range':['Plage de calories','Rango de calorías'],'Protein counter':['Compteur de protéines','Contador de proteínas'],From:['De','Desde'],To:['À','Hasta'],'Shaded: your target range':['Zone colorée : votre plage cible','Zona coloreada: tu rango objetivo']});
Object.assign(TR,{'Calories per ingredient':['Calories par ingrédient','Calorías por ingrediente'],'Add picture':['Ajouter une photo','Añadir foto'],'Change picture':['Changer la photo','Cambiar foto'],'Remove picture':['Retirer la photo','Quitar foto'],'Could not use this picture':['Impossible d’utiliser cette photo','No se pudo usar esta foto'],'Not enough storage for this picture':['Espace insuffisant pour cette photo','No hay espacio para esta foto']});
Object.assign(TR,{"piece(s)": ["pièce(s)", "unidad(es)"], "tsp": ["c. à c.", "cdta."], "tbsp": ["c. à s.", "cda."], "cup": ["tasse", "taza"], "Quantity": ["Quantité", "Cantidad"], "Unit": ["Unité", "Unidad"], "For what quantity": ["Pour quelle quantité", "Para qué cantidad"], "Weight of one piece (g)": ["Poids d’une pièce (g)", "Peso de una unidad (g)"], "Weight of 1 ml (g)": ["Poids d’1 ml (g)", "Peso de 1 ml (g)"], "Enter the weight of one piece.": ["Indiquez le poids d’une pièce.", "Indica el peso de una unidad."], "Search for more ingredients": ["Chercher d’autres ingrédients", "Buscar más ingredientes"], "Search the CIQUAL database": ["Chercher dans la base CIQUAL", "Buscar en la base CIQUAL"], "No match": ["Aucun résultat", "Sin resultados"], "Check the type and what it contains.": ["Vérifiez le type et le contenu.", "Revisa el tipo y el contenido."]});
Object.assign(TR,{"Suggestions to improve this recipe": ["Suggestions pour améliorer cette recette", "Sugerencias para mejorar esta receta"], "adds": ["apporte", "aporta"], "in your ingredients": ["dans vos ingrédients", "en tus ingredientes"], "No single ingredient would help much. Try reducing what is too high.": ["Aucun ingrédient seul n’aiderait vraiment. Essayez de réduire ce qui est en excès.", "Ningún ingrediente por sí solo ayudaría mucho. Prueba a reducir lo que sobra."]});
Object.assign(TR,{'Search ingredients':['Chercher un ingrédient','Buscar ingredientes']});
Object.assign(TR,{'No price yet for:':['Pas encore de prix pour :','Aún sin precio:']});
Object.assign(TR,{'at least':['au moins','al menos']});
Object.assign(TR,Object.fromEntries(`Select an ingredient|Choisir un ingrédient|Elige un ingrediente
Picked items are also added to your ingredients list.|Les éléments choisis sont aussi ajoutés à votre liste d’ingrédients.|Los elementos elegidos también se añaden a tu lista de ingredientes.
Added to your ingredients:|Ajouté à vos ingrédients :|Añadido a tus ingredientes:
Already in your ingredients:|Déjà dans vos ingrédients :|Ya está en tus ingredientes:
Suggest a nutrient source|Proposer une source de nutriments|Sugerir una fuente de nutrientes
Suggest fibre source|Proposer une source de fibres|Sugerir una fuente de fibra
Suggest protein source|Proposer une source de protéines|Sugerir una fuente de proteínas
Suggest vitamin source|Proposer une source de vitamines|Sugerir una fuente de vitaminas
Suggest mineral source|Proposer une source de minéraux|Sugerir una fuente de minerales
Suggest healthy fat source|Proposer une source de bonnes graisses|Sugerir una fuente de grasas saludables
Suggest energy source|Proposer une source d’énergie|Sugerir una fuente de energía
new ingredient|nouvel ingrédient|ingrediente nuevo
No suggestion found|Aucune suggestion|Sin sugerencias
Categories|Catégories|Categorías
Category|Catégorie|Categoría
New category|Nouvelle catégorie|Nueva categoría
Add category|Ajouter une catégorie|Añadir categoría
No categories yet.|Aucune catégorie pour l’instant.|Aún no hay categorías.
Add|Ajouter|Añadir
Sort by|Trier par|Ordenar por
Week planner|Planificateur de la semaine|Planificador semanal
Meals per day|Repas par jour|Comidas por día
Monday|Lundi|Lunes
Tuesday|Mardi|Martes
Wednesday|Mercredi|Miércoles
Thursday|Jeudi|Jueves
Friday|Vendredi|Viernes
Saturday|Samedi|Sábado
Sunday|Dimanche|Domingo
Clear|Effacer|Limpiar
Search recipes|Rechercher des recettes|Buscar recetas
portion(s)|portion(s)|porción(es)
Place recipes in the week planner to see portions.|Placez des recettes dans le planificateur de la semaine pour voir les portions.|Coloca recetas en el planificador semanal para ver las porciones.
Custom|Personnalisé|Personalizado
Save|Enregistrer|Guardar
Load more suggestions|Afficher plus de suggestions|Mostrar más sugerencias
Dark themes|Thèmes sombres|Temas oscuros
Light themes|Thèmes clairs|Temas claros
Total|Total|Total
Used in recipes|Utilisé dans des recettes|Usado en recetas`.split('\n').map(l=>{const[k,...v]=l.split('|');return[k,v]})));
