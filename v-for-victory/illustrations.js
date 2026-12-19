(() => {
  const base = new URL('.',document.currentScript.src);
  const files = {
  "GER_V_PZ_IV": "images/23387e5a8e59e0bd7ed6.webp",
  "GER_V_251_1": "images/GER_V_251_1.webp",
  "SOV_V_BA10": "images/4b47ee9abe540154d3e9.webp",
  "PS_SOV_V_BA10": "images/4b47ee9abe540154d3e9.webp",
  "SOV_V_SU76": "images/409d500cbad2569f5a35.webp",
  "PS_SOV_V_SU76": "images/409d500cbad2569f5a35.webp",
  "GER_V_234_1": "images/1dc95a8736d62083a490.webp",
  "PS_GER_V_234_1": "images/1dc95a8736d62083a490.webp",
  "GER_V_HUMMEL": "images/7d79d9730b208d47836b.webp",
  "GER_V_231": "images/5ab5cc69d630ff8841f4.webp",
  "PS_GER_V_231": "images/5ab5cc69d630ff8841f4.webp",
  "GER_V_222": "images/GER_V_222.webp",
  "PS_GER_V_222": "images/GER_V_222.webp",
  "GER_V_221": "images/GER_V_221.webp",
  "PS_GER_V_221": "images/GER_V_221.webp",
  "GER_V_WESPE": "images/394bc222be493cf6ae65.webp",
  "GER_V_PANTHER": "images/GER_V_PANTHER.webp",
  "USA_V_SHERMAN": "images/USA_V_SHERMAN.webp",
  "PS_USA_V_SHERMAN": "images/USA_V_SHERMAN.webp",
  "PS_FR_S35": "images/PS_FR_S35-20261118.1.webp",
  "SOV_V_KV1": "images/SOV_V_KV1.webp",
  "PS_SOV_V_KV1": "images/SOV_V_KV1.webp",
  "PS_CAPTURE_PRISE001_PS_ITA_V_M1139": "images/PS_CAPTURE_PRISE001_PS_ITA_V_M1139.webp",
  "PS_GER_V_251": "images/GER_V_251_1.webp",
  "BRI_V_CHURCHILL": "images/BRI_V_CHURCHILL.webp",
  "PS_BRI_V_CHURCHILL": "images/BRI_V_CHURCHILL.webp",
  "USA_V_M8": "images/USA_V_M8.webp",
  "PS_USA_V_M8_GREYHOUND": "images/USA_V_M8.webp",
  "PS_BEL_INF_1940_MMG": "images/PS_BEL_INF_1940_MMG.webp"
};
  Object.assign(files, {
    GER_V_MOTO: "images/GER_V_MOTO.webp",
    PS_FR_AMD:'images/PS_FR_AMD.webp',
    SOV_V_T34_76:'images/SOV_V_T34_76.webp',
    PS_SOV_V_T34:'images/SOV_V_T34_76.webp',
    GER_V_PZ_III:'images/GER_V_PZ_III.webp',
    PS_BRI_V_MATILDA_II:'images/PS_BRI_V_MATILDA_II.webp',
    PS_SOV_V_T26:'images/PS_SOV_V_T26.webp',
    PS_FIN_V_T26:'images/PS_FIN_V_T26-20261114.2.webp',
    PS_CAPTURE_PRISE013_PS_BRI_V_MATILDA_II:'images/PS_CAPTURE_PRISE013_PS_BRI_V_MATILDA_II.webp',
    VICKERS_APPUI:'images/BRI_APPUI_VICKERS.webp',
    SOV_SNIPER_APPUI:'images/SOV_APPUI_SNIPER.webp'
  });
  Object.assign(files, {
  "GER_V_231": "images/GER_V_231-v2.webp",
  "PS_GER_V_231": "images/GER_V_231-v2.webp",
  "GER_V_234_1": "images/GER_V_234_1-v2.webp",
  "PS_GER_V_234_1": "images/GER_V_234_1-v2.webp",
  "GER_V_234_4": "images/GER_V_234_4-v2.webp",
  "GER_V_251_10": "images/GER_V_251_10-v2.webp"
});
  const captions = {
  "images/GER_V_MOTO.webp": [
    "Italie, automne 1943",
    "Side-car allemand"
  ],
  "images/GER_V_PANTHER.webp": [
    "Près de Saint-Lô, juillet 1944",
    "Panther au combat"
  ],
  "images/USA_V_SHERMAN.webp": [
    "Normandie, été 1944",
    "Sherman"
  ],
  "images/GER_V_221.webp": [
    "Afrique du Nord, 1941",
    "Automitrailleuse Sd.Kfz. 221"
  ],
  "images/GER_V_222.webp": [
    "Désert occidental, 1942",
    "Automitrailleuse Sd.Kfz. 222"
  ],
  "images/GER_V_251_1.webp": [
    "Ardennes, hiver 1944–1945",
    "Sd.Kfz. 251/1"
  ],
  "images/PS_FR_S35-20261118.1.webp": [
    "Quelque part en France, printemps 1940",
    "Somua S35"
  ],
  "images/SOV_V_KV1.webp": [
    "Front de l’Est, 1942",
    "KV-1"
  ],
  "images/PS_CAPTURE_PRISE001_PS_ITA_V_M1139.webp": [
    "Près de Tobrouk, 1941",
    "Fiat M11/39 capturé par les Australiens"
  ],
  "images/BRI_V_CHURCHILL.webp": [
    "Normandie, été 1944",
    "Churchill"
  ],
  "images/USA_V_M8.webp": [
    "Normandie, été 1944",
    "M8 Greyhound"
  ],
  "images/PS_BEL_INF_1940_MMG.webp": [
    "Belgique, mai 1940",
    "Équipe de mitrailleuse belge en position"
  ],
  "images/PS_FR_AMD.webp": [
    "Quelque part en France, mai 1940",
    "Une automitrailleuse Panhard 178 interdit le passage d’un pont"
  ],
  "images/SOV_V_T34_76.webp": [
    "Front de l’Est, été 1943",
    "T-34/76"
  ],
  "images/GER_V_PZ_III.webp": [
    "Front de l’Est, 1943",
    "Panzer III"
  ],
  "images/PS_BRI_V_MATILDA_II.webp": [
    "Afrique du Nord, 1941",
    "Matilda II"
  ],
  "images/PS_SOV_V_T26.webp": [
    "Front de l’Est, 1941",
    "T-26"
  ],
  "images/PS_FIN_V_T26-20261114.2.webp": [
    "Front finlandais, hiver 1942–1943",
    "L’équipage débâche un T-26 de prise"
  ],
  "images/BRI_APPUI_VICKERS.webp": [
    "Europe occidentale, 1944",
    "Trois servants britanniques font une pause près de leur Vickers"
  ],
  "images/SOV_APPUI_SNIPER.webp": [
    "Stalingrad, hiver 1942–1943",
    "Équipe de sniper soviétique"
  ],
  "images/GER_V_231-v2.webp": [
    "France, 1940",
    "Sd.Kfz. 231 8-Rad"
  ],
  "images/GER_V_234_1-v2.webp": [
    "Europe occidentale, 1944",
    "Sd.Kfz. 234/1"
  ],
  "images/GER_V_234_4-v2.webp": [
    "Europe occidentale, 1945",
    "Sd.Kfz. 234/4"
  ],
  "images/GER_V_251_10-v2.webp": [
    "Europe occidentale, 1944",
    "Sd.Kfz. 251/10"
  ]
};
  Object.assign(files, {
  "GER_V_LUCHS": "images/GER_V_LUCHS-visuels03.webp",
  "GER_V_KUBEL": "images/GER_V_KUBEL-visuels04.webp",
  "PS_GER_V_KUBEL": "images/GER_V_KUBEL-visuels04.webp",
  "GER_V_MARDER": "images/GER_V_MARDER-20261117.5.webp",
  "PS_GER_V_MARDER": "images/GER_V_MARDER-20261117.5.webp",
  "GER_V_HETZER": "images/GER_V_HETZER-visuels04.webp"
});
  Object.assign(captions, {
  "images/GER_V_LUCHS-visuels03.webp": [
    "Normandie, été 1944",
    "Panzer II Ausf. L Luchs"
  ],
  "images/GER_V_KUBEL-visuels04.webp": [
    "Afrique du Nord, 1942",
    "Kübelwagen"
  ],
  "images/GER_V_MARDER-20261117.5.webp": [
    "Front de l’Est, hiver 1943–1944",
    "Marder III"
  ],
  "images/GER_V_HETZER-visuels04.webp": [
    "Europe, hiver 1944–1945",
    "Jagdpanzer 38(t) Hetzer"
  ]
});
  Object.assign(files, {
  "PS_BEL_V_CARDEN_LOYD": "images/PS_BEL_V_CARDEN_LOYD-20261115.webp",
  "USA_V_M7": "images/USA_V_M7-20261115.webp",
  "PS_USA_V_PRIEST": "images/USA_V_M7-20261115.webp",
  "USA_V_JUMBO": "images/USA_V_JUMBO-20261115.webp",
  "USA_V_WOLVERINE": "images/USA_V_WOLVERINE-20261115.webp",
  "PS_USA_V_M10": "images/USA_V_WOLVERINE-20261115.webp",
  "USA_APPUI_BAZOOKA": "images/USA_APPUI_BAZOOKA-20261115.webp"
});
  Object.assign(captions, {
  "images/PS_BEL_V_CARDEN_LOYD-20261115.webp": [
    "Belgique, 1940",
    "Carden-Loyd Mark VI de 47 mm à l’atelier"
  ],
  "images/USA_V_M7-20261115.webp": [
    "France, automne 1944",
    "M7 Priest américain"
  ],
  "images/USA_V_JUMBO-20261115.webp": [
    "Près de Bastogne, décembre 1944",
    "L’équipage du Sherman Jumbo « First in Bastogne »"
  ],
  "images/USA_V_WOLVERINE-20261115.webp": [
    "Europe occidentale, hiver 1944–1945",
    "Chasseurs de chars M10"
  ],
  "images/USA_APPUI_BAZOOKA-20261115.webp": [
    "France, 1944",
    "Une équipe de bazooka américaine fait une pause"
  ]
});
  Object.assign(files, {"CAPTURE_PRISE022_GER_V_PANTHER":"images/CAPTURE_PRISE022_GER_V_PANTHER-20261115.2.webp","GRE_APPUI_MORTIER_81":"images/GRE_APPUI_MORTIER_81-20261115.2.webp"});
  Object.assign(captions, {"images/CAPTURE_PRISE022_GER_V_PANTHER-20261115.2.webp":["Secteur Traby–Lida, juillet 1944","Panther de prise soviétique"],"images/GRE_APPUI_MORTIER_81-20261115.2.webp":["Environs de Konitsa, octobre 1940","Une équipe grecque charge son mortier de 81 mm"]});
  const captureSources = {
  "PRISE001": {
    "url": "https://www.awm.gov.au/collection/005042",
    "title": "AWM 005042 — chars italiens réemployés à Tobrouk"
  },
  "PRISE002": {
    "url": "https://tanks-encyclopedia.com/ww2/france/char_b1_bis.php",
    "title": "Char B1 bis — service allemand et retour en France"
  },
  "PRISE003": {
    "url": "https://commons.wikimedia.org/wiki/File%3ABundesarchiv_Bild_101I-212-0209-32%2C_Russland-Nord%2C_Panzer_und_Soldat.jpg",
    "title": "Bundesarchiv — Somua S35 allemand au front nord"
  },
  "PRISE011": {
    "url": "https://commons.wikimedia.org/wiki/File%3AThe_British_Army_in_North-west_Europe_1944-45_B12184.jpg",
    "title": "IWM — Cuckoo à Geijsteren"
  },
  "PRISE012": {
    "url": "https://commons.wikimedia.org/wiki/File%3ABundesarchiv_Bild_101III-Hoffmann-023-11%2C_Russland%2C_bei_Charkow%2C_Himmler_bei_SS-Division_%22Das_Reich%22.jpg",
    "title": "Bundesarchiv — T34/76 de prise près de Kharkiv"
  },
  "PRISE013": {
    "url": "https://www.awm.gov.au/collection/010860",
    "title": "AWM — équipage allemand d’un Matilda repris par les Néo-Zélandais"
  },
  "PRISE014": {
    "url": "https://commons.wikimedia.org/wiki/File%3AAirborne_troops_cross_back_over_the_Rhine_in_a_captured_German_Kubelwagen_car%2C_March_1945._BU2549.jpg",
    "title": "IWM — Kübelwagen capturée utilisée par des aéroportés britanniques"
  },
  "PRISE016": {
    "url": "https://www.ospreypublishing.com/ca/discover/osprey-publishing/machine-of-the-month/beutepanzers-of-world-war-ii/",
    "title": "Osprey — Beutepanzers of World War II"
  },
  "PRISE017": {
    "url": "https://www.ospreypublishing.com/ca/discover/osprey-publishing/machine-of-the-month/beutepanzers-of-world-war-ii/",
    "title": "Osprey — Beutepanzers of World War II"
  },
  "PRISE018": {
    "url": "https://www.ospreypublishing.com/ca/discover/osprey-publishing/machine-of-the-month/beutepanzers-of-world-war-ii/",
    "title": "Osprey — Beutepanzers of World War II"
  },
  "PRISE019": {
    "url": "https://www.ospreypublishing.com/ca/discover/osprey-publishing/machine-of-the-month/beutepanzers-of-world-war-ii/",
    "title": "Osprey — Beutepanzers of World War II"
  },
  "PRISE022": {
    "url": "https://www.tankarchives.com/2013/10/valentines-and-panthers.html?m=0",
    "title": "Tank Archives — Valentines and Panthers"
  },
  "PRISE024": {
    "url": "https://www.assocarri.it/old/Storia/Storia_Parri.pdf",
    "title": "Maurizio Parri — Tracce di cingolo, histoire des carristes"
  },
  "PRISE025": {
    "url": "https://www.assocarri.it/old/Storia/Storia_Parri.pdf",
    "title": "Maurizio Parri — Tracce di cingolo, histoire des carristes"
  },
  "PRISE029": {
    "url": "https://edukacja.ipn.gov.pl/download/210/1184957/BitwaoPabianicestronainternetowa.pdf",
    "title": "IPN — Bitwa o Pabianice"
  },
  "PRISE033": {
    "url": "https://www.ospreypublishing.com/ca/discover/osprey-publishing/machine-of-the-month/beutepanzers-of-world-war-ii/",
    "title": "Osprey — Beutepanzers, tableau juin 1943"
  },
  "PRISE037": {
    "url": "https://collection.nam.ac.uk/detail.php?acc=1975-03-63-19-104",
    "title": "National Army Museum — Firefly repris près de Trun"
  }
};
  Object.assign(files, {
  "GER_V_7": "images/GER_V_7-20261116.webp",
  "PS_GER_V_7": "images/GER_V_7-20261116.webp",
  "GER_V_10_5": "images/GER_V_10_5-20261116.webp",
  "GER_V_JAGDPZ_IV": "images/GER_V_JAGDPZ_IV-20261116.webp",
  "GER_APPUI_PANZERSCHRECK": "images/GER_APPUI_PANZERSCHRECK-20261116.2.webp",
  "GER_APPUI_SNIPER": "images/GER_APPUI_SNIPER-20261116.webp",
  "GER_APPUI_PAK38": "images/GER_APPUI_PAK38-20261116.webp"
});
  Object.assign(captions, {
  "images/GER_V_7-20261116.webp": [
    "Europe, 1943",
    "Tracteurs semi-chenillés Sd.Kfz. 7"
  ],
  "images/GER_V_10_5-20261116.webp": [
    "Europe, printemps 1944",
    "Sd.Kfz. 10/5 et son équipage"
  ],
  "images/GER_V_JAGDPZ_IV-20261116.webp": [
    "Europe occidentale, 1944",
    "L’équipage rejoint son Jagdpanzer IV"
  ],
  "images/GER_APPUI_PANZERSCHRECK-20261116.2.webp": [
    "Europe occidentale, automne 1944",
    "Équipe de Panzerschreck en position"
  ],
  "images/GER_APPUI_SNIPER-20261116.webp": [
    "Europe occidentale, 1944",
    "Tireur d’élite allemand dans un atelier ferroviaire"
  ],
  "images/GER_APPUI_PAK38-20261116.webp": [
    "Europe, 1944",
    "Les servants du Pak 38 font une pause"
  ]
});
  Object.assign(files, {
  "PS_CAPTURE_PRISE002_PS_FR_B1": "images/PS_CAPTURE_PRISE002_PS_FR_B1-20261116.3.webp",
  "PS_CAPTURE_PRISE003_PS_FR_S35": "images/PS_CAPTURE_PRISE003_PS_FR_S35-20261116.3.webp",
  "PS_CAPTURE_PRISE013_PS_BRI_V_MATILDA_II": "images/PS_CAPTURE_PRISE013_PS_BRI_V_MATILDA_II-20261116.3.webp",
  "GER_V_TIGER_I": "images/GER_V_TIGER_I-20261116.3.webp",
  "GER_V_234_2": "images/GER_V_234_2-20261116.3.webp"
});
  Object.assign(captions, {
  "images/PS_CAPTURE_PRISE002_PS_FR_B1-20261116.3.webp": [
    "Jersey, 1942",
    "B1 bis de prise allemand"
  ],
  "images/PS_CAPTURE_PRISE003_PS_FR_S35-20261116.3.webp": [
    "Nord de l’Union soviétique, septembre 1941",
    "Somua S35 de prise allemand"
  ],
  "images/PS_CAPTURE_PRISE013_PS_BRI_V_MATILDA_II-20261116.3.webp": [
    "Désert occidental, 1941",
    "L’équipage allemand du Matilda II se rend"
  ],
  "images/GER_V_TIGER_I-20261116.3.webp": [
    "Normandie, été 1944",
    "Tigre I"
  ],
  "images/GER_V_234_2-20261116.3.webp": [
    "Europe occidentale, 1944",
    "Puma devant un Greyhound en flammes"
  ]
});
  Object.assign(files, {
  "GER_APPUI_MG42": "images/GER_APPUI_MG42-20261116.4.webp",
  "GER_V_CAMION": "images/GER_V_CAMION-20261116.4.webp",
  "GER_APPUI_LEFH": "images/GER_APPUI_LEFH-20261116.4.webp",
  "GER_APPUI_PAK40": "images/GER_APPUI_PAK40-20261116.4.webp",
  "GER_APPUI_LF": "images/GER_APPUI_LF-20261116.4.webp",
  "PS_GER_V_CAMION": "images/GER_V_CAMION-20261116.4.webp"
});
  Object.assign(captions, {
  "images/GER_APPUI_MG42-20261116.4.webp": [
    "Europe occidentale, 1944",
    "Équipe de MG 42"
  ],
  "images/GER_V_CAMION-20261116.4.webp": [
    "Sicile, été 1943",
    "Opel Blitz transportant des fantassins"
  ],
  "images/GER_APPUI_LEFH-20261116.4.webp": [
    "Europe, été 1944",
    "Les servants s’affairent autour du leFH 18(M)"
  ],
  "images/GER_APPUI_PAK40-20261116.4.webp": [
    "Normandie, été 1944",
    "Équipe de Pak 40 en position"
  ],
  "images/GER_APPUI_LF-20261116.4.webp": [
    "Europe occidentale, 1944",
    "Équipe de lance-flammes allemande"
  ]
});
  Object.assign(files, {"GER_V_250":"images/GER_V_250-20261117.1.webp","GER_APPUI_MORTIER":"images/GER_APPUI_MORTIER-20261117.1.webp"});
  Object.assign(captions, {"images/GER_V_250-20261117.1.webp":["Afrique du Nord","Sd.Kfz. 250 de commandement, scène inspirée de la photo de Rommel"],"images/GER_APPUI_MORTIER-20261117.1.webp":["Monte Cassino, 1944","Équipe de mortier des parachutistes allemands"]});
  Object.assign(files, {"GER_V_HUMMEL":"images/GER_V_HUMMEL-20261117.2.webp","PS_CAPTURE_PRISE012_PS_SOV_V_T34":"images/PS_CAPTURE_PRISE012_PS_SOV_V_T34-20261117.2.webp"});
  Object.assign(captions, {"images/GER_V_HUMMEL-20261117.2.webp":["Front de l’Est, 1943","Hummel n° 161"],"images/PS_CAPTURE_PRISE012_PS_SOV_V_T34-20261117.2.webp":["Près de Kharkiv, avril 1943","T-34/76 de prise en service allemand"]});
  Object.assign(files, {"PS_FR_P16":"images/PS_FR_P16-20261117.3.webp","PS_FR_AMR33":"images/PS_FR_AMR33-20261117.3.webp","PS_FR_FCM36":"images/PS_FR_FCM36-20261117.3.webp","PS_FR_AMC35":"images/PS_FR_AMC35-20261117.4.webp","PS_FR_H35":"images/PS_FR_H35-20261117.4.webp"});
  Object.assign(captions, {"images/PS_FR_P16-20261117.3.webp":["France, 1940","L’équipage du Panhard-Schneider P16"],"images/PS_FR_AMR33-20261117.3.webp":["France, 1940","AMR 33"],"images/PS_FR_FCM36-20261117.3.webp":["France, avant-guerre","FCM 36 en défilé"],"images/PS_FR_AMC35-20261117.4.webp":["France, 1940","AMC 35"],"images/PS_FR_H35-20261117.4.webp":["France, 1940","Hotchkiss H35/H39"]});
  files.FR_APPUI_HOTCHKISS1914 = "images/FR_APPUI_HOTCHKISS1914-20261117.4.webp";
  captions["images/FR_APPUI_HOTCHKISS1914-20261117.4.webp"] = ["France, 1940", "Équipe de mitrailleuse Hotchkiss modèle 1914"];
  Object.assign(files, {
  "GER_V_250_9": "images/GER_V_250_9-20261120.1.webp",
  "PS_GER_V_250_9": "images/GER_V_250_9-20261120.1.webp",
  "GER_V_250_10_11": "images/GER_V_250_10_11-20261120.1.webp",
  "GER_V_PZ_IV": "images/GER_V_PZ_IV-20261120.1.webp",
  "GER_V_TIGRE_II": "images/GER_V_TIGRE_II-20261120.1.webp",
  "PS_FIN_V_STUG": "images/PS_FIN_V_STUG-20261120.1.webp"
});
  Object.assign(captions, {
  "images/GER_V_250_9-20261120.1.webp": [
    "Front de l’Est, 1944",
    "Sd.Kfz. 250/9"
  ],
  "images/GER_V_250_10_11-20261120.1.webp": [
    "Front de l’Est, 1942",
    "Sd.Kfz. 250/11"
  ],
  "images/GER_V_PZ_IV-20261120.1.webp": [
    "Front de l’Est, été 1943",
    "Panzer IV à l’attaque"
  ],
  "images/GER_V_TIGRE_II-20261120.1.webp": [
    "Allemagne, 1944",
    "Tiger II"
  ],
  "images/PS_FIN_V_STUG-20261120.1.webp": [
    "Finlande, été 1944",
    "Colonne de StuG III finlandais"
  ]
});
  Object.assign(files, {
  "GER_V_NASHORM": "images/GER_V_NASHORM-20261120.2.webp",
  "GER_V_WESPE": "images/GER_V_WESPE-20261120.2.webp",
  "GER_V_STUMMEL": "images/GER_V_STUMMEL-20261120.2.webp",
  "GER_V_JAGDTIGER": "images/GER_V_JAGDTIGER-20261120.2.webp"
});
  Object.assign(captions, {
  "images/GER_V_NASHORM-20261120.2.webp": [
    "Front de l’Est, 1943",
    "Nashorn"
  ],
  "images/GER_V_WESPE-20261120.2.webp": [
    "Front de l’Est, 1944",
    "Wespe n° 262"
  ],
  "images/GER_V_STUMMEL-20261120.2.webp": [
    "Europe occidentale, 1944",
    "Sd.Kfz. 250/8 n° 425"
  ],
  "images/GER_V_JAGDTIGER-20261120.2.webp": [
    "Allemagne, printemps 1945",
    "Jagdtiger"
  ]
});
  files.GER_V_STUG = "images/GER_V_STUG-20261121.1.webp";
  captions["images/GER_V_STUG-20261121.1.webp"] = ["Nord de la France, 1943","StuG III"];
  Object.assign(files, {
  "CAPTURE_PRISE037_BRI_V_FIREFLY": "images/CAPTURE_PRISE037_BRI_V_FIREFLY-20261129.1.webp",
  "PS_CAPTURE_PRISE019_PS_FR_R35": "images/PS_CAPTURE_PRISE019_PS_FR_R35-20261129.1.webp",
  "PS_CAPTURE_PRISE012_PS_SOV_V_T34": "images/PS_CAPTURE_PRISE012_PS_SOV_V_T34-20261129.1.webp",
  "CAPTURE_PRISE012_SOV_V_T34_76": "images/PS_CAPTURE_PRISE012_PS_SOV_V_T34-20261129.1.webp",
  "GER_V_STUH": "images/GER_V_STUH-20261129.1.webp"
});
  Object.assign(captions, {
  "images/CAPTURE_PRISE037_BRI_V_FIREFLY-20261129.1.webp": [
    "Normandie, 1944",
    "Sherman Firefly de prise"
  ],
  "images/PS_CAPTURE_PRISE019_PS_FR_R35-20261129.1.webp": [
    "France, 1943",
    "Renault R35 de prise en service allemand"
  ],
  "images/PS_CAPTURE_PRISE012_PS_SOV_V_T34-20261129.1.webp": [
    "Front de l’Est, 1943",
    "T-34/76 de prise en service allemand"
  ],
  "images/GER_V_STUH-20261129.1.webp": [
    "Front de l’Est, septembre 1943",
    "StuH 42"
  ]
});
  delete captions["images/PS_CAPTURE_PRISE012_PS_SOV_V_T34-20261117.2.webp"];
  Object.assign(files, {
  "PS_CAPTURE_PRISE018_PS_SOV_V_T70": "images/PS_CAPTURE_PRISE018_PS_SOV_V_T70-20261129.2.webp",
  "CAPTURE_PRISE018_SOV_V_T70": "images/PS_CAPTURE_PRISE018_PS_SOV_V_T70-20261129.2.webp",
  "PS_CAPTURE_PRISE017_PS_SOV_V_KV2": "images/PS_CAPTURE_PRISE017_PS_SOV_V_KV2-20261129.2.webp",
  "CAPTURE_PRISE017_SOV_V_KV2": "images/PS_CAPTURE_PRISE017_PS_SOV_V_KV2-20261129.2.webp",
  "PS_CAPTURE_PRISE033_PS_SOV_V_T26": "images/PS_CAPTURE_PRISE033_PS_SOV_V_T26-20261129.2.webp"
});
  Object.assign(captions, {
  "images/PS_CAPTURE_PRISE018_PS_SOV_V_T70-20261129.2.webp": [
    "Front de l’Est, 1943",
    "T-70 de prise en service allemand"
  ],
  "images/PS_CAPTURE_PRISE017_PS_SOV_V_KV2-20261129.2.webp": [
    "Front de l’Est",
    "Des soldats allemands examinent un KV-2 capturé"
  ],
  "images/PS_CAPTURE_PRISE033_PS_SOV_V_T26-20261129.2.webp": [
    "Front de l’Est, été–automne 1941",
    "T-26 capturé"
  ]
});
  Object.assign(files, {
  "GER_V_STURMPZ": "images/GER_V_STURMPZ-20261129.3.webp",
  "GER_V_HETZER": "images/GER_V_HETZER-20261129.3.webp",
  "GER_V_STUH": "images/GER_V_STUH-20261129.3.webp"
});
  Object.assign(captions, {
  "images/GER_V_STURMPZ-20261129.3.webp": [
    "Italie, printemps 1944",
    "Brummbär de la Sturmpanzer-Abteilung 216"
  ],
  "images/GER_V_HETZER-20261129.3.webp": [
    "Usines Škoda, Plzeň, Tchécoslovaquie",
    "Jagdpanzer 38(t) Hetzer"
  ],
  "images/GER_V_STUH-20261129.3.webp": [
    "Front de l’Est, septembre 1943",
    "StuH 42"
  ]
});
  delete captions["images/GER_V_HETZER-visuels04.webp"];
  delete captions["images/GER_V_STUH-20261129.1.webp"];
  // Lot validé par David le 29 novembre : publication 20261129.4.
  Object.assign(files, {
  "USA_V_M3_SCOUT": "images/USA_V_M3_SCOUT-20261129.4.webp",
  "PS_USA_V_M3_SCOUT": "images/USA_V_M3_SCOUT-20261129.4.webp",
  "USA_V_M3_75": "images/USA_V_M3_75-20261129.4.webp",
  "PS_USA_V_M3_75": "images/USA_V_M3_75-20261129.4.webp",
  "USA_V_STUART": "images/USA_V_STUART-20261129.4.webp",
  "PS_USA_V_STUART": "images/USA_V_STUART-20261129.4.webp",
  "USA_V_SHERMAN76": "images/USA_V_SHERMAN76-20261129.4.webp",
  "USA_V_SHERMAN": "images/USA_V_SHERMAN-20261129.4.webp",
  "PS_USA_V_SHERMAN": "images/USA_V_SHERMAN-20261129.4.webp",
  "PS_ITA_V_LANCIA": "images/PS_ITA_V_LANCIA-20261129.4.webp"
});
  Object.assign(captions, {
  "images/USA_V_M3_SCOUT-20261129.4.webp": [
    "Camp Forrest, 1942",
    "M3A1 White Scout Car"
  ],
  "images/USA_V_M3_75-20261129.4.webp": [
    "Tunisie, 1943",
    "M3 75 mm Gun Motor Carriage"
  ],
  "images/USA_V_STUART-20261129.4.webp": [
    "2e division blindée américaine",
    "M5 Stuart"
  ],
  "images/USA_V_SHERMAN76-20261129.4.webp": [
    "1945",
    "M4A3(76)W Sherman"
  ],
  "images/USA_V_SHERMAN-20261129.4.webp": [
    "Deckenbach, 1945",
    "M4 Sherman de la 7e division blindée"
  ],
  "images/PS_ITA_V_LANCIA-20261129.4.webp": [
    "Armée italienne",
    "Lancia 1ZM"
  ]
});
  delete captions["images/USA_V_SHERMAN.webp"];
  // Deux propositions italiennes validées pour publication 20261129.5.
  files["PS_ITA_V_SL40"] = "images/PS_ITA_V_SL40-20261129.5.webp";
  captions["images/PS_ITA_V_SL40-20261129.5.webp"] = ["Armée italienne","Semovente L40 da 47/32"];
  files["PS_ITA_V_AB41"] = "images/PS_ITA_V_AB41-20261129.5.webp";
  captions["images/PS_ITA_V_AB41-20261129.5.webp"] = ["Armée italienne","SPA Autoblinda AB 41"];
  // Lot validé pour publication le 30 novembre 2026.
  files["SOV_V_GAZ67"] = "images/SOV_V_GAZ67-20261130.1.webp";
  captions["images/SOV_V_GAZ67-20261130.1.webp"] = ["Armée soviétique","GAZ-67"];
  files["PS_FR_B1"] = "images/PS_FR_B1-20261130.1.webp";
  captions["images/PS_FR_B1-20261130.1.webp"] = ["Beaumont, Belgique, 1940","B1 bis n°332 « Marne », 37e BCC"];
  files["SOV_V_ISU122"] = "images/SOV_V_ISU122-20261130.1.webp";
  captions["images/SOV_V_ISU122-20261130.1.webp"] = ["Camouflage hivernal","ISU-122"];
  // Deux images fournies et autorisées par David, 30 novembre 2026.
  files["SOV_V_SU85"] = "images/SOV_V_SU85-20261130.2.webp";
  captions["images/SOV_V_SU85-20261130.2.webp"] = ["Prusse-Orientale","SU-85"];
  files["SOV_V_M4_SHERMAN"] = "images/SOV_V_M4_SHERMAN-20261130.2.webp";
  captions["images/SOV_V_M4_SHERMAN-20261130.2.webp"] = ["Crimée, avril 1944","M4 Sherman de la 63e brigade de chars de la Garde"];
  // Six visuels et Humber de prise validés le 13 décembre 2026.
  files["USA_APPUI_M1_57"] = "images/USA_APPUI_M1_57-20261213.1.webp";
  captions["images/USA_APPUI_M1_57-20261213.1.webp"] = ["Front de la Sarre, 1944","Canon américain de 57 mm, 3e Armée"];
  files["GALERIE_SOV_ZIS3"] = "images/GALERIE_SOV_ZIS3-20261213.1.webp";
  captions["images/GALERIE_SOV_ZIS3-20261213.1.webp"] = ["Berlin, 1945","Canon soviétique ZiS-3 de 76 mm"];
  files["GALERIE_SOV_DODGE_WC"] = "images/GALERIE_SOV_DODGE_WC-20261213.1.webp";
  captions["images/GALERIE_SOV_DODGE_WC-20261213.1.webp"] = ["Berlin, 4 mai 1945","Dodge WC et artillerie soviétique"];
  files["GALERIE_USA_105"] = "images/GALERIE_USA_105-20261213.1.webp";
  captions["images/GALERIE_USA_105-20261213.1.webp"] = ["Forêt de Wenau, 1944","Obusier américain de 105 mm, 1re Armée"];
  files["PS_CAPTURE_PRISE042_PS_BRI_V_HUMBER_ATC"] = "images/PS_CAPTURE_PRISE042_PS_BRI_V_HUMBER_ATC-20261213.1.webp";
  captions["images/PS_CAPTURE_PRISE042_PS_BRI_V_HUMBER_ATC-20261213.1.webp"] = ["Afrique du Nord","Humber de prise en service allemand"];
  files["BRI_V_ACHILLE"] = "images/BRI_V_ACHILLE-20261213.1.webp";
  captions["images/BRI_V_ACHILLE-20261213.1.webp"] = ["Armée britannique","M10 Achilles"];
  captureSources.PRISE042 = {"url":"https://www.polska-zbrojna.pl/home/articleshow/30983?t=Humber-z-armii-Andersa-wroci-do-Polski","title":"Polska Zbrojna — Humber capturés par l’Afrika Korps"};
  // Six véhicules fournis et validés, 13 décembre 2026.
  files["PS_BRI_V_STUART"] = "images/PS_BRI_V_STUART-20261213.2.webp";
  captions["images/PS_BRI_V_STUART-20261213.2.webp"] = ["Armée britannique","M3A1 Stuart « Honey »"];
  files["PS_CAPTURE_PRISE043_PS_POL_V_TKS"] = "images/PS_CAPTURE_PRISE043_PS_POL_V_TKS-20261213.2.webp";
  captions["images/PS_CAPTURE_PRISE043_PS_POL_V_TKS-20261213.2.webp"] = ["TKS de prise","Service allemand"];
  files["GALERIE_VICKERS_E_B"] = "images/GALERIE_VICKERS_E_B-20261213.2.webp";
  captions["images/GALERIE_VICKERS_E_B-20261213.2.webp"] = ["Vickers Mark E","Type B à tourelle unique"];
  files["PS_POL_V_WZ34"] = "images/PS_POL_V_WZ34-20261213.2.webp";
  captions["images/PS_POL_V_WZ34-20261213.2.webp"] = ["Armée polonaise","Automitrailleuse wz.34"];
  files["PS_POL_V_7TP_DW"] = "images/PS_POL_V_7TP_DW-20261213.2.webp";
  captions["images/PS_POL_V_7TP_DW-20261213.2.webp"] = ["Armée polonaise","7TP dw à deux tourelles"];
  files["PS_POL_V_7TP_JW"] = "images/PS_POL_V_7TP_JW-20261213.2.webp";
  captions["images/PS_POL_V_7TP_JW-20261213.2.webp"] = ["Armée polonaise","7TP jw à tourelle unique"];
  captureSources.PRISE043 = {"url":"https://zbrojownia.cbw.wp.mil.pl/Content/5355/Przywracanie-pamieci-zbrojownia2.pdf#page=40","title":"Bibliothèque militaire centrale polonaise — TKS capturés en 1939"};
  // Correction : le profil polonais Vicker Mark E Type B existe p.53.
  files.PS_POL_V_VICKERS = "images/GALERIE_VICKERS_E_B-20261213.2.webp";
  files.PS_CAPTURE_PRISE044_PS_POL_V_VICKERS = "images/GALERIE_VICKERS_E_B-20261213.2.webp";
  const containedFiles = new Set(["images/GER_V_STUH-20261129.3.webp","images/USA_V_M3_SCOUT-20261129.4.webp","images/USA_V_M3_75-20261129.4.webp","images/USA_V_STUART-20261129.4.webp","images/USA_V_SHERMAN76-20261129.4.webp","images/USA_V_SHERMAN-20261129.4.webp","images/PS_ITA_V_LANCIA-20261129.4.webp"]);
  containedFiles.add("images/PS_ITA_V_SL40-20261129.5.webp");
  containedFiles.add("images/PS_ITA_V_AB41-20261129.5.webp");
  containedFiles.add("images/SOV_V_GAZ67-20261130.1.webp");
  containedFiles.add("images/PS_FR_B1-20261130.1.webp");
  containedFiles.add("images/SOV_V_ISU122-20261130.1.webp");
  containedFiles.add("images/SOV_V_SU85-20261130.2.webp");
  containedFiles.add("images/SOV_V_M4_SHERMAN-20261130.2.webp");
  const galleryLang = window.VFV_GALLERY_LANG || (new URLSearchParams(location.search).get('lang') === 'es' ? 'es' : 'fr');
  const gallerySpanish = galleryLang === 'es';
  const captureSourceTitlesEs = new Map([
    ["AWM 005042 — chars italiens réemployés à Tobrouk", "AWM 005042 — carros italianos reutilizados en Tobruk"],
    ["Char B1 bis — service allemand et retour en France", "Carro B1 bis — servicio alemán y regreso a Francia"],
    ["Bundesarchiv — Somua S35 allemand au front nord", "Bundesarchiv — Somua S35 alemán en el frente norte"],
    ["IWM — Cuckoo à Geijsteren", "IWM — Cuckoo en Geijsteren"],
    ["Bundesarchiv — T34/76 de prise près de Kharkiv", "Bundesarchiv — T34/76 capturado cerca de Járkov"],
    ["AWM — équipage allemand d’un Matilda repris par les Néo-Zélandais", "AWM — tripulación alemana de un Matilda recuperado por los neozelandeses"],
    ["IWM — Kübelwagen capturée utilisée par des aéroportés britanniques", "IWM — Kübelwagen capturado utilizado por paracaidistas británicos"],
    ["Maurizio Parri — Tracce di cingolo, histoire des carristes", "Maurizio Parri — Tracce di cingolo, historia de los carristas"],
    ["Osprey — Beutepanzers, tableau juin 1943", "Osprey — Beutepanzers, lámina de junio de 1943"],
    ["National Army Museum — Firefly repris près de Trun", "National Army Museum — Firefly capturado cerca de Trun"]
  ]);
  const captionsEs = {
  "images/GER_V_MOTO.webp": [
    "Italia, otoño de 1943",
    "Sidecar alemán"
  ],
  "images/GER_V_PANTHER.webp": [
    "Cerca de Saint-Lô, julio de 1944",
    "Panther en combate"
  ],
  "images/USA_V_SHERMAN.webp": [
    "Normandía, verano de 1944",
    "Sherman"
  ],
  "images/GER_V_221.webp": [
    "Norte de África, 1941",
    "Vehículo blindado Sd.Kfz. 221"
  ],
  "images/GER_V_222.webp": [
    "Desierto occidental, 1942",
    "Vehículo blindado Sd.Kfz. 222"
  ],
  "images/GER_V_251_1.webp": [
    "Ardenas, invierno de 1944–1945",
    "Sd.Kfz. 251/1"
  ],
  "images/PS_FR_S35-20261118.1.webp": [
    "En algún lugar de Francia, primavera de 1940",
    "Somua S35"
  ],
  "images/SOV_V_KV1.webp": [
    "Frente Oriental, 1942",
    "KV-1"
  ],
  "images/PS_CAPTURE_PRISE001_PS_ITA_V_M1139.webp": [
    "Cerca de Tobruk, 1941",
    "Fiat M11/39 capturado por los australianos"
  ],
  "images/BRI_V_CHURCHILL.webp": [
    "Normandía, verano de 1944",
    "Churchill"
  ],
  "images/USA_V_M8.webp": [
    "Normandía, verano de 1944",
    "M8 Greyhound"
  ],
  "images/PS_BEL_INF_1940_MMG.webp": [
    "Bélgica, mayo de 1940",
    "Equipo belga de ametralladora en posición"
  ],
  "images/PS_FR_AMD.webp": [
    "En algún lugar de Francia, mayo de 1940",
    "Un vehículo blindado Panhard 178 bloquea el paso en un puente"
  ],
  "images/SOV_V_T34_76.webp": [
    "Frente Oriental, verano de 1943",
    "T-34/76"
  ],
  "images/GER_V_PZ_III.webp": [
    "Frente Oriental, 1943",
    "Panzer III"
  ],
  "images/PS_BRI_V_MATILDA_II.webp": [
    "Norte de África, 1941",
    "Matilda II"
  ],
  "images/PS_SOV_V_T26.webp": [
    "Frente Oriental, 1941",
    "T-26"
  ],
  "images/PS_FIN_V_T26-20261114.2.webp": [
    "Frente finlandés, invierno de 1942–1943",
    "La tripulación descubre un T-26 capturado"
  ],
  "images/BRI_APPUI_VICKERS.webp": [
    "Europa occidental, 1944",
    "Tres servidores británicos descansan junto a su Vickers"
  ],
  "images/SOV_APPUI_SNIPER.webp": [
    "Stalingrado, invierno de 1942–1943",
    "Equipo de francotiradores soviéticos"
  ],
  "images/GER_V_231-v2.webp": [
    "Francia, 1940",
    "Sd.Kfz. 231 8-Rad"
  ],
  "images/GER_V_234_1-v2.webp": [
    "Europa occidental, 1944",
    "Sd.Kfz. 234/1"
  ],
  "images/GER_V_234_4-v2.webp": [
    "Europa occidental, 1945",
    "Sd.Kfz. 234/4"
  ],
  "images/GER_V_251_10-v2.webp": [
    "Europa occidental, 1944",
    "Sd.Kfz. 251/10"
  ],
  "images/GER_V_LUCHS-visuels03.webp": [
    "Normandía, verano de 1944",
    "Panzer II Ausf. L Luchs"
  ],
  "images/GER_V_KUBEL-visuels04.webp": [
    "Norte de África, 1942",
    "Kübelwagen"
  ],
  "images/GER_V_MARDER-20261117.5.webp": [
    "Frente Oriental, invierno de 1943–1944",
    "Marder III"
  ],
  "images/GER_V_HETZER-visuels04.webp": [
    "Europa, invierno de 1944–1945",
    "Jagdpanzer 38(t) Hetzer"
  ],
  "images/PS_BEL_V_CARDEN_LOYD-20261115.webp": [
    "Bélgica, 1940",
    "Carden-Loyd Mark VI de 47 mm en el taller"
  ],
  "images/USA_V_M7-20261115.webp": [
    "Francia, otoño de 1944",
    "M7 Priest estadounidense"
  ],
  "images/USA_V_JUMBO-20261115.webp": [
    "Cerca de Bastogne, diciembre de 1944",
    "La tripulación del Sherman Jumbo «First in Bastogne»"
  ],
  "images/USA_V_WOLVERINE-20261115.webp": [
    "Europa occidental, invierno de 1944–1945",
    "Cazacarros M10"
  ],
  "images/USA_APPUI_BAZOOKA-20261115.webp": [
    "Francia, 1944",
    "Un equipo estadounidense de bazuca descansa"
  ],
  "images/CAPTURE_PRISE022_GER_V_PANTHER-20261115.2.webp": [
    "Sector de Traby–Lida, julio de 1944",
    "Panther capturado por los soviéticos"
  ],
  "images/GRE_APPUI_MORTIER_81-20261115.2.webp": [
    "Alrededores de Konitsa, octubre de 1940",
    "Un equipo griego carga su mortero de 81 mm"
  ],
  "images/GER_V_7-20261116.webp": [
    "Europa, 1943",
    "Semiorugas tractores Sd.Kfz. 7"
  ],
  "images/GER_V_10_5-20261116.webp": [
    "Europa, primavera de 1944",
    "Sd.Kfz. 10/5 y su tripulación"
  ],
  "images/GER_V_JAGDPZ_IV-20261116.webp": [
    "Europa occidental, 1944",
    "La tripulación se reúne junto a su Jagdpanzer IV"
  ],
  "images/GER_APPUI_PANZERSCHRECK-20261116.2.webp": [
    "Europa occidental, otoño de 1944",
    "Equipo de Panzerschreck en posición"
  ],
  "images/GER_APPUI_SNIPER-20261116.webp": [
    "Europa occidental, 1944",
    "Francotirador alemán en un taller ferroviario"
  ],
  "images/GER_APPUI_PAK38-20261116.webp": [
    "Europa, 1944",
    "Los servidores del Pak 38 descansan"
  ],
  "images/PS_CAPTURE_PRISE002_PS_FR_B1-20261116.3.webp": [
    "Jersey, 1942",
    "B1 bis capturado por los alemanes"
  ],
  "images/PS_CAPTURE_PRISE003_PS_FR_S35-20261116.3.webp": [
    "Norte de la Unión Soviética, septiembre de 1941",
    "Somua S35 capturado por los alemanes"
  ],
  "images/PS_CAPTURE_PRISE013_PS_BRI_V_MATILDA_II-20261116.3.webp": [
    "Desierto occidental, 1941",
    "La tripulación alemana del Matilda II se rinde"
  ],
  "images/GER_V_TIGER_I-20261116.3.webp": [
    "Normandía, verano de 1944",
    "Tiger I"
  ],
  "images/GER_V_234_2-20261116.3.webp": [
    "Europa occidental, 1944",
    "Puma frente a un Greyhound en llamas"
  ],
  "images/GER_APPUI_MG42-20261116.4.webp": [
    "Europa occidental, 1944",
    "Equipo de MG 42"
  ],
  "images/GER_V_CAMION-20261116.4.webp": [
    "Sicilia, verano de 1943",
    "Opel Blitz transportando infantes"
  ],
  "images/GER_APPUI_LEFH-20261116.4.webp": [
    "Europa, verano de 1944",
    "Los servidores trabajan alrededor del leFH 18(M)"
  ],
  "images/GER_APPUI_PAK40-20261116.4.webp": [
    "Normandía, verano de 1944",
    "Equipo de Pak 40 en posición"
  ],
  "images/GER_APPUI_LF-20261116.4.webp": [
    "Europa occidental, 1944",
    "Equipo alemán de lanzallamas"
  ],
  "images/GER_V_250-20261117.1.webp": [
    "Norte de África",
    "Sd.Kfz. 250 de mando, escena inspirada en una fotografía de Rommel"
  ],
  "images/GER_APPUI_MORTIER-20261117.1.webp": [
    "Monte Cassino, 1944",
    "Equipo de mortero de los paracaidistas alemanes"
  ],
  "images/GER_V_HUMMEL-20261117.2.webp": [
    "Frente Oriental, 1943",
    "Hummel n.º 161"
  ],
  "images/PS_CAPTURE_PRISE012_PS_SOV_V_T34-20261117.2.webp": [
    "Cerca de Járkov, abril de 1943",
    "T-34/76 capturado en servicio alemán"
  ],
  "images/PS_FR_P16-20261117.3.webp": [
    "Francia, 1940",
    "La tripulación del Panhard-Schneider P16"
  ],
  "images/PS_FR_AMR33-20261117.3.webp": [
    "Francia, 1940",
    "AMR 33"
  ],
  "images/PS_FR_FCM36-20261117.3.webp": [
    "Francia, antes de la guerra",
    "FCM 36 en desfile"
  ],
  "images/PS_FR_AMC35-20261117.4.webp": [
    "Francia, 1940",
    "AMC 35"
  ],
  "images/PS_FR_H35-20261117.4.webp": [
    "Francia, 1940",
    "Hotchkiss H35/H39"
  ],
  "images/GER_V_250_9-20261120.1.webp": [
    "Frente Oriental, 1944",
    "Sd.Kfz. 250/9"
  ],
  "images/GER_V_250_10_11-20261120.1.webp": [
    "Frente Oriental, 1942",
    "Sd.Kfz. 250/11"
  ],
  "images/GER_V_PZ_IV-20261120.1.webp": [
    "Frente Oriental, verano de 1943",
    "Panzer IV al ataque"
  ],
  "images/GER_V_TIGRE_II-20261120.1.webp": [
    "Alemania, 1944",
    "Tiger II"
  ],
  "images/PS_FIN_V_STUG-20261120.1.webp": [
    "Finlandia, verano de 1944",
    "Columna de StuG III finlandeses"
  ],
  "images/GER_V_NASHORM-20261120.2.webp": [
    "Frente Oriental, 1943",
    "Nashorn"
  ],
  "images/GER_V_WESPE-20261120.2.webp": [
    "Frente Oriental, 1944",
    "Wespe n.º 262"
  ],
  "images/GER_V_STUMMEL-20261120.2.webp": [
    "Europa occidental, 1944",
    "Sd.Kfz. 250/8 n.º 425"
  ],
  "images/GER_V_JAGDTIGER-20261120.2.webp": [
    "Alemania, primavera de 1945",
    "Jagdtiger"
  ],
  "images/CAPTURE_PRISE037_BRI_V_FIREFLY-20261129.1.webp": [
    "Normandía, 1944",
    "Sherman Firefly capturado"
  ],
  "images/PS_CAPTURE_PRISE019_PS_FR_R35-20261129.1.webp": [
    "Francia, 1943",
    "Renault R35 capturado en servicio alemán"
  ],
  "images/PS_CAPTURE_PRISE012_PS_SOV_V_T34-20261129.1.webp": [
    "Frente Oriental, 1943",
    "T-34/76 capturado en servicio alemán"
  ],
  "images/GER_V_STUH-20261129.1.webp": [
    "Frente Oriental, septiembre de 1943",
    "StuH 42"
  ],
  "images/PS_CAPTURE_PRISE018_PS_SOV_V_T70-20261129.2.webp": [
    "Frente Oriental, 1943",
    "T-70 capturado en servicio alemán"
  ],
  "images/PS_CAPTURE_PRISE017_PS_SOV_V_KV2-20261129.2.webp": [
    "Frente Oriental",
    "Soldados alemanes examinan un KV-2 capturado"
  ],
  "images/PS_CAPTURE_PRISE033_PS_SOV_V_T26-20261129.2.webp": [
    "Frente Oriental, verano–otoño de 1941",
    "T-26 capturado"
  ],
  "images/GER_V_STURMPZ-20261129.3.webp": [
    "Italia, primavera de 1944",
    "Brummbär del Sturmpanzer-Abteilung 216"
  ],
  "images/GER_V_HETZER-20261129.3.webp": [
    "Fábricas Škoda, Plzeň, Checoslovaquia",
    "Jagdpanzer 38(t) Hetzer"
  ],
  "images/GER_V_STUH-20261129.3.webp": [
    "Frente Oriental, septiembre de 1943",
    "StuH 42"
  ],
  "images/USA_V_M3_SCOUT-20261129.4.webp": [
    "Camp Forrest, 1942",
    "M3A1 White Scout Car"
  ],
  "images/USA_V_M3_75-20261129.4.webp": [
    "Túnez, 1943",
    "M3 75 mm Gun Motor Carriage"
  ],
  "images/USA_V_STUART-20261129.4.webp": [
    "2.ª División Blindada estadounidense",
    "M5 Stuart"
  ],
  "images/USA_V_SHERMAN76-20261129.4.webp": [
    "1945",
    "M4A3(76)W Sherman"
  ],
  "images/USA_V_SHERMAN-20261129.4.webp": [
    "Deckenbach, 1945",
    "M4 Sherman de la 7.ª División Blindada"
  ],
  "images/PS_ITA_V_LANCIA-20261129.4.webp": [
    "Ejército italiano",
    "Lancia 1ZM"
  ]
};
  Object.assign(captionsEs, {
    "images/FR_APPUI_HOTCHKISS1914-20261117.4.webp": ["Francia, 1940", "Equipo de ametralladora Hotchkiss modelo 1914"],
    "images/GER_V_STUG-20261121.1.webp": ["Norte de Francia, 1943", "StuG III"],
    "images/PS_ITA_V_SL40-20261129.5.webp": ["Ejército italiano", "Semovente L40 da 47/32"],
    "images/PS_ITA_V_AB41-20261129.5.webp": ["Ejército italiano", "SPA Autoblinda AB 41"],
    "images/SOV_V_GAZ67-20261130.1.webp": ["Ejército soviético", "GAZ-67"],
    "images/PS_FR_B1-20261130.1.webp": ["Beaumont, Bélgica, 1940", "B1 bis n.º 332 « Marne », 37.º BCC"],
    "images/SOV_V_ISU122-20261130.1.webp": ["Camuflaje invernal", "ISU-122"],
    "images/SOV_V_SU85-20261130.2.webp": ["Prusia Oriental", "SU-85"],
    "images/SOV_V_M4_SHERMAN-20261130.2.webp": ["Crimea, abril de 1944", "M4 Sherman de la 63.ª Brigada de Tanques de la Guardia"]
  });
  delete captionsEs["images/USA_V_SHERMAN.webp"];
  delete captionsEs["images/GER_V_HETZER-visuels04.webp"];
  delete captionsEs["images/PS_CAPTURE_PRISE012_PS_SOV_V_T34-20261117.2.webp"];
  delete captionsEs["images/GER_V_STUH-20261129.1.webp"];
  Object.assign(captionsEs, {"images/USA_APPUI_M1_57-20261213.1.webp":["Frente del Sarre, 1944","Cañón estadounidense de 57 mm, 3.er Ejército"],"images/GALERIE_SOV_ZIS3-20261213.1.webp":["Berlín, 1945","Cañón soviético ZiS-3 de 76 mm"],"images/GALERIE_SOV_DODGE_WC-20261213.1.webp":["Berlín, 4 de mayo de 1945","Dodge WC y artillería soviética"],"images/GALERIE_USA_105-20261213.1.webp":["Bosque de Wenau, 1944","Obús estadounidense de 105 mm, 1.er Ejército"],"images/PS_CAPTURE_PRISE042_PS_BRI_V_HUMBER_ATC-20261213.1.webp":["Norte de África","Humber capturado en servicio alemán"],"images/BRI_V_ACHILLE-20261213.1.webp":["Ejército británico","M10 Achilles"]});
  captureSourceTitlesEs.set("Polska Zbrojna — Humber capturés par l’Afrika Korps", "Polska Zbrojna — Humber capturados por el Afrika Korps");
  containedFiles.add("images/USA_APPUI_M1_57-20261213.1.webp");
  containedFiles.add("images/GALERIE_SOV_ZIS3-20261213.1.webp");
  containedFiles.add("images/GALERIE_SOV_DODGE_WC-20261213.1.webp");
  containedFiles.add("images/GALERIE_USA_105-20261213.1.webp");
  containedFiles.add("images/PS_CAPTURE_PRISE042_PS_BRI_V_HUMBER_ATC-20261213.1.webp");
  containedFiles.add("images/BRI_V_ACHILLE-20261213.1.webp");
  Object.assign(captionsEs, {"images/PS_BRI_V_STUART-20261213.2.webp":["Ejército británico","M3A1 Stuart « Honey »"],"images/PS_CAPTURE_PRISE043_PS_POL_V_TKS-20261213.2.webp":["TKS capturado","Servicio alemán"],"images/GALERIE_VICKERS_E_B-20261213.2.webp":["Vickers Mark E","Tipo B de torre única"],"images/PS_POL_V_WZ34-20261213.2.webp":["Ejército polaco","Autoametralladora wz.34"],"images/PS_POL_V_7TP_DW-20261213.2.webp":["Ejército polaco","7TP dw de dos torres"],"images/PS_POL_V_7TP_JW-20261213.2.webp":["Ejército polaco","7TP jw de torre única"]});
  captureSourceTitlesEs.set("Bibliothèque militaire centrale polonaise — TKS capturés en 1939", "Biblioteca Militar Central polaca — TKS capturados en 1939");
  containedFiles.add("images/PS_BRI_V_STUART-20261213.2.webp");
  containedFiles.add("images/PS_CAPTURE_PRISE043_PS_POL_V_TKS-20261213.2.webp");
  containedFiles.add("images/GALERIE_VICKERS_E_B-20261213.2.webp");
  containedFiles.add("images/PS_POL_V_WZ34-20261213.2.webp");
  containedFiles.add("images/PS_POL_V_7TP_DW-20261213.2.webp");
  containedFiles.add("images/PS_POL_V_7TP_JW-20261213.2.webp");
  // Photos fournies et publication autorisée par David, 20261217.1. Contextes issus des fichiers fournis.
  Object.assign(files,{"PS_ITA_V_M1139":"images/PS_ITA_V_M1139-20261217.1.webp","PS_CAPTURE_PRISE001_PS_ITA_V_M1139":"images/PS_CAPTURE_PRISE001_PS_ITA_V_M1139-20261217.1.webp","PS_ITA_V_L640":"images/PS_ITA_V_L640-20261217.1.webp","PS_ITA_V_L335":"images/PS_ITA_V_L335-20261217.1.webp","PS_ITA_V_AB40":"images/PS_ITA_V_AB40-20261217.1.webp","PS_ITA_V_S9053":"images/PS_ITA_V_S9053-20261217.1.webp"});
  delete captions['images/PS_CAPTURE_PRISE001_PS_ITA_V_M1139.webp'];
  delete captionsEs['images/PS_CAPTURE_PRISE001_PS_ITA_V_M1139.webp'];
  Object.assign(captions,{"images/PS_ITA_V_M1139-20261217.1.webp":["Égypte, septembre 1940","Fiat M11/39 italien"],"images/PS_CAPTURE_PRISE001_PS_ITA_V_M1139-20261217.1.webp":["Près de Tobrouk, janvier 1941","Fiat M11/39 capturé par les Australiens"],"images/PS_ITA_V_L640-20261217.1.webp":["Balkans, été 1943","Fiat L6/40"],"images/PS_ITA_V_L335-20261217.1.webp":["Afrique du Nord, 1940","L3/35 examiné par un soldat britannique"],"images/PS_ITA_V_AB40-20261217.1.webp":["Pinerolo, Italie","Autoblinda AB 40"],"images/PS_ITA_V_S9053-20261217.1.webp":["Sicile, été 1943","Semovente da 90/53"]});
  Object.assign(captionsEs,{"images/PS_ITA_V_M1139-20261217.1.webp":["Egipto, septiembre de 1940","Fiat M11/39 italiano"],"images/PS_CAPTURE_PRISE001_PS_ITA_V_M1139-20261217.1.webp":["Cerca de Tobruk, enero de 1941","Fiat M11/39 capturado por los australianos"],"images/PS_ITA_V_L640-20261217.1.webp":["Balcanes, verano de 1943","Fiat L6/40"],"images/PS_ITA_V_L335-20261217.1.webp":["Norte de África, 1940","L3/35 examinado por un soldado británico"],"images/PS_ITA_V_AB40-20261217.1.webp":["Pinerolo, Italia","Autoblinda AB 40"],"images/PS_ITA_V_S9053-20261217.1.webp":["Sicilia, verano de 1943","Semovente da 90/53"]});
  containedFiles.add("images/PS_ITA_V_M1139-20261217.1.webp");
  containedFiles.add("images/PS_CAPTURE_PRISE001_PS_ITA_V_M1139-20261217.1.webp");
  containedFiles.add("images/PS_ITA_V_L640-20261217.1.webp");
  containedFiles.add("images/PS_ITA_V_L335-20261217.1.webp");
  containedFiles.add("images/PS_ITA_V_AB40-20261217.1.webp");
  containedFiles.add("images/PS_ITA_V_S9053-20261217.1.webp");
  // Photos fournies et publication autorisée par David, 20261218.1. Contextes issus des fichiers fournis.
  Object.assign(files,{"PS_CAPTURE_PRISE003_PS_FR_S35":"images/PS_CAPTURE_PRISE003_PS_FR_S35-20261218.1.webp","CAPTURE_PRISE016_SOV_V_KV1":"images/CAPTURE_PRISE016_SOV_V_KV1-20261218.1.webp","PS_CAPTURE_PRISE016_PS_SOV_V_KV1":"images/CAPTURE_PRISE016_SOV_V_KV1-20261218.1.webp","PS_ITA_V_S7518":"images/PS_ITA_V_S7518-20261218.1.webp","PS_CAPTURE_PRISE024_PS_FR_R35":"images/PS_CAPTURE_PRISE024_PS_FR_R35-20261218.1.webp","PS_ITA_V_M1441":"images/PS_ITA_V_M1441-20261218.1.webp"});
  delete captions['images/PS_CAPTURE_PRISE003_PS_FR_S35-20261116.3.webp'];
  delete captionsEs['images/PS_CAPTURE_PRISE003_PS_FR_S35-20261116.3.webp'];
  Object.assign(captions,{"images/PS_CAPTURE_PRISE003_PS_FR_S35-20261218.1.webp":["France, 1940","Somua S35 de prise allemand"],"images/CAPTURE_PRISE016_SOV_V_KV1-20261218.1.webp":["Front de l’Est","KV-1 de prise allemand"],"images/PS_ITA_V_S7518-20261218.1.webp":["Afrique du Nord, 1942","Semovente 75/18"],"images/PS_CAPTURE_PRISE024_PS_FR_R35-20261218.1.webp":["Sicile, 1942–1943","Renault R35 en service italien"],"images/PS_ITA_V_M1441-20261218.1.webp":["Armée italienne","Fiat M14/41"]});
  Object.assign(captionsEs,{"images/PS_CAPTURE_PRISE003_PS_FR_S35-20261218.1.webp":["Francia, 1940","Somua S35 capturado por los alemanes"],"images/CAPTURE_PRISE016_SOV_V_KV1-20261218.1.webp":["Frente oriental","KV-1 capturado por los alemanes"],"images/PS_ITA_V_S7518-20261218.1.webp":["Norte de África, 1942","Semovente 75/18"],"images/PS_CAPTURE_PRISE024_PS_FR_R35-20261218.1.webp":["Sicilia, 1942–1943","Renault R35 en servicio italiano"],"images/PS_ITA_V_M1441-20261218.1.webp":["Ejército italiano","Fiat M14/41"]});
  containedFiles.add("images/PS_CAPTURE_PRISE003_PS_FR_S35-20261218.1.webp");
  containedFiles.add("images/CAPTURE_PRISE016_SOV_V_KV1-20261218.1.webp");
  containedFiles.add("images/PS_ITA_V_S7518-20261218.1.webp");
  containedFiles.add("images/PS_CAPTURE_PRISE024_PS_FR_R35-20261218.1.webp");
  containedFiles.add("images/PS_ITA_V_M1441-20261218.1.webp");
  // Photos fournies et publication autorisée par David, 20261218.2. Contextes issus des fichiers fournis.
  Object.assign(files,{"FR_APPUI_MORTIER81":"images/FR_APPUI_MORTIER81-20261218.2.webp","FR_APPUI_25":"images/FR_APPUI_25-20261218.2.webp","PS_FR_D2":"images/PS_FR_D2-20261218.2.webp","PS_FR_AMD":"images/PS_FR_AMD-20261218.2.webp","PS_FR_LORRAINE38L":"images/PS_FR_LORRAINE38L-20261218.2.webp","PS_CAPTURE_PRISE025_PS_FR_S35":"images/PS_CAPTURE_PRISE025_PS_FR_S35-20261218.2.webp"});
  delete captions['images/PS_FR_AMD.webp'];
  delete captionsEs['images/PS_FR_AMD.webp'];
  Object.assign(captions,{"images/FR_APPUI_MORTIER81-20261218.2.webp":["Alpes françaises, 1940","Mortier Brandt de 81 mm modèle 1927/31"],"images/FR_APPUI_25-20261218.2.webp":["France, 1937","Canon antichar de 25 mm SA-L modèle 1934"],"images/PS_FR_D2-20261218.2.webp":["France, 1940","Renault D2 de deuxième série"],"images/PS_FR_AMD-20261218.2.webp":["Armée française","AMD Panhard 178 · immatriculation 190256"],"images/PS_FR_LORRAINE38L-20261218.2.webp":["France, 1940","Lorraine 38L VBCP et remorque chenillée"],"images/PS_CAPTURE_PRISE025_PS_FR_S35-20261218.2.webp":["Sardaigne, 1942","Somua S35 en service italien"]});
  Object.assign(captionsEs,{"images/FR_APPUI_MORTIER81-20261218.2.webp":["Alpes franceses, 1940","Mortero Brandt de 81 mm modelo 1927/31"],"images/FR_APPUI_25-20261218.2.webp":["Francia, 1937","Cañón anticarro de 25 mm SA-L modelo 1934"],"images/PS_FR_D2-20261218.2.webp":["Francia, 1940","Renault D2 de segunda serie"],"images/PS_FR_AMD-20261218.2.webp":["Ejército francés","AMD Panhard 178 · matrícula 190256"],"images/PS_FR_LORRAINE38L-20261218.2.webp":["Francia, 1940","Lorraine 38L VBCP con remolque de orugas"],"images/PS_CAPTURE_PRISE025_PS_FR_S35-20261218.2.webp":["Cerdeña, 1942","Somua S35 en servicio italiano"]});
  containedFiles.add("images/FR_APPUI_MORTIER81-20261218.2.webp");
  containedFiles.add("images/FR_APPUI_25-20261218.2.webp");
  containedFiles.add("images/PS_FR_D2-20261218.2.webp");
  containedFiles.add("images/PS_FR_AMD-20261218.2.webp");
  containedFiles.add("images/PS_FR_LORRAINE38L-20261218.2.webp");
  containedFiles.add("images/PS_CAPTURE_PRISE025_PS_FR_S35-20261218.2.webp");
  // Photos fournies et publication autorisée par David, 20261219.1. Contextes issus des fichiers fournis.
  Object.assign(files,{"CAPTURE_PRISE045_GER_V_STUG":"images/CAPTURE_PRISE045_GER_V_STUG-20261219.1.webp","CAPTURE_PRISE046_GER_V_251_1":"images/CAPTURE_PRISE046_GER_V_251_1-20261219.1.webp","PS_CAPTURE_PRISE046_PS_GER_V_251":"images/CAPTURE_PRISE046_GER_V_251_1-20261219.1.webp","CAPTURE_PRISE047_GER_V_250_9":"images/CAPTURE_PRISE047_GER_V_250_9-20261219.1.webp","PS_CAPTURE_PRISE047_PS_GER_V_250_9":"images/CAPTURE_PRISE047_GER_V_250_9-20261219.1.webp","CAPTURE_PRISE011_GER_V_PANTHER":"images/CAPTURE_PRISE011_GER_V_PANTHER-20261219.1.webp","USA_V_CHAFFEE":"images/USA_V_CHAFFEE-20261219.1.webp","USA_V_HELLCAT":"images/USA_V_HELLCAT-20261219.1.webp","USA_V_M8_SCOTT":"images/USA_V_M8_SCOTT-20261219.1.webp","PS_USA_V_M8_SCOTT":"images/USA_V_M8_SCOTT-20261219.1.webp","USA_V_M20":"images/USA_V_M20-20261219.1.webp","PS_USA_V_M20":"images/USA_V_M20-20261219.1.webp","PS_USA_V_HALFTRACK":"images/PS_USA_V_HALFTRACK-20261219.1.webp","GER_APPUI_LEIG18":"images/GER_APPUI_LEIG18-20261219.1.webp","SOV_V_SU76":"images/SOV_V_SU76-20261219.1.webp","PS_SOV_V_SU76":"images/SOV_V_SU76-20261219.1.webp","FR_APPUI_SNIPER":"images/FR_APPUI_SNIPER-20261219.1.webp"});
  delete captions['images/409d500cbad2569f5a35.webp'];
  delete captionsEs['images/409d500cbad2569f5a35.webp'];
  Object.assign(captions,{"images/CAPTURE_PRISE045_GER_V_STUG-20261219.1.webp":["Début 1945 · 104th Infantry Division américaine","StuG III Ausf. G de prise · casemate renforcée de béton"],"images/CAPTURE_PRISE046_GER_V_251_1-20261219.1.webp":["Schoppen, Belgique · 22 janvier 1945","Sd.Kfz. 251 Ausf. D · 1st Infantry Division américaine"],"images/CAPTURE_PRISE047_GER_V_250_9-20261219.1.webp":["Italie, 1943–1944","Sd.Kfz. 250/9 de prise allié"],"images/CAPTURE_PRISE011_GER_V_PANTHER-20261219.1.webp":["Pays-Bas, automne 1944 · Coldstream Guards","Panther « Cuckoo » en service britannique"],"images/USA_V_CHAFFEE-20261219.1.webp":["Petit-Tiers, Belgique · février 1945","M24 Chaffee à camouflage hivernal"],"images/USA_V_HELLCAT-20261219.1.webp":["Europe de l’Ouest, hiver 1944–1945","M18 Hellcat"],"images/USA_V_M8_SCOTT-20261219.1.webp":["Près de Karlsbrunn, Allemagne · 6 février 1945","M8 Scott · 106th Cavalry Group"],"images/USA_V_M20-20261219.1.webp":["Europe du Nord-Ouest, 1944–1945","M20 · 113th Cavalry Group"],"images/PS_USA_V_HALFTRACK-20261219.1.webp":["Allemagne, mars 1945","M3A1 Half-track « E-21 » sur un pont Treadway"],"images/GER_APPUI_LEIG18-20261219.1.webp":["Normandie, été 1944","Pièce d’infanterie de 7,5 cm leIG 18"],"images/SOV_V_SU76-20261219.1.webp":["Front de l’Est, 1943–1945","SU-76M · casemate bâchée"],"images/FR_APPUI_SNIPER-20261219.1.webp":["France, mai 1940","Binôme de tireur d’élite français · fusil Lebel à lunette"]});
  Object.assign(captionsEs,{"images/CAPTURE_PRISE045_GER_V_STUG-20261219.1.webp":["Principios de 1945 · 104th Infantry Division estadounidense","StuG III Ausf. G capturado · casamata reforzada con hormigón"],"images/CAPTURE_PRISE046_GER_V_251_1-20261219.1.webp":["Schoppen, Bélgica · 22 de enero de 1945","Sd.Kfz. 251 Ausf. D · 1st Infantry Division estadounidense"],"images/CAPTURE_PRISE047_GER_V_250_9-20261219.1.webp":["Italia, 1943–1944","Sd.Kfz. 250/9 capturado por los Aliados"],"images/CAPTURE_PRISE011_GER_V_PANTHER-20261219.1.webp":["Países Bajos, otoño de 1944 · Coldstream Guards","Panther « Cuckoo » en servicio británico"],"images/USA_V_CHAFFEE-20261219.1.webp":["Petit-Tiers, Bélgica · febrero de 1945","M24 Chaffee con camuflaje invernal"],"images/USA_V_HELLCAT-20261219.1.webp":["Europa occidental, invierno de 1944–1945","M18 Hellcat"],"images/USA_V_M8_SCOTT-20261219.1.webp":["Cerca de Karlsbrunn, Alemania · 6 de febrero de 1945","M8 Scott · 106th Cavalry Group"],"images/USA_V_M20-20261219.1.webp":["Europa noroccidental, 1944–1945","M20 · 113th Cavalry Group"],"images/PS_USA_V_HALFTRACK-20261219.1.webp":["Alemania, marzo de 1945","M3A1 Half-track « E-21 » sobre un puente Treadway"],"images/GER_APPUI_LEIG18-20261219.1.webp":["Normandía, verano de 1944","Cañón de infantería de 7,5 cm leIG 18"],"images/SOV_V_SU76-20261219.1.webp":["Frente oriental, 1943–1945","SU-76M · casamata cubierta con lona"],"images/FR_APPUI_SNIPER-20261219.1.webp":["Francia, mayo de 1940","Equipo de francotirador francés · fusil Lebel con mira telescópica"]});
  containedFiles.add("images/CAPTURE_PRISE045_GER_V_STUG-20261219.1.webp");
  containedFiles.add("images/CAPTURE_PRISE046_GER_V_251_1-20261219.1.webp");
  containedFiles.add("images/CAPTURE_PRISE047_GER_V_250_9-20261219.1.webp");
  containedFiles.add("images/CAPTURE_PRISE011_GER_V_PANTHER-20261219.1.webp");
  containedFiles.add("images/USA_V_CHAFFEE-20261219.1.webp");
  containedFiles.add("images/USA_V_HELLCAT-20261219.1.webp");
  containedFiles.add("images/USA_V_M8_SCOTT-20261219.1.webp");
  containedFiles.add("images/USA_V_M20-20261219.1.webp");
  containedFiles.add("images/PS_USA_V_HALFTRACK-20261219.1.webp");
  containedFiles.add("images/GER_APPUI_LEIG18-20261219.1.webp");
  containedFiles.add("images/SOV_V_SU76-20261219.1.webp");
  containedFiles.add("images/FR_APPUI_SNIPER-20261219.1.webp");
  if (gallerySpanish) Object.assign(captions, captionsEs);
  function image(id,label) {
    const file = files[id];
    return file ? renderFile(file,label) : '';
  }
  function renderFile(file,label) {
    const img = document.createElement('img');
    img.src = new URL(file,base);
    img.alt = (gallerySpanish ? 'Ilustración: ' : 'Illustration : ') + label;
    img.loading = 'lazy';
    img.style.cssText = 'width:100%;max-height:180px;object-fit:contain;aspect-ratio:4/3';
    if (containedFiles.has(file)) img.style.setProperty("object-fit", "contain", "important");
    const caption = captions[file];
    if (!caption) return img.outerHTML;
    const figure = document.createElement('figure');
    figure.className = 'vfv-illustration';
    const band = document.createElement('figcaption');
    const place = document.createElement('strong');
    place.textContent = caption[0];
    figure.title = gallerySpanish ? 'Recreación histórica generada por IA' : 'Reconstitution historique réalisée par IA';
    band.append(place, ' · ', caption[1]);
    const reference = captureSources[file.match(/CAPTURE_(PRISE\d+)_/)?.[1]];
    if (reference) {
      const link = document.createElement('a');
      link.href = reference.url;
      link.title = gallerySpanish ? (captureSourceTitlesEs.get(reference.title) || reference.title) : reference.title;
      link.setAttribute('aria-label',link.title);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.style.color = 'inherit';
      link.textContent = gallerySpanish ? 'Fuente histórica' : 'Source historique';
      band.append(' · ', link);
    }
    figure.append(img, band);
    return figure.outerHTML;
  }
  const style = document.createElement('style');
  style.textContent = '.vfv-illustration{position:relative;margin:0;width:100%;min-width:0;aspect-ratio:4/3;overflow:hidden;border-radius:inherit;text-align:left}.vfv-illustration img{display:block;width:100%!important;height:100%!important;max-height:none!important;object-fit:cover!important}.vfv-illustration figcaption{position:absolute;inset:auto 0 0;box-sizing:border-box;background:linear-gradient(transparent,rgba(0,0,0,.66));color:#fff;padding:8px 5px 4px;font:10px/1.2 system-ui;text-shadow:0 1px 2px #111;white-space:normal;overflow-wrap:anywhere}.vfv-illustration figcaption strong{font-weight:500}#offers .card-visual:has(.vfv-illustration){height:auto;max-height:none}.vfv-gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:16px}.garage-card .vehicle-photo .vfv-illustration{height:100%;aspect-ratio:auto}';
  document.head.append(style);
  window.VFVIllustrations = {image};
  const gallery = document.querySelector('.vfv-gallery');
  if (gallery) {
    for (const file of Object.keys(captions)) {
      gallery.insertAdjacentHTML('beforeend', renderFile(file, captions[file][1]));
    }
  }
  if (typeof vehicleIllustration !== 'function') return;
  const vehicle = vehicleIllustration;
  vehicleIllustration = v => {
    const html = image(v.id,v.nom_source);
    return html ? '<div class="vehicle-photo">'+html+'</div>' : vehicle(v);
  };
  const appui = appuiIllustration;
  appuiIllustration = o => {
    const nation = FORMATION_NATION[S.formation];
    const supportName = String(o.model?.modele || '') + ' ' + o.name;
    const german = nation === 'GER' || S.formation.startsWith('PS_GER_');
    const germanId = german && (
      /pak\s*40/i.test(supportName) ? 'GER_APPUI_PAK40'
      : /leIG\s*18/i.test(supportName.replace(/\s/g,'')) ? 'GER_APPUI_LEIG18'
      : /leFH\s*18/i.test(supportName) ? 'GER_APPUI_LEFH'
      : /lance[- ]flammes|\bLF\b/i.test(supportName+' '+(o.model?.type||'')) ? 'GER_APPUI_LF'
      : /MG\s*42|\bMMG\b/i.test(supportName+' '+(o.model?.type||'')) ? 'GER_APPUI_MG42'
      : /mortier|\bMo\.\s*M\b/i.test(supportName+' '+(o.model?.type||'')) ? 'GER_APPUI_MORTIER'
      : /panzerschreck/i.test(supportName) ? 'GER_APPUI_PANZERSCHRECK'
      : /sniper/i.test(supportName) ? 'GER_APPUI_SNIPER'
      : /pak\s*38/i.test(supportName) ? 'GER_APPUI_PAK38'
      : o.model?.type === 'Reco' || /reco.*k[üu]bel/i.test(supportName) ? 'GER_V_KUBEL' : '');
    const frenchHotchkiss = (nation === "FR" || S.formation.startsWith("PS_FR_")) && /hotchkiss\s*1914/i.test(supportName);
    const french = nation === 'FR' || S.formation.startsWith('PS_FR_');
    const frenchMortar81 = french && o.model?.equipe?.chef_armement === 'Mo.M' && /mortier/i.test(supportName);
    const frenchSniper = french && o.model?.type === 'Sniper';
    const french25 = french && o.model?.type === 'Canon A/C' && /25\s*mm/i.test(supportName);
    const americanM1 = (nation === 'USA' || S.formation.startsWith('PS_USA_')) && /M1\s*57\s*mm/i.test(supportName);
    const fallbackId = !o.capture && (germanId || (frenchSniper ? 'FR_APPUI_SNIPER' : '') || (frenchMortar81 ? 'FR_APPUI_MORTIER81' : '') || (french25 ? 'FR_APPUI_25' : '') || (americanM1 ? "USA_APPUI_M1_57" : "") || (frenchHotchkiss ? "FR_APPUI_HOTCHKISS1914" : /Vickers/i.test(supportName) ? 'VICKERS_APPUI'
      : (nation === 'USA' || S.formation.startsWith('PS_USA_')) && /bazooka/i.test(supportName) ? 'USA_APPUI_BAZOOKA'
      : (nation === 'URSS' || S.formation.startsWith('PS_SOV_')) && /sniper/i.test(supportName) ? 'SOV_SNIPER_APPUI' : ''));
    const html = image(S.formation+'_'+o.id,o.name) || image(fallbackId,o.name);
    if (html) return '<div class="card-visual">'+html+'</div>';
    if (FORMATION_NATION[S.formation]==='GER' && !o.capture && /pak\s*40/i.test(o.model?.modele || o.name))
      return '<div class="card-visual"><img loading="lazy" style="width:100%;height:100%;object-fit:contain" alt="Maquette de Pak 40" src="'+new URL('images/abecd68096d80e1b51cb.webp',base)+'"></div>';
    return appui(o);
  };
  render();
})();
