const ARMURE_DATA = {
  armures: [
    {
      source: "Livre de règle (2026)",
      palier: 1,
      nom: "Gambison",
      seuil_dommages_mineurs: 5,
      seuil_dommages_majeurs: 11,
      valeur_base: 3,
      aptitude: {
        nom: "Flexible",
        description: "+1 à l'Esquive",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 1,
      nom: "Armure de cuir",
      seuil_dommages_mineurs: 6,
      seuil_dommages_majeurs: 13,
      valeur_base: 3,
      aptitude: null,
    },
    {
      source: "Livre de règle (2026)",
      palier: 1,
      nom: "Cotte de mailles",
      seuil_dommages_mineurs: 7,
      seuil_dommages_majeurs: 15,
      valeur_base: 4,
      aptitude: {
        nom: "Lourd",
        description: "-1 à Esquive",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 1,
      nom: "Armure de plates",
      seuil_dommages_mineurs: 8,
      seuil_dommages_majeurs: 17,
      valeur_base: 4,
      aptitude: {
        nom: "Très lourd",
        description: "-2 à l'Esquive; -1 à l'Agilité",
      },
    },
    {
      source: "Livre de règle (2026, Tripaille et ripailles)",
      palier: 1,
      nom: "Habit matelassés",
      seuil_dommages_mineurs: 5,
      seuil_dommages_majeurs: 11,
      valeur_base: 3,
      aptitude: {
        nom: "Flexible",
        description: "+1 à l'Esquive",
      },
    },
    {
      source: "Livre de règle (2026, Tripaille et ripailles)",
      palier: 1,
      nom: "Tablier en cuir",
      seuil_dommages_mineurs: 6,
      seuil_dommages_majeurs: 13,
      valeur_base: 3,
      aptitude: null,
    },
    {
      source: "Livre de règle (2026, Tripaille et ripailles)",
      palier: 1,
      nom: "Armure en écorce",
      seuil_dommages_mineurs: 7,
      seuil_dommages_majeurs: 15,
      valeur_base: 4,
      aptitude: {
        nom: "Lourd",
        description: "-1 à Esquive",
      },
    },
    {
      source: "Livre de règle (2026, Tripaille et ripailles)",
      palier: 1,
      nom: "Cuirasse en plateau de pâtisseries",
      seuil_dommages_mineurs: 8,
      seuil_dommages_majeurs: 17,
      valeur_base: 4,
      aptitude: {
        nom: "Très lourd",
        description: "-2 à l'Esquive; -1 à l'Agilité",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 2,
      nom: "Gambison amélioré",
      seuil_dommages_mineurs: 7,
      seuil_dommages_majeurs: 16,
      valeur_base: 4,
      aptitude: {
        nom: "Flexible",
        description: "+1 à l'Esquive",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 2,
      nom: "Armure de cuir amélioré",
      seuil_dommages_mineurs: 9,
      seuil_dommages_majeurs: 20,
      valeur_base: 4,
      aptitude: null,
    },
    {
      source: "Livre de règle (2026)",
      palier: 2,
      nom: "Cotte de mailles amélioré",
      seuil_dommages_mineurs: 11,
      seuil_dommages_majeurs: 24,
      valeur_base: 5,
      aptitude: {
        nom: "Lourd",
        description: "-1 à Esquive",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 2,
      nom: "Armure de plates amélioré",
      seuil_dommages_mineurs: 13,
      seuil_dommages_majeurs: 28,
      valeur_base: 5,
      aptitude: {
        nom: "Très lourd",
        description: "-2 à l'Esquive; -1 à l'Agilité",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 2,
      nom: "Cotte de mailles d'Elundrian",
      seuil_dommages_mineurs: 9,
      seuil_dommages_majeurs: 21,
      valeur_base: 4,
      aptitude: {
        nom: "Défenseur",
        description:
          "Vous réduisez les dégâts magiques imminents d'un montant égal à votre Valeur d'armure avant de les appliquer à vos seuils de dégâts.",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 2,
      nom: "Armure d'ostriste",
      seuil_dommages_mineurs: 9,
      seuil_dommages_majeurs: 21,
      valeur_base: 4,
      aptitude: {
        nom: "Résilient",
        description:
          "Lancez un d6 avant de cocher votre dernier Emplacement d'armure. Sur un 6, vous réduisez la gravité des dégâts d'un seuil sans cocher d'Emplacement.",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 2,
      nom: "Cuirasse d'arbrefer",
      seuil_dommages_mineurs: 9,
      seuil_dommages_majeurs: 20,
      valeur_base: 4,
      aptitude: {
        nom: "Renforcé",
        description:
          "Lorsque vous cochez votre dernier Emplacement d'armure, augmentez vos seuils de dégâts de +2 jusqu'à ce que vous effaciez au moins un Emplacement d'armure",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 2,
      nom: "Armure flottante de Runetan",
      seuil_dommages_mineurs: 9,
      seuil_dommages_majeurs: 20,
      valeur_base: 4,
      aptitude: {
        nom: "Mouvant",
        description:
          "Lorsque vous êtes la cible d'une attaque, vous pouvez cocher un Emplacement d'armure pour imposer un désavantage au jet d'attaque.",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 2,
      nom: "Douce armure de Tyris",
      seuil_dommages_mineurs: 8,
      seuil_dommages_majeurs: 18,
      valeur_base: 5,
      aptitude: {
        nom: "Silencieux",
        description:
          "Vous gagnez un bonus de +2 aux jets pour vous déplacer en silence.",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 2,
      nom: "Armure de rosesauvage",
      seuil_dommages_mineurs: 11,
      seuil_dommages_majeurs: 23,
      valeur_base: 5,
      aptitude: {
        nom: "Optimiste",
        description:
          "Lorsque vous devriez dépenser un Espoir, vous pouvez cocher un Emplacement d'armure à la place.",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 3,
      nom: "Gambison Perfectionné",
      seuil_dommages_mineurs: 9,
      seuil_dommages_majeurs: 23,
      valeur_base: 5,
      aptitude: {
        nom: "Flexible",
        description: "+1 à l'Esquive",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 3,
      nom: "Armure de cuir Perfectionné",
      seuil_dommages_mineurs: 11,
      seuil_dommages_majeurs: 27,
      valeur_base: 5,
      aptitude: null,
    },
    {
      source: "Livre de règle (2026)",
      palier: 3,
      nom: "Cotte de mailles Perfectionné",
      seuil_dommages_mineurs: 13,
      seuil_dommages_majeurs: 31,
      valeur_base: 6,
      aptitude: {
        nom: "Lourd",
        description: "-1 à Esquive",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 3,
      nom: "Armure de plates Perfectionné",
      seuil_dommages_mineurs: 15,
      seuil_dommages_majeurs: 35,
      valeur_base: 6,
      aptitude: {
        nom: "Très lourd",
        description: "-2 à l'Esquive; -1 à l'Agilité",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 3,
      nom: "Élégante armure de Bellamoi",
      seuil_dommages_mineurs: 11,
      seuil_dommages_majeurs: 27,
      valeur_base: 5,
      aptitude: {
        nom: "Doré",
        description: "+1 à la Présence",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 3,
      nom: "Armure en écailles de dragon",
      seuil_dommages_mineurs: 11,
      seuil_dommages_majeurs: 27,
      valeur_base: 5,
      aptitude: {
        nom: "Impénétrable",
        description:
          "Une fois par court repes, vous pouvez cocher un Stress aulicu de votre dernie point de Blessure.",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 3,
      nom: "Armure de plates hérissée.",
      seuil_dommages_mineurs: 10,
      seuil_dommages_majeurs: 25,
      valeur_base: 5,
      aptitude: {
        nom: "Acéré",
        description:
          "Ajoutez un d4 au jet d'attaque lors d'une attaque réussie contre une cible en Milée.",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 3,
      nom: "Armure des lames",
      seuil_dommages_mineurs: 16,
      seuil_dommages_majeurs: 39,
      valeur_base: 6,
      aptitude: {
        nom: "Physique",
        description:
          "Vous ne pouvez pas cocher d'Emplacement d'armure pour réduire les dégâts magiques",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 3,
      nom: "Cape de Monett",
      seuil_dommages_mineurs: 16,
      seuil_dommages_majeurs: 39,
      valeur_base: 6,
      aptitude: {
        nom: "Magique",
        description:
          "Vous ne pouvez pas cocher d'Emplacement d' armure pour réduire les dégâts physiques.",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 3,
      nom: "Runes de fortification",
      seuil_dommages_mineurs: 17,
      seuil_dommages_majeurs: 43,
      valeur_base: 6,
      aptitude: {
        nom: "Douloureux",
        description:
          "Vous devez cocher un Stress chaque fois que vous cochez un Emplacement d'armure.",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 4,
      nom: "Gambison légendaire",
      seuil_dommages_mineurs: 11,
      seuil_dommages_majeurs: 32,
      valeur_base: 6,
      aptitude: {
        nom: "Flexible",
        description: "+1 à l'Esquive",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 4,
      nom: "Armure de cuir légendaire",
      seuil_dommages_mineurs: 13,
      seuil_dommages_majeurs: 36,
      valeur_base: 6,
      aptitude: null,
    },
    {
      source: "Livre de règle (2026)",
      palier: 4,
      nom: "Cotte de mailles légendaire",
      seuil_dommages_mineurs: 15,
      seuil_dommages_majeurs: 40,
      valeur_base: 7,
      aptitude: {
        nom: "Lourd",
        description: "-1 à Esquive",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 4,
      nom: "Armure de plates légendaire",
      seuil_dommages_mineurs: 17,
      seuil_dommages_majeurs: 44,
      valeur_base: 7,
      aptitude: {
        nom: "Très lourd",
        description: "-2 à l'Esquive; -1 à l'Agilité",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 4,
      nom: "Cotte de soie de Dunamis",
      seuil_dommages_mineurs: 13,
      seuil_dommages_majeurs: 36,
      valeur_base: 7,
      aptitude: {
        nom: "Temps ralenti",
        description:
          "Cochez un Emplacement d'armure pour lancer un d4 et ajouter son résultat comme bonus à votre Esquive contre une attaque imminente.",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 4,
      nom: "Armure canalisatrice",
      seuil_dommages_mineurs: 13,
      seuil_dommages_majeurs: 36,
      valeur_base: 5,
      aptitude: {
        nom: "Canalisation",
        description: "+1 aux jets d'Incantation",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 4,
      nom: "Armure braisetissée.",
      seuil_dommages_mineurs: 13,
      seuil_dommages_majeurs: 36,
      valeur_base: 6,
      aptitude: {
        nom: "Combustion",
        description:
          "Quand un adversaire vous attaque en Mêlée, il doit cocher un Stress.",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 4,
      nom: "Plate fortifiée",
      seuil_dommages_mineurs: 15,
      seuil_dommages_majeurs: 40,
      valeur_base: 4,
      aptitude: {
        nom: "Fortifié",
        description:
          "Lorsque vous cochez un Emplacement d'armure, vous réduisez la gravité de l'attaque de deux seuls au lieu d'un seul.",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 4,
      nom: "Armure d'opale de Veritas",
      seuil_dommages_mineurs: 13,
      seuil_dommages_majeurs: 36,
      valeur_base: 6,
      aptitude: {
        nom: "Cherchevérité",
        description:
          "L'armure luit quand une créature autre que vous située à Courte portée ment",
      },
    },
    {
      source: "Livre de règle (2026)",
      palier: 4,
      nom: "Cotte de mailles du sauveur",
      seuil_dommages_mineurs: 18,
      seuil_dommages_majeurs: 48,
      valeur_base: 8,
      aptitude: {
        nom: "Difficile",
        description: "-1 à tous les traits de personnage et à l'Esquive.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 1,
      nom: "Robes de mage",
      seuil_dommages_mineurs: 4,
      seuil_dommages_majeurs: 10,
      valeur_base: 2,
      aptitude: {
        nom: "Enchantées",
        description:
          "Bonus aux seuils de dégâts égal à votre trait d'Incantation",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 1,
      nom: "Brigandine",
      seuil_dommages_mineurs: 6,
      seuil_dommages_majeurs: 12,
      valeur_base: 3,
      aptitude: {
        nom: "Doublée",
        description: "Marquer 1 Stress pour annuler les dégâts mineurs",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 1,
      nom: "Armure d’écailles",
      seuil_dommages_mineurs: 7,
      seuil_dommages_majeurs: 14,
      valeur_base: 3,
      aptitude: {
        nom: "Encombrant",
        description: "-1 en Finesse",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 1,
      nom: "Armure à bandes",
      seuil_dommages_mineurs: 8,
      seuil_dommages_majeurs: 16,
      valeur_base: 4,
      aptitude: {
        nom: "Massive",
        description: "-1 en Évasion ; en cas de dégâts Grave, marquer 1 Stress",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 2,
      nom: "Robes de mage améliorées",
      seuil_dommages_mineurs: 6,
      seuil_dommages_majeurs: 15,
      valeur_base: 3,
      aptitude: {
        nom: "Enchantées",
        description:
          "Bonus aux seuils de dégâts égal à votre trait d'Incantation",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 2,
      nom: "Brigandine améliorée",
      seuil_dommages_mineurs: 9,
      seuil_dommages_majeurs: 19,
      valeur_base: 4,
      aptitude: {
        nom: "Doublée",
        description: "Marquer 1 Stress pour annuler les dégâts mineurs",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 2,
      nom: "Armure d’écailles améliorée",
      seuil_dommages_mineurs: 11,
      seuil_dommages_majeurs: 23,
      valeur_base: 4,
      aptitude: {
        nom: "Encombrant",
        description: "-1 en Finesse",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 2,
      nom: "Armure à bandes améliorée",
      seuil_dommages_mineurs: 13,
      seuil_dommages_majeurs: 27,
      valeur_base: 5,
      aptitude: {
        nom: "Massive",
        description: "-1 en Évasion ; en cas de dégâts Grave, marquer 1 Stress",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 2,
      nom: "Robes enchantées",
      seuil_dommages_mineurs: 9,
      seuil_dommages_majeurs: 20,
      valeur_base: 4,
      aptitude: {
        nom: "Mnémonique",
        description:
          "Une fois par scène, vous pouvez récupérer une carte de domaine depuis votre antre sans dépenser son Coût de rappel",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 2,
      nom: "Cape de garde-faucon",
      seuil_dommages_mineurs: 9,
      seuil_dommages_majeurs: 20,
      valeur_base: 4,
      aptitude: {
        nom: "Planante",
        description:
          "Vous pouvez planer jusqu'à Longue portée et vous êtes immunisé contre les dégâts de chute.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 2,
      nom: "Tunique en soie d’araignée",
      seuil_dommages_mineurs: 9,
      seuil_dommages_majeurs: 20,
      valeur_base: 4,
      aptitude: {
        nom: "Marche murale",
        description:
          "+1 en Esquive ; vous pouvez marcher sur les murs aussi facilement que sur le sol.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 2,
      nom: "Habit en fibres de tempêtes",
      seuil_dommages_mineurs: 9,
      seuil_dommages_majeurs: 20,
      valeur_base: 4,
      aptitude: {
        nom: "Absorbant",
        description:
          "Une fois par scène quand vous subissez des dégâts magiques, vous pouvez effacer un Emplacement d'armure.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 2,
      nom: "Armure de bois du Wyrd",
      seuil_dommages_mineurs: 10,
      seuil_dommages_majeurs: 21,
      valeur_base: 5,
      aptitude: {
        nom: "Foulée rapide",
        description:
          " Vous ne pouvez pas être Bloqué et vous pouvez vous déplacer jusqu'à Longue portée dans le cadre d'un jet d'action.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 2,
      nom: "Cuirasse en peau de troll",
      seuil_dommages_mineurs: 11,
      seuil_dommages_majeurs: 23,
      valeur_base: 5,
      aptitude: {
        nom: "Auto-cicatrisante",
        description:
          "Quand vous vous reposez, effacez un Emplacement d'armure.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 2,
      nom: "Armure dorée du soleil",
      seuil_dommages_mineurs: 12,
      seuil_dommages_majeurs: 26,
      valeur_base: 5,
      aptitude: {
        nom: "Resplendissant",
        description:
          "Une fois par scène, quand vous dépensez de l'Espoir, vous pouvez effacer un Emplacement d'armure.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 3,
      nom: "Robes de mage Perfectionné",
      seuil_dommages_mineurs: 8,
      seuil_dommages_majeurs: 22,
      valeur_base: 4,
      aptitude: {
        nom: "Enchantées",
        description:
          "Bonus aux seuils de dégâts égal à votre trait d'Incantation",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 3,
      nom: "Brigandine Perfectionné",
      seuil_dommages_mineurs: 11,
      seuil_dommages_majeurs: 26,
      valeur_base: 5,
      aptitude: {
        nom: "Doublée",
        description: "Marquer 1 Stress pour annuler les dégâts mineurs",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 3,
      nom: "Armure d’écailles Perfectionné",
      seuil_dommages_mineurs: 13,
      seuil_dommages_majeurs: 30,
      valeur_base: 5,
      aptitude: {
        nom: "Encombrant",
        description: "-1 en Finesse",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 3,
      nom: "Armure à bandes Perfectionné",
      seuil_dommages_mineurs: 15,
      seuil_dommages_majeurs: 34,
      valeur_base: 6,
      aptitude: {
        nom: "Massive",
        description: "-1 en Évasion ; en cas de dégâts Grave, marquer 1 Stress",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 3,
      nom: "Atours de grand ministre",
      seuil_dommages_mineurs: 11,
      seuil_dommages_majeurs: 27,
      valeur_base: 2,
      aptitude: {
        nom: "Magnifique",
        description:
          "Vous gagnez un bonus à votre Score d’Armure égal à votre Présence.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 3,
      nom: "Tenue astrale",
      seuil_dommages_mineurs: 11,
      seuil_dommages_majeurs: 27,
      valeur_base: 5,
      aptitude: {
        nom: "Stellaire",
        description:
          "Marquez un Stress pour obtenir l’avantage sur un jet de Lancer de sort",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 3,
      nom: "Manteau tisse-trèfle",
      seuil_dommages_mineurs: 11,
      seuil_dommages_majeurs: 27,
      valeur_base: 5,
      aptitude: {
        nom: "Favorisée par la Fortune",
        description:
          "Une fois par scène, vous pouvez convertir un échec en réussite avec Peur.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 3,
      nom: "Lamellaire du Garde-Ciel",
      seuil_dommages_mineurs: 11,
      seuil_dommages_majeurs: 27,
      valeur_base: 5,
      aptitude: {
        nom: "Vigilant",
        description: "+2 Esquive",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 3,
      nom: "Armure pierre de sang",
      seuil_dommages_mineurs: 13,
      seuil_dommages_majeurs: 35,
      valeur_base: 6,
      aptitude: {
        nom: "Sanguinaire",
        description:
          "Quand vous obtenez un succès critique avec une attaque d'arme en Mêlée, effacez un point de Blessure.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 3,
      nom: "Armure de corail forge-abysse",
      seuil_dommages_mineurs: 13,
      seuil_dommages_majeurs: 35,
      valeur_base: 6,
      aptitude: {
        nom: "Aquatique",
        description: "Respirer sous l’eau, avantage en Agilité sous l’eau",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 4,
      nom: "Robes de mage légendaires",
      seuil_dommages_mineurs: 10,
      seuil_dommages_majeurs: 31,
      valeur_base: 5,
      aptitude: {
        nom: "Enchantées",
        description:
          "Bonus aux seuils de dégâts égal à votre trait d'Incantation",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 4,
      nom: "Brigandine légendaire",
      seuil_dommages_mineurs: 13,
      seuil_dommages_majeurs: 35,
      valeur_base: 6,
      aptitude: {
        nom: "Doublée",
        description: "Marquer 1 Stress pour annuler les dégâts mineurs",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 4,
      nom: "Armure d’écailles légendaire",
      seuil_dommages_mineurs: 15,
      seuil_dommages_majeurs: 39,
      valeur_base: 6,
      aptitude: {
        nom: "Encombrant",
        description: "-1 en Finesse",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 4,
      nom: "Armure à bandes légendaire",
      seuil_dommages_mineurs: 17,
      seuil_dommages_majeurs: 43,
      valeur_base: 7,
      aptitude: {
        nom: "Massive",
        description: "",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 4,
      nom: "Linceul tramesombre",
      seuil_dommages_mineurs: 13,
      seuil_dommages_majeurs: 36,
      valeur_base: 5,
      aptitude: {
        nom: "Marche fantôme",
        description:
          "Une fois par repos, cochez un Stress pour avancer jusqu'à Courte portée à travers des objets solides.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 4,
      nom: "Lamellaire de lien divin",
      seuil_dommages_mineurs: 13,
      seuil_dommages_majeurs: 36,
      valeur_base: 6,
      aptitude: {
        nom: "Divine",
        description:
          "Quand vous cochez un Emplacement d'armure, gagnez un Espoir",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 4,
      nom: "Plate de terreur forge-cercle",
      seuil_dommages_mineurs: 14,
      seuil_dommages_majeurs: 38,
      valeur_base: 6,
      aptitude: {
        nom: "Maudite",
        description:
          "Quand vous cochez au moins un point de Blessure à cause d'une attaque, lancez 1d4. Sur un résultat de 4, l'attaquant doit cocher le même nombre de Stress",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 4,
      nom: "Exo-armure forge-rune",
      seuil_dommages_mineurs: 12,
      seuil_dommages_majeurs: 39,
      valeur_base: 7,
      aptitude: {
        nom: "Harmonisée",
        description:
          "Le nombre maximal de cartes de domaines de votre main est réduit de 1, mais vous gagnez un bonus à vos seuils de dégâts égal à votre palier.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 4,
      nom: "Plate de héros sanctifiée",
      seuil_dommages_mineurs: 13,
      seuil_dommages_majeurs: 35,
      valeur_base: 7,
      aptitude: {
        nom: "Bénie",
        description:
          "Une fois par long repos, vous dépenser autant d'Espoir que vous le souhaitez avant d'effectuer l'acte de mort Le tout pour le tout. Vous gagnez un bonus au résultat de votre dé d'Espoir égale à l'Espoir dépensé.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      palier: 4,
      nom: "Harnais résonnant",
      seuil_dommages_mineurs: 15,
      seuil_dommages_majeurs: 40,
      valeur_base: 7,
      aptitude: {
        nom: "Vitrifié",
        description:
          "Quand vous subissez des dégâts au moins Graves, vous pouvez cocher 2 Emplacements d'armure pour annuler ces dégâts. Si vous le faites, vous subissez un malus de −5 à vos seuils de dégâts jusqu'à ce que vous répariez votre armure au cours d'un acte de pause",
      },
    },
    {
      source: "Espoir et Peur (2027, Sombre cœur d'andalurie)",
      palier: 1,
      nom: "Armure en Bois de cercueil",
      seuil_dommages_mineurs: 4,
      seuil_dommages_majeurs: 10,
      valeur_base: 3,
      aptitude: {
        nom: "Éclatement",
        description:
          "Bénéficiez d’un bonus aux seuils de dégâts égal au nombre d’emplacements d’armure non marqués.",
      },
    },
    {
      source: "Espoir et Peur (2027, Sombre cœur d'andalurie)",
      palier: 2,
      nom: "Armure en Bois de cercueil amélioré",
      seuil_dommages_mineurs: 6,
      seuil_dommages_majeurs: 15,
      valeur_base: 4,
      aptitude: {
        nom: "Éclatement",
        description:
          "Bénéficiez d’un bonus aux seuils de dégâts égal au nombre d’emplacements d’armure non marqués.",
      },
    },
    {
      source: "Espoir et Peur (2027, Sombre cœur d'andalurie)",
      palier: 3,
      nom: "Armure en Bois de cercueil perfectionné",
      seuil_dommages_mineurs: 8,
      seuil_dommages_majeurs: 22,
      valeur_base: 5,
      aptitude: {
        nom: "Éclatement",
        description:
          "Bénéficiez d’un bonus aux seuils de dégâts égal au nombre d’emplacements d’armure non marqués.",
      },
    },
    {
      source: "Espoir et Peur (2027, Sombre cœur d'andalurie)",
      palier: 4,
      nom: "Armure en Bois de cercueil légendaire",
      seuil_dommages_mineurs: 10,
      seuil_dommages_majeurs: 31,
      valeur_base: 6,
      aptitude: {
        nom: "Éclatement",
        description:
          "Bénéficiez d’un bonus aux seuils de dégâts égal au nombre d’emplacements d’armure non marqués.",
      },
    },
    {
      source: "Espoir et Peur (2027, Sombre cœur d'andalurie)",
      palier: 1,
      nom: "Manteau long en cuir",
      seuil_dommages_mineurs: 5,
      seuil_dommages_majeurs: 12,
      valeur_base: 3,
      aptitude: {
        nom: "Silencieux",
        description:
          "Vous gagnez un bonus de +2 aux jets pour vous déplacer en silence.",
      },
    },
    {
      source: "Espoir et Peur (2027, Sombre cœur d'andalurie)",
      palier: 2,
      nom: "Manteau long en cuir amélioré",
      seuil_dommages_mineurs: 8,
      seuil_dommages_majeurs: 18,
      valeur_base: 4,
      aptitude: {
        nom: "Silencieux",
        description:
          "Vous gagnez un bonus de +2 aux jets pour vous déplacer en silence.",
      },
    },
    {
      source: "Espoir et Peur (2027, Sombre cœur d'andalurie)",
      palier: 3,
      nom: "Manteau long en cuir perfectionné",
      seuil_dommages_mineurs: 10,
      seuil_dommages_majeurs: 25,
      valeur_base: 5,
      aptitude: {
        nom: "Silencieux",
        description:
          "Vous gagnez un bonus de +2 aux jets pour vous déplacer en silence.",
      },
    },
    {
      source: "Espoir et Peur (2027, Sombre cœur d'andalurie)",
      palier: 4,
      nom: "Manteau long en cuir légendaire",
      seuil_dommages_mineurs: 12,
      seuil_dommages_majeurs: 34,
      valeur_base: 6,
      aptitude: {
        nom: "Silencieux",
        description:
          "Vous gagnez un bonus de +2 aux jets pour vous déplacer en silence.",
      },
    },
    {
      source: "Espoir et Peur (2027, Sombre cœur d'andalurie)",
      palier: 1,
      nom: "Armure de fibres d'argent",
      seuil_dommages_mineurs: 5,
      seuil_dommages_majeurs: 11,
      valeur_base: 3,
      aptitude: {
        nom: "Refouler",
        description:
          "Vous soustrayez d’abord les dégâts magiques égale à votre Score d’Armure, puis appliquez le reste aux seuils de dégâts.",
      },
    },
    {
      source: "Espoir et Peur (2027, Sombre cœur d'andalurie)",
      palier: 2,
      nom: "Armure de fibres d'argent amélioré",
      seuil_dommages_mineurs: 7,
      seuil_dommages_majeurs: 16,
      valeur_base: 4,
      aptitude: {
        nom: "Refouler",
        description:
          "Vous soustrayez d’abord les dégâts magiques égale à votre Score d’Armure, puis appliquez le reste aux seuils de dégâts.",
      },
    },
    {
      source: "Espoir et Peur (2027, Sombre cœur d'andalurie)",
      palier: 3,
      nom: "Armure de fibres d'argent perfectionné",
      seuil_dommages_mineurs: 9,
      seuil_dommages_majeurs: 23,
      valeur_base: 5,
      aptitude: {
        nom: "Refouler",
        description:
          "Vous soustrayez d’abord les dégâts magiques égale à votre Score d’Armure, puis appliquez le reste aux seuils de dégâts.",
      },
    },
    {
      source: "Espoir et Peur (2027, Sombre cœur d'andalurie)",
      palier: 4,
      nom: "Armure de fibres d'argent légendaire",
      seuil_dommages_mineurs: 11,
      seuil_dommages_majeurs: 32,
      valeur_base: 6,
      aptitude: {
        nom: "Refouler",
        description:
          "Vous soustrayez d’abord les dégâts magiques égale à votre Score d’Armure, puis appliquez le reste aux seuils de dégâts.",
      },
    },
  ],
};
