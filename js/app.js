"use strict";
var useState = React.useState;
var useEffect = React.useEffect;
var useCallback = React.useCallback;
var useRef = React.useRef;

/* ── Image helper ─────────────────────────────────────────────────────────── */
const IMG = (q) => "https://images.unsplash.com/photo-" + q + "?w=600&h=400&fit=crop";

/* ── 120 MEALS ────────────────────────────────────────────────────────────── */
const MEALS_DB = [
// === PETIT-DEJEUNER (30) ===
{id:1,name:"Porridge Tiede Banane & Amandes",time:"Petit-dejeuner",prepTime:10,difficulty:"Tres facile",calories:340,protein:12,carbs:45,fat:14,tags:["Sans gluten","Sans lactose","Perte de poids","Rapide","Satiete","Economique"],benefits:["Energie stable sans pic glycemique","Magnesium des amandes","Fibres solubles"],micronutrition:"Magnesium, manganese, fibres solubles, B6",why:"Energie stable grace aux flocons sans gluten et au bon gras des amandes.",ingredients:["50g flocons sans gluten","200ml lait d'amande","1 banane","10 amandes","1 c.a.c. miel","Cannelle"],steps:["Chauffer le lait","Ajouter flocons 5 min","Ecraser banane","Ajouter amandes","Cannelle"],image:IMG("1517673400267-0251440c45dc"),emoji:"\u{1F963}"},
{id:2,name:"Omelette Epinards & Champignons",time:"Petit-dejeuner",prepTime:10,difficulty:"Tres facile",calories:290,protein:22,carbs:6,fat:20,tags:["Sans gluten","Sans lactose","Rapide","Riche en proteines","Perte de poids"],benefits:["Proteines completes","Fer des epinards","Faible en glucides"],micronutrition:"Proteines, fer, vitamine K, choline",why:"Oeuf = proteine rassasiante. Epinards = fer et magnesium.",ingredients:["3 oeufs","Epinards","100g champignons","Huile d'olive","Sel, poivre","Ciboulette"],steps:["Revenir champignons","Ajouter epinards","Verser oeufs battus","Cuire 3 min","Plier"],image:IMG("1510693206972-df098062cb71"),emoji:"\u{1F373}"},
{id:3,name:"Chia Pudding Mangue & Coco",time:"Petit-dejeuner",prepTime:5,difficulty:"Tres facile",calories:310,protein:10,carbs:36,fat:14,tags:["Sans gluten","Sans lactose","Rapide","Perte de poids","Sommeil","Economique"],benefits:["Omega-3 vegetaux","Pret la veille","Fibres solubles"],micronutrition:"Omega-3 ALA, calcium vegetal, fibres, vitamine C",why:"Les graines de chia gonflent et rassasient. Ideal prepare la veille.",ingredients:["3 c.a.s. chia","200ml lait de coco","1/2 mangue","Coco rapee","Miel"],steps:["Melanger chia et lait","Refrigerer une nuit","Ajouter mangue","Coco rapee","Miel"],image:IMG("1511690743698-d9d18f7e20f1"),emoji:"\u{1F965}"},
{id:4,name:"Smoothie Bowl Fruits Rouges",time:"Petit-dejeuner",prepTime:8,difficulty:"Tres facile",calories:280,protein:8,carbs:42,fat:10,tags:["Sans gluten","Sans lactose","Rapide","Perte de poids","Anti-ballonnements"],benefits:["Antioxydants","Fibres digestives","Leger et frais"],micronutrition:"Anthocyanes, vitamine C, manganese",why:"Les fruits rouges sont riches en antioxydants et peu sucres.",ingredients:["150g fruits rouges surgeles","1 banane","100ml lait d'amande","Granola sans gluten","Chia","Myrtilles"],steps:["Mixer fruits, banane, lait","Verser dans bol","Granola et graines","Myrtilles fraiches"],image:IMG("1590301157890-4810ed352733"),emoji:"\u{1FAD0}"},
{id:5,name:"Pancakes Banane & Avoine",time:"Petit-dejeuner",prepTime:15,difficulty:"Facile",calories:320,protein:14,carbs:40,fat:12,tags:["Sans gluten","Sans lactose","Perte de poids","Satiete"],benefits:["Sans farine de ble","Proteines de l'oeuf","Energie longue duree"],micronutrition:"Fibres, potassium, B6, proteines",why:"Pancakes sans gluten grace a l'avoine certifiee. La banane remplace le sucre.",ingredients:["1 banane","2 oeufs","50g flocons sans gluten","Cannelle","Huile de coco","Fruits frais"],steps:["Ecraser banane","Melanger oeufs et flocons","Reposer 5 min","Cuire a la poele","Fruits frais"],image:IMG("1567620905862-fe2e4a04e787"),emoji:"\u{1F95E}"},
{id:6,name:"Tartine Avocat & Oeuf sur Sarrasin",time:"Petit-dejeuner",prepTime:12,difficulty:"Facile",calories:380,protein:18,carbs:28,fat:22,tags:["Sans gluten","Sans lactose","Riche en proteines","Perte de poids","Satiete"],benefits:["Bon gras de l'avocat","Proteines completes","Magnesium du sarrasin"],micronutrition:"Magnesium, folates, vitamine E, choline",why:"Avocat = acides gras benefiques. Sarrasin naturellement sans gluten.",ingredients:["1 galette sarrasin","1/2 avocat","1 oeuf","Citron","Piment d'Espelette","Sesame"],steps:["Toaster la galette","Ecraser avocat+citron","Pocher l'oeuf","Assembler","Sesame"],image:IMG("1525351484163-7529414344d8"),emoji:"\u{1F951}"},
{id:7,name:"Granola Maison Sans Gluten",time:"Petit-dejeuner",prepTime:25,difficulty:"Facile",calories:350,protein:10,carbs:38,fat:18,tags:["Sans gluten","Sans lactose","Batch cooking","Satiete","Economique"],benefits:["Controle du sucre","Bons gras","Conservation 2 semaines"],micronutrition:"Magnesium, zinc, vitamine E, fibres",why:"Le granola maison evite les sucres caches industriels.",ingredients:["200g flocons sans gluten","50g amandes","50g coco","30g graines courge","2 c.a.s. huile coco","2 c.a.s. miel"],steps:["Melanger ingredients secs","Huile coco fondue + miel","Etaler sur plaque","Cuire 20 min 160C","Refroidir"],image:IMG("1517093157656-b9eccef91cb1"),emoji:"\u{1F963}"},
{id:8,name:"Oeufs Brouilles Herbes & Avocat",time:"Petit-dejeuner",prepTime:8,difficulty:"Tres facile",calories:310,protein:20,carbs:8,fat:22,tags:["Sans gluten","Sans lactose","Rapide","Riche en proteines","Perte de poids"],benefits:["Tres rassasiant","Choline pour le cerveau","Bon gras"],micronutrition:"Choline, vitamine D, vitamine E, omega-9",why:"Proteines + bon gras = satiete longue duree sans pic glycemique.",ingredients:["3 oeufs","1/2 avocat","Ciboulette","Persil","Huile d'olive","Sel, poivre"],steps:["Battre les oeufs","Cuire doucement","Retirer cremeux","Avocat tranche","Herbes"],image:IMG("1482049016688-2d3e1b311543"),emoji:"\u{1F95A}"},
{id:9,name:"Porridge Chocolat & Noisettes",time:"Petit-dejeuner",prepTime:10,difficulty:"Tres facile",calories:360,protein:12,carbs:44,fat:16,tags:["Sans gluten","Sans lactose","Rapide","Satiete","Economique"],benefits:["Magnesium du cacao","Energie stable","Gourmand et sain"],micronutrition:"Magnesium, fer, flavonoides, fibres",why:"Le cacao cru est riche en magnesium et antioxydants.",ingredients:["50g flocons sans gluten","200ml lait d'amande","1 c.a.s. cacao cru","Noisettes","Miel","Sel"],steps:["Cuire flocons dans lait","Ajouter cacao","Concasser noisettes","Miel","Pincee sel"],image:IMG("1604152135912-04a022e23696"),emoji:"\u{1F36B}"},
{id:10,name:"Tartine Beurre d'Amande & Banane",time:"Petit-dejeuner",prepTime:5,difficulty:"Tres facile",calories:330,protein:10,carbs:38,fat:16,tags:["Sans gluten","Sans lactose","Rapide","Economique","Satiete"],benefits:["Proteines vegetales","Energie durable","Simple et gourmand"],micronutrition:"Magnesium, vitamine E, potassium, fibres",why:"Beurre d'amande = proteines + magnesium. Banane = energie naturelle.",ingredients:["1 galette sarrasin","2 c.a.s. beurre d'amande","1 banane","Chia","Cannelle"],steps:["Tartiner beurre d'amande","Rondelles de banane","Chia","Cannelle"],image:IMG("1623428187425-873f16e10554"),emoji:"\u{1F34C}"},
{id:11,name:"Muesli Bircher aux Pommes",time:"Petit-dejeuner",prepTime:5,difficulty:"Tres facile",calories:300,protein:10,carbs:42,fat:12,tags:["Sans gluten","Sans lactose","Rapide","Batch cooking","Perte de poids"],benefits:["Pret la veille","Fibres des pommes","Leger"],micronutrition:"Pectine, vitamine C, magnesium, fibres",why:"Les flocons trempes sont plus digestes.",ingredients:["50g flocons sans gluten","150ml lait d'amande","1 pomme rapee","Graines de lin","Amandes","Cannelle"],steps:["Melanger flocons + lait","Pomme rapee","Refrigerer une nuit","Amandes le matin","Cannelle"],image:IMG("1517093157656-b9eccef91cb1"),emoji:"\u{1F34F}"},
{id:12,name:"Crepes Sarrasin Myrtilles",time:"Petit-dejeuner",prepTime:20,difficulty:"Facile",calories:290,protein:10,carbs:38,fat:10,tags:["Sans gluten","Sans lactose","Perte de poids","Satiete"],benefits:["Sarrasin sans gluten","Antioxydants","IG modere"],micronutrition:"Rutine, manganese, anthocyanes, fibres",why:"La farine de sarrasin a un IG modere et est riche en rutine.",ingredients:["80g farine sarrasin","1 oeuf","200ml lait d'amande","Myrtilles","Miel","Huile coco"],steps:["Melanger farine, oeuf, lait","Reposer 10 min","Cuire crepes","Myrtilles","Miel"],image:IMG("1567620905862-fe2e4a04e787"),emoji:"\u{1FAD0}"},
{id:13,name:"Bowl Acai & Fruits",time:"Petit-dejeuner",prepTime:8,difficulty:"Tres facile",calories:320,protein:8,carbs:48,fat:12,tags:["Sans gluten","Sans lactose","Rapide","Anti-ballonnements","Perte de poids"],benefits:["Super-aliment antioxydant","Riche en fibres","Boost d'energie"],micronutrition:"Anthocyanes, omega-6, fer, calcium",why:"L'acai est un super-fruit riche en antioxydants.",ingredients:["100g acai surgelee","1 banane","100ml lait coco","Granola","Kiwi","Coco rapee"],steps:["Mixer acai, banane, lait","Bol","Granola","Kiwi","Coco"],image:IMG("1590301157890-4810ed352733"),emoji:"\u{1F347}"},
{id:14,name:"Tofu Brouille aux Legumes",time:"Petit-dejeuner",prepTime:12,difficulty:"Facile",calories:260,protein:18,carbs:12,fat:16,tags:["Sans gluten","Sans lactose","Riche en proteines","Perte de poids","Anti-ballonnements"],benefits:["Proteines vegetales","Isoflavones","Faible en calories"],micronutrition:"Isoflavones, calcium, fer, magnesium",why:"Le tofu brouille est une alternative vegetale riche en proteines.",ingredients:["200g tofu ferme","Poivron","Epinards","Curcuma","Levure nutritionnelle","Huile d'olive"],steps:["Emietter tofu","Revenir poivron","Ajouter tofu+curcuma","Epinards","Levure"],image:IMG("1482049016688-2d3e1b311543"),emoji:"\u{1F331}"},
{id:15,name:"Pudding Graines de Lin",time:"Petit-dejeuner",prepTime:5,difficulty:"Tres facile",calories:280,protein:10,carbs:30,fat:14,tags:["Sans gluten","Sans lactose","Rapide","Sommeil","Perte de poids"],benefits:["Omega-3 vegetaux","Lignanes protecteurs","Fibres"],micronutrition:"Omega-3 ALA, lignanes, magnesium, fibres",why:"Graines de lin : meilleures sources vegetales d'omega-3.",ingredients:["3 c.a.s. lin moulu","200ml lait d'amande","Miel","Fruits de saison","Amandes"],steps:["Melanger lin + lait","Refrigerer 2h","Fruits","Amandes","Servir frais"],image:IMG("1511690743698-d9d18f7e20f1"),emoji:"\u{1F33E}"},
{id:16,name:"Galette Sarrasin Oeuf & Roquette",time:"Petit-dejeuner",prepTime:10,difficulty:"Facile",calories:320,protein:18,carbs:24,fat:16,tags:["Sans gluten","Sans lactose","Rapide","Riche en proteines","Satiete"],benefits:["Sarrasin riche en rutine","Fer de la roquette","Rassasiant"],micronutrition:"Rutine, fer, vitamine K, proteines",why:"Galette bretonne naturellement sans gluten.",ingredients:["1 galette sarrasin","1 oeuf","Roquette","Huile d'olive","Sel, poivre","Sesame"],steps:["Rechauffer galette","Oeuf au plat","Deposer","Roquette, sesame","Replier"],image:IMG("1525351484163-7529414344d8"),emoji:"\u{1F95A}"},
{id:17,name:"Smoothie Proteine Banane Cacahuete",time:"Petit-dejeuner",prepTime:5,difficulty:"Tres facile",calories:350,protein:16,carbs:40,fat:16,tags:["Sans gluten","Sans lactose","Rapide","Riche en proteines","Satiete"],benefits:["Proteines vegetales","Energie durable","Rassasiant"],micronutrition:"Proteines, magnesium, potassium, niacine",why:"Proteines du beurre de cacahuete + glucides de la banane = energie stable.",ingredients:["1 banane","1 c.a.s. beurre cacahuete","200ml lait d'amande","Cacao cru","Glacons"],steps:["Tout au blender","Mixer","Glacons","Servir"],image:IMG("1638176066666-ffb2f013c7dd"),emoji:"\u{1F964}"},
{id:18,name:"Porridge Poire & Noix",time:"Petit-dejeuner",prepTime:10,difficulty:"Tres facile",calories:330,protein:10,carbs:44,fat:14,tags:["Sans gluten","Sans lactose","Rapide","Satiete","Sommeil"],benefits:["Poire riche en fibres douces","Noix omega-3","Reconfortant"],micronutrition:"Omega-3, fibres, cuivre, manganese",why:"La poire est bien toleree. Les noix apportent des omega-3.",ingredients:["50g flocons sans gluten","200ml lait d'amande","1 poire","Noix","Cannelle","Miel"],steps:["Cuire flocons","Poire en des","Noix concassees","Cannelle","Miel"],image:IMG("1517673400267-0251440c45dc"),emoji:"\u{1F350}"},
{id:19,name:"Muffins Banane Avoine",time:"Petit-dejeuner",prepTime:30,difficulty:"Facile",calories:180,protein:6,carbs:26,fat:6,tags:["Sans gluten","Sans lactose","Batch cooking","Economique","Perte de poids"],benefits:["A l'avance","Sans sucre raffine","Portion controlee"],micronutrition:"Fibres, potassium, B6, magnesium",why:"Muffins batch cooking parfaits pour matins presses.",ingredients:["2 bananes","150g flocons sans gluten","2 oeufs","Levure","Pepites chocolat noir","Sel"],steps:["Mixer bananes+flocons","Oeufs+levure","Pepites chocolat","Moules","20 min 180C"],image:IMG("1604152135912-04a022e23696"),emoji:"\u{1F9C1}"},
{id:20,name:"Yaourt Coco & Graines",time:"Petit-dejeuner",prepTime:5,difficulty:"Tres facile",calories:260,protein:6,carbs:28,fat:14,tags:["Sans gluten","Sans lactose","Rapide","Anti-ballonnements","Economique"],benefits:["Probiotiques naturels","Graines nutritives","Digestion douce"],micronutrition:"Probiotiques, zinc, magnesium, omega-3",why:"Yaourt coco = probiotiques sans lactose + graines minerales.",ingredients:["150g yaourt coco","Chia","Graines courge","Fruits","Miel","Cannelle"],steps:["Yaourt dans bol","Graines","Fruits","Miel","Cannelle"],image:IMG("1511690743698-d9d18f7e20f1"),emoji:"\u{1F965}"},
{id:21,name:"Galettes Patate Douce & Epices",time:"Petit-dejeuner",prepTime:20,difficulty:"Facile",calories:280,protein:8,carbs:36,fat:12,tags:["Sans gluten","Sans lactose","Perte de poids","Satiete","Batch cooking"],benefits:["IG modere","Beta-carotene","Rechauffables"],micronutrition:"Beta-carotene, vitamine C, potassium, fibres",why:"Patate douce IG modere + beta-carotene. Se preparent en batch.",ingredients:["1 patate douce","1 oeuf","2 c.a.s. farine sarrasin","Cumin","Coriandre","Huile d'olive"],steps:["Raper patate douce","Melanger oeuf+farine","Epices","Former galettes","4 min par face"],image:IMG("1632778149955-e80f8ceca2e8"),emoji:"\u{1F360}"},
{id:22,name:"Bowl Tropical Mangue & Coco",time:"Petit-dejeuner",prepTime:8,difficulty:"Tres facile",calories:300,protein:8,carbs:44,fat:12,tags:["Sans gluten","Sans lactose","Rapide","Anti-ballonnements","Perte de poids"],benefits:["Vitamine C mangue","MCT coco","Frais et leger"],micronutrition:"Vitamine C, vitamine A, MCT, fibres",why:"Mangue riche en vitamine C et enzymes digestives.",ingredients:["1 mangue","100ml lait coco","Granola","Coco rapee","Chia","Citron vert"],steps:["Mixer 1/2 mangue+lait","Bol","Cubes mangue","Granola+coco","Citron vert"],image:IMG("1590301157890-4810ed352733"),emoji:"\u{1F96D}"},
{id:23,name:"Tartine Ricotta Vegetale & Figues",time:"Petit-dejeuner",prepTime:8,difficulty:"Tres facile",calories:290,protein:8,carbs:34,fat:14,tags:["Sans gluten","Sans lactose","Rapide","Satiete","Perte de poids"],benefits:["Douceur des figues","Proteines vegetales","Fibres"],micronutrition:"Calcium vegetal, potassium, fer, fibres",why:"Ricotta vegetale cremeux sans lactose. Figues riches en mineraux.",ingredients:["1 galette sarrasin","Ricotta vegetale","2 figues","Miel","Thym","Noix"],steps:["Tartiner ricotta","Figues en quartiers","Miel","Thym","Noix"],image:IMG("1623428187425-873f16e10554"),emoji:"\u{1F36F}"},
{id:24,name:"Smoothie Vert Detox",time:"Petit-dejeuner",prepTime:5,difficulty:"Tres facile",calories:200,protein:6,carbs:30,fat:6,tags:["Sans gluten","Sans lactose","Rapide","Anti-ballonnements","Perte de poids"],benefits:["Chlorophylle detox","Hydratant","Riche en enzymes"],micronutrition:"Chlorophylle, vitamine C, potassium, enzymes",why:"Legumes verts crus = chlorophylle et enzymes digestives.",ingredients:["Epinards","1/2 concombre","1 pomme verte","Citron","Gingembre","Eau de coco"],steps:["Laver legumes","Couper","Mixer+eau coco","Citron+gingembre","Servir frais"],image:IMG("1638176066666-ffb2f013c7dd"),emoji:"\u{1F96C}"},
{id:25,name:"Porridge Matcha & Coco",time:"Petit-dejeuner",prepTime:10,difficulty:"Tres facile",calories:320,protein:10,carbs:40,fat:14,tags:["Sans gluten","Sans lactose","Rapide","Anti-ballonnements","Satiete"],benefits:["Antioxydants matcha","L-theanine apaisante","Energie douce"],micronutrition:"L-theanine, catechines, magnesium, fibres",why:"Matcha = L-theanine pour concentration sans nervosite.",ingredients:["50g flocons sans gluten","200ml lait coco","Matcha","Amandes","Coco rapee","Miel"],steps:["Cuire flocons","Ajouter matcha","Bol","Amandes+coco","Miel"],image:IMG("1517093157656-b9eccef91cb1"),emoji:"\u{1F375}"},
{id:26,name:"Oeufs Cocotte aux Epinards",time:"Petit-dejeuner",prepTime:15,difficulty:"Facile",calories:270,protein:18,carbs:8,fat:18,tags:["Sans gluten","Sans lactose","Riche en proteines","Perte de poids","Satiete"],benefits:["Cuisson douce","Riche en fer","Rassasiant"],micronutrition:"Fer, vitamine D, vitamine K, proteines",why:"Cuisson douce preservant les nutriments. Epinards = fer + vitamine K.",ingredients:["2 oeufs","100g epinards","Huile d'olive","Sel, poivre","Piment","Herbes"],steps:["Four 180C","Fondre epinards","Ramequins","Casser oeufs dessus","12 min au four"],image:IMG("1510693206972-df098062cb71"),emoji:"\u{1F95A}"},
{id:27,name:"Energy Bowl Quinoa & Amandes",time:"Petit-dejeuner",prepTime:15,difficulty:"Facile",calories:370,protein:14,carbs:42,fat:18,tags:["Sans gluten","Sans lactose","Riche en proteines","Satiete","Batch cooking"],benefits:["Proteines completes quinoa","Magnesium amandes","Tient la matinee"],micronutrition:"Proteines completes, magnesium, fer, zinc",why:"Quinoa au petit-dej : proteines completes et IG bas.",ingredients:["80g quinoa cuit","Lait d'amande","Amandes","Myrtilles","Miel","Cannelle"],steps:["Rechauffer quinoa+lait","Consistance cremeuse","Bol","Amandes+myrtilles","Miel"],image:IMG("1476124369491-e7addf5db371"),emoji:"\u{1F963}"},
{id:28,name:"Crumble Express Pomme Cannelle",time:"Petit-dejeuner",prepTime:15,difficulty:"Facile",calories:300,protein:8,carbs:40,fat:14,tags:["Sans gluten","Sans lactose","Satiete","Economique","Sommeil"],benefits:["Cannelle stabilise glycemie","Fibres des pommes","Reconfortant"],micronutrition:"Pectine, cinnamaldehyde, manganese, fibres",why:"Cannelle peut aider a stabiliser la glycemie.",ingredients:["2 pommes","50g flocons sans gluten","Amandes","Huile coco","Cannelle","Miel"],steps:["Pommes en des","Revenir+cannelle","Melanger flocons+amandes+huile","Saupoudrer","10 min au four"],image:IMG("1576179635662-9d1983e97e1e"),emoji:"\u{1F34E}"},
{id:29,name:"Tartine Patate Douce & Tahini",time:"Petit-dejeuner",prepTime:15,difficulty:"Facile",calories:310,protein:8,carbs:38,fat:14,tags:["Sans gluten","Sans lactose","Perte de poids","Satiete","Anti-ballonnements"],benefits:["Beta-carotene","Calcium du tahini","Original"],micronutrition:"Beta-carotene, calcium, fer, magnesium",why:"Patate douce rotie en toast = alternative sans gluten originale.",ingredients:["1 tranche patate douce","Tahini","Grenade","Persil","Sel","Huile d'olive"],steps:["Tranche 1cm","Toaster 2x","Tartiner tahini","Grenade+persil","Saler"],image:IMG("1632778149955-e80f8ceca2e8"),emoji:"\u{1F360}"},
{id:30,name:"Porridge Overnight Framboise",time:"Petit-dejeuner",prepTime:5,difficulty:"Tres facile",calories:310,protein:10,carbs:44,fat:12,tags:["Sans gluten","Sans lactose","Rapide","Batch cooking","Perte de poids"],benefits:["Pret le matin","Antioxydants framboises","Digestion facile"],micronutrition:"Vitamine C, manganese, fibres, anthocyanes",why:"Overnight oats : pre-digeres par trempage, nutriments mieux assimiles.",ingredients:["50g flocons sans gluten","150ml lait d'amande","80g framboises","Chia","Amandes","Miel"],steps:["Melanger flocons+lait+chia","Refrigerer nuit","Ecraser framboises","Ajouter reste","Amandes+miel"],image:IMG("1590301157890-4810ed352733"),emoji:"\u{1F353}"},
// === DEJEUNER (30) ===
{id:31,name:"Bowl Saumon Avocat Quinoa",time:"Dejeuner",prepTime:20,difficulty:"Facile",calories:480,protein:32,carbs:38,fat:22,tags:["Sans gluten","Sans lactose","Perte de poids","Riche en proteines","Satiete"],benefits:["Omega-3 thyroide","Proteines satiete","Fibres quinoa"],micronutrition:"Omega-3, selenium, magnesium, vitamine D",why:"Riche en proteines et omega-3 pour le metabolisme.",ingredients:["150g saumon","80g quinoa","1/2 avocat","Roquette","Concombre","Sesame","Tamari","Citron"],steps:["Cuire quinoa 15 min","Griller saumon","Trancher avocat+concombre","Dresser","Tamari+citron"],image:IMG("1546069901-ba9599a7e63c"),emoji:"\u{1F41F}"},
{id:32,name:"Salade Tiede Lentilles & Legumes Rotis",time:"Dejeuner",prepTime:35,difficulty:"Facile",calories:390,protein:22,carbs:42,fat:12,tags:["Sans gluten","Sans lactose","Perte de poids","Riche en proteines","Satiete","Batch cooking"],benefits:["Proteines vegetales","Fer des lentilles","Fibres"],micronutrition:"Fer, folates, fibres, vitamine A",why:"Lentilles riches en proteines et fer contre la fatigue.",ingredients:["150g lentilles","Patate douce","Poivron","Roquette","Huile d'olive","Balsamique","Cumin","Persil"],steps:["Cuire lentilles","Rotir legumes","Melanger","Assaisonner","Persil"],image:IMG("1512621776951-a57141f2eefd"),emoji:"\u{1F957}"},
{id:33,name:"Poulet Grille & Puree Patate Douce",time:"Dejeuner",prepTime:30,difficulty:"Facile",calories:420,protein:35,carbs:32,fat:14,tags:["Sans gluten","Sans lactose","Perte de poids","Riche en proteines","Satiete"],benefits:["Proteines maigres","IG modere","Beta-carotene"],micronutrition:"Proteines, beta-carotene, B6, potassium",why:"Poulet + patate douce IG modere = energie stable.",ingredients:["150g poulet","Patate douce","Huile d'olive","Herbes de Provence","Epinards","Sel, poivre"],steps:["Griller poulet","Vapeur patate douce","Puree+huile","Epinards frais","Assaisonner"],image:IMG("1632778149955-e80f8ceca2e8"),emoji:"\u{1F357}"},
{id:34,name:"Risotto Quinoa Champignons",time:"Dejeuner",prepTime:30,difficulty:"Moyen",calories:380,protein:14,carbs:48,fat:14,tags:["Sans gluten","Sans lactose","Perte de poids","Satiete","Digestion facile"],benefits:["Quinoa proteines completes","Champignons vitamine D","Reconfortant"],micronutrition:"Vitamine D, selenium, proteines, fibres",why:"Quinoa = proteines completes sans gluten. Champignons = vitamine D.",ingredients:["120g quinoa","200g champignons","Oignon","Bouillon","Levure nutritionnelle","Persil","Huile d'olive"],steps:["Revenir oignon+champignons","Ajouter quinoa+bouillon","20 min en remuant","Levure","Persil"],image:IMG("1476124369491-e7addf5db371"),emoji:"\u{1F344}"},
{id:35,name:"Buddha Bowl Patate Douce & Pois Chiches",time:"Dejeuner",prepTime:35,difficulty:"Facile",calories:450,protein:18,carbs:52,fat:20,tags:["Sans gluten","Sans lactose","Perte de poids","Satiete","Batch cooking","Riche en proteines"],benefits:["Fibres+proteines","Anti-inflammatoire","Rassasiant"],micronutrition:"Beta-carotene, curcumine, fibres, fer",why:"Bowl ultra-complet : pois chiches + patate douce + curcuma.",ingredients:["Patate douce","Pois chiches","Roquette","Avocat","Curcuma","Tahini","Citron","Graines courge"],steps:["Rotir patate douce","Rotir pois chiches+curcuma","Dresser+roquette+avocat","Sauce tahini","Graines"],image:IMG("1540914124281-342587941389"),emoji:"\u{1F959}"},
{id:36,name:"Filet de Truite aux Asperges",time:"Dejeuner",prepTime:25,difficulty:"Facile",calories:350,protein:30,carbs:12,fat:20,tags:["Sans gluten","Sans lactose","Riche en proteines","Perte de poids","Anti-ballonnements"],benefits:["Omega-3","Asperges drainantes","Leger"],micronutrition:"Omega-3, vitamine D, folates, asparagine",why:"Truite riche en omega-3. Asperges naturellement drainantes.",ingredients:["150g truite","Asperges","Huile d'olive","Citron","Ail","Amandes effilees"],steps:["Cuire truite 4 min/cote","Griller asperges","Sauce citron-ail","Dresser","Amandes"],image:IMG("1519708227418-c8fd9a32b7a2"),emoji:"\u{1F41F}"},
{id:37,name:"Taboule de Quinoa aux Herbes",time:"Dejeuner",prepTime:20,difficulty:"Facile",calories:340,protein:12,carbs:42,fat:14,tags:["Sans gluten","Sans lactose","Perte de poids","Batch cooking","Anti-ballonnements","Economique"],benefits:["Alternative sans ble","Herbes digestives","Se conserve"],micronutrition:"Vitamine C, vitamine K, fer, proteines",why:"Quinoa remplace semoule de ble. Herbes fraiches aident digestion.",ingredients:["120g quinoa","Persil","Menthe","Tomates cerises","Concombre","Citron","Huile d'olive"],steps:["Cuire quinoa+refroidir","Hacher herbes","Couper legumes","Melanger","Citron+huile"],image:IMG("1512621776951-a57141f2eefd"),emoji:"\u{1F957}"},
{id:38,name:"Curry Poulet & Lait de Coco",time:"Dejeuner",prepTime:30,difficulty:"Facile",calories:420,protein:32,carbs:28,fat:20,tags:["Sans gluten","Sans lactose","Riche en proteines","Satiete","Perte de poids"],benefits:["Curcuma anti-inflammatoire","Proteines maigres","Reconfortant"],micronutrition:"Curcumine, proteines, fer, B6",why:"Curry combine curcuma anti-inflammatoire et lait de coco sans lactose.",ingredients:["150g poulet","200ml lait coco","Curry","Oignon","Tomates","Riz","Coriandre"],steps:["Revenir oignon+poulet","Curry+tomates","Lait coco","Mijoter 15 min","Riz+coriandre"],image:IMG("1563379926898-05f4575a45d8"),emoji:"\u{1F35B}"},
{id:39,name:"Salade Quinoa Avocat & Grenade",time:"Dejeuner",prepTime:15,difficulty:"Facile",calories:380,protein:12,carbs:40,fat:20,tags:["Sans gluten","Sans lactose","Perte de poids","Rapide","Anti-ballonnements"],benefits:["Antioxydants grenade","Bon gras avocat","Fraicheur"],micronutrition:"Punicalagines, vitamine E, potassium, fibres",why:"Grenade riche en punicalagines antioxydants puissants.",ingredients:["100g quinoa","Avocat","1/2 grenade","Roquette","Menthe","Huile d'olive","Citron"],steps:["Cuire+refroidir quinoa","Avocat","Egrener grenade","Melanger+roquette+menthe","Assaisonner"],image:IMG("1512621776951-a57141f2eefd"),emoji:"\u{1F957}"},
{id:40,name:"Dos de Colin & Ratatouille",time:"Dejeuner",prepTime:35,difficulty:"Facile",calories:320,protein:28,carbs:20,fat:14,tags:["Sans gluten","Sans lactose","Perte de poids","Riche en proteines","Batch cooking"],benefits:["Poisson blanc maigre","Legumes mediterraneens","Lycopene"],micronutrition:"Iode, lycopene, vitamine C, phosphore",why:"Colin facile a digerer. Ratatouille = concentre de vitamines.",ingredients:["150g colin","Courgette","Aubergine","Tomates","Poivron","Ail","Herbes de Provence"],steps:["Couper legumes","Revenir a l'huile","Herbes+mijoter","Cuire colin","Servir"],image:IMG("1519708227418-c8fd9a32b7a2"),emoji:"\u{1F41F}"},
{id:41,name:"Wok Tofu & Brocoli",time:"Dejeuner",prepTime:20,difficulty:"Facile",calories:340,protein:22,carbs:24,fat:18,tags:["Sans gluten","Sans lactose","Riche en proteines","Perte de poids","Rapide"],benefits:["Proteines vegetales","Sulforaphane brocoli","Rapide"],micronutrition:"Isoflavones, sulforaphane, calcium, vitamine C",why:"Brocoli = sulforaphane anti-inflammatoire remarquable.",ingredients:["200g tofu ferme","200g brocoli","Tamari","Gingembre","Ail","Sesame","Huile sesame"],steps:["Tofu en cubes","Revenir huile sesame","Brocoli","Tamari+gingembre","Sesame"],image:IMG("1563379926898-05f4575a45d8"),emoji:"\u{1F966}"},
{id:42,name:"Salade Cesar Sans Gluten",time:"Dejeuner",prepTime:15,difficulty:"Facile",calories:360,protein:28,carbs:16,fat:22,tags:["Sans gluten","Sans lactose","Riche en proteines","Rapide","Perte de poids"],benefits:["Proteines poulet","Sauce sans lactose","Croutons sarrasin"],micronutrition:"Proteines, vitamine K, folates, magnesium",why:"Version sans gluten ni lactose avec sauce tahini.",ingredients:["150g poulet grille","Romaine","Croutons sarrasin","Sauce tahini-citron","Levure nutritionnelle","Capres"],steps:["Griller+trancher poulet","Sauce tahini-citron","Toaster sarrasin","Assembler","Levure"],image:IMG("1512621776951-a57141f2eefd"),emoji:"\u{1F957}"},
{id:43,name:"Poelee Sarrasin aux Legumes",time:"Dejeuner",prepTime:25,difficulty:"Facile",calories:360,protein:12,carbs:48,fat:12,tags:["Sans gluten","Sans lactose","Economique","Satiete","Batch cooking"],benefits:["Sarrasin rassasiant","Legumes de saison","Magnesium"],micronutrition:"Magnesium, rutine, fibres, vitamine C",why:"Sarrasin : pseudo-cereale rassasiante, riche en magnesium.",ingredients:["120g sarrasin","Courgette","Poivron","Champignons","Oignon","Tamari","Huile d'olive"],steps:["Cuire sarrasin 15 min","Sauter legumes","Melanger","Tamari","Servir chaud"],image:IMG("1476124369491-e7addf5db371"),emoji:"\u{1F372}"},
{id:44,name:"Tartare de Saumon a l'Avocat",time:"Dejeuner",prepTime:15,difficulty:"Facile",calories:420,protein:28,carbs:10,fat:30,tags:["Sans gluten","Sans lactose","Riche en proteines","Rapide","Perte de poids"],benefits:["Omega-3 saumon cru","Bon gras avocat","Frais"],micronutrition:"Omega-3 EPA/DHA, vitamine D, E, selenium",why:"Saumon cru preserve tous ses omega-3.",ingredients:["150g saumon sushi","Avocat","Echalote","Ciboulette","Tamari","Citron vert","Sesame"],steps:["Des de saumon","Des d'avocat","Melanger+echalote+ciboulette","Tamari+citron vert","Sesame"],image:IMG("1546069901-ba9599a7e63c"),emoji:"\u{1F363}"},
{id:45,name:"Soupe Thai Crevettes & Coco",time:"Dejeuner",prepTime:25,difficulty:"Facile",calories:360,protein:26,carbs:22,fat:18,tags:["Sans gluten","Sans lactose","Riche en proteines","Anti-ballonnements","Perte de poids"],benefits:["Proteines crevettes","Gingembre digestif","Reconfortant"],micronutrition:"Iode, zinc, gingerol, vitamine C",why:"Gingembre et citronnelle : anti-nausee et anti-inflammatoire naturels.",ingredients:["200g crevettes","200ml lait coco","Gingembre","Citronnelle","Champignons","Citron vert","Coriandre"],steps:["Chauffer lait coco+gingembre+citronnelle","Champignons","Crevettes","Citron vert","Coriandre"],image:IMG("1547592166-23ac45744acd"),emoji:"\u{1F35C}"},
{id:46,name:"Bol Mediterraneen Poulet & Olives",time:"Dejeuner",prepTime:25,difficulty:"Facile",calories:430,protein:30,carbs:34,fat:18,tags:["Sans gluten","Sans lactose","Riche en proteines","Satiete","Perte de poids"],benefits:["Regime mediterraneen","Omega-9 olives","Complet"],micronutrition:"Omega-9, vitamine E, fer, proteines",why:"Regime mediterraneen : un des plus etudies pour ses bienfaits.",ingredients:["150g poulet","100g quinoa","Olives kalamata","Concombre","Tomates cerises","Huile d'olive","Origan"],steps:["Cuire quinoa","Griller poulet+origan","Couper legumes","Assembler","Olives+huile"],image:IMG("1546069901-ba9599a7e63c"),emoji:"\u{1FAD2}"},
{id:47,name:"Gratin d'Aubergines Sans Lactose",time:"Dejeuner",prepTime:40,difficulty:"Moyen",calories:350,protein:16,carbs:28,fat:20,tags:["Sans gluten","Sans lactose","Satiete","Perte de poids","Batch cooking"],benefits:["Aubergine peu calorique","Lycopene","Se rechauffe"],micronutrition:"Lycopene, nasunine, fibres, potassium",why:"Aubergine = nasunine antioxydant protecteur.",ingredients:["2 aubergines","Sauce tomate","Levure nutritionnelle","Herbes de Provence","Huile d'olive","Chapelure sans gluten","Basilic"],steps:["Trancher aubergines","Griller 15 min","Alterner couches","Levure+chapelure","Gratiner 15 min"],image:IMG("1476124369491-e7addf5db371"),emoji:"\u{1F346}"},
{id:48,name:"Salade Nicoise Sans Gluten",time:"Dejeuner",prepTime:20,difficulty:"Facile",calories:380,protein:24,carbs:20,fat:24,tags:["Sans gluten","Sans lactose","Riche en proteines","Perte de poids","Rapide"],benefits:["Proteines thon+oeuf","Omega-9 olives","Fraiche"],micronutrition:"Omega-3, selenium, vitamine D, omega-9",why:"Salade nicoise naturellement sans gluten, excellent profil nutritionnel.",ingredients:["Thon","2 oeufs durs","Haricots verts","Tomates","Olives","Huile d'olive","Basilic"],steps:["Oeufs durs","Haricots al dente","Couper tomates","Assembler","Huile+basilic"],image:IMG("1512621776951-a57141f2eefd"),emoji:"\u{1F957}"},
{id:49,name:"Dahl de Lentilles Corail",time:"Dejeuner",prepTime:25,difficulty:"Facile",calories:360,protein:18,carbs:48,fat:10,tags:["Sans gluten","Sans lactose","Economique","Satiete","Batch cooking","Perte de poids"],benefits:["Proteines vegetales","Epices digestives","Economique"],micronutrition:"Fer, folates, curcumine, fibres",why:"Dahl indien : proteines vegetales + epices benefiques.",ingredients:["150g lentilles corail","Lait coco","Curcuma","Cumin","Gingembre","Tomates","Coriandre"],steps:["Revenir oignon+epices","Lentilles+tomates","Lait coco","20 min","Coriandre"],image:IMG("1547592166-23ac45744acd"),emoji:"\u{1F372}"},
{id:50,name:"Bowl Teriyaki Poulet & Riz",time:"Dejeuner",prepTime:25,difficulty:"Facile",calories:440,protein:30,carbs:48,fat:14,tags:["Sans gluten","Sans lactose","Riche en proteines","Satiete","Perte de poids"],benefits:["Sauce maison sans gluten","Proteines maigres","Legumes croquants"],micronutrition:"Proteines, vitamine C, selenium, zinc",why:"Sauce teriyaki maison au tamari = sans gluten.",ingredients:["150g poulet","100g riz","Tamari","Miel","Gingembre","Brocoli","Carottes","Sesame"],steps:["Mariner poulet","Cuire riz","Griller poulet","Sauter legumes","Assembler+sesame"],image:IMG("1563379926898-05f4575a45d8"),emoji:"\u{1F35A}"},
{id:51,name:"Wrap Laitue au Thon",time:"Dejeuner",prepTime:10,difficulty:"Tres facile",calories:280,protein:24,carbs:10,fat:16,tags:["Sans gluten","Sans lactose","Rapide","Riche en proteines","Perte de poids"],benefits:["Ultra-leger en glucides","Proteines thon","Rapide"],micronutrition:"Omega-3, selenium, vitamine D, iode",why:"Laitue remplace le pain pour un wrap sans gluten ultra-leger.",ingredients:["Thon","Laitue","Avocat","Tomates cerises","Citron","Herbes"],steps:["Egoutter thon","Ecraser avocat","Melanger","Repartir dans laitue","Herbes"],image:IMG("1546069901-ba9599a7e63c"),emoji:"\u{1F96C}"},
{id:52,name:"Poulet Roti Citron & Herbes",time:"Dejeuner",prepTime:40,difficulty:"Facile",calories:380,protein:34,carbs:14,fat:20,tags:["Sans gluten","Sans lactose","Riche en proteines","Satiete","Batch cooking"],benefits:["Proteines haute qualite","Vitamine C citron","Grande quantite"],micronutrition:"Proteines, vitamine C, selenium, B6",why:"Citron aide absorption du fer contenu dans le poulet.",ingredients:["2 cuisses poulet","2 citrons","Herbes de Provence","Ail","Pommes de terre","Huile d'olive"],steps:["Mariner poulet+citron+herbes","Four 200C","35 min","Pommes de terre mi-cuisson","Servir dore"],image:IMG("1632778149955-e80f8ceca2e8"),emoji:"\u{1F357}"},
{id:53,name:"Poke Bowl Thon & Mangue",time:"Dejeuner",prepTime:15,difficulty:"Facile",calories:420,protein:26,carbs:44,fat:16,tags:["Sans gluten","Sans lactose","Riche en proteines","Rapide","Perte de poids"],benefits:["Thon omega-3","Mangue vitamine A","Frais"],micronutrition:"Omega-3, vitamine A, selenium, vitamine C",why:"Poke bowl : poisson cru + legumes frais = maximum nutriments.",ingredients:["150g thon sushi","100g riz","1/2 mangue","Avocat","Edamame","Tamari","Sesame"],steps:["Cuire riz","Cubes thon+mangue","Avocat","Assembler","Tamari+sesame"],image:IMG("1546069901-ba9599a7e63c"),emoji:"\u{1F363}"},
{id:54,name:"Salade Pois Chiches Grilles",time:"Dejeuner",prepTime:25,difficulty:"Facile",calories:360,protein:16,carbs:38,fat:16,tags:["Sans gluten","Sans lactose","Economique","Batch cooking","Perte de poids","Satiete"],benefits:["Proteines vegetales","Croquant sans gluten","Rassasiant"],micronutrition:"Fer, folates, fibres, manganese",why:"Pois chiches grilles : topping croustillant riche en proteines.",ingredients:["200g pois chiches","Paprika, cumin","Roquette","Concombre","Tomates","Tahini","Citron"],steps:["Rotir pois chiches epices 20 min","Salade","Sauce tahini","Assembler","Citron"],image:IMG("1540914124281-342587941389"),emoji:"\u{1FAD8}"},
{id:55,name:"Filet Mignon & Legumes Vapeur",time:"Dejeuner",prepTime:25,difficulty:"Facile",calories:380,protein:32,carbs:18,fat:20,tags:["Sans gluten","Sans lactose","Riche en proteines","Perte de poids","Satiete"],benefits:["Porc maigre","Vapeur preserve vitamines","Faible calories"],micronutrition:"Proteines, B1, phosphore, zinc",why:"Filet mignon : coupe de porc la plus maigre.",ingredients:["150g filet mignon","Brocoli","Carottes","Haricots verts","Huile d'olive","Herbes","Moutarde"],steps:["Saisir filet","Four 15 min","Vapeur legumes","Vinaigrette moutarde","Servir"],image:IMG("1632778149955-e80f8ceca2e8"),emoji:"\u{1F969}"},
{id:56,name:"Soupe Miso & Tofu",time:"Dejeuner",prepTime:15,difficulty:"Facile",calories:200,protein:14,carbs:18,fat:8,tags:["Sans gluten","Sans lactose","Rapide","Anti-ballonnements","Perte de poids","Economique"],benefits:["Probiotiques miso","Proteines tofu","Ultra-leger"],micronutrition:"Probiotiques, isoflavones, iode, zinc",why:"Miso : aliment fermente riche en probiotiques.",ingredients:["Pate miso","Tofu soyeux","Wakame","Oignons verts","Gingembre","Shiitake"],steps:["Chauffer eau sans bouillir","Diluer miso","Tofu en cubes","Wakame+shiitake","Oignons verts"],image:IMG("1547592166-23ac45744acd"),emoji:"\u{1F35C}"},
{id:57,name:"Escalope Dinde & Poelee Courgettes",time:"Dejeuner",prepTime:20,difficulty:"Facile",calories:320,protein:30,carbs:14,fat:16,tags:["Sans gluten","Sans lactose","Riche en proteines","Rapide","Perte de poids"],benefits:["Dinde tres maigre","Courgettes legeres","Rapide"],micronutrition:"Proteines, tryptophane, potassium, vitamine C",why:"Dinde : viande maigre riche en tryptophane, precurseur serotonine.",ingredients:["150g dinde","2 courgettes","Ail","Herbes de Provence","Huile d'olive","Citron"],steps:["Griller dinde 3 min/cote","Rondelles courgettes","Sauter+ail+herbes","Citron","Servir"],image:IMG("1632778149955-e80f8ceca2e8"),emoji:"\u{1F357}"},
{id:58,name:"Salade Sarrasin & Legumes Croquants",time:"Dejeuner",prepTime:20,difficulty:"Facile",calories:340,protein:12,carbs:44,fat:14,tags:["Sans gluten","Sans lactose","Economique","Batch cooking","Satiete"],benefits:["Sarrasin rassasiant","Croquant crudites","Se conserve"],micronutrition:"Magnesium, rutine, fibres, vitamine C",why:"Sarrasin riche en rutine qui renforce les vaisseaux.",ingredients:["120g sarrasin","Radis","Concombre","Carottes","Herbes","Huile d'olive","Vinaigre cidre"],steps:["Cuire sarrasin+refroidir","Des de legumes","Hacher herbes","Melanger","Assaisonner"],image:IMG("1512621776951-a57141f2eefd"),emoji:"\u{1F957}"},
{id:59,name:"Bolognaise de Lentilles",time:"Dejeuner",prepTime:30,difficulty:"Facile",calories:380,protein:20,carbs:46,fat:12,tags:["Sans gluten","Sans lactose","Economique","Batch cooking","Satiete","Perte de poids"],benefits:["Alternative vegetale","Riche en fer","Economique"],micronutrition:"Fer, folates, fibres, lycopene",why:"Lentilles remplacent la viande : autant de proteines, plus de fibres.",ingredients:["150g lentilles","Tomates","Oignon","Carottes","Celeri","Herbes italiennes","Pates de riz"],steps:["Revenir oignon+carottes+celeri","Lentilles+tomates","Mijoter 25 min","Pates de riz","Servir"],image:IMG("1563379926898-05f4575a45d8"),emoji:"\u{1F35D}"},
{id:60,name:"Bowl Hawaien Crevettes & Ananas",time:"Dejeuner",prepTime:20,difficulty:"Facile",calories:400,protein:24,carbs:44,fat:14,tags:["Sans gluten","Sans lactose","Riche en proteines","Perte de poids","Rapide"],benefits:["Bromelaine ananas","Iode crevettes","Exotique"],micronutrition:"Bromelaine, iode, vitamine C, zinc",why:"Ananas contient bromelaine pour aider la digestion des proteines.",ingredients:["200g crevettes","100g riz","Ananas","Avocat","Oignon rouge","Coriandre","Tamari"],steps:["Cuire riz","Poeler crevettes","Couper ananas+avocat","Assembler","Tamari+coriandre"],image:IMG("1563379926898-05f4575a45d8"),emoji:"\u{1F990}"},
// === DINER (30) ===
{id:61,name:"Soupe Courgette Curry & Lait de Coco",time:"Diner",prepTime:25,difficulty:"Facile",calories:220,protein:6,carbs:18,fat:14,tags:["Sans gluten","Sans lactose","Diner leger","Sommeil","Anti-ballonnements","Perte de poids"],benefits:["Leger le soir","Anti-inflammatoire","Drainant"],micronutrition:"Curcumine, potassium, vitamine C, fibres",why:"Diner leger et apaisant. Courgette drainante, curry anti-inflammatoire.",ingredients:["2 courgettes","100ml lait coco","Curry","Oignon","Bouillon","Huile d'olive"],steps:["Revenir oignon","Courgettes en morceaux","Bouillon 15 min","Lait coco+curry","Mixer"],image:IMG("1547592166-23ac45744acd"),emoji:"\u{1F372}"},
{id:62,name:"Papillote Cabillaud aux Legumes",time:"Diner",prepTime:25,difficulty:"Facile",calories:280,protein:30,carbs:15,fat:10,tags:["Sans gluten","Sans lactose","Diner leger","Sommeil","Riche en proteines","Perte de poids"],benefits:["Poisson blanc maigre","Cuisson douce","Digeste"],micronutrition:"Iode, selenium, phosphore, omega-3",why:"Cabillaud riche en iode pour la thyroide. Papillote preserve vitamines.",ingredients:["150g cabillaud","Courgette","Tomates cerises","Olives","Citron","Herbes","Huile d'olive"],steps:["Four 180C","Cabillaud sur papier","Legumes autour","Huile+citron","20 min"],image:IMG("1519708227418-c8fd9a32b7a2"),emoji:"\u{1F41F}"},
{id:63,name:"Wok Crevettes & Legumes Croquants",time:"Diner",prepTime:20,difficulty:"Facile",calories:310,protein:28,carbs:20,fat:12,tags:["Sans gluten","Sans lactose","Diner leger","Rapide","Riche en proteines","Perte de poids"],benefits:["Proteines maigres","Croquant","Rapide"],micronutrition:"Iode, zinc, selenium, vitamine C",why:"Crevettes riches en iode et selenium pour la thyroide.",ingredients:["200g crevettes","Courgette","Poivron","Brocoli","Tamari","Gingembre","Huile sesame"],steps:["Huile sesame","Saisir crevettes 2 min","Legumes","5 min remuant","Tamari+gingembre"],image:IMG("1563379926898-05f4575a45d8"),emoji:"\u{1F990}"},
{id:64,name:"Soupe Potiron & Gingembre",time:"Diner",prepTime:25,difficulty:"Facile",calories:200,protein:4,carbs:28,fat:8,tags:["Sans gluten","Sans lactose","Diner leger","Sommeil","Anti-ballonnements","Economique"],benefits:["Beta-carotene","Gingembre digestif","Reconfortant"],micronutrition:"Beta-carotene, gingerol, vitamine A, potassium",why:"Potiron = beta-carotene. Gingembre facilite digestion.",ingredients:["500g potiron","Gingembre","Oignon","Bouillon","Lait coco","Graines courge"],steps:["Couper potiron","Revenir+oignon","Bouillon+gingembre 20 min","Mixer","Lait coco+graines"],image:IMG("1547592166-23ac45744acd"),emoji:"\u{1F383}"},
{id:65,name:"Salade Tiede Haricots Blancs",time:"Diner",prepTime:15,difficulty:"Facile",calories:280,protein:14,carbs:34,fat:10,tags:["Sans gluten","Sans lactose","Diner leger","Economique","Satiete","Anti-ballonnements"],benefits:["Proteines vegetales","Fibres douces","Reconfortant"],micronutrition:"Fer, magnesium, folates, fibres",why:"Haricots blancs digestes et riches en magnesium.",ingredients:["200g haricots blancs","Tomates sechees","Roquette","Olives","Huile d'olive","Basilic","Balsamique"],steps:["Rechauffer haricots","Tomates sechees coupees","Roquette","Olives","Assaisonner"],image:IMG("1512621776951-a57141f2eefd"),emoji:"\u{1FAD8}"},
{id:66,name:"Saumon en Croute d'Herbes",time:"Diner",prepTime:20,difficulty:"Facile",calories:380,protein:30,carbs:8,fat:26,tags:["Sans gluten","Sans lactose","Riche en proteines","Perte de poids","Sommeil"],benefits:["Omega-3","Herbes aromatiques","Express"],micronutrition:"Omega-3 EPA/DHA, vitamine D, selenium",why:"Saumon = meilleures sources d'omega-3.",ingredients:["150g saumon","Persil","Aneth","Citron","Amandes poudre","Huile d'olive","Epinards"],steps:["Melanger herbes+amandes","Enduire saumon","Four 15 min 180C","Lit d'epinards","Citron"],image:IMG("1519708227418-c8fd9a32b7a2"),emoji:"\u{1F41F}"},
{id:67,name:"Veloute Brocoli & Amandes",time:"Diner",prepTime:20,difficulty:"Facile",calories:230,protein:10,carbs:18,fat:14,tags:["Sans gluten","Sans lactose","Diner leger","Sommeil","Anti-ballonnements","Perte de poids"],benefits:["Sulforaphane","Magnesium amandes","Cremeux sans lactose"],micronutrition:"Sulforaphane, magnesium, calcium, vitamine C",why:"Brocoli super-legume. Amandes = cremeux + magnesium sans laitier.",ingredients:["300g brocoli","Oignon","Bouillon","Puree d'amandes","Huile d'olive","Muscade"],steps:["Cuire brocoli+oignon","Puree d'amandes","Mixer veloute","Muscade","Filet d'huile"],image:IMG("1547592166-23ac45744acd"),emoji:"\u{1F966}"},
{id:68,name:"Poisson Blanc & Fenouil Roti",time:"Diner",prepTime:30,difficulty:"Facile",calories:290,protein:28,carbs:16,fat:12,tags:["Sans gluten","Sans lactose","Diner leger","Anti-ballonnements","Riche en proteines","Perte de poids"],benefits:["Fenouil digestif drainant","Poisson maigre","Anise"],micronutrition:"Iode, anethol, potassium, vitamine C",why:"Fenouil reconnu pour proprietes digestives et drainantes.",ingredients:["150g lieu noir","2 fenouils","Citron","Huile d'olive","Graines fenouil","Sel, poivre"],steps:["Trancher fenouil","Rotir 20 min","Cuire poisson","Citron","Servir"],image:IMG("1519708227418-c8fd9a32b7a2"),emoji:"\u{1F41F}"},
{id:69,name:"Omelette Courgette & Menthe",time:"Diner",prepTime:10,difficulty:"Tres facile",calories:260,protein:18,carbs:8,fat:18,tags:["Sans gluten","Sans lactose","Diner leger","Rapide","Economique","Perte de poids"],benefits:["Rapide et leger","Menthe digestive","Peu calorique"],micronutrition:"Proteines, menthol, vitamine K, potassium",why:"Diner express. Courgette legere + menthe digestive.",ingredients:["3 oeufs","1 courgette rapee","Menthe fraiche","Huile d'olive","Sel, poivre"],steps:["Raper+presser courgette","Battre oeufs","Ajouter courgette+menthe","Cuire 4 min","Plier"],image:IMG("1510693206972-df098062cb71"),emoji:"\u{1F95A}"},
{id:70,name:"Curry Legumes & Lait de Coco",time:"Diner",prepTime:25,difficulty:"Facile",calories:280,protein:8,carbs:30,fat:14,tags:["Sans gluten","Sans lactose","Diner leger","Anti-ballonnements","Economique","Perte de poids"],benefits:["Curcuma anti-inflammatoire","100% vegetal","Reconfortant"],micronutrition:"Curcumine, vitamine C, potassium, fibres",why:"Curry vegetal : epices anti-inflammatoires + lait coco doux.",ingredients:["Courgette","Aubergine","Poivron","Lait coco","Curry","Oignon","Coriandre"],steps:["Couper legumes","Revenir+oignon","Curry+lait coco","Mijoter 15 min","Coriandre"],image:IMG("1563379926898-05f4575a45d8"),emoji:"\u{1F35B}"},
{id:71,name:"Tartare d'Algues & Legumes Crus",time:"Diner",prepTime:15,difficulty:"Facile",calories:180,protein:6,carbs:16,fat:10,tags:["Sans gluten","Sans lactose","Diner leger","Anti-ballonnements","Rapide","Perte de poids"],benefits:["Iode algues thyroide","Ultra-leger","Mineraux marins"],micronutrition:"Iode, fer, calcium, magnesium",why:"Algues = meilleures sources naturelles d'iode pour la thyroide.",ingredients:["Algues deshydratees","Concombre","Carottes","Sesame","Tamari","Huile sesame","Gingembre"],steps:["Rehydrater algues","Julienne legumes","Melanger","Tamari+sesame","Gingembre rape"],image:IMG("1546069901-ba9599a7e63c"),emoji:"\u{1F30A}"},
{id:72,name:"Soupe Miso du Soir",time:"Diner",prepTime:10,difficulty:"Tres facile",calories:150,protein:10,carbs:14,fat:6,tags:["Sans gluten","Sans lactose","Diner leger","Sommeil","Rapide","Anti-ballonnements"],benefits:["Probiotiques miso","Ultra-leger","Apaisant"],micronutrition:"Probiotiques, iode, zinc, manganese",why:"Miso apaisant et fermente. Soupe ultra-legere parfaite avant coucher.",ingredients:["Pate miso","Tofu soyeux","Wakame","Oignons verts","Champignons","Gingembre"],steps:["Eau chaude sans bouillir","Diluer miso","Tofu en cubes","Wakame","Oignons verts"],image:IMG("1547592166-23ac45744acd"),emoji:"\u{1F35C}"},
{id:73,name:"Filet de Sole & Puree Celeri",time:"Diner",prepTime:25,difficulty:"Facile",calories:260,protein:26,carbs:18,fat:10,tags:["Sans gluten","Sans lactose","Diner leger","Riche en proteines","Sommeil","Perte de poids"],benefits:["Sole tres digeste","Celeri drainant","Leger"],micronutrition:"Iode, phosphore, apigenine, potassium",why:"Sole parmi les poissons les plus digestes. Celeri drainant.",ingredients:["150g sole","1/2 celeri-rave","Huile d'olive","Muscade","Citron","Persil"],steps:["Vapeur celeri","Puree+huile","Poeler sole 2 min/cote","Dresser","Citron"],image:IMG("1519708227418-c8fd9a32b7a2"),emoji:"\u{1F41F}"},
{id:74,name:"Riz Saute Legumes & Tamari",time:"Diner",prepTime:15,difficulty:"Facile",calories:320,protein:10,carbs:48,fat:10,tags:["Sans gluten","Sans lactose","Rapide","Economique","Perte de poids","Anti-ballonnements"],benefits:["Riz sans gluten","Legumes varies","Simple"],micronutrition:"Fibres, vitamine C, potassium, manganese",why:"Classique asiatique sans gluten. Tamari remplace sauce soja.",ingredients:["100g riz cuit","Carottes","Petits pois","Oignon vert","Tamari","Huile sesame","Oeuf"],steps:["Revenir legumes","Riz froid","Oeuf brouille","Melanger","Tamari"],image:IMG("1563379926898-05f4575a45d8"),emoji:"\u{1F35A}"},
{id:75,name:"Salade Tiede Quinoa Champignons",time:"Diner",prepTime:20,difficulty:"Facile",calories:300,protein:12,carbs:36,fat:12,tags:["Sans gluten","Sans lactose","Diner leger","Satiete","Perte de poids"],benefits:["Quinoa rassasiant","Champignons vitamine D","Tiede"],micronutrition:"Vitamine D, selenium, proteines, fibres",why:"Champignons : rares aliments vegetaux riches en vitamine D.",ingredients:["100g quinoa","200g champignons","Ail","Persil","Huile d'olive","Balsamique","Noix"],steps:["Cuire quinoa","Poeler champignons+ail","Melanger","Persil+noix","Assaisonner"],image:IMG("1476124369491-e7addf5db371"),emoji:"\u{1F344}"},
{id:76,name:"Gaspacho Tomate & Concombre",time:"Diner",prepTime:10,difficulty:"Tres facile",calories:160,protein:4,carbs:18,fat:8,tags:["Sans gluten","Sans lactose","Diner leger","Rapide","Anti-ballonnements","Perte de poids"],benefits:["Lycopene tomates","Hydratant","Zero cuisson"],micronutrition:"Lycopene, vitamine C, potassium, vitamine A",why:"Gaspacho ultra-hydratant et riche en lycopene antioxydant.",ingredients:["4 tomates","Concombre","Poivron","Ail","Huile d'olive","Vinaigre","Basilic"],steps:["Couper legumes","Mixer","Huile+vinaigre","Refrigerer 1h","Basilic"],image:IMG("1547592166-23ac45744acd"),emoji:"\u{1F345}"},
{id:77,name:"Poulet Grille & Salade Croquante",time:"Diner",prepTime:20,difficulty:"Facile",calories:320,protein:30,carbs:12,fat:18,tags:["Sans gluten","Sans lactose","Diner leger","Riche en proteines","Perte de poids","Rapide"],benefits:["Proteines maigres","Leger le soir","Croquant crudites"],micronutrition:"Proteines, vitamine C, K, zinc",why:"Simple mais efficace : proteines maigres + vitamines crudites.",ingredients:["150g poulet","Laitue","Radis","Concombre","Carottes","Huile d'olive","Citron"],steps:["Griller poulet","Preparer crudites","Trancher poulet","Assembler","Huile+citron"],image:IMG("1632778149955-e80f8ceca2e8"),emoji:"\u{1F357}"},
{id:78,name:"Veloute Carottes & Curcuma",time:"Diner",prepTime:20,difficulty:"Facile",calories:190,protein:4,carbs:26,fat:8,tags:["Sans gluten","Sans lactose","Diner leger","Sommeil","Anti-ballonnements","Economique"],benefits:["Beta-carotene","Curcuma anti-inflammatoire","Doux"],micronutrition:"Beta-carotene, curcumine, vitamine A, fibres",why:"Carottes = beta-carotene. Curcuma renforce anti-inflammatoire.",ingredients:["500g carottes","Oignon","Curcuma","Gingembre","Bouillon","Lait coco","Coriandre"],steps:["Couper carottes+oignon","Revenir 3 min","Bouillon+curcuma+gingembre","15 min+mixer","Lait coco"],image:IMG("1547592166-23ac45744acd"),emoji:"\u{1F955}"},
{id:79,name:"Sardines Grillees & Salade",time:"Diner",prepTime:15,difficulty:"Facile",calories:340,protein:26,carbs:8,fat:24,tags:["Sans gluten","Sans lactose","Riche en proteines","Perte de poids","Diner leger","Economique"],benefits:["Omega-3+calcium","Economique","Vitamine D"],micronutrition:"Omega-3, calcium, vitamine D, selenium",why:"Sardines : omega-3, calcium (aretes) et vitamine D.",ingredients:["6 sardines","Melange salades","Citron","Huile d'olive","Ail","Persil"],steps:["Preparer sardines","Griller 3 min/cote","Salade","Citron","Servir"],image:IMG("1519708227418-c8fd9a32b7a2"),emoji:"\u{1F41F}"},
{id:80,name:"Fondue Poireaux & Oeuf Mollet",time:"Diner",prepTime:20,difficulty:"Facile",calories:240,protein:14,carbs:16,fat:14,tags:["Sans gluten","Sans lactose","Diner leger","Sommeil","Economique","Perte de poids"],benefits:["Poireaux prebiotiques","Oeuf cremeux","Doux"],micronutrition:"Inuline, vitamine K, folates, choline",why:"Poireau riche en inuline prebiotique pour bonnes bacteries.",ingredients:["3 poireaux","2 oeufs","Huile d'olive","Muscade","Sel, poivre","Persil"],steps:["Emincer poireaux","Fondre a couvert 15 min","Oeufs mollets 6 min","Dresser","Muscade"],image:IMG("1510693206972-df098062cb71"),emoji:"\u{1F95A}"},
{id:81,name:"Salade Lentilles & Betterave",time:"Diner",prepTime:15,difficulty:"Facile",calories:300,protein:16,carbs:36,fat:10,tags:["Sans gluten","Sans lactose","Diner leger","Satiete","Batch cooking","Economique"],benefits:["Fer lentilles","Nitrates betterave","A l'avance"],micronutrition:"Fer, nitrates, folates, fibres",why:"Betterave riche en nitrates pour la circulation + lentilles completes.",ingredients:["150g lentilles","1 betterave","Roquette","Noix","Huile d'olive","Vinaigre cidre","Ciboulette"],steps:["Cubes betterave","Melanger+lentilles","Roquette+noix","Assaisonner","Ciboulette"],image:IMG("1512621776951-a57141f2eefd"),emoji:"\u{1F957}"},
{id:82,name:"Courgettes Farcies au Quinoa",time:"Diner",prepTime:35,difficulty:"Facile",calories:310,protein:14,carbs:34,fat:14,tags:["Sans gluten","Sans lactose","Diner leger","Batch cooking","Satiete","Perte de poids"],benefits:["Courgettes legeres","Quinoa proteine","Rechauffables"],micronutrition:"Proteines, potassium, vitamine C, fibres",why:"Courgettes farcies revisitees sans gluten. Quinoa = proteines completes.",ingredients:["3 courgettes","100g quinoa","Tomates","Oignon","Herbes de Provence","Huile d'olive","Levure nutritionnelle"],steps:["Evider courgettes","Cuire quinoa","Melanger quinoa+tomates+oignon","Farcir","25 min au four"],image:IMG("1476124369491-e7addf5db371"),emoji:"\u{1F952}"},
{id:83,name:"Tataki de Thon & Salade Asiatique",time:"Diner",prepTime:15,difficulty:"Moyen",calories:330,protein:30,carbs:12,fat:18,tags:["Sans gluten","Sans lactose","Riche en proteines","Rapide","Perte de poids"],benefits:["Omega-3 preserves","Mi-cuit","Leger et elegant"],micronutrition:"Omega-3, selenium, vitamine D, niacine",why:"Tataki mi-cru preserve les omega-3 du thon.",ingredients:["150g thon frais","Sesame","Tamari","Gingembre","Salade","Concombre","Radis"],steps:["Enrober thon sesame","Saisir 30 sec/cote","Trancher fin","Salade","Tamari+gingembre"],image:IMG("1546069901-ba9599a7e63c"),emoji:"\u{1F363}"},
{id:84,name:"Ratatouille Provencale",time:"Diner",prepTime:35,difficulty:"Facile",calories:200,protein:4,carbs:22,fat:10,tags:["Sans gluten","Sans lactose","Diner leger","Batch cooking","Economique","Anti-ballonnements"],benefits:["Legumes mediterraneens","Lycopene","Se bonifie"],micronutrition:"Lycopene, vitamine C, potassium, fibres",why:"Concentre de legumes mediterraneens. Se bonifie en rechauffant.",ingredients:["Courgette","Aubergine","Poivron","Tomates","Oignon","Ail","Herbes de Provence"],steps:["Couper legumes","Revenir oignon+ail","Ajouter progressivement","Herbes+couvrir","Mijoter 25 min"],image:IMG("1476124369491-e7addf5db371"),emoji:"\u{1F346}"},
{id:85,name:"Bouillon Detox aux Legumes",time:"Diner",prepTime:30,difficulty:"Facile",calories:120,protein:4,carbs:18,fat:4,tags:["Sans gluten","Sans lactose","Diner leger","Sommeil","Anti-ballonnements","Perte de poids"],benefits:["Ultra-leger","Hydratant","Remineralisant"],micronutrition:"Potassium, magnesium, vitamine C, silicium",why:"Bouillon frais remineralisant et ultra-leger pour les soirs light.",ingredients:["Poireaux","Carottes","Celeri","Navet","Thym","Laurier","Gingembre"],steps:["Couper legumes","Grande casserole","Couvrir d'eau+herbes","Mijoter 25 min","Filtrer ou servir"],image:IMG("1547592166-23ac45744acd"),emoji:"\u{1F963}"},
{id:86,name:"Saute d'Aubergines au Miso",time:"Diner",prepTime:15,difficulty:"Facile",calories:220,protein:8,carbs:22,fat:12,tags:["Sans gluten","Sans lactose","Diner leger","Rapide","Anti-ballonnements","Perte de poids"],benefits:["Probiotiques miso","Aubergine legere","Umami"],micronutrition:"Probiotiques, nasunine, potassium, fibres",why:"Miso = umami + probiotiques. Aubergine tres peu calorique.",ingredients:["2 aubergines","Pate miso","Miel","Tamari","Gingembre","Sesame","Oignons verts"],steps:["Cubes aubergines","Revenir feu vif","Melanger miso+miel+tamari","Ajouter sauce","Sesame+oignons"],image:IMG("1563379926898-05f4575a45d8"),emoji:"\u{1F346}"},
{id:87,name:"Crevettes Sautees Ail & Persil",time:"Diner",prepTime:10,difficulty:"Tres facile",calories:250,protein:26,carbs:6,fat:14,tags:["Sans gluten","Sans lactose","Rapide","Riche en proteines","Diner leger","Perte de poids"],benefits:["Ultra-rapide","Iode crevettes","Ail antimicrobien"],micronutrition:"Iode, zinc, allicine, selenium",why:"Ail = proprietes antimicrobiennes. Crevettes = iode + selenium.",ingredients:["200g crevettes","4 gousses ail","Persil","Huile d'olive","Piment","Citron"],steps:["Huile chaude","Dorer ail","Crevettes","3 min","Persil+citron"],image:IMG("1563379926898-05f4575a45d8"),emoji:"\u{1F990}"},
{id:88,name:"Soupe Lentilles Corail Curcuma",time:"Diner",prepTime:20,difficulty:"Facile",calories:260,protein:14,carbs:34,fat:8,tags:["Sans gluten","Sans lactose","Diner leger","Economique","Satiete","Anti-ballonnements"],benefits:["Proteines vegetales","Curcuma","Reconfortante"],micronutrition:"Fer, curcumine, folates, fibres",why:"Lentilles corail cuisent vite et sont digestes. Curcuma anti-inflammatoire.",ingredients:["150g lentilles corail","Curcuma","Gingembre","Oignon","Tomates","Bouillon","Citron"],steps:["Revenir oignon+curcuma","Lentilles+bouillon","15 min","Mixer partiellement","Citron"],image:IMG("1547592166-23ac45744acd"),emoji:"\u{1F372}"},
{id:89,name:"Endives Braisees & Noix",time:"Diner",prepTime:20,difficulty:"Facile",calories:200,protein:6,carbs:14,fat:14,tags:["Sans gluten","Sans lactose","Diner leger","Sommeil","Economique","Anti-ballonnements"],benefits:["Endives prebiotiques","Omega-3 noix","Doux"],micronutrition:"Inuline, omega-3, vitamine K, folates",why:"Endives riches en inuline prebiotique. Braisees = douces et moins ameres.",ingredients:["4 endives","Noix","Huile d'olive","Miel","Thym","Sel, poivre"],steps:["Couper en deux","Braiser+huile+miel 15 min","Feu doux+couvrir","Noix concassees","Thym"],image:IMG("1512621776951-a57141f2eefd"),emoji:"\u{1F96C}"},
{id:90,name:"Poulet Vapeur & Legumes Verts",time:"Diner",prepTime:25,difficulty:"Facile",calories:300,protein:28,carbs:14,fat:14,tags:["Sans gluten","Sans lactose","Diner leger","Riche en proteines","Perte de poids","Sommeil"],benefits:["Vapeur douce","Digeste","Tryptophane sommeil"],micronutrition:"Proteines, tryptophane, vitamine K, magnesium",why:"Poulet vapeur conserve proteines. Tryptophane peut favoriser sommeil.",ingredients:["150g poulet","Haricots verts","Brocoli","Courgette","Citron","Gingembre","Herbes"],steps:["Panier vapeur","Poulet+legumes","20 min vapeur","Citron+gingembre","Herbes fraiches"],image:IMG("1632778149955-e80f8ceca2e8"),emoji:"\u{1F357}"},
// === COLLATION (30) ===
{id:91,name:"Smoothie Vert Energie",time:"Collation",prepTime:5,difficulty:"Tres facile",calories:180,protein:6,carbs:28,fat:6,tags:["Sans gluten","Sans lactose","Rapide","Perte de poids","Anti-ballonnements","Economique"],benefits:["Boost energie","Chlorophylle","Drainant"],micronutrition:"Vitamine C, fer, magnesium, chlorophylle",why:"Epinards + gingembre = boost d'energie drainant.",ingredients:["Epinards","1/2 concombre","Pomme verte","Citron","Gingembre","Eau de coco"],steps:["Laver","Couper pomme","Gingembre","Mixer+eau coco","Servir frais"],image:IMG("1638176066666-ffb2f013c7dd"),emoji:"\u{1F964}"},
{id:92,name:"Tartines Sarrasin & Houmous",time:"Collation",prepTime:15,difficulty:"Facile",calories:260,protein:10,carbs:30,fat:12,tags:["Sans gluten","Sans lactose","Economique","Anti-ballonnements","Batch cooking"],benefits:["Sarrasin sans gluten","Proteines pois chiches","Satiete"],micronutrition:"Magnesium, fer, fibres, proteines vegetales",why:"Sarrasin riche en magnesium. Houmous = proteines vegetales.",ingredients:["2 galettes sarrasin","Pois chiches","Tahini","Citron","Ail","Concombre","Menthe"],steps:["Mixer pois chiches+tahini+citron+ail","Tartiner","Concombre","Menthe"],image:IMG("1623428187425-873f16e10554"),emoji:"\u{1FAD3}"},
{id:93,name:"Energy Balls Cacao & Noisettes",time:"Collation",prepTime:15,difficulty:"Tres facile",calories:150,protein:4,carbs:16,fat:8,tags:["Sans gluten","Sans lactose","Rapide","Batch cooking","Economique"],benefits:["Anti-fringale","Magnesium cacao","Energie stable"],micronutrition:"Magnesium, fer, antioxydants, fibres",why:"Alternative saine aux grignotages. Cacao = magnesium.",ingredients:["100g dattes","50g noisettes","Cacao cru","Huile coco","Sel"],steps:["Mixer noisettes","Ajouter dattes","Cacao+huile","Boules","30 min frigo"],image:IMG("1604152135912-04a022e23696"),emoji:"\u{1F36B}"},
{id:94,name:"Compote Pomme Cannelle & Noix",time:"Collation",prepTime:15,difficulty:"Tres facile",calories:160,protein:3,carbs:24,fat:6,tags:["Sans gluten","Sans lactose","Economique","Sommeil","Rapide","Anti-ballonnements"],benefits:["Douceur naturelle","Cannelle glycemie","Reconfortante"],micronutrition:"Pectine, cinnamaldehyde, magnesium",why:"Cannelle peut stabiliser la glycemie. Compote douce et apaisante.",ingredients:["2 pommes","Cannelle","Noix","Eau","Zeste citron"],steps:["Eplucher+couper","Cuire 10 min","Cannelle+zeste","Ecraser","Noix"],image:IMG("1576179635662-9d1983e97e1e"),emoji:"\u{1F34E}"},
{id:95,name:"Batonnets Legumes & Guacamole",time:"Collation",prepTime:10,difficulty:"Tres facile",calories:200,protein:4,carbs:14,fat:14,tags:["Sans gluten","Sans lactose","Rapide","Perte de poids","Anti-ballonnements"],benefits:["Crudites fibres","Bon gras avocat","Frais"],micronutrition:"Vitamine E, C, potassium, fibres",why:"Guacamole maison = bons gras. Avec crudites = collation parfaite.",ingredients:["1 avocat","Citron vert","Carottes","Concombre","Celeri","Sel","Piment"],steps:["Ecraser avocat","Citron+sel","Batonnets","Servir"],image:IMG("1512621776951-a57141f2eefd"),emoji:"\u{1F951}"},
{id:96,name:"Noix du Bresil & Chocolat Noir",time:"Collation",prepTime:2,difficulty:"Tres facile",calories:180,protein:4,carbs:10,fat:14,tags:["Sans gluten","Sans lactose","Rapide","Economique"],benefits:["Selenium thyroide","Magnesium chocolat","Satiete rapide"],micronutrition:"Selenium, magnesium, flavonoides, zinc",why:"3 noix du Bresil = besoins quotidiens en selenium pour la thyroide.",ingredients:["3 noix du Bresil","2 carres chocolat noir 85%"],steps:["3 noix","2 carres chocolat","Deguster lentement"],image:IMG("1604152135912-04a022e23696"),emoji:"\u{1F330}"},
{id:97,name:"Yaourt Coco Granola & Myrtilles",time:"Collation",prepTime:5,difficulty:"Tres facile",calories:230,protein:6,carbs:28,fat:12,tags:["Sans gluten","Sans lactose","Rapide","Anti-ballonnements","Perte de poids"],benefits:["Probiotiques sans lactose","Antioxydants","Croquant"],micronutrition:"Probiotiques, anthocyanes, manganese, fibres",why:"Yaourt coco probiotiques + myrtilles championnes antioxydants.",ingredients:["150g yaourt coco","Granola sans gluten","Myrtilles","Miel","Chia"],steps:["Yaourt","Granola","Myrtilles","Miel","Chia"],image:IMG("1511690743698-d9d18f7e20f1"),emoji:"\u{1FAD0}"},
{id:98,name:"Smoothie Banane & Beurre d'Amande",time:"Collation",prepTime:5,difficulty:"Tres facile",calories:250,protein:8,carbs:30,fat:12,tags:["Sans gluten","Sans lactose","Rapide","Satiete","Perte de poids"],benefits:["Proteines+bon gras","Anti-fringale","Gourmand"],micronutrition:"Magnesium, vitamine E, potassium, proteines",why:"Banane+beurre d'amande = ultra-rassasiant.",ingredients:["1 banane","Beurre d'amande","200ml lait d'amande","Cannelle","Glacons"],steps:["Mixer tout","Servir","Glacons"],image:IMG("1638176066666-ffb2f013c7dd"),emoji:"\u{1F34C}"},
{id:99,name:"Galettes de Riz & Tahini",time:"Collation",prepTime:3,difficulty:"Tres facile",calories:180,protein:6,carbs:22,fat:8,tags:["Sans gluten","Sans lactose","Rapide","Economique","Perte de poids"],benefits:["Simple rapide","Calcium tahini","Leger"],micronutrition:"Calcium, fer, magnesium, phosphore",why:"Tahini riche en calcium, important sans lactose.",ingredients:["2 galettes riz","Tahini","Miel","Sesame","Sel"],steps:["Tartiner tahini","Miel","Sesame"],image:IMG("1623428187425-873f16e10554"),emoji:"\u{1F358}"},
{id:100,name:"Pomme au Four & Cannelle",time:"Collation",prepTime:20,difficulty:"Facile",calories:140,protein:2,carbs:28,fat:4,tags:["Sans gluten","Sans lactose","Sommeil","Economique","Anti-ballonnements","Perte de poids"],benefits:["Fibres cuites douces","Cannelle digestive","Reconfortant"],micronutrition:"Pectine, cinnamaldehyde, quercetine, potassium",why:"Pomme au four = dessert sain. Cuisson rend fibres plus douces.",ingredients:["1 pomme","Cannelle","Amandes effilees","Miel","Muscade"],steps:["Evider pomme","Cannelle+amandes","Miel","Four 15 min 180C","Servir tiede"],image:IMG("1576179635662-9d1983e97e1e"),emoji:"\u{1F34E}"},
{id:101,name:"Dattes Fourrees aux Amandes",time:"Collation",prepTime:5,difficulty:"Tres facile",calories:170,protein:4,carbs:26,fat:6,tags:["Sans gluten","Sans lactose","Rapide","Economique","Satiete"],benefits:["Energie naturelle","Magnesium","Anti-fringale express"],micronutrition:"Magnesium, potassium, fer, fibres",why:"Dattes = energie naturelle. Fourrees amandes = snack complet.",ingredients:["6 dattes Medjool","6 amandes"],steps:["Denoyauter","Inserer amande","Deguster"],image:IMG("1604152135912-04a022e23696"),emoji:"\u{1F334}"},
{id:102,name:"Smoothie Curcuma & Mangue",time:"Collation",prepTime:5,difficulty:"Tres facile",calories:200,protein:4,carbs:32,fat:6,tags:["Sans gluten","Sans lactose","Rapide","Anti-ballonnements","Perte de poids"],benefits:["Anti-inflammatoire","Vitamine C","Boost immunitaire"],micronutrition:"Curcumine, vitamine C, A, gingerol",why:"Curcuma mieux absorbe avec poivre et gras. Ce smoothie combine tout.",ingredients:["1/2 mangue","200ml lait coco","Curcuma","Poivre noir","Gingembre","Miel"],steps:["Mixer mangue+lait","Curcuma+poivre","Gingembre","Miel","Frais"],image:IMG("1638176066666-ffb2f013c7dd"),emoji:"\u{1F964}"},
{id:103,name:"Houmous Betterave & Crudites",time:"Collation",prepTime:10,difficulty:"Facile",calories:210,protein:8,carbs:22,fat:10,tags:["Sans gluten","Sans lactose","Batch cooking","Anti-ballonnements","Economique"],benefits:["Nitrates betterave","Proteines pois chiches","Colore"],micronutrition:"Nitrates, fer, folates, fibres",why:"Betterave = couleur + nitrates benefiques pour la circulation.",ingredients:["Pois chiches","1 betterave","Tahini","Citron","Ail","Crudites"],steps:["Mixer pois chiches+betterave","Tahini+citron+ail","Lisse","Batonnets legumes"],image:IMG("1540914124281-342587941389"),emoji:"\u{1FA77}"},
{id:104,name:"Energy Balls Matcha & Coco",time:"Collation",prepTime:15,difficulty:"Tres facile",calories:140,protein:4,carbs:14,fat:8,tags:["Sans gluten","Sans lactose","Batch cooking","Rapide","Anti-ballonnements"],benefits:["L-theanine matcha","MCT coco","Boost sans nervosite"],micronutrition:"L-theanine, catechines, MCT, magnesium",why:"Matcha = energie douce grace a L-theanine, sans nervosite.",ingredients:["Noix cajou","Dattes","Matcha","Coco rapee","Sel"],steps:["Mixer cajou","Dattes+matcha","Boules","Rouler coco","30 min frigo"],image:IMG("1604152135912-04a022e23696"),emoji:"\u{1F375}"},
{id:105,name:"Banane & Beurre de Cacahuete",time:"Collation",prepTime:3,difficulty:"Tres facile",calories:220,protein:6,carbs:28,fat:10,tags:["Sans gluten","Sans lactose","Rapide","Satiete","Economique"],benefits:["Simple efficace","Tryptophane banane","Energie rapide"],micronutrition:"Potassium, magnesium, tryptophane, niacine",why:"Banane = tryptophane serotonine. Cacahuete = satiete.",ingredients:["1 banane","Beurre de cacahuete"],steps:["Trancher","Tartiner","Deguster"],image:IMG("1623428187425-873f16e10554"),emoji:"\u{1F34C}"},
{id:106,name:"Chips Patate Douce au Four",time:"Collation",prepTime:25,difficulty:"Facile",calories:170,protein:2,carbs:28,fat:6,tags:["Sans gluten","Sans lactose","Batch cooking","Economique","Satiete"],benefits:["Alternative saine","Beta-carotene","Croustillantes"],micronutrition:"Beta-carotene, vitamine C, potassium, fibres",why:"Chips maison = moins grasses et riches en vitamines.",ingredients:["1 patate douce","Huile d'olive","Paprika","Sel","Romarin"],steps:["Trancher fin","Huile+epices","Plaque","20 min 180C","Croustiller"],image:IMG("1632778149955-e80f8ceca2e8"),emoji:"\u{1F360}"},
{id:107,name:"Infusion Gingembre Citron & Miel",time:"Collation",prepTime:5,difficulty:"Tres facile",calories:30,protein:0,carbs:8,fat:0,tags:["Sans gluten","Sans lactose","Rapide","Anti-ballonnements","Sommeil","Economique"],benefits:["Gingembre digestif","Vitamine C","Hydratant"],micronutrition:"Gingerol, vitamine C, antioxydants",why:"Gingembre = digestif et anti-nausee. Citron = vitamine C.",ingredients:["Gingembre frais","Citron","Miel","Eau chaude"],steps:["Raper gingembre","Eau chaude","Citron","Miel","Infuser 5 min"],image:IMG("1547592166-23ac45744acd"),emoji:"\u{1F375}"},
{id:108,name:"Amandes Grillees au Tamari",time:"Collation",prepTime:10,difficulty:"Tres facile",calories:190,protein:7,carbs:6,fat:16,tags:["Sans gluten","Sans lactose","Rapide","Batch cooking","Satiete"],benefits:["Proteines+magnesium","Umami","Anti-fringale"],micronutrition:"Magnesium, vitamine E, proteines, zinc",why:"Amandes grillees tamari = snack proteine savoureux.",ingredients:["100g amandes","Tamari","Paprika"],steps:["Melanger amandes+tamari","Plaque","8 min 160C","Refroidir","Bocal"],image:IMG("1604152135912-04a022e23696"),emoji:"\u{1F95C}"},
{id:109,name:"Mousse Mangue au Lait de Coco",time:"Collation",prepTime:10,difficulty:"Facile",calories:180,protein:2,carbs:26,fat:8,tags:["Sans gluten","Sans lactose","Rapide","Anti-ballonnements","Perte de poids"],benefits:["Vitamine A","Douceur naturelle","Cremeuse"],micronutrition:"Vitamine A, C, MCT, fibres",why:"Mangue + lait coco = mousse naturellement cremeuse et douce.",ingredients:["1 mangue","100ml lait coco","Citron vert","Menthe"],steps:["Mixer mangue+lait coco","Citron vert","30 min frigo","Menthe"],image:IMG("1511690743698-d9d18f7e20f1"),emoji:"\u{1F96D}"},
{id:110,name:"Graines de Courge Grillees",time:"Collation",prepTime:10,difficulty:"Tres facile",calories:170,protein:8,carbs:4,fat:14,tags:["Sans gluten","Sans lactose","Rapide","Batch cooking","Economique","Satiete"],benefits:["Zinc abondance","Magnesium","Anti-fringale"],micronutrition:"Zinc, magnesium, fer, tryptophane",why:"Graines courge = meilleures sources vegetales de zinc pour immunite.",ingredients:["100g graines courge","Sel","Paprika","Huile d'olive"],steps:["Melanger graines+huile","Sel+paprika","Poele 5 min","Refroidir","Bocal"],image:IMG("1604152135912-04a022e23696"),emoji:"\u{1F383}"},
{id:111,name:"Bol Fruits Frais & Menthe",time:"Collation",prepTime:8,difficulty:"Tres facile",calories:150,protein:2,carbs:34,fat:2,tags:["Sans gluten","Sans lactose","Rapide","Perte de poids","Anti-ballonnements"],benefits:["Vitamines","Hydratant","Leger frais"],micronutrition:"Vitamine C, potassium, flavonoides, fibres",why:"Fruits frais = vitamines et enzymes vivantes. Menthe digestive.",ingredients:["Fruits de saison","Menthe","Citron vert","Miel optionnel"],steps:["Couper fruits","Bol","Menthe","Citron vert","Miel"],image:IMG("1590301157890-4810ed352733"),emoji:"\u{1F349}"},
{id:112,name:"Crackers Sarrasin & Graines",time:"Collation",prepTime:30,difficulty:"Facile",calories:190,protein:6,carbs:20,fat:10,tags:["Sans gluten","Sans lactose","Batch cooking","Satiete","Economique"],benefits:["Croquants sans gluten","Graines nutritives","Conservation"],micronutrition:"Magnesium, zinc, fibres, omega-3",why:"Crackers maison mieux que industriels. Sarrasin+graines = magnesium+zinc.",ingredients:["100g farine sarrasin","Graines lin","Sesame","Tournesol","Eau","Sel","Huile d'olive"],steps:["Melanger farine+graines+sel","Eau+huile","Etaler fin","20 min 170C","Casser"],image:IMG("1623428187425-873f16e10554"),emoji:"\u{1FAD3}"},
{id:113,name:"Lait d'Or (Golden Milk)",time:"Collation",prepTime:5,difficulty:"Tres facile",calories:120,protein:2,carbs:12,fat:6,tags:["Sans gluten","Sans lactose","Rapide","Sommeil","Anti-ballonnements"],benefits:["Curcuma anti-inflammatoire","Apaisant","Reconfortant"],micronutrition:"Curcumine, gingerol, MCT, piperine",why:"Lait d'or : curcuma + lait coco = anti-inflammatoire reconfortant.",ingredients:["200ml lait coco","Curcuma","Poivre noir","Gingembre","Cannelle","Miel"],steps:["Chauffer lait","Curcuma+poivre","Gingembre+cannelle","Miel","Chaud"],image:IMG("1547592166-23ac45744acd"),emoji:"\u{1F95B}"},
{id:114,name:"Edamame au Sel de Mer",time:"Collation",prepTime:5,difficulty:"Tres facile",calories:190,protein:18,carbs:8,fat:8,tags:["Sans gluten","Sans lactose","Rapide","Riche en proteines","Perte de poids"],benefits:["Proteines completes","Isoflavones","Rapide"],micronutrition:"Proteines, isoflavones, folates, vitamine K",why:"Edamame = feves soja : proteines completes + isoflavones.",ingredients:["200g edamame surgeles","Sel de mer","Piment"],steps:["Bouillir 5 min","Egoutter","Sel de mer","Chauds ou froids"],image:IMG("1563379926898-05f4575a45d8"),emoji:"\u{1FADB}"},
{id:115,name:"Barres Energetiques Maison",time:"Collation",prepTime:20,difficulty:"Facile",calories:200,protein:6,carbs:24,fat:10,tags:["Sans gluten","Sans lactose","Batch cooking","Satiete","Economique"],benefits:["Sans sucre raffine","Conservation 1 semaine","Energie longue"],micronutrition:"Fibres, magnesium, fer, omega-3",why:"Barres maison mieux que industrielles. Sans sucre ajoute = energie stable.",ingredients:["100g flocons sans gluten","Dattes","Amandes","Chia","Miel","Huile coco"],steps:["Mixer dattes","Melanger tout","Presser moule","2h frigo","Couper barres"],image:IMG("1604152135912-04a022e23696"),emoji:"\u{1F36B}"},
{id:116,name:"Popcorn au Curcuma",time:"Collation",prepTime:8,difficulty:"Tres facile",calories:130,protein:3,carbs:18,fat:6,tags:["Sans gluten","Sans lactose","Rapide","Economique","Perte de poids"],benefits:["Cereale sans gluten","Curcuma","Leger"],micronutrition:"Fibres, curcumine, polyphenols, manganese",why:"Mais sans gluten. Curcuma = snack leger anti-inflammatoire.",ingredients:["50g mais popcorn","Huile coco","Curcuma","Sel","Poivre"],steps:["Eclater mais","Curcuma","Sel+poivre","Melanger","Tiede"],image:IMG("1604152135912-04a022e23696"),emoji:"\u{1F37F}"},
{id:117,name:"Truffes Coco & Dattes",time:"Collation",prepTime:15,difficulty:"Tres facile",calories:150,protein:3,carbs:18,fat:8,tags:["Sans gluten","Sans lactose","Batch cooking","Economique","Rapide"],benefits:["Douceur naturelle","MCT coco","Fondantes"],micronutrition:"MCT, potassium, magnesium, fer",why:"Dattes = sucre naturel. Coco = MCT graisses a chaine moyenne.",ingredients:["100g dattes","Coco rapee","Cacao optionnel","Sel"],steps:["Mixer dattes","Boules","Rouler coco","30 min frigo","Au frais"],image:IMG("1604152135912-04a022e23696"),emoji:"\u{1F965}"},
{id:118,name:"Tartine Avocat & Graines Germees",time:"Collation",prepTime:5,difficulty:"Tres facile",calories:220,protein:6,carbs:18,fat:14,tags:["Sans gluten","Sans lactose","Rapide","Perte de poids","Anti-ballonnements"],benefits:["Enzymes graines germees","Bon gras avocat","Vivant"],micronutrition:"Vitamine E, enzymes, folates, omega-9",why:"Graines germees = vivantes et riches en enzymes.",ingredients:["1 galette sarrasin","1/2 avocat","Graines germees","Citron","Sel, poivre","Huile d'olive"],steps:["Ecraser avocat","Graines germees","Citron","Sel+poivre","Huile"],image:IMG("1525351484163-7529414344d8"),emoji:"\u{1F331}"},
{id:119,name:"Bol Baies & Amandes",time:"Collation",prepTime:5,difficulty:"Tres facile",calories:180,protein:5,carbs:22,fat:8,tags:["Sans gluten","Sans lactose","Rapide","Perte de poids","Anti-ballonnements"],benefits:["Antioxydants baies","Magnesium amandes","Simple"],micronutrition:"Anthocyanes, vitamine C, magnesium, vitamine E",why:"Baies = fruits moins sucres et plus riches en antioxydants.",ingredients:["Mix baies","10 amandes","Menthe"],steps:["Rincer baies","Bol","Amandes","Menthe"],image:IMG("1590301157890-4810ed352733"),emoji:"\u{1FAD0}"},
{id:120,name:"Boules Sesame & Miel",time:"Collation",prepTime:15,difficulty:"Tres facile",calories:160,protein:4,carbs:18,fat:8,tags:["Sans gluten","Sans lactose","Batch cooking","Economique","Satiete"],benefits:["Calcium sesame","Energie miel","Croquantes"],micronutrition:"Calcium, fer, sesamine, zinc",why:"Sesame = meilleures sources vegetales de calcium sans lactose.",ingredients:["100g sesame","Miel","Sel","Zeste citron"],steps:["Torrefier sesame","Melanger+miel chaud","Boules","Durcir","Bocal"],image:IMG("1604152135912-04a022e23696"),emoji:"\u26AA"},
];

/* ── 30 COACHING TIPS ─────────────────────────────────────────────────────── */
const COACHING_TIPS = [
{cat:"Retention d'eau",icon:"\u{1F4A7}",title:"Boire plus pour drainer",text:"Paradoxalement, boire suffisamment peut aider a limiter la retention. Vise 1,5 a 2L d'eau par jour."},
{cat:"Retention d'eau",icon:"\u{1F952}",title:"Legumes drainants naturels",text:"Concombre, fenouil, asperge, artichaut, celeri et poireau sont reconnus pour leurs proprietes drainantes."},
{cat:"Retention d'eau",icon:"\u{1F9C2}",title:"Attention au sel cache",text:"Le sel favorise la retention. Reduis les aliments ultra-transformes : plats prepares, charcuteries, sauces industrielles."},
{cat:"Retention d'eau",icon:"\u{1F34C}",title:"Le potassium anti-retention",text:"Le potassium aide a equilibrer le sodium. On en trouve dans la banane, patate douce, epinards, avocat, lentilles."},
{cat:"Retention d'eau",icon:"\u{1FAD6}",title:"Infusions drainantes",text:"Queue de cerise, pissenlit, orthosiphon, bouleau... ces plantes en infusion peuvent soutenir le drainage."},
{cat:"Retention d'eau",icon:"\u{1F3C3}",title:"Bouger pour la circulation",text:"Marche, velo ou natation aident a limiter la stagnation des fluides. Meme 20 min de marche quotidienne aide."},
{cat:"Retention d'eau",icon:"\u{1F9B5}",title:"Surelever les jambes",text:"Si tu souffres de jambes lourdes, surelever les jambes 15 min le soir peut aider le retour veineux."},
{cat:"Retention d'eau",icon:"\u{1F343}",title:"Le persil diuretique naturel",text:"Le persil est un diuretique naturel doux. Ajoute-en genereusement dans tes plats et smoothies."},
{cat:"Retention d'eau",icon:"\u{1FADA}",title:"Le gingembre circulation",text:"Le gingembre peut ameliorer la circulation sanguine et lymphatique. En infusion ou rape dans tes plats."},
{cat:"Retention d'eau",icon:"\u{1F96C}",title:"Le concombre champion",text:"Compose a 96% d'eau, le concombre est naturellement diuretique. En salade ou eau infusee."},
{cat:"Retention d'eau",icon:"\u{1F34B}",title:"Eau citronnee le matin",text:"Un verre d'eau tiede citronnee au reveil peut stimuler la digestion et le drainage."},
{cat:"Retention d'eau",icon:"\u{1F321}",title:"Douche alternee",text:"Alterner eau chaude/froide sur les jambes peut stimuler la circulation et reduire les jambes lourdes."},
{cat:"Retention d'eau",icon:"\u{1F957}",title:"Fibres et sodium",text:"Les fibres alimentaires aident a eliminer l'exces de sodium. Legumes, fruits, legumineuses sont tes allies."},
{cat:"Retention d'eau",icon:"\u{1F349}",title:"Fruits riches en eau",text:"Pasteque, melon, fraises, agrumes... gorges d'eau pour l'hydratation et le drainage."},
{cat:"Retention d'eau",icon:"\u{1F634}",title:"Sommeil et drainage",text:"Le manque de sommeil perturbe les hormones d'equilibre hydrique. Vise 7-8h pour aider ton corps."},
{cat:"Micronutrition",icon:"\u{1F52C}",title:"Le selenium et la thyroide",text:"Les noix du Bresil sont la meilleure source de selenium pour la thyroide. 2-3 par jour suffisent."},
{cat:"Micronutrition",icon:"\u{1F9F2}",title:"Le magnesium anti-fatigue",text:"Le magnesium intervient dans 300+ reactions. Amandes, cacao, epinards, graines de courge en regorgent."},
{cat:"Micronutrition",icon:"\u{1F9B4}",title:"Calcium sans lactose",text:"Amandes, sesame, sardines, brocoli, chou kale et eaux minerales sont d'excellentes sources sans laitier."},
{cat:"Micronutrition",icon:"\u{1FA78}",title:"Fer vegetal bien absorbe",text:"Le fer vegetal s'absorbe mieux avec vitamine C. Lentilles + citron ou epinards + poivron."},
{cat:"Micronutrition",icon:"\u{1F41F}",title:"Omega-3 : EPA et DHA",text:"Les omega-3 des poissons gras sont essentiels pour le cerveau. Vise 2-3 portions par semaine."},
{cat:"Micronutrition",icon:"\u2600\uFE0F",title:"La vitamine D",text:"80% de la population en manque. Poissons gras, champignons et soleil modere aident."},
{cat:"Micronutrition",icon:"\u{1F9EC}",title:"Le zinc pour l'immunite",text:"Zinc essentiel pour immunite et thyroide. Graines de courge, viande, fruits de mer, legumineuses."},
{cat:"Micronutrition",icon:"\u{1F33F}",title:"Le curcuma anti-inflammatoire",text:"La curcumine est mieux absorbee avec poivre noir et un corps gras. Pense a cette association."},
{cat:"Micronutrition",icon:"\u{1F9E0}",title:"La choline oubliee",text:"Choline essentielle pour foie et cerveau. L'oeuf est la meilleure source. 2-3 oeufs/jour sont sains."},
{cat:"Micronutrition",icon:"\u{1F48A}",title:"L'iode pour la thyroide",text:"L'iode est indispensable aux hormones thyroidiennes. Poissons, algues, crevettes, sel iode."},
{cat:"Micronutrition",icon:"\u{1FAC0}",title:"Le CoQ10 energie cellulaire",text:"CoQ10 essentielle a l'energie cellulaire. Sardines, boeuf, epinards, brocolis."},
{cat:"Micronutrition",icon:"\u{1F33E}",title:"Fibres solubles vs insolubles",text:"Solubles (avoine, chia, pomme) nourrissent les bonnes bacteries. Insolubles (legumes) facilitent le transit."},
{cat:"Micronutrition",icon:"\u{1F9A0}",title:"Probiotiques naturels",text:"Miso, choucroute, kefir coco, kombucha... les fermentes nourrissent ta flore intestinale."},
{cat:"Micronutrition",icon:"\u{1FAD0}",title:"Polyphenols boucliers",text:"Myrtilles, grenade, the vert, cacao, curcuma sont riches en polyphenols antioxydants protecteurs."},
{cat:"Micronutrition",icon:"\u26A1",title:"Vitamines B energie",text:"B6, B9, B12 essentielles pour energie et humeur. Oeufs, poissons, legumineuses, legumes verts."},
];

/* ── CONFIG ────────────────────────────────────────────────────────────────── */
const HEALTH_CONDITIONS=["Hypothyroidie","Resistance a l'insuline","Troubles digestifs","Ballonnements","Retention d'eau","Fatigue","Troubles du sommeil","Inflammation","Syndrome premenstruel","Sensibilite au sucre","Intolerance gluten","Intolerance lactose"];
const ACTIVITY_LEVELS=["Sedentaire","Legerement actif","Moderement actif","Tres actif","Athlete"];
const MEAL_TIMES=["Petit-dejeuner","Dejeuner","Diner","Collation"];
const QUICK_FILTERS=["Sans gluten","Sans lactose","Perte de poids","Rapide","Economique","Riche en proteines","Diner leger","Anti-ballonnements","Batch cooking","Sommeil"];
const EMPTY_PROFILE={name:"",age:"",height:"",currentWeight:"",goalWeight:"",activity:"Legerement actif",conditions:[],symptoms:[],intolerances:[],likedFoods:[],dislikedFoods:[],preferredFoods:[],avoidedFoods:[],cookingTime:"30 min",budget:"Moyen",mealsPerDay:3};
const DEFAULT_PROFILE={name:"Soso",age:34,height:165,currentWeight:72,goalWeight:62,activity:"Legerement actif",conditions:["Hypothyroidie","Intolerance gluten","Intolerance lactose","Retention d'eau","Troubles du sommeil"],symptoms:["Fatigue","Ballonnements","Retention d'eau"],intolerances:["Gluten","Lactose"],likedFoods:["Avocat","Saumon","Patate douce","Quinoa","Epinards","Amandes"],dislikedFoods:["Chou-fleur","Betterave"],preferredFoods:["Poisson","Legumes verts","Oleagineux","Fruits rouges"],avoidedFoods:["Pain","Pates classiques","Fromage","Creme"],cookingTime:"30 min",budget:"Moyen",mealsPerDay:3};
const GROCERY_CATEGORIES={"Legumes":[],"Fruits":[],"Proteines":[],"Feculents":[],"Oleagineux":[],"Epicerie":[],"Boissons":[]};
const IC={"courgette":"Legumes","roquette":"Legumes","concombre":"Legumes","epinards":"Legumes","oignon":"Legumes","poivron":"Legumes","tomates":"Legumes","champignons":"Legumes","patate douce":"Legumes","menthe":"Legumes","persil":"Legumes","ail":"Legumes","brocoli":"Legumes","ciboulette":"Legumes","asperge":"Legumes","aubergine":"Legumes","fenouil":"Legumes","poireau":"Legumes","carotte":"Legumes","celeri":"Legumes","radis":"Legumes","navet":"Legumes","endive":"Legumes","haricots":"Legumes","laitue":"Legumes","betterave":"Legumes","coriandre":"Legumes","basilic":"Legumes","aneth":"Legumes","wakame":"Legumes","edamame":"Legumes","banane":"Fruits","pomme":"Fruits","citron":"Fruits","dattes":"Fruits","olives":"Fruits","mangue":"Fruits","myrtille":"Fruits","framboise":"Fruits","fruits":"Fruits","poire":"Fruits","figue":"Fruits","grenade":"Fruits","ananas":"Fruits","kiwi":"Fruits","acai":"Fruits","saumon":"Proteines","poulet":"Proteines","cabillaud":"Proteines","pois chiches":"Proteines","lentilles":"Proteines","oeuf":"Proteines","crevettes":"Proteines","thon":"Proteines","truite":"Proteines","colin":"Proteines","tofu":"Proteines","dinde":"Proteines","sardine":"Proteines","sole":"Proteines","lieu":"Proteines","quinoa":"Feculents","sarrasin":"Feculents","galettes":"Feculents","flocons":"Feculents","avoine":"Feculents","chia":"Feculents","riz":"Feculents","amandes":"Oleagineux","noisettes":"Oleagineux","sesame":"Oleagineux","tahini":"Oleagineux","noix":"Oleagineux","courge":"Oleagineux","cajou":"Oleagineux","cacahuete":"Oleagineux","lin":"Oleagineux","huile":"Epicerie","tamari":"Epicerie","vinaigre":"Epicerie","curry":"Epicerie","cumin":"Epicerie","cannelle":"Epicerie","miel":"Epicerie","cacao":"Epicerie","sel":"Epicerie","poivre":"Epicerie","herbes":"Epicerie","levure":"Epicerie","bouillon":"Epicerie","coco":"Epicerie","curcuma":"Epicerie","gingembre":"Epicerie","miso":"Epicerie","paprika":"Epicerie","muscade":"Epicerie","piment":"Epicerie","matcha":"Epicerie","chocolat":"Epicerie","lait":"Boissons","eau":"Boissons"};

/* ── STYLES ────────────────────────────────────────────────────────────────── */
const font="'DM Sans',sans-serif";
const displayFont="'Playfair Display',serif";
const C={bg:"#FAF7F2",card:"#FFFFFF",beige:"#F5EDE3",sage:"#8FA98B",sageDark:"#6B8A67",sageLight:"#D4E2D4",rose:"#D4A0A0",roseLight:"#F2DBDB",text:"#3A3A3A",textLight:"#7A7A7A",textMuted:"#B0A99F",warm:"#C5A87E",warmLight:"#EDE4D4",accent:"#A0C4B8",white:"#FFFFFF"};

/* ── ICONS ─────────────────────────────────────────────────────────────────── */
function SvgIcon({d,size,color,style:s}){
  return React.createElement("svg",{width:size||20,height:size||20,viewBox:"0 0 24 24",fill:"none",stroke:color||C.text,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",style:s},React.createElement("path",{d:d}));
}
const ICON_PATHS={
  home:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z M9 22V12h6v10",
  user:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  utensils:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2 M7 2v20 M21 15V2l-4 6h4 M17 15v7",
  grid:"M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z",
  heart:"M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z",
  clock:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M12 6v6l4 2",
  x:"M18 6L6 18 M6 6l12 12",
  check:"M20 6L9 17l-5-5",
  sparkle:"M12 3v2 M12 19v2 M5 12H3 M21 12h-2 M7.1 7.1L5.6 5.6 M18.4 18.4l-1.4-1.4 M7.1 16.9l-1.5 1.5 M18.4 5.6l-1.4 1.4",
  flame:"M12 22c4-3 7-7 7-11a7 7 0 0 0-14 0c0 4 3 8 7 11z M12 22a3 3 0 0 1-3-3c0-2 3-4 3-4s3 2 3 4a3 3 0 0 1-3 3z",
  info:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M12 16v-4 M12 8h.01",
  cart:"M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z M3 6h18 M16 10a4 4 0 0 1-8 0",
  book:"M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15z",
  refresh:"M1 4v6h6 M23 20v-6h-6 M20.5 9A9 9 0 0 0 5.6 5.6L1 10 M23 14l-4.6 4.4A9 9 0 0 1 3.5 15",
  userPlus:"M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M8.5 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M20 8v6 M23 11h-6",
  chevL:"M15 18l-6-6 6-6",
  chevR:"M9 18l6-6-6-6"
};
function IconC({name,size,color,style:s}){ return React.createElement(SvgIcon,{d:ICON_PATHS[name]||"",size:size,color:color,style:s}); }

/* ── UTILITIES ─────────────────────────────────────────────────────────────── */
function matchMeals(pr,filters){
  filters = filters || [];
  return MEALS_DB.filter(function(m){
    var af = filters.slice();
    if(pr.conditions.indexOf("Intolerance gluten")>=0) af.push("Sans gluten");
    if(pr.conditions.indexOf("Intolerance lactose")>=0) af.push("Sans lactose");
    if(!af.length) return true;
    return af.every(function(f){ return m.tags.indexOf(f)>=0; });
  });
}
function genGrocery(meals){
  var cats = JSON.parse(JSON.stringify(GROCERY_CATEGORIES));
  var added = {};
  meals.forEach(function(m){ m.ingredients.forEach(function(ing){
    var l = ing.toLowerCase();
    if(added[l]) return; added[l]=true;
    var found=false;
    Object.keys(IC).forEach(function(k){ if(!found && l.indexOf(k)>=0){ cats[IC[k]].push(ing); found=true; }});
    if(!found) cats["Epicerie"].push(ing);
  });});
  var result = {};
  Object.keys(cats).forEach(function(k){ if(cats[k].length>0) result[k]=cats[k]; });
  return result;
}
function pickRandom(meals,time,exId){
  var p = meals.filter(function(m){ return m.time===time && m.id!==exId; });
  return p.length ? p[Math.floor(Math.random()*p.length)] : null;
}

/* ── GLOBAL CSS ────────────────────────────────────────────────────────────── */
function GS(){
  return React.createElement("style",null,
    "@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=Playfair+Display:wght@400;500;600;700&display=swap');" +
    "*{margin:0;padding:0;box-sizing:border-box}" +
    "html{scroll-behavior:smooth}" +
    "body{font-family:" + font + ";background:" + C.bg + ";color:" + C.text + ";overflow-x:hidden}" +
    "button{cursor:pointer;font-family:" + font + ";border:none}" +
    "input,select{font-family:" + font + "}" +
    "::selection{background:" + C.sageLight + "}" +
    "@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}" +
    "@keyframes fadeIn{from{opacity:0}to{opacity:1}}" +
    "@keyframes scaleIn{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}" +
    ".fade-up{animation:fadeUp .5s ease forwards}" +
    ".scale-in{animation:scaleIn .3s ease forwards}" +
    "::-webkit-scrollbar{width:6px}" +
    "::-webkit-scrollbar-thumb{background:" + C.warmLight + ";border-radius:3px}" +
    ".swap-btn:hover{background:rgba(255,255,255,1)!important;transform:scale(1.12)!important}" +
    ".iw:hover .ii{transform:scale(1.06)}" +
    ".ch:hover{box-shadow:0 8px 30px rgba(0,0,0,.07);transform:translateY(-2px)}" +
    ".tip-scroll::-webkit-scrollbar{height:4px}" +
    ".tip-scroll::-webkit-scrollbar-thumb{background:" + C.sage + "40;border-radius:2px}"
  );
}

/* ── BASIC COMPONENTS ──────────────────────────────────────────────────────── */
function Badge(p){
  var active=p.active, color=p.color||C.sage, bg=p.bg, small=p.small;
  return React.createElement("span",{onClick:p.onClick,style:{display:"inline-flex",alignItems:"center",gap:4,padding:small?"2px 8px":"4px 12px",borderRadius:20,fontSize:small?11:12,fontWeight:500,background:active?color:(bg||(color+"18")),color:active?"#fff":color,border:"1px solid "+(active?color:(color+"30")),cursor:p.onClick?"pointer":"default",transition:"all .2s",whiteSpace:"nowrap",userSelect:p.onClick?"none":"auto"}},p.children);
}
function Btn(p){
  var primary=p.primary,small=p.small,ghost=p.ghost;
  var rest = Object.assign({},p); delete rest.primary; delete rest.small; delete rest.ghost; delete rest.icon; delete rest.children;
  return React.createElement("button",Object.assign({},rest,{style:Object.assign({display:"inline-flex",alignItems:"center",gap:8,padding:small?"8px 16px":"12px 24px",borderRadius:12,fontWeight:600,fontSize:small?13:14,background:primary?C.sage:ghost?"transparent":C.white,color:primary?"#fff":C.text,border:ghost?"1px dashed "+C.warmLight:primary?"none":"1px solid "+C.warmLight,boxShadow:primary?"0 4px 16px "+C.sage+"40":"0 1px 4px rgba(0,0,0,.04)",transition:"all .25s"},p.style||{})}),p.icon,p.children);
}
function Card(p){
  return React.createElement("div",{className:"ch "+(p.className||""),onClick:p.onClick,style:Object.assign({background:C.white,borderRadius:16,border:"1px solid "+C.warmLight,padding:24,transition:"all .3s"},p.style||{})},p.children);
}
function STitle(p){
  return React.createElement("div",{style:{marginBottom:24}},
    React.createElement("h2",{style:{fontFamily:displayFont,fontSize:28,fontWeight:600,display:"flex",alignItems:"center",gap:10}},p.emoji&&React.createElement("span",{style:{fontSize:28}},p.emoji),p.title),
    p.subtitle&&React.createElement("p",{style:{color:C.textLight,marginTop:6,fontSize:15}},p.subtitle)
  );
}
function PRing(p){
  var size=p.size||80,stroke=p.stroke||6,color=p.color||C.sage,pct=p.pct||0;
  var r=(size-stroke)/2, ci=2*Math.PI*r;
  return React.createElement("svg",{width:size,height:size,style:{transform:"rotate(-90deg)"}},
    React.createElement("circle",{cx:size/2,cy:size/2,r:r,stroke:C.warmLight,strokeWidth:stroke,fill:"none"}),
    React.createElement("circle",{cx:size/2,cy:size/2,r:r,stroke:color,strokeWidth:stroke,fill:"none",strokeDasharray:ci,strokeDashoffset:ci-(pct/100)*ci,strokeLinecap:"round",style:{transition:"stroke-dashoffset 1s ease"}})
  );
}
function MBar(p){
  return React.createElement("div",{style:{flex:1}},
    React.createElement("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:4,fontSize:12,color:C.textLight}},
      React.createElement("span",null,p.label),
      React.createElement("span",{style:{fontWeight:600,color:C.text}},p.value+(p.unit||"g"))
    ),
    React.createElement("div",{style:{height:6,borderRadius:3,background:C.warmLight}},
      React.createElement("div",{style:{height:6,borderRadius:3,background:p.color,width:Math.min((p.value/p.max)*100,100)+"%",transition:"width .6s ease"}})
    )
  );
}
function Chip(p){
  return React.createElement("button",{onClick:p.onClick,style:{padding:"6px 14px",borderRadius:20,fontSize:13,fontWeight:500,background:p.selected?C.sage:C.white,color:p.selected?"#fff":C.textLight,border:"1px solid "+(p.selected?C.sage:C.warmLight),transition:"all .2s"}},p.label);
}
function InpField(p){
  if(p.options){
    if(p.multi){
      return React.createElement("div",{style:{marginBottom:16}},
        React.createElement("label",{style:{fontSize:13,fontWeight:600,color:C.textLight,marginBottom:6,display:"block"}},p.label),
        React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:6}},
          p.options.map(function(o){ return React.createElement(Chip,{key:o,label:o,selected:(p.value||[]).indexOf(o)>=0,onClick:function(){var a=p.value||[];p.onChange(a.indexOf(o)>=0?a.filter(function(x){return x!==o}):a.concat([o]))}}); })
        )
      );
    }
    return React.createElement("div",{style:{marginBottom:16}},
      React.createElement("label",{style:{fontSize:13,fontWeight:600,color:C.textLight,marginBottom:6,display:"block"}},p.label),
      React.createElement("select",{value:p.value,onChange:function(e){p.onChange(e.target.value)},style:{width:"100%",padding:"10px 14px",borderRadius:10,border:"1px solid "+C.warmLight,background:C.white,fontSize:14,outline:"none"}},
        p.options.map(function(o){return React.createElement("option",{key:o,value:o},o);})
      )
    );
  }
  return React.createElement("div",{style:{marginBottom:16}},
    React.createElement("label",{style:{fontSize:13,fontWeight:600,color:C.textLight,marginBottom:6,display:"block"}},p.label),
    React.createElement("input",{type:p.type||"text",value:p.value,onChange:function(e){p.onChange(e.target.value)},placeholder:p.placeholder,style:{width:"100%",padding:"10px 14px",borderRadius:10,border:"1px solid "+C.warmLight,background:C.white,fontSize:14,outline:"none"}})
  );
}
function MealImg(p){
  var _s = useState(false), err=_s[0], setErr=_s[1];
  return React.createElement("div",{className:"iw",style:{height:p.height||160,overflow:"hidden",position:"relative",background:C.beige,display:"flex",alignItems:"center",justifyContent:"center"}},
    !err
      ? React.createElement("img",{className:"ii",src:p.src,alt:"",onError:function(){setErr(true)},style:{width:"100%",height:"100%",objectFit:"cover",transition:"transform .4s"}})
      : React.createElement("span",{style:{fontSize:(p.height||160)>120?56:40}},p.emoji)
  );
}

/* ── TIPS CAROUSEL ─────────────────────────────────────────────────────────── */
function TipsCarousel(p){
  var ref = useRef(null);
  function scroll(dir){ if(ref.current) ref.current.scrollBy({left:dir*320,behavior:"smooth"}); }
  return React.createElement("div",{style:{position:"relative"}},
    React.createElement("button",{onClick:function(){scroll(-1)},style:{position:"absolute",left:-16,top:"50%",transform:"translateY(-50%)",zIndex:2,width:36,height:36,borderRadius:"50%",background:C.white,border:"1px solid "+C.warmLight,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,.08)"}},React.createElement(IconC,{name:"chevL",size:16,color:C.sage})),
    React.createElement("div",{ref:ref,className:"tip-scroll",style:{display:"flex",gap:16,overflowX:"auto",scrollSnapType:"x mandatory",padding:"4px 8px 12px",scrollbarWidth:"thin"}},
      p.tips.map(function(t,i){
        return React.createElement("div",{key:i,style:{minWidth:300,maxWidth:300,scrollSnapAlign:"start",background:C.white,borderRadius:16,border:"1px solid "+C.warmLight,padding:20,flexShrink:0}},
          React.createElement("div",{style:{display:"flex",gap:12}},
            React.createElement("span",{style:{fontSize:28,flexShrink:0}},t.icon),
            React.createElement("div",null,
              React.createElement(Badge,{small:true,color:t.cat==="Retention d'eau"?C.accent:C.warm,bg:t.cat==="Retention d'eau"?C.accent+"15":C.warm+"12"},t.cat),
              React.createElement("h4",{style:{fontSize:15,fontWeight:600,margin:"8px 0 6px"}},t.title),
              React.createElement("p",{style:{fontSize:13,color:C.textLight,lineHeight:1.6}},t.text)
            )
          )
        );
      })
    ),
    React.createElement("button",{onClick:function(){scroll(1)},style:{position:"absolute",right:-16,top:"50%",transform:"translateY(-50%)",zIndex:2,width:36,height:36,borderRadius:"50%",background:C.white,border:"1px solid "+C.warmLight,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,.08)"}},React.createElement(IconC,{name:"chevR",size:16,color:C.sage}))
  );
}

/* ── NAVIGATION ────────────────────────────────────────────────────────────── */
var NAV_ITEMS=[
  {id:"home",label:"Accueil",icon:"home"},
  {id:"meals",label:"Mes repas",icon:"utensils"},
  {id:"generator",label:"Generateur",icon:"sparkle"},
  {id:"dashboard",label:"Suivi",icon:"grid"},
  {id:"grocery",label:"Courses",icon:"cart"},
  {id:"coach",label:"Coach",icon:"book"},
  {id:"profile",label:"Profil",icon:"user"}
];

function NavBar(p){
  var active=p.active, onNav=p.onNav, isMobile=p.isMobile, onNewUser=p.onNewUser;
  if(isMobile){
    var mobileItems = NAV_ITEMS.filter(function(n){return ["home","meals","generator","dashboard","profile"].indexOf(n.id)>=0;});
    return React.createElement("nav",{style:{position:"fixed",bottom:0,left:0,right:0,zIndex:100,background:"rgba(255,255,255,.95)",backdropFilter:"blur(20px)",borderTop:"1px solid "+C.warmLight,display:"flex",padding:"6px 4px 20px",justifyContent:"space-around"}},
      mobileItems.map(function(n){
        return React.createElement("button",{key:n.id,onClick:function(){onNav(n.id)},style:{display:"flex",flexDirection:"column",alignItems:"center",gap:2,background:"none",padding:"4px 8px",opacity:active===n.id?1:.5}},
          React.createElement(IconC,{name:n.icon,size:20,color:active===n.id?C.sage:C.textLight}),
          React.createElement("span",{style:{fontSize:10,fontWeight:500,color:active===n.id?C.sage:C.textLight}},n.label)
        );
      })
    );
  }
  return React.createElement("nav",{style:{position:"fixed",top:0,left:0,bottom:0,width:220,zIndex:100,background:C.white,borderRight:"1px solid "+C.warmLight,display:"flex",flexDirection:"column",padding:"24px 0"}},
    React.createElement("div",{style:{padding:"0 24px 20px",borderBottom:"1px solid "+C.warmLight}},
      React.createElement("h1",{style:{fontFamily:displayFont,fontSize:22,fontWeight:700,color:C.sage}},"Soso",React.createElement("span",{style:{color:C.rose}},"."))
    ),
    React.createElement("div",{style:{flex:1,padding:"12px",display:"flex",flexDirection:"column",gap:2}},
      NAV_ITEMS.map(function(n){
        return React.createElement("button",{key:n.id,onClick:function(){onNav(n.id)},style:{display:"flex",alignItems:"center",gap:12,padding:"10px 14px",borderRadius:10,background:active===n.id?C.sage+"12":"transparent",color:active===n.id?C.sage:C.textLight,fontWeight:active===n.id?600:400,fontSize:14,textAlign:"left"}},
          React.createElement(IconC,{name:n.icon,size:18,color:active===n.id?C.sage:C.textLight}),
          n.label
        );
      })
    ),
    React.createElement("div",{style:{padding:"12px 16px",borderTop:"1px solid "+C.warmLight}},
      React.createElement("button",{onClick:onNewUser,style:{display:"flex",alignItems:"center",gap:10,width:"100%",padding:"10px 14px",borderRadius:10,background:C.rose+"10",color:C.rose,fontWeight:600,fontSize:13,border:"1px dashed "+C.rose+"40"}},
        React.createElement(IconC,{name:"userPlus",size:16,color:C.rose}),
        "Nouveau profil"
      )
    ),
    React.createElement("div",{style:{padding:"12px 20px",borderTop:"1px solid "+C.warmLight,fontSize:10,color:C.textMuted,lineHeight:1.5}},"Les conseils sont informatifs. Ils ne remplacent pas un avis medical.")
  );
}

/* ── MEAL CARD ─────────────────────────────────────────────────────────────── */
function MC(p){
  var m=p.meal,compact=p.compact;
  return React.createElement(Card,{className:"scale-in",style:{cursor:"pointer",overflow:"hidden",padding:0},onClick:p.onClick},
    React.createElement("div",{style:{position:"relative",borderRadius:"16px 16px 0 0",overflow:"hidden"}},
      React.createElement(MealImg,{src:m.image,emoji:m.emoji,height:compact?110:160}),
      React.createElement("div",{style:{position:"absolute",top:8,right:8}},React.createElement(Badge,{small:true,color:C.sage,bg:"rgba(255,255,255,.88)"},m.time)),
      p.onSave && React.createElement("button",{onClick:function(e){e.stopPropagation();p.onSave(m.id)},style:{position:"absolute",top:8,left:8,background:"rgba(255,255,255,.9)",borderRadius:"50%",width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,.1)"}},React.createElement(IconC,{name:"heart",size:16,color:p.saved?C.rose:C.textMuted})),
      p.onSwap && React.createElement("button",{className:"swap-btn",onClick:function(e){e.stopPropagation();p.onSwap()},style:{position:"absolute",bottom:8,right:8,background:"rgba(255,255,255,.88)",borderRadius:"50%",width:38,height:38,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 12px rgba(0,0,0,.12)",border:"none"}},React.createElement(IconC,{name:"refresh",size:17,color:C.sage}))
    ),
    React.createElement("div",{style:{padding:compact?"12px 14px":"16px 20px"}},
      React.createElement("h3",{style:{fontFamily:displayFont,fontSize:compact?14:16,fontWeight:600,marginBottom:8,lineHeight:1.3}},m.name),
      React.createElement("div",{style:{display:"flex",gap:12,fontSize:12,color:C.textLight,marginBottom:compact?0:8}},
        React.createElement("span",{style:{display:"flex",alignItems:"center",gap:4}},React.createElement(IconC,{name:"clock",size:13,color:C.textLight}),m.prepTime," min"),
        React.createElement("span",{style:{display:"flex",alignItems:"center",gap:4}},React.createElement(IconC,{name:"flame",size:13,color:C.textLight}),m.calories," kcal")
      ),
      !compact && React.createElement("div",{style:{display:"flex",gap:4,flexWrap:"wrap"}},m.tags.slice(0,3).map(function(t){return React.createElement(Badge,{key:t,small:true,color:C.warm},t);}))
    )
  );
}

/* ── MEAL DETAIL MODAL ─────────────────────────────────────────────────────── */
function MealDetail(p){
  var m=p.meal;
  if(!m) return null;
  return React.createElement("div",{style:{position:"fixed",inset:0,zIndex:200,background:"rgba(0,0,0,.45)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,animation:"fadeIn .2s"},onClick:p.onClose},
    React.createElement("div",{onClick:function(e){e.stopPropagation()},style:{background:C.white,borderRadius:20,maxWidth:600,width:"100%",maxHeight:"90vh",overflow:"auto",animation:"scaleIn .3s"}},
      React.createElement("div",{style:{position:"relative",borderRadius:"20px 20px 0 0",overflow:"hidden"}},
        React.createElement(MealImg,{src:m.image,emoji:m.emoji,height:220}),
        React.createElement("button",{onClick:p.onClose,style:{position:"absolute",top:12,right:12,background:"rgba(255,255,255,.9)",borderRadius:"50%",width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center"}},React.createElement(IconC,{name:"x",size:18})),
        React.createElement("button",{onClick:function(){p.onSave(m.id)},style:{position:"absolute",top:12,left:12,background:"rgba(255,255,255,.9)",borderRadius:"50%",width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center"}},React.createElement(IconC,{name:"heart",size:18,color:p.saved?C.rose:C.textMuted}))
      ),
      React.createElement("div",{style:{padding:24}},
        React.createElement(Badge,{color:C.sage},m.time),
        React.createElement("h2",{style:{fontFamily:displayFont,fontSize:24,fontWeight:600,margin:"8px 0",lineHeight:1.3}},m.name),
        React.createElement("div",{style:{display:"flex",gap:16,marginBottom:16,fontSize:13,color:C.textLight}},
          React.createElement("span",null,"\u23F1 ",m.prepTime," min"),
          React.createElement("span",null,"\u{1F4CA} ",m.difficulty),
          React.createElement("span",null,"\u{1F525} ",m.calories," kcal")
        ),
        React.createElement("div",{style:{display:"flex",gap:8,marginBottom:20}},
          React.createElement(MBar,{label:"Proteines",value:m.protein,max:50,color:C.sage}),
          React.createElement(MBar,{label:"Glucides",value:m.carbs,max:80,color:C.warm}),
          React.createElement(MBar,{label:"Lipides",value:m.fat,max:40,color:C.rose})
        ),
        React.createElement(Card,{style:{background:C.sage+"08",border:"1px solid "+C.sage+"20",marginBottom:16,padding:16}},
          React.createElement("p",{style:{fontSize:14,color:C.sageDark,lineHeight:1.6,fontStyle:"italic"}},"\u2728 ",m.why)
        ),
        React.createElement("div",{style:{marginBottom:16}},
          React.createElement("h4",{style:{fontSize:14,fontWeight:600,marginBottom:8}},"\u{1F9EC} Micronutrition"),
          React.createElement("p",{style:{fontSize:13,color:C.textLight}},m.micronutrition)
        ),
        React.createElement("div",{style:{marginBottom:16}},
          React.createElement("h4",{style:{fontSize:14,fontWeight:600,marginBottom:8}},"\u{1F49A} Benefices"),
          m.benefits.map(function(b,i){return React.createElement("div",{key:i,style:{display:"flex",gap:8,marginBottom:4,fontSize:13,color:C.textLight}},React.createElement("span",{style:{color:C.sage}},"\u2713"),b);})
        ),
        React.createElement("div",{style:{marginBottom:16}},
          React.createElement("h4",{style:{fontSize:14,fontWeight:600,marginBottom:8}},"\u{1F958} Ingredients"),
          React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4}},m.ingredients.map(function(g,i){return React.createElement("div",{key:i,style:{fontSize:13,color:C.textLight,padding:"4px 0"}},"\u2022 ",g);}))
        ),
        React.createElement("div",{style:{marginBottom:16}},
          React.createElement("h4",{style:{fontSize:14,fontWeight:600,marginBottom:8}},"\u{1F469}\u200D\u{1F373} Preparation"),
          m.steps.map(function(s,i){return React.createElement("div",{key:i,style:{display:"flex",gap:12,marginBottom:10}},
            React.createElement("div",{style:{minWidth:28,height:28,borderRadius:"50%",background:C.sage+"18",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:600,color:C.sage}},i+1),
            React.createElement("p",{style:{fontSize:13,color:C.textLight,lineHeight:1.5,paddingTop:4}},s)
          );})
        ),
        React.createElement("div",{style:{display:"flex",gap:4,flexWrap:"wrap"}},m.tags.map(function(t){return React.createElement(Badge,{key:t,small:true,color:C.warm},t);}))
      )
    )
  );
}

/* ── NEW USER MODAL ────────────────────────────────────────────────────────── */
function NUModal(p){
  return React.createElement("div",{style:{position:"fixed",inset:0,zIndex:200,background:"rgba(0,0,0,.45)",display:"flex",alignItems:"center",justifyContent:"center",padding:16},onClick:p.onClose},
    React.createElement("div",{onClick:function(e){e.stopPropagation()},style:{background:C.white,borderRadius:24,maxWidth:440,width:"100%",overflow:"hidden",animation:"scaleIn .3s"}},
      React.createElement("div",{style:{background:"linear-gradient(135deg,"+C.sageLight+"50,"+C.roseLight+"40)",padding:"36px 28px 28px",textAlign:"center"}},
        React.createElement("span",{style:{fontSize:52}},"\u{1F331}"),
        React.createElement("h2",{style:{fontFamily:displayFont,fontSize:26,fontWeight:700,marginTop:12}},"Nouveau profil")
      ),
      React.createElement("div",{style:{padding:"24px 28px 28px",display:"flex",flexDirection:"column",gap:12}},
        React.createElement("button",{onClick:p.onCreate,style:{padding:"18px 20px",borderRadius:14,border:"1px solid "+C.warmLight,background:C.white,display:"flex",alignItems:"center",gap:14,textAlign:"left"}},
          React.createElement("div",{style:{width:48,height:48,borderRadius:12,background:C.sage+"15",display:"flex",alignItems:"center",justifyContent:"center"}},React.createElement(IconC,{name:"userPlus",size:24,color:C.sage})),
          React.createElement("div",null,React.createElement("div",{style:{fontWeight:600,fontSize:16}},"Profil vierge"),React.createElement("div",{style:{fontSize:13,color:C.textLight,marginTop:3}},"Remplis tes infos"))
        ),
        React.createElement("button",{onClick:p.onLoadSoso,style:{padding:"18px 20px",borderRadius:14,border:"1px solid "+C.warmLight,background:C.white,display:"flex",alignItems:"center",gap:14,textAlign:"left"}},
          React.createElement("div",{style:{width:48,height:48,borderRadius:12,background:C.rose+"12",display:"flex",alignItems:"center",justifyContent:"center"}},React.createElement("span",{style:{fontSize:24}},"\u{1F338}")),
          React.createElement("div",null,React.createElement("div",{style:{fontWeight:600,fontSize:16}},"Profil Soso"),React.createElement("div",{style:{fontSize:13,color:C.textLight,marginTop:3}},"Prerempli pour decouvrir"))
        ),
        React.createElement("button",{onClick:p.onClose,style:{padding:"12px",background:"transparent",fontSize:13,color:C.textMuted}},"Annuler")
      )
    )
  );
}

/* ── PAGE: HOME ────────────────────────────────────────────────────────────── */
function HomePage(p){
  var pr=p.profile;
  return React.createElement("div",{className:"fade-up"},
    React.createElement("div",{style:{background:"linear-gradient(135deg,"+C.sageLight+"40,"+C.roseLight+"30,"+C.warmLight+"40)",borderRadius:24,padding:"48px 40px",marginBottom:32,position:"relative",overflow:"hidden"}},
      React.createElement("div",{style:{position:"absolute",top:-50,right:-30,width:200,height:200,borderRadius:"50%",background:C.sage+"10"}}),
      React.createElement("p",{style:{fontSize:14,color:C.sage,fontWeight:600,letterSpacing:1,marginBottom:8,textTransform:"uppercase"}},"Bienvenue"+(pr.name?", "+pr.name:"")+" \u{1F33F}"),
      React.createElement("h1",{style:{fontFamily:displayFont,fontSize:36,fontWeight:700,lineHeight:1.2,marginBottom:12,maxWidth:500}},"Des repas adaptes a ton corps, tes besoins et tes objectifs."),
      React.createElement("p",{style:{color:C.textLight,fontSize:15,lineHeight:1.6,maxWidth:440,marginBottom:24}},"Ton coach nutrition personnalise."),
      React.createElement("div",{style:{display:"flex",gap:12,flexWrap:"wrap"}},
        React.createElement(Btn,{primary:true,onClick:function(){p.onNav("meals")}},"Voir mes repas"),
        React.createElement(Btn,{onClick:function(){p.onNav("profile")}},"Modifier mon profil")
      )
    ),
    React.createElement(Card,{style:{marginBottom:24,display:"flex",gap:20,flexWrap:"wrap",alignItems:"center"}},
      React.createElement("div",{style:{width:56,height:56,borderRadius:"50%",background:"linear-gradient(135deg,"+C.sage+","+C.accent+")",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,color:"#fff",flexShrink:0}},(pr.name||"?")[0].toUpperCase()),
      React.createElement("div",{style:{flex:1,minWidth:200}},
        React.createElement("h3",{style:{fontSize:16,fontWeight:600}},"Profil de "+(pr.name||"Nouveau")),
        React.createElement("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginTop:6}},pr.conditions.slice(0,4).map(function(c){return React.createElement(Badge,{key:c,small:true,color:C.rose},c);}))
      ),
      pr.currentWeight&&pr.goalWeight&&+pr.currentWeight>+pr.goalWeight&&React.createElement("div",{style:{textAlign:"center"}},
        React.createElement("p",{style:{fontSize:12,color:C.textLight}},"Objectif"),
        React.createElement("p",{style:{fontFamily:displayFont,fontSize:22,fontWeight:700,color:C.sage}},"-"+(+pr.currentWeight - +pr.goalWeight)+" kg")
      )
    ),
    React.createElement(STitle,{emoji:"\u{1F37D}\uFE0F",title:"Repas du jour",subtitle:"Clique \u21BB pour changer un repas"}),
    React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))",gap:16,marginBottom:32}},
      p.dailyPicks.map(function(m,i){return React.createElement(MC,{key:m.id+"-"+i,meal:m,onClick:function(){p.onMealClick(m)},saved:p.saved.has(m.id),onSave:p.onSave,onSwap:function(){p.onSwapDaily(i,m.time,m.id)}});})
    ),
    React.createElement(STitle,{emoji:"\u{1F4A1}",title:"Conseils du jour",subtitle:"Retention d'eau & Micronutrition \u2014 fais defiler \u2192"}),
    React.createElement(TipsCarousel,{tips:COACHING_TIPS}),
    React.createElement("div",{style:{marginTop:32,padding:"16px 20px",borderRadius:12,background:C.warm+"08",border:"1px solid "+C.warm+"20",fontSize:12,color:C.textLight,lineHeight:1.6}},
      React.createElement(IconC,{name:"info",size:14,color:C.warm,style:{verticalAlign:"middle",marginRight:6}}),
      "Les conseils proposes sont informatifs. Ils ne remplacent pas un avis medical."
    )
  );
}

/* ── PAGE: MEALS ───────────────────────────────────────────────────────────── */
function MealsPage(p){
  var _f=useState([]),filters=_f[0],setFilters=_f[1];
  var _m=useState("Tous"),mt=_m[0],setMt=_m[1];
  function toggleFilter(f2){setFilters(function(fs){return fs.indexOf(f2)>=0?fs.filter(function(x){return x!==f2}):fs.concat([f2])});}
  var fl = matchMeals(p.profile,filters).filter(function(m){return mt==="Tous"||m.time===mt;});
  return React.createElement("div",{className:"fade-up"},
    React.createElement(STitle,{emoji:"\u{1F37D}\uFE0F",title:"Mes repas",subtitle:fl.length+" recettes adaptees"}),
    React.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginBottom:16}},["Tous"].concat(MEAL_TIMES).map(function(t){return React.createElement(Chip,{key:t,label:t,selected:mt===t,onClick:function(){setMt(t)}});})),
    React.createElement("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:24}},QUICK_FILTERS.map(function(f2){return React.createElement(Badge,{key:f2,color:C.sage,onClick:function(){toggleFilter(f2)},active:filters.indexOf(f2)>=0},f2);})),
    React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))",gap:16}},fl.map(function(m){return React.createElement(MC,{key:m.id,meal:m,onClick:function(){p.onMealClick(m)},saved:p.saved.has(m.id),onSave:p.onSave});})),
    fl.length===0&&React.createElement(Card,{style:{textAlign:"center",padding:48}},React.createElement("span",{style:{fontSize:40}},"\u{1F50D}"),React.createElement("p",{style:{color:C.textLight,marginTop:12}},"Aucun repas trouve."))
  );
}

/* ── PAGE: GENERATOR ───────────────────────────────────────────────────────── */
function GenPage(p){
  var _t=useState("Dejeuner"),time=_t[0],setTime=_t[1];
  var _e=useState([]),extra=_e[0],setExtra=_e[1];
  var _r=useState([]),results=_r[0],setResults=_r[1];
  var _g=useState(false),generated=_g[0],setGenerated=_g[1];
  function generate(){
    var mm=matchMeals(p.profile,extra).filter(function(m){return m.time===time;});
    setResults(mm.length?mm:matchMeals(p.profile,[]).filter(function(m){return m.time===time;}));
    setGenerated(true);
  }
  return React.createElement("div",{className:"fade-up"},
    React.createElement(STitle,{emoji:"\u2728",title:"Generateur de repas",subtitle:"Dis-nous ce que tu veux"}),
    React.createElement(Card,{style:{marginBottom:24}},
      React.createElement("h4",{style:{fontSize:14,fontWeight:600,marginBottom:12}},"Moment"),
      React.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginBottom:20}},MEAL_TIMES.map(function(t){return React.createElement(Chip,{key:t,label:t,selected:time===t,onClick:function(){setTime(t)}});})),
      React.createElement("h4",{style:{fontSize:14,fontWeight:600,marginBottom:12}},"Preferences"),
      React.createElement("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:20}},QUICK_FILTERS.map(function(f){return React.createElement(Badge,{key:f,color:C.sage,onClick:function(){setExtra(function(fs){return fs.indexOf(f)>=0?fs.filter(function(x){return x!==f}):fs.concat([f])})},active:extra.indexOf(f)>=0},f);})),
      React.createElement(Btn,{primary:true,onClick:generate,icon:React.createElement(IconC,{name:"sparkle",size:16,color:"#fff"})},"Generer")
    ),
    generated&&React.createElement("div",null,
      React.createElement("p",{style:{fontSize:14,color:C.textLight,marginBottom:16}},results.length+" resultat"+(results.length>1?"s":"")),
      React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))",gap:16}},results.map(function(m){return React.createElement(MC,{key:m.id,meal:m,onClick:function(){p.onMealClick(m)}});}))
    )
  );
}

/* ── PAGE: DASHBOARD ───────────────────────────────────────────────────────── */
function DashPage(p){
  var pr=p.profile;
  var hw=pr.currentWeight&&pr.goalWeight&&+pr.currentWeight>+pr.goalWeight;
  var pct=hw?Math.min(Math.round(((+pr.currentWeight-+pr.goalWeight)/(+pr.currentWeight-+pr.goalWeight+1))*100),100):0;
  var sv=p.meals.filter(function(m){return p.saved.has(m.id);});
  var _w=useState(3),wc=_w[0],setWc=_w[1];
  return React.createElement("div",{className:"fade-up"},
    React.createElement(STitle,{emoji:"\u{1F4CA}",title:"Mon suivi"}),
    React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:16,marginBottom:24}},
      React.createElement(Card,{style:{textAlign:"center"}},React.createElement(PRing,{pct:pct}),React.createElement("p",{style:{fontFamily:displayFont,fontSize:20,fontWeight:700,marginTop:8}},(pr.currentWeight||"?")+" \u2192 "+(pr.goalWeight||"?")+" kg"),React.createElement("p",{style:{fontSize:12,color:C.textLight}},"Objectif")),
      React.createElement(Card,{style:{textAlign:"center"}},React.createElement("div",{style:{fontSize:40,marginBottom:8}},"\u{1F4A7}"),React.createElement("p",{style:{fontFamily:displayFont,fontSize:20,fontWeight:700}},wc+"/8"),React.createElement("p",{style:{fontSize:12,color:C.textLight,marginBottom:8}},"Hydratation"),React.createElement("div",{style:{display:"flex",gap:4,justifyContent:"center"}},React.createElement(Btn,{small:true,onClick:function(){setWc(function(c){return Math.max(0,c-1)});}},"\u2212"),React.createElement(Btn,{small:true,primary:true,onClick:function(){setWc(function(c){return Math.min(8,c+1)})}},"+"))),
      React.createElement(Card,{style:{textAlign:"center"}},React.createElement("div",{style:{fontSize:40,marginBottom:8}},"\u{1F3AF}"),React.createElement("p",{style:{fontFamily:displayFont,fontSize:20,fontWeight:700}},pr.conditions.length),React.createElement("p",{style:{fontSize:12,color:C.textLight}},"Criteres")),
      React.createElement(Card,{style:{textAlign:"center"}},React.createElement("div",{style:{fontSize:40,marginBottom:8}},"\u2764\uFE0F"),React.createElement("p",{style:{fontFamily:displayFont,fontSize:20,fontWeight:700}},p.saved.size),React.createElement("p",{style:{fontSize:12,color:C.textLight}},"Favoris"))
    ),
    sv.length>0&&React.createElement(React.Fragment,null,
      React.createElement(STitle,{emoji:"\u2764\uFE0F",title:"Favoris"}),
      React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))",gap:12,marginBottom:32}},sv.map(function(m){return React.createElement(MC,{key:m.id,meal:m,compact:true});}))
    )
  );
}

/* ── PAGE: GROCERY ─────────────────────────────────────────────────────────── */
function GrocPage(p){
  var _s=useState(function(){return new Set(p.meals.slice(0,3).map(function(m){return m.id;}));}),sel=_s[0],setSel=_s[1];
  var _c=useState(new Set()),chk=_c[0],setChk=_c[1];
  var list=genGrocery(p.meals.filter(function(m){return sel.has(m.id);}));
  return React.createElement("div",{className:"fade-up"},
    React.createElement(STitle,{emoji:"\u{1F6D2}",title:"Liste de courses"}),
    React.createElement(Card,{style:{marginBottom:24}},
      React.createElement("h4",{style:{fontSize:14,fontWeight:600,marginBottom:12}},"Repas inclus"),
      React.createElement("div",{style:{display:"flex",gap:6,flexWrap:"wrap"}},p.meals.slice(0,20).map(function(m){return React.createElement(Badge,{key:m.id,color:C.sage,onClick:function(){setSel(function(s){var n=new Set(s);if(n.has(m.id))n.delete(m.id);else n.add(m.id);return n;})},active:sel.has(m.id)},m.emoji+" "+m.name.split(" ").slice(0,2).join(" "));}))
    ),
    Object.keys(list).map(function(cat){
      return React.createElement("div",{key:cat,style:{marginBottom:20}},
        React.createElement("h4",{style:{fontSize:15,fontWeight:600,marginBottom:8}},cat),
        list[cat].map(function(item,i){
          return React.createElement("div",{key:i,onClick:function(){setChk(function(s){var n=new Set(s);if(n.has(item))n.delete(item);else n.add(item);return n;})},style:{display:"flex",alignItems:"center",gap:10,padding:"8px 12px",borderRadius:8,cursor:"pointer",marginBottom:2,background:chk.has(item)?C.sage+"08":"transparent"}},
            React.createElement("div",{style:{width:20,height:20,borderRadius:6,border:"2px solid "+(chk.has(item)?C.sage:C.warmLight),background:chk.has(item)?C.sage:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}},chk.has(item)&&React.createElement(IconC,{name:"check",size:12,color:"#fff"})),
            React.createElement("span",{style:{fontSize:14,color:chk.has(item)?C.textMuted:C.text,textDecoration:chk.has(item)?"line-through":"none"}},item)
          );
        })
      );
    })
  );
}

/* ── PAGE: COACH ───────────────────────────────────────────────────────────── */
function CoachPage(){
  var _a=useState("Tous"),ac=_a[0],setAc=_a[1];
  var cats=["Tous","Retention d'eau","Micronutrition"];
  var tips=ac==="Tous"?COACHING_TIPS:COACHING_TIPS.filter(function(t){return t.cat===ac;});
  return React.createElement("div",{className:"fade-up"},
    React.createElement(STitle,{emoji:"\u{1F9D1}\u200D\u{1F3EB}",title:"Conseils du Coach",subtitle:tips.length+" conseils"}),
    React.createElement("div",{style:{display:"flex",gap:8,marginBottom:24}},cats.map(function(c){return React.createElement(Chip,{key:c,label:c,selected:ac===c,onClick:function(){setAc(c)}});})),
    React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:16}},
      tips.map(function(t,i){
        return React.createElement(Card,{key:i,className:"scale-in"},
          React.createElement("div",{style:{display:"flex",gap:12}},
            React.createElement("span",{style:{fontSize:28,flexShrink:0}},t.icon),
            React.createElement("div",null,
              React.createElement(Badge,{small:true,color:t.cat==="Retention d'eau"?C.accent:C.warm,bg:t.cat==="Retention d'eau"?C.accent+"15":C.warm+"12"},t.cat),
              React.createElement("h4",{style:{fontSize:15,fontWeight:600,margin:"8px 0 6px"}},t.title),
              React.createElement("p",{style:{fontSize:13,color:C.textLight,lineHeight:1.6}},t.text)
            )
          )
        );
      })
    )
  );
}

/* ── PAGE: PROFILE ─────────────────────────────────────────────────────────── */
function ProfPage(p){
  var pr=p.profile;
  function u(k,v){p.setProfile(function(prev){var n=Object.assign({},prev);n[k]=v;return n;});}
  return React.createElement("div",{className:"fade-up"},
    React.createElement("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:12,marginBottom:24}},
      React.createElement("div",null,
        React.createElement("h2",{style:{fontFamily:displayFont,fontSize:28,fontWeight:600}},"\u{1F464} Mon profil"),
        React.createElement("p",{style:{color:C.textLight,marginTop:6,fontSize:15}},"Personnalise tes informations")
      ),
      React.createElement(Btn,{small:true,onClick:p.onLoadSoso,icon:React.createElement("span",null,"\u{1F338}")},"Profil Soso")
    ),
    React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))",gap:20}},
      React.createElement(Card,null,
        React.createElement("h4",{style:{fontSize:15,fontWeight:600,marginBottom:16}},"\u{1F4CB} Informations"),
        React.createElement(InpField,{label:"Prenom",value:pr.name,onChange:function(v){u("name",v)}}),
        React.createElement(InpField,{label:"Age",value:pr.age,onChange:function(v){u("age",v)},type:"number"}),
        React.createElement(InpField,{label:"Taille (cm)",value:pr.height,onChange:function(v){u("height",v)},type:"number"}),
        React.createElement(InpField,{label:"Poids actuel (kg)",value:pr.currentWeight,onChange:function(v){u("currentWeight",v)},type:"number"}),
        React.createElement(InpField,{label:"Objectif (kg)",value:pr.goalWeight,onChange:function(v){u("goalWeight",v)},type:"number"}),
        React.createElement(InpField,{label:"Activite",value:pr.activity,onChange:function(v){u("activity",v)},options:ACTIVITY_LEVELS}),
        React.createElement(InpField,{label:"Temps cuisine",value:pr.cookingTime,onChange:function(v){u("cookingTime",v)},options:["15 min","30 min","45 min","1h+"]}),
        React.createElement(InpField,{label:"Budget",value:pr.budget,onChange:function(v){u("budget",v)},options:["Economique","Moyen","Confort"]})
      ),
      React.createElement(Card,null,
        React.createElement("h4",{style:{fontSize:15,fontWeight:600,marginBottom:16}},"\u{1FA7A} Sante"),
        React.createElement(InpField,{label:"Problemes de sante",value:pr.conditions,onChange:function(v){u("conditions",v)},options:HEALTH_CONDITIONS,multi:true}),
        React.createElement(InpField,{label:"Intolerances",value:pr.intolerances,onChange:function(v){u("intolerances",v)},options:["Gluten","Lactose","Oeufs","Soja","Fruits a coque","Arachides","Poisson","Crustaces"],multi:true})
      ),
      React.createElement(Card,null,
        React.createElement("h4",{style:{fontSize:15,fontWeight:600,marginBottom:16}},"\u{1F951} Preferences"),
        React.createElement(InpField,{label:"Aliments aimes",value:(pr.likedFoods||[]).join(", "),onChange:function(v){u("likedFoods",v.split(",").map(function(s){return s.trim()}).filter(Boolean))},placeholder:"Avocat, Saumon..."}),
        React.createElement(InpField,{label:"Aliments detestes",value:(pr.dislikedFoods||[]).join(", "),onChange:function(v){u("dislikedFoods",v.split(",").map(function(s){return s.trim()}).filter(Boolean))}}),
        React.createElement(InpField,{label:"A privilegier",value:(pr.preferredFoods||[]).join(", "),onChange:function(v){u("preferredFoods",v.split(",").map(function(s){return s.trim()}).filter(Boolean))}}),
        React.createElement(InpField,{label:"A eviter",value:(pr.avoidedFoods||[]).join(", "),onChange:function(v){u("avoidedFoods",v.split(",").map(function(s){return s.trim()}).filter(Boolean))}})
      )
    )
  );
}

/* ── MAIN APP ──────────────────────────────────────────────────────────────── */
function App(){
  var _p=useState("home"),page=_p[0],setPage=_p[1];
  var _pr=useState(DEFAULT_PROFILE),pr=_pr[0],setPr=_pr[1];
  var _sv=useState(new Set()),saved=_sv[0],setSaved=_sv[1];
  var _sm=useState(null),selM=_sm[0],setSelM=_sm[1];
  var _mb=useState(false),mob=_mb[0],setMob=_mb[1];
  var _nu=useState(false),showNU=_nu[0],setShowNU=_nu[1];
  var _d=useState([]),daily=_d[0],setDaily=_d[1];

  useEffect(function(){
    function check(){setMob(window.innerWidth<768);}
    check(); window.addEventListener("resize",check);
    return function(){window.removeEventListener("resize",check);};
  },[]);

  useEffect(function(){
    var mm=matchMeals(pr);
    var picks=[], used={};
    MEAL_TIMES.forEach(function(t){
      var pool=mm.filter(function(m){return m.time===t&&!used[m.id];});
      if(pool.length){var pk=pool[Math.floor(Math.random()*pool.length)];picks.push(pk);used[pk.id]=true;}
    });
    setDaily(picks);
  },[pr]);

  var meals=matchMeals(pr);
  function toggleSave(id){setSaved(function(s){var n=new Set(s);if(n.has(id))n.delete(id);else n.add(id);return n;});}
  var swapDaily=useCallback(function(i,t,cId){
    var mm=matchMeals(pr);var a=pickRandom(mm,t,cId);
    if(a) setDaily(function(prev){var n=prev.slice();n[i]=a;return n;});
  },[pr]);
  function nav(pg){setPage(pg);setSelM(null);window.scrollTo({top:0,behavior:"smooth"});}

  return React.createElement("div",null,
    React.createElement(GS),
    React.createElement(NavBar,{active:page,onNav:nav,isMobile:mob,onNewUser:function(){setShowNU(true)}}),
    React.createElement("div",{style:{marginLeft:mob?0:220,padding:mob?"16px 16px 90px":"32px 40px",maxWidth:1100,minHeight:"100vh"}},
      page==="home"&&React.createElement(HomePage,{profile:pr,onNav:nav,meals:meals,dailyPicks:daily,onSwapDaily:swapDaily,onMealClick:function(m){setSelM(m)},saved:saved,onSave:toggleSave}),
      page==="meals"&&React.createElement(MealsPage,{meals:meals,profile:pr,onMealClick:function(m){setSelM(m)},saved:saved,onSave:toggleSave}),
      page==="generator"&&React.createElement(GenPage,{profile:pr,onMealClick:function(m){setSelM(m)}}),
      page==="dashboard"&&React.createElement(DashPage,{profile:pr,meals:meals,saved:saved}),
      page==="grocery"&&React.createElement(GrocPage,{meals:meals}),
      page==="coach"&&React.createElement(CoachPage),
      page==="profile"&&React.createElement(ProfPage,{profile:pr,setProfile:setPr,onLoadSoso:function(){setPr(Object.assign({},DEFAULT_PROFILE));setShowNU(false);setPage("home");}})
    ),
    selM&&React.createElement(MealDetail,{meal:selM,onClose:function(){setSelM(null)},saved:saved.has(selM.id),onSave:toggleSave}),
    showNU&&React.createElement(NUModal,{onClose:function(){setShowNU(false)},onCreate:function(){setPr(Object.assign({},EMPTY_PROFILE));setShowNU(false);setPage("profile");},onLoadSoso:function(){setPr(Object.assign({},DEFAULT_PROFILE));setShowNU(false);setPage("home");}})
  );
}

var root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(App));
