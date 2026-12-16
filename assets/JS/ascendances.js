// Données ASCENDANCES_DATA — modifiez ce fichier librement, la structure reste au format JSON.
const ASCENDANCES_DATA = {
  ascendances: [
    {
      source: "Livre de règle (2026)",
      nom: "Simiah",
      description:
        "Les simiah ressemblent à des petits singes ou des primates humanoïde avec des long menbre et pieds préhensiles.",
      aptitudes: [
        {
          nom: "Grimpeur-né",
          description:
            "Vous avez un avantage sur les jets d'agilité pour vous équilibrer ou grimper.",
        },
        {
          nom: "Leste.",
          description:
            "Vous gagnez un bonus permanent de +1 à l'esquive lors de la création de personnage.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "Clank",
      description:
        "Les Clank sont des créature mécanique douée de consience construite à partir de divers matérieux, comme le métal le bois et la pierre.",
      aptitudes: [
        {
          nom: "Conception réfléchie",
          description:
            "Décidez qui vous a fabriqué et pourquoi. lorsque vous créez votre personnage, choisissez parmi vos expérience la plus adaptée à ce but et ajouter lui un bonus permanent de +1.",
        },
        {
          nom: "Efficace",
          description:
            "Lorsque vous prenez un court repos, vous pouvez choisir un acte de long repos au lieu d'un acte de repos court.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "Drakona",
      description:
        "Les Drakona ressemble a des dragons sans ailes de forme humanoïde dotés dun puissant soufle élémentaire.",
      aptitudes: [
        {
          nom: "Ecailles",
          description:
            "Vos cailles forment une protection naturelle. lorsque vous devriez subir des dégâts graves, vous pouvez cochez un stress pour cocher un point de blessure de moins.",
        },
        {
          nom: "Souffle élémentaire",
          description:
            "Choissiez un élément pour votre souffle( comme l'électricité, le feu ou la glace), Vous pouvez utiliser ce souffle contre une cible ou un groupe de cibleà trés courte portée. Vous le considérez comme une arme d'instinct infligeant d8 dégâts magique bassés sur votre compétence.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "Nain",
      description:
        "Les nains sont plus facilement reconnus comme des humanoïdes courts avec des cadres carrés, une musculature dense et des cheveux épais.",
      aptitudes: [
        {
          nom: "Peau épaisse",
          description:
            "Lorsque vous subissez des dégâts mineurs, vous pouvez cocher 2 Stress au lieu d'un point de vie.",
        },
        {
          nom: "Augmentation de la force",
          description:
            "Dépensez 3 espoirs pour réduire de moitié les dommages physiques entrants.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "Elfe",
      description:
        "Les elfes sont généralement de grands humanoïdes dotés d’oreilles pointues et de sens parfaitement adaptés.",
      aptitudes: [
        {
          nom: "Réactions rapides",
          description:
            "Cochez un stress pour obtenir un avantage sur un jet de réaction.",
        },
        {
          nom: "Transe céleste",
          description:
            "Pendant un repos, vous pouvez entrer en transe pour choisir un mouvement d'arrêt supplémentaire.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "Fée",
      description:
        "Les fées sont des créatures humanoïdes ailées dotées de caractéristiques insectoïdes.",
      aptitudes: [
        {
          nom: "Maître de la chance",
          description:
            "Une fois par session, après que vous ou un allié volontaire à courte portée ayez effectué un lancer d'action, vous pouvez dépenser 3 Espoir pour relancer les dés de dualité.",
        },
        {
          nom: "Ailes",
          description:
            "Tu peux voler. En volant, vous pouvez cochez un stress après qu'un adversaire ait lancé une attaque contre vous pour gagner un bonus de +2 à votre évasion contre cette attaque.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "Faune",
      description:
        "Les faunes ressemblent à des chèvres humanoïdes avec des cornes courbées, des pupilles carrées et des sabots fendus.",
      aptitudes: [
        {
          nom: "Saut caprin",
          description:
            "Vous pouvez sauter n'importe où à courte portée comme si vous utilisiez un mouvement normal, ce qui vous permet de franchir des obstacles, de sauter par-dessus des espaces ou d'escalader des barrières en toute simplicité.",
        },
        {
          nom: "Coup de pied",
          description:
            "Lorsque vous réussissez une attaque contre une cible à portée de mêlée, vous pouvez cocher un stress pour vous en débarrasser, en leur infligeant un supplément 2d6 dégâts et repousser soit vous-même, soit la cible à très courte portée.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "Firbolg",
      description:
        "Les Firbolgs sont des humanoïdes bovins généralement reconnus par leur nez large et leurs longues oreilles tombantes.",
      aptitudes: [
        {
          nom: "Charge",
          description:
            "Lorsque vous réussissez un jet d'agilité pour passer d'une portée lointaine ou très lointaine à une portée de mêlée avec une ou plusieurs cibles, vous pouvez cocher un stress traiter 1d12 dégâts physiques sur toutes les cibles à portée de mêlée.",
        },
        {
          nom: "Inébranlable",
          description:
            "Lorsque vous marquez un stress, lancez un d6. Sur un résultat de 6, ne le marquez pas.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "Fongile",
      description: "Les champignons ressemblent aux champignons humanoïdes",
      aptitudes: [
        {
          nom: "Réseau Fongique",
          description:
            "Faire un jet d'instinct (12) d'utiliser votre réseau mycélien pour parler avec d'autres personnes de votre ascendance. En cas de succès, vous pouvez communiquer à n’importe quelle distance.",
        },
        {
          nom: "Lien avec la mort",
          description:
            "En touchant un cadavre décédé récemment, vous pouvez cocher un stress pour extraire du cadavre un souvenir lié à une émotion ou une sensation spécifique de votre choix.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "Galapa",
      description:
        "Galapa ressemble à des tortues anthropomorphes avec de grandes coquilles en forme de dôme dans lesquelles elles peuvent se rétracter.",
      aptitudes: [
        {
          nom: "Coquille",
          description:
            "Gagnez un bonus à vos seuils de dégâts égal à votre compétence.",
        },
        {
          nom: "Rétracter",
          description:
            "Cocher un stress pour se rétracter dans votre coquille. Dans votre coque, vous avez une résistance aux dommages physiques, vous avez un désavantage sur les jets d'action et vous ne pouvez pas bouger.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "Géant",
      description:
        "Les géants sont des humanoïdes imposants dotés d’épaules larges, de longs bras et d’un à trois yeux.",
      aptitudes: [
        {
          nom: "Endurance",
          description:
            "Obtenez un emplacement Point blessure supplémentaire lors de la création du personnage.",
        },
        {
          nom: "Atteindre",
          description:
            "Traitez toute arme, capacité, sort ou autre fonctionnalité ayant une portée de mêlée comme si elle avait plutôt une portée très proche.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "Gobelin",
      description:
        "Les gobelins sont de petits humanoïdes facilement reconnaissables à leurs grands yeux et à leurs oreilles membraneuses massives.",
      aptitudes: [
        {
          nom: "Pied sûr",
          description: "Vous ignorez les désavantages sur les jets agilité",
        },
        {
          nom: "Sens du danger",
          description:
            "Une fois par repos, Cocher un stress pour forcer un adversaire à relancer une attaque contre vous ou un allié à très courte portée.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "Halfelin",
      description:
        "Les halflings sont de petits humanoïdes dotés de grands pieds velus et d'oreilles arrondies proéminentes.",
      aptitudes: [
        {
          nom: "Porte-bonheur",
          description:
            "Au début de chaque séance, tous les membres de votre groupe gagnent un espoir.",
        },
        {
          nom: "Boussole interne",
          description:
            "Lorsque vous lancez un 1 sur votre dés d'espoir, vous pouvez le relancer.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "Humain",
      description:
        "Les humains sont plus facilement reconnaissables à leurs mains adroites, à leurs oreilles arrondies et à leur corps conçu pour l’endurance.",
      aptitudes: [
        {
          nom: "Haute endurance",
          description:
            "Gagnez un emplacement de stress supplémentaire lors de la création du personnage.",
        },
        {
          nom: "Adaptabilité",
          description:
            "Lorsque vous échouez à un jet qui a utilisé l'une de vos expériences, vous pouvez cochez un stress pour relancer les dés.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "infernis",
      description:
        "Les infernis sont des humanoïdes qui possèdent des canines pointues, des oreilles pointues et des cornes. Ils sont les descendants de démons des Cercles Inferrieur.",
      aptitudes: [
        {
          nom: "Sans peur",
          description:
            "Lorsque vous lancez avec la peur, vous pouvez cocher 2 Stress pour le transformer en un rôle avec espoir à la place.",
        },
        {
          nom: "Visage redouté",
          description:
            "Vous avez l'avantage sur les jets d'intimider les créatures hostiles.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "Shatari",
      description:
        "Les Shatari sont des humanoïdes félins dotés de griffes rétractables, de pupilles fendues verticalement et d'oreilles hautes et triangulaires.",
      aptitudes: [
        {
          nom: "Instincts félins",
          description:
            "Lorsque vous effectue un jet d'agilité, vous pouvez dépenser 2 Espoir pour relancer votre dés d'espoir.",
        },
        {
          nom: "Griffes rétractables",
          description:
            "Effectuez un jet d'agilité pour griffer une cible en mêlée. Sur un succès, ils deviennent temporairement Vulnérable.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "Orc",
      description:
        "Les orcs sont des humanoïdes plus facilement reconnaissables à leurs traits carrés et à leurs défenses en forme de sanglier qui dépassent de leur mâchoire inférieure.",
      aptitudes: [
        {
          nom: "Robuste",
          description:
            "Lorsqu'il vous reste 1 point de vie, les attaques contre vous présentent un désavantage.",
        },
        {
          nom: "Défenses",
          description:
            "Lorsque vous réussissez une attaque contre une cible à portée de mêlée, vous pouvez dépenser un espoir pour l'éventrer avec vos défenses,se qui lui inflige 1d6de dégâts de plus.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      nom: "Côa",
      description:
        "Les Côa Ressemblent à des grenouilles anthropomorphes avec des yeux saillants et des mains et des pieds palmés.",
      aptitudes: [
        {
          nom: "Amphibie",
          description:
            "Vous pouvez respirer et vous déplacer naturellement sous l’eau.",
        },
        {
          nom: "Longue langue",
          description:
            "Vous pouvez utiliser votre longue langue pour saisir des objets à courte portée. Cocher un stress pour utiliser votre langue comme une arme Finesse à courte portée qui inflige d12 dommages physiques basés sur votre compétence.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      nom: "Gnome",
      description:
        "Les gnomes sont généralement de petits humanoïdes dotés d’une tête conique et de la capacité de se téléporter sur de courtes distances.",
      aptitudes: [
        {
          nom: "Doigts agiles",
          description:
            "Lorsque vous effectuez un jet de Finesse, vous pouvez dépenser 2 Espoirs pour relancer votre dé d’Espoir.",
        },
        {
          nom: "Pas scintillant",
          description:
            "Une fois par scène, vous pouvez vous téléporter vers un autre point que vous pouvez voir situé jusqu’à Longue portée.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      nom: "Terregène",
      description:
        "Descendants des éléments terrestres, les membres de cette ascendance sont formés de chair et de roche, de cristal, d'argile, de sol, de sable ou d'un mélange de ces matériaux. Certains sont principalement constitués de chair et de sang avec une seule caractéristique terrestre, comme la peau, la couleur ou la texture des formations de pierre ou de cristal qui ornent leur tête comme des cheveux.",
      aptitudes: [
        {
          nom: "Peau de pierre",
          description:
            "À la création de votre personnage, gagnez un bonus permanent de +1 à votre Valeur d’armure et à vos seuils de dégâts.",
        },
        {
          nom: "Inamovible",
          description:
            "Tant que vous touchez le sol, vous ne pouvez pas être soulevé ni déplacé contre votre gré.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      nom: "Pélagique",
      description:
        "Descendant des élémentaires d'eau, les Pélagique possèdent des oreilles en forme de nageoires et des sangles entre leurs doigts. La couleur de leur peau, de leurs cheveux et de leurs yeux reflète celle des nombreuses formes d'eau, certaines présentant des nuances, de vert et d'écume de mer comme les rivières peu profondes ou les océans tropicaux, tandis que d'autres présentent des bleus foncés et des violets provenant des océans les plus profonds.",
      aptitudes: [
        {
          nom: "Amphibie",
          description:
            "Vous pouvez respirer et vous déplacer naturellement sous l’eau.",
        },
        {
          nom: "Source de vie",
          description:
            "Une fois par repos, si vous avez accès à une petite quantité d’eau, vous pouvez cocher un Stress pour effacer un point de Blessure sur vous-même ou un allié situé jusqu’à Très courte portée.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      nom: "Pyrogène",
      description:
        "Descendant des élémentaires du feu, les Pyrogènes possèdent une peau rouge et orangée, des cheveux flamboyants et des yeux qui brillent comme les flammes. Ils sont souvent associés à la chaleur, au feu et à la destruction.",
      aptitudes: [
        {
          nom: "Apyre",
          description:
            "Vous êtes immunisé contre les dégâts des flammes magiques ou ordinaires.",
        },
        {
          nom: "Ignition",
          description:
            "Cochez un Stress pour envelopper de flammes votre arme principale jusqu’à la fin de la scène. Tant qu’elle est enflammée, elle émet une lumière vive et vous bénéficiez d’un bonus de 1d6 aux jets de dégâts effectués avec cette arme.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      nom: "Zéphyrien",
      description:
        "Descendant des élémentaires de l'air, les Zéphyriens ont une peau changeante de couleur qui reflète les gris et les bleus pâles d'un ciel matinal clair, les oranges et les fuchsias brûlants du soleil couchant, ou les zibelines et les violets profonds d'une nuit tachetée d'étoiles.",
      aptitudes: [
        {
          nom: "Vent violent",
          description:
            "Cochez un Stress pour invoquer une rafale de vent qui peut vous transporter, vous ou un allié Très proche, jusqu’à Longue portée. De plus, vous contrôlez toujours la vitesse à laquelle vous tombez.",
        },
        {
          nom: "L’Œil du cyclone",
          description:
            "Dépensez 2 Espoirs pour vous accorder à vous ou à un allié en Mêlée un bonus de +1 à l’Esquive jusqu’à ce que vous subissiez des dégâts Graves ou que vous utilisez à nouveau cette aptitude.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      nom: "Aetheris",
      description:
        "Les Aetheris sont des humanoïdes plus facilement reconnaissables à leurs ailes et à leurs marques sacrées. Ils sont les descendants d’anges venus des cieux.",
      aptitudes: [
        {
          nom: "Aura sanctifiée",
          description:
            "Une fois par long repos, quand un allié jusqu’à Courte portée effectue un jet avec Peur, vous pouvez lui permettre à la place d’effectuer un jet avec Espoir.",
        },
        {
          nom: "Ailes Célestes",
          description:
            "Vous êtes doté d’ailes qui vous permettent de voler. Une fois par scène, quand vous volez, vous pouvez dépenser un Espoir au lieu de cocher un Emplacement d’armure.",
        },
      ],
    },
  ],
};
