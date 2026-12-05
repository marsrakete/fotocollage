(() => {
  const CHRISTMAS_GROUP = Object.freeze({ de: "Weihnachten", en: "Christmas", fr: "Noël" });

  const HEARTS_GROUP = Object.freeze({ de: "Herzen & Blumen", en: "Hearts & Flowers", fr: "Cœurs et fleurs" });
  const CELEBRATIONS_GROUP = Object.freeze({ de: "Geburtstag & Feiern", en: "Birthdays & Celebrations", fr: "Anniversaires et fêtes" });
  const ANIMALS_GROUP = Object.freeze({ de: "Tiere", en: "Animals", fr: "Animaux" });
  const TRAVEL_GROUP = Object.freeze({ de: "Reisen & Camping", en: "Travel & Camping", fr: "Voyages et camping" });
  const PLACES_GROUP = Object.freeze({ de: "Länder & Bauwerke", en: "Countries & Buildings", fr: "Pays et monuments" });
  const GARDEN_GROUP = Object.freeze({ de: "Garten & Wetter", en: "Garden & Weather", fr: "Jardin et météo" });
  const SPACE_GROUP = Object.freeze({ de: "Sterne & Weltall", en: "Stars & Space", fr: "Étoiles et espace" });
  const SPORT_GROUP = Object.freeze({ de: "Sport & Gesten", en: "Sports & Gestures", fr: "Sport et gestes" });
  const OTHER_GROUP = Object.freeze({ de: "Sonstiges", en: "Miscellaneous", fr: "Divers" });

  const STENCIL_OPTIONS = Object.freeze([
    Object.freeze({
      id: "word",
      label: Object.freeze({ de: "Wort", en: "Word", fr: "Mot" }),
    }),
    Object.freeze({
      id: "heart",
      src: "./config/stencils/heart.svg",
      group: HEARTS_GROUP,
      label: Object.freeze({ de: "Herz", en: "Heart", fr: "Coeur" }),
    }),
    Object.freeze({
      id: "many-hearts",
      src: "./config/stencils/many-hearts.svg",
      group: HEARTS_GROUP,
      label: Object.freeze({ de: "Viele Herzen", en: "Many hearts", fr: "Beaucoup de coeurs" }),
    }),
    Object.freeze({
      id: "flower",
      src: "./config/stencils/flower.svg",
      group: HEARTS_GROUP,
      label: Object.freeze({ de: "Blume", en: "Flower", fr: "Fleur" }),
    }),
    Object.freeze({
      id: "rose",
      src: "./config/stencils/rose.svg",
      group: HEARTS_GROUP,
      label: Object.freeze({ de: "Rose", en: "Rose", fr: "Rose" }),
    }),
    Object.freeze({
      id: "birthday-cake",
      src: "./config/stencils/birthday-cake.svg",
      group: CELEBRATIONS_GROUP,
      label: Object.freeze({ de: "Geburtstagstorte", en: "Birthday cake", fr: "Gateau d'anniversaire" }),
    }),
    Object.freeze({
      id: "muffin",
      src: "./config/stencils/muffin.svg",
      group: CELEBRATIONS_GROUP,
      label: Object.freeze({ de: "Muffin", en: "Muffin", fr: "Muffin" }),
    }),
    Object.freeze({
      id: "gift",
      src: "./config/stencils/gift.svg",
      group: CELEBRATIONS_GROUP,
      label: Object.freeze({ de: "Geschenk", en: "Gift", fr: "Cadeau" }),
    }),
    Object.freeze({
      id: "balloon",
      src: "./config/stencils/balloon.svg",
      group: CELEBRATIONS_GROUP,
      label: Object.freeze({ de: "Ballon", en: "Balloon", fr: "Ballon" }),
    }),
    Object.freeze({
      id: "balloons-4",
      src: "./config/stencils/balloons-4.svg",
      group: CELEBRATIONS_GROUP,
      label: Object.freeze({ de: "4 Ballons", en: "4 balloons", fr: "4 ballons" }),
    }),
    Object.freeze({
      id: "balloons-50",
      src: "./config/stencils/balloons-50.svg",
      group: CELEBRATIONS_GROUP,
      label: Object.freeze({ de: "Ballons 50", en: "Balloons 50", fr: "Ballons 50" }),
    }),
    Object.freeze({
      id: "horse",
      src: "./config/stencils/horse.svg",
      group: ANIMALS_GROUP,
      label: Object.freeze({ de: "Pferd", en: "Horse", fr: "Cheval" }),
    }),
    Object.freeze({
      id: "piglet",
      src: "./config/stencils/piglet.svg",
      group: ANIMALS_GROUP,
      label: Object.freeze({ de: "Ferkel", en: "Piglet", fr: "Porcelet" }),
    }),
    Object.freeze({
      id: "stegosaurus",
      src: "./config/stencils/stegosaurus.svg",
      group: ANIMALS_GROUP,
      label: Object.freeze({ de: "Stegosaurus", en: "Stegosaurus", fr: "Stegosaurus" }),
    }),
    Object.freeze({
      id: "kraken",
      src: "./config/stencils/kraken.svg",
      group: ANIMALS_GROUP,
      label: Object.freeze({ de: "Krake", en: "Kraken", fr: "Kraken" }),
    }),
    Object.freeze({
      id: "camper-van",
      src: "./config/stencils/camper-van.svg",
      group: TRAVEL_GROUP,
      label: Object.freeze({ de: "Campingbulli", en: "Camper van", fr: "Van camping" }),
    }),
    Object.freeze({
      id: "tent",
      src: "./config/stencils/tent.svg",
      group: TRAVEL_GROUP,
      label: Object.freeze({ de: "Zelt", en: "Tent", fr: "Tente" }),
    }),
    Object.freeze({
      id: "ship",
      src: "./config/stencils/ship.svg",
      group: TRAVEL_GROUP,
      label: Object.freeze({ de: "Schiff", en: "Ship", fr: "Bateau" }),
    }),
    Object.freeze({
      id: "bicycle",
      src: "./config/stencils/bicycle.svg",
      group: TRAVEL_GROUP,
      label: Object.freeze({ de: "Fahrrad", en: "Bicycle", fr: "Velo" }),
    }),
    Object.freeze({
      id: "germany-map",
      src: "./config/stencils/germany-map.svg",
      group: PLACES_GROUP,
      label: Object.freeze({ de: "Deutschland-Karte", en: "Germany map", fr: "Carte Allemagne" }),
    }),
    Object.freeze({
      id: "france-map",
      src: "./config/stencils/france-map.svg",
      group: PLACES_GROUP,
      label: Object.freeze({ de: "Frankreich-Karte", en: "France map", fr: "Carte France" }),
    }),
    Object.freeze({
      id: "uk-map",
      src: "./config/stencils/uk-map.svg",
      group: PLACES_GROUP,
      label: Object.freeze({ de: "Vereinigtes Koenigreich", en: "United Kingdom map", fr: "Carte Royaume-Uni" }),
    }),
    Object.freeze({
      id: "house",
      src: "./config/stencils/house.svg",
      group: PLACES_GROUP,
      label: Object.freeze({ de: "Haus", en: "House", fr: "Maison" }),
    }),
    Object.freeze({
      id: "cologne-cathedral",
      src: "./config/stencils/cologne-cathedral.svg",
      group: PLACES_GROUP,
      label: Object.freeze({ de: "Kölner Dom", en: "Cologne Cathedral", fr: "Cathédrale de Cologne" }),
    }),
    Object.freeze({
      id: "cologne-cathedral-spires",
      src: "./config/stencils/cologne-cathedral-spires.svg",
      group: PLACES_GROUP,
      label: Object.freeze({ de: "Kölner Dom (spitze Türme)", en: "Cologne Cathedral (twin spires)", fr: "Cathédrale de Cologne (tours jumelles)" }),
    }),
    Object.freeze({
      id: "clover",
      src: "./config/stencils/clover.svg",
      group: GARDEN_GROUP,
      label: Object.freeze({ de: "Kleeblatt", en: "Clover", fr: "Trefle" }),
    }),
    Object.freeze({
      id: "two-apples",
      src: "./config/stencils/two-apples.svg",
      group: GARDEN_GROUP,
      label: Object.freeze({ de: "Zwei Aepfel", en: "Two apples", fr: "Deux pommes" }),
    }),
    Object.freeze({
      id: "watering-can",
      src: "./config/stencils/watering-can.svg",
      group: GARDEN_GROUP,
      label: Object.freeze({ de: "Giesskanne", en: "Watering can", fr: "Arrosoir" }),
    }),
    Object.freeze({
      id: "sun",
      src: "./config/stencils/sun.svg",
      group: GARDEN_GROUP,
      label: Object.freeze({ de: "Sonne", en: "Sun", fr: "Soleil" }),
    }),
    Object.freeze({
      id: "rain-cloud",
      src: "./config/stencils/rain-cloud.svg",
      group: GARDEN_GROUP,
      label: Object.freeze({ de: "Regenwolke", en: "Rain cloud", fr: "Nuage de pluie" }),
    }),
    Object.freeze({
      id: "lightning",
      src: "./config/stencils/lightning.svg",
      group: GARDEN_GROUP,
      label: Object.freeze({ de: "Blitz", en: "Lightning", fr: "Eclair" }),
    }),
    Object.freeze({
      id: "stars-3",
      src: "./config/stencils/stars-3.svg",
      group: SPACE_GROUP,
      label: Object.freeze({ de: "3 sechszackige Sterne", en: "3 six-pointed stars", fr: "3 etoiles a six branches" }),
    }),
    Object.freeze({
      id: "stars-5",
      src: "./config/stencils/stars-5.svg",
      group: SPACE_GROUP,
      label: Object.freeze({ de: "5 sechszackige Sterne", en: "5 six-pointed stars", fr: "5 etoiles a six branches" }),
    }),
    Object.freeze({
      id: "stars-6",
      src: "./config/stencils/stars-6.svg",
      group: SPACE_GROUP,
      label: Object.freeze({ de: "6 sechszackige Sterne", en: "6 six-pointed stars", fr: "6 etoiles a six branches" }),
    }),
    Object.freeze({
      id: "stars-7",
      src: "./config/stencils/stars-7.svg",
      group: SPACE_GROUP,
      label: Object.freeze({ de: "7 sechszackige Sterne", en: "7 six-pointed stars", fr: "7 etoiles a six branches" }),
    }),
    Object.freeze({
      id: "rocket",
      src: "./config/stencils/rocket.svg",
      group: SPACE_GROUP,
      label: Object.freeze({ de: "Rakete", en: "Rocket", fr: "Fusee" }),
    }),
    Object.freeze({
      id: "ball",
      src: "./config/stencils/ball.svg",
      group: SPORT_GROUP,
      label: Object.freeze({ de: "Ball", en: "Ball", fr: "Balle" }),
    }),
    Object.freeze({
      id: "medals",
      src: "./config/stencils/medals.svg",
      group: SPORT_GROUP,
      label: Object.freeze({ de: "Medaillen", en: "Medals", fr: "Medailles" }),
    }),
    Object.freeze({
      id: "thumbs-up",
      src: "./config/stencils/thumbs-up.svg",
      group: SPORT_GROUP,
      label: Object.freeze({ de: "Daumen hoch", en: "Thumbs up", fr: "Pouce leve" }),
    }),
    Object.freeze({
      id: "fist-bump",
      src: "./config/stencils/fist-bump.svg",
      group: SPORT_GROUP,
      label: Object.freeze({ de: "Fist Bump", en: "Fist bump", fr: "Poings" }),
    }),
    Object.freeze({
      id: "christmas-tree",
      src: "./config/stencils/christmas-tree.svg",
      group: CHRISTMAS_GROUP,
      label: Object.freeze({ de: "Weihnachtsbaum", en: "Christmas tree", fr: "Sapin de Noel" }),
    }),
    Object.freeze({
      id: "christmas-tree-solid",
      src: "./config/stencils/christmas-tree-solid.svg",
      group: CHRISTMAS_GROUP,
      label: Object.freeze({ de: "Weihnachtsbaum massiv", en: "Solid Christmas tree", fr: "Sapin de Noel plein" }),
    }),
    Object.freeze({
      id: "christmas-branch-candle",
      src: "./config/stencils/christmas-branch-candle.svg",
      group: CHRISTMAS_GROUP,
      label: Object.freeze({ de: "Tannenzweig mit Kerze", en: "Fir branch with candle", fr: "Branche de sapin avec bougie" }),
    }),
    Object.freeze({
      id: "christmas-star-tail",
      src: "./config/stencils/christmas-star-tail.svg",
      group: CHRISTMAS_GROUP,
      label: Object.freeze({ de: "Weihnachtsstern mit Schweif", en: "Christmas star with tail", fr: "Etoile de Noel avec trainee" }),
    }),
    Object.freeze({
      id: "christmas-star",
      src: "./config/stencils/christmas-star.svg",
      group: CHRISTMAS_GROUP,
      label: Object.freeze({ de: "Weihnachtsstern", en: "Christmas star", fr: "Etoile de Noel" }),
    }),
    Object.freeze({
      id: "nikolausszene",
      src: "./config/stencils/nikolausszene.svg",
      group: CHRISTMAS_GROUP,
      label: Object.freeze({ de: "Nikolausszene", en: "St. Nicholas scene", fr: "Scène de la Saint-Nicolas" }),
    }),
    Object.freeze({
      id: "nikolausstiefel",
      src: "./config/stencils/nikolausstiefel.svg",
      group: CHRISTMAS_GROUP,
      label: Object.freeze({ de: "Nikolausstiefel", en: "St. Nicholas boot", fr: "Botte de la Saint-Nicolas" }),
    }),
    Object.freeze({
      id: "nikolaus-bischof",
      src: "./config/stencils/nikolaus-bischof.svg",
      group: CHRISTMAS_GROUP,
      label: Object.freeze({ de: "Nikolaus mit Bischofsstab", en: "St. Nicholas with crozier", fr: "Saint Nicolas avec sa crosse" }),
    }),
    Object.freeze({
      id: "weihnachtsmann-kopf",
      src: "./config/stencils/weihnachtsmann-kopf.svg",
      group: CHRISTMAS_GROUP,
      label: Object.freeze({ de: "Weihnachtsmannkopf", en: "Santa Claus face", fr: "Visage du père Noël" }),
    }),
    Object.freeze({
      id: "splash",
      src: "./config/stencils/splash.svg",
      group: OTHER_GROUP,
      label: Object.freeze({ de: "Klecks", en: "Splash", fr: "Tache" }),
    }),
    Object.freeze({
      id: "stay-cool",
      src: "./config/stencils/stay-cool.svg",
      group: OTHER_GROUP,
      label: Object.freeze({ de: "Bleib cool", en: "Stay cool", fr: "Reste cool" }),
    }),
  ]);

  window.FOTOCOLLAGE_STENCIL_CONFIG = Object.freeze({
    STENCIL_OPTIONS,
  });
})();
