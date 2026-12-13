(()=>{
const selector=document.getElementById('es-language');
if(!selector)return;
const exact={
'Galerie des illustrations · 20261213.1':'Galería de ilustraciones · 20261213.1',
'Français':'Francés','Español':'Español','Idioma':'Idioma',
'Galerie de illustrations':'Galería de ilustraciones','Galerie des illustrations':'Galería de ilustraciones',
'Galerie de illustrations · 20261130.2':'Galería de ilustraciones · 20261213.1','Galerie des illustrations · 20261130.2':'Galería de ilustraciones · 20261213.1',
'Infantería d’asalto':'Infantería de asalto','Infantería d\'asalto':'Infantería de asalto',
'Infantería d’asalto (P.77)':'Infantería de asalto (p.77)','Infantería d\'asalto (P.77)':'Infantería de asalto (p.77)',
'Fusiliers motorisés':'Fusileros motorizados','Soviéticos · Fusiliers motorisés':'Soviéticos · Fusileros motorizados',
'Parachutistes':'Paracaidistas','Soviéticos · Parachutistes':'Soviéticos · Paracaidistas',
'Infantería Guerre de Continuation':'Infantería de la Guerra de Continuación','Guerre de Continuation':'Guerra de Continuación',
'Livre principal · Infanterie d’assaut':'Libro principal · Infantería de asalto','Source : organigramme':'Fuente: organigrama','Base imposée :':'Base obligatoria:','Équipe unique':'Equipo único','Assaut par vagues':'Asalto por oleadas',
'A/C Léger (T)':'AT ligero (T)','A/C Moyen (T)':'AT medio (T)','A/C Lourd (T)':'AT pesado (T)','A/C léger':'AT ligero','A/C moyen':'AT medio','A/C lourd':'AT pesado','Suppl. p.':'Suplemento p.','A coût nul':'Coste nulo','Coût nul':'Coste nulo','Seules les restrictions indiquées sont contrôlées ici.':'Solo se controlan aquí las restricciones indicadas.','Les autres contraintes divisionnaires restent à vérifier ; ce panneau ne constitue pas une validation globale.':'Las demás restricciones divisionales deben verificarse aparte; este panel no constituye una validación global.','6 profils divisionnaires · périodes et légende du livre affichées dans le catalogue.':'6 perfiles de apoyo divisional · los periodos y la leyenda del libro se muestran en el catálogo.','Con vehículos capturados bêta':'Con vehículos capturados beta',
'Chargement des listes…':'Cargando las listas…',
'Appliquer l’équilibrage prévu par la liste':'Aplicar el equilibrio previsto por la lista',
'Recrutement assisté pour':'Reclutamiento asistido para',
'Règle d’escarmouche de la Seconde Guerre mondiale créée par Studio Tomahawk':'Reglamento de escaramuzas de la Segunda Guerra Mundial creado por Studio Tomahawk',
'V for Victory — dev.20j-es · cinq photos · développement — Scénarios des deux ouvrages':'V for Victory — dev.20j-es · traducción al español en desarrollo',
'dev.20j-es · cinq photos · développement · Scénarios des deux ouvrages · à tester':'dev.20j-es · versión española en desarrollo · para probar',
'1 · Construire la force':'1 · Crear la fuerza','2 · Force constituée':'2 · Fuerza creada','3 · Contrôle et sortie':'3 · Revisión y resultados',
'Nom de votre groupement (facultatif)':'Nombre de tu fuerza (opcional)',
'Allemagne':'Alemania','États-Unis':'Estados Unidos','Royaume-Uni':'Reino Unido','URSS':'URSS','France':'Francia','Italie':'Italia','Belgique':'Bélgica','Pologne':'Polonia','Finlande':'Finlandia','Autres listes':'Otras listas',
'4 formations validées':'4 formaciones validadas','3 formations':'3 formaciones','4 formations · P.84–87':'4 formaciones · p.84–87','Infanterie p.94 · version à tester':'Infantería p.94 · versión de prueba',
'Formation et nation':'Formación y nación','Infanterie (P.74)':'Infantería (p.74)','Infanterie mécanisée (P.75)':'Infantería mecanizada (p.75)','Infanterie aéroportée (P.76)':'Infantería aerotransportada (p.76)','Infanterie d’assaut (P.77)':'Infantería de asalto (p.77)','🇺🇸 Américains · Infanterie (P.102)':'🇺🇸 Estadounidenses · Infantería (p.102)','🇺🇸 Américains · Infanterie mécanisée (P.103)':'🇺🇸 Estadounidenses · Infantería mecanizada (p.103)','Infanterie soviétique (P.94)':'Infantería soviética (p.94)','Infanterie d’assaut soviétique (P.95)':'Infantería de asalto soviética (p.95)',
'Mode':'Modo','Force libre':'Fuerza libre','Scénario 1':'Escenario 1','Budget ★':'Presupuesto ★','1 · Formation':'1 · Formación','2 · Renforts':'2 · Refuerzos','3 · Appuis':'3 · Apoyos','4 · Conversions':'4 · Conversiones','5 · Expérience':'5 · Experiencia','6 · Supports':'6 · Apoyos',
'Les figurines colorées représentent les effectifs de base. Les cases en pointillés sont les emplacements optionnels. Les renforts ajoutés deviennent rouges. Les pictogrammes sont volontairement simplifiés. Officier rouge, sous-officiers blancs à barre rouge. Le Groupe 3 optionnel est visible ci-dessous.':'Las miniaturas coloreadas representan los efectivos básicos. Las casillas punteadas indican puestos opcionales. Los refuerzos añadidos aparecen en rojo. Los pictogramas son esquemáticos. Oficial en rojo; suboficiales blancos con franja roja. El Grupo 3 opcional aparece más abajo.',
'Option de section · p.95':'Opción de sección · p.95','Assaut antichar pour toutes les équipes des groupes (ne concerne pas les Supports divisionnaires).':'Asalto antitanque para todos los equipos de los grupos (no se aplica a los apoyos divisionales).','Ajouter · 1 ★':'Añadir · 1 ★',
'Source : organigramme de l’infanterie allemande, p. 74. Les conversions actives sont accessibles dans l’onglet 4 ; certaines options restent à compléter.':'Fuente: organigrama de la infantería alemana, p. 74. Las conversiones activas están en la pestaña 4; aún quedan opciones por completar.',
'Achetez un lot de 3 figurines, puis affectez-les aux places grises disponibles : FSL dans l’infanterie ou SERV. dans les équipes d’Appui. Un servant ne reçoit aucune arme individuelle supposée.':'Compra un lote de 3 miniaturas y asígnalas a los puestos grises disponibles: FSL en infantería o SERV. en los equipos de apoyo. No se presupone que los servidores tengan un arma individual.',
'Type de lot (1 ★)':'Tipo de lote (1 ★)','3 FSL':'3 FSL','1 MG42 (LMG)':'1 MG42 (LMG)','Acheter 3 figurines · 1 ★':'Comprar 3 miniaturas · 1 ★','Retirer un lot':'Retirar un lote',
'Règle de travail validée p.77 : achetez 3 FSL, puis dans Conversions retirez 1 FSL pour convertir jusqu’à 2 FSL en FA. Les cases FA n’acceptent que des FA convertis. Interprétation validée par l’utilisateur ; confirmation officielle non encore reçue.':'Criterio de trabajo aprobado para la p.77: compra 3 FSL y, en Conversiones, retira 1 FSL para convertir hasta 2 FSL en FA. Los puestos FA solo admiten FA convertidos. Interpretación aprobada por el usuario; pendiente de confirmación oficial.',
'Un achat non entièrement affecté reste payé. Les figurines non placées sont comptées séparément.':'La compra se paga aunque no se asignen todas las miniaturas. Las miniaturas sin asignar se cuentan por separado.',
'Tous':'Todos','Armes collectives':'Armas colectivas','Canons':'Cañones','Spécialistes':'Especialistas','Plafonds · p.74':'Límites · p.74','Pak 38 : 1 ★ · Pak 40 : 3 ★ · maximum 2 canons A/C au total (p.74).':'Pak 38: 1 ★ · Pak 40: 3 ★ · máximo de 2 cañones antitanque en total (p.74).','Conversions · p.74':'Conversiones · p.74','Équipement et options (p.74)':'Equipo y opciones (p.74)','Pour 1 FSL retiré : jusqu’à':'Por cada FSL retirado: hasta','2 FSL → PM':'2 FSL → subfusil','2 Panzerfaust':'2 Panzerfaust','(maximum 4 par force).':'(máximo 4 por fuerza).','PM → FSL':'Subfusil → FSL',': gratuit.':': gratis.','Bilan des transformations':'Resumen de conversiones','Choisir les figurines et leurs équipements':'Selecciona las miniaturas y su equipo','Annuler toutes les conversions':'Anular todas las conversiones',
'Expérience — Infanterie allemande, p. 74 (GER008).':'Experiencia — Infantería alemana, p. 74 (GER008).','Choisir le statut de la formation. Élite : +3 ★ pour les groupes de base et équipes d’Appui, hors supports divisionnaires. Recrue : le Groupe 3 est gratuit s’il est recruté. Leurs effets sur les jets de combat ne sont pas simulés ici.':'Elige la categoría de experiencia de la formación. Élite: +3 ★ para los grupos básicos y equipos de apoyo, sin incluir los apoyos divisionales. Recluta: el Grupo 3 es gratis si se recluta. Aquí no se simulan sus efectos en las tiradas de combate.',
'Standard':'Estándar','Aucune option supplémentaire':'Sin opción adicional','Élite':'Élite','+3 ★ pour la force concernée':'+3 ★ para esta fuerza','Recrue':'Recluta','Groupe 3 gratuit s’il est acheté':'El Grupo 3 es gratis si se compra','Une seule catégorie d’expérience est choisie pour cette formation. Les profils en jeu ne sont pas modifiés ici.':'Para esta formación se elige una sola categoría de experiencia. Los perfiles de juego no se modifican aquí.',
'Support américain · p.102 / FAQ v2.5':'Apoyo estadounidense · p.102 / FAQ v2.5','Après composition normale et réussite du D12 : 1 ★ supplémentaire réservée aux achats ou options de véhicules. Aucune autre dépense autorisée avec ce bonus.':'Tras completar la composición normal y superar la tirada de D12: 1 ★ adicional reservada para comprar vehículos o sus opciones. Este bono no puede gastarse en otra cosa.','Réussite du D12 obtenue : activer 1 ★ pour véhicules seulement':'D12 superado: activar 1 ★ solo para vehículos','33 profils divisionnaires — caractéristiques, équipements et coût.':'33 perfiles de apoyo divisional: características, equipo y coste.','Ouvrir le catalogue des véhicules ↗':'Abrir el catálogo de vehículos ↗',
'Base imposée : commandement + groupes 1 et 2. La composition réelle est conservée en liste détaillée ; les choix s’effectuent dans les onglets à gauche.':'Base obligatoria: mando + grupos 1 y 2. La composición completa se conserva en una lista detallada; las opciones se eligen en las pestañas de la izquierda.','Supports divisionnaires retenus':'Apoyos divisionales seleccionados','Inventaire':'Inventario','Exporter JSON':'Exportar JSON','Importer JSON':'Importar JSON','Imprimer organigramme':'Imprimir organigrama','Imprimer liste':'Imprimir lista','Version en cours de développement — merci de signaler toute erreur ou incohérence.':'Versión en desarrollo; comunica cualquier error o incoherencia.',
'Catalogue des supports divisionnaires · 1944–1945':'Catálogo de apoyos divisionales · 1944–1945','Supports divisionnaires allemands':'Apoyos divisionales alemanes','Choisir une catégorie, consulter une fiche puis ajouter le véhicule à la force. Les achats apparaissent dans la composition centrale.':'Elige una categoría, consulta una ficha y añade el vehículo a la fuerza. Las compras aparecen en la composición central.','Fermer ✕':'Cerrar ✕','Rechercher':'Buscar','Choisir.':'Elegir.','Formations à venir':'Próximamente','Source : organigramme de l’infanterie allemande, p. 74. Les conversions actives sont accessibles dans l’onglet 4 ; certaines options restent à compléter.':'Fuente: organigrama de la infantería alemana, p. 74. Las conversiones activas están en la pestaña 4; aún quedan opciones por completar.','Une seule catégorie d’expérience est choisie pour cette formation. Les profils en jeu ne sont pas modifiés ici.':'Para esta formación se elige una sola categoría de experiencia. Los perfiles de juego no se modifican aquí.','Les figurines':'Las miniaturas','les figurines':'las miniaturas','effectifs de base':'efectivos básicos','de base':'básicos','groupe de base':'grupo básico','groupes de base':'grupos básicos','Infanterie motorisée':'Infantería motorizada','Infanterie mécanisée':'Infantería mecanizada','Infanterie aéroportée':'Infantería aerotransportada','Infanterie française':'Infantería francesa','figurines de base':'miniaturas básicas','figures de base':'miniaturas básicas','trois camions inclus':'tres camiones incluidos','trois FSL':'tres FSL','une LMG':'una LMG','une figurine':'una miniatura','un camion':'un camión','plusieurs groupes':'varios grupos','groupes de base':'grupos básicos','camion inclus':'camión incluido','camions inclus':'camiones incluidos','pour les':'para los','pour la':'para la','avant l’assaut':'antes del asalto','pendant sa résolution':'durante su resolución','tir d’opportunité':'fuego de oportunidad','jusqu’au bout':'hasta el final','réussite automatique':'éxito automático','extension':'suplemento','extension':'suplemento','Aucune figurine présente.':'No hay miniaturas.','Budget insuffisant':'Presupuesto insuficiente','Ajouter':'Añadir','Retirer':'Retirar','Dans la force :':'En la fuerza:','Composition actuelle :':'Composición actual:','Effectif':'Efectivos','Renforts':'Refuerzos','Appuis':'Apoyos','Supports':'Apoyos','Formation':'Formación','Expérience':'Experiencia','Scénario interdit':'No permitido en este escenario','Attention :':'Atención:','Interdiction / dépassement :':'Prohibición / exceso:','Vérification incomplète :':'Verificación incompleta:','Aucune figurine restante':'No quedan miniaturas','Sans affectation':'Sin asignar','Affecté':'Asignado','reste':'queda','Reste :':'Restante:','Budget :':'Presupuesto:','Dépensé :':'Gastado:','Appui':'Apoyo','Choisir':'Elegir','Non recruté':'No reclutado','Inclus':'Incluido','Gratuit':'Gratis','Coût':'Coste','Étoiles':'Estrellas','Étoile':'Estrella','Organigramme':'Organigrama','Règles spéciales':'Reglas especiales','Résumé':'Resumen','Total':'Total','Option':'Opción','Options':'Opciones','Achat':'Compra','Achats':'Compras','Équipement':'Equipo','Véhicule':'Vehículo','Véhicules':'Vehículos','Infanterie':'Infantería','Livre':'Libro','Source':'Fuente','vagues':'oleadas','unique':'único','imposée':'obligatoria','coaxiale':'coaxial','plafond':'límite','Camion':'Camión','légende':'leyenda','affichées':'se muestran','Commandement':'Mando','Groupe':'Grupo','Groupes':'Grupos','Équipe':'Equipo','Équipes':'Equipos','Figurine':'Miniatura','Figurines':'Miniaturas','Unité':'Unidad','Unités':'Unidades','Troupe':'Tropa','Servant':'Servidor','Officier':'Oficial','Chef':'Jefe','Arme':'Arma','Armes':'Armas','Fusil':'Fusil','Mitrailleuse':'Ametralladora','Canon antichar':'Cañón antitanque','Mortier':'Mortero','Fusil antichar':'Fusil antitanque','Carte':'Carta','Cartes':'Cartas','Scénario':'Escenario','Terrain':'Terreno','Déploiement':'Despliegue','Objectif':'Objetivo','Objectifs':'Objetivos','Soutien':'Apoyo','Résultat':'Resultado','Résultats':'Resultados','validée':'validada','validé':'validado','optionnel':'opcional','optionnelle':'opcional','maximum':'máximo','minimum':'mínimo','gratuit':'gratis','gratuite':'gratis','inclus':'incluido','incluse':'incluida','Choisir':'Elegir','Ajouter':'Añadir','Retirer':'Retirar','annuler':'anular','Annuler':'Anular','acheter':'comprar','Acheter':'Comprar','acheté':'comprado','achetée':'comprada','convertir':'convertir','conversion':'conversión','Conversion':'Conversión','Conversions':'Conversiones','depuis':'desde','pour':'para','avec':'con','sans':'sin','ou':'o','et':'y','de':'de','du':'del','des':'de','la':'la','le':'el','les':'los','une':'una','un':'un','par':'por','à':'a','sur':'sobre','dans':'en','non':'no','Oui':'Sí','Non':'No','activé':'activado','désactivé':'desactivado','Disponible':'Disponible','Indisponible':'No disponible','invalide':'no válido','restant':'restante','restante':'restante','restants':'restantes','restantes':'restantes','présent':'presente','présente':'presente','présents':'presentes','présentes':'presentes','dépensé':'gastado','dépensée':'gastada','sélectionné':'seleccionado','sélectionnée':'seleccionada','sélectionnés':'seleccionados','sélectionnées':'seleccionadas','obligatoire':'obligatorio','facultatif':'opcional','facultative':'opcional','actif':'activo','active':'activa','gratuitement':'gratis','Aucun':'Ningún','Aucune':'Ninguna','aucun':'ningún','aucune':'ninguna','Erreur':'Error','Import':'Importar','Export':'Exportar','Imprimer':'Imprimir','Impression':'Impresión','Liste':'Lista','Nom':'Nombre','Page':'Página','Catégorie':'Categoría','Catégories':'Categorías','Choix':'Selección','Statut':'Estado','Expérience':'Experiencia','État':'Estado','Étoiles':'Estrellas','p.':'p.','FAQ':'FAQ','GER':'GER','USA':'USA','UK':'UK','SOV':'SOV','PS':'PS',
"Obusier moyen":"Obús medio","Résistants & Partisans":"Resistencia y partisanos",
"Résistants · Europe de l’Ouest":"Resistencia · Europa occidental",
"Partisans · Europe de l’Est":"Partisanos · Europa oriental",
"Infanterie d’assaut (P.77)":"Infantería de asalto (p.77)",
"Infanterie d'assaut (P.77)":"Infantería de asalto (p.77)",
"Infanterie d’assaut soviétique (P.95)":"Infantería de asalto soviética (p.95)",
"Infanterie d'assaut soviétique (P.95)":"Infantería de asalto soviética (p.95)",
"Infantería d’assalto (P.77)":"Infantería de asalto (p.77)",
"Infantería d'assalto (P.77)":"Infantería de asalto (p.77)",
"Infantería d’assalto soviética (P.95)":"Infantería de asalto soviética (p.95)",
"Infantería d'assalto soviética (P.95)":"Infantería de asalto soviética (p.95)",
"Commissaires politiques":"Comisarios políticos",
"Commissaire politique":"Comisario político",
"Commissaire politique (0 ★)":"Comisario político (0 ★)",
"Commissaire politique (+1 ★)":"Comisario político (+1 ★)",
"Commissaire politique facultatif p.93":"Comisario político opcional, p. 93",
"Commissaire politique · pistolet":"Comisario político · pistola",
"Deux emplacements facultatifs : 0 ★ pour un commissaire, 1 ★ au total pour deux.":"Dos puestos opcionales: 0 ★ por un comisario; 1 ★ en total por dos.",
"2 FSL → PM":"2 FSL → SMG",
"PM → FSL":"SMG → FSL",
"P.M":"SMG",
"Subfusil":"SMG",
"Subfusiles":"SMG",
"FM (DP)":"LMG (DP)",
"FM (Dp)":"LMG (DP)",
"FM (Bren)":"LMG (Bren)",
"FM (BAR)":"LMG (BAR)",
"FM (MG42)":"LMG (MG42)",
"FM 24/29":"LMG 24/29",
"LF":"Lanzallamas",
"Lance-flammes":"Lanzallamas",
"Lance-flammes allemande":"Equipo alemán de lanzallamas",
"Mortier moyen (Mo.M)":"Mortero medio (Mo. Medio)",
"Mortier moyen (Mo. M)":"Mortero medio (Mo. Medio)",
"Mortier moyen":"Mortero medio",
"Mo.M":"Mo. Medio",
"Mo. M":"Mo. Medio",
"Équipe AT":"Equipo AT",
"Equipe AT":"Equipo AT",
"Équipe antichar":"Equipo antitanque",
"Equipe antichar":"Equipo antitanque",
"Blindage":"Blindaje",
"Roues":"Ruedas",
"Semi-chenilles":"Semiorugas",
"Chenilles":"Orugas",
"Roulement":"Tipo de tracción",
"Reconnaissance":"Reconocimiento",
"Transports":"Transportes",
"Blindés de combat":"Blindados de combate",
"Artillerie mobile":"Artillería móvil",
"Autres":"Otros",
"Modèle":"Modelo",
"Catégorie":"Categoría",
"Coût":"Coste",
"Options":"Opciones",
"Véhicules":"Vehículos",
"Capacité de transport":"Capacidad de transporte",
"Capacité de transport :":"Capacidad de transporte:",
"Budget après achat":"Presupuesto después de la compra",
"Budget après achat :":"Presupuesto después de la compra:",
"Aucune arme de base indiquée":"Sin armamento básico indicado",
"Armes :":"Armas:",
"HMG (P) avant":"HMG (P) frontal",
"FM (P) avant":"LMG (P) frontal",
"Pictogramme roues (version chenilles non déterminée)":"Icono de ruedas (versión de orugas no determinada)",
"Interdit dans ce scénario":"Prohibido en este escenario",
"Plafond de 3 véhicules gratuits atteint":"Límite de 3 vehículos gratuitos alcanzado",
"Achat impossible (budget insuffisant)":"Compra imposible (presupuesto insuficiente)",
"plafond gratuit atteint":"límite de vehículos gratuitos alcanzado",
"achat impossible (budget insuffisant)":"compra imposible (presupuesto insuficiente)",
"Ajouter un autre":"Añadir otro",
"Retirer un exemplaire":"Retirar un ejemplar",
"Fermer ✕":"Cerrar ✕",
"Catégories de véhicules":"Categorías de vehículos",
"Modèle, désignation…":"Modelo, designación…",
"Déjà dépensé":"Ya gastado",
"Disponible":"Disponible",
"véhicule(s) retenu(s)":"vehículo(s) seleccionado(s)",
"Livre principal":"Libro principal",
"Livre principal / Pologne–Sicile":"Libro principal / Polonia–Sicilia",
"De la Pologne à la Sicile":"De Polonia a Sicilia",
"Scénarios complémentaires":"Escenarios complementarios",
"Scénarios complémentaires · Cédric Elchacal":"Escenarios complementarios · Cédric Elchacal",
"Première rencontre":"Primer encuentro",
"Chaque objectif compte":"Cada objetivo cuenta",
"Question d’équilibre":"Cuestión de equilibrio",
"Une question d’équilibre":"Una cuestión de equilibrio",
"Faubourgs":"Arrabales",
"Les faubourgs":"Los arrabales",
"La croisée de chemins":"El cruce de caminos",
"La croisée des chemins":"El cruce de caminos",
"chemin de l’enfer":"camino del infierno",
"lignes bougent":"líneas se mueven",
"Échappatoire":"Escapatoria",
"La tenaille":"La tenaza",
"Il faut tenir":"Hay que resistir",
"Mieux vaut un bon plan":"Mejor un buen plan",
"Les cartes vont parler...":"Las cartas hablarán...",
"cartes vont parler...":"cartas hablarán...",
"Face au chaos":"Frente al caos",
"Face à face":"Cara a cara",
"Récupération":"Recuperación",
"Points d’intérêt":"Puntos de interés",
"Puntos d’intérêt":"Puntos de interés",
"Les lignes bougent":"Las líneas se mueven",
"Los lignes bougent":"Las líneas se mueven",
"Face a face":"Cara a cara",
"Los faubourgs":"Los arrabales",
};
Object.assign(exact,{
  '6 · Supports':'6 · Apoyos divisionales',
  '← Accueil des builders':'← Inicio de los constructores',
  'Retour à l’accueil des différents builders':'Volver a la página de los constructores',
  '1944–45 / Polonia–Sicile':'1944–45 / Polonia–Sicilia',
  'Sicile':'Sicilia',
'5 · Expérience & équipement':'5 · Experiencia y equipo','Aucun support divisionnaire sélectionné.':'No se ha seleccionado ningún apoyo divisional.','Budget du scénario ★':'Presupuesto del escenario ★','Canons nationaux et capturés : ':'Cañones nacionales y capturados: ',
'0–1 canon A/C léger à 1 ★.':'0–1 cañón antitanque ligero por 1 ★.','0–4 achats à 1 ★ : trois FSL OU une LMG par achat. Une LMG ne peut remplir qu’un emplacement LMG ; les FSL remplissent les places FSL ou de servant, ou paient les appuis ◆ depuis la réserve.':'De 0 a 4 compras por 1 ★: tres FSL o una LMG por compra. Una LMG solo puede ocupar un puesto LMG; los FSL ocupan puestos FSL o de servidor, o se usan para pagar apoyos ◆ desde la reserva.',
'0–4 lots à 1 ★ : trois FSL':'De 0 a 4 lotes por 1 ★: tres FSL','0–4 lots à 1 ★ : trois FSL par lot. Affectez-les aux emplacements pâles ou utilisez-les pour payer les appuis ◆. Un renfort ajouté à une moto la transforme en side-car.':'De 0 a 4 lotes por 1 ★: tres FSL por lote. Asígnalos a los puestos grises o úsalos para pagar apoyos ◆. Un refuerzo añadido a una motocicleta la convierte en sidecar.',
'0–4 lots à 1 ★ : trois FSL à répartir dans les cases pâles compatibles.':'De 0 a 4 lotes por 1 ★: reparte tres FSL por lote entre los puestos grises compatibles.','0–4 lots à 1 ★ : trois FSL à répartir dans les places pâles.':'De 0 a 4 lotes por 1 ★: reparte tres FSL por lote entre los puestos grises.',
'16 profils divisionnaires · p.28–29. Les trois AS/42 sont des profils distincts : MMG, canon A/C ultra-léger ou autocanon.':'16 perfiles de apoyo divisional · p.28–29. Los tres AS/42 son perfiles distintos: MMG, cañón antitanque ultraligero o cañón automático.','25 mm : 0–2 équipes, ◆ chacune. 47 mm : 0–1 équipe, 1 ★. Plafonds distincts.':'25 mm: de 0 a 2 equipos, ◆ cada uno. 47 mm: de 0 a 1 equipo, 1 ★. Límites independientes.','25 mm : 0–2 équipes, ◆ chacune. 47 mm : 0–2 équipes, 1 ★ chacune. Plafonds distincts.':'25 mm: de 0 a 2 equipos, ◆ cada uno. 47 mm: de 0 a 2 equipos, 1 ★ cada uno. Límites independientes.','25 profils divisionnaires · p.18–20. Périodes indiquées sur les fiches selon les barres imprimées.':'25 perfiles de apoyo divisional · p.18–20. Los periodos se indican en cada ficha según las barras impresas.',
'Chaque retrait finance jusqu’à deux FSL → PM, sans plafond de financeurs. PM → FSL gratuit. Les achats ◆ exigent deux retraits distincts chacun.':'Cada retirada permite convertir hasta dos FSL en subfusiles. No hay límite de retiradas financiadoras. Subfusil → FSL gratis. Cada compra ◆ requiere dos retiradas distintas.',
'De la Pologne à la Sicile · ':'De Polonia a Sicilia · ','De la Pologne à la Sicile · 1939–1943':'De Polonia a Sicilia · 1939–1943','De la Pologne à la Sicile · France 1939–1940':'De Polonia a Sicilia · Francia 1939–1940','De la Pologne à la Sicile · Royaume d’Italie 1940–1943':'De Polonia a Sicilia · Reino de Italia 1940–1943','De la Pologne à la Sicile · Soviétiques':'De Polonia a Sicilia · Soviéticos','De la Pologne à la Sicile · p.':'De Polonia a Sicilia · p.','De la Pologne à la Sicile · p.13 et ':'De Polonia a Sicilia · p.13 y ',
'Deux retraits maximum pour les PM, chacun permettant jusqu’à deux FSL → PM. Les appuis ◆ coûtent deux retraits distincts chacun. Un retrait ne finance qu’un seul usage.':'Se permiten como máximo dos retiradas para convertir FSL en subfusiles; cada una permite hasta dos conversiones. Cada apoyo ◆ cuesta dos retiradas distintas. Una retirada solo puede financiar un uso.',
'Deux retraits maximum pour les PM, chacun permettant jusqu’à deux FSL → PM. Les appuis ◆ nécessitent deux retraits chacun, distincts des conversions. Choisissez les figurines ici ou utilisez les renforts en réserve dans Équipement.':'Se permiten como máximo dos retiradas para convertir FSL en subfusiles; cada una permite hasta dos conversiones. Cada apoyo ◆ requiere dos retiradas distintas, separadas de las conversiones. Elige aquí las miniaturas o usa los refuerzos de reserva en Equipo.',
'Dragons portés 1939–1940 : 19 figurines de base. Groupe 3 optionnel de 7 figurines à 3 ★. Mécanisée : les équipes peuvent débarquer en résolvant un assaut. Jusqu’au bout : D8 avant l’assaut pour être considéré Élite pendant sa résolution.':'Dragones motorizados 1939–1940: 19 miniaturas básicas. Grupo 3 opcional de 7 miniaturas por 3 ★. Mecanizada: los equipos pueden desmontar al resolver un asalto. Hasta el final: tira 1D8 antes del asalto para contar como Élite durante su resolución.',
'Extension p.5–6. Cette liste peut également représenter Vichy 1940–1942 et les FFL. LMG : FM 24/29 ou Chauchat ; Mo.P : lance-grenades VB 1940.':'Suplemento, p.5–6. Esta lista también puede representar a Vichy entre 1940 y 1942 y a las FFL. LMG: FM 24/29 o Chauchat; Mo.P: lanzagranadas VB 1940.',
'Infanterie française 1939–1940 : 20 figurines de base. Groupe 3 de 7 figurines à 3 ★, gratuit en Recrue. Sur la défensive : test D8 une fois par tour pour ignorer le modificateur de tir d’opportunité. Jusqu’au bout : test D8 avant l’assaut pour être considéré Élite pendant sa résolution.':'Infantería francesa 1939–1940: 20 miniaturas básicas. Grupo 3 de 7 miniaturas por 3 ★, gratis con experiencia Recluta. A la defensiva: una vez por turno, tira 1D8 para ignorar el modificador de fuego de oportunidad. Hasta el final: tira 1D8 antes del asalto para contar como Élite durante su resolución.',
'Infanterie motorisée 1939–1940 : 20 figurines de base et trois camions inclus. Groupe 3 : 7 figurines et un camion, 3 ★, gratuit en Recrue. Mécanisée : les équipes peuvent débarquer en résolvant un assaut. Jusqu’au bout : test D8 avant l’assaut pour être considéré Élite pendant sa résolution.':'Infantería motorizada 1939–1940: 20 miniaturas básicas y tres camiones incluidos. Grupo 3: 7 miniaturas y un camión, 3 ★, gratis con experiencia Recluta. Mecanizada: los equipos pueden desmontar al resolver un asalto. Hasta el final: tira 1D8 antes del asalto para contar como Élite durante su resolución.',
'Première rencontre (p.110) : 2 ★ moins 1 ★ d’équilibrage (p.':'Primer encuentro (p.110): 2 ★ menos 1 ★ de ajuste (p.','Période incompatible':'Periodo incompatible','Recrue : Groupe 3 gratuit ; les autres groupes supplémentaires restent à leur coût.':'Recluta: el Grupo 3 es gratis; los demás grupos adicionales conservan su coste.','Recrue : Groupe 3 gratuit. Le groupe de commandos reste Élite et coûte 3 ★.':'Recluta: el Grupo 3 es gratis. El grupo de comandos sigue siendo Élite y cuesta 3 ★.','Recrue : Groupe 3 gratuit. Pas de passage permanent en Élite. Troupes coloniales : premier support divisionnaire à +1 ★.':'Recluta: el Grupo 3 es gratis. No se convierte permanentemente en Élite. Tropas coloniales: el primer apoyo divisional cuesta +1 ★.','Recrue : le Groupe 3 est gratuit. L’option Troupes coloniales donne une réussite automatique à Jusqu’au bout ; le premier support divisionnaire coûte une étoile de plus.':'Recluta: el Grupo 3 es gratis. La opción de Tropas coloniales permite superar automáticamente Hasta el final; el primer apoyo divisional cuesta una estrella adicional.','Recrue : le Groupe 3 et son camion sont gratuits. Pas d’option Élite permanente ni de troupes coloniales dans cette liste.':'Recluta: el Grupo 3 y su camión son gratis. Esta lista no permite elegir Élite permanente ni Tropas coloniales.',
'Supports des Résistants et Partisans · p.108':'Apoyos de la Resistencia y los partisanos · p.108','Supports français · extension p.10–11':'Apoyos franceses · suplemento, p.10–11','Supports soviétiques · extension p.46–47':'Apoyos soviéticos · suplemento, p.46–47','Surcoût unique de 1 ★ si au moins un support divisionnaire est recruté.':'Sobrecoste único de 1 ★ si se recluta al menos un apoyo divisional.','Un retrait finance jusqu’à deux FSL → PM. Deux retraits distincts financent une conversion FSL → LMG dans un groupe ; maximum deux LMG pour la force entière. PM → FSL gratuit.':'Una retirada permite convertir hasta dos FSL en subfusiles. Dos retiradas distintas permiten convertir FSL en LMG dentro de un grupo; máximo dos LMG para toda la fuerza. Subfusil → FSL gratis.',
'Élite : +3 ★ pour les groupes de base et équipes d’Appui, hors supports divisionnaires. Pas d’option Recrue ni Troupes coloniales dans cette liste.':'Élite: +3 ★ para los grupos básicos y equipos de apoyo, sin incluir los apoyos divisionales. Esta lista no permite elegir Recluta ni Tropas coloniales.','Élite : +3 ★ pour les groupes de base et équipes d’appui, hors supports divisionnaires. ':'Élite: +3 ★ para los grupos básicos y equipos de apoyo, sin incluir los apoyos divisionales. ','Élite : +3 ★ pour les groupes et appuis, hors supports divisionnaires.':'Élite: +3 ★ para los grupos y apoyos, sin incluir los apoyos divisionales.',
'Attention : le passage au mode scénario va effacer la composition actuelle (achats, renforts, conversions et expérience). Confirmez-vous ?':'Atención: al cambiar al modo escenario se borrará la composición actual (compras, refuerzos, conversiones y experiencia). ¿Continuar?','Aucune figurine de renfort disponible. Achetez un lot ou libérez une affectation.':'No hay miniaturas de refuerzo disponibles. Compra un lote o libera una asignación.','Achetez un lot de trois FSL ou libérez une figurine de réserve.':'Compra un lote de tres FSL o libera una miniatura de la reserva.','Achetez un lot de trois FSL ou libérez une figurine.':'Compra un lote de tres FSL o libera una miniatura.','Budget insuffisant pour cette option d’expérience.':'Presupuesto insuficiente para esta opción de experiencia.','Budget invalide : indiquez un nombre entier de 0 à 99 ★.':'Presupuesto no válido: introduce un número entero de 0 a 99 ★.','Cette organisation n’est pas proposée dans le cadre1943. Revenez aux listes des ouvrages pour la sélectionner.':'Esta organización no está disponible en el marco de 1943. Vuelve a las listas de los libros para seleccionarla.','Changer de scénario efface les achats, renforts, conversions et expérience de la composition actuelle. Continuer ?':'Al cambiar de escenario se borrarán las compras, los refuerzos, las conversiones y la experiencia de la composición actual. ¿Continuar?','Choix impossible : le retour au mode libre dépasserait son budget de ':'Selección imposible: al volver al modo libre se superaría el presupuesto en ','Composition 1943 importée.':'Composición de 1943 importada.','Composition avec appuis capturés importée.':'Composición con apoyos capturados importada.','Composition avec véhicules de prise importée.':'Composición con vehículos capturados importada.','Composition du scénario importée.':'Composición del escenario importada.','Composition importée.':'Composición importada.','Import refusé : ':'Importación rechazada: ','Le scénario 1 n’est pas configuré pour les Britanniques dans ce pilote.':'El escenario 1 no está configurado para los británicos en esta versión piloto.','Modifier le rôle ou le format remet la composition à zéro. Continuer ?':'Cambiar el papel o el formato reinicia la composición. ¿Continuar?','Retirez d’abord la troisième équipe rattachée à ce groupe.':'Retira primero el tercer equipo asignado a este grupo.','Retirez d’abord le Groupe 4 et les équipes optionnelles rattachées au Groupe 3.':'Retira primero el Grupo 4 y los equipos opcionales asignados al Grupo 3.','Retirez d’abord le Groupe 4 ou les équipes optionnelles rattachées.':'Retira primero el Grupo 4 o los equipos opcionales asignados.','Retirez d’abord le recrutement qui en dépend.':'Retira primero el reclutamiento del que depende.','Retirez les achats qui dépassent votre budget libre avant de changer de mode.':'Retira las compras que superen tu presupuesto libre antes de cambiar de modo.','Retirez les appuis capturés avant de revenir à Standard. Votre composition est conservée.':'Retira los apoyos capturados antes de volver a Estándar. Se conservará tu composición.','Retirez les supports empruntés à l’autre ouvrage avant de revenir aux listes des ouvrages. Votre composition est conservée.':'Retira los apoyos tomados del otro libro antes de volver a las listas de los libros. Se conservará tu composición.','Retirez les véhicules de prise avant de revenir au catalogue Standard. Votre composition est conservée.':'Retira los vehículos capturados antes de volver al catálogo Estándar. Se conservará tu composición.','Sauvegarde française importée.':'Partida guardada francesa importada.','Une même équipe ne peut pas recevoir deux Jeeps Commandos.':'Un mismo equipo no puede recibir dos Jeeps de los comandos.',
'<h3>Disponibilité des supports</h3>':'<h3>Disponibilidad de los apoyos</h3>','<h3>Équipement</h3><label>':'<h3>Equipo</h3><label>','Aucune période commune avec les supports déjà choisis':'No hay ningún periodo compatible con los apoyos ya elegidos','Limite du scénario atteinte':'Se ha alcanzado el límite del escenario','Option d’armement non documentée pour cette prise':'Opción de armamento no documentada para este vehículo capturado',
'Formations à venir':'Próximamente','Source : organigramme de l’infanterie allemande, p. 74. Les conversions actives sont accessibles dans l’onglet 4 ; certaines options restent à compléter.':'Fuente: organigrama de la infantería alemana, p. 74. Las conversiones activas están en la pestaña 4; aún quedan opciones por completar.','Une seule catégorie d’expérience est choisie pour cette formation. Les profils en jeu ne sont pas modifiés ici.':'Para esta formación se elige una sola categoría de experiencia. Los perfiles de juego no se modifican aquí.','Les figurines':'Las miniaturas','les figurines':'las miniaturas','effectifs de base':'efectivos básicos','de base':'básicos','groupe de base':'grupo básico','groupes de base':'grupos básicos','Infanterie motorisée':'Infantería motorizada','Infanterie mécanisée':'Infantería mecanizada','Infanterie aéroportée':'Infantería aerotransportada','Infanterie française':'Infantería francesa','figurines de base':'miniaturas básicas','figures de base':'miniaturas básicas','trois camions inclus':'tres camiones incluidos','trois FSL':'tres FSL','une LMG':'una LMG','une figurine':'una miniatura','un camion':'un camión','plusieurs groupes':'varios grupos','groupes de base':'grupos básicos','camion inclus':'camión incluido','camions inclus':'camiones incluidos','pour les':'para los','pour la':'para la','avant l’assaut':'antes del asalto','pendant sa résolution':'durante su resolución','tir d’opportunité':'fuego de oportunidad','jusqu’au bout':'hasta el final','réussite automatique':'éxito automático','extension':'suplemento','extension':'suplemento','Visuel à intégrer':'Ilustración pendiente','Visuel à venir':'Ilustración pendiente','Visuel soviétique non fourni':'Ilustración soviética no disponible','Illustration américaine non encore fournie':'Ilustración estadounidense aún no disponible','Visuel non fourni':'Ilustración no disponible','Visuel britannique à venir':'Ilustración británica próximamente',
'Changer de formation effacera la composition en cours. Confirmez-vous ?':'Cambiar de formación borrará la composición actual. ¿Continuar?',
'cette':'esta','ce':'este','ces':'estos','option':'opción','options':'opciones','colorée':'coloreada','colorées':'coloreadas','représente':'representa','représentent':'representan','effectif':'efectivo','effectifs':'efectivos','base':'base','basiques':'básicos','figurine':'miniatura','figurines':'miniaturas','figurine(s)':'miniatura(s)','équipe':'equipo','équipes':'equipos','groupe':'grupo','groupes':'grupos','armée':'ejército','force':'fuerza','forces':'fuerzas','unité':'unidad','unités':'unidades','coût':'coste','coûts':'costes','compte':'cuenta','compter':'contar','dépense':'gasto','dépenses':'gastos','lance':'tira','lancer':'tirar','jet':'tirada','jets':'tiradas','tir':'disparo','feu':'fuego','mouvement':'movimiento','assaut':'asalto','défense':'defensa','moral':'moral','attaque':'ataque','période':'periodo','périodes':'periodos','véhicule':'vehículo','véhicules':'vehículos','motorisée':'motorizada','motorisé':'motorizado','mécanisée':'mecanizada','mécanisé':'mecanizado','aéroportée':'aerotransportada','française':'francesa','allemande':'alemana','italienne':'italiana','soviétique':'soviética','américaine':'estadounidense','britannique':'británica','capturé':'capturado','capturée':'capturada','capturés':'capturados','capturées':'capturadas','choisi':'elegido','choisie':'elegida','choisis':'elegidos','choisies':'elegidas','déjà':'ya','actuel':'actual','actuelle':'actual','actuels':'actuales','actuelles':'actuales','supplémentaire':'adicional','supplémentaires':'adicionales','obtenu':'obtenido','obtenue':'obtenida','réussi':'superado','réussite':'éxito','indiqué':'indicado','indiquée':'indicada','chaque':'cada','selon':'según','reste':'queda','restent':'quedan','restera':'seguirá','retiré':'retirado','retirée':'retirada','retirés':'retirados','retirées':'retiradas','libre':'libre','libérer':'liberar','affecter':'asignar','affectation':'asignación','pâle':'gris claro','pâles':'grises claras','gris':'gris','rouge':'rojo','rouges':'rojos','blanc':'blanco','blanche':'blanca','complet':'completo','complète':'completa','impossible':'imposible','incompatible':'incompatible','atteinte':'alcanzado','atteint':'alcanzado','individuel':'individual','individuelle':'individual','individuels':'individuales','individuelles':'individuales','porté':'transportado','portée':'transportada','portés':'transportados','portées':'transportadas','transports':'transportes','transport':'transporte','organique':'orgánico','organiques':'orgánicos','inclus':'incluido','incluse':'incluida','incluses':'incluidas','remplaçable':'sustituible','remplaçables':'sustituibles','gratuitement':'gratis','maximum':'máximo','minimum':'mínimo','d’abord':'primero','après':'después','avant':'antes','pendant':'durante','jusqu’à':'hasta','jusqu’au':'hasta el','avec':'con','sans':'sin','dans':'en','entre':'entre','par':'por','pour':'para','sur':'sobre','sous':'bajo','et':'y','ou':'o','mais':'pero','plus':'más','moins':'menos','ne':'no','pas':'no','aucun':'ningún','aucune':'ninguna','tous':'todos','toutes':'todas','leur':'su','leurs':'sus','chaque':'cada','un':'un','une':'una','du':'del','des':'de','les':'los','la':'la','le':'el','de':'de','à':'a','en':'en','y':'y','PM':'subfusil','P.M':'subfusil','D8':'D8','D12':'D12','FSL':'FSL','LMG':'LMG','MMG':'MMG','HMG':'HMG','FA':'FA','SERV':'servidor','Soutien':'Apoyo','Troupes':'Tropas','États-Unis':'Estados Unidos','allemands':'alemanes','allemandes':'alemanas','américains':'estadounidenses','américaines':'estadounidenses','britanniques':'británicos','soviétiques':'soviéticos','français':'francés','françaises':'francesas','italiens':'italianos','italiennes':'italianas','actives':'activas','actifs':'activos','active':'activa','actif':'activo','accessibles':'disponibles','accessible':'disponible','certaines':'algunas','certains':'algunos','onglet':'pestaña','onglets':'pestañas','compléter':'completar','restent':'quedan','sont':'son','est':'es','seule':'única','seuls':'solo','choisie':'elegida','choisies':'elegidas','effets':'efectos','simulés':'simulados','simulées':'simuladas','ici':'aquí','profil':'perfil','profils':'perfiles','en jeu':'en juego','d’expérience':'de experiencia','catégorie':'categoría','catégories':'categorías','une seule':'una sola','toute':'toda','toutes':'todas','correspondant':'correspondiente','concernée':'correspondiente','concerné':'correspondiente','organisation':'organización','sélectionnée':'seleccionada','sélectionnés':'seleccionados','proposée':'disponible','britanniques':'británicos','coloniales':'coloniales','étoile':'estrella','étoiles':'estrellas','étoile(s)':'estrella(s)','lot':'lote','lots':'lotes','achat':'compra','achats':'compras','retirer':'retirar','retirez':'retira','ajouter':'añadir','ajoutez':'añade','choisissez':'elige','choix':'selección','sélection':'selección','sélectionner':'seleccionar','arbre':'organigrama','détaillée':'detallada','détaillé':'detallado','imprimable':'imprimible','indiqué':'indicado','incertain':'incierto','incomplète':'incompleta','valide':'válido','invalide':'no válido','refusé':'rechazado','refusée':'rechazada','importée':'importada','importé':'importado','sauvegarde':'partida guardada','composition':'composición','actuellement':'actualmente','personnalisé':'personalizado','facultatif':'opcional','facultative':'opcional','obligatoire':'obligatorio','indisponible':'no disponible','disponible':'disponible','non':'no','oui':'sí','précédent':'anterior','suivant':'siguiente','fermer':'cerrar','ouvrir':'abrir','consulter':'consultar','rechercher':'buscar','résumé':'resumen','règle':'regla','règles':'reglas','spéciale':'especial','spéciales':'especiales','armement':'armamento','équipement':'equipo','terrain':'terreno','scénario':'escenario','scénarios':'escenarios','objectif':'objetivo','objectifs':'objetivos','mission':'misión','missions':'misiones','déploiement':'despliegue','décision':'decisión','alerte':'aviso','avertissement':'advertencia',
  'Tacticien':'Táctico',
  'Redéploiement':'Redespliegue',
  'Fusiliers motorisés · 1941–1943':'Fusileros motorizados · 1941–1943',
  'Parachutistes · 1941–1942':'Paracaidistas · 1941–1942',
  'Source : organigramme p.74.':'Fuente: organigrama, p. 74.',
  'Groupe optionnel — sélectionnez « Recruter » pour l’activer.':'Grupo opcional: selecciona « Reclutar » para activarlo.',
  'Consultez le garage commun de l’équipe pour les véhicules des deux forces.':'Consulta el garaje común del equipo para ver los vehículos de ambas fuerzas.',
  'Initial : 14 ★':'Inicial: 14 ★',
  'Réservé : 6 ★ · coût : 0 ★':'Reservado: 6 ★ · coste: 0 ★',
  'Budget':'Presupuesto',
  'Builder XL':'Constructor XL',
  'Composition d’équipe':'Composición del equipo'
});
Object.assign(exact,{
"Une seule catégorie d'expérience est choisie pour cette formation. Les profils en jeu ne sont pas modifiés ici.":"Para esta formación se elige una sola categoría de experiencia. Los perfiles de juego no se modifican aquí.",
"Choisir le statut de la formation. Élite : +3 ★ pour les groupes de base et équipes d’Appui, hors supports divisionnaires. Recrue : le Groupe 3 est gratuit s'il est recruté. Leurs effets sur les jets de combat ne sont pas simulés ici.":"Elige la categoría de experiencia de la formación. Élite: +3 ★ para los grupos básicos y equipos de apoyo, sin incluir los apoyos divisionales. Recluta: el Grupo 3 es gratis si se recluta. Aquí no se simulan sus efectos en las tiradas de combate.",
"Source : organigramme de l'infanterie allemande, p. 74. Les conversions actives sont accessibles dans l’onglet 4 ; certaines options restent à compléter.":"Fuente: organigrama de la infantería alemana, p. 74. Las conversiones activas están en la pestaña 4; aún quedan opciones por completar."
});
Object.assign(exact,{'Cadre de composition':'Marco de composición','Livre principal / Pologne–Sicile':'Libro principal / Polonia–Sicilia','Britanniques & Commonwealth':'Británicos y Commonwealth','Autres listes':'Otras listas','Livre principal':'Libro principal','Origine des listes':'Origen de las listas','Le budget choisi est une convention de partie, non une règle du recrutement libre.':'El presupuesto elegido es una convención de partida, no una regla del reclutamiento libre.','Rappels de règles':'Recordatorios de reglas','Pour l’honneur':'Por el honor','Ultime défense':'Última defensa','Équipe de commandement':'Equipo de mando','Équipe':'Equipo','Équipes':'Equipos','Leader':'Líder','Recruter':'Reclutar','Véhicules divisionnaires':'Vehículos divisionales','Source : organigramme p.50.':'Fuente: organigrama, p.50.','De la Pologne à la Sicile · p.50 · 1940.':'De Polonia a Sicilia · p.50 · 1940.','Aucune place optionnelle dans cette équipe.':'No hay puestos opcionales en este equipo.','Aucun support divisionnaire acheté. Ouvrez le catalogue depuis le panneau de gauche pour en sélectionner.':'No se ha comprado ningún apoyo divisional. Abre el catálogo del panel izquierdo para elegir uno.','Version en cours de développement':'Versión en desarrollo','Merci de signaler toute erreur ou incohérence.':'Comunica cualquier error o incoherencia.','Inventaire':'Inventario','Troupes · armement individuel':'Tropas · armas individuales','Pistolet (PST)':'Pistola (PST)','Sous-officiers (NCO)':'Suboficiales (NCO)','Aucune équipe d’arme collective recrutée.':'No se ha reclutado ningún equipo de armas colectivas.','Chaque servant est compté avec son arme principale.':'Cada servidor se cuenta con su arma principal.','23 fig. à recruter et peindre (après conversions et renforts)':'23 miniaturas que reclutar y pintar (después de conversiones y refuerzos)','Catalogue des Appuis':'Catálogo de los apoyos','Catégories de véhicules':'Categorías de vehículos','Ex. Groupe de combat Alpha':'P. ej., Grupo de combate Alpha','Feuille de composition imprimable':'Hoja de composición imprimible','Formations allemandes':'Formaciones alemanas','Formations américaines':'Formaciones estadounidenses','Formations britanniques':'Formaciones británicas','Formations soviétiques':'Formaciones soviéticas','Modèle, désignation…':'Modelo, designación…','Règles et plafonds des Appuis':'Reglas y límites de los apoyos','Règles et restrictions des conversions':'Reglas y restricciones de las conversiones','Étapes de recrutement':'Pasos del reclutamiento'});
Object.assign(exact,{
  'Accueil de builders':'Inicio de los constructores',
  'Retour à l’accueil de différents builders':'Volver a la página de los constructores',
  'Listes de ouvrages':'Listas de los libros','Listes des ouvrages':'Listas de los libros',
  '1944–45 / Polonia-Sicile':'1944–45 / Polonia-Sicilia','1944–45 / Pologne-Sicile':'1944–45 / Polonia-Sicilia',
  'De la Polonia a la Sicile':'De Polonia a Sicilia','Résistants & Partisans':'Resistentes y partisanos',
  'Europe · livre principal':'Europa · libro principal','Livre principal / Pologne–Sicile':'Libro principal / Polonia–Sicilia',
  'FSL + renfort':'FSL + refuerzo',
  '0/4 lots · 0 affectés · 0 retirés pour ◆ · 0 en réserve':'0/4 lotes · 0 asignados · 0 retirados para ◆ · 0 en reserva',
  '0 avertissement(s) · 0 point(s) non contrôlé(s)':'0 advertencias · 0 puntos sin comprobar',
  'De la Pologne à la Sicile':'De Polonia a Sicilia',
  'De la Pologne à la Sicile · France 1939-1940':'De Polonia a Sicilia · Francia 1939-1940',
  'De la Pologne à la Sicile · Royaume d’Italie 1940-1943':'De Polonia a Sicilia · Reino de Italia 1940-1943',
  '1944–45 / Polonia–Sicile':'1944–45 / Polonia–Sicilia',
  'Livre principal':'Libro principal','renfort':'refuerzo','renforts':'refuerzos',
  'fig.':'miniaturas','Officiers':'Oficiales',
  'à recruter et peindre (après conversions et renforts)':'que reclutar y pintar (después de conversiones y refuerzos)'
});
Object.assign(exact,{
  '\u0043ampagne':'\u0043ampa\u00f1a',
  '\u0043r\u00e9ateur de sc\u00e9narios':'\u0043reador de escenarios',
  'V for Victory \u2014 Builder XL':'V for Victory \u2014 Builder XL',
  'V for Victory \u2014 Campagne':'V for Victory \u2014 Campa\u00f1a',
  'V for Victory \u2014 Cr\u00e9ateur de sc\u00e9narios':'V for Victory \u2014 Creador de escenarios',
  'V for Victory - dev.20h \u2014 canons et r\u00e9sistants \u2014 Sc\u00e9narios des deux ouvrages':'V for Victory - dev.20h \u2014 ca\u00f1ones y resistencia \u2014 escenarios de ambos libros',
  'dev.20h \u2014 canons et r\u00e9sistants':'dev.20h \u2014 ca\u00f1ones y resistencia'
});Object.assign(exact,{
  "V for Victory · Builder XL":"V for Victory · Builder XL",
  "Grandes manœuvres · Builder XL":"Grandes maniobras · Builder XL",
  "Camp de l’équipe":"Bando del equipo",
  "Camp de l'équipe":"Bando del equipo",
  "Les deux joueurs sont partenaires. Seules les armées de ce camp sont proposées.":"Los dos jugadores son aliados. Solo se ofrecen los ejércitos de este bando.",
  "Nom de l’équipe":"Nombre del equipo",
  "Nom de l'équipe":"Nombre del equipo",
  "Budget de l’équipe":"Presupuesto del equipo",
  "Budget de l'équipe":"Presupuesto del equipo",
  "Attribuez les étoiles de recrutement à chaque force. Le reste est réservé au garage commun.":"Asigna las estrellas de reclutamiento a cada fuerza. El resto queda reservado al garaje común.",
  "Formation et recrutement de la force 1 · Appui : 6 ★ maximum.":"Formación y reclutamiento de la fuerza 1 · Apoyo: máximo 6 ★.",
  "Formation et recrutement de la force 2 · Appui : 6 ★ maximum.":"Formación y reclutamiento de la fuerza 2 · Apoyo: máximo 6 ★.",
  "Les véhicules sont communs aux deux joueurs. Chaque profil conserve le coût et les options du catalogue qui l’apporte.":"Los vehículos son comunes para ambos jugadores. Cada perfil conserva el coste y las opciones del catálogo que lo aporta.",
  "Les véhicules sont communs aux deux joueurs. Chaque profil conserve le coût et les options du catalogue qui l'apporte.":"Los vehículos son comunes para ambos jugadores. Cada perfil conserva el coste y las opciones del catálogo que lo aporta.",
  "Catalogue apporté par":"Catálogo aportado por",
  "Rechercher un véhicule":"Buscar un vehículo",
  "Véhicules retenus":"Vehículos seleccionados",
  "Exporter l’équipe":"Exportar el equipo",
  "Exporter l'équipe":"Exportar el equipo",
  "Importer l’équipe":"Importar el equipo",
  "Importer l'équipe":"Importar el equipo",
  "Imprimer les deux forces et le garage":"Imprimir las dos fuerzas y el garaje",
  "Conventions du prototype XL":"Convenciones del prototipo XL",
  "Équilibrage appliqué une fois par force au budget collectif. Plafond retenu : six véhicules au total, dont trois gratuits pour l’équipe.":"El ajuste se aplica una vez por fuerza al presupuesto colectivo. Límite: seis vehículos en total, tres de ellos gratuitos para el equipo.",
  "Chaque bonus Support américain finance uniquement les véhicules apportés par sa force.":"Cada bonificación de apoyo estadounidense solo financia los vehículos aportados por su fuerza.",
  "Ces points d’application collective restent à confirmer auprès des auteurs.":"Estos aspectos de aplicación colectiva están pendientes de confirmación de los autores.",
  "Le recrutement classique reste disponible dans son builder habituel. Les règles de partie sont dans le livre, p.120–121.":"El reclutamiento clásico sigue disponible en su builder habitual. Las reglas de juego están en el libro, pp. 120–121.",
  "V for Victory · Campagne":"V for Victory · Campaña",
  "Le chemin de la victoire · Campagne":"El camino hacia la victoria · Campaña",
  "Nom de votre campagne":"Nombre de la campaña",
  "Une force persistante, ses pertes et sa réserve. Les scénarios ne renouvellent pas le budget de recrutement.":"Una fuerza persistente, sus bajas y su reserva. Los escenarios no renuevan el presupuesto de reclutamiento.",
  "1 · Préparer la force initiale":"1 · Preparar la fuerza inicial",
  "Composez votre liste avec 10 ★, jusqu’à trois véhicules. Les figurines non placées ne constituent pas une réserve de campagne.":"Prepara tu lista con 10 ★ y hasta tres vehículos. Las miniaturas sin asignar no forman parte de la reserva de campaña.",
  "Composez votre liste avec 10 ★, jusqu'à trois véhicules. Les figurines non placées ne constituent pas une réserve de campagne.":"Prepara tu lista con 10 ★ y hasta tres vehículos. Las miniaturas sin asignar no forman parte de la reserva de campaña.",
  "Commencer avec cette force":"Empezar con esta fuerza",
  "2 · Après la bataille":"2 · Después de la batalla",
  "3 · Reconstituer la force":"3 · Reponer la fuerza",
  "4 · Poursuivre la campagne":"4 · Continuar la campaña",
  "Enregistrer le bilan":"Guardar el balance",
  "Enregistrer l’étape":"Guardar el paso",
  "Enregistrer l'étape":"Guardar el paso",
  "Exporter la campagne":"Exportar la campaña",
  "Importer une campagne":"Importar una campaña",
  "Imprimer la fiche":"Imprimir la ficha",
  "Nouvelle campagne":"Nueva campaña",
  "V for Victory · Créateur de scénarios":"V for Victory · Creador de escenarios",
  "Créateur de scénarios personnels":"Creador de escenarios personales",
  "Créer / modifier le scénario":"Crear / modificar el escenario",
  "Préparer les forces":"Preparar las fuerzas",
  "Exporter le scénario":"Exportar el escenario",
  "Importer un fichier":"Importar un archivo",
  "Imprimer le scénario":"Imprimir el escenario",
  "Chargement des listes.":"Cargando las listas.",
  "Votre scénario":"Tu escenario",
  "Définissez les deux camps, puis les listes et achats disponibles. Les coûts, échanges et règles de recrutement des listes restent appliqués.":"Define los dos bandos y, después, las listas y compras disponibles. Se mantienen los costes, intercambios y reglas de reclutamiento de las listas.",
  "Le contexte est descriptif ; les sélections ci-dessous définissent les restrictions de recrutement.":"El contexto es descriptivo; las selecciones siguientes definen las restricciones de reclutamiento.",
  "Proposer aussi les listes complémentaires bêta":"Incluir también las listas beta complementarias",
  "Consignes pour la partie":"Instrucciones para la partida",
  "Ces consignes sont partagées avec les joueurs ; leur application sur la table reste à leur charge.":"Estas instrucciones se comparten con los jugadores; ellos deben aplicarlas durante la partida.",
  "Vérifier et préparer les forces":"Revisar y preparar las fuerzas",
  "Exporter cette force":"Exportar esta fuerza",
  "Imprimer cette force":"Imprimir esta fuerza",
  "Scénario personnel · gratuit et indépendant. Les listes bêta et leurs adaptations conservent leur statut non officiel.":"Escenario personal · gratuito e independiente. Las listas beta y sus adaptaciones mantienen su carácter no oficial.",
  "Carte, réduction d’effectifs et véhicules personnalisés : étapes suivantes.":"Mapa, reducción de efectivos y vehículos personalizados: próximos pasos.",
  "Carte, réduction d'effectifs et véhicules personnalisés : étapes suivantes.":"Mapa, reducción de efectivos y vehículos personalizados: próximos pasos."
});
Object.assign(exact,{
  "Prototype XL.02 · p.120–121":"Prototipo XL.02 · pp. 120–121",
  "Garage commun":"Garaje común",
  "Axe":"Eje",
  "Alliés":"Aliados",
  "Catalogue":"Catálogo",
  "Force 1":"Fuerza 1",
  "Force 2":"Fuerza 2",
  "Les véhicules sont communs aux deux joueurs.":"Los vehículos son comunes para ambos jugadores.",
  "Les véhicules sont communs aux deux joueurs. Chaque profil conserve le coût et les options du catalogue qui l’apporte.":"Los vehículos son comunes para ambos jugadores. Cada perfil conserva el coste y las opciones del catálogo que lo aporta."
});
Object.assign(exact,{
  "Garage commun":"Garaje común",
  "Listes complémentaires · bêta 03 · à tester":"Listas complementarias · beta 03 · en prueba",
  "Listes complémentaires · bêta 03 · a tester":"Listas complementarias · beta 03 · en prueba",
  "Listes complémentaires · bêta non officielle":"Listas complementarias · beta no oficial",
  "Documents bêta fournis · provenance à confirmer. Sélection intégrée après examen ; aucune création libre de liste.":"Documentos beta facilitados · procedencia pendiente de confirmación. Lista incorporada tras revisión; no se pueden crear listas libres.",
  "Documents bêta fournis · provenance a confirmer. Sélection intégrée après examen ; aucune création libre de liste.":"Documentos beta facilitados · procedencia pendiente de confirmación. Lista incorporada tras revisión; no se pueden crear listas libres.",
  "Force libre · liste complémentaire bêta, sans appuis divisionnaires.":"Fuerza libre · lista complementaria beta, sin apoyos divisionales.",
  "Force libre · liste complémentaire bêta, sans Appuis divisionnaires.":"Fuerza libre · lista complementaria beta, sin apoyos divisionales.",
  "Armée impériale japonaise":"Ejército imperial japonés",
  "Armée impériale japonaise · Période non précisée sur la planche · 23 figurines de base":"Ejército imperial japonés · periodo no indicado en la lista · 23 miniaturas básicas",
  "Armée impériale japonaise · période non précisée sur la planche · 23 figurines de base":"Ejército imperial japonés · periodo no indicado en la lista · 23 miniaturas básicas",
  "Période non précisée sur la planche":"Periodo no indicado en la lista",
  "Équipe 1 · 4 figurines + 1 place":"Equipo 1 · 4 miniaturas + 1 puesto",
  "Équipe 1 · 4 figurines + 1 places":"Equipo 1 · 4 miniaturas + 1 puesto",
  "Équipe 2 · 6 figurines + 2 places":"Equipo 2 · 6 miniaturas + 2 puestos",
  "Planche bêta fournie par David, adaptée à la FAQ v2.5":"Lista beta facilitada por David, adaptada a la FAQ v2.5",
  "Planche bêta fournie par David, adaptée a la Faq v2.5":"Lista beta facilitada por David, adaptada a la FAQ v2.5",
  "Base imposée : commandement + groupes 1 et 2.":"Base obligatoria: mando + grupos 1 y 2.",
  "Apuis divisionnaires":"Apoyos divisionales",
  "Appuis divisionnaires":"Apoyos divisionales",
  "Supports divisionnaires":"Apoyos divisionales",
  "Aucun support divisionnaire dans cette première version bêta.":"Ningún apoyo divisional en esta primera versión beta.",
  "Aucun appui divisionnaire dans cette première version bêta.":"Ningún apoyo divisional en esta primera versión beta.",
  "Conventions et périmètre de Camp.04":"Convenciones y alcance de Camp.04",
  "Outil de suivi indépendant · règles de campagne en supplément p.64–67.":"Herramienta de seguimiento independiente · reglas de campaña en el suplemento pp. 64–67.",
  "Outil de suivi indépendant · règles de campagne en le supplément p.64–67.":"Herramienta de seguimiento independiente · reglas de campaña en el suplemento pp. 64–67.",
  "Impossible de charger le recrutement de campagne :":"No se pudo cargar el reclutamiento de campaña:",
  "Rôle de votre camp":"Papel de tu bando",
  "Résultat":"Resultado",
  "Égalité":"Empate",
  "Pertes supplémentaires · résultat D8":"Bajas adicionales · resultado del D8",
  "Note de bataille (facultative)":"Nota de batalla (opcional)",
  "1 · Préparer la force initiale":"1 · Preparar la fuerza inicial",
  "Reconstituer la force":"Reponer la fuerza",
  "Type de lot":"Tipo de lote",
  "Acheter le lot entier":"Comprar el lote completo",
  "Ajouter un appui ou un groupe":"Añadir un apoyo o un grupo",
  "Échange de figurines":"Intercambio de miniaturas",
  "Réorganiser l’infanterie":"Reorganizar la infantería",
  "Réorganiser l'infanterie":"Reorganizar la infantería",
  "Racheter un groupe ou une équipe":"Volver a comprar un grupo o equipo",
  "Réparations · résultats des D12":"Reparaciones · resultados de los D12",
  "Acheter un véhicule":"Comprar un vehículo",
  "Acheter avec la réserve":"Comprar con la reserva",
  "Journal de campagne":"Diario de campaña",
  "1 · Préparer la force initiale":"1 · Preparar la fuerza inicial",
  "Créer / modifier le scénario":"Crear / modificar el escenario",
  "Créer / modifier le scénario":"Crear / modificar el escenario",
  "Titre":"Título",
  "Période":"Periodo",
  "Théâtre":"Teatro",
  "Contexte":"Contexto",
  "Déploiement":"Despliegue",
  "Objectifs":"Objetivos",
  "Durée":"Duración",
  "Conditions de victoire":"Condiciones de victoria",
  "Autres consignes":"Otras instrucciones",
  "Camp":"Bando",
  "Liste":"Lista",
  "Scénario personnel":"Escenario personal",
  "Scénario personnel · gratuit et indépendant.":"Escenario personal · gratuito e independiente.",
  "Les listes bêta et leurs adaptations conservent leur statut non officiel.":"Las listas beta y sus adaptaciones mantienen su carácter no oficial."
});
Object.assign(exact,{"complémentaire":"complementaria","divisionnaires":"divisionales"});Object.assign(exact,{"Force libre · liste complémentaire bêta, sans supports divisionnaires.":"Fuerza libre · lista complementaria beta, sin apoyos divisionales.","Fuerza libre · lista complémentaire bêta, sin apoyos divisionales.":"Fuerza libre · lista complementaria beta, sin apoyos divisionales."});Object.assign(exact,{"Version 2 · réponses de l’auteur":"Versión 2 · respuestas del autor","Ex. Automne 1942":"Ej.: otoño de 1942","Ex. Afrique du Nord":"Ej.: África del Norte","Ex. Six tours":"Ej.: seis turnos","Outil de suivi indépendant · règles de campagne dans le supplément p.64–67.":"Herramienta de seguimiento independiente · reglas de campaña en el suplemento, pp.64–67."});Object.assign(exact,{"Aucun fichier n’a été sélectionné":"No se ha seleccionado ningún archivo","Aucun fichier n'a été sélectionné":"No se ha seleccionado ningún archivo","Ex. La route de la victoire":"Ej.: El camino a la victoria"});Object.assign(exact,{
"Scénario 1 · Première rencontre":"Escenario 1 · Primer encuentro",
"Scénario 2 · Chaque objectif compte":"Escenario 2 · Cada objetivo cuenta",
"Scénario 3 · Une question d’équilibre":"Escenario 3 · Una cuestión de equilibrio",
"Scénario 4 · Les faubourgs":"Escenario 4 · Los arrabales",
"Scénario 5 · La croisée de chemins":"Escenario 5 · El cruce de caminos",
"Scénario 6 · Le chemin de l’enfer":"Escenario 6 · El camino del infierno",
"Scénario 7 · Les lignes bougent":"Escenario 7 · Las líneas se mueven",
"Scénario 8 · Échappatoire":"Escenario 8 · Escapatoria",
"Scénario 9 · La tenaille":"Escenario 9 · La tenaza",
"Scénario 10 · Il faut tenir":"Escenario 10 · Hay que resistir",
"Scénario 11 · Mieux vaut un bon plan":"Escenario 11 · Mejor un buen plan",
"Scénario 12 · Les cartes vont parler...":"Escenario 12 · Las cartas hablarán...",
"Scénario 12 · Les cartes vont parler…":"Escenario 12 · Las cartas hablarán…",
"Scénario 13 · Face au chaos":"Escenario 13 · Frente al caos",
"Scénario C1 · Face à face":"Escenario C1 · Cara a cara",
"Scénario C2 · Récupération":"Escenario C2 · Recuperación",
"Scénario C3 · Points d’intérêt":"Escenario C3 · Puntos de interés",
"Scenario 1 · Première rencontre":"Escenario 1 · Primer encuentro",
"Scenario 2 · Chaque objectif compte":"Escenario 2 · Cada objetivo cuenta",
"Scenario 3 · Une question d’équilibre":"Escenario 3 · Una cuestión de equilibrio",
"Scenario 4 · Les faubourgs":"Escenario 4 · Los arrabales",
"Scenario 5 · La croisée de chemins":"Escenario 5 · El cruce de caminos",
"Scenario 6 · Le chemin de l’enfer":"Escenario 6 · El camino del infierno",
"Scenario 7 · Les lignes bougent":"Escenario 7 · Las líneas se mueven",
"Scenario 8 · Échappatoire":"Escenario 8 · Escapatoria",
"Scenario 9 · La tenaille":"Escenario 9 · La tenaza",
"Scenario 10 · Il faut tenir":"Escenario 10 · Hay que resistir",
"Scenario 11 · Mieux vaut un bon plan":"Escenario 11 · Mejor un buen plan",
"Scenario 12 · Les cartes vont parler...":"Escenario 12 · Las cartas hablarán...",
"Scenario 13 · Face au chaos":"Escenario 13 · Frente al caos",
"Scénario 3 · Una question d’équilibre":"Escenario 3 · Una cuestión de equilibrio",
"Scénario 10 · Hay que tenir":"Escenario 10 · Hay que resistir",
"Scénario C1 · Face a face":"Escenario C1 · Cara a cara"
});
Object.assign(exact,{
"Livre principal":"Libro principal",
"De la Pologne à la Sicile":"De Polonia a Sicilia",
"Scénarios complémentaires · Cédric Elchacal":"Escenarios complementarios · Cédric Elchacal",
"Année 1943 · choix entre les ouvrages":"Año 1943 · selección entre los libros",
"Infantería d’asalto (P.95)":"Infantería de asalto (p.95)",
"Infantería d’assaut (P.95)":"Infantería de asalto (p.95)",
"Infantería d'assalto (P.95)":"Infantería de asalto (p.95)",
"Infanterie d’assaut (P.95)":"Infantería de asalto (p.95)",
"Infanterie d'assaut (P.95)":"Infantería de asalto (p.95)",
"Infantería de asalto (P.95)":"Infantería de asalto (p.95)",
"Recrutement corrigé · réponses de l’auteur":"Reclutamiento corregido · respuestas del autor",
"V for Victory — v.20i · photographies des figurines — Scénarios des deux ouvrages":"V for Victory — v.20i · fotografías de miniaturas — Escenarios de los dos libros"
});
exact['bêta']='beta';
const entries=Object.entries(exact).sort((a,b)=>b[0].length-a[0].length);
const phrases=entries.filter(([fr])=>!(/^[\p{L}]+$/u.test(fr)));
const words=entries.filter(([fr])=>/^[\p{L}]+$/u.test(fr));
const states=new WeakMap(),attrStates=new WeakMap();
const wordLookup=new Map(words.map(([fr,es])=>[fr.toLocaleLowerCase('fr'),es]));const tokenRx=/[\p{L}\p{M}]+/gu;
function translate(source){let out=source;const protectedValues=[];for(const [fr,es] of phrases){if(out.includes(fr)){const token=String.fromCharCode(0xE000+protectedValues.length);out=out.replaceAll(fr,token);protectedValues.push(es);}}out=out.replace(tokenRx,word=>{if(['FSL','LMG','MMG','HMG','FA','PST','GER','USA','UK','URSS','NCO','D8','D12','ATC','ATR','SMG','CATM','ATG'].includes(word))return word;if(word==='PM')return 'SMG';if(word==='FM')return 'LMG';if(word==='LF')return 'Lanzallamas';let value=(wordLookup.get(word.toLocaleLowerCase('fr'))||word).toLocaleLowerCase('es');if(word[0]===word[0].toLocaleUpperCase('fr'))value=value[0].toLocaleUpperCase('es')+value.slice(1);return value;});for(let i=0;i<protectedValues.length;i++)out=out.replaceAll(String.fromCharCode(0xE000+i),protectedValues[i]);out=out.replace(/(\d+)\s+opci[oó]n\(s\)/giu,(_,n)=>Number(n)===1?'1 opción':`${n} opciones`);out=out.replace(/(\d+)\s+veh[ií]culo\(s\)\s+seleccionado\(s\)/giu,(_,n)=>Number(n)===1?'1 vehículo seleccionado':`${n} vehículos seleccionados`);out=out.replace(/\bsubfusil(?:es)?\b/giu,'SMG');out=out.replace(/\bd[’']asalto\b/giu,'de asalto');return out;}
window.VFVTranslate=value=>selector.value==='es'?translate(String(value)):String(value);
function localizeDocument(doc,isEs){if(!doc||!doc.body)return;doc.documentElement.lang=isEs?'es':'fr';
 for(const el of doc.querySelectorAll('body *')){if(el.children.length||el.closest('script,style,noscript'))continue;let st=states.get(el);if(!st){st={source:el.textContent,translated:null};states.set(el,st);}if(!isEs){if(st.translated!==null&&el.textContent===st.translated)el.textContent=st.source;else st.source=el.textContent;st.translated=null;continue;}if(st.translated!==null&&el.textContent!==st.translated)st.source=el.textContent;const out=translate(st.source);if(el.textContent!==out)el.textContent=out;st.translated=out;}
 const walker=doc.createTreeWalker(doc.body,NodeFilter.SHOW_TEXT);let node;while((node=walker.nextNode())){if(!node.nodeValue.trim()||!node.parentElement||node.parentElement.children.length===0||node.parentElement.closest('script,style,noscript'))continue;let st=states.get(node);if(!st){st={source:node.nodeValue,translated:null};states.set(node,st);}if(!isEs){if(st.translated!==null&&node.nodeValue===st.translated)node.nodeValue=st.source;else st.source=node.nodeValue;st.translated=null;continue;}if(st.translated!==null&&node.nodeValue!==st.translated)st.source=node.nodeValue;const out=translate(st.source);if(node.nodeValue!==out)node.nodeValue=out;st.translated=out;}
 const title=doc.querySelector('title');if(title){let st=states.get(title);if(!st){st={source:title.textContent,translated:null};states.set(title,st);}if(!isEs){if(st.translated!==null&&title.textContent===st.translated)title.textContent=st.source;st.translated=null;}else{const out=translate(st.source);title.textContent=out;st.translated=out;}}
 for(const el of doc.querySelectorAll('[aria-label],[title],[placeholder],[label]')){let st=attrStates.get(el);if(!st){st={};for(const key of ['aria-label','title','placeholder','label'])st[key]={source:el.getAttribute(key),translated:null};attrStates.set(el,st);}for(const key of ['aria-label','title','placeholder','label']){const a=st[key];if(a.source===null)continue;if(!isEs){if(a.translated!==null&&el.getAttribute(key)===a.translated)el.setAttribute(key,a.source);else a.source=el.getAttribute(key);a.translated=null;continue;}if(a.translated!==null&&el.getAttribute(key)!==a.translated)a.source=el.getAttribute(key);const out=translate(a.source);if(el.getAttribute(key)!==out)el.setAttribute(key,out);a.translated=out;}}
}
const observed=new WeakSet(),frameHooks=new WeakSet(),wrappedWindows=new WeakSet();
function wrapDialogs(win){if(!win||wrappedWindows.has(win))return;wrappedWindows.add(win);const a=win.alert.bind(win),c=win.confirm.bind(win),p=win.prompt.bind(win);win.alert=(m)=>a(selector.value==='es'?translate(String(m)):m);win.confirm=(m)=>c(selector.value==='es'?translate(String(m)):m);win.prompt=(m,v)=>p(selector.value==='es'?translate(String(m)):m,v);}
function localize(){const isEs=selector.value==='es',docs=[],seen=new Set();function collect(doc){if(!doc||seen.has(doc))return;seen.add(doc);docs.push(doc);for(const frame of doc.querySelectorAll('iframe')){if(!frameHooks.has(frame)){frame.addEventListener('load',localize);frameHooks.add(frame);}try{collect(frame.contentDocument);}catch(_){}}}collect(document);for(const doc of docs){localizeDocument(doc,isEs);wrapDialogs(doc.defaultView);if(doc.body&&!observed.has(doc.body)){new MutationObserver(()=>{if(selector.value==='es')localize();}).observe(doc.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder']});observed.add(doc.body);}}}
function updateLanguageAwareLinks(language){
  const keepLanguage=link=>{
    if(!link)return;
    const target=new URL(link.getAttribute('href')||link.href,location.href);
    target.searchParams.set('lang',language);
    link.href=target.href;
  };
  keepLanguage(document.getElementById('vfvHomeLink'));
  keepLanguage(document.getElementById('vfv-feedback-link'));
  keepLanguage(document.querySelector('a[href*="essai-legendes.html"]'));
}
const initialLanguage=new URLSearchParams(location.search).get('lang');
selector.value=initialLanguage==='es'?'es':'fr';
function applySelectedLanguage(){
  const language=selector.value==='es'?'es':'fr';
  try{localStorage.setItem('vfv-lang',language);}catch(_){}
  const currentUrl=new URL(location.href);
  currentUrl.searchParams.set('lang',language);
  try{history.replaceState(null,'',currentUrl);}catch(_){}
  updateLanguageAwareLinks(language);
  localize();
}
function syncLanguageToggle(){
  if(!languageToggle)return;
  const language=selector.value==='es'?'es':'fr';
  languageToggle.setAttribute('aria-label',language==='es'?'Elegir idioma':'Choix de la langue');
  languageToggle.querySelectorAll('button[data-vfv-lang]').forEach(button=>{
    button.setAttribute('aria-pressed',String(button.dataset.vfvLang===language));
  });
}
selector.addEventListener('input',applySelectedLanguage);
selector.addEventListener('change',applySelectedLanguage);
selector.addEventListener('change',syncLanguageToggle);
selector.addEventListener('input',syncLanguageToggle);
localize();
window.addEventListener('load',()=>setTimeout(localize,0),{once:true});
window.addEventListener('pageshow',localize);
setTimeout(localize,250);
setTimeout(localize,1000);
window.addEventListener('beforeprint',localize);

function fixLanguageHeader(){
const header=document.querySelector('body>header');
if(!header||!selector)return;
if(selector.parentElement!==header)header.appendChild(selector);
header.classList.add('vfv-language-header');
const style=document.createElement('style');
style.textContent='body>header.vfv-language-header{display:flex!important;align-items:center!important;justify-content:space-between!important;flex-wrap:wrap!important;gap:10px 16px!important}body>header.vfv-language-header>#es-language{position:static!important;right:auto!important;top:auto!important;z-index:auto!important;width:auto!important;min-width:120px;max-width:100%;flex:0 0 auto;margin:0 0 0 auto!important;color:#26382f!important;background:#fff!important;font:14px system-ui,sans-serif!important}body>header.vfv-language-header>.vfv-brand{flex:1 1 600px;min-width:0;max-width:1100px;margin:0 auto 0 0}body>header.vfv-language-header>.vfv-brand .vfv-version{white-space:normal;margin-left:auto}body>header.vfv-language-header>a:not(#vfvHomeLink){max-width:100%;white-space:normal;overflow-wrap:anywhere;margin:0!important}body>header.vfv-language-header>#vfvHomeLink{max-width:100%;white-space:normal;margin:0!important}body>header.vfv-language-header>span:first-child{flex:0 0 auto}body>header.vfv-language-header>strong{flex:1 1 260px;min-width:220px}body>header.vfv-language-header>small{flex:0 1 220px;min-width:140px;margin:0!important;white-space:normal!important}@media(max-width:1100px){body>header.vfv-language-header>.vfv-brand{flex:1 1 100%;max-width:100%}body>header.vfv-language-header>.vfv-brand .vfv-credit,body>header.vfv-language-header>.vfv-brand .vfv-version{flex:1 1 100%;margin-left:0;white-space:normal}body>header.vfv-language-header>small{flex:1 1 100%}body>header.vfv-language-header>#es-language{margin-left:auto!important}}@media(max-width:640px){body>header.vfv-language-header{gap:8px 10px!important}body>header.vfv-language-header>.vfv-brand{flex:1 1 100%}body>header.vfv-language-header>span:first-child,body>header.vfv-language-header>strong,body>header.vfv-language-header>small{flex:1 1 100%;min-width:0}body>header.vfv-language-header>a:not(#vfvHomeLink){flex:1 1 100%}body>header.vfv-language-header>#vfvHomeLink{flex:1 1 auto;justify-self:auto}body>header.vfv-language-header>#es-language{min-width:108px;margin-left:auto!important}}';
document.head.appendChild(style);
}
fixLanguageHeader();
const languageToggle=document.createElement('div');
languageToggle.className='vfv-language-toggle';
languageToggle.setAttribute('role','group');
languageToggle.setAttribute('aria-label','Choix de la langue');
for(const [language,label,name] of [['fr','FR','Français'],['es','ES','Español']]){
  const button=document.createElement('button');
  button.type='button';
  button.dataset.vfvLang=language;
  button.textContent=label;
  button.title=name;
  button.setAttribute('aria-label',name);
  button.addEventListener('click',()=>{
    selector.value=language;
    selector.dispatchEvent(new Event('change',{bubbles:true}));
  });
  languageToggle.appendChild(button);
}
selector.hidden=true;
selector.setAttribute('aria-hidden','true');
selector.tabIndex=-1;
selector.style.setProperty('display','none','important');
selector.insertAdjacentElement('afterend',languageToggle);
const languageToggleStyle=document.createElement('style');
languageToggleStyle.textContent='body>header.vfv-language-header>.vfv-language-toggle{display:inline-flex!important;align-items:stretch;flex:0 0 auto;overflow:hidden;border:1px solid #87978d;border-radius:8px;background:#fff;color:#26382f}body>header.vfv-language-header>.vfv-language-toggle button{appearance:none;border:0;background:#fff;color:#26382f;padding:7px 11px;font:700 13px system-ui,sans-serif;cursor:pointer}body>header.vfv-language-header>.vfv-language-toggle button+button{border-left:1px solid #c5cec8}body>header.vfv-language-header>.vfv-language-toggle button[aria-pressed="true"]{background:#365b4b;color:#fff}body>header.vfv-language-header>.vfv-language-toggle button:focus-visible{outline:3px solid #e8bd73;outline-offset:-3px}@media(max-width:640px){body>header.vfv-language-header>.vfv-language-toggle{margin-left:auto}}';
document.head.appendChild(languageToggleStyle);
syncLanguageToggle();

function addFeedbackLink(){
const header=document.querySelector('body>header');
if(!header)return;
const path=window.location.pathname;
const builder=path.includes('/xl/')?'xl':path.includes('/campagne/')?'campagne':path.includes('/beta/')?'beta':path.includes('/scenarios/')?'scenarios':'classic';
let strip=document.querySelector('.vfv-feedback-strip');
if(!strip){strip=document.createElement('div');strip.className='vfv-feedback-strip';header.insertAdjacentElement('afterend',strip);}
let link=strip.querySelector('a');
if(!link){link=document.createElement('a');strip.appendChild(link);}
link.id='vfv-feedback-link';link.className='vfv-feedback-link';
const style=document.createElement('style');
style.textContent='.vfv-feedback-strip{display:flex;justify-content:flex-end;width:min(1100px,calc(100% - 28px));margin:6px auto 10px}.vfv-feedback-link{display:inline-flex;align-items:center;border:2px solid #b42318;border-radius:7px;background:#fff;color:#283027!important;padding:9px 14px;font:700 14px/1.35 system-ui,sans-serif!important;text-decoration:none;box-shadow:0 2px 6px #0002}.vfv-feedback-link:hover{background:#fff4f1;border-color:#8f1d14}.vfv-feedback-link:focus-visible{outline:3px solid #f7bd78;outline-offset:3px}@media print{.vfv-feedback-strip{display:none!important}}';
document.head.appendChild(style);
function update(){const es=selector.value==='es';const lang=es?'es':'fr';link.textContent=es?'Informar de un problema o proponer una mejora':'Signaler un problème ou proposer une amélioration';link.href='https://bofbrothers.github.io/Army-Builders-WEB/retour.html?builder=vfv-'+builder+'&lang='+lang;const home=header.querySelector('#vfvHomeLink');if(home){const u=new URL(home.href,location.href);u.searchParams.set('lang',lang);home.href=u.href;}}
update();selector.addEventListener('change',update);selector.addEventListener('input',update);
}
addFeedbackLink();
updateLanguageAwareLinks(selector.value);
syncLanguageToggle();


})();
