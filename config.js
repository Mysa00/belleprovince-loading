/* =====================================================================
   BELLE PROVINCE RP - ÉCRAN DE CHARGEMENT : RÉGLAGES
   Change ce que tu veux ici. Garde les guillemets et les virgules.
   ===================================================================== */
var BP_CONFIG = {

    // Le nom en gros et la ligne en dessous
    nomServeur: "Belle Province RP",
    sousTitre:  "QC · Add-ons Custom · 100 % Québécois",
    ville:      "Saint-Glinglin",

    // Lien Discord affiché en bas à droite (laisse "" pour le cacher).
    // Ce n'est pas un bouton : les joueurs ne peuvent pas cliquer pendant le chargement.
    discord: "",

    // Musique (fermée de base).
    // Pour en mettre une : copie un fichier .ogg dans le dossier musique/
    // et écris son nom ici, ex. "musique/hiver.ogg". Le .ogg marche partout
    // dans Gmod ; le .mp3 peut rester muet chez certains joueurs.
    // Le volume suit le réglage « volume de la musique » du joueur dans Gmod.
    musique: "",
    volumeMusique: 0.35,   // 0 à 1, multiplié par le volume du joueur

    // Petite météo pour l'ambiance (températures choisies au hasard)
    meteo: true,
    tempMin: -26,
    tempMax: -6,

    // Neige : nombre de flocons (moins = plus léger pour les vieux PC)
    flocons: 160,

    // Secondes entre deux astuces
    delaiAstuce: 7,

    // Les astuces qui défilent. Une par ligne, entre guillemets, suivie d'une virgule.
    astuces: [
        "Appuie sur F4 pour choisir ton métier : policier, paramédic, déneigeur, garagiste, maire et plus encore.",
        "Ton argent est plus en sécurité à la Caisse Belle Province : appuie sur E à un guichet. Ce qui est dans ton compte, tu le perds pas à ta mort.",
        "Besoin du staff ? Écris @ suivi de ton message dans le chat.",
        "Les imprimantes à billets sont dans F4 > Illégal. Surveille la chaleur : à 100 °C, t'as 2 minutes avant qu'elle saute.",
        "Pour un braquage, va voir le Fournisseur pour tes outils, pis le receleur pour revendre ton butin.",
        "Les braquages de banque prennent au moins 4 policiers connectés.",
        "Appuie sur B pour ouvrir la radio de tes écouteurs : 15 radios du Québec, juste dans tes oreilles.",
        "Dans un char : L pour les phares, les flèches pour les clignotants, 1 à 9 pour changer de siège.",
        "Ton char est magané ? Le mécano le répare, pis la pompe à essence te remplit le réservoir.",
        "Le Cultivateur se trouve dans F4 > Métiers > Milieu criminel. Arrose tes plants, sinon ils jaunissent.",
        "NLR : après ta mort, tu oublies ce qui s'est passé pis tu retournes pas sur les lieux pendant 5 minutes.",
        "Le hors-RP se fait avec // dans le chat.",
        "Pas de RDM, pas de VDM : on tue pas pis on écrase pas sans raison RP.",
        "L'hiver est rude à Saint-Glinglin : le Déneigeur gagne sa vie à ouvrir les rues.",
        "Appuie sur Tab pour voir les joueurs connectés."
    ]
};
