/* ============================================================
   Données du bestiaire Daggerheart.
   Un objet par adversaire, champs alignés sur les colonnes de
   l'Excel : Palier / Type / Catégorie / Nom / Description /
   Motivation & Tactique / Difficulté / Seuils mineur & majeur /
   Blessure / Stress / modificateur attaque / attaque standard /
   Expérience / Aptitude1..7 (nom + tag + texte).
   Régénéré automatiquement depuis COMPENDIUM.ods.
   ============================================================ */
const BESTIAIRE_DATA = {
  adversaires: [
    {
      source: "Livre de règle (2026)",
      id: "amas-de-squelette",
      palier: 1,
      type: "Sbire",
      categorie: "Mort-vivant",
      nom: "Amas de squelette",
      description: "Un tas d'os cliquetants",
      motivation: "Faire le mort, submerger, tomber en morceaux, voler la peau",
      difficulte: 8,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: -1,
      attaqueStandard: "Griffes : mêlée, 1 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (4)",
          tag: "passive",
          texte:
            "La créature est vaincu lorsqu'il subit des dégâts. Pour chaque tranche 4 dégâts, les PJ  élimine un sibre supplémentaire à portée.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Depensez une Peur pour choisir une cible et la mettre en avant toute les sbiresà courte portée. Ces Sbires se deplacent au Corps a corps de la cible et font un jet d'attaque partage. En cas de succes, ils infligent 1 degats physiques chacun. Combinez ces degats.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "ancien-du-village",
      palier: 1,
      type: "Social",
      categorie: "Royaume",
      nom: "Ancien du village",
      description:
        "L'ancien du village forestier, capable de subvenur aux bessoin des siens grâce à la magie de la nature.",
      motivation:
        "juger, parler doucement, soutenir les traditions, s'occuper de sa communauté.",
      difficulte: 14,
      seuilMineur: 6,
      seuilMajeur: null,
      blessure: 2,
      stress: 4,
      modAttaque: -2,
      attaqueStandard: "Dagues : mêlée; 1d4+2 phy",
      experience:
        "Histoire +2, ami de la nature +3, pillier de la communauté +3",
      aptitudes: [
        {
          nom: "L'âge me la appris",
          tag: "passive",
          texte:
            "tous les jets d'actions visant a duper l'ancien subissent un déavantage.",
        },
        {
          nom: "Pas d'hospitalité",
          tag: "action",
          texte:
            "cocher un stress pour interdire aux alliés de l'ancien de vendre quelque chose ou d'apporter du confort à une cible ou ses alliés pendantles 2d6 prochains jours.",
        },
        {
          nom: "La paix regnera",
          tag: "réaction",
          texte:
            "Quand une créature attauqe un village sous les yeux de l'ancien, vous pouvez dépenser deux peurs. Cette créature perd tout ses espoirs, et doit cocher 2d4 de stress et réusir un jet réaction de Présence (15) sinon les tombe inconsciente pendant 1d4 heures. tant qu'elle est inconsiente, elle ne peut pas faire de jet d'action, ni parler et rate automatique ses jet de réaction. une fois que l'ancien a utilisé cette réaction, il ne peut plus jamis le faire.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "archer-squelette",
      palier: 1,
      type: "Distant",
      categorie: "Mort-vivant",
      nom: "Archer squelette",
      description: "Un squelette fragile armé d'un arc court et de flèches.",
      motivation: "Faire le mort, perforer les cible distraites, voler la peau",
      difficulte: 9,
      seuilMineur: 4,
      seuilMajeur: 7,
      blessure: 3,
      stress: 2,
      modAttaque: 2,
      attaqueStandard: "Arc court : longue, 1d8+1 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Opportuniste",
          tag: "passive",
          texte:
            "Quand deux adversaires ou plus sont à très courte portée d'une creature, tous les degats que l'Archer inflige a cette creature sont doubles.",
        },
        {
          nom: "Tir mortel",
          tag: "action",
          texte:
            "Faites une attaque contre une cible Vulnerable à longue portée. En cas de succes, marquez un Stress pour infliger 3d4+8 degats physiques.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "bandit-du-couteau-sinueux",
      palier: 1,
      type: "Standard",
      categorie: "Couteau sinueux",
      nom: "Bandit du couteau sinueux",
      description:
        "Un criminel rusé vêtu d'une cape brandissant l'un des couteau emblématique de son gang.",
      motivation: "Dérober, lancer de la fumée, s'enfuir, tirer profit.",
      difficulte: 12,
      seuilMineur: 8,
      seuilMajeur: 14,
      blessure: 5,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Dagues : mêlée; 1d8+1 phy",
      experience: "Voleur +2",
      aptitudes: [
        {
          nom: "Grimpeur",
          tag: "passive",
          texte: "Le bandit grimpe aussi facilement qu'il court.",
        },
        {
          nom: "D'en haut",
          tag: "passive",
          texte:
            "Quand le bandit réussit une attaque standard alors qu'il est hauteur par rapport à sa cible, il infige 1d10+1 dégâts physique au lieu de ses dégâts standars.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "brisegenoux-du-couteau-sinueux",
      palier: 1,
      type: "Cogneur",
      categorie: "Couteau sinueux",
      nom: "Brisegenoux du couteau sinueux",
      description: "un bagarreur qui en impose, armé d'un gros gourdin.",
      motivation: "Agripper, dérober, intimider, tirer profit",
      difficulte: 12,
      seuilMineur: 7,
      seuilMajeur: 14,
      blessure: 7,
      stress: 4,
      modAttaque: 3,
      attaqueStandard: "Gourdin : mêlée, 1d4+6 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Je les tiens",
          tag: "passive",
          texte:
            "Les creatures Entravees par le Briseur subissent le double de degats des attaques d'autres adversaires.",
        },
        {
          nom: "Maintien au sol",
          tag: "action",
          texte:
            "Faites une attaque contre une cible au Corps a corps. En cas de succes, la cible ne subit pas de degats mais est Entravee et Vulnerable. La cible peut se liberer, annulant les deux conditions, avec un Jet de Force reussi, ou est liberee automatiquement si le Briseur subit des degats Majeurs ou superieurs.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "capaine-pirate",
      palier: 1,
      type: "Meneur",
      categorie: "Pirate",
      nom: "Capaine Pirate",
      description:
        "Un Loup de mer charismatique coiffé d'un imposant tricorne, toujours enthousiaste à l'idée de sdonner au pillage.",
      motivation:
        "Commander, faire subir le supplice de la planche, mener des raids, piller",
      difficulte: 14,
      seuilMineur: 7,
      seuilMajeur: 14,
      blessure: 7,
      stress: 5,
      modAttaque: 4,
      attaqueStandard: "Coutelas : mêlée 1d12+2 phy",
      experience: "Commandant +2, marin +3",
      aptitudes: [
        {
          nom: "Boucanier",
          tag: "passive",
          texte:
            "Quand le Capitaine marque 2 PB ou moins suite a une attaque au Corps a corps, l'attaquant doit marquer un Stress.",
        },
        {
          nom: "Renforts",
          tag: "action",
          texte:
            "Une fois par Scene, marquez un Stress pour invoquer une Horde de Pillards Pirates, qui apparait à longue portée.",
        },
        {
          nom: "Pas de quartier",
          tag: "action",
          texte:
            "Depensez une Peur pour choisir une cible ayant trois Pirates ou plus au Corps a corps. Le Capitaine mene les Pirates dans une vague de menaces et de promesses d'une tombe aquatique. La cible doit faire un Jet de reaction de Presence. En cas d'echec, la cible marque 1d4+1 Stress. En cas de succes, elle doit marquer un Stress.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "chef-de-la-garde",
      palier: 1,
      type: "Meneur",
      categorie: "Millitaire",
      nom: "Chef de la garde",
      description:
        "Un garde chevroné avec une masse, siffet et une voix puissante.",
      motivation:
        "arrêter, chercher la gloire, clouer au sol, fermer les portes.",
      difficulte: 15,
      seuilMineur: 7,
      seuilMajeur: 13,
      blessure: 7,
      stress: 3,
      modAttaque: 4,
      attaqueStandard: "Masse : mêlée, 1d10+4",
      experience: "Commandement +2, connaissance local +2",
      aptitudes: [
        {
          nom: "Rallier les gardes",
          tag: "action",
          texte:
            "dépenser deux peur pour mettre en avant le Chef de la garde et jusqu'à 2d4 allié à longue portée.",
        },
        {
          nom: "A mon signale",
          tag: "réaction",
          texte:
            "Compte à rebours (5).Activez ce compte a rebours quand le chef de la garde est mis en avant pour la premier fois. il avance quand un PJ effectuer une jet attaque. Quand il arriveà terme, tous les gardes archer à longue portée font une attaque standard avec avantage contre les cible la plus proche d'eux située a leur portée. Si la plussieur attaque touchent une même cible, leurs dégâts s'additionnent.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand le chef de la garde réussit une attaque contre un PJ, vous gagner une peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "chevalier-squelette",
      palier: 1,
      type: "Cogneur",
      categorie: "Mort-vivant",
      nom: "Chevalier squelette",
      description: "Un grand squelette en armure brandissant une énorme épée.",
      motivation: "Semer le chaos, tuer des vivant, voler la peau",
      difficulte: 13,
      seuilMineur: 7,
      seuilMajeur: 13,
      blessure: 5,
      stress: 2,
      modAttaque: 2,
      attaqueStandard: "Grande épée rouilée : mêlée, 1d10+2 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Terrifiant",
          tag: "passive",
          texte:
            "Quand le Chevalier reussit une attaque, tous les PJ à porter très courte perdent un Espoir et vous gagnez une Peur.",
        },
        {
          nom: "Entaillé jusqu'à l'os",
          tag: "action",
          texte:
            "Marquez un Stress pour faire une attaque contre toutes les cibles à trés courte portée. Les cibles touchees subissent 1d8+2 degats physiques et doivent marquer un Stress.",
        },
        {
          nom: "Creuser deux tombe",
          tag: "réaction",
          texte:
            "Quand le Chevalier est vaincu, il fait une attaque contre une cible à très courte portée (en priorite la creature qui l'a tue). En cas de succes, la cible subit 1d4+8 degats physiques et perd 1d4 Espoir.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "courtisan",
      palier: 1,
      type: "Social",
      categorie: "Royaume",
      nom: "Courtisan",
      description: "Un mondain ambitieux au habits très ostentatoires.",
      motivation: "Comploter, Discréditer, manoeuvrer, obtenir des faveurs",
      difficulte: 12,
      seuilMineur: 4,
      seuilMajeur: 8,
      blessure: 3,
      stress: 4,
      modAttaque: -4,
      attaqueStandard: "Dagues : mêlée, 1d4+2 phy",
      experience: "Mondain +3",
      aptitudes: [
        {
          nom: "Moquerie",
          tag: "action",
          texte:
            "Marquez un Stress pour dire quelque chose de moqueur et forcer une cible a portee Pres a faire un Jet de reaction de Presence (14) pour voir si elle peut sauver la face. En cas d'echec, la cible doit marquer 2 Stress et est Vulnerable jusqu'a la fin de la Scene.",
        },
        {
          nom: "Bouc emissaire",
          tag: "action",
          texte:
            "Depensez une Peur et ciblez un PJ. Le Courtisan convainc une foule ou un individu important que la cible est la cause de leur conflit ou de leur malheur actuel.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "creature-artificielle",
      palier: 1,
      type: "Solo",
      categorie: "Artificielle",
      nom: "Créature artificielle",
      description:
        "un être de pierre et d'acier à la silhouette, assemblé et animé par magie.",
      motivation:
        "Détruire l'environnement, piètiner les groupes, pulvériser sa cible, servir sont créateur",
      difficulte: 13,
      seuilMineur: 7,
      seuilMajeur: 15,
      blessure: 9,
      stress: 4,
      modAttaque: 4,
      attaqueStandard: "Coup de poing : mêlée, 1d20 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "La créature peut être mis en avant jusqu'à 2 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "Structure faible",
          tag: "passive",
          texte:
            "Lorsque la créature artificielle coche des PB suite a des dégâts physique, elle doit cocher un de plus",
        },
        {
          nom: "piétiner",
          tag: "action",
          texte:
            "Cocher un stress pour faire une attaque contre toutes les cibles présente sur sont chemin de la créature lorqu'elle se déplace. celles contre lesquelles elle reussit subissent 1d8 dégâts physique.",
        },
        {
          nom: "Surcharge",
          tag: "réaction",
          texte:
            "Vous pouvez cocher un stress avant de faire le jet de dégât suivant l'attaque de la créature artificielle pour y ajouter de +10. la créature peut alors être de nouveau mise en avant.",
        },
        {
          nom: "Explosion mortelle",
          tag: "réaction",
          texte:
            "Lorsque que la créature coche sont dernier PB, la magie qui l'animait se brise dans une explosionde force. Effectuer une attaque contre toutes les cibles à trés courte portée celle quelle touche subissent 1d12+2 dégâts magique.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "defenseur-en-racine",
      palier: 1,
      type: "Cogneur",
      categorie: "Plante",
      nom: "Défenseur en raciné",
      description:
        "Une personne végétale de forte carrure qui tente de vous agripper avec ses lianes.",
      motivation: "Agrupper, marteler, prendre en embuscade, protéger",
      difficulte: 10,
      seuilMineur: 8,
      seuilMajeur: 14,
      blessure: 7,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Lianes : courte 1d8+3 phy",
      experience: "Gigantesque +3",
      aptitudes: [
        {
          nom: "Onde de choc",
          tag: "action",
          texte:
            "Frappez le sol, repoussant toutes les cibles à courte portée Tres Pres jusqu'a portee Loin. Chaque cible repoussee de cette facon doit marquer un Stress.",
        },
        {
          nom: "Agripper et traîner",
          tag: "action",
          texte:
            "Faites une attaque contre une cible à courte portée . En cas de succes, depensez une Peur pour l'attirer au Corps a corps, infliger 1d6+2 degats physiques et l'Entraver jusqu'a ce que le Defenseur subisse des degats Severes.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "demon-mineur",
      palier: 1,
      type: "Solo",
      categorie: "Déchu",
      nom: "Démon mineur",
      description:
        "Une créature à la peau écarlate issu du cercles inférieurs et dévorée par sa rage envers tous les mortels.",
      motivation:
        "Agi erratiquement, rassembler ses cibles, se délecter de la douleur, tourmenter",
      difficulte: 14,
      seuilMineur: 8,
      seuilMajeur: 15,
      blessure: 8,
      stress: 4,
      modAttaque: 3,
      attaqueStandard: "Griffe : mêlée,1d8+6 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "La Créature peut être mis en avant jusqu'à 2 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "Tout doit périr",
          tag: "passive",
          texte:
            "Quand un PJ obtient un echec avec Peur alors qu'il est à coute portée du Demon, il perd un Espoir.",
        },
        {
          nom: "Feu de l'enfer",
          tag: "action",
          texte:
            "Depensez une Peur pour faire pleuvoir du feu infernal à longue portée. Toutes les cibles dans la zone doivent faire un Jet de reaction d'Agilite. Les cibles qui echouent subissent 1d20+3 degats magiques. Les cibles qui reussissent subissent la moitie des degats.",
        },
        {
          nom: "Faucheur",
          tag: "réaction",
          texte:
            "Avant de lancer les degats de l'attaque du Demon, vous pouvez marquer un Stress pour gagner un bonus au jet de degats egal au nombre actuel de PV marques du Demon.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "druide-forestier",
      palier: 1,
      type: "Soutien",
      categorie: "Guerrier",
      nom: "Druide forestier",
      description:
        "Un vagabond solitaire qui comprend les annimaux et les plantes.",
      motivation:
        "Faire appel à la nature, nepas laisser de traces, protéger les bois à tout prix.",
      difficulte: 11,
      seuilMineur: 6,
      seuilMajeur: 10,
      blessure: 4,
      stress: 5,
      modAttaque: 0,
      attaqueStandard: "Bâton en chêne : mêlée, 1d4+2 phys",
      experience: "Connaissance des animaux +2, Configuration du terrain +3",
      aptitudes: [
        {
          nom: "Calme du val",
          tag: "action",
          texte:
            "pour mettre un terme à effet d'u sort ou éliminer un état effectant le druide ou un allié situé dans son champ de vision à très courte portée",
        },
        {
          nom: "Murmure assourdissant",
          tag: "action",
          texte:
            "Cochez un stress pour appeler le vent dans les branches. une cible à courte portée doit réussir un jet de réaction d'instinct, sinon le bruit du vent emplit ses oreilles. Elle n'entend plsu rien d'autre que lui, doit cocher un stress et se trouve vulnérable tant qu'elle n'a pas effacé un stress.",
        },
        {
          nom: "végétation suradondante",
          tag: "action",
          texte:
            "dépenser une Peur et choisissez un point à longue portée. Des Ronces et des épineux surgissent du sol emplissent toute la zone à courte portée de ce point. Une créature qui pénétre dans la zone ou s'y déplace subit 2d6+3 dégâts physique et doit réussir un jet de réaction d'agilité, sinon elle est bloquée jusqy'à ce qu'elle réussisse un jet de finnesse ou que le druide subisse des dégâts graves.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "elementaire-de-chaos-mineur",
      palier: 1,
      type: "Solo",
      categorie: "Elémentaire",
      nom: "Elémentaire de Chaos mineur",
      description: "Une masse scintillante de magie incontrôlable.",
      motivation: "Déconcerter, déstabiliser, se métamorphoser",
      difficulte: 14,
      seuilMineur: 7,
      seuilMajeur: 14,
      blessure: 7,
      stress: 3,
      modAttaque: 3,
      attaqueStandard: "Déflgration élémentaire : courte, 12+4 mag",
      experience: null,
      aptitudes: [
        {
          nom: "Forme de magie",
          tag: "passive",
          texte: "L'Elementaire est resistant aux degats magiques.",
        },
        {
          nom: "Flux nauséeux",
          tag: "action",
          texte:
            "Marquez un PB pour forcer toutes les cibles a courte portée s a marquer un Stress et a devenir Vulnerables jusqu'a leur prochain repos ou jusqu'a ce qu'elles effacent un PB.",
        },
        {
          nom: "refonte de réalité",
          tag: "action",
          texte:
            "Depensez une Peur pour transformer la zone a courte portée en un biome different. Toutes les cibles dans cette zone subissent 2d6+3 degats magiques directs.",
        },
        {
          nom: "Renvoi magique",
          tag: "réaction",
          texte:
            "Quand l'Elementaire subit des degats d'une attaque à courte portée, infligez a l'attaquant des degats egaux a la moitie des degats infliges.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "elementaire-de-feu-mineur",
      palier: 1,
      type: "Solo",
      categorie: "Elémentaire",
      nom: "Elémentaire de feu mineur",
      description: "Une flame vivante de la taille d'un feu de joie.",
      motivation:
        "Démarrer des incendie, encercler ses ennemis, grandir, intimider",
      difficulte: 13,
      seuilMineur: 7,
      seuilMajeur: 15,
      blessure: 9,
      stress: 3,
      modAttaque: 3,
      attaqueStandard: "Déflgration élémentaire : longue, 10+4 mag",
      experience: null,
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "La Créature peut être mis en avant jusqu'à 2 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "Terre brûlée",
          tag: "action",
          texte:
            "Marquez un Stress pour choisir un point à longue portée. Le sol a portee courte portée de ce point s'enflamme immediatement. Toutes les creatures dans cette zone doivent faire un Jet de reaction d'Agilite. Les cibles qui echouent subissent 2d8 degats magiques. Les cibles qui reussissent subissent la moitie des degats.",
        },
        {
          nom: "Explosion",
          tag: "action",
          texte:
            "Depensez une Peur pour eructer une explosion ardente. Faites une attaque contre toutes les ciblesà coute portée. Les cibles touchees subissent 1d8 degats magiques et sont repoussees à longue portée.",
        },
        {
          nom: "Consumer le petit bois",
          tag: "réaction",
          texte:
            "Trois fois par Scène, quand l'Elementaire se deplace sur des objets hautement inflammables, il les consume pour effacer un PB ou un Stress.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "garde-archer",
      palier: 1,
      type: "Distant",
      categorie: "Millitaire",
      nom: "Garde archer",
      description:
        "Une garde de haute taille portant un arc long et un carquois d'ou dépassent des flèches au couleur de la ville.",
      motivation: "arrêter, clouer au sol, fermerles portes, finir la journée.",
      difficulte: 10,
      seuilMineur: 4,
      seuilMajeur: 8,
      blessure: 3,
      stress: 2,
      modAttaque: 1,
      attaqueStandard: "Arc long :  longue, 1d8+3 phy",
      experience: "connaissance locales +3",
      aptitudes: [
        {
          nom: "Tir handicapant",
          tag: "action",
          texte:
            "Faites une attaque contre une cible à longue portée. En cas de succes, marquez un Stress pour infliger 1d12+3 degats physiques. Si la cible marque des PB suite a cette attaque, elle a un Desavantage aux Jets d'Agilite jusqu'a ce qu'elle efface au moins 1 PB.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "garde-epeiste",
      palier: 1,
      type: "Standard",
      categorie: "Millitaire",
      nom: "Garde épéiste",
      description:
        "Un garde en armure portant une épée et un bouclier aux couleur de la ville.",
      motivation: "arrêter, clouer au sol, fermerles portes, finir la journée.",
      difficulte: 12,
      seuilMineur: 5,
      seuilMajeur: 9,
      blessure: 5,
      stress: 2,
      modAttaque: 1,
      attaqueStandard: "épée longue : mêlée, 1d6+1phy",
      experience: "connaissance locales +3",
      aptitudes: [
        {
          nom: "Mur de boucliers",
          tag: "passive",
          texte:
            "Une creature qui tente de se deplacer a portee Tres Pres du Garde doit reussir un Jet d'Agilite. Si d'autres Gardes Armes se tiennent en ligne a cote du premier, et que chacun est au Corps a corps d'un autre garde de la ligne, la Difficulte augmente du nombre total de gardes dans cette ligne.",
        },
        {
          nom: "Retenir",
          tag: "action",
          texte:
            "Faites une attaque contre une cible a portee Très court. En cas de succes, marquez un Stress pour Entraver la cible jusqu'a ce qu'elle se libere avec une attaque reussie, un Jet de Finesse ou un Jet de Force.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "guerrier-squelette",
      palier: 1,
      type: "Standard",
      categorie: "Mort-vivant",
      nom: "Guerrier squelette",
      description: "Un squelette couvert de pousière armé d'une épée rouillée",
      motivation: "Feindre la mort, se liguer, voler la peau",
      difficulte: 10,
      seuilMineur: 4,
      seuilMajeur: 8,
      blessure: 3,
      stress: 2,
      modAttaque: 0,
      attaqueStandard: "épée : mêlée, 1d6+2 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Rien que des os",
          tag: "passive",
          texte: "Le Guerrier est resistant aux degats physiques.",
        },
        {
          nom: "Ne reste pas mort",
          tag: "réaction",
          texte:
            "Quand le Guerrier est vaincu, vous pouvez le mettre en avant et lancer un d6. Sur un resultat de 6, s'il y a d'autres adversaires sur le champ de bataille, le Guerrier se reforme sans PB marques.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "jeune-dryade",
      palier: 1,
      type: "Meneur",
      categorie: "Plante",
      nom: "Jeune Dryade",
      description:
        "Une femme de la forêt impérieuse qui dirige les défense de ses bois.",
      motivation: "Commander, éliminer les indésirable, faire pousser",
      difficulte: 11,
      seuilMineur: 6,
      seuilMajeur: 11,
      blessure: 6,
      stress: 2,
      modAttaque: 0,
      attaqueStandard: "Faux : mêlée, 1d8+5 phy",
      experience: "Meneuse +3",
      aptitudes: [
        {
          nom: "Voix de la forêt",
          tag: "action",
          texte:
            "Marquez un Stress pour donner le Projecteur a 1d4 allies a portee d'une cible qu'ils peuvent attaquer sans se deplacer. En cas de succes, leurs attaques infligent la moitie des degats.",
        },
        {
          nom: "Cage épineuse",
          tag: "action",
          texte:
            "Depensez une Peur pour former une cage autour d'une cible à courte portée et l'Entraver jusqu'a ce qu'elle soit liberee avec un Jet de Force reussi. Quand une creature fait un Jet d'action contre la cage, elle doit marquer un Stress.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "lame-sort",
      palier: 1,
      type: "Meneur",
      categorie: "Guerrier",
      nom: "Lame sort",
      description: "Un mercenaire allaint dangereusement escrime et magie.",
      motivation: "Commander, faire exploser, supporter",
      difficulte: 14,
      seuilMineur: 8,
      seuilMajeur: 14,
      blessure: 6,
      stress: 3,
      modAttaque: 3,
      attaqueStandard: "Epée longue renforcée : mêlée, 1d8+4 phy ou mag",
      experience: "Connaissances magique +2",
      aptitudes: [
        {
          nom: "Acier magique",
          tag: "passive",
          texte:
            "Les degats infliges par l'attaque standard du Mage-Lame sont consideres comme physiques et magiques a la fois.",
        },
        {
          nom: "Explosion suppressive",
          tag: "action",
          texte:
            "Marquez un Stress et ciblez un groupe à longue portée. Toutes les cibles doivent reussir un Jet de reaction d'Agilite ou subir 1d8+2 degats magiques. Vous gagnez une Peur pour chaque cible ayant marque des PB suite a cette attaque.",
        },
        {
          nom: "se déplacer à l'unisson",
          tag: "action",
          texte:
            "Depensez 2 Peurs pour donner le Projecteur a jusqu'a cinq allies a portee Loin.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "laquais-du-couteau-sinueux",
      palier: 1,
      type: "Sbire",
      categorie: "Couteau sinueux",
      nom: "Laquais du couteau sinueux",
      description:
        "Un voleur vêtu simplement, armé de courtes dagueset impatientde prouver sa valeur.",
      motivation: "lancer de la fumée, s'enfuir, tirer profit",
      difficulte: 9,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: -2,
      attaqueStandard: "Dagues : mêlée, 2 phy",
      experience: "Voleur +2",
      aptitudes: [
        {
          nom: "Sbire (3)",
          tag: "passive",
          texte:
            "Le Larbin est vaincu quand il subit le moindre degat. Pour chaque 3 degats qu'un PJ inflige au Larbin, vainquez un Sbire supplementaire a portee que l'attaque toucherait.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Depensez une Peur pour choisir une cible et la mettre en avant toute les sbiresà courte portée. Ces Sbires se deplacent au Corps a corps de la cible et font un jet d'attaque partage. En cas de succes, ils infligent 2 degats physiques chacun. Combinez ces degats.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "lieutenant-du-couteau-sinueux",
      palier: 1,
      type: "Meneur",
      categorie: "Couteau sinueux",
      nom: "Lieutenant du couteau sinueux",
      description:
        "Un bandit chevronné vêtu du cuir de qualité, doté d'une voix puissante et d'yeux rusés.",
      motivation: "Commander, renforcer, tirer profit, tyranniser",
      difficulte: 13,
      seuilMineur: 7,
      seuilMajeur: 14,
      blessure: 6,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "javelot : courte, 1d8+3 phy",
      experience: "connaissance locales +2",
      aptitudes: [
        {
          nom: "Tacticien",
          tag: "action",
          texte:
            "Quand vous donnez le Projecteur au Lieutenant, marquez un Stress pour donner aussi le Projecteur a deux allies a portee Pres.",
        },
        {
          nom: "Encore plus en réserve",
          tag: "action",
          texte:
            "Invoquez trois Larbins du Couteau Dentele, qui apparaissent a portee Loin.",
        },
        {
          nom: "Coup de grâce",
          tag: "action",
          texte:
            "Depensez une Peur pour faire une attaque contre une cible Vulnerable a portee Pres. En cas de succes, infligez 2d6+12 degats physiques et la cible doit marquer un Stress.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand le Lieutenant reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "loup-sinistre",
      palier: 1,
      type: "Traqueur",
      categorie: "Bête",
      nom: "Loup sinistre",
      description:
        "Un loup de grande taille aux crocs menaçants, que vous croiserez rarement seul.",
      motivation:
        "Défendre le territoire, encercler, persécuter, protéger la meute, suivre",
      difficulte: 12,
      seuilMineur: 5,
      seuilMajeur: 9,
      blessure: 4,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Griffe : mêlée,1d6+2 phy",
      experience: "sens affûtés +3",
      aptitudes: [
        {
          nom: "Tactiques de meute",
          tag: "passive",
          texte:
            "Si le Loup reussit une attaque standard et qu'un autre Loup Sinistre est au Corps a corps de la cible, infligez 1d6+5 degats physiques au lieu des degats standard et vous gagnez une Peur",
        },
        {
          nom: "Frappe Handicapante",
          tag: "action",
          texte:
            "Marquez un Stress pour faire une attaque contre une cible au Corps a corps. En cas de succes, infligez 3d4+10 degats physiques directs et rendez la cible Vulnerable jusqu'a ce qu'elle efface au moins 1 PB.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "maitre-d-armes",
      palier: 1,
      type: "Cogneur",
      categorie: "Millitaire",
      nom: "Maître d'armes",
      description:
        "Un maître d'armes qui mani un épée deux fois plus grande que lui",
      motivation: "Agir en premier, attaqueles plus faible, intimider",
      difficulte: 14,
      seuilMineur: 8,
      seuilMajeur: 15,
      blessure: 6,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Claymore : trés courte, 1d12+2 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Frappe provocante",
          tag: "action",
          texte:
            "Faites une attaque standard contre une cible. En cas de succes, marquez un Stress pour Provoquer la cible jusqu'a sa prochaine attaque reussie. La prochaine fois que la cible Provoquee attaque, elle a un Desavantage contre les cibles autres que le Maitre d'Armes.",
        },
        {
          nom: "Montée d'adrénaline",
          tag: "action",
          texte:
            "Une fois par Scene, depensez une Peur pour effacer 2 PB et 2 Stress.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "marchand",
      palier: 1,
      type: "Social",
      categorie: "Royaume",
      nom: "Marchand",
      description:
        "Un marchand finement habillé avec un œil aiguisé pour le gain financier.",
      motivation:
        "Achetez bas et vendez haut, créez de la demande, gonflez les prix, recherchez le profit",
      difficulte: 12,
      seuilMineur: 4,
      seuilMajeur: 8,
      blessure: 3,
      stress: 3,
      modAttaque: -4,
      attaqueStandard: "Gourdin : mêlée, 1d4+1 phy",
      experience: "Habile négociateur +3",
      aptitudes: [
        {
          nom: "Traitement préférentiel",
          tag: "passive",
          texte:
            "Un PJ qui réussit un jet de Présence contre le Marchand obtient une remise sur les achats. Un PJ qui échoue sur un jet de Présence contre le marchand doit payer plus et est désavantagé sur les futurs jets de présence contre le marchand.",
        },
        {
          nom: "L'affolement",
          tag: "passive",
          texte:
            "Lorsqu'un PJ lance un 14 ou moins sur un jet de Présence effectué contre le marchand, il doit marquer un stress.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "maudisseur-du-couteau-sinueux",
      palier: 1,
      type: "Soutien",
      categorie: "Couteau sinueux",
      nom: "Maudisseur du couteau sinueux",
      description:
        "Un bandit vêtu d'une cape ornée de babioles magique qui utilise des malédictions pour gêner ses ennemis.",
      motivation: "Commander, maudire, tirer profit",
      difficulte: 13,
      seuilMineur: 5,
      seuilMajeur: 9,
      blessure: 4,
      stress: 4,
      modAttaque: 2,
      attaqueStandard: "Bâton : longue, 1d6+2 mag",
      experience: "Connaissances magique +2",
      aptitudes: [
        {
          nom: "Malédiction",
          tag: "action",
          texte:
            "Choisissez une cible à longue portée et  maudissez-la temporairement. tant qu'elle est maudite, vous pouvez cocher un stress quand elle fait un jet espoir pour le remplacer par un jet de peur.",
        },
        {
          nom: "Flux chaotique",
          tag: "action",
          texte:
            "Effectuer une attaque contre un maximum de trois cibles à très courte portée. cochez un stress pour infliger 2d6+3 dégâts magique à celles touchées.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "mercenaire",
      palier: 1,
      type: "Sbire",
      categorie: "Guerrier",
      nom: "Mercenaire",
      description: "Un mercenaire bien décidé à tenter sa chance.",
      motivation: "Charger, lacérer, submerger, tirer profit.",
      difficulte: 10,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: 3,
      attaqueStandard: "épée longue : mêlée, 3 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (4)",
          tag: "passive",
          texte:
            "La créature est vaincu lorsqu'il subit des dégâts. Pour chaque tranche 4 dégâts, les PJ  élimine un sibre supplémentaire à portée.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Depensez une Peur pour choisir une cible et la mettre en avant toute les sbiresà courte portée. Ces Sbires se deplacent au Corps a corps de la cible et font un jet d'attaque partage. En cas de succes, ils infligent 3 degats physiques chacun. Combinez ces degats.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "meute-e-zombie-2-pb",
      palier: 1,
      type: "Horde",
      categorie: "Mort-vivant",
      nom: "Meute e zombie (2/Pb)",
      description:
        "Un groupe de cadavres en ruine se déplaçant instinctivement ensemble.",
      motivation: "manger de la chair, être affamé, marteler",
      difficulte: 8,
      seuilMineur: 6,
      seuilMajeur: 12,
      blessure: 6,
      stress: 3,
      modAttaque: -1,
      attaqueStandard: "Morsure : mêlée, 1d10+2 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Horde (1d4+2)",
          tag: "passive",
          texte:
            "Lorsque les zombies ont marqué la moitié ou plus de leurs PB, leur attaque standard inflige à la place 1d4+2 dégâts physiques.",
        },
        {
          nom: "Submerger",
          tag: "réaction",
          texte:
            "Lorsque les zombies marquent PB à partir d'une attaque à portée de mêlée, vous pouvez marquer un stress pour lancer une attaque standard contre l'attaquant.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "moustique-geant-5-pb",
      palier: 1,
      type: "Horde",
      categorie: "Insecte",
      nom: "Moustique géant (5/PB)",
      description:
        "Des dizaine de moustique de la taille d'un poing qui volent en groupe pour se protéger.",
      motivation: "Persécuter, voler loin, voler du sang",
      difficulte: 10,
      seuilMineur: 5,
      seuilMajeur: 9,
      blessure: 6,
      stress: 3,
      modAttaque: -2,
      attaqueStandard: "Proboscis : mêlée, 1d8+3 phy",
      experience: "Camouflage +2",
      aptitudes: [
        {
          nom: "Horde (1d4+2)",
          tag: "passive",
          texte:
            "Lorsque les Moustique ont marqué la moitié ou plus de leurs PB, leur attaque standard inflige à la place 1d4+2 dégâts physiques.",
        },
        {
          nom: "Volant",
          tag: "passive",
          texte:
            "Tant qu'ils volent, les Moustiques ont un bonus de +2 a leur Difficulte.",
        },
        {
          nom: "Suceur de sang",
          tag: "réaction",
          texte:
            "Quand l'attaque des Moustiques force une cible a marquer des PB, vous pouvez marquer un Stress pour forcer la cible a marquer un PB supplementaire.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "noble-mesquin",
      palier: 1,
      type: "Social",
      categorie: "Royaume",
      nom: "Noble mesquin",
      description:
        "Un aristocrate débordnat d'arrogance, richement vêtu et paré de beaux bijoux.",
      motivation:
        "Abuser de son pouvoir, mobiliser des sbire, rassembler des ressources",
      difficulte: 14,
      seuilMineur: 6,
      seuilMajeur: 10,
      blessure: 3,
      stress: 5,
      modAttaque: -3,
      attaqueStandard: "Rapière : mêlée, 1d6+1 phy",
      experience: "Aristocrate +3",
      aptitudes: [
        {
          nom: "Mes terres, mes règles",
          tag: "passive",
          texte:
            "Toutes les action sociales menées à l'encontre du noble sur son domaine subissent un désavantage.",
        },
        {
          nom: "Garde, emparez-vous d'eux !",
          tag: "action",
          texte:
            "Une fois par scène, cocher un stress pour invoquer 1d4 garde épéistes, qui entrent en jeu à longue portée pour obéir à la volonté du noble.",
        },
        {
          nom: "Exil",
          tag: "action",
          texte:
            "Dépenser une peur et prendre un PJ pour cible. le noble procame que la cible et ses alliés sont exilés de sont tessitoire. Une cible exilée et ses alliés subissent un déavantage lors des interaction sociale menées sur le domaine du noble.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "nuee-de-rats-10-pb",
      palier: 1,
      type: "Horde",
      categorie: "Bête",
      nom: "Nuée de rats (10/PB)",
      description:
        "Une massse grouillante de rongeurs ordinaire qui se déplace comme une marée affamé.",
      motivation: "Dévorer, grouiller, masquer",
      difficulte: 10,
      seuilMineur: 6,
      seuilMajeur: 10,
      blessure: 6,
      stress: 2,
      modAttaque: -3,
      attaqueStandard: "Griffe : mêlée,1d8+2 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Horde (1d4+2)",
          tag: "passive",
          texte:
            "Lorsque les Rats ont marqué la moitié ou plus de leurs PB, leur attaque standard inflige à la place 1d4+2 dégâts physiques.",
        },
        {
          nom: "Dans les dents",
          tag: "passive",
          texte:
            "Toutes les cibles au Corps a corps ont un Desavantage sur les attaques contre des cibles autres que la Nuee.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "nuee-de-ronces-enchevetrees-3-pb",
      palier: 1,
      type: "Horde",
      categorie: "Plante",
      nom: "Nuée de ronces enchevêtrées (3/PB)",
      description:
        "Un groupe de vivevoltants animés buveur de sang, aussi gros que des calebasses.",
      motivation: "Digérer enchevêtrer immobiliser",
      difficulte: 12,
      seuilMineur: 6,
      seuilMajeur: 11,
      blessure: 6,
      stress: 3,
      modAttaque: 0,
      attaqueStandard: "Epine : mêlée, 1d6+3 phy",
      experience: "Camouflage +2",
      aptitudes: [
        {
          nom: "Horde (1d4+2)",
          tag: "passive",
          texte:
            "Lorsque les ronces ont marqué la moitié ou plus de leurs PB, leur attaque standard inflige à la place 1d4+2 dégâts physiques.",
        },
        {
          nom: "Broyer",
          tag: "action",
          texte:
            "Marquez un Stress pour infliger 2d6+8 degats physiques directs a une cible ayant 3 jetons de ronce ou plus.",
        },
        {
          nom: "Encombrer",
          tag: "réaction",
          texte:
            "Quand la Nuee reussit une attaque, donnez un jeton de ronce a la cible. Si une cible a des jetons de ronce, elle est Entravee. Si une cible a 3 jetons de ronce ou plus, elle est aussi Vulnerable. Tous les jetons de ronce peuvent etre retires en reussissant un Jet de Finesse (12 + le nombre de jetons de ronce) ou en infligeant des degats Majeurs ou superieurs a la Nuee. Si les jetons sont retires via un Jet de Finesse, un nombre de Sbires Ronces egal au nombre de jetons retires apparait au Corps a corps.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "ogre-des-cavernes",
      palier: 1,
      type: "Solo",
      categorie: "Ogroïde",
      nom: "Ogre des cavernes",
      description:
        "Un énorme Humanoïde qui considère tout forne de vie intelligente comme de la nourriture.",
      motivation:
        "Arracher des menbres, arracher des tête, écraser, festoyer, lancer des ennemis",
      difficulte: 13,
      seuilMineur: 8,
      seuilMajeur: 15,
      blessure: 8,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Gourdin : mêlée, 1d6+2 phy",
      experience: "Lancer +2",
      aptitudes: [
        {
          nom: "Montée en puissance",
          tag: "passive",
          texte:
            "vous devez dépenser une Peur pour mettre en lumière l'ogre. Lorsqu'ils sont sous les projecteurs, ils peuvent lancer leur attaque standard contre toutes les cibles à portée",
        },
        {
          nom: "Briseur d'os",
          tag: "passive",
          texte: "Les attaques de l'Ogre infligent des degats directs.",
        },
        {
          nom: "Plui de rochers",
          tag: "action",
          texte:
            "Marquez un Stress pour ramasser des objets lourds et les lancer sur toutes les cibles devant l'Ogre à longue portée. Faites une attaque contre ces cibles. Les cibles touchees subissent 1d10+2 degats physiques. Si l'Ogre touche plus d'une cible, vous gagnez une Peur.",
        },
        {
          nom: "Saccage furibond",
          tag: "réaction",
          texte:
            "Quand l'Ogre marque 2 PB ou plus, il peut se dechainer. Deplacez l'Ogre vers un point à courte portée et infligez 2d6+3 degats physiques directs a toutes les cibles sur son chemin.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "ombre-du-couteau-sinueux",
      palier: 1,
      type: "Traqueur",
      categorie: "couteau sinueux",
      nom: "Ombre du couteau sinueux",
      description:
        "Un voyou armé d'un couteau inquiétant qui utilise la magie des ombres pour isoler ses cibles.",
      motivation: "Dissimuler, prendre en embuscade, tirer profit.",
      difficulte: 12,
      seuilMineur: 4,
      seuilMajeur: 8,
      blessure: 3,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "dagues : mêlée 1d4+4 phy",
      experience: "intrusion +3",
      aptitudes: [
        {
          nom: "Coup dans le dos",
          tag: "passive",
          texte:
            "Quand l'Ombre reussit une attaque standard qui a l'Avantage, elle inflige 1d6+6 degats physiques au lieu de ses degats standard.",
        },
        {
          nom: "Dissimulation",
          tag: "action",
          texte:
            "Devenez Cache jusqu'apres la prochaine attaque de l'Ombre. Les attaques effectuees depuis l'etat Cache grace a cette capacite ont l'Avantage.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "ours",
      palier: 1,
      type: "Cogneur",
      categorie: "Bête",
      nom: "Ours",
      description:
        "Un ours impsant, avec une épaisse fourrure et de puisante griffes.",
      motivation: "Défendre le térritoire, grimper, marteler, pister",
      difficulte: 14,
      seuilMineur: 9,
      seuilMajeur: 17,
      blessure: 7,
      stress: 2,
      modAttaque: 1,
      attaqueStandard: "Griffe : mêlée,1d8+3 phy",
      experience: "Embuscade +3, sens affûtes +2",
      aptitudes: [
        {
          nom: "Force écrasante",
          tag: "passive",
          texte:
            "Les cibles qui marquent des PB suite a l'attaque standard de l'Ours sont repoussees à très courte portée.",
        },
        {
          nom: "Mosure",
          tag: "action",
          texte:
            "Marquez un Stress pour faire une attaque contre une cible au Corps a corps. En cas de succes, infligez 3d4+10 degats physiques et la cible est Entravee jusqu'a ce qu'elle se libere avec un Jet de Force reussi.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "persecuteur",
      palier: 1,
      type: "Standard",
      categorie: "Guerrier",
      nom: "Persécuteur",
      description: "Un combattant agile armée de javelots",
      motivation: "Attirer, persécuter, prendre en tenaille, tirer profit",
      difficulte: 12,
      seuilMineur: 5,
      seuilMajeur: 9,
      blessure: 3,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "javelot : courte, 1d6+2 phy",
      experience: "Camouflage +2",
      aptitudes: [
        {
          nom: "Garder la distance",
          tag: "passive",
          texte:
            "Une fois que le Persécuteur a effectué une attaque standard, il peut se déplacer n'importe ou à longue portée.",
        },
        {
          nom: "Se replier",
          tag: "réaction",
          texte:
            "Quand une créature se déplace en mêlée pour faire un attaque, vous pouvez cocher un stress avant le jet attaque pour vous déplacer n'importe ou à courte portée et faire une attaque contre la créature.sur un succès, vous infligez 1d10+2 dégâts physique.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "pirate-dur-a-cuire",
      palier: 1,
      type: "Cogneur",
      categorie: "Pirate",
      nom: "Pirate dur à cuire",
      description:
        "Un pirate tatoué aux muscle épais et aux poings aussi gros que des melons.",
      motivation: "Fracasser, mener des raids, piller, terroriser",
      difficulte: 13,
      seuilMineur: 8,
      seuilMajeur: 15,
      blessure: 5,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Poings massif: mêlée 2d6 phy",
      experience: "Marin +2",
      aptitudes: [
        {
          nom: "Fier-à-bras",
          tag: "passive",
          texte:
            "Quand il marque 2 PB ou moins suite a une attaque au Corps a corps, l'attaquant doit marquer un Stress.",
        },
        {
          nom: "Nettoyer le pont",
          tag: "action",
          texte:
            "Faites une attaque contre une cible à très courte portée. En cas de succes, marquez un Stress pour vous deplacer au Corps a corps de la cible, infligeant 3d4 degats physiques et repoussant la cible a portee Pres.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "pirate-pillards-3-pb",
      palier: 1,
      type: "Horde",
      categorie: "Pirate",
      nom: "Pirate pillards (3/PB)",
      description:
        "Des crapules des mer qui se déplacent comme une meute destructrice.",
      motivation: "Mener des raids, piller, se liguer",
      difficulte: 12,
      seuilMineur: 5,
      seuilMajeur: 11,
      blessure: 4,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Coutelas : mêlée 1d8+2 phy",
      experience: "Marin +3",
      aptitudes: [
        {
          nom: "Horde (1d4+2)",
          tag: "passive",
          texte:
            "Lorsque les ronces ont marqué la moitié ou plus de leurs PB, leur attaque standard inflige à la place 1d4+2 dégâts physiques.",
        },
        {
          nom: "Fier-à-bras",
          tag: "passive",
          texte:
            "Quand il marque 2 PB ou moins suite a une attaque au Corps a corps, l'attaquant doit marquer un Stress.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "rat-geant",
      palier: 1,
      type: "Sbire",
      categorie: "Bête",
      nom: "Rat géant",
      description:
        "Un rongeur de la taille d'un chat, doué pour la récupération et la survie.",
      motivation: "creusser, épuiser, être affamer, fouiller",
      difficulte: 10,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: -4,
      attaqueStandard: "Griffes : mêlée, 1 phy",
      experience: "sens affûtés +3",
      aptitudes: [
        {
          nom: "Sbire (3)",
          tag: "passive",
          texte:
            "Le Rat est vaincu lorsqu'il subit des dégâts. Pour chaque tranche 3 dégâts, les PJ  élimine un sibre supplémentaire à portée.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Dépensez une peur pour choisir une cible et mettre en avant tout les rats géants à proximité d'eux. Ces sbire se déplacent à portée de mêlée de la cible et effectuent un jet d'attaque commun . En cas de succès, ils infligent chacun 1 dégât physique. Combinez ces dégâts.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "roncefouet",
      palier: 1,
      type: "Meneur",
      categorie: "Guerrier",
      nom: "Roncefouet",
      description:
        "Un rôdeur rusé et capable, qui accepte les missions les plus périlleuse.",
      motivation: "Dérober, explorer, planifier, protéger",
      difficulte: 14,
      seuilMineur: 9,
      seuilMajeur: 14,
      blessure: 6,
      stress: 4,
      modAttaque: 3,
      attaqueStandard: "Roncefouet empoisonné :  courte, 1d10+2 phy",
      experience: "se cacher +2, intimidation+2, pister +3",
      aptitudes: [
        {
          nom: "Défence féroce",
          tag: "passive",
          texte:
            "Quand le Roncefouet lance une attaque qui oblige une cible a cohcer un PB, il gagne un bonus de +1 a sa difficulté jusqu'à ce qu'il coche 1PB ou plus.",
        },
        {
          nom: "Dans le roncier",
          tag: "action",
          texte:
            "Dépenser une peur pour mettre en avant 1d4 alliés a longue portée. ils se mettent a couvert a courte portée et sont caché jusqu'à après leur prochaine attaque ou jusqu'à ce qu'un pj réussisse u  jet de d'instinct pour les repérer.",
        },
        {
          nom: "Encaisser",
          tag: "réaction",
          texte:
            "Lorsqu'un Roncefouet coche 1 PB ou plus, vous pouvez cochez un stress pour lui faire cocher un PB de moins.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "ronces-enchevetrees",
      palier: 1,
      type: "Sbire",
      categorie: "Plante",
      nom: "Ronces enchevêtrées",
      description: "Un vivevoltants animés buveur de sang",
      motivation: "Drainern enchevêtre, se combiner",
      difficulte: 11,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: -1,
      attaqueStandard: "Epine : mêlée, 2 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (4)",
          tag: "passive",
          texte:
            "La créature est vaincu lorsqu'il subit des dégâts. Pour chaque tranche 4 dégâts, les PJ  élimine un sibre supplémentaire à portée.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Depensez une Peur pour choisir une cible et la mettre en avant toute les sbiresà courte portée. Ces Sbires se deplacent au Corps a corps de la cible et font un jet d'attaque partage. En cas de succes, ils infligent 2 degats physiques chacun. Combinez ces degats.",
        },
        {
          nom: "Drainer et se multiplier",
          tag: "réaction",
          texte:
            "Quand l'attaque d'une ronce oblige une cible a cocher des PB et qu'elle a trois sbire ou plus à courte portée, vous pouvez combiner ces sbire pour former une horde de nuée Ronces enchevêtrées. les PB de la horde sont égaux au nombre de sbire combiné.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "scorpion-geant",
      palier: 1,
      type: "Cogneur",
      categorie: "Insecte",
      nom: "Scorpion géant",
      description:
        "Un arachnide de taille Humaine avec des griffes tailladant la chair et une queue hérissée d'un drad.",
      motivation: "Agripper, empoisonner, prendre en embuscade, se nourrir",
      difficulte: 13,
      seuilMineur: 7,
      seuilMajeur: 13,
      blessure: 6,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Pinces : mêlée, 1d12+2 phy",
      experience: "Camouflage +2",
      aptitudes: [
        {
          nom: "Double frappe",
          tag: "action",
          texte:
            "Marquez un Stress pour faire une attaque standard contre deux cibles au Corps a corps.",
        },
        {
          nom: "Dard Venimeux",
          tag: "action",
          texte:
            "Faites une attaque contre une cible à très courte portée. En cas de succes, depensez une Peur pour infliger 1d4+4 degats physiques et l'Empoisonner jusqu'a son prochain repos ou un Jet de Connaissance reussi (16). Tant que la cible est Empoisonnee, elle doit lancer un d6 avant chaque Jet d'action. Sur un resultat de 4 ou moins, elle doit marquer un Stress.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "serpent-de-verre",
      palier: 1,
      type: "Standard",
      categorie: "Bête",
      nom: "Serpent de verre",
      description:
        "Un serpent translucide avec une énorme tête qui laisse derrière lui une traînée d'éclats de verre.",
      motivation: "effrayer, escalader, se nourir, se tenir à distance",
      difficulte: 14,
      seuilMineur: 6,
      seuilMajeur: 10,
      blessure: 5,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Crochet de verre : très courte portée, 1d8+2 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Eclats déchiqueteurs d'armure",
          tag: "passive",
          texte:
            "Apres une attaque reussie contre le Serpent au Corps a corps, l'attaquant doit cocher un emplacement d'Armure. S'il ne peut pas marquer d'emplacement d'Armure, il doit marquer un PB.",
        },
        {
          nom: "Serpent tourbillonnant",
          tag: "action",
          texte:
            "Marquez un Stress pour faire une attaque contre toutes les cibles à très courte portée. Les cibles touchees subissent 1d6+1 degats physiques.",
        },
        {
          nom: "Cracher",
          tag: "action",
          texte:
            "Depensez une Peur pour introduire un d6 de crachat. Quand le Serpent est mis en avant, lancez ce de. Sur un resultat de 5 ou plus, toutes les cibles devant le Serpent à longue portée doivent reussir un Jet de reaction d'Agilite ou subir 1d4 degats physiques. Le Serpent peut etre ms en avant une seconde fois ce tour de MJ.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "soldat-sylvestre",
      palier: 1,
      type: "Standard",
      categorie: "Millitaire",
      nom: "Soldat sylvestre",
      description:
        "Un guerrier féerique vêtu d'une armure de feuilles et d'écorce.",
      motivation:
        "Prendre en embuscade, protéger, se cacher, submerger, suivre",
      difficulte: 11,
      seuilMineur: 6,
      seuilMajeur: 11,
      blessure: 4,
      stress: 2,
      modAttaque: 0,
      attaqueStandard: "Faux : mêlée, 1d8+1 phy",
      experience: "Pisteur +2",
      aptitudes: [
        {
          nom: "Tactiques de meute",
          tag: "passive",
          texte:
            "Si la créature reussit une attaque standard et qu'un autre Loup Sinistre est au Corps a corps de la cible, infligez 1d6+5 degats physiques au lieu des degats standard et vous gagnez une Peur",
        },
        {
          nom: "Contrôle de la forêt",
          tag: "action",
          texte:
            "Depensez une Peur pour abattre un arbre à très courte portée. Une creature touchee par l'arbre doit reussir un Jet de reaction d'Agilite (15) ou subir 1d10 degats physiques.",
        },
        {
          nom: "Se fondre dans le décor",
          tag: "réaction",
          texte:
            "Quand le Soldat reussit une attaque, vous pouvez marquer un Stress pour devenir Cache jusqu'a la prochaine attaque du Soldat ou jusqu'a ce qu'un PJ reussisse un Jet d'Instinct (14) pour le reperer.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "tireur-du-couteau-sinueux",
      palier: 1,
      type: "Distant",
      categorie: "Couteau sinueux",
      nom: "Tireur du couteau sinueux",
      description:
        "Un bandit dégingnadé qui reste à couvert pour frapper avec un arc court.",
      motivation:
        "Prendre en embuscade, se cacher, se repositionner, tirer profit",
      difficulte: 13,
      seuilMineur: 4,
      seuilMajeur: 7,
      blessure: 3,
      stress: 2,
      modAttaque: -1,
      attaqueStandard: "Arc court : longue, 1d10+2 phy",
      experience: "Discrétion +2",
      aptitudes: [
        {
          nom: "Frapper san être vu",
          tag: "passive",
          texte:
            "Si le Tireur est Cache quand il reussit une attaque standard contre une cible, il inflige 1d10+4 degats physiques au lieu de ses degats standard.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "treant-mineur",
      palier: 1,
      type: "Sbire",
      categorie: "Plante",
      nom: "Tréant mineur",
      description: "Un arbuste mobile qui défend sa forêt.",
      motivation: "Ecraser, protéger, submerger",
      difficulte: 10,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: -2,
      attaqueStandard: "Branche griffue : mêlée, 4 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (5)",
          tag: "passive",
          texte:
            "La créature est vaincu lorsqu'il subit des dégâts. Pour chaque tranche 5 dégâts, les PJ  élimine un sibre supplémentaire à portée.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Depensez une Peur pour choisir une cible et la mettre en avant toute les sbiresà courte portée. Ces Sbires se deplacent au Corps a corps de la cible et font un jet d'attaque partage. En cas de succes, ils infligent 4 degats physiques chacun. Combinez ces degats.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "tunnelier-acide",
      palier: 1,
      type: "Solo",
      categorie: "Insecte",
      nom: "Tunnelier acide",
      description:
        "Un insecte de la taille d'un cheval avec des griffes pour creusser et un sang acide.",
      motivation: "Creusser, emporter, se nourrir, se repositionner",
      difficulte: 14,
      seuilMineur: 8,
      seuilMajeur: 15,
      blessure: 8,
      stress: 3,
      modAttaque: 3,
      attaqueStandard: "Griffe : mêlée,1d12+2 phy",
      experience: "perception des vibrations +2",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "La créature peut être mis en avant jusqu'à 3 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "Eruption de terre",
          tag: "action",
          texte:
            "Marquez un Stress pour faire jaillir le Fouisseur du sol. Toutes les creatures à très courte portée doivent reussir un Jet de reaction d'Agilite ou etre renversees, les rendant Vulnerables jusqu'a ce qu'elles agissent.",
        },
        {
          nom: "Crachat acide",
          tag: "action",
          texte:
            "Faites une attaque contre toutes les cibles devant le Fouisseur à très courte portée. Les cibles touchees subissent 2d6 degats physiques et doivent marquer un emplacement d'Armure sans en recevoir les benefices (elles peuvent toujours utiliser l'armure pour reduire les degats). Si elles ne peuvent pas marquer de emplacement d'Armure, elles doivent marquer un PB supplementaire et vous gagnez une Peur.",
        },
        {
          nom: "Bain d'acide",
          tag: "réaction",
          texte:
            "Quand le Fouisseur subit des degats Severes, toutes les creatures à très courte portée sont aspergees de son sang acide, subissant 1d10 degats physiques. L'eclaboussure couvre le sol à trsè courte portée de sang, et toutes les creatures autres que le Fouisseur qui le traversent subissent 1d6 degats physiques.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "viscosite-rouge",
      palier: 1,
      type: "Traqueur",
      categorie: "Vase",
      nom: "Viscosité rouge",
      description:
        "Un gros tas mobile d'une substance gluante d'un flamboyant rouge translucide.",
      motivation:
        "Démarrer des incendie, dévorer et se démultiplier, enflamer, se camoufler",
      difficulte: 10,
      seuilMineur: 6,
      seuilMajeur: 11,
      blessure: 5,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Appendice visquex : mêlée, 1d8+3 mag",
      experience: "Camouflage +3",
      aptitudes: [
        {
          nom: "Feux rampant",
          tag: "passive",
          texte:
            "La Gelée ne peut se deplacer qu'à très courte portée comme mouvement normal. Elle enflamme tout objet inflammable qu'elle touche.",
        },
        {
          nom: "Enflammer",
          tag: "action",
          texte:
            "Faites une attaque contre une cible à très courte portée. En cas de succes, la cible subit 1d8 degats magiques et est Embrasee jusqu'a ce qu'elle soit eteinte avec un Jet de Finesse reussi (14). Tant qu'elle est Embrasee, la cible subit 1d4 degats magiques quand elle fait un Jet d'action.",
        },
        {
          nom: "Scission",
          tag: "réaction",
          texte:
            "Quand la Gelée a 3 PB marques ou plus, vous pouvez depenser une Peur pour la diviser en deux Petites Gelées Rouges (sans PV ni Stress marques).Mettez  immédiatement mes deux en avant.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "viscosite-rouge-petite",
      palier: 1,
      type: "Traqueur",
      categorie: "Vase",
      nom: "Viscosité rouge (petite)",
      description:
        "Une petite masse mouvante d'une substance rouge flamboyante et translucide.",
      motivation: "Brûler, se camoufler",
      difficulte: 11,
      seuilMineur: 5,
      seuilMajeur: null,
      blessure: 2,
      stress: 1,
      modAttaque: -1,
      attaqueStandard: "Appendice visquex : mêlée, 1d4+2 mag",
      experience: null,
      aptitudes: [
        {
          nom: "Conbustion",
          tag: "réaction",
          texte:
            "Quand une creature au Corps a corps inflige des degats a la Gelée, elle subit 1d6 degats magiques directs.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "viscosite-verte",
      palier: 1,
      type: "Traqueur",
      categorie: "Vase",
      nom: "Viscosité verte",
      description: "Une mase mouvante d'une substance verte translucide.",
      motivation: "Décvorer et se multiplier, envelpper, ramper, se camoufler",
      difficulte: 8,
      seuilMineur: 5,
      seuilMajeur: 10,
      blessure: 5,
      stress: 2,
      modAttaque: 1,
      attaqueStandard: "Appendice visquex : mêlée, 1d6+1 mag",
      experience: "Camouflage +3",
      aptitudes: [
        {
          nom: "Lent",
          tag: "passive",
          texte:
            "Quand vous mettez la Gelée en avant et qu'elle n'a pas de jeton sur son bloc de stats, elle ne peut pas encore agir. Placez un jeton sur son bloc de stats et decrivez ce qu'elle prepare. Quand vous mettez en avant et qu'elle a un jeton, retirez le jeton et elle peut agir.",
        },
        {
          nom: "Forme acide",
          tag: "passive",
          texte:
            "Quand la Gelée reussit une attaque, la cible doit marquer un emplacement d'Armure sans en recevoir les benefices (elle peut toujours utiliser l'armure pour reduire les degats). Si elle ne peut pas marquer de emplacement d'Armure, elle doit marquer un PV supplementaire.",
        },
        {
          nom: "Envelopper",
          tag: "action",
          texte:
            "Faites une attaque standard contre une cible au Corps a corps. En cas de succes, la Gelée l'enveloppe et la cible doit marquer 2 Stress. La cible doit marquer un Stress supplementaire quand elle fait un Jet d'action. Si la Gelée subit des degats Grâves, la cible est liberee.",
        },
        {
          nom: "Scission",
          tag: "réaction",
          texte:
            "Quand la Gelée a 3 PB marques ou plus, vous pouvez depenser une Peur pour la diviser en deux Petites Gelées Rouges (sans PV ni Stress marques).Mettez  immédiatement mes deux en avant.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "viscosite-verte-petite",
      palier: 1,
      type: "Traqueur",
      categorie: "Vase",
      nom: "Viscosité verte (petite)",
      description:
        "Une petite masse mouvante d'une substance verte translucide.",
      motivation: "Ramper, se camoufler",
      difficulte: 14,
      seuilMineur: 4,
      seuilMajeur: null,
      blessure: 2,
      stress: 1,
      modAttaque: -1,
      attaqueStandard: "Appendice visquex : mêlée, 1d4+1 mag",
      experience: null,
      aptitudes: [
        {
          nom: "Forme acide",
          tag: "passive",
          texte:
            "Quand la Gelée reussit une attaque, la cible doit marquer un emplacement d'Armure sans en recevoir les benefices (elle peut toujours utiliser l'armure pour reduire les degats). Si elle ne peut pas marquer de emplacement d'Armure, elle doit marquer un PV supplementaire.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "zombie-costaud",
      palier: 1,
      type: "Cogneur",
      categorie: "Mort-vivant",
      nom: "Zombie Costaud",
      description:
        "Un cadavre musculeux, en colère, gonflé par la décomposition.",
      motivation: "Cogner, détruire, écrasser, lancer des débris",
      difficulte: 10,
      seuilMineur: 8,
      seuilMajeur: 15,
      blessure: 7,
      stress: 4,
      modAttaque: 4,
      attaqueStandard: "Coup : courte portée, 1d12+3 phy",
      experience: "Dégâts colatéraux +2, lancer +4",
      aptitudes: [
        {
          nom: "Lent",
          tag: "passive",
          texte:
            "Quand vous mettez le zombie en avant et qu'elle n'a pas de jeton sur son bloc de stats, elle ne peut pas encore agir. Placez un jeton sur son bloc de stats et decrivez ce qu'elle prepare. Quand vous mettez en avant et qu'elle a un jeton, retirez le jeton et elle peut agir.",
        },
        {
          nom: "Arracher",
          tag: "action",
          texte:
            "Faites une attaque standard avec Avantage contre une cible que le Zombie a Bloquée. En cas de succes, l'attaque inflige des degats directs.",
        },
        {
          nom: "Déchirer",
          tag: "réaction",
          texte:
            "Quand le Zombie reussit une attaque standard, vous pouvez marquer un Stress pour temporairement Bloqué la cible et la forcer a marquer 2 Stress.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "zombie-mastodonte-rapiece",
      palier: 1,
      type: "Solo",
      categorie: "Mort-vivant",
      nom: "Zombie mastodonte rapiécé",
      description:
        "Un immense agglomérat de cadavre qui se déplace a l'unisson avec des brais aussi gros qu'un torse humain et des poings aussi large qu'un halfelin adulte.",
      motivation: "absorber des cadavre, être affamé, flageller, terrifier",
      difficulte: 13,
      seuilMineur: 8,
      seuilMajeur: 15,
      blessure: 10,
      stress: 3,
      modAttaque: 4,
      attaqueStandard: "Trops de bras : très courte, 1d20 phy",
      experience: "intimidation +2, déchirer +2",
      aptitudes: [
        {
          nom: "Destruccible",
          tag: "passive",
          texte:
            "Quand le Zombie subit des degats Majeurs ou superieurs, il marque un PB supplementaire.",
        },
        {
          nom: "Agiter des bras",
          tag: "passive",
          texte:
            "Quand le Zombie fait une attaque standard, il peut attaquer toutes les cibles à très courte portée.",
        },
        {
          nom: "Un autre dans le tas",
          tag: "action",
          texte:
            "Quand le Zombie est à très court portée d'un cadavre, il peut l'incorporer a lui-meme, effacant un PB et un Stress.",
        },
        {
          nom: "Hurlement tourmentés",
          tag: "action",
          texte:
            "Marquez un Stress pour forcer tous les PJ à longue portée a faire un Jet de reaction de Presence (13). Les cibles qui echouent perdent un Espoir et vous gagnez une Peur pour chacune. Les cibles qui reussissent doivent marquer un Stress.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "zombie-pourrissant",
      palier: 1,
      type: "Sbire",
      categorie: "Mort-vivant",
      nom: "Zombie pourrissant",
      description:
        "Un corps en décomposiito qui s'approche de sa proie en titubnat.",
      motivation: "Encercler, être affamé, manger de la chair, mutiler",
      difficulte: 8,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: -3,
      attaqueStandard: "Morsure : mêlée, 2 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (3)",
          tag: "passive",
          texte:
            "Le Zombie est vaincu quand il subit le moindre degat. Pour chaque 3 degats qu'un PJ inflige au Zombie, vainquez un Sbire supplementaire a portee que l'attaque toucherait.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Depensez une Peur pour choisir une cible et la mettre en avant toute les sbiresà courte portée. Ces Sbires se deplacent au Corps a corps de la cible et font un jet d'attaque partage. En cas de succes, ils infligent 2 degats physiques chacun. Combinez ces degats.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "zombie-trainant",
      palier: 1,
      type: "Standard",
      categorie: "Mort-vivant",
      nom: "Zombie traînant",
      description:
        "Un cadavre animé qui se déplace en titubant, poussé pas sa seule faim.",
      motivation: "Dévorer, être affamé, lacérer la chair submerger l'ennemi",
      difficulte: 10,
      seuilMineur: 4,
      seuilMajeur: 6,
      blessure: 4,
      stress: 1,
      modAttaque: 0,
      attaqueStandard: "Morsure : mêlée, 1d6+1 phy phy",
      experience: null,
      aptitudes: [
        {
          nom: "Trop à gérer",
          tag: "passive",
          texte:
            "Quand le Zombie est au Corps a corps d'une creature et qu'au moins un autre Zombie est courte portée, toutes les attaques contre cette creature ont l'Avantage.",
        },
        {
          nom: "Horrifiant",
          tag: "passive",
          texte:
            "Les cibles qui marquent des PB suite aux attaques du Zombie doivent aussi marquer un Stress.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "adepte-du-culte",
      palier: 2,
      type: "Soutien",
      categorie: "Culte",
      nom: "Adepte du culte",
      description: "Un mage expérimenté brandissant ombre et peur.",
      motivation:
        "Découvrir des connaissance, entraver ses ennemis, s'attire les donnes grâce.",
      difficulte: 14,
      seuilMineur: 9,
      seuilMajeur: 18,
      blessure: 4,
      stress: 6,
      modAttaque: 2,
      attaqueStandard: "Bâton couvert de runes : Longue, 2d4+3 mag",
      experience: "Savoir déchu +2, Rituels +2",
      aptitudes: [
        {
          nom: "Explosion affaiblissante",
          tag: "action",
          texte:
            "Dépensez une peur pour lancer une attaque standard contre une cible à portée. En cas de succès, la cible doit marquer un stress.",
        },
        {
          nom: "Linceul des déchus",
          tag: "action",
          texte:
            "Marquez une stress pour envelopper un allié à courte portée dans un linceul de protection jusqu'à ce que l'Adepte marque son dernier PB. Lorsqu'elle est protégée, la cible est résitante à tous les dégâts.",
        },
        {
          nom: "feres ténébreux",
          tag: "action",
          texte:
            "Dépensez une peur et choisissez un point à Longue portée. Toutes les cibles situées à proximité de ce point sont Bloquée dans des chaînes de fumerolles jusqu'à ce qu'elles se libèrent avec un jet de force ou un d'Instinct réussi. Une cible bloquée ainsi doit dépenser un espoir pour faire un jet d'action.",
        },
        {
          nom: "La peur comme carburant",
          tag: "réaction",
          texte:
            "Deux fois par scéne, lorsque'un PJ obtient un échec avec peur, efface un Stresss.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "aigle-geant",
      palier: 2,
      type: "Traqueur",
      categorie: "Bête",
      nom: "Aigle géant",
      description: "Un oiseau de proie géant aux serres tachées de sang.",
      motivation: "Chasser des proies, frapper avec précision, rester mobile",
      difficulte: 14,
      seuilMineur: 8,
      seuilMajeur: 19,
      blessure: 4,
      stress: 4,
      modAttaque: 1,
      attaqueStandard: "Serre et bac: très courte portée, 2d6+3 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Volant",
          tag: "passive",
          texte:
            "Tant qu'ils volent, la créature ont un bonus de +3 a leur Difficulte.",
        },
        {
          nom: "Piqué mortel",
          tag: "action",
          texte:
            "Marquez un Stress pour attaquer une cible a portee Loin. Sur un succes, infligez 2d10+2 degats physiques et renversez la cible, la rendant Vulnerable jusqu'a sa prochaine action.",
        },
        {
          nom: "Décollage",
          tag: "action",
          texte:
            "Effectuez une attaque contre une cible à très courte portée. Sur un succes, infligez 2d4+3 degats physiques et la cible doit reussir un Jet de reaction d'Agilite ou devenir temporairement Entravee dans les serres massives de l'Aigle. Si la cible est Entravee, l'Aigle s'envole immediatement a portee Tres Loin au-dessus du champ de bataille en la tenant.",
        },
        {
          nom: "Chute mortelle",
          tag: "action",
          texte: null,
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "anguilles-electrique-2-pb",
      palier: 2,
      type: "Horde",
      categorie: "Bête",
      nom: "Anguilles électrique (2/PB)",
      description: "Une nuée d'anguilles qui encercleny et électrocutent",
      motivation:
        "Déchirer, électrocuters ses proie, éviter les grand prédateur",
      difficulte: 14,
      seuilMineur: 10,
      seuilMajeur: 20,
      blessure: 5,
      stress: 3,
      modAttaque: 0,
      attaqueStandard: "Morsure électrique : mêlée, 2d6+4 phy",
      experience: null,
      aptitudes: [],
    },
    {
      source: "Livre de règle (2026)",
      id: "apprenti-assasin",
      palier: 2,
      type: "Sbire",
      categorie: "Assassin",
      nom: "Apprenti assasin",
      description: "Un jeune apprenti qui a hâte de faire ses preuves.",
      motivation: "Agi dangereusement, faire ses preuves, frimer, reste mobile",
      difficulte: 13,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: -1,
      attaqueStandard: "Dague de lancer : très court, 4 phy",
      experience: "intrusion +2",
      aptitudes: [
        {
          nom: "Sbire (6)",
          tag: "passive",
          texte:
            "La créature est vaincu lorsqu'il subit des dégâts. Pour chaque tranche 6 dégâts, les PJ  élimine un sibre supplémentaire à portée.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Depensez une Peur pour choisir une cible et la mettre en avant toute les sbiresà courte portée. Ces Sbires se deplacent au Corps a corps de la cible et font un jet d'attaque partage. En cas de succes, ils infligent 4 degats physiques chacun. Combinez ces degats.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "archer-fantome",
      palier: 2,
      type: "Distant",
      categorie: "Mort-vivant",
      nom: "Archer fantôme",
      description:
        "Un combattant fantomatique armé d'un arc éthéré , incapable de trouver la paix tant que ce qu'il protège est vulnérable.",
      motivation:
        "Rester loin de la mêlée, revivre desvielles batailles, traverser les objet solides",
      difficulte: 13,
      seuilMineur: 6,
      seuilMajeur: 14,
      blessure: 3,
      stress: 3,
      modAttaque: 3,
      attaqueStandard: "Arc long :  longue, 2d10+2 phy",
      experience: "Connaissance antique +2",
      aptitudes: [
        {
          nom: "Fantôme",
          tag: "passive",
          texte:
            "les fantôme a une résistance aux dommages physiques. Marquez un stress pour vous déplacer jusqu'à une portée proche à travers des objets solides.",
        },
        {
          nom: "Choisis ta cible",
          tag: "action",
          texte:
            "Dépensez une Peur pour lancer une attaque contre une cible à très longue portée contre un PJ qui se trouve a très courte portée d'au moins deux autres PJ. En cas de succès, la cible subit 2d8+12 dégâts physiques.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "assassin-empoisonneur",
      palier: 2,
      type: "Traqueur",
      categorie: "Assassin",
      nom: "Assassin empoisonneur",
      description:
        "Une crapule rusée aussi douée pour les embuscade que pour les poisons.",
      motivation:
        "Anticiper, se faire payer, souiller l'eau et la nouriture, tuer",
      difficulte: 14,
      seuilMineur: 8,
      seuilMajeur: 16,
      blessure: 4,
      stress: 4,
      modAttaque: 3,
      attaqueStandard: "Dague de jet empoisonnée : courte, 2d8+1phy",
      experience: "intrusion +2",
      aptitudes: [
        {
          nom: "Venin de grincedent",
          tag: "passive",
          texte:
            "Les cibles qui Marquent des PB suite aux attaques de l'Assassin sont Vulnerables jusqu'a ce qu'elles Effacent un PB.",
        },
        {
          nom: "Sorti de nulle part",
          tag: "passive",
          texte: "L'Assassin a l'Avantage sur ses attaques s'il est Cache.",
        },
        {
          nom: "Fumigation",
          tag: "action",
          texte:
            "Lache une bombe fumigene qui remplit l'air à courte portée s de fumee, désoriente  toutes les cibles dans cette zone. Les cibles désoriente ont le Desavantage sur leur prochain Jet d'action, puis l'etat est Efface.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "baron-marchand",
      palier: 2,
      type: "Social",
      categorie: "Royaume",
      nom: "Baron marchand",
      description: "Un marchand accompli à la tête de grandes opérations.",
      motivation:
        "Abuser de son pouvoir, mobiliser des serviteurs, rassembler des ressources",
      difficulte: 15,
      seuilMineur: 9,
      seuilMajeur: 19,
      blessure: 5,
      stress: 3,
      modAttaque: -2,
      attaqueStandard: "Rapière : mêlée, 1d6+2 phy",
      experience: "Noblesse +2, commerce +2",
      aptitudes: [
        {
          nom: "Tout le monde a un pris",
          tag: "action",
          texte:
            "Depensez une Peur pour proposer a une cible un marche dangereux en echange de quelque chose qu'elle veut ou dont elle a besoin. Si utilisee sur un PJ, il doit effectuer un Jet de reaction de Presence (17). Sur un echec, il doit Marquer 2 Stress ou accepter le marche.",
        },
        {
          nom: "Le meilleur tas de muscle sur le marché",
          tag: "action",
          texte:
            "Une fois par Scene, Marquez un Stress pour invoquer 1d4+1 adversaires de Palier 1, qui apparaissent à longue portée, pour faire appliquer la volonte du Baron.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "boite-de-combat",
      palier: 2,
      type: "Solo",
      categorie: "Artificielle",
      nom: "Boîte de combat",
      description:
        "Une créature artificielle cubique, avec une rune diférente sur chacune de ses face.",
      motivation:
        "Attendre déguisé, changer de tactique piètiner ses adversaires.",
      difficulte: 15,
      seuilMineur: 10,
      seuilMajeur: 20,
      blessure: 8,
      stress: 6,
      modAttaque: 2,
      attaqueStandard: "Coup : mêlée 2d6+3 phy",
      experience: "Camouflage +2",
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "La Créature peut être mis en avant jusqu'à 2 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "Tactique aléatoire",
          tag: "action",
          texte:
            "Marquez un Stress et lancez un d6. La Boite utilise le mouvement correspondant : 1. Rayon de Mana : la Boite tire un rayon brulant. Effectuez une attaque contre une cible à longue portée. Sur un succes, infligez 2d10+2 degats magiques. 2. Jets de Flammes : la Boite s'envole en tournoyant et libere des jets de flammes. Effectuez une attaque contre toutes les cibles à portée courte. Les cibles contre lesquelles la Boite reussit subissent 2d8 degats physiques. 3. Pietinement : la Boite fonce dans tous les sens. Effectuez une attaque contre tous les PJ a courte portée. Les cibles contre lesquelles la Boite reussit subissent 1d6+5 degats physiques et sont Vulnerables jusqu'a leur prochain jet avec Espoir. 4. Gaz Electrisant : la Boite projette un gaz argente crepitant d'eclairs. Toutes les ciblesà courte portée doivent reussir un Jet de reaction de Finesse ou Marquer 3 Stress. 5. Claque Etourdissante : la Boite bondit et ses faces claquent, creant une petite onde de choc. Toutes les ciblesà courte portée doivent reussir un Jet de reaction de Force ou devenir Vulnerables jusqu'a la defaite du cube. 6. Gemissement Psionique : la Boite libere une nuee d'abeilles mecaniques dont le bourdonnement agresse les esprits. Toutes les cibles à courte portée doivent reussir un Jet de reaction de Presence ou subir 2d4",
        },
        {
          nom: "Surcharge",
          tag: "réaction",
          texte:
            "Avant de lancer les degats pour l'attaque de la Boite, vous pouvez Marquer un Stress pour ajouter un d6 au jet de degats. De plus, vous gagnez une Peur.",
        },
        {
          nom: "Tremblement mortel",
          tag: "réaction",
          texte:
            "Lorsque la Boite Marque son dernier PB, la magie qui l'anime se rompt en une explosion de force. Toutes les cibles a courte portée doivent reussir un Jet de reaction d'Instinct ou subir 2d8+1 degats magiques.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "capitaine-fantome",
      palier: 2,
      type: "Meneur",
      categorie: "Mort-vivant",
      nom: "Capitaine fantôme",
      description:
        "Un commandant fantomatique qui mène ses troupes par-délà ,la mort.",
      motivation:
        "Rallier ses troupes, revivre des vieilles batailles, traverser les objets solides",
      difficulte: 16,
      seuilMineur: 13,
      seuilMajeur: 26,
      blessure: 6,
      stress: 4,
      modAttaque: 3,
      attaqueStandard: "Arc long :  longue, 2d10+3 phy",
      experience: "Connaissance antique +3",
      aptitudes: [
        {
          nom: "Fantôme",
          tag: "passive",
          texte:
            "les fantôme a une résistance aux dommages physiques. Marquez un stress pour vous déplacer jusqu'à une portée proche à travers des objets solides.",
        },
        {
          nom: "Bataille sans fin",
          tag: "action",
          texte:
            "Dépensez 2 Peur pour revenir jusqu'à 1d4+1 alliés Spectraux vaincus à la bataille aux points où ils sont apparus pour la première fois (sans PB ni Stress marqués).",
        },
        {
          nom: "Tenir bon",
          tag: "réaction",
          texte:
            "Lorsque les alliés spectraux du capitaine sont obligés de faire un jet de réaction, vous pouvez marquer un stress pour donner à ces alliés un bonus de +2 au jet.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "chasseur-des-glaces",
      palier: 2,
      type: "Distant",
      categorie: "Guerrier",
      nom: "Chasseur des glaces",
      description:
        "Un survivaliste qui parcourt les étendues gelées en quête d'un dangereux gibier.",
      motivation: "Chasser, presévérer, pister, sauver",
      difficulte: 13,
      seuilMineur: 7,
      seuilMajeur: 14,
      blessure: 5,
      stress: 4,
      modAttaque: 3,
      attaqueStandard: "Arc long :  longue, 2d12+6 phy",
      experience: "Se repérer +2, survivaliste+3",
      aptitudes: [
        {
          nom: "Vise stable",
          tag: "passive",
          texte:
            "Cochez un stress pour donner un chasseur un avantage au prochaine attaque.",
        },
        {
          nom: "Piège de cécité des neiges",
          tag: "action",
          texte:
            "Dépenser une peur pour viser un groupe à courte portée. toutes les cible doivent réussir un jet de réaction agilité ou être prise au piège, ce qui les rend vulnérable jusqu'à ce libérent en réussisant un jet de force ou de finesse (14). vous gagner une peur lorsqu'une cible prise au piège fait un jet action.",
        },
        {
          nom: "A couvert",
          tag: "réaction",
          texte:
            "Cochez un stress pour imposer un déavantagee à  une attaque effectuée contre le chasseur. si elle est tout de même couronnée de succés, réduisez la gravité des dégâts d'un seuil.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "chasseur-redoutable",
      palier: 2,
      type: "Meneur",
      categorie: "Mort-vivant",
      nom: "Chasseur redoutable",
      description:
        "Un mort-vivant vêtu d'un manteau épais, avec des yeux aux aguets et un comportement aussi décontracté que cruel.",
      motivation: "Chasser, dévorer, pister",
      difficulte: 16,
      seuilMineur: 15,
      seuilMajeur: 27,
      blessure: 6,
      stress: 4,
      modAttaque: 5,
      attaqueStandard: "Déchirer la chair : trés courte; 2d12+1 phy",
      experience: "limier +3",
      aptitudes: [
        {
          nom: "Terrifiant",
          tag: "passive",
          texte:
            "Quand la créature reussit une attaque, tous les PJ à porter très courte perdent un Espoir et vous gagnez une Peur.",
        },
        {
          nom: "Etreinte mortelle",
          tag: "action",
          texte:
            "Depensez une Peur pour maudire une cible a très courte portée d'une étreinte Mortelle necrotique jusqu'a la fin de la Scene. Les attaques du Chasseur contre une cible sous étreinte Mortelle infligent des degats directs. Le Chasseur ne peut maintenir qu'une seule étreinte Mortelle a la fois.",
        },
        {
          nom: "Mort inéluctable",
          tag: "action",
          texte:
            "Marquez un Stress pour mettre en avant 1d4 allies. Les attaques qu'ils effectuent pendant cette mise en avant infligent des degats reduits de moitie.",
        },
        {
          nom: "Saccager",
          tag: "réaction",
          texte:
            "Compte a rebours (Boucle 1d6). \nLorsque le Chasseur est mis en avant pour la premiere fois, activez le Compte a rebours. Lorsqu'il se declenche, deplacez le Chasseur en ligne droite vers un point à longue portée et effectuez une attaque contre toutes les cibles sur son chemin. Les cibles contre lesquelles le Chasseur reussit subissent 2d8+2 degats physiques.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "chevalier-du-royaume",
      palier: 2,
      type: "Meneur",
      categorie: "Millitaire",
      nom: "Chevalier du royaume",
      description:
        "Un soldat décoré revêtu d'une armure lourde et monté sur un puissant destrier.",
      motivation: "Chercher la gloire, montrer sa dominaiton, renverser",
      difficulte: 15,
      seuilMineur: 13,
      seuilMajeur: 26,
      blessure: 6,
      stress: 4,
      modAttaque: 4,
      attaqueStandard: "épée longue : mêlée, 2d10+4 phy",
      experience: "Connaissance antiques +3, haute société +2, tactique +2",
      aptitudes: [
        {
          nom: "Chevalier",
          tag: "passive",
          texte:
            "Tant que le Chevalier est sur une monture, il gagne un bonus de +2 a sa Difficulte. Lorsqu'il subit des degats grave, il est desarconne et perd ce bonus jusqu'a sa prochaine mis en avant.",
        },
        {
          nom: "Armure lourde",
          tag: "passive",
          texte:
            "Lorsque le Chevalier subit des degats physiques, reduisez-les de 3.",
        },
        {
          nom: "Charge de cavalerie",
          tag: "action",
          texte:
            "Si le Chevalier est monte, deplacez-le jusqu'à longue portée et effectuez une attaque standard contre une cible. Sur un succes, infligez 2d8+4 degats physiques et la cible doit Marquer un Stress.",
        },
        {
          nom: "Pour le roaume !",
          tag: "action",
          texte:
            "Marquez un Stress pour mettre en avant 1d4+1 allies. Les attaques qu'ils effectuent pendant cette mis en avant infligent des degats reduits de moitie.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "conscrit",
      palier: 2,
      type: "Sbire",
      categorie: "Millitaire",
      nom: "Conscrit",
      description: "Un civil mal formé, entraîne dans la guerre",
      motivation: "Se liguer, suivre des ordres, survivre",
      difficulte: 12,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: 0,
      attaqueStandard: "Lance : très courte, 6 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (6)",
          tag: "passive",
          texte:
            "La créature est vaincu lorsqu'il subit des dégâts. Pour chaque tranche 6 dégâts, les PJ  élimine un sibre supplémentaire à portée.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Depensez une Peur pour choisir une cible et la mettre en avant toute les sbiresà courte portée. Ces Sbires se deplacent au Corps a corps de la cible et font un jet d'attaque partage. En cas de succes, ils infligent 6 degats physiques chacun. Combinez ces degats.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "conseiler-royale",
      palier: 2,
      type: "Social",
      categorie: "Royaume",
      nom: "Conseiler royale",
      description:
        "Un courtisan de haut rang, avec l'oreille de la noblesse locale.",
      motivation: "Comploter, fabriquer des preuves, s'attirer de bonne grâces",
      difficulte: 14,
      seuilMineur: 8,
      seuilMajeur: 15,
      blessure: 3,
      stress: 3,
      modAttaque: -3,
      attaqueStandard: "Baguette : longue, 1d4+3 phy",
      experience: "Administration +3, courtisant +3",
      aptitudes: [
        {
          nom: "Réplique dévastatrice",
          tag: "passive",
          texte:
            "Un PJ qui obtient moins de 17 sur un Jet d'action ciblant le Conseiller doit Marquer un Stress.",
        },
        {
          nom: "Prêter l'oreille",
          tag: "action",
          texte:
            "Marquez un Stress pour influencer un PNJ au Corps a corps avec des mots murmures. L'opinion de la cible sur un sujet se rapproche de la preference du Conseiller, sauf si cela s'oppose directement aux motivations de la cible.",
        },
        {
          nom: "Bouc émissaire",
          tag: "action",
          texte:
            "Depensez une Peur pour convaincre une foule ou un individu notable qu'une personne ou un groupe est responsable d'un probleme les affectant. La cible devient hostile envers le bouc emissaire jusqu'a ce qu'elle soit convaincue de son innocence par un Jet de Presence reussi (17).",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "courtisane",
      palier: 2,
      type: "Social",
      categorie: "Royaume",
      nom: "Courtisane",
      description: "Une manipulatrice accomplie, maîtresse des art sociaux.",
      motivation: "manoeuvre, obtenir des protecteurs, séduire",
      difficulte: 13,
      seuilMineur: 7,
      seuilMajeur: 13,
      blessure: 3,
      stress: 4,
      modAttaque: -3,
      attaqueStandard: "Dague : mêlée, 1d4+3 phy",
      experience: "manipulation +3, mondaine +3",
      aptitudes: [
        {
          nom: "Regard foudroyant",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ à courte portée effectue un Jet de Presence, vous pouvez Marquer un Stress pour lancer un regard vers la cible. Sur un echec de la cible, elle doit Marquer 2 Stress et est Vulnerable jusqu'a la fin de la Scene ou jusqu'a ce qu'elle reussisse une action sociale contre la Courtisane. Sur un succes de la cible, elle doit Marquer un Stress.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "crane-du-chaos",
      palier: 2,
      type: "Distant",
      categorie: "Mort-vivant",
      nom: "Crâne du chaos",
      description: "Un crâne flottant animé par une magie scintillante",
      motivation: "dévorer la magie, ricaner, servir sont créateur",
      difficulte: 15,
      seuilMineur: 8,
      seuilMajeur: 16,
      blessure: 5,
      stress: 4,
      modAttaque: 2,
      attaqueStandard: "Explosion d'énergie : courte, 2d8+3 mag",
      experience: null,
      aptitudes: [
        {
          nom: "lévitation",
          tag: "passive",
          texte:
            "Le Crane levite a plusieurs dizaines de centimetres du sol et ne peut pas etre Bloqué.",
        },
        {
          nom: "Sigil de protection",
          tag: "passive",
          texte: "Le Crane est resistant aux degats magiques.",
        },
        {
          nom: "Explosion magique",
          tag: "action",
          texte:
            "Marquez un Stress pour effectuer une attaque contre toutes les cibles à courte porté. Les cibles contre lesquelles le Crane reussit subissent 2d6+4 degats magiques.",
        },
        {
          nom: "Siphon magique",
          tag: "action",
          texte:
            "Depensez une Peur pour effectuer une attaque contre un PJ possedant un trait de Lancer de Sorts à très courte portée. Sur un succes, la cible Marque 1d4 Stress et le Crane Efface autant de Stress. De plus, sur un succes, le Crane peut immediatement etre remis en en avant.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "croc-du-culte",
      palier: 2,
      type: "Traqueur",
      categorie: "Culte",
      nom: "Croc du culte",
      description: "Un tueur professionnel devenu fanatique.",
      motivation:
        "Capturer des sacrifices, isoler sa proe, monter dans la hiérarchie",
      difficulte: 15,
      seuilMineur: 9,
      seuilMajeur: 17,
      blessure: 4,
      stress: 4,
      modAttaque: 2,
      attaqueStandard: "Long couteau : mêlée, 2d8+4 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Etreinte de l'ombre",
          tag: "passive",
          texte:
            "Le Croc peut escalader et marcher sur des surfaces verticales. Marquez un Stress pour se deplacer d'une ombre a une autre à long portée.",
        },
        {
          nom: "Emporter le  retardataire",
          tag: "action",
          texte:
            "Marquez un Stress pour forcer une cible au Corps a corps a effectuer un Jet de reaction d'Instinct. Sur un echec, la cible doit Marquer 2 Stress et est teleportee avec le Croc vers une ombre à longue portée, la rendant temporairement Vulnerable. Sur un succes, la cible doit Marquer un Stress.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "escadron-d-archers-2-pb",
      palier: 2,
      type: "Horde",
      categorie: "Millitaire",
      nom: "Escadron d'archers (2/PB)",
      description:
        "un groupe d'archers professionnels, armés de trés grands arcs.",
      motivation: "Se serrer les coudes, survivre, tirer par salve",
      difficulte: 13,
      seuilMineur: 8,
      seuilMajeur: 16,
      blessure: 4,
      stress: 3,
      modAttaque: 0,
      attaqueStandard: "Arc long :  longue, 2d6+3 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Horde (1d6+3)",
          tag: "passive",
          texte:
            "Lorsque les ronces ont marqué la moitié ou plus de leurs PB, leur attaque standard inflige à la place 1d6+3 dégâts physiques.",
        },
        {
          nom: "Volée concentrée",
          tag: "action",
          texte:
            "Dépensez une peur pour cibler un point à longue portée. Effectuez une attaque avec avantage contre toutes les cibles situées à proximité de ce point. Cibles que l'escadron réussit contre la prise de dégâts physiques 1d10+4.",
        },
        {
          nom: "Tir d'interdiction",
          tag: "action",
          texte:
            "Marquez un stress pour cibler un point à longue portée. Jusqu'au prochain jet avec la peur, une créature qui se déplace à courte portée de ce point doit effectuer un jets en réaction d'agilité. En cas de échec, ils subissent 2d6+3 dégâts physiques. En cas de succès, ils subissent la moitié des dégâts.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "espion",
      palier: 2,
      type: "Social",
      categorie: "Royaume",
      nom: "Espion",
      description:
        "Un agent d'espionnage talenteux, particulièrement dou pour se trouver au bout endroit pour entendre des secret.",
      motivation:
        "Déguiser les apparances, laisser traîner ses oreilles, trancher et courir",
      difficulte: 15,
      seuilMineur: 8,
      seuilMajeur: 17,
      blessure: 4,
      stress: 3,
      modAttaque: -2,
      attaqueStandard: "Dague : mêlée, 2d6+3 phy",
      experience: "espionnage +3",
      aptitudes: [
        {
          nom: "Rassembler des secret",
          tag: "action",
          texte:
            "dépenser une peur pour décrire comment l'espion connaît un secret sur un PJ dans la scène.",
        },
        {
          nom: "Petit souris",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ ou un groupe discute de quelque chose de sensible, vous pouvez marquer un stress pour révéler que l'espion est présent dans la scène et l'observer. Si l'Espion s'échappe des lieux pour rapporter ses découvertes, vous gagnez 1d4 Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "experience-ratee",
      palier: 2,
      type: "Standard",
      categorie: "Mort-vivant",
      nom: "Expérience ratée",
      description:
        "Une espérience nécromantique ratée à présent déformer et disgracieuse",
      motivation: "Chasser, dévorer, pister",
      difficulte: 13,
      seuilMineur: 12,
      seuilMajeur: 23,
      blessure: 3,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Morsure et griffes : mêlée, 2d6+5 phy",
      experience: "Copieur +3",
      aptitudes: [
        {
          nom: "Vigeur difforme",
          tag: "passive",
          texte: "L'Experience est resistante aux degats physiques.",
        },
        {
          nom: "Submerger",
          tag: "passive",
          texte:
            "Quand la créature attaque une cible à très courte portée d'autre adversaire, l'Experience inflige des degats doubles.",
        },
        {
          nom: "Se jeter maladroitement en avant",
          tag: "action",
          texte:
            "Marquez un Stress pour mettre l'Experience en avant au lieu de depenser une Peur lors d'un acte de Mj suplémentaire.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "gardien-des-secrets",
      palier: 2,
      type: "Meneur",
      categorie: "Culte",
      nom: "Gardien des secrets",
      description:
        "Un chef clandestin avec un liens direct avec les dieux déchus.",
      motivation:
        "Accumuler un grand pouvoir, prendre le contrôle, tisser des intrigues",
      difficulte: 16,
      seuilMineur: 13,
      seuilMajeur: 26,
      blessure: 7,
      stress: 4,
      modAttaque: 3,
      attaqueStandard: "Bâton gravé de symbole : longue, 2d12 mag",
      experience: "Coercition +2, connaissances des déchus +2",
      aptitudes: [
        {
          nom: "Saisir l'occasion",
          tag: "action",
          texte:
            "Depensez 2 Peur pour mettre en avant 1d4 allies. Les attaques qu'ils effectuent pendant cette mise en avant infligent des degats reduits de moitie.",
        },
        {
          nom: "La volonté du maître",
          tag: "réaction",
          texte:
            "Lorsque vous mettez en avant un allie a portee Loin, Marquez un Stress pour gagner une Peur.",
        },
        {
          nom: "Rituel d'invocation",
          tag: "réaction",
          texte:
            "Compte a rebours (6). Lorsque le Gardien du Secret est mis en avant pour la premiere fois, activez le Compte a rebours. Lorsqu'il Marque des PB, reduisez ce Compte a rebours du nombre de PB Marques. Lorsqu'il se déclenche, invoquez un Demon Mineur qui apparait à courte portée.",
        },
        {
          nom: "Molosses déchus",
          tag: "réaction",
          texte:
            "Une fois par Scene, lorsque le Gardien du Secret Marque 2 PB ou plus, vous pouvez Marquer un Stress pour invoquer une Meute de Molosses Demoniaques, qui apparait à courte portée et est immediatement mise en avant.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "gardien-fantome",
      palier: 2,
      type: "Standard",
      categorie: "Mort-vivant",
      nom: "Gardien fantôme",
      description:
        "Un combatant fantomatique qui se bat à la lance et l'épée, prisonnier de son devoir.",
      motivation:
        "protèger le trésor, revivre de vieilles batailles, traver les objets solides",
      difficulte: 15,
      seuilMineur: 7,
      seuilMajeur: 15,
      blessure: 4,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Lance : très courte, 2d8+1 phy",
      experience: "Connaissance antique +2",
      aptitudes: [
        {
          nom: "Fantôme",
          tag: "passive",
          texte:
            "les fantôme a une résistance aux dommages physiques. Marquez un stress pour vous déplacer jusqu'à une portée proche à travers des objets solides.",
        },
        {
          nom: "Lame funébre",
          tag: "action",
          texte:
            "Dépensez une peur pour attaquer une cible à très courte portée. En cas de succès, infligez 2d10+6 dégâts physiques et la cible doit marquer un Stress.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "geant-bagarreur",
      palier: 2,
      type: "Cogneur",
      categorie: "Géant",
      nom: "Géant bagarreur",
      description:
        "Un géant particulièrement musclé qui manie un marteau plus grand qu'un humain.",
      motivation: "Cogner, gagner sa vie, renverser, submerger",
      difficulte: 12,
      seuilMineur: 14,
      seuilMajeur: 18,
      blessure: 7,
      stress: 4,
      modAttaque: 2,
      attaqueStandard: "Marteau de guerre : trés courte, 2d12+3 phy",
      experience: "Intrusion +2",
      aptitudes: [
        {
          nom: "Coup de bélier",
          tag: "action",
          texte:
            "Marquez un Stress pour faire charger le Bagarreur contre un objet inanime à courte portée qu'il pourrait raisonnablement fracasser (comme un mur, une charrette ou un etal de marche) et le detruire. Toutes les cibles à très courte porée de l'objet doivent reussir un Jet de reaction d'Agilite ou subir 2d4+3 degats physiques des éclats.",
        },
        {
          nom: "Sanglante représailles",
          tag: "réaction",
          texte:
            "Lorsque le Bagarreur Marque 2 PB ou plus suite a une attaque à très courte portée, vous pouvez effectuer une attaque standard contre l'attaquant. Sur un succes, le Bagarreur inflige 2d6+15 degats physiques au lieu de ses degats standard.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "geant-contrefait",
      palier: 2,
      type: "Solo",
      categorie: "Géant",
      nom: "Géant contrefait",
      description:
        "Un Humanoïde géant fait de métal tordu et de char fondue fussionnés en une masse impie.",
      motivation:
        "Collectionner des secret, déchire la réalité, defaire le destin",
      difficulte: 15,
      seuilMineur: 16,
      seuilMajeur: 26,
      blessure: 10,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Menbre agité : courte, 2d12+4 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Contemplez la fin",
          tag: "passive",
          texte:
            "Un pj désireux de faire un jet d'action affectant le géant doit auparavant faire un jet de réaction de Savoir. Sur un échec, il perd un Espoir. Sur un succès, il est définitivement immunisé contre cette aptitude.",
        },
        {
          nom: "Hurler dans le vide",
          tag: "action",
          texte:
            "dépenser une peur pour pousser un hurlement psychique. Toutes les cibles à courte portée doivent  réussir u jet de réaction  de Présence ou subir 3d10 dégâts magique directs et cocher un stress.",
        },
        {
          nom: "Brisesprit",
          tag: "action",
          texte:
            "Effectuez uen attaque standard. Sur unsuccès cocher un stress pour ajouter un D8 au jet de dégâts. Si la cible coche des PB suite a cette attaque, elle subit un déavantage sur sont prochain jet d'action.",
        },
        {
          nom: "Frappe de la terreur",
          tag: "réaction",
          texte:
            "Compte a rebours (boucle de 1d4).\nActivet le compte a rebours lorsque le géant voit une cible hostile pour la première fois. il avance chaque fois qu'un PJ fait un jet avec peur. lorsqu'il arrive à terme, le géant effectue une attaque standard contre un maximun de trois cible à courte portée. cellees qu'il touche perdent un espoir.a",
        },
        {
          nom: "Rejet de la réalité",
          tag: "réaction",
          texte:
            "Quand une créature à longue portée du géant remporte un succès critique sur un jet d'action, le géant efface tous ses stress.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "geant-maitre-des-betes",
      palier: 2,
      type: "Meneur",
      categorie: "Géant",
      nom: "Géant maître des bêtes",
      description:
        "Un guerrier vêtu de cuir et armé d'un fouet et d'un énorme arc.",
      motivation:
        "Clouer au sol, commande, gagner sa vie, manoeuvrer, protéger ses conpagnons animaux",
      difficulte: 16,
      seuilMineur: 12,
      seuilMajeur: 24,
      blessure: 6,
      stress: 5,
      modAttaque: 2,
      attaqueStandard: "Arc long :  longue, 2d8+4 phy",
      experience: "Education des animaux +3",
      aptitudes: [
        {
          nom: "Deux pour un",
          tag: "passive",
          texte:
            "Lorsque le Maitre des Betes est mis en avant, vous pouvez aussi mettre en avant un adversaire animal de palier 1 actuellement sous son contrôle.",
        },
        {
          nom: "Frappe épingle",
          tag: "action",
          texte:
            "Effectuez une attaque standard contre une cible. Sur un succes, vous pouvez Marquer un Stress pour la clouer a une surface proche. La cible clouee est bloqué jusqu'a ce qu'elle se libere avec un Jet de Finesse ou de Force reussi.",
        },
        {
          nom: "Compagnon redoutable",
          tag: "action",
          texte:
            "Deux fois par Scene, invoquez un Ours, un Loup Sinitre ou un adversaire animal de palier 1 similaire sous le controle du Maitre des Bêtes. L'adversaire apparait à courte portée et est immediatement mis en avant.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "geant-recrue",
      palier: 2,
      type: "Sbire",
      categorie: "Géant",
      nom: "Géant recrue",
      description: "Un combatant géant portant l'armure de quelqu'un d'autre.",
      motivation: "Battre, gagner sa vie, submerger, terrifier",
      difficulte: 13,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 2,
      modAttaque: 1,
      attaqueStandard: "Marteau de guerre : trés courte, 5 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (7)",
          tag: "passive",
          texte:
            "La créature est vaincu lorsqu'il subit des dégâts. Pour chaque tranche 7 dégâts, les PJ  élimine un sibre supplémentaire à portée.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Depensez une Peur pour choisir une cible et la mettre en avant toute les sbiresà courte portée. Ces Sbires se deplacent au Corps a corps de la cible et font un jet d'attaque partage. En cas de succes, ils infligent 5 degats physiques chacun. Combinez ces degats.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "gorgone",
      palier: 2,
      type: "Solo",
      categorie: "Créature",
      nom: "Gorgone",
      description:
        "Une humanoïde écailleuse à tête de serpent armée d'un arc doré, enragée que l'on ait osé perturber sont quotidien paissible.",
      motivation:
        "Acculer, frapper et battre en retraite, pétrifier, se venger",
      difficulte: 15,
      seuilMineur: 13,
      seuilMajeur: 25,
      blessure: 9,
      stress: 3,
      modAttaque: 4,
      attaqueStandard: "Arc court brûlesoleil : longue 2d20+3 mag",
      experience: "Discrétion +3",
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "La Créature peut être mis en avant jusqu'à 2 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "Flèches brûlesoleil",
          tag: "passive",
          texte:
            "Lorsque la Gorgone reussit une attaque standard, la cible Brille jusqu'a la fin de la Scene et ne peut pas se cacher. Les jets d'attaque contre une cible Brillante ont l'Avantage.",
        },
        {
          nom: "Couronne de serpent",
          tag: "action",
          texte:
            "Effectuez un jet d'attaque contre une cible au Corps a corps en utilisant les serpents qui protége la Gorgone. Sur un succes, Marquez un Stress po,tress.",
        },
        {
          nom: "Regard pétrifiant",
          tag: "réaction",
          texte:
            "Lorsque la Gorgone subit des degats d'une attaque à courte portée, vous pouvez depenser une Peur pour forcer l'attaquant a effectuer un Jet de reaction d'Instinct. Sur un echec, il commence a se changer en pierre, Marquant un PB et declenchant un Compte a rebours de Petrification (4). Ce Compte a rebours avance chaque fois que la Gorgone subit une attaque. Lorsqu'il se declenche, la cible doit effectuer un acte de mort. Si la Gorgone est vaincue, tous les Comptes a rebours de petrification prennent fin.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "initie-du-culte",
      palier: 2,
      type: "Sbire",
      categorie: "Culte",
      nom: "Initié du culte",
      description:
        "Un fanatique au bas de l'échelle, vêtu de robe simple et avide de pouvoir.",
      motivation:
        "Cherche des connaissance interdites, gagner du pouvoir, suivre des ordres",
      difficulte: 13,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: 0,
      attaqueStandard: "Dague rituels : mêlée, 5 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (6)",
          tag: "passive",
          texte:
            "La créature est vaincu lorsqu'il subit des dégâts. Pour chaque tranche 6 dégâts, les PJ  élimine un sibre supplémentaire à portée.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Depensez une Peur pour choisir une cible et la mettre en avant toute les sbiresà courte portée. Ces Sbires se deplacent au Corps a corps de la cible et font un jet d'attaque partage. En cas de succes, ils infligent 5 degats physiques chacun. Combinez ces degats.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "magicien-de-guerre",
      palier: 2,
      type: "Distant",
      categorie: "Millitaire",
      nom: "Magicien de guerre",
      description:
        "Un mage endurci par les combats et formé à une magie destructrice.",
      motivation:
        "Briser les formations, développer de nouveau sort, gagner du pouvoir",
      difficulte: 16,
      seuilMineur: 11,
      seuilMajeur: 23,
      blessure: 5,
      stress: 6,
      modAttaque: 4,
      attaqueStandard: "Bâton : 2d10+4 mag",
      experience: "Connaissance magique +2, stratégie+2",
      aptitudes: [
        {
          nom: "Téléportation de combat",
          tag: "passive",
          texte:
            "Avant ou après avoir effectué une attaque standard, vous pouvez marquer un stress pour vous téléporter vers un emplacement à distance.",
        },
        {
          nom: "réinitialiser la sphére de protection",
          tag: "action",
          texte:
            "Marquez un stress pour rafraîchir la réaction du sorcier “sphère de garde”.",
        },
        {
          nom: "Eruption",
          tag: "action",
          texte:
            "Dépensez une peur et choisissez un point à portée lointaine. Une zone très proche autour de ce point entre en éruption sur un terrain infranchissable. Toutes les cibles situées dans cette zone doivent effectuer un rouleau de réaction d'agilité (14). Les cibles qui échouent subissent des dégâts physiques 2d10 et sont expulsées de la zone. Les cibles qui réussissent subissent la moitié des dégâts et ne sont pas déplacées.",
        },
        {
          nom: "Artillerie arcanique",
          tag: "action",
          texte:
            "Dépensez une peur pour déclencher une pluie précise d’explosions magiques. Toutes les cibles de la scène doivent effectuer un jet de réaction d'agilité. Les cibles qui échouent subissent des dégâts magiques 2d12. Les cibles qui réussissent subissent la moitié des dégâts.",
        },
        {
          nom: "Sphére de protection",
          tag: "réaction",
          texte:
            "Lorsque l'Assistant subit des dégâts suite à une attaque à courte portée, infligez des dégâts magiques 2d6 à l'attaquant. Cette réaction ne peut pas être utilisée à nouveau tant que l'assistant ne l'a pas actualisée avec son action “Actualiser la sphère de garde”.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "maitre-assassin",
      palier: 2,
      type: "Meneur",
      categorie: "Assassin",
      nom: "Maître assassin",
      description:
        "Un tueur chevronné à la voix menaçante et à la lame acérée.",
      motivation:
        "Prendre en embuscade, se préparer pour tout les scénarios, s'en sortir vivant, tuer",
      difficulte: 15,
      seuilMineur: 12,
      seuilMajeur: 25,
      blessure: 7,
      stress: 5,
      modAttaque: 5,
      attaqueStandard: "Dague dentelée : courte, 2d10+2 phy",
      experience: "Commandant +3, Introsion +3",
      aptitudes: [
        {
          nom: "Se qu'on ne voit pas venir",
          tag: "passive",
          texte: "L'Assassin inflige des degats directs tant qu'il est Cache.",
        },
        {
          nom: "Frapper a l'unisson",
          tag: "action",
          texte:
            "Marquez un Stress pour mettre en avant un nombre d'autres Assassins egal au Stress non Marque de l'Assassin.",
        },
        {
          nom: "Lame subtile",
          tag: "réaction",
          texte:
            "Lorsque l'Assassin reussit une attaque standard contre une cible Vulnerable, vous pouvez depenser une Peur pour infliger des degats grave au lieu des degats standard.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "meute-de-molosses-demoniaques-1-pb",
      palier: 2,
      type: "Horde",
      categorie: "Déchu",
      nom: "Meute de molosses démoniaques (1/PB)",
      description:
        "Des molosses contre nature dont les entrailles brillent d'un feu infernal.",
      motivation:
        "Dévorer de la chair, plaire à ses maîtres, provoquer la peur",
      difficulte: 15,
      seuilMineur: 11,
      seuilMajeur: 23,
      blessure: 6,
      stress: 3,
      modAttaque: 0,
      attaqueStandard: "Griffes et crocs : mêlée 2d8+2 phy",
      experience: "pistage olfactif +3",
      aptitudes: [
        {
          nom: "Horde (2d4+1)",
          tag: "passive",
          texte:
            "Lorsque la meute a marqué la moitié ou plus de leurs PB, leur attaque standard inflige à la place 2d4+1 dégâts physiques.",
        },
        {
          nom: "Hurlement de l'effroi",
          tag: "action",
          texte:
            "Marquez un Stress pour faire perdre un Espoir a toutes les cibles à très corute portée. Si une cible ne peut pas perdre d'Espoir, elle doit Marquer 2 Stress a la place.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "minotaure-demoliseur",
      palier: 2,
      type: "Cogneur",
      categorie: "Guerrier",
      nom: "Minotaure démoliseur",
      description:
        "Un hybride massif à tête de taureau avec un tempérament colérique.",
      motivation: "dévorer, encorner, poursuive, se repére, limites",
      difficulte: 16,
      seuilMineur: 14,
      seuilMajeur: 27,
      blessure: 7,
      stress: 5,
      modAttaque: 2,
      attaqueStandard: "Hache d'arme : très court, 2d8+5 phy",
      experience: "Sens de orientation +2",
      aptitudes: [
        {
          nom: "Montée en puissance",
          tag: "passive",
          texte:
            "vous devez dépenser une Peur pour mettre en lumière le Minotaure. Lorsqu'ils sont sous les projecteurs, ils peuvent lancer leur attaque standard contre toutes les cibles à portée",
        },
        {
          nom: "Charge de taureau",
          tag: "action",
          texte:
            "Marquez un stress pour charger à travers un groupe à courte portée et lancer une attaque contre toutes les cibles sur le chemin du Minotaure. Les cibles contre lesquelles le Minotaure réussit subissent 2d6+8 dégâts physiques et sont repoussées à très loin. Si une cible est projetée contre un objet solide ou une autre créature, elle subit 1d6 dégâts supplémentaires (combinez leurs dégâts).",
        },
        {
          nom: "Encorner",
          tag: "action",
          texte:
            "Lancez une attaque contre une cible à très courte portée, en déplaçant le Minotaure à portée de mêlée. En cas de succès, infligez 2d8 dégâts physiques directs.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "requin",
      palier: 2,
      type: "Cogneur",
      categorie: "Bête",
      nom: "Requin",
      description: "Un grand prédateur marin, toujours en mouvement.",
      motivation: "Attaquer les plus faibles, isoler sa proie, trouver le sang",
      difficulte: 14,
      seuilMineur: 14,
      seuilMajeur: 28,
      blessure: 7,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Mâchoires pleines de crocs : très courte, 2d12+1 phy",
      experience: "odorat +3",
      aptitudes: [
        {
          nom: "Terrifiant",
          tag: "passive",
          texte:
            "Quand la créature reussit une attaque, tous les PJ à porter très courte perdent un Espoir et vous gagnez une Peur.",
        },
        {
          nom: "Morsure déchiqueteuse",
          tag: "passive",
          texte:
            "Quand le Requin reussit une attaque, la cible doit Marquer un emplacement d'Armure sans en recevoir les benefices (elle peut toujours utiliser l'armure pour reduire les degats). Si elle ne peut pas Marquer d'emplacement d'Armure, elle doit Marquer un PB supplementaire.",
        },
        {
          nom: "Du sang dans l'eau",
          tag: "réaction",
          texte:
            "Quand une creature à courte portée du Requin Marque des PB suite a l'attaque d'une autre creature, vous pouvez Marquer un Stress pour mettre en avant le Requin, le deplacant au Corps a corps de la cible et effectuant une attaque standard.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "scintillewyrn",
      palier: 2,
      type: "Traqueur",
      categorie: "Draconien",
      nom: "Scintillewyrn",
      description:
        "Une vouivre aux écailles de glace semblables à des miroirs.",
      motivation:
        "Frapper et battre en retraire, hiberner, prendre en embuscade, se nourrir",
      difficulte: 14,
      seuilMineur: 9,
      seuilMajeur: 18,
      blessure: 5,
      stress: 4,
      modAttaque: 2,
      attaqueStandard: "Morsure : mêlée, 2d8+3 phy",
      experience: "Prédateur aérien +2, oeil acére +3",
      aptitudes: [
        {
          nom: "Vol artique",
          tag: "passive",
          texte:
            "En vol, le Scintillewyrn peut se déplacer jusqu'à longue portée.",
        },
        {
          nom: "Ecailles réfléchissantes",
          tag: "passive",
          texte:
            "Une créature qui n'est oas à très courte du Scintillewyrn a un déavantage sur ses jets d'attaque contre lui.",
        },
        {
          nom: "Griffe rapides",
          tag: "action",
          texte:
            "Cochez un stress pour choissir un point à longue portée du Scintillewyrn s'y rend et effectue une attaque contre une cible à très courte portée. Sur un succès, infligez 2d10+5 dégâts physique. la cible doit réussir un jet de réaction de Force ou être repoussée à courte portée.",
        },
        {
          nom: "Piquants de glace",
          tag: "action",
          texte:
            "Dépensez une peur pour faire une attaque contre un groupe à courte portée. Les cibles touchées subissent 2d4 dégâts physique et sont bloquées par les piquants jusqu'à ce quelles se libèrent en réussissant un jet de finesse.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "sirene",
      palier: 2,
      type: "Traqueur",
      categorie: "Créature",
      nom: "Sirène",
      description:
        "Un individu à moitié poisson avec des écailles scintillantes et uen voix envoûtante.",
      motivation: "Attirer une proie, dévorer, envoûter par le chant",
      difficulte: 14,
      seuilMineur: 9,
      seuilMajeur: 18,
      blessure: 5,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Mosure de la mâchoire distendue : mêlée, 2d6+3 phy",
      experience: "Répertoire de chants +3",
      aptitudes: [
        {
          nom: "Captiver l'audience",
          tag: "passive",
          texte:
            "Si la Sirène effectue une attaque standard contre une cible envoûte par son chant, l'attaque inflige 2d10+1 dégâts au lieu de ses dégâts standard.",
        },
        {
          nom: "Chant envoûtant",
          tag: "action",
          texte:
            "Dépensez une peur pour chanter une chanson qui affecte toutes les cibles à courte portée. Les cibles doivent réussir un jet de réaction instinctif ou devenir envoûtées jusqu'à ce qu'elles marquent 2 points de stress. D'autres sirènes à courte portée de la cible peuvent marquer un stress pour ajouter chacune un bonus de +1 à la difficulté du jet de réaction. Lorsqu'elle est envoutée, une cible ne peut pas agir et est vulnérable.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "soldat-d-elite",
      palier: 2,
      type: "Standard",
      categorie: "Millitaire",
      nom: "Soldat d'élite",
      description:
        "Un écuyer en armure ou un roturier expérimenté chechant à évoluer",
      motivation:
        "conclure des alliances, faire régner l'ordre, obtenir de la gloire",
      difficulte: 15,
      seuilMineur: 9,
      seuilMajeur: 18,
      blessure: 4,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Lance : très courte, 2d8+4 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Renforcer",
          tag: "action",
          texte:
            "Marquez un Stress pour vous deplacer au Corps a corps d'un allie et effectuer une attaque standard contre une cible à très courte portée. Sur un succes, infligez 2d10+2 degats physiques et l'allie peut Effacer un Stress.",
        },
        {
          nom: "Loyauté du vassal",
          tag: "réaction",
          texte:
            "Lorsque le Soldat est à très courte portée d'un chevalier ou d'un noble qui devrais subir des degats, vous pouvez Marquer un Stress pour vous deplacer au Corps a corps de celui-ci et subir les degats à sa place.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "spectre-de-pierre",
      palier: 2,
      type: "Traqueur",
      categorie: "Bête",
      nom: "Spectre de pierre",
      description:
        "Un chasseur rôdant, comme un lion des montagnes furtif au corps de pierre grise.",
      motivation: "Défendre le territoire, isoler sa proie, rôder",
      difficulte: 13,
      seuilMineur: 11,
      seuilMajeur: 12,
      blessure: 6,
      stress: 3,
      modAttaque: 3,
      attaqueStandard: "Morsure et griffes : mêlée, 2d8+6 phy",
      experience: "Perception de la pierre +3",
      aptitudes: [
        {
          nom: "Marchepierre",
          tag: "passive",
          texte:
            "il peut se déplacer à travers la pierre et la terre aussi facilement que l'air. Lorsqu’ils se trouvent dans la pierre ou la terre, ils sont cachés et immunisés contre tout dommage.",
        },
        {
          nom: "Embuscade pierreuse",
          tag: "action",
          texte:
            "Bien que caché, marquez un stress pour jaillir en mêlée avec une cible à portée très proche. La cible doit réussir sur un jet en réaction d'agilité ou d'instinct (15) ou subir des dommages physiques 2d8 et être temporairement Bloqué.",
        },
        {
          nom: "Rugissement d'avalanche",
          tag: "action",
          texte:
            "Dépenser une peur pour rugir dans une grotte et à déclencher un éboulement. Toutes les cibles à courte portée doivent réussir sur un jet en réaction d'agilité (14) ou subir des dégâts physiques 2d10. Les décombres peuvent être nettoyés avec un compte à rebours de progression (8).",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "volcillant-juvenile",
      palier: 2,
      type: "Solo",
      categorie: "Insecte",
      nom: "Volcillant Juvénile",
      description:
        "Un Insecte aux écaille iriesentes et aux ailes cristallines qui se déplace plus vite que l'oeil ne peut le suivre.",
      motivation:
        "attaque en piqué, chasser, collectionner des chose qui brillantes.",
      difficulte: 14,
      seuilMineur: 13,
      seuilMajeur: 26,
      blessure: 10,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Aile tranchante : trés courte, 2d10+4 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "La créature peut être mis en avant jusqu'à 3 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "Précision inégalée",
          tag: "passive",
          texte:
            "Lancez un d6 avant de faire une attaque avec le Volcillant. Sur un  4 ou plus, L'esquive de la cible est réduite de moitié contre cette attaque.",
        },
        {
          nom: "Danse spirituelle",
          tag: "action",
          texte:
            "Marquez un stress pour créer un spectacle magiquement éblouissant qui s'attaque à l'esprit des ennemis proches. Toutes les cibles à courte portée doivent effectuer un jet en réaction d'instinct. Pour chaque cible qui a échoué, vous gagnez une Peur et le Volcillant apprend l'une des craintes de la cible.",
        },
        {
          nom: "Soufle hallucinogéne",
          tag: "réaction",
          texte:
            "Compte a rebours (boucle de 1d6).\nActivet le compte a rebours lorsque le Volcillant subit des dégâts pour la première fois. Quand il arrive à son terme, le Volcillant  soufle du gaz hallucinatoire sur toutes les cibles devant lui jusqu'à Longue. Les cibles doivent réussir un jet en réaction d'Instinct ou être tourmentées par des hallucinations effrayantes. Si le Volcillant connaît la craintes d'une cible, cette derniere subit un désavantagées sur le jets. Les cibles qui échouent doivent marquer un stress et perdre un espoir.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "voleur-masque",
      palier: 2,
      type: "Traqueur",
      categorie: "Royaume",
      nom: "Voleur masqué",
      description:
        "Un voleur rusé doué pour les acrobaties et les scène spectaculaires.",
      motivation: "Chaparder, esquiver, se cacher, tirer profit",
      difficulte: 14,
      seuilMineur: 8,
      seuilMajeur: 17,
      blessure: 4,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Sabre : mêlée, 2d8+3 phy",
      experience: "acrobaties +3",
      aptitudes: [
        {
          nom: "Main vives",
          tag: "action",
          texte:
            "Effectuez une attaque contre une cible au Corps a corps. Sur un succes, infligez 1d8+2 dégâts physiques et le Voleur dérobe un objet ou un consommable de l'inventaire de la cible.",
        },
        {
          nom: "Plan d'évasion",
          tag: "action",
          texte:
            "Marquez un Stress pour révéler un piège a collet place n'importe ou sur le champ de bataille par le Voleur. Toutes les cibles à très courte portée du piège doivent reussir un Jet en reaction d'Agilite (13) ou etre soulevees et suspendues la tête en bas. La cible est bloquée et Vulnerable jusqu'a ce qu'elle se libere, mettant fin aux deux états, avec un Jet de Finesse ou de Force reussi (13).",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "chauve-souris-sinistre",
      palier: 3,
      type: "Traqueur",
      categorie: "Bête",
      nom: "Chauve-souris sinistre",
      description:
        "Un animale de compagnie aux grandes ailes animé d'une infinie loyauté envers sont maître vampire.",
      motivation: "Fondre sur sa proie, protéger le meneur, se cacher",
      difficulte: 14,
      seuilMineur: 16,
      seuilMajeur: 30,
      blessure: 5,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Griffes et crocs : mêlée 2d8+7 phy",
      experience: "Assoifée de sang +3",
      aptitudes: [
        {
          nom: "Volant",
          tag: "passive",
          texte:
            "Tant qu'ils volent, la créature ont un bonus de +3 a leur Difficulte.",
        },
        {
          nom: "Cri",
          tag: "action",
          texte:
            "Marquer un Stress pour emettre un cri strident vers toutes les cibles devant la Chauve-souris à longue portée Ces cibles doivent Marquer 1d4 Stress.",
        },
        {
          nom: "Gardien",
          tag: "réaction",
          texte:
            "Quand un Vampire allie Marque des PB, vous pouvez Marquer un Stress pour voler au Corps a corps de l'attaquant et effectuer une attaque avec Avantage. En cas de reussite, infliger 2d6+2 degats physiques.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "chef-vampire",
      palier: 3,
      type: "Meneur",
      categorie: "Mort-vivant",
      nom: "Chef Vampire",
      description: "Un mort-vivant fascinant vêtu comme un aristocrate.",
      motivation: "Charmer, commander, crée des serviteur, intimider, voler",
      difficulte: 17,
      seuilMineur: 22,
      seuilMajeur: 42,
      blessure: 6,
      stress: 6,
      modAttaque: 5,
      attaqueStandard: "Rapière : mêlée, 2d20+4 phy",
      experience: "Aristocrate +3",
      aptitudes: [
        {
          nom: "Terrifiant",
          tag: "passive",
          texte:
            "Quand la créature reussit une attaque, tous les PJ à porter très courte perdent un Espoir et vous gagnez une Peur.",
        },
        {
          nom: "Regarde moi dans les yeux",
          tag: "passive",
          texte:
            "Une créature qui se déplace dans la portée de mêlée du vampire doit effectuer un jet en réaction instinctif. En cas d'échec, vous gagnez 1d4 Peur.",
        },
        {
          nom: "Se nourrir des serviteurs",
          tag: "action",
          texte:
            "Lorsque le vampire se trouve à portée de mêlée d'un allié, il peut obliger l'allié à marquer un PB. Le vampire élimine alors un PB.",
        },
        {
          nom: "La chasse est ouverte",
          tag: "action",
          texte:
            "Dépensez 2 Peur pour invoquer des vampires 1d4, qui apparaissent à longue portée et sont immédiatement mis en avant.",
        },
        {
          nom: "Aspirer la vie",
          tag: "réaction",
          texte:
            "Lorsque le vampire est mis en avant, lancez un d8. Sur un résultat de 6 ou plus, toutes les cibles à portée très proche doivent marquer un PB.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "chevalier-cerf",
      palier: 3,
      type: "Standard",
      categorie: "Millitaire",
      nom: "chevalier cerf",
      description:
        "Un chevalier avec d'énormes bois majestueux et une armure faite de redoutables épines.",
      motivation:
        "Isoler, manoeuvrer, protéger la forêt, se débarrasser des intrus",
      difficulte: 17,
      seuilMineur: 19,
      seuilMajeur: 36,
      blessure: 7,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "épée de ronces : mêlée, 3d8+3 phy",
      experience: "Connaissance de la forêt +3",
      aptitudes: [
        {
          nom: "D'en haut",
          tag: "passive",
          texte:
            "Quand le Chevalier reussit une attaque standard depuis une position sureleve par rapport a la cible, il inflige 3d12+3 degats physiques au lieu de ses degats standard.",
        },
        {
          nom: "lame de la forêt",
          tag: "action",
          texte:
            "Depenser une Peur pour effectuer une attaque contre toutes les cibles à trés court portée. Les cibles touchees subissent des degats physiques egaux a 3d4 + le seuil Majeur de la cible.",
        },
        {
          nom: "Armure épineuse",
          tag: "réaction",
          texte:
            "Quand le Chevalier subit des degats d'une attaque au Corps a corps, vous pouvez Marquer un Stress pour infliger 1d10+5 degats physiques a l'attaquant.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "demon-de-la-fureur",
      palier: 3,
      type: "Cogneur",
      categorie: "Déchu",
      nom: "Démon de la fureur",
      description:
        "Un démon massif aux poings semblables à des rochers, poussé par une rage inextinguible.",
      motivation:
        "Alimenter la colère, impréssionner ses rivaux, semer le chaos",
      difficulte: 17,
      seuilMineur: 22,
      seuilMajeur: 40,
      blessure: 7,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Poings : très courte, 3d8+1 mag",
      experience: "Intimidation +2",
      aptitudes: [
        {
          nom: "Colère implacable",
          tag: "passive",
          texte: "Les attaques du Demon infligent des degats directs",
        },
        {
          nom: "Soif de combat",
          tag: "action",
          texte:
            "Depenser une Peur pour glacer le sang de tous les PJ à longue portée. Ils utilisent un d20 comme De de Peur jusqu'a la fin de la Scene.",
        },
        {
          nom: "Représailles",
          tag: "réaction",
          texte:
            "Quand le Demon subit des degats d'une attaque à très courte portée, vous pouvez Marquer un Stress pour effectuer une attaque standard contre l'attaquant.",
        },
        {
          nom: "D'âmes et de sang",
          tag: "réaction",
          texte:
            "Compte a rebours (Boucle 6). \nActiver la premiere fois qu'une attaque est effectuee sous les yeux du démon. Il avance quand un PJ effectue une action violente. Quand il se declenche, invoquer 1d4 Demons Mineurs qui apparaissent à courte portée.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "demon-de-la-jalousie",
      palier: 3,
      type: "Distant",
      categorie: "Déchu",
      nom: "Démon de la jalousie",
      description:
        "Une créature volage aux menbres filiformes, faite de désir insatiable.",
      motivation:
        "Gade rancune, prendre ce qui appartient à autui, s'associer aux succès d'autrui",
      difficulte: 17,
      seuilMineur: 17,
      seuilMajeur: 30,
      blessure: 6,
      stress: 6,
      modAttaque: 4,
      attaqueStandard: "Assaut psychique : longue, 3d8+3",
      experience: "manipulation +3",
      aptitudes: [
        {
          nom: "Esprit sans protection",
          tag: "passive",
          texte: "L'attaque standard du Demon inflige des degats directs",
        },
        {
          nom: "Amon tour",
          tag: "réaction",
          texte:
            "Quand le Demon Marque des PB suite a une attaque, depenser un nombre de Peurs egal aux PB Marques par le Demon pour faire Marquer le meme nombre de PB a l'attaquant.",
        },
        {
          nom: "Rivalité",
          tag: "réaction",
          texte:
            "Quand une creature à courte portée subit des degats d'un autre adversaire, vous pouvez Marquer un Stress pour ajouter un d4 au jet de degats.",
        },
        {
          nom: "Ce qui est à toi est à moi",
          tag: "réaction",
          texte:
            "Quand un PJ subit des degats Grave à très courte portée du Demon, vous pouvez depenser une Peur pour forcer la cible a effectuer un Jet en reaction de Finesse. En cas d'echec, le Demon s'empare d'un objet ou consommable de son choix dans l'inventaire de la cible.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "demon-de-l-avarice",
      palier: 3,
      type: "Soutien",
      categorie: "Déchu",
      nom: "Démon de l'avarice",
      description:
        "Une créature monstrueuse aux airs royaux dont les cornes cylindriques sont parées de bijoux précieux.",
      motivation: "Alimenter la cupidité, dévorer, semer la discorde",
      difficulte: 17,
      seuilMineur: 15,
      seuilMajeur: 29,
      blessure: 6,
      stress: 5,
      modAttaque: 2,
      attaqueStandard: "mâchoires affamées : mêlée, 3d6+5 mag",
      experience: "manipulation +3",
      aptitudes: [
        {
          nom: "Le pouvoir de l'argent",
          tag: "passive",
          texte:
            "Les attaques contre le Démon sont faites avec un Desavantage, sauf si l'attaquant depense une poignee d'or. Ce Demon commence avec un nombre de poignees egal au nombre de PJ. Quand une cible Marque des PB suite a l'attaque standard du Demon, elle peut depenser une poignee d'or au lieu de Marquer des PB (1 poignee par PB). Ajouter une poignee d'or au Demon pour chaque poignee depensee par les PJ sur cette capacite.",
        },
        {
          nom: "La loi du chiffre",
          tag: "passive",
          texte:
            "Ajouter un bonus aux jets d'attaque du Demon egal au nombre de poignees d'or qu'il possede.",
        },
        {
          nom: "L'argent c'est du temps",
          tag: "action",
          texte:
            "Depenser 3 poignees d'or (ou une Peur) pour mettre en avant  a 1d4+1 allies.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "demon-de-l-hubris",
      palier: 3,
      type: "Meneur",
      categorie: "Déchu",
      nom: "Démon de l'hubris",
      description:
        "Un démon à la beauté parfaite et à la cruauté infinie, armé d'une lance luisante et vêtu de robes élégantes.",
      motivation:
        "Annoncer prématurément sa victoire, condescendre, prouver sa supériorité",
      difficulte: 18,
      seuilMineur: 18,
      seuilMajeur: 36,
      blessure: 7,
      stress: 5,
      modAttaque: 4,
      attaqueStandard: "lance parfaite : très courte, 3d10 phy",
      experience: "manipulation +2",
      aptitudes: [
        {
          nom: "Terrifiant",
          tag: "passive",
          texte:
            "Quand la créature reussit une attaque, tous les PJ à porter très courte perdent un Espoir et vous gagnez une Peur.",
        },
        {
          nom: "Quitte ou double",
          tag: "passive",
          texte:
            "Quand un PJ à longue portée rate un jet, il peut choisir de relancer son De de Peur et prendre le nouveau resultat. S'il echoue toujours, il Marque 2 Stress et le Demon Efface un Stress.",
        },
        {
          nom: "Talent sans égale",
          tag: "action",
          texte:
            "Marquer un Stress pour infliger les degats de l'attaque standard du Demon a une cible à courte portée.",
        },
        {
          nom: "La racinedu mal",
          tag: "action",
          texte:
            "Depenser une Peur pour mettre en avant a deux autres démons à long portée.",
        },
        {
          nom: "Vous faites pâle figure en comparaison",
          tag: "réaction",
          texte:
            "Quand un PJ rate un jet à courte portée du Démon, il doit Marquer un Stress.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "demon-du-desespoir",
      palier: 3,
      type: "Traqueur",
      categorie: "Déchu",
      nom: "Démon du désespoir",
      description:
        "Une créature démoniaque dotée e longs menbres enveloppé d'une cape d'ou suintent des ombres.",
      motivation:
        "Rendre la peur contagieuse, rester dans les ombre, saper la résolution",
      difficulte: 17,
      seuilMineur: 18,
      seuilMajeur: 35,
      blessure: 6,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Trait miasmatique : longue, 3d6+1 mag",
      experience: "manipulation +3",
      aptitudes: [
        {
          nom: "Profondeur du désespoir",
          tag: "passive",
          texte: "Le Demon inflige des degats doubles aux PJ ayant 0 Espoir.",
        },
        {
          nom: "Toute lutte est futile",
          tag: "action",
          texte:
            "Depenser une Peur pour alourdir le moral de tous les PJ à longue portée. Toutes les cibles affectees remplacent leur De d'Espoir par un d8 jusqu'a ce qu'elles obtiennent un succes avec l'Espoir ou jusqu'a leur prochain repos.",
        },
        {
          nom: "Vos amis vous décevront",
          tag: "réaction",
          texte:
            "Quand un PJ echoue avec la Peur, vous pouvez Marquer un Stress pour faire perdre un Espoir a tous les autres PJ à courte portée.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "diablotin-idolatre",
      palier: 3,
      type: "Sbire",
      categorie: "Déchu",
      nom: "Diablotin idolâtre",
      description:
        "Un démon qui s'incline avec déférence devant sont seigneur.",
      motivation: "défendre, tromper, vénérer",
      difficulte: 17,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: 0,
      attaqueStandard: "Griffes : mêlée, 7 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (8)",
          tag: "passive",
          texte:
            "Le Diablotin est vaincu lorsqu'il subit des dégâts. Pour chaque tranche 8 dégâts, les PJ  élimine un sibre supplémentaire à portée.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Dépensez une peur pour choisir une cible et mettre en avant tout les Diablotin à proximité d'eux. Ces sbire se déplacent à portée de mêlée de la cible et effectuent un jet d'attaque commun . En cas de succès, ils infligent chacun 7 dégât physique. Combinez ces dégâts.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "dryade",
      palier: 3,
      type: "Meneur",
      categorie: "Plante",
      nom: "Dryade",
      description: "Un esprit de la nature ressemblant à un arbre humanoïde.",
      motivation: "Commander, cultiver, expluser, préserver la forêt",
      difficulte: 16,
      seuilMineur: 24,
      seuilMajeur: 38,
      blessure: 8,
      stress: 5,
      modAttaque: 4,
      attaqueStandard: "Arc assomoir : longue, 3d10+1 phy",
      experience: "connaissance de la forêt +4",
      aptitudes: [
        {
          nom: "Buisson de ronces",
          tag: "action",
          texte:
            "Marquez un stress pour cibler un point à distance. Créez une zone d’épines qui couvre une zone située à proximité immédiate de ce point. Toutes les cibles situées dans cette zone subissent 2d6+2 dégâts physiques lorsqu'elles agissent. Une cible doit réussir sur un jet Finesse ou subir plus de 20 dégâts au Dryad avec une attaque pour quitter la zone.",
        },
        {
          nom: "Jeune pousses",
          tag: "action",
          texte:
            "Dépensez une peur pour faire pousser trois Jeune tréant triés sur le volet, qui apparaissent à courte distance et les mettre emmédiatement en avant.",
        },
        {
          nom: "Nous ne faisons qu'un",
          tag: "réaction",
          texte:
            "Lorsqu'un allié meurt à courte portée, vous pouvez dépenser une peur pour éliminer 2 PV et 2 stress lorsque la force vitale de l'allié tombé est renvoyée dans la forêt.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "elementaire-etincelle",
      palier: 3,
      type: "Sbire",
      categorie: "Elémentaire",
      nom: "Elémentaire étincelle",
      description: "Une particule de feu élémentaire flamboyante.",
      motivation: "Dévorer , faire exploser, prendre de la masse",
      difficulte: 15,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: 0,
      attaqueStandard: "Jet de flammes : courte, 5 mag",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (9)",
          tag: "passive",
          texte:
            "La créature est vaincu lorsqu'il subit des dégâts. Pour chaque tranche 9 dégâts, les PJ  élimine un sibre supplémentaire à portée.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Depensez une Peur pour choisir une cible et la mettre en avant toute les sbiresà courte portée. Ces Sbires se deplacent au Corps a corps de la cible et font un jet d'attaque partage. En cas de succes, ils infligent 5 degats physiques chacun. Combinez ces degats.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "elementaire-superieur-de-terre",
      palier: 3,
      type: "Cogneur",
      categorie: "Elémentaire",
      nom: "Elémentaire supérieur de terre",
      description:
        "Un glissement de terrain vivant, fait de rochers et de poussière, aussi grand qu'une maison.",
      motivation: "Déclencher un avalanche, marteler, renverser",
      difficulte: 17,
      seuilMineur: 22,
      seuilMajeur: 40,
      blessure: 10,
      stress: 4,
      modAttaque: 7,
      attaqueStandard: "Poing rocheux : très courte, 3d10+1 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Lent",
          tag: "passive",
          texte:
            "Quand vous mettez la créature en avant et qu'elle n'a pas de jeton sur son bloc de stats, elle ne peut pas encore agir. Placez un jeton sur son bloc de stats et decrivez ce qu'elle prepare. Quand vous mettez en avant et qu'elle a un jeton, retirez le jeton et elle peut agir.",
        },
        {
          nom: "Coups écrasants",
          tag: "passive",
          texte:
            "Quand l'Elementaire reussit une attaque, la cible doit Marquer un emplacement d'Armure sans en recevoir les benefices (elle peut toujours utiliser l'armure pour reduire les degats). Si elle ne peut pas Marquer de emplacement d'Armure, elle doit Marquer un PB supplementaire.",
        },
        {
          nom: "Objet fixe",
          tag: "passive",
          texte:
            "Une attaque qui deplacerait l'Elementaire le deplace de deux portees de moins (par exemple, Loin devient Tres courte). Quand l'Elementaire subit des degats physiques, les reduire de 7.",
        },
        {
          nom: "Eboulement",
          tag: "action",
          texte:
            "Marquer un Stress pour creer un éboulement qui ensevelit le terrain devant l'Elementaire à courte portée sous des pierres. Toutes les cibles dans cette zone doivent effectuer un Jet en reaction d'Agilite (19). Les cibles en echec subissent 2d12+5 degats physiques et deviennent Vulnerables jusqu'a leur prochain jet avec l'Espoir. Les cibles en reussite subissent la moitie des degats.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "elementaire-superieur-d-eau",
      palier: 3,
      type: "Soutien",
      categorie: "Elémentaire",
      nom: "Elémentaire supérieur d'eau",
      description: "Une énorme vague vivante qui s'abat sur ses ennemis.",
      motivation: "Dispercer, inonder, noyer",
      difficulte: 17,
      seuilMineur: 17,
      seuilMajeur: 34,
      blessure: 5,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Vague écrassante : très courte, 3d4+1 mag",
      experience: null,
      aptitudes: [
        {
          nom: "Jet d'eau",
          tag: "action",
          texte:
            "Marquer un Stress pour attaquer une cible à très courte portée. En cas de reussite, infliger 2d4+7 degats physiques et la prochaine action de la cible a un Desavantage. En cas d'echec, la cible doit cocher un Stress.",
        },
        {
          nom: "Etreinte de la noyade",
          tag: "action",
          texte:
            "Depenser une Peur pour effectuer une attaque contre toutes les cibles à très courte portée. Les cibles touchees deviennent Bloqué et Vulnerables car elles commencent a se noyer. Une cible peut se liberer, mettant fin aux deux conditions, avec un jet reussi de Force ou d'Instinct.",
        },
        {
          nom: "Marée haute",
          tag: "réaction",
          texte:
            "Quand l'Elementaire reussit une attaque standard, vous pouvez Marquer un Stress pour repousser la cible à courte portée.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "geolier-garde-caveau",
      palier: 3,
      type: "Soutien",
      categorie: "Artificielle",
      nom: "Geôlier garde caveau",
      description:
        "Une créature artificielle en forme de boîte, couvert de pousière et diotée d'épaisse portes métaliques battant sur sont torse.",
      motivation: "Emporter au loin, marteler, pièger, protéger",
      difficulte: 16,
      seuilMineur: 19,
      seuilMajeur: 33,
      blessure: 5,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Corp-bélier : très courte, 3d6+2 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Bouclier bloquant",
          tag: "passive",
          texte:
            "Les creatures au Corps a corps du Geolier ont un Desavantage sur leurs jets d'attaque contre lui. Les creatures emprisonnees a l'interieur du Geolier sont immunisees contre cette capacite.",
        },
        {
          nom: "Enfermer",
          tag: "action",
          texte:
            "Marquer un Stress pour effectuer une attaque contre une cible à très courte portée. En cas de reussite, la cible est Entravee a l'interieur du Geolier jusqu'a ce qu'elle soit liberée par un jet reussi de Force (18). Tant qu'elle est Entravee, la cible ne peut attaquer que le Geolier.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "grande-viscosite-verte",
      palier: 3,
      type: "Traqueur",
      categorie: "Vase",
      nom: "Grande Viscosité verte",
      description:
        "Un amas d'acide translucide plus grand que la majorité des humains",
      motivation: "envelopper, ramper, se multiplier, se camoufler",
      difficulte: 15,
      seuilMineur: 15,
      seuilMajeur: 30,
      blessure: 7,
      stress: 4,
      modAttaque: 3,
      attaqueStandard: "Appendice visqueux : mêlée, 3d8+1 mag",
      experience: "se fondre dans le décor +3",
      aptitudes: [
        {
          nom: "Lent",
          tag: "passive",
          texte:
            "Quand vous mettez la créature en avant et qu'elle n'a pas de jeton sur son bloc de stats, elle ne peut pas encore agir. Placez un jeton sur son bloc de stats et decrivez ce qu'elle prepare. Quand vous mettez en avant et qu'elle a un jeton, retirez le jeton et elle peut agir.",
        },
        {
          nom: "Forme acide",
          tag: "passive",
          texte:
            "Lorsque le créature réussit une attaque, la cible doit marquer un emplacement d'armure sans en bénéficier (elle peut toujours utiliser une armure pour réduire les dégâts). S'ils ne peuvent pas marquer un emplacement d'armure, ils doivent marquer un PB supplémentaire.",
        },
        {
          nom: "Envelopper",
          tag: "action",
          texte:
            "Effectuez une attaque contre une cible à portée de mêlée. En cas de succès, la créature les enveloppe et la cible doit marquer 2 Stress. Lorsqu'elle est enveloppée, la cible doit marquer un stress supplémentaire à chaque fois qu'elle effectue un lancer d'action. Lorsque la créature subit de graves dommages, toutes les cibles enveloppées sont libérées et la condition est résolue.",
        },
        {
          nom: "scission",
          tag: "réaction",
          texte:
            "Lorsque la créature a 4 PB ou plus marqués, vous pouvez dépenser une Peur pour les diviser en deux Viscosité verts (sans PB ou Stress marqué). Mettez-les immédiatement en avant tous les deux.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "hydre",
      palier: 3,
      type: "Solo",
      categorie: "Draconien",
      nom: "Hydre",
      description:
        "Une créature quadrupède dont les multipkes long cous sont surmontés de têtes aux geules plienes de crocs menaçant.",
      motivation: "Dévorer, regénérer, térrifier",
      difficulte: 18,
      seuilMineur: 19,
      seuilMajeur: 35,
      blessure: 10,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Morsure : courte 2d12+2phy",
      experience: null,
      aptitudes: [
        {
          nom: "Menace multicéphale",
          tag: "passive",
          texte:
            "L'Hydre commence avec trois têtes et peut en avoir jusqu'à cinq. Lorsque l'Hydre subit des dégâts majeurs ou plus importants, elle perd une tête",
        },
        {
          nom: "Impitoyable (X)",
          tag: "passive",
          texte:
            "L'Hydre peut être mise en avant X fois par tour MJ, où X est le nombre de têtes de l'Hydre. Dépensez la peur comme d’habitude pour les mettre en avant.",
        },
        {
          nom: "Régénération",
          tag: "action",
          texte:
            "Si l'Hydre a un PB marqué, dépensez une Peur pour effacer un PB et faire pousser deux têtes.",
        },
        {
          nom: "Choeur terrifiant",
          tag: "action",
          texte: "Tous les PJ à distance perdent 2 espoir.",
        },
        {
          nom: "Vulnérabilité à la magie",
          tag: "réaction",
          texte:
            "Lorsque l'Hydre subit des dégâts magiques, elle devient Sonnée jusqu'au prochain jet avec la peur. Bien qu'ils soient Sonnée, ils ne peuvent pas utiliser leur action de régénération mais sont immunisés contre les dommages magiques.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "jeune-dragon-de-glace",
      palier: 3,
      type: "Solo",
      categorie: "Draconien",
      nom: "Jeune dragon de glace",
      description:
        "Un dragon bleu glacier ddoté de quatre menbres et d'ailes d'une teinte de givre.",
      motivation:
        "Déclencher un avalanche, défendre se qui lui appartient, défendre sont repaire, geler, mutiler, voler",
      difficulte: 18,
      seuilMineur: 21,
      seuilMajeur: 41,
      blessure: 10,
      stress: 6,
      modAttaque: 7,
      attaqueStandard: "Morsure et griffes : mêlée, 4d10 phy",
      experience: "Portéger se qui m'appartient +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "La Créature peut être mis en avant jusqu'à 3 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "Déchiqueter et broyer",
          tag: "passive",
          texte:
            "Si une cible subit des dégâts par le Dragon ne coche pas d'emplacement d'armure pour réduire les dégâts, elle doit marquer un stress",
        },
        {
          nom: "sans espoir",
          tag: "passive",
          texte:
            "Lorsqu'un PJ réalise un jet avec Peur alors qu'il se trouve à longue portée du Dragon, il perd un Espoir.",
        },
        {
          nom: "Soufle glaciale",
          tag: "action",
          texte:
            "Dépensez 2 Peur pour libérer un tourbillon glacé dans une zone à courte portée. Toutes les cibles dans cette zone doivent effectuer un jet en réaction d'agilité. Les cibles qui échouent subissent des dégâts magiques de 4d6+5 et sont retenues par la glace jusqu'à ce qu'elles se libèrent avec un jet de force réussi. Les cibles qui réussissent doivent marquer 2 Stress ou subir la moitié des dégâts",
        },
        {
          nom: "déclencher une avalanche",
          tag: "action",
          texte:
            "Dépenser une peur pour que le dragon déclenche une énorme chute de neige et de glace, couvrant toutes les autres créatures à distance. Toutes les cibles dans cette zone doivent réussir sur un jet en réaction d'Instinct ou être enterrées dans la neige et les rochers, devenant vulnérables jusqu'à ce qu'elles se déterrent des débris. Pour chaque PJ qui échoue au jet en réaction, vous gagnez une Peur.",
        },
        {
          nom: "Ecailles gelées",
          tag: "réaction",
          texte:
            "Lorsqu'une créature réussit une attaque contre le Dragon à très courte distance, elle doit marquer un stress et se frigorifiée jusqu'à son prochain repos, sinon elle élimine un stress. Bien qu'ils soient refroidis, ils présentent un désavantage sur les lancers d'attaque.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "jeune-treant",
      palier: 3,
      type: "Sbire",
      categorie: "Plante",
      nom: "Jeune tréant",
      description: "Un arbrisseau intéligent.",
      motivation:
        "Encercler, marteler, préserver la forêt, se fondre dans le décor",
      difficulte: 14,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: 0,
      attaqueStandard: "branche : très courte, 8 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (6)",
          tag: "passive",
          texte:
            "La créature est vaincu lorsqu'il subit des dégâts. Pour chaque tranche 6 dégâts, les PJ  élimine un sibre supplémentaire à portée.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Depensez une Peur pour choisir une cible et la mettre en avant toute les sbiresà courte portée. Ces Sbires se deplacent au Corps a corps de la cible et font un jet d'attaque partage. En cas de succes, ils infligent 8 degats physiques chacun. Combinez ces degats.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "mineurs-avide-5-pb",
      palier: 3,
      type: "Horde",
      categorie: "Royaume",
      nom: "Mineurs Avide (5/Pb)",
      description:
        "Un groupe de mineurs fantomatique, prisonniers de leur insatiable cupidité.",
      motivation: "obtenir des richesse, payer ses dettes;",
      difficulte: 16,
      seuilMineur: 15,
      seuilMajeur: 25,
      blessure: 6,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "hoyau spirituel : mêlée, 3d12+10 mag",
      experience: null,
      aptitudes: [
        {
          nom: "Horde (3d6+5)",
          tag: "passive",
          texte:
            "Lorsque les mineur ont marqué la moitié ou plus de leurs PB, leur attaque standard inflige à la place 3d6+5 dégâts magique.",
        },
        {
          nom: "Soif d'or",
          tag: "action",
          texte:
            "Cocher un stress pour effectuer une attaque standard avec avantage contre toutes les cibles portant de l'or et situées à trés courte portée.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "monarque",
      palier: 3,
      type: "Social",
      categorie: "Royaume",
      nom: "Monarque",
      description:
        "Le souverain d'une nation, auréolé des privilèges de la tradition et disposant d'une puissance inégalée en son royaume.",
      motivation:
        "Contrôler ses vassaux, détruire ses rivaux, forger un héritage",
      difficulte: 16,
      seuilMineur: 16,
      seuilMajeur: 32,
      blessure: 6,
      stress: 5,
      modAttaque: 0,
      attaqueStandard: "marteau de guerre : mêlée, 3d6+3 phy",
      experience: "Histoire +3, noblesse +3",
      aptitudes: [
        {
          nom: "Exécutez-les !",
          tag: "action",
          texte:
            "Dépensez une peur par PJ dans le parti pour que le groupe soit condamné pour des crimes réels ou imaginaires. Un PJ qui réussit un jet de présence peut exiger un procès par combat ou une autre forme spéciale de procès.",
        },
        {
          nom: "Gardes de la couronne",
          tag: "action",
          texte:
            "Une fois par scène, marquez un stress pour invoquer 3 sbire de palier 3, qui apparaissent à courte portée pour faire respecter la volonté du monarque.",
        },
        {
          nom: "Casus Belli",
          tag: "réaction",
          texte:
            "Dépenser une peur à activer après que le désir de guerre du monarque ait été révélé pour la première fois. Lorsqu’il se déclenche, le monarque a une raison de rallier la nation à la guerre et le soutien nécessaire pour agir pour cette raison. Vous gagnez 1d4 Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "revenant-sinistre",
      palier: 3,
      type: "Cogneur",
      categorie: "Mort-vivant",
      nom: "Revenant sinistre",
      description:
        "Un ogre mort-vivant très attaché à la protection de sont territoire.",
      motivation: "obéir, protger, terrifier, tuer.",
      difficulte: 15,
      seuilMineur: 26,
      seuilMajeur: 42,
      blessure: 8,
      stress: 4,
      modAttaque: 2,
      attaqueStandard: "Giffre et crocs : trés courte, 3d12+5 phy",
      experience: "lancer +3",
      aptitudes: [
        {
          nom: "Giffe terrifiante",
          tag: "action",
          texte:
            "Dépenser une de peur pour contrinder toutes les cibles à trés court portée de cocher un stress, puis effectuer une attaque contre elles. les cibles touchées par le revenant subissent 3d10+1 dégâts physique",
        },
        {
          nom: "Plaie béante",
          tag: "réaction",
          texte:
            "Quand un revenant subit des dégâts majeur vous pouver cocher un de stress pour contraite tout les cibles a très courte portée à faire un jet de réaction de Présence. les cibles qui échouet perdent un espoir et sont repousée à courte portée.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "sentinelle-garde-caveau",
      palier: 3,
      type: "Cogneur",
      categorie: "Artificielle",
      nom: "Sentinelle garde caveau",
      description:
        "Une créature artificielle dorée couverte de poussière aux menbres en forme de boîte avec une énorme masse en guise de main.",
      motivation: "Détruire à tout prix, expurger, protéger",
      difficulte: 17,
      seuilMineur: 21,
      seuilMajeur: 40,
      blessure: 6,
      stress: 3,
      modAttaque: 3,
      attaqueStandard: "Masse chargée : très courte, 2d12+1 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Frappe cinétique",
          tag: "passive",
          texte:
            "Les cibles qui subissent les dégâts de l'attaque standard de la Sentinelle sont ramenées à très courte portée.",
        },
        {
          nom: "Coincer",
          tag: "action",
          texte:
            "Marquez un stress pour choisir une cible à très courte portée sur laquelle vous concentrer. Cette cible présente un inconvénient sur les lancers d'attaque lorsqu'elle se trouve à très courte portée de la Sentinelle. La Sentinelle ne peut se concentrer que sur une seule cible à la fois.",
        },
        {
          nom: "Trait de mana",
          tag: "action",
          texte:
            "Dépenser une peurpour envoyer une magie explosive à un point situé à longue portée. Toutes les cibles situées à très courte distance de ce point doivent effectuer un jet en réaction d'agilité. Les cibles qui échouent subissent des dégâts magiques de 8d20 et sont ramenées à courte portée. Les cibles qui réussissent subissent la moitié des dégâts et ne sont pas repoussées.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "tourelle-garde-caveau",
      palier: 3,
      type: "Distant",
      categorie: "Artificielle",
      nom: "Tourelle garde caveau",
      description:
        "Une énorme tourelle vivante avec une armure renforcée et des jambes mécaniques propulsées par douze pistons.",
      motivation: "Concenter les tirs, confiner, marquer protéger",
      difficulte: 16,
      seuilMineur: 20,
      seuilMajeur: 32,
      blessure: 5,
      stress: 4,
      modAttaque: 3,
      attaqueStandard: "Canon migitech : longue, 3d10+3 mag",
      experience: null,
      aptitudes: [
        {
          nom: "Tir lent",
          tag: "passive",
          texte:
            "Lorsque vous mettez en avant la tourelle et qu'elle n'a pas de jeton sur son bloc de statistiques, elle ne peut pas lancer d'attaque standard. Placez un jeton sur leur bloc de statistiques et décrivez ce qu'ils se préparent à faire. Lorsque vous mettez en avant la tourelle et qu'elle a un jeton sur son bloc de statistiques, effacez le jeton et elle peut attaquer.",
        },
        {
          nom: "Marquer la cible",
          tag: "action",
          texte:
            "Dépenser une peur pour marquer une cible à distance jusqu'à ce que la tourelle soit détruite ou que la cible marquée devienne cachée. Pendant que la cible est marquée, leur esquive est réduite de moitié.",
        },
        {
          nom: "Concentrer les tirs",
          tag: "réaction",
          texte:
            "Lorsqu'un autre adversaire inflige des dégâts à une cible située à distance de la tourelle, vous pouvez marquer une stress pour ajouter les dégâts d'attaque standard de la tourelle au jet de dégâts.",
        },
        {
          nom: "Détonation",
          tag: "réaction",
          texte:
            "Lorsque la Tourelle est détruite, elles explosent. Toutes les cibles à courte portée doivent effectuer un jet en réaction d'agilité. Les cibles qui échouent subissent des dégâts physiques 3d20. Les cibles qui réussissent subissent la moitié des dégâts.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "treant-chene",
      palier: 3,
      type: "Cogneur",
      categorie: "Plante",
      nom: "Tréant (chêne)",
      description: "Un arbre animé solide comme une vieille souche.",
      motivation:
        "balancer ses branche, protéger la forêt, se dissimuler à la vue de tous, s'enraciner",
      difficulte: 17,
      seuilMineur: 22,
      seuilMajeur: 40,
      blessure: 7,
      stress: 4,
      modAttaque: 2,
      attaqueStandard: "branche : très courte, 3d8+2 phy",
      experience: "Connaissance de la forêt +3",
      aptitudes: [
        {
          nom: "C'est juste un arbre",
          tag: "passive",
          texte:
            "Avant de lancer leur première attaque dans un combat ou une fois cachés, le Tréant est impossible à distinguer des autres arbres jusqu'à ce qu'il agisse ou qu'un PJ réussisse sur un jet d'Instinct pour les identifier.",
        },
        {
          nom: "Volée de glands",
          tag: "action",
          texte:
            "Marquez un stress et lancez une attaque contre jusqu'à trois cibles à courte portée, en les frappant avec des glands géants. Cibles que le Tréant réussit à toucher subises 2d10+5 dégâts physiques.",
        },
        {
          nom: "Enracinement",
          tag: "action",
          texte:
            "Marquez un stress pour enraciner le Tréant. Il est bloqué et peut mettre fin à cet effet a tout moment. Bien qu'enraciné, le Tréant est résistant aux dommages physiques.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "vampire",
      palier: 3,
      type: "Standard",
      categorie: "Mort-vivant",
      nom: "Vampire",
      description:
        "Un mort-vivant intéligent au lèvres tachées de sang et au sourire de prédateur.",
      motivation: "Charmer, duper, intimider, mordre, se nourrir",
      difficulte: 16,
      seuilMineur: 18,
      seuilMajeur: 35,
      blessure: 5,
      stress: 4,
      modAttaque: 3,
      attaqueStandard: "Rapière : mêlée, 3d8 phy",
      experience: "Chasse nocturne +3",
      aptitudes: [
        {
          nom: "Morsure drainante",
          tag: "action",
          texte:
            "Effectuez une attaque contre une cible à portée de mêlée. En cas de succès, infligez des dégâts physiques en 5d4. Une cible qui marque PB à partir de cette attaque perd un espoir et doit marquer un stress. Le vampire élimine alors un PB.",
        },
        {
          nom: "Forme brumeuse",
          tag: "réaction",
          texte:
            "Lorsque le vampire subit des dégâts physiques, vous pouvez dépenser une peur pour subir la moitié des dégâts.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "volcillant-adulte",
      palier: 3,
      type: "Solo",
      categorie: "Insecte",
      nom: "Volcillant Adulte",
      description:
        "Un insecte aussi gros qu'une maison avec des ailes et des écailles iridescentes, qui se déplace trop vite pour que l'oeil arrive à le suivre",
      motivation:
        "chasser, collectionner des chose qui brillantes, nidifier, piquer",
      difficulte: 17,
      seuilMineur: 20,
      seuilMajeur: 35,
      blessure: 12,
      stress: 6,
      modAttaque: 3,
      attaqueStandard: "Aile tranchante : très courte, 3d20 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Impitoyable (4)",
          tag: "passive",
          texte:
            "La Créature peut être mis en avant jusqu'à 4 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "Aucun raté",
          tag: "passive",
          texte:
            "Lorsque la créature effectue une attaque, l'esquive de la cible est réduite de moitié par rapport à l'attaque.",
        },
        {
          nom: "Vol mortel",
          tag: "passive",
          texte:
            "En vol, la créature peut se déplacer jusqu'à une distance éloignée au lieu d'une portée courte avant d'effectuer une action.",
        },
        {
          nom: "Troubillon",
          tag: "action",
          texte: null,
        },
        {
          nom: "Danse spirituelle",
          tag: "action",
          texte:
            "Dépenser une peur à tourbillonner, en lançant une attaque contre toutes les cibles à très courte portée. Cible les cibles que la créature touche subissent 3d8 dégâts physiques directs.",
        },
        {
          nom: "Soufle halucinogéne",
          tag: "action",
          texte:
            "Compte a rebours (Boucle 1d6). Lorsque la créture subit des dégâts pour la premiere fois, activez le Compte a rebours. Lorsqu'il se declenche, la créature souffle un gaz hallucinogene sur toutes les cibles devant elle jusqu'à longue portée. Les cibles doivent reussir un Jet en réaction d'Instinct ou etre tourmentees par des hallucinations effrayantes. Les cibles dont les peurs sont connues de la créature ont le Desavantage sur ce jet. Les cibles qui echouent subissent 3d8+3 dégâts magique direct.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "abonmination-royaume-exterieurs",
      palier: 4,
      type: "Cogneur",
      categorie: "Royaume extérieurs",
      nom: "Abonmination, royaume extérieurs",
      description: "Un e parodie  de vie en perpétuel changement.",
      motivation: "Démolir, dévorer, saper",
      difficulte: 19,
      seuilMineur: 35,
      seuilMajeur: 71,
      blessure: 7,
      stress: 5,
      modAttaque: null,
      attaqueStandard: "speudopode massif : très courte, 4d6+13 mag",
      experience: null,
      aptitudes: [
        {
          nom: "Forme chaotique",
          tag: "passive",
          texte:
            "Lorsque l'Abomination attaque, lancez 2d4 et utilisez le résultat comme modificateur d'attaque.",
        },
        {
          nom: "Présence déroutante",
          tag: "passive",
          texte:
            "Lorsqu'une cible subit des dégâts de l'Abomination, elle doit effectuer un jet de réaction d'instinct. En cas d'échec, ils sont désavantagés lors de leur prochain jet d'action et vous gagnez une Peur.",
        },
        {
          nom: "Froisser la réalité",
          tag: "action",
          texte:
            "Dépensez une Peur pour ébranler les limites de la réalité à longue portée. Toutes les cibles dans cette zone doivent réussir un jet en réaction de Savoir ou se désolidarisée de la réalité jusqu'à la fin de la scène. Lorsqu'une cible désolidarisée dépense de l'espoir ou marque des emplacements d'armure, des PB ou du stress, elle doit doubler le montant dépensé ou marqué.",
        },
        {
          nom: "Forme irréelle",
          tag: "réaction",
          texte:
            "Lorsque l'Abomination subit des dégâts, réduisez-les de 1d20. Si l'Abomination marque 1 point de vie ou moins après une attaque réussie contre elle, vous gagnez une Peur.",
        },
        {
          nom: "Réflexes surnaturels",
          tag: "réaction",
          texte:
            "Lorsque la créature subit des dégâts suite à une attaque à courte portée, vous pouvez marquer un stress pour subir la moitié des dégâts.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "archer-saint",
      palier: 4,
      type: "Distant",
      categorie: "Divin",
      nom: "Archer saint",
      description: "Soldat spirituel armé d'un arc sanctifié.",
      motivation: "Focaliser les tirs, obéir, se repositionner, volée de tirs",
      difficulte: 19,
      seuilMineur: 25,
      seuilMajeur: 45,
      blessure: 3,
      stress: 2,
      modAttaque: 4,
      attaqueStandard: "Arc long sanctifié : longue, 4d8+8 Phy",
      experience: null,
      aptitudes: [
        {
          nom: "Punir les coupables",
          tag: "passive",
          texte:
            "L'Archer inflige un double dégât aux cibles marquées Coupables par un Haut Séraphin.",
        },
        {
          nom: "Volée divine",
          tag: "action",
          texte:
            "Marquez un stress pour effectuer une attaque standard contre jusqu'à trois cibles.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "archinecromancien",
      palier: 4,
      type: "Meneur",
      categorie: "Mort-vivant",
      nom: "Archinécromancien",
      description: "Un mage décrépi vêtu de sombres robes usée.",
      motivation:
        "Corrompre, faire pourrir, réssusciter, s'enfuir pour combattreplus tard",
      difficulte: 21,
      seuilMineur: 33,
      seuilMajeur: 66,
      blessure: 9,
      stress: 8,
      modAttaque: 6,
      attaqueStandard: "Explosion nécrotique : longue, 4d12+8 mag",
      experience: "Connaissance interdites +3, sagesse sculaire +3",
      aptitudes: [
        {
          nom: "Danse de la mort",
          tag: "action",
          texte:
            "Marquez un stress pour mettre en avant les alliés 1d4. Les attaques qu'ils lancent alors qu'ils sont ainsi mis en avant infligent la moitié des dégâts, ou la totalité des dégâts si vous dépensez une peur.",
        },
        {
          nom: "Rayon de décomposition",
          tag: "action",
          texte:
            "Marque 2 Stress pour amener toutes les cibles à distance à effectuer un jet en réaction de force. Les cibles qui échouent subissent des dégâts magiques 2d20+12 et vous gagnez une peur. Les cibles qui réussissent subissent la moitié des dégâts. Une cible qui marque 2 PB ou plus doit également marquer 2 Stress et devient Vulnérable jusqu'à ce qu'elle jet avec espoire.",
        },
        {
          nom: "Ouvrir les portes de la mort",
          tag: "action",
          texte:
            "Dépensez une peur pour invoquer une Légion zombie, qui apparaît à courte portée et prend immédiatement le devant de la scène.",
        },
        {
          nom: "Pas aujourd'hui mes petits",
          tag: "réaction",
          texte:
            "Lorsque le nécromancien a marqué 7 ou plus de ses PB, vous pouvez dépenser une peur pour qu'il se téléporte dans un endroit sûr pour récupérer. Un PJ qui réussit un jet  d'Instinct peut retracer la magie de la téléportation jusqu'à sa destination.",
        },
        {
          nom: "Ta vie m'appartient",
          tag: "réaction",
          texte:
            "Compte à rebours (2d6). \nLorsque le nécromancien a marqué 6 ou plus de ses PB, activez le compte à rebours. Lorsqu'il se déclenche, infligez des dégâts magiques directs 2d10+6 à une cible à courte portée. Le nécromancien élimine ensuite un nombre de stress ou de PB égal au nombre de PB marqué par la cible lors de cette attaque.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "bouffon-danselame",
      palier: 4,
      type: "Standard",
      categorie: "Guerrier",
      nom: "Bouffon danselame",
      description:
        "un artiste de cirque élancé en harmonie avec une danse d'autre royaume.",
      motivation: "attirer au loin, canaliser la danse, divertir.",
      difficulte: 19,
      seuilMineur: 22,
      seuilMajeur: 50,
      blessure: 5,
      stress: 3,
      modAttaque: 3,
      attaqueStandard: "chakrams enchaînés :  très courte, 4d8+5 phy",
      experience: "commédie +2, danse +3",
      aptitudes: [
        {
          nom: "Dansez avec moi",
          tag: "action",
          texte:
            "Effectuer une attaque contre une cible à très court portée. sur un succès, lz cible doit réussir un jet de réactiond'agilité, sinon elle est attirée en mêlée avec le bouffon et, la prochai,e fois qu'elle se déplace, vous gagnezune peur.",
        },
        {
          nom: "Staccato silencieux",
          tag: "réaction",
          texte:
            "Quand le bouffon subit des dégâts, vous pouvezcocher un stress pour réduire les dégâts de 3d6. Le bouffon peut alors de déplacer en un point situé à courte portée.",
        },
        {
          nom: "Porteur de mort",
          tag: "réaction",
          texte:
            "Lorsqu'une cible marque PB suite à une attaque du Briseur de royaume, tous les PJ situés à longue porté de la cible doivent perdre un espoir.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "corrupteur-royaume-exterieurs",
      palier: 4,
      type: "Soutien",
      categorie: "Royaume extérieurs",
      nom: "Corrupteur, royaume extérieurs",
      description: "Une masse informe de changeante de lumiére chromatique.",
      motivation: "Distraire, perturber, submerger",
      difficulte: 19,
      seuilMineur: 27,
      seuilMajeur: 47,
      blessure: 4,
      stress: 3,
      modAttaque: 7,
      attaqueStandard: "speudopode Corrupteur: très courte, 4d8+5 mag",
      experience: null,
      aptitudes: [
        {
          nom: "Contact briseur de volonté",
          tag: "passive",
          texte:
            "Lorsqu'un PJ subit des dégâts du Corrupteur, il perd un Espoir.",
        },
        {
          nom: "Régurgiter des débris de réalité",
          tag: "action",
          texte:
            "Marquez un stress pour cracher des parties partiellement digérées des réalités sur toutes les cibles à courte portée. Les cibles doivent réussir sur un jet en réaction de Savoir ou marquer 2 Stress.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "ensorceleur-dechu",
      palier: 4,
      type: "Soutien",
      categorie: "Déchu",
      nom: "Ensorceleur déchu",
      description: "Un puissant mage lié par le marché couclu de sont vivant.",
      motivation: "Acquérir, décourager, dominer, tourmenter",
      difficulte: 19,
      seuilMineur: 26,
      seuilMajeur: 42,
      blessure: 6,
      stress: 5,
      modAttaque: 4,
      attaqueStandard: "Bâton corrompu : longue, 4d6+10 mag",
      experience: "connaissance antique +2",
      aptitudes: [
        {
          nom: "Conflagation",
          tag: "action",
          texte:
            "Dépensez une peur pour déclencher une tempête de feu dévorante et lancer une attaque contre toutes les cibles à courte portée. Cibles que le Sorcier réussit subissent 2d10+6 dégâts magiques directs.",
        },
        {
          nom: "Tableau cauchemardesque",
          tag: "action",
          texte:
            "Marquez un stress pour piéger une cible à distance dans une puissante illusion de ses pires peurs. Lorsqu'elle est piégée, la cible est bloqué et vulnérable jusqu'à ce qu'elle se libère, mettant fin aux deux conditions, avec  jet d'Instinct réussi.",
        },
        {
          nom: "Fuyant",
          tag: "réaction",
          texte:
            "Lorsque le Sorcier subit des dégâts suite à une attaque, il peut se téléporter jusqu'à longue portée.",
        },
        {
          nom: "Entrave de la cupabilité",
          tag: "réaction",
          texte:
            "Compte à rebours (Boucle 2d6). \nLorsque le Sorcier est mis en avant pour la première fois, activez le compte à rebours. Lorsque cela se déclenche, toutes les cibles situées à longue portée deviennent vulnérables et doivent marquer un stress lorsqu'elles revivent leurs plus grands regrets. Une cible peut se libérer de ses regrets grâce à un jet de Présence ou de Force réussi. Lorsqu’un PJ ne parvient pas à se libérer, il perd un espoir.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "fleau-en-fusion-dragon-volcanique",
      palier: 4,
      type: "Solo",
      categorie: "Draconien",
      nom: "Fléau en fusion, dragon volcanique",
      description:
        "Furieux d'être blessé, le dragon se couvre de lave ne fusion.",
      motivation:
        "asperger de lave incinéree, repouser les envahisseurs, se repositionner",
      difficulte: 20,
      seuilMineur: 30,
      seuilMajeur: 58,
      blessure: 7,
      stress: 5,
      modAttaque: 9,
      attaqueStandard: "Griffes enduite de lave : courte, 4d12+4 phy",
      experience: "chasseur volant +5",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "La Créature peut être mis en avant jusqu'à 3 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "Ecaille fissurée",
          tag: "passive",
          texte:
            "Lorsque le Fléau subit des dégâts, lancez un nombre de d6 égal à PB marqué. Pour chaque résultat de 4 ou plus, vous gagnez une Peur.",
        },
        {
          nom: "Force écrassante",
          tag: "action",
          texte:
            "Marquez un stress pour lancer une attaque contre une cible à très courte portée. En cas de succès, la cible subit 4d8+14 dégâts physiques, perd un espoir et est repousée à courte portée. Le Fléau élimine un stress.",
        },
        {
          nom: "Eruption",
          tag: "action",
          texte:
            "dépenser une peur à faire éclater de la lave sous les écailles du Fléau, remplissant ainsi la zone située à très courte distance de lave. Toutes les cibles doivent effectuer un jet en réaction d'Agilité ou subir des dégâts physiques 4d6+6 et être repouser à courte portée. La zone reste de la lave (dommages de 6 PB à l'entrée ou à l'action).",
        },
        {
          nom: "Soufle volcanique",
          tag: "réaction",
          texte:
            "Lorsque le Fléau subit des dégâts majeurs, roulez d10. Sur 8+, faites éclater de la lave à très courte distance : jet en réaction d'Agilité ou subissez 2d10+4 dégâts physiques, marquez 1d4 Stress et êtes vulnérable jusqu'à éffacer un Stress ; succès = moitié des dégâts + cocher un Stress.",
        },
        {
          nom: "Projection de lave",
          tag: "réaction",
          texte:
            "Lorsque le fléau subit de graves dégâts suite à une attaque à proximité, le sang fondu inflige 2d10+4 dégâts physiques directs à l'attaquant.",
        },
        {
          nom: "Vengeance cendreuse (Chamgement de phase)",
          tag: "réaction",
          texte:
            "Lorsque le Fléau marque le dernier PB, remplacez-le par Tyran cendreux et mettez-le immédiatement en avant.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "grand-seraphin",
      palier: 4,
      type: "Meneur",
      categorie: "Divin",
      nom: "Grand séraphin",
      description:
        "Champion divin à la tête d'une armée de guerriers saints qui fait respecter la volonté de son dieu.",
      motivation: "Appliquer le dogme, châtier, rendre son jugement, voler",
      difficulte: 20,
      seuilMineur: 37,
      seuilMajeur: 70,
      blessure: 7,
      stress: 5,
      modAttaque: 8,
      attaqueStandard: "Epée sacrée : très courte,4d10+10 phy",
      experience: "Connaissance divines +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "La Créature peut être mis en avant jusqu'à 3 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "Vol divin",
          tag: "passive",
          texte:
            "Pendant que le Séraphin vole, dépensez une Peur pour vous déplacer à Longue portée au lieu de courte portée avant d'entreprendre une action.",
        },
        {
          nom: "Jugement",
          tag: "action",
          texte:
            "Dépensez une Peur pour rendre une cible Coupable aux yeux du dieu du Séraphin jusqu'à ce que le Séraphin soit vaincu. tant que coupable, la cible ne gagne pas d'espoir tant quelle ne réussi pas un jet avec espoir. Lorsque le Séraphin réussit une attaque standard contre une cible coupable, il inflige des dégâts graves au lieu de ses dégâts standard. Le Séraphin ne peut marquer qu'une seule cible à la fois.",
        },
        {
          nom: "Rayon divin",
          tag: "action",
          texte:
            "Marquez un stress pour refléter un éclat de divinité sous la forme d'un faisceau de lumière brûlant qui touche jusqu'à vingt cibles à très grande distance. Les cibles doivent effectuer un jet en réaction de présence, avec désavantage pour la cible coupables. Les cibles qui échouent subissent 4d6+12 dégâts magiques. Les cibles qui réussissent subissent la moitié des dégâts.",
        },
        {
          nom: "Nous ne faisons qu'un",
          tag: "action",
          texte:
            "Une fois par scène, dépenser une peur pour mettre en avant tous les autres adversaires à longue portée. Les attaques mis en avant qui sont lancé infligent la moitié des dégâts.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "kraken",
      palier: 4,
      type: "Solo",
      categorie: "bête",
      nom: "Kraken",
      description:
        "Une créature marine légendaire, plus grande que le plus impssant des galion,  avec des tentacules couverts de ventouses et une gueule térrifiante.",
      motivation: "Broyer dévorer, empoigner, noyer",
      difficulte: 20,
      seuilMineur: 35,
      seuilMajeur: 70,
      blessure: 11,
      stress: 8,
      modAttaque: 7,
      attaqueStandard: "Tentacule : courte, 4d12+10 Phy",
      experience: "Natation +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "La Créature peut être mis en avant jusqu'à 3 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "monbreux tentacules",
          tag: "passive",
          texte:
            "Tant que le Kraken ait 7 PB marqués ou moins, il peut effectuer son attaque standard contre deux cibles à portée.",
        },
        {
          nom: "Empoigner et noyer",
          tag: "action",
          texte:
            "Effectuez un jet d'attaque contre une cible à courte portée. En cas de succès, marquez un Stress pour les attraper avec un tentacule et les traîner sous l'eau. La cible est bloqué et vulnérable jusqu'à ce qu'elle se libère avec un jet de force réussi ou que le Kraken subisse des dégâts majeurs ou plus importants. Tant qu'une cible est ainsi bloqué et vulnérable, une cible doit marquer un stress lorsqu'elle effectue un jet d'action.",
        },
        {
          nom: "Crachat bouillant",
          tag: "action",
          texte:
            "Dépensez une Peur pour cracher une ligne d'eau bouillante à longue portée sur des cibles. Toutes les cibles doivent réussir un jet de réaction d'agilité ou subir 4d6+9 dégâts physiques. Si une cible marque un emplacement d'armure pour réduire les dégâts, elle doit également marquer un stress.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
        {
          nom: "Soubresauts apocalyptique",
          tag: "action",
          texte:
            "Compte à rebours (1d12). \nDépensez une Peur pour l'activer. Cela augemente lorsqu'un PJ reussi un jet avec la peur. Lorsqu'il atteint 0, le tyran se débat, provoquant des dommages environnementaux (tels qu'un tremblement de terre, une avalanche ou l'effondrement de murs). Toutes les cibles situées à longue portée doivent effectuer un jet en réaction de force. Les cibles qui échouent subissent des dégâts physiques 2d10+10 et sont bloquée par les décombres jusqu'à ce qu'elles se libèrent avec un jet de Force réussi. Les cibles qui réussissent subissent la moitié des dégâts. Si le tyran est vaincu alors que ce compte à rebours est actif, déclenchez immédiatement le compte à rebours car la destruction causée par leur agonie.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "legion-de-zombie-3-pb",
      palier: 4,
      type: "Horde",
      categorie: "Mort-vivant",
      nom: "Légion de zombie (3/PB)",
      description:
        "Une hordre de morts-vivants, encore puissant malgrés leur chair pourrisante",
      motivation: "Dévorer le cerveau, encercler, lacérer la chair",
      difficulte: 17,
      seuilMineur: 25,
      seuilMajeur: 45,
      blessure: 8,
      stress: 5,
      modAttaque: 2,
      attaqueStandard: "Mains morts-vivants : courte, 4d6+10 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Horde (2d6+5)",
          tag: "passive",
          texte:
            "Lorsque les ronces ont marqué la moitié ou plus de leurs PB, leur attaque standard inflige à la place 2d6+5 dégâts physiques.",
        },
        {
          nom: "Inébranlable",
          tag: "passive",
          texte: "La Légion a une résistance aux dommages physiques.",
        },
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "La Créature peut être mis en avant jusqu'à 2 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "Submerger",
          tag: "réaction",
          texte:
            "Lorsque Legion subit des dégâts mineurs lors d'une attaque au corps à corps, marquez un stress pour effectuer une attaque standard avec avantage contre l'attaquant.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "oracle-funeste",
      palier: 4,
      type: "Solo",
      categorie: "Divin",
      nom: "Oracle funeste",
      description:
        "Un immense immortel incarnant le destin, maudit et condamné à voir seulement un futur malheureux.",
      motivation:
        "Condammer, décourager, laisser de côté, modifier l'environnement",
      difficulte: 20,
      seuilMineur: 38,
      seuilMajeur: 68,
      blessure: 11,
      stress: 10,
      modAttaque: 8,
      attaqueStandard: "Arme psychique : longue, 4d8+9 mag",
      experience: "Connaisssance illimitée +4",
      aptitudes: [
        {
          nom: "Terrifiant",
          tag: "passive",
          texte:
            "Quand la créature reussit une attaque, tous les PJ à porter très courte perdent un Espoir et vous gagnez une Peur.",
        },
        {
          nom: "Pas issue",
          tag: "passive",
          texte:
            "Lorsqu'une créature échoue un jet  d'action alors qu'elle se trouve à très longue portée de l'Oracle, elle doit marquer un stress.",
        },
        {
          nom: "Annoncer le destin",
          tag: "action",
          texte:
            "Dépensez une peur pour présenter à une cible à distance une vision de son cauchemar personnel. La cible doit effectuer un jet de réaction de connaissance. En cas d'échec, ils perdent tout espoir et subissent 2d10+4 dégâts magiques directs. En cas de succès, ils subissent la moitié des dégâts et perdent un espoir.",
        },
        {
          nom: "Invoquer des tortionnaire",
          tag: "action",
          texte:
            "Une fois par jour, dépensez 2 Peur pour invoquer 2d4 sbire de niveau 2 ou inférieur pertinents pour l'un des cauchemars personnels du PJ. Ils apparaissent à courte portée par rapport à ce PJ.",
        },
        {
          nom: "Connaissances inquiétante",
          tag: "réaction",
          texte:
            "Lorsque l'Oracle voit une créature mortelle, ils connaissent instantanément l'un de leurs cauchemars personnels.",
        },
        {
          nom: "Destin vengeur",
          tag: "réaction",
          texte:
            "Lorsque l'Oracle marque PB à suite a une attaque à très courte portée, vous pouvez marquer un stress pour repouser l'attaquant à longue portée et infliger 2d10+4 dégâts physiques.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "predateur-obsidien-dragon-volcanique",
      palier: 4,
      type: "Solo",
      categorie: "Draconien",
      nom: "Prédateur obsidien, dragon volcanique",
      description:
        "Une énorme créature ailée avec des écailles d'obsidienne et des griffes incroyablement pointues.",
      motivation:
        "Défendre un repaire, attaquer en piqué, voler, chasser, intimider",
      difficulte: 19,
      seuilMineur: 33,
      seuilMajeur: 65,
      blessure: 6,
      stress: 5,
      modAttaque: 8,
      attaqueStandard: "Griffes d'obsidienne : courte, 4d10+4 phy",
      experience: "chasseur volant +5",
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "La Créature peut être mis en avant jusqu'à 2 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "Volant",
          tag: "passive",
          texte:
            "Tant qu'ils volent, la créature ont un bonus de +3 a leur Difficulte.",
        },
        {
          nom: "Ecailles d'obsidienne",
          tag: "passive",
          texte: "Résistant aux dommages physiques.",
        },
        {
          nom: "Queue d'obsidienne",
          tag: "action",
          texte:
            "Marquez un stress pour attaquer toutes les cibles à courte portée. Succès : 4d6+4 dégâts physiques, repouser a longue distance et vulnérable jusqu'au prochain jet avec Espoir.",
        },
        {
          nom: "Attaque en piquée",
          tag: "action",
          texte:
            "En cas de vol, marquez un Stress pour choisir un pointà longue portée, déplacez-vous là-bas, attaquez toutes les cibles à très courte portée ; en cas de succès, 2d10+6 physique, marquez un Stress, perdez un Espoir.",
        },
        {
          nom: "Eruption de rage (Changement de phase)",
          tag: "réaction",
          texte:
            "Lorsque marque le dernier PB, remplacez-le par Fléau en fusion et mettez-le immédiatement en avant.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "seigneur-de-la-guerre-briseur-de-royaume",
      palier: 4,
      type: "Solo",
      categorie: "Déchu",
      nom: "Seigneur de la guerre, briseur de royaume",
      description:
        "Un Dieu Déchu empreint de rage et de ressentiment, avec des milliers d'année d'expérience à briser l'esprit de héros.",
      motivation: "Briser les faibles, corrompre, dominer, punir",
      difficulte: 20,
      seuilMineur: 36,
      seuilMajeur: 66,
      blessure: 8,
      stress: 5,
      modAttaque: 7,
      attaqueStandard: "Fouet barbelé : courte, 4d8+7 phy",
      experience: "Conquête +3, Histoire +2, Intimidation +3",
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "La Créature peut être mis en avant jusqu'à 2 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "Armure de plates de malveillance embrasée",
          tag: "passive",
          texte:
            "Lorsque le briseur de royaume subit des dégâts, réduisez-les de 2d10.",
        },
        {
          nom: "Fouet dévorante",
          tag: "réaction",
          texte:
            "Marquez un stress pour effectuer une attaque standard contre toutes les cibles à très courte portée. Lorsqu'une cible utilise sont armure pour réduire les dégâts causés par cette attaque, elle doit marquer 2 emplacements de blindage.",
        },
        {
          nom: "Rage dévorante",
          tag: "réaction",
          texte:
            "Compte à rebours (décroissant de 8). \nLorsque le brisseur de royaume est mis en avant pour la première fois, activez le compte à rebours. Lorsqu’il se déclenche, créez un torrent de rage incarnée qui déchire la chair des os. Toutes les cibles situées à longue portée doivent effectuer un jet en réaction de Présence. Les cibles qui échouent subissent 2d6+10 dégâts magiques directs. Les cibles qui réussissent subissent la moitié des dégâts. Pour chaque PB marqué à partir de ces dégâts, invoquez une troupe de choc à très courte portée de la cible qui a marqué ce PB. Si jamais le compte à rebours diminue sa valeur maximale à 0, le brisser de royaume marque ses PB restants et toutes les cibles à distance doivent marquer tous les PB restants et effectuer un mouvement de mort",
        },
        {
          nom: "Porteur de mort",
          tag: "réaction",
          texte:
            "Lorsqu'une cible marque PB suite à une attaque du Briseur de royaume, tous les PJ situés à longue porté de la cible doivent perdre un espoir.",
        },
        {
          nom: "Jamais je n'ai connu la défaite (changement de phase)",
          tag: "réaction",
          texte:
            "Lorsque le briseur de royaume marque son dernier PB, remplacez-le par le Champion Invaincu et mettez-le immédiatement en avant.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "seigneur-de-la-guerre-champion-invaincu",
      palier: 4,
      type: "Solo",
      categorie: "Déchu",
      nom: "Seigneur de la guerre, champion invaincu",
      description: "Celui que seul les plus craints ont une chance de craidre.",
      motivation:
        "Apporter impitoyablement la mort, punir ceux qui le défient, vaincre à n'importe qu'elle prix",
      difficulte: 18,
      seuilMineur: 35,
      seuilMajeur: 58,
      blessure: 11,
      stress: 5,
      modAttaque: 8,
      attaqueStandard: "Epée brisecoeur : très courte, 4d12+13 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "La Créature peut être mis en avant jusqu'à 3 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "Amure affaiblie",
          tag: "passive",
          texte:
            "Lorsque le Champion Invaincu subit des dégâts, réduisez-les de 1d10.",
        },
        {
          nom: "Frappe désespérante",
          tag: "action",
          texte:
            "Marquez un stress pour effectuer une attaque standard contre toutes les cibles à très courte portée. Les PJ contre lesquels le Champion réussit perdent un nombre d'Espoir égal au PB qu'ils ont marqué lors de cette attaque.",
        },
        {
          nom: "Légion infinies",
          tag: "action",
          texte:
            "Dépensez une peur pour invoquer un nombre de Soldat de choc égal à deux fois le nombre de PJ. Les troupes de choc apparaissent à  longue distance.",
        },
        {
          nom: "Cerclede profanation",
          tag: "réaction",
          texte:
            "Compte à rebours (1d8). \nLorsque le Champion Invaincu est mis en avant pour la première fois, activez le compte à rebours. Lorsqu'il se déclenche, activez un cercle magique couvrant une zone située à longue portée du Champion. Une cible dans cette zone est vulnérable jusqu’à ce qu’elle quitte le cercle. Le cercle peut être supprimé en infligeant de graves dégâts au champion invaincu.",
        },
        {
          nom: "Elan",
          tag: "réaction",
          texte:
            "Quand la créature reussit une attaque contre un PJ, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "serviteur-royaume-exterieurs",
      palier: 4,
      type: "Sbire",
      categorie: "Royaume extérieurs",
      nom: "Serviteur, royaume extérieurs",
      description:
        "Une silhouette vaguement humanoïde, privée de mémoire et identité.",
      motivation: "Dégoûter, désorienter, détruire, intimider",
      difficulte: 17,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: 3,
      attaqueStandard: "Griffe et crocs : courte, 11 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (13)",
          tag: "passive",
          texte:
            "La créature est vaincu lorsqu'il subit des dégâts. Pour chaque tranche 13 dégâts, les PJ  élimine un sibre supplémentaire à portée.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Depensez une Peur pour choisir une cible et la mettre en avant toute les sbiresà courte portée. Ces Sbires se deplacent au Corps a corps de la cible et font un jet d'attaque partage. En cas de succes, ils infligent 11 degats physiques chacun. Combinez ces degats.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "soldat-de-choc",
      palier: 4,
      type: "Sbire",
      categorie: "Déchu",
      nom: "Soldat de choc",
      description: "Une âme maudite liée à la volonté des Déchu.",
      motivation: "Broyer, dominer, obtenir la rédemption, punir",
      difficulte: 18,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: 2,
      attaqueStandard: "Hache maudite : très courte, 12 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (12)",
          tag: "passive",
          texte:
            "La créature est vaincu lorsqu'il subit des dégâts. Pour chaque tranche 12 dégâts, les PJ  élimine un sibre supplémentaire à portée.",
        },
        {
          nom: "Aura funestre",
          tag: "passive",
          texte:
            "Lorsqu'un PJ marque PB suite à une attaque de la troupe de choc, il perd un espoir.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Depensez une Peur pour choisir une cible et la mettre en avant toute les sbiresà courte portée. Ces Sbires se deplacent au Corps a corps de la cible et font un jet d'attaque partage. En cas de succes, ils infligent 12 degats physiques chacun. Combinez ces degats.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "soldat-sain",
      palier: 4,
      type: "Sbire",
      categorie: "Divin",
      nom: "Soldat sain",
      description: "Ame de fidèles relevées et équipées d'un arsenal divin.",
      motivation: "Déjouer les plans, obéir, punir, submerger",
      difficulte: 18,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 2,
      modAttaque: 2,
      attaqueStandard: "Epée et bouclier : mêlée, 10 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (13)",
          tag: "passive",
          texte:
            "La créature est vaincu lorsqu'il subit des dégâts. Pour chaque tranche 13 dégâts, les PJ  élimine un sibre supplémentaire à portée.",
        },
        {
          nom: "Vol divin",
          tag: "passive",
          texte:
            "Pendant que le Soldat vole, dépensez une Peur pour vous déplacer à Longue portée au lieu de courte portée avant d'entreprendre une action.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Depensez une Peur pour choisir une cible et la mettre en avant toute les sbiresà courte portée. Ces Sbires se deplacent au Corps a corps de la cible et font un jet d'attaque partage. En cas de succes, ils infligent 10 degats physiques chacun. Combinez ces degats.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "tyran-cendreux-dragon-volcanique",
      palier: 4,
      type: "Solo",
      categorie: "Draconien",
      nom: "Tyran cendreux, dragon volcanique",
      description:
        "Aucun ennemi n'a jamais eu l'insolence de bleser ainsi ce dragon. Alors que la lave refroisit, il se change en cendres, comme ses précédents adversaires.",
      motivation: "Etouffer, intimider, tuer ou être tué, voler",
      difficulte: 18,
      seuilMineur: 29,
      seuilMajeur: 55,
      blessure: 8,
      stress: 5,
      modAttaque: 10,
      attaqueStandard: "Griffe et crocs : courte, 4d12+5 phy",
      experience: "chasseur volant +5",
      aptitudes: [
        {
          nom: "Impitoyable (4)",
          tag: "passive",
          texte:
            "La Créature peut être mis en avant jusqu'à 4 fois par tour MJ. Vous devez Dépensez de la peur comme d’habitude pour les mise en avant.",
        },
        {
          nom: "Acculé",
          tag: "passive",
          texte:
            "Marquez un stress au lieu de dépenser une peur pour mettre en avant le tyran.",
        },
        {
          nom: "Ailes blessées",
          tag: "passive",
          texte:
            "Tant qu'ils volent, la créature ont un bonus de + a leur Difficulte.",
        },
        {
          nom: "Tu es poussière",
          tag: "passive",
          texte:
            "Lorsqu'un PJ rate un jet alors qu'il se trouve à courte portée du tyran , il perd un espoir et vous gagnez une peur. Si le PJ ne peut pas perdre un Espoir, il doit marquer un PB",
        },
        {
          nom: "Assaut désespéré",
          tag: "action",
          texte:
            "Cocher un Stress pour lancer une attaque contre toutes les cibles à courte portée. Cibles que le tyran touche 2d20+2 les dégâts physiques, sont repouser à courte portée et doivent marquer un stress.",
        },
        {
          nom: "Nuage de cendre",
          tag: "action",
          texte:
            "Dépensez une peur pour frapper le sol et soulever un nuage de cendres à longue portée. Lorsqu'elle se trouve dans le nuage de cendres, une cible présente un déavantage sur les jet d'action. Le nuage de cendres se dissipe la prochaine fois qu’un adversaire est mis en avant.",
        },
      ],
    },
    {
      source: "Livre de règle (2026)",
      id: "zombie-perfectionne",
      palier: 4,
      type: "Cogneur",
      categorie: "Mort-vivant",
      nom: "Zombie perfectionné",
      description:
        "Un immense zombie musculeux à la force et aux talenrs renforcés par magie.",
      motivation: "dévorer, estropier, pourchasser, terrifier",
      difficulte: 20,
      seuilMineur: 40,
      seuilMajeur: 70,
      blessure: 9,
      stress: 4,
      modAttaque: 4,
      attaqueStandard: "Grand hache : Très courte, 4d12+15 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Terrifiant",
          tag: "passive",
          texte:
            "Quand la créature reussit une attaque, tous les PJ à porter très courte perdent un Espoir et vous gagnez une Peur.",
        },
        {
          nom: "Présence térrifiantte",
          tag: "passive",
          texte:
            "Les PJ ne peuvent pas dépenser espoir pour utiliser des aptitude contre le Zombie.",
        },
        {
          nom: "Frappe parfaite",
          tag: "action",
          texte:
            "Marquez un stress pour attaquer toutes les cibles à très courte portée ; en cas de succès, les cibles sont vulnérables jusqu'au prochain repos.",
        },
        {
          nom: "Opportuniste de talent",
          tag: "réaction",
          texte:
            "Lorsqu'un autre adversaire inflige des dégâts à une cible située à très courte portée du zombie, dépensez une Peur pour ajouter les dégâts d'attaque standard du zombie au jet de dégâts.",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "ikeri-les-blessures-indicibles",
      palier: 1,
      type: "Colosse",
      categorie: "Les colosses des terrarides",
      nom: "Ikéri, les blessures indicibles",
      description:
        "Cette créature simiensque a une tête d'oisseau. Elle est faite de pierre el porte une gigantesque mesa sur son dos.",
      motivation:
        "écraser, enchevétrer intimider, picorer\ntaille 30m de haut, 18m de large",
      difficulte: null,
      seuilMineur: 11,
      seuilMajeur: 22,
      blessure: null,
      stress: 6,
      modAttaque: null,
      attaqueStandard: null,
      experience: "Oeil de lynx +3, gigantesque +2",
      aptitudes: [
        {
          nom: "Puissance colossale",
          tag: "réaction",
          texte: "Lorsqu' kéri rate une attaque, vous gagnez une Peur",
        },
        {
          nom: "Eliminer les insecte",
          tag: "réaction",
          texte:
            "Lorsqu'une cible volante attaque Ikéri à Longue portée, vous pouvez faire une attaque standard Picorer (Tête) ou Coup de poing (Bras) contre elle. Sur un succès, ajouter un 1d20 au jet de dégâts. De plus, la cible est jetée à terre aux pieds du colosse.",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "bars-d-ikeri-2",
      palier: 1,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Bars d'Ikéri (2)",
      description: "Voir page 319",
      motivation: null,
      difficulte: 13,
      seuilMineur: 11,
      seuilMajeur: 22,
      blessure: 3,
      stress: null,
      modAttaque: 2,
      attaqueStandard: "Coup de poing : très courte, 1d8+6 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Chaîne (A)",
          tag: "passive",
          texte:
            "Le colosse est vaincu lorsque tous les segment de la Chaîne A sont Détruits.",
        },
        {
          nom: "Boyer",
          tag: "action",
          texte:
            "Dépensez une Peur pour faire une attaque sur un autre segment d'ikéri. Sur un succès le colosse attrape sa cible et la broie, lui infligeant 1d20+4 dégâts physiques. Elle est Bloquée jusqu'à ce que le Bras subisse des dégâts Majeurs ou pire. Quand ce Bras est mis en avant alors qu'ikéri a toujours une cicle dans sa main, le malheureuse subit 1d20 dégâts physiques.",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "tete-d-ikeri",
      palier: 1,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Tête d'Ikéri",
      description: "Voir page 319",
      motivation: null,
      difficulte: 16,
      seuilMineur: 11,
      seuilMajeur: 22,
      blessure: 5,
      stress: null,
      modAttaque: 2,
      attaqueStandard: "Picorer : très courte, 1d10+1 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Fatal",
          tag: "passive",
          texte: "Le colosse est vaincu quand cette partie est Détruit",
        },
        {
          nom: "Frappe (mêlée)",
          tag: "passive",
          texte:
            "La Tête est immunisée contre tous les dégâts issus d'attaques effectuées autrement qu'en Mêlée.",
        },
        {
          nom: "Enchaîner",
          tag: "réaction",
          texte:
            "Quand la Tête réussit une attaque contre une cible, elle peut immédiatement faire une attaque contre une autre cible qu'elle n'a pas encore attaquée pendant ce tour de MJ.",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "torse-d-ikeri",
      palier: 1,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Torse d'Ikéri",
      description: "Voir page 319",
      motivation: null,
      difficulte: 14,
      seuilMineur: 11,
      seuilMajeur: 22,
      blessure: 8,
      stress: null,
      modAttaque: null,
      attaqueStandard: null,
      experience: null,
      aptitudes: [
        {
          nom: "Fatal",
          tag: "passive",
          texte: "Le colosse est vaincu quand cette partie est Détruit",
        },
        {
          nom: "S'en débarraser",
          tag: "action",
          texte:
            "Dépensez une Peur pour faire tomber les adversaires présents sur ikeri. Toutes les créatures présentes sur lu doivent faire un jet de réaction de Force. Celles qui échouent tombent à terre et doivent cocher un PB. Les cibles qui réussissent doivent cocher un Stress.",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "jambe-d-ikeri-2",
      palier: 1,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Jambe d'Ikéri (2)",
      description: "Voir page 319",
      motivation: null,
      difficulte: 13,
      seuilMineur: 11,
      seuilMajeur: 22,
      blessure: 3,
      stress: null,
      modAttaque: 2,
      attaqueStandard: "Piétinement : très courte, 1d6+3 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Chaîne (A)",
          tag: "passive",
          texte:
            "Le colosse est vaincu lorsque tous les segment de la Chaîne A sont Détruits.",
        },
        {
          nom: "Piétinement massif",
          tag: "action",
          texte:
            "Dépensez une Peur pour faire une attaque standard avec un avantage contre un groupe",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "daktadae-le-tranchoir",
      palier: 2,
      type: "Colosse",
      categorie: "Les colosses des terrarides",
      nom: "Daktadae, le tranchor",
      description:
        "Cet énorme rhinocéros d'acier est fait à partir d'un croir o vapeur et possède un gigantesque tronchoir sur la tête en guise de corne",
      motivation:
        "couper, déforester, ecraser, trancher\n40m de haut, 70m de long",
      difficulte: null,
      seuilMineur: 16,
      seuilMajeur: 25,
      blessure: null,
      stress: 6,
      modAttaque: null,
      attaqueStandard: null,
      experience: "piétiner +2, gigantesque +2",
      aptitudes: [
        {
          nom: "A vapeur",
          tag: "action",
          texte:
            "Des jets de vapeur brûlante fusent du corps de Daktadae. Mettez un segment en avant pour effectuer une attaque avec un modificateur d'attaque de 1 contre une cible présente dessus. Sur un succès, vous infligez 206+3 dégâts physiques",
        },
        {
          nom: "Roulade",
          tag: "action",
          texte:
            "Dépensez une Peur pour que Daktadae se laisse tomber au sol et se roule. Tous les Pj qui se trouvent sur lui ou à Courte portée doivent réussir un jet de réaction d'instinct (14) ou subir 2d20+5 dégâts physques. Qu'un Pj échoue ou réussisse, est éjecté de Daktadae et tombe à terre en Mélée avec le colosse.",
        },
        {
          nom: "Récupération lente",
          tag: "action",
          texte: "Retirez un jeton d'un segment Cassé ou Effondre",
        },
        {
          nom: "Puissance colossale",
          tag: "réaction",
          texte: "Lorsque le colosse rate une attaque vous gagnez une Peur",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "tete-de-daktadae",
      palier: 2,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Tête de Daktadae",
      description: "Voir pages 322",
      motivation: null,
      difficulte: 15,
      seuilMineur: 16,
      seuilMajeur: 25,
      blessure: 5,
      stress: null,
      modAttaque: 2,
      attaqueStandard: "Tranchoir :  mêlée, 2d20+8 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Invulnérable",
          tag: "passive",
          texte: "La Tête subit des dégâts seulement quand elle est Cassée",
        },
        {
          nom: "Tranchoir divin",
          tag: "action",
          texte:
            "Effectuez une attaque standard contre une cible. Sur un succès, cochez un Stress pour infliger 3d20+12 dégâts physiques à la place des dégâts standards",
        },
        {
          nom: "Coup tête",
          tag: "action",
          texte:
            "Cochez un Stress et effectuez une attaque standard contre toutes les cibles à portée qui ne se trouvent ni sur ce segment ni sur le Torse. Sur un succes, posez deux jetons sur ce segment. Il est Cassé jusqu'à ce qu'il soit débarrassé de tous ses jetont",
        },
        {
          nom: "Réparation du tranchoir",
          tag: "réaction",
          texte:
            "Après avoir fait une attaque stan card, posez un jeton sur ce segmentest Cassé jusqu'à ce qu'il soit débarraste de tous ses jetons",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "torse-de-daktadae",
      palier: 2,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Torse de Daktadae",
      description: "Voir pages 322",
      motivation: null,
      difficulte: 14,
      seuilMineur: 16,
      seuilMajeur: 25,
      blessure: 6,
      stress: null,
      modAttaque: null,
      attaqueStandard: null,
      experience: null,
      aptitudes: [
        {
          nom: "Fatal",
          tag: "passive",
          texte: "Le colosse est vaincu quand cette partie est Détruit",
        },
        {
          nom: "Escalade (+3)",
          tag: "passive",
          texte:
            "La Difficulté du Torse bénéficie d'un bonus de +3 contre les jets d'action visant à l'Escalader, à moins que la Tête ne soit Cassée",
        },
        {
          nom: "Protégé",
          tag: "passive",
          texte:
            "Le Torse est couvert de côtes externes en minérau incassables. Il est impossible de faire des dégâts sur ce segment à moins que la Tête ne soit Cassée ou Détruite,",
        },
        {
          nom: "Point faible",
          tag: "passive",
          texte:
            "La partie ventrale basse du Torse a un point faible. Quand ce segment coche un PB suite à une attaque en Mêlee alors que la tête est Cassée ou Détruite, il doit cocher un PB de plus",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "anterieur-de-daktadae-2",
      palier: 2,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Antérieur de Daktadae (2)",
      description: "Voir pages 323",
      motivation: null,
      difficulte: 14,
      seuilMineur: 16,
      seuilMajeur: 25,
      blessure: 3,
      stress: null,
      modAttaque: 1,
      attaqueStandard: "Piétinement : très courte, 2d20+8 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Sabot massif",
          tag: "passive",
          texte:
            "L'attaque standard de ce segment se fait avec un avantage et peut cibler un groupe",
        },
        {
          nom: "Faire trenbler la terre",
          tag: "action",
          texte:
            "Daktadae se cabre avant de retomber lourdement, créant une onde de choc qui projette à Courte portée tous les Pj qui ne sont pas sur son dos mais se trouvent à Très courte portée. Ils sont Secoués jusqu'à ce qu'ils réussissent un jet avec Espoir. Tant qu ils sont Secoués, ils ont un désavantage sur leurs jets de réaction.",
        },
        {
          nom: "Effrondrement",
          tag: "réaction",
          texte:
            "Si l'un des Antérieurs est Détruit, posez un jeton sur ce segment. Tant qu'il est là, Daktadae est Effondré, ce qui permet aux PJ de grimper directement sur son Torse et sa ête. Si les deux Antérieurs sont Détruits, Daktadae reste definitive-ment Effondré",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "posterieurs-de-daktadae",
      palier: 2,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Postérieurs de Daktadae",
      description: "Voir pages 323",
      motivation: null,
      difficulte: 14,
      seuilMineur: 16,
      seuilMajeur: 25,
      blessure: 3,
      stress: null,
      modAttaque: 1,
      attaqueStandard: "Piétinement : très courte, 2d20+8 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Sabot massif",
          tag: "passive",
          texte:
            "L'attaque standard de ce segment se fait avec un avantage et peut cibler un groupe",
        },
        {
          nom: "Ruade",
          tag: "action",
          texte:
            "Toutes les cibles à Très courte portée der rière Daktadae doivent réussir un jet de réaction d'Agilité ou subir 2d8+10 dégâts physiques.",
        },
        {
          nom: "Effondrement",
          tag: "réaction",
          texte:
            "Si l'un des Postérieurs est Détruit, posez un jeton sur ce segment. Tant qu'est là, Daktadae est Effondré, ce qui permet aux Pj de grimper directement sur son Torse et sa Tête Si les deux Postérieurs sont détruits, Daktadae reste définitivement Effondre",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "poy-lecumeur-celeste-de-la-mer-de-poussiere",
      palier: 3,
      type: "Colosse",
      categorie: "Les colosses des terrarides",
      nom: "Poy, lécumeur céleste de la mer de poussière",
      description:
        "Ce gigantesque bec-en-sobat est fait de la poussière des Terrarides et piège ses ennemis dans son bec caverneux.",
      motivation:
        "intimider, rassembler, tenir à distance70m de long, 50m d'envergure",
      difficulte: null,
      seuilMineur: 25,
      seuilMajeur: 48,
      blessure: null,
      stress: 6,
      modAttaque: null,
      attaqueStandard: null,
      experience: "Attaque d'en haut +3, Gigantesque +3, manoeuvre+3",
      aptitudes: [
        {
          nom: "Volant",
          tag: "passive",
          texte:
            "Poy peut voler tant que ses Ailes ne sont pas Détruites. Tant qu'il vole, la Difficulté de chacun de ses segments bénéficie d'un bonus de +2 contre les jets d'action des PJ qui ne se trouverent pas sur lui.",
        },
        {
          nom: "Vent violent",
          tag: "passive",
          texte:
            "Lorsque Poy vole, aucune créature volante ne peut approcher à Courte portée sans se faire repousser par ses puissantes ailes.",
        },
        {
          nom: "chute",
          tag: "réaction",
          texte:
            "Quand un Pj tombe de Poy alors que le colosse est en vol, il subit 3d20-6 dégâts physiques s'il heurte le sol.",
        },
        {
          nom: "Puissance colossale",
          tag: "réaction",
          texte: "Lorsque le colosse rate une attaque vous gagnez une Peur",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "tete-de-poy",
      palier: 3,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Tête de Poy",
      description: "Voir pages 324",
      motivation: null,
      difficulte: 16,
      seuilMineur: 25,
      seuilMajeur: 48,
      blessure: 5,
      stress: null,
      modAttaque: 3,
      attaqueStandard: "Hurlement :  très longue, 3d8+2 mag",
      experience: null,
      aptitudes: [
        {
          nom: "bec-piège",
          tag: "action",
          texte:
            "Dépensez une Peur pour faire une attaque contre une cible de Poy. Sur un succès, elle subit 3d6+6 dégâts physiques et elle se retrouve Piégée dans le bec de Poy jusqu'à ce que sa Tête subisse des dégâts Majeurs ou pire. Les seuils du dégâts de Poy sont doublés contre les dégâts venant de cibles Piégées.",
        },
        {
          nom: "Cascade",
          tag: "réaction",
          texte: "Lorsque ce segment est Détruit, le Cou doit cocher 3 PB",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "cou-de-poy",
      palier: 3,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Cou de Poy",
      description: "Voir pages 324",
      motivation: null,
      difficulte: 13,
      seuilMineur: 25,
      seuilMajeur: 48,
      blessure: 6,
      stress: null,
      modAttaque: null,
      attaqueStandard: null,
      experience: null,
      aptitudes: [
        {
          nom: "Fatal",
          tag: "passive",
          texte: "Le colosse est vaincu quand cette partie est Détruit",
        },
        {
          nom: "Protégé",
          tag: "passive",
          texte:
            'Le Cou de Poy est protégé par une magie ondoyante. Le Cou ne coche que les PB découlant de l\'Aptitude "Cascade"',
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "ailes-de-de-poy-2",
      palier: 3,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Ailes de  de Poy (2)",
      description: "Voir pages 325",
      motivation: null,
      difficulte: 16,
      seuilMineur: 25,
      seuilMajeur: 48,
      blessure: 5,
      stress: null,
      modAttaque: 2,
      attaqueStandard: "Battement : Mêlée,3d12+9 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Tempête de poussière",
          tag: "passive",
          texte:
            "Poy bat des ailes pour remplir l'air de poussière et réduire la visibilité. Les attaques des Pj à une portée supérieure à Mélée subissent un désavantage jusqu'su prochain tour du MJ.",
        },
        {
          nom: "Battement d'ailes",
          tag: "action",
          texte:
            "Poy donne un violent coup avec ses Aile. Cochez un Stress pour faire une attaque contre toutes les cibles présentes sur l'Aile. Celles qu'il touche subissent 3d8+4 cégâts physiques et sont repoussées sur la Queue. Si la Queue est Détruite, elles tombent de Poy",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "corps-de-poy",
      palier: 3,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Corps de Poy",
      description: "Voir pages 325",
      motivation: null,
      difficulte: 15,
      seuilMineur: 25,
      seuilMajeur: 48,
      blessure: null,
      stress: null,
      modAttaque: null,
      attaqueStandard: null,
      experience: null,
      aptitudes: [
        {
          nom: "Invulnérable",
          tag: "passive",
          texte: "Le segment est immunisé contre les dégâts.",
        },
        {
          nom: "Bonbardement en piqué",
          tag: "réaction",
          texte:
            "Quand une créature réussit une attaque contre ce segment, Poys attaque en piqué, ainsi que toutes les cibles à Très courte portée par rapport à elle. Les cibles doivent faire un jet de réaction d'Instinct. Celles qui échouent subissent 2d6+9 dégâts physiques. Celles qui réussissent peuvent coche un Stress pour grimper sur l'une des serres de Poy",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "queue-de-poy",
      palier: 3,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Queue de Poy",
      description: "Voir pages 325",
      motivation: null,
      difficulte: 15,
      seuilMineur: 25,
      seuilMajeur: 48,
      blessure: 3,
      stress: null,
      modAttaque: 1,
      attaqueStandard: "Fouet : très courte, 3d12+12 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Balayage",
          tag: "action",
          texte:
            "Poy recourbe sa queue et s'en sert pour balayer un autre segment. Dépensez une Peur pour choisir un autre segment et faire ure attaque contre toutes les cibles présentes dessus. Celles que Poy touche subissent 3d8+5 dégâts physiques et sont repoussées sur un segment adjacent de votre choix.",
        },
        {
          nom: "Cascade",
          tag: "réaction",
          texte: "Lorsque ce segment est Détruit, le Cou doit cocher 2 PB",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "serres-de-poy-2",
      palier: 3,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Serres de Poy (2",
      description: "Voir pages 325",
      motivation: null,
      difficulte: 14,
      seuilMineur: 25,
      seuilMajeur: 48,
      blessure: 5,
      stress: null,
      modAttaque: 2,
      attaqueStandard: "coup de serres : mêlée, 3d10+5 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Emporter",
          tag: "action",
          texte:
            "Dépensez une Peur pour faire une attaque contre une cible en Mélée. S'il y a une autre cible à Très courte portée de la première, vous pouvez mettre les deux Serres en avant en même temps et faire une attaque contre les ceux cibles à la place. Sur un succes, Poy attrape ses cibles, s'envole avec et les lâche. Une cible qui heurte le sol subit 5d20+4 dégâts physiques.",
        },
        {
          nom: "Cascade",
          tag: "réaction",
          texte: "Lorsque ce segment est Détruit, le Cou doit cocher 1 PB",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "kelir-la-haine-virulente-et-ses-centaines-d-enfant",
      palier: 4,
      type: "Colosse",
      categorie: "Les colosses des terrarides",
      nom: "Kélir, la haine virulente et ses centaines d'enfant",
      description:
        "Une bête aur allures de crabe aussi grande qu'une montagne, dont les enfants courent en tous sens et lui apportent de la nourriture en guise de tribut",
      motivation: "Dévorer, grouillet, ravager\n85m de haut, 45m de large",
      difficulte: null,
      seuilMineur: 30,
      seuilMajeur: 65,
      blessure: 6,
      stress: null,
      modAttaque: null,
      attaqueStandard: null,
      experience: "Mépris +2, giganstesque +4, perception du mouvement +4",
      aptitudes: [
        {
          nom: "Attaque de couvée",
          tag: "action",
          texte:
            "Mettez en avant n'importe quel segment pour faire une attaque avec un modificateur d'attaque de +6 contre un Pj présent sur ce segment alors que les centaines de centaines d'enfants de Kélir le submergent sous leurs pinces Sur un succès, vous infligez 4d8 dégâts physiques",
        },
        {
          nom: "Eliminer les insecte",
          tag: "réaction",
          texte:
            "Lorsqu'une cible volante attaque Kélir à Longue portée, vous pouvez faire une attaque standard pince (griffe) ou Coup de poing (Bras) contre elle. Sur un succès, ajouter un d20 au jet de dégâts. De plus, la cible est jetée à terre aux pieds du colosse.",
        },
        {
          nom: "Puissance colossale",
          tag: "réaction",
          texte: "Lorsque le colosse rate une attaque vous gagnez une Peur",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "cavite-corporelle-de-kelir",
      palier: 4,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Cavité corporelle de Kélir",
      description: "Voir pages 326",
      motivation: null,
      difficulte: 17,
      seuilMineur: 30,
      seuilMajeur: 65,
      blessure: 6,
      stress: null,
      modAttaque: null,
      attaqueStandard: null,
      experience: null,
      aptitudes: [
        {
          nom: "Fatal",
          tag: "passive",
          texte: "Le colosse est vaincu quand cette partie est Détruit",
        },
        {
          nom: "coeur haineux",
          tag: "passive",
          texte:
            "Le cœur de Kélir est suspendu dans sa Cavite corporelle, où il est relié à des artères et des veines épaisses. La Cavité corporelle est immunisée contre les dégâts, à moins que cœur ne soit la cible d'une attaque réussie. Pour attaquer le cœur, faut impérativement se trouver à Longue portée ou plus, mais un PJ situé à l'intérieur de la Cavité corporelle peut l'attaquer en Mélée si il réussit un jet d'Agilite.",
        },
        {
          nom: "Attraper et déchiqueter",
          tag: "action",
          texte:
            "Effectuez une attaque avec l'action Attaque de couvée de Kelir contre une cible présente dans la Cavité corporelle, Sur un succès, dépensez une Peur pour doubler les dégâts infigés et Bloquer la cible jusqu'à ce qu'elle se libère ave un jet de Force.",
        },
        {
          nom: "Nuée protectrice",
          tag: "réaction",
          texte:
            "Les rejetons de Kélir grouillent dans sa Cavite corporelle et protègent son coeur. Un Pj qui effectue un jet d'action dans la Cavité corporelle doit cocher un Stress tandis qu'il repcusse les petits du colosse et leurs pinces acérées",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "carapace-corporelle-de-kelir",
      palier: 4,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Carapace corporelle de Kélir",
      description: "Voir pages 327",
      motivation: null,
      difficulte: 16,
      seuilMineur: 30,
      seuilMajeur: 65,
      blessure: 6,
      stress: null,
      modAttaque: null,
      attaqueStandard: null,
      experience: null,
      aptitudes: [
        {
          nom: "Caparaçonné",
          tag: "passive",
          texte:
            "Lorsque la Carapace coche des PB suite à une attaque, elle en coche un de mains.",
        },
        {
          nom: "Furie contagieuse",
          tag: "action",
          texte:
            "Tous les Pj situés devant la Tête et à Longue portée remplacent leur dé d'Espoir par un de lors de leur prochain jet d'action tandis qu'ils s'efforcent de résister à la haine de Kelir qui tente de les consumer.",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "pattes-de-kelir-4",
      palier: 4,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Pattes de Kélir (4)",
      description: "Voir pages 327",
      motivation: null,
      difficulte: 15,
      seuilMineur: 30,
      seuilMajeur: 65,
      blessure: 3,
      stress: null,
      modAttaque: 4,
      attaqueStandard: "piétiner : très courte, 4d10+6 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Escalade (-2)",
          tag: "passive",
          texte:
            "Tout jet d'action visant à grimper sur une patte subit un malus de -2 à la Difficulté",
        },
        {
          nom: "Cavalcade destructrice",
          tag: "action",
          texte:
            "Cocher un Stress pour avancer cans n'importe quelle direction jusqu'à Longue portée. Toutes les créatures sur le chemin doivent faire un jet de réaction d'Aglité. Celles qui échouent subissent 4d10+6 deglits physiques et doivent cacher un Stress. Celles qui réussissent doivent seulement cacher un Stress. Kellir ne peut pas utiliser cette action si elle est Effondrée",
        },
        {
          nom: "effrondrement complet",
          tag: "réaction",
          texte:
            "Une fois que Kélir a trois Pattes de Détruites, elle S'effondre et les P) peuvent grimper sur la Carapace et la Tête depuis le sol.",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "pince-de-kelir-2",
      palier: 4,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "pince de Kélir (2)",
      description: "Voir pages 327",
      motivation: null,
      difficulte: 15,
      seuilMineur: 30,
      seuilMajeur: 65,
      blessure: 5,
      stress: null,
      modAttaque: 5,
      attaqueStandard: "Pinces : très courte, 3d20+8 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Frappe (très courte)",
          tag: "passive",
          texte:
            "Les Pinces sont immunisées contre les attaques effectuées autrement qu'à Très courte portée",
        },
        {
          nom: "Briser l'espoir",
          tag: "action",
          texte:
            "Effectuez une attaque standard contre un Pj Sur un succès, cochez un Stress pour lui faire perdre 1d4 Espoirs Gagnez autant de Peurs que d'Espoirs perdus",
        },
        {
          nom: "Attraper et lancer",
          tag: "action",
          texte:
            "Effectuez une attaque standard contre une cible Sur un succes, lancer-la à Longue portée dans n'importa quelle direction au lieu de lui infiger des dégâts. Elle doit réussir un jet de réaction d'Agilité, sinon elle subit 3d20 dégâts physiques à cause de la chute",
        },
      ],
    },
    {
      source: "Livre de règle (2026, Les colosses des Terrarides)",
      id: "tete-de-kelir",
      palier: 4,
      type: "Segment de colosse",
      categorie: "Les colosses des terrarides",
      nom: "Tête de Kélir",
      description: "Voir pages 327",
      motivation: null,
      difficulte: 18,
      seuilMineur: 30,
      seuilMajeur: 65,
      blessure: 4,
      stress: null,
      modAttaque: 4,
      attaqueStandard: "Rayon oculaire : courte, 4d6+6 mag",
      experience: null,
      aptitudes: [
        {
          nom: "Frappe (très courte)",
          tag: "passive",
          texte:
            "La Tête est immunisée contre les attaques effectuées autrement qu'à Très courte portée",
        },
        {
          nom: "Regard haineaux",
          tag: "action",
          texte:
            "Toutes les cibles que Kelir voit et qui se trouvent à Longue portée doivent réussir un jet de réaction de Présence ou cocher 1d6 Stress tandis que la haine de Kélir tente de dévorer leur espit",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "ahuizotl",
      palier: 1,
      type: "Traqueur",
      categorie: "Bête",
      nom: "Ahuizotl",
      description:
        "Un prédateur embusqué, semblable à un chien, doté d'une patte griffue au bout d'une longue queue préhensile. Il entraîne ses victimes dans les rivières pour les noyer.",
      motivation: "bloquer, noyer, prendre en embuscade",
      difficulte: 12,
      seuilMineur: 5,
      seuilMajeur: 9,
      blessure: 4,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Morsure : mêlée, 1d6+2 phy",
      experience: "Discrétion +2, Nage +2",
      aptitudes: [
        {
          nom: "Attaquant aquatique",
          tag: "passive",
          texte:
            "Lorsque l'Ahuizotl attaque depuis l'eau, il a l'avantage pour cette attaque et inflige 1d6 dégâts supplémentaires.",
        },
        {
          nom: "Coup de queue",
          tag: "action",
          texte:
            "Cochez un Stress pour faire une attaque contre une cible à Très courte portée. En cas de succès, infligez 1d8+2 dégâts physiques.",
        },
        {
          nom: "Saisir et traîner",
          tag: "action",
          texte:
            "Dépensez une Peur pour que l'Ahuizot agrippe une cible à Courte portée avec sa queue, la tire en Mêlée et la Bloque temporairement. L'Ahuizotl a l'avantage pour les attaques contre des cibles ainsi Bloquées.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "armure envoûtée",
      palier: 1,
      type: "Cogneur",
      categorie: "Artificielle",
      nom: "Armure envoûtée",
      description:
        "Une armure de plates vide, qui brille d'un léger halo de lumière fantomatique.",
      motivation:
        "cliqueter bruyamment, observer en silence, se déplacer mécaniquement",
      difficulte: 10,
      seuilMineur: 9,
      seuilMajeur: 17,
      blessure: 6,
      stress: 0,
      modAttaque: 0,
      attaqueStandard: "Espadon : très courte, 1d10+1 phy",
      experience: "Garde +2",
      aptitudes: [
        {
          nom: "Infatigable",
          tag: "passive",
          texte:
            "L'Armure ne peut pas être contrainte de cocher du Stress. Lorsqu'un effet lui ferait cocher du Stress, l'armure ignore cette partie de l'effet.",
        },
        {
          nom: "Cliquetis & réassemblement",
          tag: "réaction",
          texte:
            "Une fois par scène, lorsque l'Armure est vaincue, vous pouvez dépenser une Peur pour la réactiver. Effacez 2 PB et mettez-la immédiatement en avant.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "atototl",
      palier: 1,
      type: "Standard",
      categorie: "Bête",
      nom: "Atototl",
      description:
        "Un majestueux échassier vert, doté d'une envergure de 3 m, qui est chassé pour la pierre de divination qu'il renferme dans son estomac.",
      motivation: "égarer, éviter, s'enfuir",
      difficulte: 12,
      seuilMineur: 8,
      seuilMajeur: 12,
      blessure: 5,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Serres : mêlée, 1d8+1 phy",
      experience: "Jungles +3, Vol +3",
      aptitudes: [
        {
          nom: "Seigneur du vent",
          tag: "passive",
          texte:
            "Tant que l'Atototl vole, les attaques dirigées contre lui sont effectuées avec un désavantage.",
        },
        {
          nom: "Pierre des présages",
          tag: "passive",
          texte:
            "Dans le corps de l'Atototl se trouve une pierre qui prédit la bonne ou la mauvaise fortune, selon sa couleur. Un PJ qui fouille les restes de l'Atototl trouve la pierre et effectue un jet de destin. Sur un résultat pair, le PJ gagne un nombre de points d'Espoir égal à la moitié du résultat, qu'il peut répartir entre les PJ comme il le souhaite. Sur un résultat impair, vous gagnez un nombre de Peurs égal à la moitié de ce résultat.",
        },
        {
          nom: "Fléau de l'archer",
          tag: "réaction",
          texte:
            "Lorsqu'une créature située au-delà d'une Très courte portée s'apprête à infliger des dégâts à l'Atototl avec une attaque d'arme, vous pouvez dépenser une Peur pour effectuer un jet d'attaque contre elle. Sur un succès, des vents tourbillonnants renvoient l'attaque vers l'attaquant qui subit les dégâts qu'il aurait dû infliger.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "bande-de-gremlins-4-pb",
      palier: 1,
      type: "Horde",
      categorie: "Fée",
      nom: "Troupe de grimmelins (4/PB)",
      description:
        "Un groupe de petites créatures étranges portant des armures fabriquées à partir de déchets et d'articles ménagers volés.",
      motivation:
        "célébrer un peu trop tôt, frapper et battre en retraite, prendre en embuscade, saboter, semer le chaos, susciter des conflits internes",
      difficulte: 12,
      seuilMineur: 5,
      seuilMajeur: 11,
      blessure: 3,
      stress: 2,
      modAttaque: 1,
      attaqueStandard: "Ciseaux de tailleur : mêlée, 1d8+2 phy",
      experience: "Pièges +3",
      aptitudes: [
        {
          nom: "Horde (1d4+1)",
          tag: "passive",
          texte:
            "Lorsque la Troupe a coché au moins la moitié de ses PB, son attaque standard n'inflige plus que 1d4+1 dégâts physiques.",
        },
        {
          nom: "Pleutre",
          tag: "réaction",
          texte:
            "Lorsque la Troupe coche son dernier Stress ou qu'un Meneur allié est vaincu, lancez un d6. Sur un résultat inférieur ou égal à 2, la Troupe fuit la scène.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "mordeur-des-profondeurs",
      palier: 1,
      type: "Standard",
      categorie: "Aquatique",
      nom: "Branchieux à dents de scie",
      description:
        "Une créature trapue évoquant un poisson avec des rangées de dents acérées comme des rasoirs.",
      motivation:
        "frapper et battre en retraite, monter sur la berge, observer juste au-dessus de la surface",
      difficulte: 12,
      seuilMineur: 5,
      seuilMajeur: 10,
      blessure: 4,
      stress: 2,
      modAttaque: 1,
      attaqueStandard: "Armes détrempées : courte, 1d8+1 phy",
      experience: "Aquatique +2",
      aptitudes: [
        {
          nom: "Scrontch",
          tag: "action",
          texte:
            "Cochez un Stress pour attaquer une cible en Mêlée. Sur un succès, la cible subit 1d12 dégâts physiques. Elle doit également cocher un Emplacement d'armure sans bénéficier de son effet (elle peut tout de même en cocher un autre pour réduire les dégâts).",
        },
        {
          nom: "Frénésie alimentaire",
          tag: "réaction",
          texte:
            "Lorsqu'une créature coche des PB, vous pouvez dépenser une Peur pour mettre en avant tous les Branchieux à dents de scie situés à Très courte portée d'elle. Ces Branchieux se déplacent à portée de Mêlée de la créature et chacun d'eux effectue une attaque standard contre elle. Combinez les dégâts des attaques qui réussissent.",
        },
        {
          nom: "Écailleux",
          tag: "réaction",
          texte:
            "Quand un Branchieux doit cocher des PB, lancer un d6. Sur un résultat de 6, à la place vous pouvez cocher un Stress.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "boucher-bonnet-rouge",
      palier: 1,
      type: "Standard",
      categorie: "Bonnet-rouge",
      nom: "Bonnet-rouge boucher",
      description:
        "Une créature féerique de la taille d'un halfelin qui découpe ses victimes en morceaux à l'aide de divers instruments tranchants. Elle porte un chapeau rouge conique, fixé sur sa tête à l'aide de cire de bougie.",
      motivation:
        "grimacer d'un air déconcertant, se précipiter, taillader et trancher",
      difficulte: 12,
      seuilMineur: 5,
      seuilMajeur: 10,
      blessure: 4,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Couteau à viande : mêlée, 1d8+1 phy",
      experience: "Précipitation +2",
      aptitudes: [
        {
          nom: "Joie du découpage",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer une attaque standard contre un maximum de trois cibles. Pour chaque cible qui coche des PB, vous gagnez une Peur.",
        },
        {
          nom: "Lanceur de couteaux",
          tag: "action",
          texte:
            "Cochez un stress pour effectuer une attaque standard contre une cible située jusqu'à Longue portée. Si le Boucher est Caché, il a l'avantage sur cette attaque.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "briseur-bonnet-rouge",
      palier: 1,
      type: "Cogneur",
      categorie: "Bonnet-rouge",
      nom: "Bonnet-rouge briseur",
      description:
        "Une grande créature féerique brutale, coiffée d'un bonnet rouge conique scellé sur sa tête avec de la cire de bougie.",
      motivation:
        "malmener des ennemis chétifs, se frapper la poitrine et beugler, se précipiter tête baissée",
      difficulte: 13,
      seuilMineur: 8,
      seuilMajeur: 15,
      blessure: 6,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Maillet en bois : mêlée, 1d12+2 phy",
      experience: "Ossements +2",
      aptitudes: [
        {
          nom: "Brise-dos",
          tag: "action",
          texte:
            "Cochez un Stress pour faire une attaque contre une cible en Mêlée. En cas de succès, infligez 3d4+10 dégâts physiques. Les cibles qui cochent des PB à cause de cette attaque sont Bloquées jusqu'à ce qu'elles effacent un PB.",
        },
        {
          nom: "Brise-genoux",
          tag: "réaction",
          texte:
            "Lorsque le Briseur réussit une attaque standard, vous pouvez dépenser une Peur pour que la cible soit temporairement Vulnérable.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "gobelour",
      palier: 1,
      type: "Cogneur",
      categorie: "Guerrier",
      nom: "Insecglier",
      description:
        "Une grande créature bipède au pelage rugueux et dotée d'un groin encadré de défenses.",
      motivation:
        "prendre en embuscade, rechercher le carnage et les objets brillants, tyranniser",
      difficulte: 13,
      seuilMineur: 8,
      seuilMajeur: 15,
      blessure: 5,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Masse à pointes : très courte, 1d8+6 phy",
      experience: "Pièges +3",
      aptitudes: [
        {
          nom: "Surprise !",
          tag: "passive",
          texte:
            "Si l'Insecglier effectue sa première attaque d'une scène avant d'avoir coché des PB ou du Stress, il est avantagé lors de cette attaque et inflige 1d8 dégâts supplémentaires.",
        },
        {
          nom: "Brutal",
          tag: "réaction",
          texte:
            "Lorsque l'Insecglier réussit une attaque standard, vous pouvez cocher un Stress pour infliger 1d6 dégâts supplémentaires.",
        },
        {
          nom: "Cœur de guerrier",
          tag: "réaction",
          texte:
            "Lorsque l'Insecglier est sur le point de subir un état, vous pouvez dépenser une Peur pour l'annuler.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "chandelier-bonnet-rouge",
      palier: 1,
      type: "Meneur",
      categorie: "Bonnet-rouge",
      nom: "Bonnet-rouge cirier",
      description:
        "Un chef de secte au teint pâle et au visage émacié, coiffé d'un bonnet rouge conique scellé sur sa tête avec de la cire de bougie. Il brandit une longue tige surmontée de la main d'un criminel pendu dont les doigts sont des bougies.",
      motivation:
        "leur révéler la lumière, projeter de longues ombres, rester à l'écart de la mêlée",
      difficulte: 13,
      seuilMineur: 7,
      seuilMajeur: 13,
      blessure: 6,
      stress: 3,
      modAttaque: 3,
      attaqueStandard: "Bougie allumée : très courte, 1d10+2 mag",
      experience: "Vigilance +3",
      aptitudes: [
        {
          nom: "Main de gloire",
          tag: "passive",
          texte:
            "Lorsque le Cirier apparaît, placez 5 jetons sur ce bloc de stats. Retirez un jeton chaque fois que le Cirier coche un PB. Tant qu'il y a encore au moins 1 jeton sur ce bloc de stats, le Cirier est Caché.",
        },
        {
          nom: "Porte-flambeau",
          tag: "passive",
          texte:
            "La lumière de la Main de la gloire du Cirier attise la soif de sang chez ses alliés. Tant qu'il y a encore au moins 1 jeton sur ce bloc de stats, chaque adversaire Bonnet-rouge jusqu'à Courte portée gagne un bonus de +1 à ses jets de dégâts.",
        },
        {
          nom: "Danse dans les flammes",
          tag: "action",
          texte:
            "Dépensez un jeton de ce bloc de stats. Le Cirier invoque une boule de feu contre un groupe de PJ jusqu'à Longue portée. Chaque cible doit faire un jet de réaction d'Agilité. Celles qui échouent subissent 2d10 dégâts magiques. Celles qui réussissent subissent seulement la moitié des dégâts.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "creation-de-cire",
      palier: 1,
      type: "Solo",
      categorie: "Bonnet-rouge",
      nom: "Cireux",
      description:
        "Une créature en cire de bougie de 3 m de haut, semi-solide (et semi-consciente).",
      motivation:
        "avancer d'un pas menaçant, gémir de la souffrance de la non-vie, asphyxier",
      difficulte: 13,
      seuilMineur: 8,
      seuilMajeur: 15,
      blessure: 10,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Poings : très courte, 1d20 phy",
      experience: "Géant +2",
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "Le Cireux peut être mis en avant jusqu'à deux fois par tour de MJ. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "Pas d'organes vitaux",
          tag: "passive",
          texte:
            "Le Cireux ne subit pas de dégâts supplémentaires lors d'attaques qui lui infligent un coup critique.",
        },
        {
          nom: "Boule de cire",
          tag: "action",
          texte:
            "Cochez un Stress pour que le Cireux lance une boule de cire sur une cible située jusqu'à Longue portée. Effectuez une attaque contre cette cible. Sur un succès, la cible subit 1d12+2 dégâts physiques et est Bloquée jusqu'à ce qu'elle réussisse un jet de Force (15).",
        },
        {
          nom: "Plaf !",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ en Mêlée avec le Cireux effectue une attaque d'arme contre celui-ci, lancez un d6. Si le résultat est supérieur ou égal à 5, l'arme de l'attaquant reste coincée dans le Cireux et ne peut être retirée qu'en réussissant un jet de Force (15).",
        },
        {
          nom: "Empoignade étouffante",
          tag: "réaction",
          texte:
            "Lorsque le Cireux réussit une attaque standard contre une cible en Mêlée, vous pouvez dépenser une Peur pour la Piéger à l'intérieur du corps de cire. Tant qu'elle est Piégée, la cible est Bloquée. De plus, elle doit cocher un Stress et se déplacer avec le Cireux chaque fois qu'il est mis en avant. Une créature Piégée est libérée quand le Cireux subit des dégâts Majeurs ou supérieurs.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "ecorcheur-bonnet-rouge",
      palier: 1,
      type: "Sbire",
      categorie: "Bonnet-rouge",
      nom: "Bonnet-rouge écorcheur",
      description:
        "Une créature féerique de la taille d'un chat, armée d'un rasoir droit et coiffée d'un bonnet rouge conique scellé sur sa tête avec de la cire de bougie.",
      motivation: "découper, désosser, glousser, racler",
      difficulte: 9,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: -1,
      attaqueStandard: "Rasoir : mêlée, 2 phy",
      experience: "Travail du cuir +3",
      aptitudes: [
        {
          nom: "Sbire (4)",
          tag: "passive",
          texte:
            "L'Écorcheur est vaincu dès qu'il subit des dégâts. Pour chaque tranche de 4 dégâts infligés à l'Écorcheur, le PJ triomphe d'un Sbire de plus (qui doit se trouver à portée de l'attaque).",
        },
        {
          nom: "Plaies superficielles",
          tag: "passive",
          texte:
            "Lorsqu'un PJ rate un jet, il subit 1 dégât physique pour chaque Écorcheur en Mêlée avec lui. Combinez ces dégâts.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir une cible et mettre en avant tous les Écorcheurs à Courte portée de cette dernière. Ces Sbires approchent de la cible jusqu'à être en Mêlée avec elle et font un jet d'attaque commun. Sur un succès, chacun inflige 2 dégâts physiques. Combinez ces dégâts.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "fantome",
      palier: 1,
      type: "Standard",
      categorie: "Esprit",
      nom: "Apparition",
      description:
        "L'écho d'une âme perdue se manifestant sous forme d'une ombre ectoplasmique.",
      motivation:
        "créer des zones froides, fendre l'air, murmurer de sombres présages",
      difficulte: 11,
      seuilMineur: 5,
      seuilMajeur: null,
      blessure: 2,
      stress: 1,
      modAttaque: -1,
      attaqueStandard: "Contact glacial : mêlée, 1d6+2 mag",
      experience: "Lugubre +3",
      aptitudes: [
        {
          nom: "Intangible",
          tag: "passive",
          texte:
            "L'Apparition a une résistance aux dégâts physiques et peut traverser les objets solides.",
        },
        {
          nom: "Aura de peur",
          tag: "passive",
          texte:
            "Un PJ qui est mis en avant jusqu'à Très courte portée de l'Apparition doit réussir un jet de réaction de Présence (10) ou cocher un Stress.",
        },
        {
          nom: "Hantise persistante",
          tag: "réaction",
          texte:
            "Compte à rebours (1d6). Quand l'Apparition est vaincue, vous pouvez dépenser une Peur pour activer le compte à rebours. Il diminue quand un PJ effectue un jet avec Peur. Quand il arrive à terme, effacez les PB de l'Apparition et mettez-la immédiatement en avant.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "faucon",
      palier: 1,
      type: "Traqueur",
      categorie: "Bête",
      nom: "Faucon",
      description:
        "Un oiseau de proie doté d'ailes longues et pointues et d'un bec crochu.",
      motivation: "décrire des cercles, espionner, plonger, serrer",
      difficulte: 12,
      seuilMineur: 5,
      seuilMajeur: 8,
      blessure: 3,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Serres : mêlée, 1d6+1 phy",
      experience: "Sens affûtés +4, Voler +3",
      aptitudes: [
        {
          nom: "Volant agile",
          tag: "passive",
          texte:
            "En vol, le Faucon bénéficie d'un bonus de +3 à sa Difficulté.",
        },
        {
          nom: "Piqué",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer une attaque standard en piqué contre une cible située en dessous de vous. Le Faucon gagne un bonus de +2 à son jet d'attaque et de dégâts.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "feux-follets-8-pb",
      palier: 1,
      type: "Horde",
      categorie: "Esprit",
      nom: "Feux follets (8/PB)",
      description:
        "Des sphères de lumière féerique aux couleurs changeantes, flottant nonchalamment dans les airs.",
      motivation:
        "aveugler et distraire, désorienter, détourner du droit chemin",
      difficulte: 9,
      seuilMineur: 5,
      seuilMajeur: 9,
      blessure: 4,
      stress: 2,
      modAttaque: -3,
      attaqueStandard: "Flash : courte, 1d4+2 mag",
      experience: "Ténèbres +3",
      aptitudes: [
        {
          nom: "Horde (1d4-1)",
          tag: "passive",
          texte:
            "Lorsque les Feux follets ont coché au moins la moitié de leurs PB, leur attaque standard n'inflige plus que 1d4-1 dégâts magiques.",
        },
        {
          nom: "Kaléidoscopique",
          tag: "passive",
          texte:
            "Les Feux follets clignotent et virevoltent en formant des motifs hypnotiques aux couleurs changeantes qui envoûtent toute créature qui les contemple. Toutes les cibles à Très courte portée des Feux follets sont Vulnérables.",
        },
        {
          nom: "Fascinant",
          tag: "action",
          texte:
            "Dépensez une Peur pour que les Feux follets tracent dans les airs des traînées lumineuses, laissant derrière eux des images rémanentes intrigantes. Chaque PJ jusqu'à Longue portée doit réussir un jet de réaction d'Instinct (13) ou cocher un Stress et se rapprocher jusqu'à Courte portée des Feux follets.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "tisseuse-de-sombretoile",
      palier: 1,
      type: "Standard",
      categorie: "Sombretoile",
      nom: "Tramesombre (fileur)",
      description:
        "Un arachnide de la taille d'un sanglier, tissé à partir de soie d'ombre primordiale.",
      motivation: "mordre, rester dans l'obscurité",
      difficulte: 12,
      seuilMineur: 6,
      seuilMajeur: 9,
      blessure: 4,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Crochets : mêlée, 1d8+1 phy",
      experience: "Toiles +2, Trous +2",
      aptitudes: [
        {
          nom: "Envelopper dans de la soie d'ombre",
          tag: "action",
          texte:
            "Cochez un Stress pour porter une attaque contre une cible en Mêlée. Sur un succès, la cible est Vulnérable et Bloquée jusqu'à ce qu'elle réussisse un jet de Force (10).",
        },
        {
          nom: "Crochets d'ombre",
          tag: "réaction",
          texte:
            "Lorsque le Fileur réussit une attaque contre une cible en mêlée, vous pouvez dépenser une Peur pour rendre la cible Chancelante jusqu'à ce qu'elle réussisse un jet d'Instinct (10). Tant qu'elle est Chancelante, la cible est désavantagée pour ses jets d'attaque.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "harpie",
      palier: 1,
      type: "Traqueur",
      categorie: "Monstre",
      nom: "Harpie",
      description:
        "Un oiseau féroce et nauséabond d'une envergure de 2,4 m dont le haut du corps et le visage ressemblent à ceux d'un humain.",
      motivation:
        "défendre le nid, faire tomber les ennemis d'une grande hauteur, mener des raids depuis les airs, pousser constamment des cris stridents",
      difficulte: 12,
      seuilMineur: 3,
      seuilMajeur: 7,
      blessure: 3,
      stress: 3,
      modAttaque: 0,
      attaqueStandard: "Serres : mêlée, 1d8+1 phy",
      experience: "Îles +3",
      aptitudes: [
        {
          nom: "Aura toxique",
          tag: "passive",
          texte:
            "La Harpie dégage une odeur nauséabonde qui rend toutes les créatures à Très courte portée, autres que les Harpies, Vulnérables.",
        },
        {
          nom: "Attaque en piqué",
          tag: "action",
          texte:
            "Cochez un Stress pour que la Harpie se déplace en ligne droite jusqu'à un point situé jusqu'à Longue portée et effectue une attaque contre une cible se trouvant sur sa trajectoire. Sur un succès, la Harpie inflige 3d6 dégâts physiques.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "kelpie",
      palier: 1,
      type: "Traqueur",
      categorie: "Fée",
      nom: "Kelpie",
      description:
        "Un métamorphe vivant dans les rivières qui préfère prendre une forme envoûtante d'équidé, tant dans l'eau qu'en dehors.",
      motivation:
        "attirer les voyageurs imprudents, noyer et dévorer, prendre une forme séduisante ou utile",
      difficulte: 12,
      seuilMineur: 4,
      seuilMajeur: 8,
      blessure: 3,
      stress: 5,
      modAttaque: -2,
      attaqueStandard: "Sabots : très courte, 1d8+2 phy",
      experience: "Enchevêtrement +3, Lecture des pensées +3",
      aptitudes: [
        {
          nom: "Envoûtant",
          tag: "passive",
          texte:
            "Un PJ doit cocher un Stress pour s'éloigner de la portée de Mêlée du Kelpie.",
        },
        {
          nom: "Désir du cœur",
          tag: "passive",
          texte:
            "Après avoir interagi avec une créature ou l'avoir observée pendant au moins cent battements de cœur, le Kelpie identifie la forme physique que cette créature trouverait la plus agréable ou la plus séduisante.",
        },
        {
          nom: "Métamorphe",
          tag: "action",
          texte:
            "Cochez un Stress pour que le Kelpie adopte l'apparence physique de n'importe quelle créature ou objet plus petit qu'un chariot. Une créature est désavantagée pour ses jets contre le Kelpie tant que celui-ci revêt une forme qu'elle trouve agréable ou séduisante.",
        },
        {
          nom: "Enchanter",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Kelpie enchante un PJ situé à Courte portée. Le PJ doit réussir un jet de réaction d'Instinct ou être Enchanté jusqu'à ce qu'il subisse des dégâts. Tant qu'il est Enchanté, le PJ considère le Kelpie comme un ami ou un allié de confiance et fera tout ce que celui-ci lui demandera, à moins que cela ne soit en contradiction avec ses principes moraux les plus profonds",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "mage-a-l-ame-brisee",
      palier: 1,
      type: "Solo",
      categorie: "Mort-vivant",
      nom: "Mage à l'âme brisée",
      description:
        "Un lanceur de sorts dont l'esprit a été brisé par des connaissances qu'il aurait mieux valu garder secrètes.",
      motivation:
        "bredouiller dans une langue inconnue, exercer un pouvoir incontrôlable, rire de manière inquiétante",
      difficulte: 12,
      seuilMineur: 8,
      seuilMajeur: 15,
      blessure: 6,
      stress: 5,
      modAttaque: 2,
      attaqueStandard: "Bâton en armoise : longue, 1d12 mag",
      experience: "Connaissances interdites +2",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le mage peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Magie brisée",
          tag: "action",
          texte:
            "Cochez un Stress pour lancer un d6. Le mage utilise l'acte correspondant. 1–2 : Rupture dimensionnelle. Choisissez une cible jusqu'à Longue portée. La cible se téléporte à un endroit de votre choix situé à Courte portée de sa position initiale et subit 2d6 dégâts magiques directs tandis que son corps et son esprit se reconstituent. 3–4 : Dilatation temporelle. Choisissez un groupe de PJ jusqu'à Longue portée. Chaque cible est Ralentie jusqu'à ce qu'elle effectue un jet avec Espoir. Tant qu'elle est Ralentie, une cible est Vulnérable et doit cocher un Stress quand elle se déplace. 5–6 : Visions discordantes. Effectuez une attaque contre un maximum de trois cibles à Courte portée. Les cibles touchées par le mage subissent 2d8 dégâts magiques directs.",
        },
        {
          nom: "Ressentez ma douleur",
          tag: "réaction",
          texte:
            "Lorsque le mage coche des PB, lancez un nombre de d6 égal au nombre de Stress que le mage a cochés. Le Mage inflige des dégâts magiques directs égaux au résultat total à tous les PJ jusqu'à Très courte portée.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "mascara-de-la-muerte",
      palier: 1,
      type: "Solo",
      categorie: "Esprit",
      nom: "Masque Muerte",
      description: "L'âme déchaînée d'un catcheur masqué malfaisant.",
      motivation:
        "clouer les adversaires au sol, dynamiser le public, embarrasser, interpeller",
      difficulte: 13,
      seuilMineur: 7,
      seuilMajeur: 14,
      blessure: 8,
      stress: 4,
      modAttaque: 4,
      attaqueStandard: "Frappe de la paume : mêlée, 1d12+2 mag",
      experience: "Frime +3, Lutte +3",
      aptitudes: [
        {
          nom: "Libre",
          tag: "passive",
          texte: "Le Masque Muerte ne peut pas être Bloqué.",
        },
        {
          nom: "Revirement du catcheur",
          tag: "action",
          texte:
            "Cochez un Stress pour faire une attaque contre une cible à Courte portée. Sur un succès, la cible coche un Stress et est temporairement Vulnérable, tandis que le Masque Muerte l'accable de railleries insultantes.",
        },
        {
          nom: "Suplex spectral",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Masque Muerte exécute un suplex contre un PJ Bloqué, lui infligeant 1d10+6 dégâts magiques.",
        },
        {
          nom: "Démasquer la mort",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Masque Muerte retire momentanément son masque, révélant ainsi son visage terrifiant. Chaque PJ à Courte portée doit réussir un jet de réaction de Présence ou cocher un Stress.",
        },
        {
          nom: "Tag Team",
          tag: "réaction",
          texte:
            "Quand le Masque Muerte inflige des dégâts à un PJ, vous pouvez dépenser une Peur pour faire apparaître un lutteur spectral qui Immobilise la cible jusqu'à ce qu'elle parvienne à s'échapper en réussissant un jet de Force. Tant qu'elle est Immobilisée, la cible est Bloquée et les attaques du Masque Muerte lui infligent 1d12 dégâts magiques supplémentaires.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "des-gueules-sur-pied-3-pb",
      palier: 1,
      type: "Horde",
      categorie: "Monstre",
      nom: "Machmieute (3/PB)",
      description:
        "Ces boules de poils, de pattes et de dents, de la taille d'un chat, se déplacent en « mieute » d'une douzaine d'individus.",
      motivation: "piailler et mâchouiller, rouler par terre, se regrouper",
      difficulte: 8,
      seuilMineur: 4,
      seuilMajeur: 8,
      blessure: 4,
      stress: 2,
      modAttaque: -2,
      attaqueStandard: "Mastication : mêlée, 1d6+3 phy",
      experience: "Souterrain +2",
      aptitudes: [
        {
          nom: "Horde (1d4+1)",
          tag: "passive",
          texte:
            "Lorsque la Machmieute a coché au moins la moitié de ses PB, son attaque standard n'inflige plus que 1d4+1 dégâts physiques.",
        },
        {
          nom: "De mal en pis",
          tag: "réaction",
          texte:
            "Lorsque la Machmieute est vaincue, vous pouvez dépenser une Peur pour la ramener à la vie, en effaçant tous ses PB et son Stress. La Machmieute bénéficie d'un bonus à tous ses jets égal au nombre de fois où cette aptitude a été utilisée par cette Machmieute.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "orbe-mecanique",
      palier: 1,
      type: "Standard",
      categorie: "Artificielle",
      nom: "Mécanorbe",
      description:
        "Une sphère mécanique flottante, dotée de membres télescopiques, issue d'un univers de machines et de métal.",
      motivation:
        "coordonner, (dés)assembler, se déplacer orthogonalement, s'exprimer en binaire",
      difficulte: 12,
      seuilMineur: 5,
      seuilMajeur: 10,
      blessure: 4,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Aiguille : mêlée, 1d10+1 phy",
      experience: "Machines +2",
      aptitudes: [
        {
          nom: "Esprit collectif",
          tag: "passive",
          texte:
            "Le Mécanorbe bénéficie d'un bonus de +1 à sa Difficulté pour chaque autre Mécanorbe se trouvant à Courte portée.",
        },
        {
          nom: "Tactiques adaptatives",
          tag: "passive",
          texte:
            "Réserve. Quand un Mécanorbe rate un jet d'attaque, ajoutez un jeton à la réserve du Mécanorbe. Tous les Mécanorbes de la scène bénéficient d'un bonus aux jets d'attaque égal au nombre de jetons présents dans la réserve du Mécanorbe. Retirez tous les jetons lorsqu'un Mécanorbe subit des dégâts Graves ou est vaincu.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "mordeurs-bonnets-rouges-3-pb",
      palier: 1,
      type: "Horde",
      categorie: "Bonnet-rouge",
      nom: "Bonnets-rouges mordeurs (3/PB)",
      description:
        "Une troupe de créatures féeriques de la taille d'un poing, dotées de dents fines comme des aiguilles et coiffées de bonnets rouges coniques scellés sur leur tête avec de la cire de bougie.",
      motivation:
        "abattre ses adversaires, célébrer les petites victoires, détaler entre les murs, glousser et gazouiller",
      difficulte: 10,
      seuilMineur: 6,
      seuilMajeur: 11,
      blessure: 5,
      stress: 3,
      modAttaque: -1,
      attaqueStandard: "Mâchouille : mêlée, 1d8+4 phy",
      experience: "Coins et recoins +3",
      aptitudes: [
        {
          nom: "Horde (1d4+2)",
          tag: "passive",
          texte:
            "Lorsque les Mordeurs ont coché au moins la moitié de leurs PB, leur attaque standard n'inflige plus que 1d4+2 dégâts physiques.",
        },
        {
          nom: "Rivés aux chevilles",
          tag: "passive",
          texte:
            "Un PJ doit cocher un Stress pour s'éloigner de la portée de Mêlée des Mordeurs.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "nuee-de-sombretoile-8-pb",
      palier: 1,
      type: "Horde",
      categorie: "Sombretoile",
      nom: "Tramesombre (nuée) (8/PB)",
      description:
        "Une nuée grouillante de minuscules araignées tissées de soie d'ombre.",
      motivation:
        "grimper le long des jambes, jaillir des trous, se faufiler sous les vêtements, se glisser dans les oreilles",
      difficulte: 9,
      seuilMineur: 4,
      seuilMajeur: 8,
      blessure: 8,
      stress: 4,
      modAttaque: 0,
      attaqueStandard: "Mordillement : mêlée, 1d8 phy",
      experience: "Escalade +2",
      aptitudes: [
        {
          nom: "Horde (1d4)",
          tag: "passive",
          texte:
            "Lorsque la Nuée a coché au moins la moitié de ses PB, son attaque standard n'inflige plus que 1d4 dégâts physiques.",
        },
        {
          nom: "« Enlevez-les, enlevez-les ! »",
          tag: "réaction",
          texte:
            "Lorsqu'une attaque de la Nuée oblige une cible à cocher des PB, vous pouvez cocher un Stress pour qu'elle soit temporairement Couverte d'araignées. Tant qu'elle est Couverte d'araignées, la cible doit lancer un d6 quand elle effectue un jet d'action. Sur un résultat supérieur ou égal à 4, elle doit cocher un Stress ou vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "panthere",
      palier: 1,
      type: "Traqueur",
      categorie: "Bête",
      nom: "Panthère",
      description:
        "Un grand félin prédateur qui traque ses proies depuis l'ombre.",
      motivation: "bondir, grimper aux arbres, traquer",
      difficulte: 14,
      seuilMineur: 5,
      seuilMajeur: 10,
      blessure: 4,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Dents et griffes : mêlée, 1d8+1 phy",
      experience: "Furtif +3, Sens affûtés +3",
      aptitudes: [
        {
          nom: "Traqueur de l'ombre",
          tag: "passive",
          texte:
            "Lorsqu'elle est Cachée, la Panthère bénéficie d'un bonus de +2 à ses jets d'attaque.",
        },
        {
          nom: "Attaque bondissante",
          tag: "action",
          texte:
            "Cochez un Stress pour que la panthère bondisse à portée de Mêlée d'une cible située jusqu'à Longue portée et effectue une attaque contre elle. Sur un succès, l'attaque inflige 1d12+2 dégâts physiques.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "pieuvre",
      palier: 1,
      type: "Traqueur",
      categorie: "Aquatique",
      nom: "Pieuvre",
      description:
        "Un mollusque aquatique au corps mou, doté de huit bras munis de ventouses et d'une mâchoire dure en forme de bec.",
      motivation:
        "manger des poissons, projeter de l'encre pour s'enfuir, ramper sur les fonds marins",
      difficulte: 12,
      seuilMineur: 3,
      seuilMajeur: 7,
      blessure: 2,
      stress: 3,
      modAttaque: -1,
      attaqueStandard: "Bec : mêlée, 1d6 phy",
      experience: "Dextérité +3, Eau +3",
      aptitudes: [
        {
          nom: "Empoigner",
          tag: "action",
          texte:
            "Effectuez un jet d'attaque contre une cible à Courte portée. Sur un succès, la cible est Bloquée et Vulnérable jusqu'à ce qu'elle parvienne à s'échapper en réussissant un jet de Force.",
        },
        {
          nom: "Projection d'encre",
          tag: "action",
          texte:
            "Cochez un Stress pour que la Pieuvre projette de l'encre. Sur la terre ferme, l'encre recouvre le sol à Courte portée. Chaque créature qui traverse cette zone doit réussir un jet de réaction d'Agilité ou glisser et tomber. Elle est alors Vulnérable jusqu'à ce qu'elle quitte la zone. Si cette aptitude est utilisée alors que la Pieuvre est sous l'eau, elle génère à la place un nuage d'obscurité qui envahit une zone à Très courte portée et bloque le champ de vision.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "poltergeist",
      palier: 1,
      type: "Distant",
      categorie: "Esprit",
      nom: "Poltergeist",
      description:
        "Un esprit sinistre et translucide qui possède des objets inanimés.",
      motivation:
        "faire cliqueter des chaînes, faire trembler les fenêtres, faire vaciller les bougies, projeter les gens à travers la pièce",
      difficulte: 9,
      seuilMineur: 4,
      seuilMajeur: 7,
      blessure: 2,
      stress: 2,
      modAttaque: -1,
      attaqueStandard: "Objet projeté : longue, 1d6+3 phy",
      experience: "Lugubre +3",
      aptitudes: [
        {
          nom: "Ectoplasme",
          tag: "passive",
          texte:
            "Le Poltergeist est résistant aux dégâts physiques. Cochez un Stress pour avancer à Courte portée à travers des objets solides.",
        },
        {
          nom: "Possesseur",
          tag: "action",
          texte:
            "Cochez un Stress pour que le Poltergeist possède un objet non magique se trouvant entièrement à Courte portée. De l'objet émane alors une lueur fantomatique. La prochaine fois que le Poltergeist devra subir des dégâts, à la place l'objet est détruit et le Poltergeist en est expulsé.",
        },
        {
          nom: "Tempête fantomatique",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Poltergeist aspire tous les objets non magiques non équipés situés jusqu'à Très courte portée dans un vortex violent. Toutes les cibles de la zone doivent faire un jet de réaction d'Agilité. Les cibles qui échouent subissent 1d12+2 dégâts magiques. Celles qui réussissent subissent seulement la moitié des dégâts.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "chasseuse-sombretoile",
      palier: 1,
      type: "Sbire",
      categorie: "Sombretoile",
      nom: "Tramesombre (rampant)",
      description:
        "Une araignée de la taille d'une tête humaine, tissée de soie d'ombre.",
      motivation:
        "attendre la bonne occasion, frapper les imprudents, se cacher dans l'ombre",
      difficulte: 10,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: -2,
      attaqueStandard: "Morsure : mêlée, 2 phy",
      experience: "Ténèbres +3",
      aptitudes: [
        {
          nom: "Sbire (3)",
          tag: "passive",
          texte:
            "Le rampant est vaincu dès qu'il subit des dégâts. Pour chaque tranche de 3 dégâts infligés au Rampant, les PJ triomphent d'un Sbire de plus (qui doit se trouver à portée de l'attaque).",
        },
        {
          nom: "Chair de poule",
          tag: "action",
          texte:
            "Dépensez une Peur pour forcer tous les PJ se trouvant en Mêlée avec le Rampant à cocher un Stress.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir une cible et mettre en avant tous les Rampants tramesombres à Courte portée de cette dernière. Ces Sbires approchent de la cible jusqu'à être en Mêlée avec elle et font un jet d'attaque commun. Sur un succès, chacun inflige 2 dégâts physiques. Combinez ces dégâts.",
        },
        {
          nom: "Venin de tramesombre",
          tag: "réaction",
          texte:
            "Lorsque le Rampant réussit une attaque, vous pouvez cocher un Stress pour Épuiser la cible jusqu'à ce qu'elle réussisse un jet de Force (9). Tant qu'elle est Épuisée, elle doit cocher un Stress de plus chaque fois qu'elle fait un jet d'action.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "reine-sombretoile",
      palier: 1,
      type: "Solo",
      categorie: "Sombretoile",
      nom: "Tramesombre (reine)",
      description:
        "Une araignée aussi grande qu'une charrette, tissée dans de la soie d'ombre par un dieu tombé depuis longtemps dans l'oubli. Chacun de ses nombreux yeux est le visage d'une victime différente.",
      motivation:
        "cacher des corps pour plus tard, détourner l'attention, grimper aux murs et au plafond, paralyser, prendre une proie en embuscade, voler des visages",
      difficulte: 14,
      seuilMineur: 8,
      seuilMajeur: 15,
      blessure: 9,
      stress: 4,
      modAttaque: 3,
      attaqueStandard: "Morsure d'araignée : très courte, 1d12+4 phy",
      experience: "Chasseur +3, Géant +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "La Reine peut être mise en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "Terrifiante",
          tag: "passive",
          texte:
            "Quand un PJ rate un jet d'attaque contre la Reine, vous gagnez une Peur.",
        },
        {
          nom: "Mère de la tanière",
          tag: "action",
          texte:
            "Une fois par scène, dépensez 2 Peurs pour invoquer jusqu'à deux adversaires Tramesombres (autres qu'une Reine), qui apparaissent à Courte portée et sont immédiatement mis en avant.",
        },
        {
          nom: "Plus rapide qu'elle n'en a l'air",
          tag: "action",
          texte:
            "Dépensez une Peur pour la déplacer jusqu'à Longue portée et effectuer une attaque standard avec avantage.",
        },
        {
          nom: "Crochets noirs d'envenimation",
          tag: "réaction",
          texte:
            "Lorsque la Reine réussit une attaque standard, vous pouvez dépenser une Peur pour rendre la cible Vulnérable et Bloquée jusqu'à ce qu'elle réussisse un jet de Force (12) ou qu'elle prenne un repos.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "rugaru",
      palier: 1,
      type: "Solo",
      categorie: "Monstre",
      nom: "Rugarou",
      description:
        "Un humanoïde à tête de loup, maudit par les dieux et condamné à arpenter les marais à la recherche de sang.",
      motivation: "blasphémer, terroriser, traquer, viser la gorge",
      difficulte: 14,
      seuilMineur: 7,
      seuilMajeur: 14,
      blessure: 8,
      stress: 4,
      modAttaque: 4,
      attaqueStandard: "Mâchoires claquantes : mêlée, 2d8+4 phy",
      experience: "Marais +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le Rugarou peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Enfant de la nuit",
          tag: "passive",
          texte:
            "Sous le clair de lune, le Rugarou bénéficie d'un bonus de +2 à sa Difficulté.",
        },
        {
          nom: "Sanguinaire",
          tag: "passive",
          texte:
            "Lorsqu'un PJ coche des PB à cause de l'attaque standard du Rugarou, ajoutez un jeton sur ce bloc de stats. Le Rugarou gagne un bonus à ses jets d'attaque égal au nombre de jetons sur ce bloc de stats. Retirez tous les jetons quand le Rugarou subit des dégâts Graves.",
        },
        {
          nom: "Hurler à la lune",
          tag: "action",
          texte:
            "Cochez un Stress pour obliger tous les PJ jusqu'à Longue portée à faire un jet de réaction de Présence (15). Les cibles qui ratent perdent un Espoir. Gagnez une Peur pour chaque Espoir perdu. Si un PJ n'a pas d'Espoir, il doit cocher un Stress et est Vulnérable jusqu'à ce qu'il effectue un jet avec Espoir.",
        },
        {
          nom: "Déchireur de chair",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer une attaque contre une cible en Mêlée. Sur un succès, l'attaque inflige 1d12+2 dégâts physiques directs.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "troll-des-montagnes",
      palier: 1,
      type: "Solo",
      categorie: "Géant",
      nom: "Troll des montagnes",
      description:
        "Un géant hideux né d'un énorme rocher. Il porte une armure volée et une ceinture de têtes coupées ou de crânes.",
      motivation:
        "brailler, fracasser, lancer de gros rochers, piétiner, prendre en embuscade",
      difficulte: 14,
      seuilMineur: 8,
      seuilMajeur: 15,
      blessure: 8,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Fléau de crânes : très courte, 1d8+1 phy",
      experience: "Montagnes +4",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le Troll peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Armure volée",
          tag: "passive",
          texte:
            "Compte à rebours. Lorsque le combat commence, activez un compte à rebours avec une valeur égale au nombre de PJ. Lorsque le troll subit des dégâts, réduisez la gravité des dégâts d'un seuil, puis diminuez de 1 le compte à rebours. Quand il arrive à terme, le Troll évolue (voir « Troll des montagnes enragé »).",
        },
        {
          nom: "Balayage au fléau",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer une attaque contre toutes les cibles situées à Très courte portée devant le troll. Celles qu'il touche subissent 2d8+2 dégâts physiques.",
        },
        {
          nom: "Troll des montagnes enragé",
          tag: "évolution",
          texte:
            "Le Troll perd ses aptitudes « Armure volée » et « Balayage au fléau », puis bénéficie d'un bonus de +1 à sa Difficulté. De plus, il gagne l'aptitude « Double balayage » et remplace « Fléau de crânes » par l'attaque standard suivante : Coup de griffes : Très courte | 1d10+3 phy.",
        },
        {
          nom: "Double balayage",
          tag: "action",
          texte:
            "Dépensez une Peur pour avancer à Courte portée et effectuer deux attaques standard contre une cible située à portée de mêlée. Si les deux attaques réussissent, combinez les dégâts et la cible perd un Espoir.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "vipere",
      palier: 1,
      type: "Sbire",
      categorie: "Bête",
      nom: "Vipère",
      description:
        "Un petit serpent qui injecte du venin à ses proies à l'aide de crochets articulés.",
      motivation: "frapper, guetter, serpenter",
      difficulte: 11,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: 3,
      attaqueStandard: "Morsure : mêlée, 1 phy",
      experience: "À terre +4",
      aptitudes: [
        {
          nom: "Sbire (4)",
          tag: "passive",
          texte:
            "La Vipère est vaincue dès qu'elle subit des dégâts. Pour chaque tranche de 4 dégâts infligés à la Vipère, le PJ triomphe d'un Sbire de plus (qui doit se trouver à portée de l'attaque).",
        },
        {
          nom: "Venimeuse",
          tag: "passive",
          texte:
            "Quand une Vipère réussit une attaque standard, la cible est temporairement Envenimée. Tant qu'elle est Envenimée, elle doit cocher un Stress chaque fois qu'elle fait un jet d'action.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir une cible et mettre en avant toutes les Vipères à Courte portée. Ces Sbires approchent de la cible jusqu'à être en Mêlée avec elle et font un jet d'attaque commun. Sur un succès, chacun inflige 1 dégât physique. Combinez ces dégâts.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "voyou-ordinaire",
      palier: 1,
      type: "Standard",
      categorie: "Royaume",
      nom: "Ruffian ordinaire",
      description:
        "Un ouvrier ou un artisan local poussé par les circonstances à s'en prendre à autrui.",
      motivation: "rechercher la sécurité et survivre, recourir à la violence",
      difficulte: 12,
      seuilMineur: 6,
      seuilMajeur: 10,
      blessure: 4,
      stress: 4,
      modAttaque: 0,
      attaqueStandard: "Arme improvisée : mêlée, 1d8 phy",
      experience: "Désespoir +3",
      aptitudes: [
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir une cible et mettre en avant tous les Ruffians à Courte portée de cette dernière. Les Ruffians s'approchent de la cible jusqu'à se trouver en Mêlée et effectuent un jet d'attaque commun. En cas de succès, ils infligent chacun 1d8 dégâts physiques. Combinez ces dégâts.",
        },
        {
          nom: "Instinct de survie",
          tag: "réaction",
          texte:
            "Lorsque le Ruffian a coché la moitié de ses PB, lancez un d6. Sur un résultat supérieur ou égal à 4, le Ruffian fuit la scène. Sinon, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "wapiti",
      palier: 1,
      type: "Traqueur",
      categorie: "Bête",
      nom: "Élan",
      description: "Un grand cerf.",
      motivation: "brouter, détaler, sentir le danger, se reproduire",
      difficulte: 13,
      seuilMineur: 4,
      seuilMajeur: 8,
      blessure: 3,
      stress: 2,
      modAttaque: 0,
      attaqueStandard: "Ramures : mêlée, 1d8+1 phy",
      experience: "Course +3, Sens affûtés +3",
      aptitudes: [
        {
          nom: "Coup de tête",
          tag: "passive",
          texte:
            "Lorsque l'Élan se déplace depuis une Courte portée ou une distance supérieure avant d'effectuer une attaque standard, il inflige 1d12+2 dégâts physiques au lieu de ses dégâts standard.",
        },
        {
          nom: "Déguerpir",
          tag: "réaction",
          texte:
            "Lorsque l'Élan coche un PB ou un Stress, il doit réussir un jet de réaction (10) ou s'enfuir.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "yufo",
      palier: 1,
      type: "Social",
      categorie: "Royaume extérieurs",
      nom: "Yufo",
      description:
        "Une grande créature interdimensionnelle ressemblant à une méduse qui flotte au gré des flux temporels.",
      motivation:
        "échanger des informations sur les lignes temporelles possibles, observer depuis les ombres, se nourrir de l'intensification des émotions",
      difficulte: 14,
      seuilMineur: 6,
      seuilMajeur: 10,
      blessure: 3,
      stress: 5,
      modAttaque: -3,
      attaqueStandard: "Coup de tentacule : très courte, 1d6+3 phy",
      experience: "Curiosité flottante +3, Secrets +3",
      aptitudes: [
        {
          nom: "Télépathique",
          tag: "passive",
          texte:
            "Le Yufo peut communiquer par la pensée avec des créatures situées jusqu'à Très longue portée.",
        },
        {
          nom: "Forteresse psychique",
          tag: "passive",
          texte:
            "Le Yufo est immunisé contre les capacités et les effets susceptibles d'influencer ou d'altérer ses pensées ou ses émotions.",
        },
        {
          nom: "Vague de perturbation",
          tag: "action",
          texte:
            "Dépensez une Peur et choisissez jusqu'à trois cibles à Courte portée. Chaque cible doit réussir un jet de réaction d'Instinct ou être désynchronisée de la réalité et être désavantagée pour ses jets d'Instinct jusqu'à ce qu'elle utilise un acte de pause pour ancrer son esprit dans le présent.",
        },
        {
          nom: "Corrosion temporelle",
          tag: "réaction",
          texte:
            "Lorsque le Yufo réussit une attaque standard, vous pouvez cocher un Stress pour que sa peau sécrète un acide entropique. La cible subit alors un malus de −2 à ses seuils de dégâts jusqu'à ce qu'elle utilise un acte de pause pour réparer son armure.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "alebrujo-guahalan",
      palier: 2,
      type: "Solo",
      categorie: "Guahalan",
      nom: "Guahalan (alebrujo)",
      description:
        "Une énorme bête chimérique et colorée, composée de nombreux animaux.",
      motivation: "détruire, pas de quartier, ravager",
      difficulte: 14,
      seuilMineur: 13,
      seuilMajeur: 26,
      blessure: 6,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Dents et griffes : très courte, 2d10+4 mag",
      experience: "Brutal +2, Rapide +2",
      aptitudes: [
        {
          nom: "La bête déchaînée",
          tag: "passive",
          texte:
            "L'Alébrujo bénéficie d'un bonus aux jets de dégâts égal au nombre de Peurs que vous possédez.",
        },
        {
          nom: "Sacrifice guahalan",
          tag: "action",
          texte:
            "Dépensez une Peur pour que l'Alébrujo dévore un Sbire situé jusqu'à Très courte portée, puis effacez un PB ou un Stress.",
        },
        {
          nom: "Hurlement du guahala",
          tag: "action",
          texte:
            "Cochez un Stress pour que l'Alébrujo pousse un hurlement. Chaque PJ jusqu'à Longue portée doit réussir un jet de réaction de Présence ou être temporairement Paniqué. Tant qu'il est Paniqué, un PJ coche un Stress quand il est mis en avant.",
        },
        {
          nom: "Déchirer et arracher",
          tag: "action",
          texte:
            "Dépensez une Peur pour effectuer une attaque standard avec avantage. Sur un succès, vous pouvez cocher un Stress pour effectuer une autre attaque standard contre une cible supplémentaire se trouvant à portée. Vous pouvez continuer à cocher du Stress pour effectuer des attaques supplémentaires jusqu'à ce que l'Alébrujo rate un jet d'attaque.",
        },
        {
          nom: "Spectacle brutal",
          tag: "réaction",
          texte:
            "Lorsque l'Alébrujo inflige des dégâts Graves, vous pouvez dépenser une Peur pour forcer toutes les cibles situées jusqu'à Courte portée à cocher un Stress.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "chef-berserker",
      palier: 2,
      type: "Meneur",
      categorie: "Guerrier",
      nom: "Berserk (alpha)",
      description:
        "Un commandant chevronné qui avale des élixirs magiques pour se transformer en être bestial et mener ses compagnons de meute à la chasse.",
      motivation:
        "accepter le changement, hurler à la lune, mener la meute, renverser les ennemis",
      difficulte: 14,
      seuilMineur: 13,
      seuilMajeur: 26,
      blessure: 6,
      stress: 4,
      modAttaque: 3,
      attaqueStandard: "Dents et griffes : mêlée, 2d10+2 phy",
      experience: "Chasse +3, Sens affûtés +2",
      aptitudes: [
        {
          nom: "Furie de la meute",
          tag: "passive",
          texte:
            "L'Alpha bénéficie d'un bonus de +1 à ses jets d'attaque pour chaque allié se trouvant jusqu'à Très courte portée de sa cible.",
        },
        {
          nom: "Aboyer à la lune",
          tag: "action",
          texte:
            "Une fois par scène, dépensez une Peur pour que chaque allié se trouvant jusqu'à Courte portée de l'Alpha efface un PB et un Stress.",
        },
        {
          nom: "Rage du berserk",
          tag: "réaction",
          texte:
            "La première fois dans une scène où l'Alpha coche son dernier Stress, il bénéficie d'un bonus de +6 aux jets de dégâts.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "banshee",
      palier: 2,
      type: "Traqueur",
      categorie: "Esprit",
      nom: "Banshie",
      description:
        "Un esprit féerique corrompu qui hante la nuit sous la forme d'un spectre élancé vêtu d'une robe vaporeuse et lumineuse.",
      motivation:
        "faire mourir de peur, hurler sinistrement, prendre en embuscade depuis l'intérieur d'objets solides, se lamenter de la vie et de la beauté perdues",
      difficulte: 14,
      seuilMineur: 9,
      seuilMajeur: 18,
      blessure: 5,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Ongles : mêlée, 2d6+1 mag",
      experience: "Orgueil +3, Colérique +3",
      aptitudes: [
        {
          nom: "Ectoplasme",
          tag: "passive",
          texte:
            "La Banshie est résistante aux dégâts physiques. Cochez un Stress pour avancer à Courte portée à travers des objets solides.",
        },
        {
          nom: "Terrifiant",
          tag: "passive",
          texte:
            "Lorsque la Banshie réussit une attaque, tous les PJ à Courte portée perdent un Espoir et vous gagnez une Peur.",
        },
        {
          nom: "Tactique effrayante",
          tag: "action",
          texte:
            "Jusqu'à trois fois par scène, dépensez une Peur pour que la Banshie se téléporte jusqu'à Très longue portée et effraie un PJ se trouvant en Mêlée. Le PJ coche 1d4 Stress. Si cela le contraint à cocher des PB, il perd aussi un Espoir.",
        },
        {
          nom: "Plainte de désespoir",
          tag: "action",
          texte:
            "Cochez un Stress pour que la Banshie pousse une plainte lugubre de douleur et d'angoisse. Tous les PJ jusqu'à Courte portée doivent faire un jet de réaction de Présence. Les cibles qui réussissent subissent 1d12+1 dégâts magiques. Celles qui échouent subissent le double des dégâts et sont repoussées à Courte portée.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "basilic",
      palier: 2,
      type: "Standard",
      categorie: "Monstre",
      nom: "Basilic",
      description:
        "Un varan à six pattes doté d'une tête de vautour, d'une colonne vertébrale hérissée de pointes et d'un regard pétrifiant.",
      motivation:
        "avancer lentement et sûrement, observer et attendre, savourer les proies pétrifiées, transformer tout le monde en pierre",
      difficulte: 14,
      seuilMineur: 8,
      seuilMajeur: 19,
      blessure: 4,
      stress: 4,
      modAttaque: 1,
      attaqueStandard: "Mâchoires & griffes : mêlée, 2d6+4 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Pétrifier",
          tag: "action",
          texte:
            "Dépenser une Peur pour forcer un PJ situé jusqu'à Longue portée à effectuer un jet de réaction d'Instinct. Sur un succès, il doit cocher un Stress. En cas d'échec, il est Figé. Si la cible est déjà Figée, elle est désormais Pétrifiée. Tant qu'il est Figé, le PJ doit cocher un Stress chaque fois qu'il agit, jusqu'à ce qu'il prenne un repos ou que le Basilic soit vaincu. Tant qu'il est Pétrifié, le PJ ne peut pas agir. L'état Pétrifié ne peut être effacé qu'en badigeonnant la cible de salive de Basilic.",
        },
        {
          nom: "Glurb !",
          tag: "action",
          texte:
            "Cochez un Stress pour que le Basilic dévore un PJ Pétrifié en Mêlée. La cible doit faire un acte de mort. 2 À 4)",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "behemoth-requin-terrestre",
      palier: 2,
      type: "Solo",
      categorie: "Monstre",
      nom: "Requin terrestre béhémoth",
      description:
        "Un Requin terrestre qui a vécu assez longtemps pour devenir une énorme monstruosité souterraine dotée d'une peau dure comme l'acier et de dents acérées comme des lames de rasoir.",
      motivation: "mordre, creuser, jaillir du sol",
      difficulte: 15,
      seuilMineur: 15,
      seuilMajeur: 28,
      blessure: 10,
      stress: 4,
      modAttaque: 2,
      attaqueStandard: "Gueule de dents acérées : très courte, 2d12+6 phy",
      experience: "Sous terre +4, Sanguinaire +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le Béhémoth peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "Fouisseur profond",
          tag: "passive",
          texte:
            "Le Béhémoth peut se déplacer sous terre aussi facilement que sur la terre ferme. Lorsqu'il se déplace, il peut choisir de s'enfouir ou de remonter à la surface. Lorsqu'il est sous terre, le Béhémoth est immunisé contre tous les dégâts, mais il ne peut pas attaquer.",
        },
        {
          nom: "Peau d'acier",
          tag: "passive",
          texte:
            "Tous les dégâts infligés au Béhémoth sont réduits d'un seuil.",
        },
        {
          nom: "Éruption violente",
          tag: "action",
          texte:
            "Le Béhémoth jaillit du sol, obligeant chaque PJ à Très courte portée à réussir un jet de réaction d'Agilité ou être renversé et Vulnérable jusqu'à ce qu'il effectue un jet d'action. Pour chaque PJ rendu ainsi Vulnérable, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "bete-spirituelle-guahalan",
      palier: 2,
      type: "Sbire",
      categorie: "Guahalan",
      nom: "Guahalan (bête spirituelle)",
      description: "Un esprit aux couleurs vives qui a la forme d'un animal.",
      motivation: "encercler, protéger, sacrifier",
      difficulte: 13,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 2,
      modAttaque: 1,
      attaqueStandard: "Morsure & griffes : mêlée, 5 mag",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (5)",
          tag: "passive",
          texte:
            "La Bête spirituelle est vaincue dès qu'elle subit des dégâts. Pour chaque tranche de 5 dégâts infligés à la Bête spirituelle, le PJ triomphe d'un Sbire de plus (qui doit se trouver à portée de l'attaque).",
        },
        {
          nom: "Forme éthérée",
          tag: "passive",
          texte:
            "La Bête spirituelle bénéficie d'une résistance aux dégâts physiques.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir une cible et mettre en avant toutes les Bêtes spirituelles guahalanes à Courte portée d'elle. Ces Sbires approchent de la cible jusqu'à être en Mêlée avec elle et font un jet d'attaque commun. Sur un succès, chacune inflige 5 dégâts magiques. Combinez ces dégâts.",
        },
        {
          nom: "Bombe bestiale",
          tag: "réaction",
          texte:
            "Lorsqu'une Bête spirituelle est vaincue, elle explose dans une flamme blanche et inflige 5 dégâts magiques aux créatures en Mêlée.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "momie-panthere",
      palier: 2,
      type: "Solo",
      categorie: "Momie",
      nom: "Inhumé (bête féline)",
      description:
        "Un grand squelette humanoïde mort-vivant dont la tête est un crâne de panthère.",
      motivation: "attaquer rapidement, déchiqueter, terrifier",
      difficulte: 15,
      seuilMineur: 12,
      seuilMajeur: 23,
      blessure: 7,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Griffes acérées : très courte, 2d12+2 phy",
      experience: "Féroce +2",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "La Bête féline peut être mise en avant jusqu'à 3 fois par tour de MJ. Vous devez dépenser de la Peur normalement pour la mettre en avant.",
        },
        {
          nom: "Frappe sanglante",
          tag: "passive",
          texte:
            "Un PJ qui coche au moins 3 PB à cause d'une attaque de la Bête féline doit cocher un PB de plus.",
        },
        {
          nom: "Feulement strident",
          tag: "action",
          texte:
            "Cochez un Stress pour obliger chacun des PJ jusqu'à Longue portée de la Bête féline à effectuer un jet de réaction de Présence. Les cibles qui échouent sont Ébranlées jusqu'à ce qu'elles effectuent un jet avec Espoir. Lorsque la Bête féline réussit une attaque contre un PJ Ébranlé, lancez deux fois le dé de dégâts et conservez le meilleur résultat, puis effacez l'état Ébranlé de la cible.",
        },
        {
          nom: "Moi seul",
          tag: "réaction",
          texte:
            "Lorsque la Bête féline apparaît pour la première fois, vous pouvez choisir de lui faire absorber l'essence de ses alliés. Éliminez immédiatement autant d'alliés que vous le souhaitez sur le champ de bataille, et gagnez une Peur pour chaque allié éliminé de cette manière.",
        },
        {
          nom: "Représailles féroces",
          tag: "réaction",
          texte:
            "Lorsque la Bête féline subit des dégâts à cause d'une attaque d'un PJ situé jusqu'à Très courte portée, vous pouvez cocher un Stress pour effectuer une attaque standard contre ce PJ.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "cabane-a-pattes-de-poulet",
      palier: 2,
      type: "Cogneur",
      categorie: "Artificielle",
      nom: "Cabane aux pattes de poulet",
      description:
        "Une grande cabane en bois qui se déplace sur des pattes de poulet géantes.",
      motivation: "courir et sauter, griffer, piétiner, protéger le maître",
      difficulte: 16,
      seuilMineur: 14,
      seuilMajeur: 27,
      blessure: 8,
      stress: 2,
      modAttaque: 2,
      attaqueStandard: "Pieds griffus : très courte, 2d10+3 phy",
      experience: "Forêts +2",
      aptitudes: [
        {
          nom: "Véloce",
          tag: "passive",
          texte:
            "La Cabane peut se déplacer jusqu'à Longue portée lorsqu'elle est mise en avant.",
        },
        {
          nom: "Double frappe",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer deux attaques standard. Si les deux attaques touchent une même cible, leurs dégâts s'additionnent.",
        },
        {
          nom: "Immobiliser",
          tag: "réaction",
          texte:
            "Quand la Cabane réussit une attaque standard, vous pouvez cocher un Stress pour Bloquer temporairement la cible. Quand elle se déplace, la Cabane traîne la cible Bloquée avec elle.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "chantre-d-esprits-guahalan",
      palier: 2,
      type: "Soutien",
      categorie: "Guahalan",
      nom: "Guahalan (chante-esprit)",
      description: "Un invocateur métamorphe, doté de traits bestiaux.",
      motivation: "abjurer, invoquer, renforcer",
      difficulte: 14,
      seuilMineur: 9,
      seuilMajeur: 18,
      blessure: 4,
      stress: 6,
      modAttaque: 2,
      attaqueStandard: "Flamme spirituelle : courte, 2d6+4 mag",
      experience: "Rituel +3, Histoire antique +2",
      aptitudes: [
        {
          nom: "Libérer la bête",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Chante-esprit prenne une forme bestiale. Sous cette forme, il bénéficie d'un bonus aux jets d'attaque et de dégâts égal au nombre de Stress qu'il a coché. De plus, il peut se déplacer jusqu'à Longue portée au lieu de Courte portée avant d'effectuer une action.",
        },
        {
          nom: "Invocateur des bêtes",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Chante-esprit invoque 2d4 Bêtes spirituelles guahalanes à Très courte portée et mettez-en immédiatement une en avant.",
        },
        {
          nom: "Fureur des esprits",
          tag: "action",
          texte:
            "Cochez un Stress pour mettre en avant un nombre quelconque de Bêtes spirituelles guahalanes à Très courte portée. Chacune d'elles se déplace à portée de Mêlée du PJ le plus proche et effectue une attaque standard. Si plusieurs attaques touchent une même cible, leurs dégâts s'additionnent.",
        },
        {
          nom: "Sacrifice spirituel",
          tag: "réaction",
          texte:
            "Lorsque le Chante-esprit subit des dégâts alors qu'il est à Très courte portée d'une Bête spirituelle guahalane, vous pouvez dépenser une Peur pour sacrifier la Bête spirituelle et annuler les dégâts.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "chevalier-dragon",
      palier: 2,
      type: "Cogneur",
      categorie: "Millitaire",
      nom: "Chevalier dragon",
      description:
        "Un chevalier revêtu d'une armure de plates draconique et coiffé d'un casque en forme de tête de dragon.",
      motivation:
        "déséquilibrer les adversaires, frapper depuis les hauteurs, prendre de la distance, profiter d'une ouverture",
      difficulte: 15,
      seuilMineur: 15,
      seuilMajeur: 30,
      blessure: 5,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Lance d'arçon : très courte, 2d12+3 phy",
      experience: "Joutes +2",
      aptitudes: [
        {
          nom: "Position surélevée",
          tag: "passive",
          texte:
            "Le chevalier bénéficie d'un avantage lors des attaques menées contre des cibles situées en contrebas.",
        },
        {
          nom: "Frappe bondissante",
          tag: "action",
          texte:
            "Cochez un Stress pour que le Chevalier bondisse à portée de Mêlée d'une cible située jusqu'à Longue portée et effectue une attaque contre elle. Sur un succès, la cible subit 1d12 dégâts physiques supplémentaires. Elle doit également cocher un Emplacement d'armure sans bénéficier de son effet (elle peut tout de même en cocher un autre pour réduire les dégâts).",
        },
        {
          nom: "Réplique",
          tag: "réaction",
          texte:
            "Lorsque le Chevalier rate une attaque standard, vous pouvez dépenser une Peur pour relancer l'attaque avec un avantage.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "chien-illusoire",
      palier: 2,
      type: "Traqueur",
      categorie: "Bête",
      nom: "Chien miroir",
      description:
        "Un canidé magique féroce aux yeux brillants et doté de deux queues barbelées, semblables à des fouets. Il sème la confusion chez ses adversaires en créant un double illusoire de lui-même.",
      motivation:
        "jouer avec la nourriture, prendre une proie en embuscade, ruser et tromper, tuer pour le plaisir",
      difficulte: 14,
      seuilMineur: 9,
      seuilMajeur: 17,
      blessure: 4,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Coup de queue barbelée : très courte, 2d8+2 phy",
      experience: "Ombres +3",
      aptitudes: [
        {
          nom: "Bête clignotante",
          tag: "passive",
          texte:
            "Au début du combat, placez jusqu'à Courte portée un double du Chien miroir. Le Chien miroir occupe à la fois son espace et celui de son double. Le double peut se déplacer lorsque le Chien miroir est mis en avant, et ce dernier peut cibler des ennemis avec ses attaques comme s'il se trouvait à la place de son double. Lorsque le Chien miroir ou son double est attaqué, l'attaquant lance un d6. Sur un résultat pair, il cible le Chien miroir. Sur un résultat impair, il cible son double et l'attaque échoue. Si une attaque réussit contre le Chien miroir, le double disparaît jusqu'à ce que vous dépensiez une Peur pour le faire réapparaître.",
        },
        {
          nom: "Double frappe",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer deux attaques standard, Si les deux attaques touchent une même cible, leurs dégâts s'additionnent.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "elephant",
      palier: 2,
      type: "Cogneur",
      categorie: "Bête",
      nom: "Éléphant",
      description:
        "Un énorme pachyderme doté de grandes oreilles et d'une trompe préhensile.",
      motivation: "protéger le troupeau, se nourrir de végétaux, socialiser",
      difficulte: 15,
      seuilMineur: 14,
      seuilMajeur: 28,
      blessure: 6,
      stress: 3,
      modAttaque: 3,
      attaqueStandard: "Pattes et défenses : très courte, 2d12 phy",
      experience: "Gigantesque +2, N'oublie jamais +2",
      aptitudes: [
        {
          nom: "Piétiner",
          tag: "action",
          texte:
            "Dépensez une Peur pour que l'Éléphant charge en ligne droite jusqu'à Longue portée. Chaque cible sur sa trajectoire doit effectuer un jet de réaction d'Agilité ou subir 2d10+3 dégâts physiques.",
        },
        {
          nom: "Projeter",
          tag: "réaction",
          texte:
            "Lorsque l'Éléphant réussit une attaque standard, vous pouvez dépenser une Peur pour qu'il projette la cible vers un autre emplacement jusqu'à Courte portée et lui inflige 1d12 points de dégâts supplémentaires.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "epouvantail",
      palier: 2,
      type: "Standard",
      categorie: "Artificielle",
      nom: "Épouvantail",
      description:
        "Une botte de paille façonnée en forme humaine, vêtue de haillons et animée par une âme emprisonnée.",
      motivation: "griffer et lacérer, se reconstituer",
      difficulte: 15,
      seuilMineur: 7,
      seuilMajeur: 15,
      blessure: 4,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Faux : mêlée, 2d6+1 phy",
      experience: "Champs +2, Oiseaux +2",
      aptitudes: [
        {
          nom: "Fait de paille",
          tag: "passive",
          texte:
            "L'Épouvantail est résistant aux dégâts physiques, mais le feu lui inflige le double des dégâts.",
        },
        {
          nom: "Vision terrifiante",
          tag: "action",
          texte:
            "Dépensez une Peur pour que l'Épouvantail fixe du regard un PJ situé à Très courte portée, lui infligeant 2d8 dégâts magiques et le rendant Vulnérable jusqu'à ce qu'il effectue un jet avec Espoir.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "garde-d-elite-momie",
      palier: 2,
      type: "Standard",
      categorie: "Momie",
      nom: "Inhumé (garde d'élite)",
      description:
        "Un soldat mort-vivant d'élite enterré aux côtés de son impératrice pour protéger le tombeau contre le pillage et la profanation.",
      motivation:
        "frapper de concert, protéger l'impératrice, se mettre en formation",
      difficulte: 15,
      seuilMineur: 9,
      seuilMajeur: 18,
      blessure: 4,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Lame incurvée : mêlée, 2d10+2 phy",
      experience: "Soldat +3",
      aptitudes: [
        {
          nom: "Formation de combat",
          tag: "passive",
          texte:
            "Le Garde bénéficie d'un bonus de +1 à sa Difficulté pour chaque allié se trouvant jusqu'à Très courte portée.",
        },
        {
          nom: "Javelot",
          tag: "action",
          texte:
            "Effectuez une attaque contre une cible jusqu'à Très longue portée. Sur un succès, vous infligez 2d6+2 dégâts physiques.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "garde-centaure",
      palier: 2,
      type: "Distant",
      categorie: "Millitaire",
      nom: "Centaure gardien",
      description:
        "Un gardien mi-homme, mi-cheval qui patrouille aux confins de contrées idylliques, épargnées par la civilisation.",
      motivation:
        "vivre en harmonie avec la nature, protéger la nature sauvage, tirer parti de la mobilité et de la distance pour repousser les intrus",
      difficulte: 14,
      seuilMineur: 10,
      seuilMajeur: 19,
      blessure: 5,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Arc recourbé : longue, 2d8+4 phy",
      experience: "Nature +2, Philosophie +2",
      aptitudes: [
        {
          nom: "Manœuvre de prise en tenaille",
          tag: "passive",
          texte:
            "Lorsque le Gardien effectue une attaque standard contre une cible en Mêlée avec un ou plusieurs de ses alliés, il bénéficie d'un bonus de +2 au jet d'attaque.",
        },
        {
          nom: "Œil du sage",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer une attaque standard. Le Gardien a un avantage lors du jet d'attaque et obtient un coup critique sur un résultat de 19 à 20.",
        },
        {
          nom: "Piétiner",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Gardien galope en ligne droite jusqu'à Longue portée. Toutes les cibles sur sa trajectoire doivent faire un jet de réaction d'Agilité. Celles qui réussissent subissent 1d6+2 dégâts physiques. Celles qui échouent subissent le double des dégâts et doivent cocher un Stress.",
        },
        {
          nom: "Volée rapide",
          tag: "réaction",
          texte:
            "Lorsque le Gardien effectue une attaque standard, vous pouvez cocher autant de Stress que vous le souhaitez pour cibler autant de créatures supplémentaires se trouvant à portée.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "gargouille",
      palier: 2,
      type: "Cogneur",
      categorie: "Artificielle",
      nom: "Gargouille",
      description:
        "Une statue animée par magie, ressemblant à une bête ou à un démon terrifiant.",
      motivation:
        "attaquer en piqué, se dissimuler à la vue de tous, surveiller",
      difficulte: 13,
      seuilMineur: 14,
      seuilMajeur: 28,
      blessure: 8,
      stress: 2,
      modAttaque: 2,
      attaqueStandard: "Griffes de pierre : mêlée, 2d10+3 phy",
      experience: "Camouflage +4, Ruines +3",
      aptitudes: [
        {
          nom: "Non-vivante",
          tag: "passive",
          texte:
            "La Gargouille bénéficie d'une résistance aux dégâts magiques.",
        },
        {
          nom: "Frappe en piqué",
          tag: "action",
          texte:
            "Choisissez un point jusqu'à Longue portée. La Gargouille se déplace jusqu'à ce point et effectue une attaque standard contre une cible sur sa trajectoire.",
        },
        {
          nom: "Lacération pétrifiante",
          tag: "réaction",
          texte:
            "Lorsque la Gargouille inflige des dégâts, la cible doit réussir un jet de réaction de Force ou devenir Vulnérable. Si la cible est déjà Vulnérable, elle est désormais Bloquée. Si la cible est déjà Vulnérable et Bloquée, elle doit effectuer un acte de mort. Un PJ peut se débarrasser de ces états en dépensant un Espoir pour chacun d'eux.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "traqueur",
      palier: 2,
      type: "Solo",
      categorie: "Monstre",
      nom: "Traque-gueule",
      description:
        "Une boule charnue et flottante composée de dents, dotée de nombreux yeux et d'un faisceau de tentacules buccaux qui projettent des rayons magiques.",
      motivation:
        "prendre les rivaux en embuscade, rechercher des richesses, tirer des rayons",
      difficulte: 15,
      seuilMineur: 10,
      seuilMajeur: 20,
      blessure: 8,
      stress: 6,
      modAttaque: 2,
      attaqueStandard: "Tentacules buccaux : très courte, 2d6+3 phy",
      experience: "Magie +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le Traque-gueule peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Halitose anti-mystique",
          tag: "passive",
          texte:
            "L'haleine rance du Traque-gueule crée un miasme invisible qui neutralise la magie. Une attaque, une aptitude ou un sort qui inflige des dégâts magiques ou produit un effet magique échoue automatiquement s'il est utilisé jusqu'à Courte portée du Traque-gueule.",
        },
        {
          nom: "Rayons-tentacules",
          tag: "action",
          texte:
            "Cochez un Stress pour attaquer une cible jusqu'à Longue portée. Sur un succès, lancez un d8 pour déterminer une attaque de rayon aléatoire ou dépensez une Peur pour la choisir : 1. Captiver. Le Traque-gueule Captive une cible. Tant qu'elle est Captivée, la cible considère le Traque-gueule comme un ami et ne peut pas l'attaquer. De plus, lorsqu'un PJ effectue un jet avec Peur, un PJ Captivé doit cocher un Stress ou attaquer une cible choisie par le Traque-gueule. Un PJ Captivé doit réussir un jet d'Instinct (16) pour se débarrasser de cet état. 2. Corroder. La cible subit 2d8 dégâts magique et doit cocher un Emplacement d'armure sans en recevoir les bénéfices (mais elle peut tout de même en dépenser un autre pour réduire les dégâts). Si elle ne le peut pas, les dégâts sont doublés. 3. Condamner. La cible doit cocher tous ses PB, mais elle peut dépenser n'importe quel nombre d'Espoirs pour réduire d'autant les PB cochés. 4. Hypnotiser. La cible sombre dans une Transe profonde et ne peut agir que pour tenter de se réveiller. Cet état persiste jusqu'à ce que la cible subisse des dégâts ou se réveille en réussissant un jet de Présence (16). 5. Paralyser. La cible se fige sur place, devenant Vulnérable et Bloquée jusqu'à ce qu'elle coche 2 Stress. 6. Calciner. La cible subit 2d8 dégâts magiques directs. 7. Effrayer. La cible est Effrayée. Tant qu'elle est Effrayée, la cible ne peut effectuer aucune action autre que de fuir le combat ou essayer de se débarrasser de sa terreur. De plus, elle doit cocher un Stress chaque fois que vous dépensez de la Peur. La cible peut se débarrasser de cet état en réussissant un jet de Présence (16). 8. Ralentir. La cible devient Vulnérable et doit cocher un Stress pour se déplacer tant qu'elle n'a pas dépensé 2 Espoirs.",
        },
        {
          nom: "Coup de langue sangsue",
          tag: "réaction",
          texte:
            "Avec une attaque standard réussie, vous pouvez dépenser une Peur pour effacer un nombre de Stress égal au nombre de PB coché par la cible.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "mimique",
      palier: 2,
      type: "Standard",
      categorie: "Monstre",
      nom: "Simulacre vorace",
      description:
        "Un prédateur métamorphe qui prend l'apparence d'objets inanimés pour attirer des proies imprudentes à portée de ses attaques.",
      motivation:
        "avaler sans mâcher, guetter, prendre en embuscade, prendre une apparence anodine",
      difficulte: 14,
      seuilMineur: 8,
      seuilMajeur: 19,
      blessure: 4,
      stress: 4,
      modAttaque: 1,
      attaqueStandard: "Dents claquantes : mêlée, 2d6+4 phy",
      experience: "Imitation +5, Affamé +3",
      aptitudes: [
        {
          nom: "Attaque de langue",
          tag: "action",
          texte:
            "Cochez un Stress pour attaquer une cible à Courte portée. Sur un succès, la cible est attirée à portée de Mêlée du Simulacre et Bloquée jusqu'à ce qu'elle parvienne à s'échapper en réussissant un jet de Force. De plus, vous pouvez dépenser une Peur pour activer l'aptitude Dévorer du Simulacre contre la cible.",
        },
        {
          nom: "Dévorer",
          tag: "action",
          texte:
            "Attaquez une cible en Mêlée. Sur un succès, le Simulacre Avale sa cible. Tant qu'elle est Avalée, la cible est Bloquée et coche un PB quand le Simulacre est mis en avant. Le Simulacre régurgite toutes les créatures Avalées quand il subit des dégâts Majeurs ou Graves.",
        },
        {
          nom: "Jamais seul",
          tag: "action",
          texte:
            "Dépensez une Peur pour révéler qu'un autre objet sur le champ de bataille est en réalité un Simulacre vorace, puis mettez-le immédiatement en avant.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "imperatrice-momie",
      palier: 2,
      type: "Meneur",
      categorie: "Momie",
      nom: "Inhumé (impératrice)",
      description:
        "La souveraine morte-vivante d'un royaume oublié. Elle a subi des rites funéraires blasphématoires pour empêcher son âme de passer dans l'au-delà.",
      motivation: "commander les subordonnés, maudire les envahisseurs",
      difficulte: 16,
      seuilMineur: 12,
      seuilMajeur: 24,
      blessure: 6,
      stress: 5,
      modAttaque: 2,
      attaqueStandard: "Balayage : mêlée, 2d8+2 phy",
      experience: "Gouvernant +4, Mort-vivant +2",
      aptitudes: [
        {
          nom: "Carcasse vide",
          tag: "passive",
          texte: "L'Impératrice est résistante aux dégâts physiques.",
        },
        {
          nom: "Organes manquants",
          tag: "passive",
          texte:
            "Les organes internes de l'Impératrice ont été prélevés et placés dans six récipients en cristal dissimulés dans son tombeau. Chaque fois que les PJ en trouvent un et le détruisent, l'Impératrice coche un PB.",
        },
        {
          nom: "Chaînes de saisie",
          tag: "action",
          texte:
            "Cochez un Stress pour que l'Impératrice cible une créature jusqu'à Courte portée et tente de la ligoter par télékinésie à l'aide de ses chaînes funéraires. Effectuez une attaque contre une cible jusqu'à Courte portée. Sur un succès, l'Impératrice attire la cible en Mêlée, inflige 2d8 dégâts physiques et la Bloque temporairement.",
        },
        {
          nom: "Obéissance éternelle",
          tag: "action",
          texte:
            "Jusqu'à trois fois par scène, vous pouvez dépenser une Peur pour mettre en avant autant d'alliés que vous le souhaitez situés jusqu'à Courte portée. Si plusieurs attaques touchent une même cible, leurs dégâts s'additionnent.",
        },
        {
          nom: "Caresse maudite",
          tag: "réaction",
          texte:
            "Lorsque l'Impératrice réussit une attaque standard contre un PJ, vous pouvez dépenser une Peur pour activer un compte à rebours funeste (1d6+1) pour ce PJ. Il diminue quand un PJ effectue un jet avec Peur. Quand il arrive à terme, le PJ coche tous ses PB et effectue un acte de mort. Si l'Impératrice est vaincue ou que les PJ se reposent, tous les comptes à rebours funestes cessent.",
        },
        {
          nom: "Transformation finale (Changement de phase)",
          tag: "réaction",
          texte:
            "Lorsque l'Impératrice coche son dernier PB, remplacez-la par une Bête féline inhumée et mettez-la immédiatement en avant.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "initie-berserker",
      palier: 2,
      type: "Standard",
      categorie: "Guerrier",
      nom: "Berserk (initié)",
      description:
        "Un guerrier enragé qui ingère des potions rituelles afin d'améliorer ses capacités physiques avec des aspects d'une bête prédatrice.",
      motivation:
        "danser autour du feu, hurler à la lune, se coordonner avec le reste de la meute",
      difficulte: 13,
      seuilMineur: 9,
      seuilMajeur: 18,
      blessure: 4,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Dents et griffes : mêlée, 2d10 phy",
      experience: "Chasse +3",
      aptitudes: [
        {
          nom: "Furie de la meute",
          tag: "passive",
          texte:
            "L'Initié bénéficie d'un bonus de +1 à ses jets d'attaque pour chaque allié se trouvant jusqu'à Très courte portée de sa cible.",
        },
        {
          nom: "Rage du berserk",
          tag: "réaction",
          texte:
            "La première fois dans une scène où l'Initié coche son dernier Stress, il bénéficie d'un bonus de +4 aux jets de dégâts.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "jack-o-lantern",
      palier: 2,
      type: "Sbire",
      categorie: "Royaume",
      nom: "Citrouille-lanterne",
      description:
        "Une citrouille ou une autre courge flottante sur laquelle on a sculpté un visage. L'âme qui y est emprisonnée émet une lueur surnaturelle.",
      motivation: "flotter, mordre, raconter des histoires effrayantes, rire",
      difficulte: 14,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: 2,
      attaqueStandard: "Mastication : mêlée, 6 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (4)",
          tag: "passive",
          texte:
            "La Citrouille-lanterne est vaincue dès qu'elle subit des dégâts. Pour chaque tranche de 4 dégâts infligés à la Citrouille-lanterne, le PJ triomphe d'un Sbire de plus (qui doit se trouver à portée de l'attaque).",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir une cible et mettre en avant toutes les Citrouilles-lanternes à Courte portée d'elle. Ces Sbires approchent de la cible jusqu'à être en Mêlée avec elle et font un jet d'attaque commun. Sur un succès, chacun inflige 6 dégâts physiques. Combinez ces dégâts.",
        },
        {
          nom: "Ricanement terrifiant",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ à Très courte portée effectue un jet avec Peur, vous pouvez cocher un Stress pour gagner une Peur supplémentaire.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "lutin",
      palier: 2,
      type: "Sbire",
      categorie: "Fée",
      nom: "Farfadet",
      description:
        "Un minuscule guerrier ailé qui attaque les intrus à l'aide de flèches empoisonnées.",
      motivation:
        "éviter d'être repéré, laisser le poison agir, protéger la nature sauvage",
      difficulte: 13,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: 0,
      attaqueStandard: "Flèches acérées : courte, 5 phy",
      experience: "Discrétion +2, Vengeur +2",
      aptitudes: [
        {
          nom: "Sbire (5)",
          tag: "passive",
          texte:
            "Le Farfadet est vaincu dès qu'il subit des dégâts. Pour chaque tranche de 5 dégâts infligés au Farfadet, le PJ triomphe d'un Sbire de plus (qui doit se trouver à portée de l'attaque).",
        },
        {
          nom: "Art de l'invisibilité",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Farfadet soit Caché jusqu'à ce qu'il attaque.",
        },
        {
          nom: "Poison de pétales de rêve",
          tag: "action",
          texte:
            "Lorsque le Farfadet réussit une attaque standard, vous pouvez dépenser une Peur pour que la cible soit Somnolente jusqu'à ce qu'elle subisse des dégâts. Tant qu'elle est Somnolente, la cible doit effectuer un jet de réaction de Présence avant de faire un jet d'action. En cas d'échec, elle coche 2 Stress ou s'endort jusqu'à ce qu'elle subisse des dégâts.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "macon-momie",
      palier: 2,
      type: "Sbire",
      categorie: "Momie",
      nom: "Inhumé (tailleur de pierre)",
      description:
        "Un malheureux ouvrier mort-vivant, tiré au sort pour murer de l'intérieur le tombeau de son impératrice.",
      motivation:
        "ne jamais cesser de travailler, se sacrifier pour l'impératrice",
      difficulte: 12,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: -1,
      attaqueStandard: "Marteau et burin : mêlée, 5 phy",
      experience: "Bâtisseur +2",
      aptitudes: [
        {
          nom: "Sbire (5)",
          tag: "passive",
          texte:
            "Le Tailleur de pierre est vaincu dès qu'il subit des dégâts. Pour chaque tranche de 5 dégâts infligés au Tailleur de pierre, le PJ triomphe d'un Sbire de plus (qui doit se trouver à portée de l'attaque).",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir une cible et mettre en avant tous les Tailleurs de pierre inhumés situés à Courte portée de cette dernière. Ces Sbires approchent de la cible jusqu'à être en Mêlée avec elle et font un jet d'attaque commun. Sur un succès, chacun inflige 5 dégâts physiques. Combinez ces dégâts.",
        },
        {
          nom: "Le travail ne s'arrête jamais",
          tag: "réaction",
          texte:
            "Lorsque le Tailleur de pierre est vaincu par une attaque infligeant des dégâts physiques, vous pouvez dépenser une Peur pour effacer les PB et le Stress du Tailleur de pierre.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "mange-rouille",
      palier: 2,
      type: "Standard",
      categorie: "Insecte",
      nom: "Mange-rouille",
      description:
        "Un cafard de la taille d'un poney recouvert d'une chitine corrosive qui fait rouiller le métal.",
      motivation:
        "détecter le métal, éviter d'être repéré, se nourrir de rouille",
      difficulte: 12,
      seuilMineur: 10,
      seuilMajeur: 18,
      blessure: 5,
      stress: 2,
      modAttaque: 1,
      attaqueStandard: "Morsure : mêlée, 2d6+4 phy",
      experience: "Reniflement +3",
      aptitudes: [
        {
          nom: "Phéromones suffocantes",
          tag: "passive",
          texte:
            "Un PJ qui effectue un jet d'action à Très courte portée du Mange-rouille doit réussir un jet de réaction d'Instinct ou cocher un Stress.",
        },
        {
          nom: "Contact oxydant",
          tag: "passive",
          texte:
            "La carapace du Mange-rouille est recouverte d'un acide corrosif qui ronge et fait rouiller le métal. Lorsqu'un PJ à portée de Mêlée du Mange-rouille réussit une attaque contre celui-ci avec une arme en métal, réduisez le dé de dégâts de l'arme d'un cran (par exemple, de d8 à d6 ou de d6 à d4). Si le dé de dégâts d'une arme passe en dessous d'un d4, celle-ci se désagrège et se transforme en rouille. Puis le Mange-rouille dévore le tas de rouille et efface un PB.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "marcheur-de-la-ruche",
      palier: 2,
      type: "Standard",
      categorie: "Insecte",
      nom: "Rucheur",
      description:
        "Un cadavre envahi et manipulé par une colonie d'abeilles nécrophages.",
      motivation: "envelopper les proies de miel, protéger la ruche",
      difficulte: 12,
      seuilMineur: 11,
      seuilMajeur: 24,
      blessure: 3,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Poing pourri : mêlée, 2d6+3 phy",
      experience: "Carnivore +2",
      aptitudes: [
        {
          nom: "Miel de sang",
          tag: "action",
          texte:
            "Le Rucheur régurgite un miel épais et cramoisi sur toutes les cibles situées entre lui et un point à Courte portée. Chaque cible sur cette ligne doit réussir un jet de réaction d'Agilité ou subir 2d8 dégâts magiques et, le miel se solidifiant, être temporairement Bloquée.",
        },
        {
          nom: "Éruption d'abeilles",
          tag: "réaction",
          texte:
            "Lorsque le Rucheur coche des PB, des abeilles furieuses jaillissent de son corps pour le protéger. Chaque cible à Très courte portée doit réussir un jet de réaction d'Instinct ou subir 1d8 dégâts physiques directs pour chaque PB coché par le Rucheur. Les cibles Bloquées ratent automatiquement le jet de réaction.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "metamorphe-guahalan",
      palier: 2,
      type: "Standard",
      categorie: "Guahalan",
      nom: "Guahalan (changeur)",
      description: "Un guerrier masqué métamorphe, doté de traits bestiaux.",
      motivation: "s'enfuir, tirer profit, lancer de la fumée",
      difficulte: 15,
      seuilMineur: 9,
      seuilMajeur: 18,
      blessure: 4,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Massue de guerre : mêlée, 2d8+4 phy",
      experience: "Chasseur +2, Trappeur +2",
      aptitudes: [
        {
          nom: "Libérer la bête",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Changeur prenne une forme bestiale. Sous cette forme, il bénéficie d'un bonus aux jets d'attaque et de dégâts égal au nombre de Stress qu'il a coché. De plus, il peut se déplacer jusqu'à Longue portée au lieu de Courte portée avant d'effectuer une action.",
        },
        {
          nom: "Attaque en meute",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer une attaque standard. Sur un succès, l'attaque bénéficie d'un bonus aux dégâts égal au nombre d'autres Changeurs à Très courte portée de la cible.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "necropretre-momie",
      palier: 2,
      type: "Soutien",
      categorie: "Momie",
      nom: "Inhumé (nécroprêtre)",
      description:
        "Un nécromancien chargé de préserver la vie de l'impératrice au-delà de la mort.",
      motivation:
        "dompter le temps, manier la mort comme une arme, renforcer les alliés, servir l'impératrice, tenir les ennemis en échec",
      difficulte: 13,
      seuilMineur: 8,
      seuilMajeur: 16,
      blessure: 3,
      stress: 7,
      modAttaque: 2,
      attaqueStandard: "Rayon de mort : longue, 2d6+2 mag",
      experience: "Magie noire +4, Protection +2",
      aptitudes: [
        {
          nom: "Vivifier",
          tag: "action",
          texte:
            "Cochez un Stress pour choisir jusqu'à trois alliés jusqu'à Longue portée. Chacun d'eux est avantagé pour son prochain jet d'attaque.",
        },
        {
          nom: "Ultime étreinte",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir un PJ jusqu'à Longue portée. Des mains squelettiques jaillissent du sol aux pieds du PJ et le Bloquent jusqu'à ce qu'il se libère en réussissant un jet de Force. Quand une cible ainsi Bloquée dépense de l'Espoir, vous gagnez une Peur.",
        },
        {
          nom: "Toucher glacial",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer une attaque standard contre une cible située en Mêlée. Sur un succès la cible subit des dégâts standard et doit cocher 1d4 Stress. Si à cause de cette attaque la cible coche son dernier Stress, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "nuee-de-corbeaux-decharne-3-pb",
      palier: 2,
      type: "Horde",
      categorie: "Mort-vivant",
      nom: "Volée de fiélons ailés (3/PB)",
      description:
        "Une nuée de corbeaux morts-vivants, dont les yeux brillent d'une lumière nécroplasmique.",
      motivation:
        "croasser sans cesse, griffer les visages, picorer les yeux, voleter dans les airs",
      difficulte: 14,
      seuilMineur: 10,
      seuilMajeur: 20,
      blessure: 5,
      stress: 3,
      modAttaque: 0,
      attaqueStandard: "Coup de bec et griffes : mêlée, 2d6+2 mag",
      experience: "Nuée +2, Voler +2",
      aptitudes: [
        {
          nom: "Horde (1d4+1)",
          tag: "passive",
          texte:
            "Lorsque la Volée a coché au moins la moitié de ses PB, son attaque standard n'inflige plus que 1d6+1 dégâts physiques.",
        },
        {
          nom: "Cacophonie insupportable",
          tag: "action",
          texte:
            "Cochez un Stress pour obliger chacun des PJ jusqu'à Très courte portée à effectuer un jet de réaction d'Instinct. Les cibles qui échouent doivent dépenser un Espoir ou devenir Vulnérables jusqu'à ce qu'elles infligent des dégâts à la Volée ou que celle-ci soit vaincue.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "ours-oie",
      palier: 2,
      type: "Cogneur",
      categorie: "Bête",
      nom: "Ours à plumes",
      description: "Un grizzli au pelage duveteux et à la tête d'oie géante.",
      motivation:
        "chasser en duo, conduire les proies vers une embuscade, se battre jusqu'à la mort",
      difficulte: 15,
      seuilMineur: 14,
      seuilMajeur: 28,
      blessure: 7,
      stress: 4,
      modAttaque: 3,
      attaqueStandard:
        "Dents d'oie et griffes d'ours : très courte, 2d12+2 phy",
      experience: "Points d'eau +3, Sens affûtés +3",
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "L'Ours à plumes peut être mis en avant jusqu'à deux fois par tour de MJ. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "Double frappe",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer deux attaques standard. Si les deux attaques touchent une même cible, leurs dégâts s'additionnent.",
        },
        {
          nom: "Cacardement effroyable",
          tag: "action",
          texte:
            "Dépensez une Peur pour que l'Ours à plumes émette un cacardement terrifiant et assourdissant. Tous les PJ jusqu'à Courte portée doivent faire un jet de réaction de Présence. Les cibles qui échouent doivent cocher un Stress, s'éloigner de l'Ours à plumes jusqu'à Longue portée et deviennent Vulnérables jusqu'à ce que l'Ours à plumes leur inflige des dégâts. Les cibles qui réussissent cochent un Stress ou s'éloignent à Longue portée de l'Ours à plumes.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "pangolin-sinistre",
      palier: 2,
      type: "Cogneur",
      categorie: "Bête",
      nom: "Pangolati effroyable",
      description:
        "Un hybride entre un pangolin et un coati de la taille d'une calèche, recouvert d'une carapace. Il a une queue tranchante qu'il utilise pour projeter des écailles acérées comme des lames de rasoir.",
      motivation:
        "s'enfuir avec un repas, découper et hacher, s'exposer au danger",
      difficulte: 14,
      seuilMineur: 14,
      seuilMajeur: 28,
      blessure: 7,
      stress: 4,
      modAttaque: 2,
      attaqueStandard: "Coup de queue : très courte, 2d12+3 phy",
      experience: "Escalade +3, Pistage olfactif +3",
      aptitudes: [
        {
          nom: "Mangeur d'armure",
          tag: "passive",
          texte:
            "Lorsqu'un Pangolati réussit une attaque contre un PJ, ce dernier doit cocher un Emplacement d'armure supplémentaire pour réduire la gravité des dégâts.",
        },
        {
          nom: "Rotation tranchante",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Pangolati effectue rapidement une rotation sur lui-même. Toutes les cibles à Très courte portée doivent réussir un jet de réaction d'Agilité ou subir 2d8 dégâts physiques.",
        },
        {
          nom: "Projection de lame",
          tag: "action",
          texte:
            "Cochez un Stress pour que le Pangolati détende sa queue pour projeter une écaille de son armure tranchante comme un rasoir. Effectuez une attaque contre une cible jusqu'à Longue portée. Sur un succès, l'attaque inflige 2d6+10 dégâts physiques.",
        },
        {
          nom: "Écailles de kératine",
          tag: "réaction",
          texte:
            "Lorsque le Pangolati devrait cocher des PB à la suite d'une attaque, vous pouvez cocher un Stress pour qu'il en coche un de moins.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "pieuvre-geante",
      palier: 2,
      type: "Solo",
      categorie: "Aquatique",
      nom: "Pieuvre géante",
      description:
        "Un mollusque aquatique monstrueux, doté de huit bras munis de ventouses et d'une mâchoire dure en forme de bec.",
      motivation:
        "chasser des proies, écraser et mordre, empoigner, harceler les voiliers",
      difficulte: 14,
      seuilMineur: 13,
      seuilMajeur: 26,
      blessure: 10,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Flagellation tentaculaire : courte, 2d10 phy",
      experience: "Intelligent +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "La Pieuvre peut être mise en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "Armée et dangereuse",
          tag: "passive",
          texte:
            "Lorsque la Pieuvre apparaît pour la première fois, placez un d8 sur ce bloc de stats avec la face 8 visible. Lorsque la Pieuvre réussit une attaque standard contre un PJ, vous pouvez ajouter la valeur du dé aux dégâts infligés. Une fois que vous avez ajouté sa valeur à un jet, vous réduisez de 1 la valeur du dé.",
        },
        {
          nom: "Empoigner",
          tag: "action",
          texte:
            "Lorsque la Pieuvre réussit une attaque standard, vous pouvez dépenser une Peur pour qu'elle Empoigne la cible. Tant qu'elle est Empoignée, la cible est Bloquée et Vulnérable jusqu'à ce qu'elle parvienne à se libérer en réussissant un jet de Force ou de Finesse.",
        },
        {
          nom: "Broyer",
          tag: "action",
          texte:
            "Cochez un Stress pour infliger 3d8 dégâts physiques directs à une cible Empoignée par la Pieuvre.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "requin-terrestre",
      palier: 2,
      type: "Cogneur",
      categorie: "Monstre",
      nom: "Requin terrestre",
      description: "Un requin quadrupède qui « nage » sous terre.",
      motivation: "creuser, jaillir du sol, tourner autour de la proie",
      difficulte: 14,
      seuilMineur: 14,
      seuilMajeur: 25,
      blessure: 7,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Gueule de dents acérées : très courte, 2d10+2 phy",
      experience: "Sous terre +3, Sanguinaire +2",
      aptitudes: [
        {
          nom: "Fouissage",
          tag: "passive",
          texte:
            "Le Requin terrestre peut se déplacer sous terre aussi facilement que sur la terre ferme. Lorsqu'il se déplace, il peut choisir de s'enfouir ou de remonter à la surface. Lorsqu'il est sous terre, le Requin terrestre est immunisé contre tous les dégâts, mais il ne peut pas attaquer.",
        },
        {
          nom: "Peau épaisse",
          tag: "passive",
          texte:
            "Lorsque le Requin terrestre serait contraint de cocher des PB, vous pouvez à la place cocher un nombre équivalent de Stress.",
        },
        {
          nom: "Morsure déchirante",
          tag: "réaction",
          texte:
            "Lorsque le Requin terrestre réussit une attaque contre un PJ en Mêlée, vous pouvez dépenser une Peur pour forcer ce dernier à cocher un Emplacement d'armure sans en recevoir les bénéfices (il peut tout de même cocher un autre Emplacement pour réduire les dégâts).",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "scarabees-sous-cutanes-momie-5-pb",
      palier: 2,
      type: "Horde",
      categorie: "Momie",
      nom: "Inhumé (scarabées écorcheurs) (5/PB)",
      description: "Des scarabées carnivores qui se faufilent sous la peau.",
      motivation:
        "dévorer les êtres vivants, recouvrir le sol, se glisser sous les vêtements",
      difficulte: 14,
      seuilMineur: 10,
      seuilMajeur: 20,
      blessure: 5,
      stress: 3,
      modAttaque: 0,
      attaqueStandard: "Pinces : mêlée, 2d8+2 phy",
      experience: "Tombes +3",
      aptitudes: [
        {
          nom: "Élan",
          tag: "passive",
          texte:
            "Quand le Scarabée réussit une attaque contre un PJ, vous gagnez une Peur.",
        },
        {
          nom: "Horde (2d4+1)",
          tag: "passive",
          texte:
            "Lorsque les Scarabées ont coché au moins la moitié de leurs PB, leur attaque standard n'inflige plus que 2d4+1 dégâts physiques.",
        },
        {
          nom: "Omophage",
          tag: "action",
          texte:
            "Cochez un PB pour que 5 Scarabées s'enfouissent sous la peau d'un PJ en Mêlée, le forçant ainsi à cocher un Stress. Le PJ est alors Infecté. Tant qu'elle est Infectée, la cible subit 6 dégâts physiques directs chaque fois qu'elle effectue un jet avec Peur. Le PJ se débarrasse de cet état quand il efface un PB ou un Stress.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "seigneur-croc-guahalan",
      palier: 2,
      type: "Meneur",
      categorie: "Guahalan",
      nom: "Guahalan (seigneur-croc)",
      description:
        "Un seigneur de guerre métamorphe, qui mène un groupe de guerriers au combat.",
      motivation: "mener la meute, rallier les troupes, soutenir les alliés",
      difficulte: 16,
      seuilMineur: 12,
      seuilMajeur: 24,
      blessure: 6,
      stress: 5,
      modAttaque: 2,
      attaqueStandard: "Lance : très courte, 2d8+4 phy",
      experience: "Chasseur +2, Connaissances antiques +2",
      aptitudes: [
        {
          nom: "Meute alpha",
          tag: "passive",
          texte:
            "Réserve. Quand le Seigneur-croc réussit une attaque, ajoutez un jeton à sa réserve guahalane. Quand un allié Guahalan jusqu'à Courte portée effectue une attaque, vous pouvez dépenser un jeton de la réserve guahalane pour qu'il ait l'avantage pour son jet.",
        },
        {
          nom: "Libérer la bête",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Seigneur-croc prenne une forme bestiale. Sous cette forme, il bénéficie d'un bonus aux jets d'attaque et de dégâts égal au nombre de Stress qu'il a coché. De plus, il peut se déplacer jusqu'à Longue portée au lieu de Courte portée avant d'effectuer une action.",
        },
        {
          nom: "Appel du guahala",
          tag: "action",
          texte:
            "Dépensez 2 Peurs pour mettre en avant tous les Changeurs guahalans à Courte portée. Chacun d'eux effectue une attaque standard contre une cible à portée. Si plusieurs attaques touchent une même cible, leurs dégâts s'additionnent.",
        },
        {
          nom: "Forme sauvage (Changement de phase)",
          tag: "réaction",
          texte:
            "Quand le Seigneur-croc coche son dernier PB, remplacez-le par un Alébrujo guahalan et mettez-le immédiatement en avant.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "sporelet-spongieux",
      palier: 2,
      type: "Sbire",
      categorie: "Plante",
      nom: "Champisponge sporelin",
      description:
        "Une créature fongique de la taille d'un halfelin qui se défend contre ses agresseurs en projetant de petites bouffées de spores neurotoxiques.",
      motivation: "aspergez les agresseurs, éviter la violence",
      difficulte: 13,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: -1,
      attaqueStandard: "Neuro-spore : très courte, 4 mag",
      experience: "Ténèbres +3",
      aptitudes: [
        {
          nom: "Sbire (6)",
          tag: "passive",
          texte:
            "Le Sporelin est vaincu dès qu'il subit des dégâts. Pour chaque tranche de 6 dégâts infligés au Sporelin, le PJ triomphe d'un Sbire de plus (qui doit se trouver à portée de l'attaque).",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir une cible et mettre en avant tous les Champisponges sporelins à Courte portée de cette dernière. Ces Sbires approchent de la cible jusqu'à être en Mêlée avec elle et font un jet d'attaque commun. Sur un succès, chacun inflige 4 dégâts magiques. Combinez ces dégâts.",
        },
        {
          nom: "Formation",
          tag: "action",
          texte:
            "Dépensez une Peur pour regrouper trois Sporelins jusqu'à Courte portée les uns des autres et les remplacer par un Champisponge sporophore.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "sporophore-spongieux",
      palier: 2,
      type: "Meneur",
      categorie: "Plante",
      nom: "Champisponge sporophore",
      description:
        "Une créature fongique géante capable de commander les morts.",
      motivation:
        "défendre la colonie, répandre des spores, réveiller ceux qui sont tombés",
      difficulte: 16,
      seuilMineur: 12,
      seuilMajeur: 24,
      blessure: 6,
      stress: 5,
      modAttaque: 2,
      attaqueStandard: "Poing spongieux : très courte, 2d8+4 phy",
      experience: "Commandant +5, Garde +4",
      aptitudes: [
        {
          nom: "Nuage de spores neurotoxiques",
          tag: "action",
          texte:
            "Cochez un Stress pour que le Sporophore projette un nuage de spores sur toutes les cibles situées jusqu'à Courte portée. Chaque PJ doit réussir un jet de réaction d'Agilité ou être Empoisonné jusqu'à ce qu'il dépense un Espoir pour se débarrasser de cet état. Tant qu'elle est Empoisonnée, une cible doit lancer un d6 avant d'effectuer un jet d'action. Sur un résultat inférieur ou égal à 4, elle doit cocher un Stress.",
        },
        {
          nom: "Réanimateur",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Sporophore asperge un cadavre situé jusqu'à Très courte portée d'un nuage de spores psychiques. Le cadavre efface ses PB et son Stress, puis est réanimé sous le contrôle psychique du Sporophore. Lorsque le Sporophore est mis en avant, vous pouvez également mettre en avant tous les cadavres qu'il contrôle.",
        },
        {
          nom: "Colonie",
          tag: "action",
          texte:
            "Cochez autant de Stress que vous le souhaitez pour que le Sporophore invoque un nombre équivalent de Champisponges sporelins jusqu'à Courte portée.",
        },
        {
          nom: "Fusion mentale",
          tag: "réaction",
          texte:
            "Tous les Champisponges peuvent communiquer par télépathie entre eux. Lorsque le Sporophore est contraint de cocher du Stress à cause d'une attaque, il peut faire en sorte que les alliés Champisponges de la scène cochent ce Stress à sa place, en les répartissant entre ses alliés comme il l'entend.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "titan-de-pierre",
      palier: 2,
      type: "Solo",
      categorie: "Géant",
      nom: "Titan de pierre",
      description:
        "Un colosse à la peau grise qui vit sous terre et qui est spécialisé dans la fabrication d'objets puissants incrustés de runes magiques.",
      motivation:
        "créer et contempler, rechercher la prophétie et la solitude, se fondre dans la roche",
      difficulte: 17,
      seuilMineur: 17,
      seuilMajeur: 32,
      blessure: 5,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Marteau de pierre : très courte, 3d6+8 phy",
      experience: "Artisanat +3, Runes +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le Titan peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Frappe habile",
          tag: "passive",
          texte:
            "Avant que le Titan n'attaque, vous pouvez cocher un Stress et lancer un d6. Sur un résultat supérieur ou égal à 3, l'Esquive de la cible est divisée par deux contre cette attaque.",
        },
        {
          nom: "Maladie du soleil",
          tag: "passive",
          texte:
            "Lorsque le Titan se retrouve pour la première fois à la surface, lancez un d4. Cochez un nombre de Stress égal au résultat. Le Titan bénéficie d'un bonus à ses jets d'attaque et de dégâts égal au nombre de Stress cochés.",
        },
        {
          nom: "Fracassement au marteau",
          tag: "action",
          texte:
            "Lorsqu'un PJ coche des PB à cause de l'attaque standard du Titan, vous pouvez dépenser une Peur pour forcer la cible à cocher un Emplacement d'armure sans en recevoir les bénéfices (il peut tout de même cocher un autre Emplacement pour réduire les dégâts).",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "titan-des-collines",
      palier: 2,
      type: "Solo",
      categorie: "Géant",
      nom: "Titan des collines",
      description:
        "Un colosse vêtu de peaux d'animaux et entouré d'un essaim d'insectes.",
      motivation: "manger, mettre le bazar, patrouiller sur son territoire",
      difficulte: 14,
      seuilMineur: 13,
      seuilMajeur: 26,
      blessure: 10,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Souche d'arbre : très courte, 2d10+4 phy",
      experience: "Revanchard +3, Survie +3",
      aptitudes: [
        {
          nom: "Élan",
          tag: "passive",
          texte:
            "Quand le Titan réussit une attaque contre un PJ, vous gagnez une Peur.",
        },
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le Titan peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Naïf",
          tag: "passive",
          texte:
            "Les PJ ont l'avantage pour les jets d'action visant à tromper ou à manipuler émotionnellement le Titan.",
        },
        {
          nom: "Essaim d'insectes",
          tag: "passive",
          texte:
            "Les PJ sont Vulnérables lorsqu'ils se trouvent à Très courte portée.",
        },
        {
          nom: "Frappe puissante",
          tag: "action",
          texte:
            "Dépensez une Peur pour effectuer une attaque standard contre toutes les cibles à Très courte portée.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "triceratops",
      palier: 2,
      type: "Cogneur",
      categorie: "Bête",
      nom: "Tricératops",
      description:
        "Un grand dinosaure doté d'une collerette blindée et de trois cornes.",
      motivation:
        "manger des fougères, se déplacer en troupeaux pour se protéger, surveiller le point d'eau",
      difficulte: 15,
      seuilMineur: 14,
      seuilMajeur: 28,
      blessure: 7,
      stress: 5,
      modAttaque: 2,
      attaqueStandard: "Cornes : très courte, 2d10+4 phy",
      experience: "Défenseur +3",
      aptitudes: [
        {
          nom: "Peau coriace",
          tag: "passive",
          texte:
            "Lorsque le Tricératops doit cocher des PB, vous pouvez cocher autant de Stress que vous le souhaitez à la place d'un nombre équivalent de PB.",
        },
        {
          nom: "Balayage de queue",
          tag: "action",
          texte:
            "Cochez un Stress pour choisir jusqu'à trois cibles situées à Très courte portée. Chaque cible doit faire un jet de réaction d'Agilité. Celles qui échouent subissent 5d6 dégâts physiques. Celles qui réussissent subissent seulement la moitié des dégâts.",
        },
        {
          nom: "Ruée du taureau",
          tag: "action",
          texte:
            "Cochez un Stress pour choisir une cible à Courte portée. Le Tricératops se déplace en Mêlée avec la cible et effectue une attaque. Sur un succès, infligez 3d10 dégâts physiques directs.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "tyrannosaure",
      palier: 2,
      type: "Cogneur",
      categorie: "Bête",
      nom: "Tyrannosaure",
      description: "Un énorme dinosaure carnivore qui marche sur deux pattes.",
      motivation:
        "jaillir de la lisière de la forêt, manger, piétiner tout sur son passage",
      difficulte: 15,
      seuilMineur: 14,
      seuilMajeur: 28,
      blessure: 7,
      stress: 5,
      modAttaque: 2,
      attaqueStandard: "Puissantes mâchoires : très courte, 2d10+4 phy",
      experience: "Prédateur +3",
      aptitudes: [
        {
          nom: "Rugissement qui fait trembler la terre",
          tag: "action",
          texte:
            "Dépensez une Peur pour forcer chaque PJ à Courte portée à effectuer un jet de réaction de Présence. En cas d'échec, chacun d'eux doit choisir entre perde un Espoir ou cocher 1d4 Stress.",
        },
        {
          nom: "Piétinement",
          tag: "action",
          texte:
            "Cochez un Stress pour attaquer une cible en Mêlée. Sur un succès, la cible subit 3d12 dégâts physiques directs.",
        },
        {
          nom: "Morsure écrasante",
          tag: "réaction",
          texte:
            "Lorsque le Tyrannosaure réussit une attaque standard, vous pouvez dépenser une Peur pour forcer la cible à cocher un PB de plus.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "urco",
      palier: 2,
      type: "Standard",
      categorie: "Esprit",
      nom: "Urco",
      description:
        "Un chien au pelage noir venu d'au-delà du voile de la mort, qui présage la mort et se nourrit de la peur.",
      motivation: "chasser, épouvanter, se nourrir",
      difficulte: 15,
      seuilMineur: 9,
      seuilMajeur: 18,
      blessure: 4,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Crocs noirs : mêlée, 2d8+4 mag",
      experience: "Augures +3, Discrétion +3",
      aptitudes: [
        {
          nom: "Semeur de peur",
          tag: "passive",
          texte:
            "Lorsqu'un PJ à Très courte portée rate un jet avec Espoir, vous gagnez une Peur.",
        },
        {
          nom: "Stimulé par la terreur",
          tag: "passive",
          texte:
            "L'Urco bénéficie d'un bonus aux jets d'attaque et de dégâts égal au nombre de Peurs que vous possédez.",
        },
        {
          nom: "Mangeur de peur",
          tag: "action",
          texte:
            "Dépensez autant de Peur que vous le souhaitez pour effacer le même nombre de Stress. Si l'Urco n'a coché aucun Stress, vous pouvez dépenser autant de Peurs que vous le souhaitez pour effacer le même nombre de PB.",
        },
        {
          nom: "Regard funeste",
          tag: "réaction",
          texte:
            "Lorsque l'Urco subit des dégâts à la suite d'une attaque, vous pouvez dépenser une Peur pour que les seuils de dégâts de l'attaquant subissent un malus de −1 jusqu'à la fin de la scène. Cet état est cumulable.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "valdenhax",
      palier: 2,
      type: "Meneur",
      categorie: "Fée",
      nom: "Valdenhax",
      description:
        "Une mégère des bois malveillante aux longs cheveux couverts de mousse, qui vole dans les airs avec un mortier et un pilon surdimensionnés.",
      motivation: "collecter des âmes, voler, harceler les intrus",
      difficulte: 16,
      seuilMineur: 12,
      seuilMajeur: 24,
      blessure: 6,
      stress: 4,
      modAttaque: 2,
      attaqueStandard: "Pilon géant en pierre : mêlée, 2d8+2 phy",
      experience: "Sorcellerie +3",
      aptitudes: [
        {
          nom: "Venez à moi, mes beautés",
          tag: "action",
          texte:
            "Une fois par scène, invoquez 2d4 Hordes de palier 2, qui apparaissent à Longue portée. Pour chaque Horde invoquée de cette manière, gagnez une Peur.",
        },
        {
          nom: "Étrangleuse de l'ombre",
          tag: "action",
          texte:
            "Cochez un Stress pour attaquer une cible jusqu'à Longue portée. Sur un succès, l'ombre de la main de la Valdenhax s'étend sur le sol jusqu'à saisir l'ombre de la cible pour lui voler son essence. La cible coche 1d4 Stress et vous gagnez autant de Peur.",
        },
        {
          nom: "Celle qui murmure à l'oreille des cadavres",
          tag: "action",
          texte:
            "Dépensez une Peur pour que la Valdenhax appelle l'esprit errant d'un allié vaincu à Courte portée. Lancez un d6. Sur un résultat pair, la Valdenhax ressuscite l'allié en effaçant la moitié de ses PB. Sur un résultat impair, la Valdenhax absorbe les derniers restes de sa force vitale et efface un Stress.",
        },
        {
          nom: "Propos agaçants",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ effectue un jet, vous pouvez cocher un Stress pour le forcer à relancer le dé. Cette aptitude ne peut pas être utilisée si le PJ a obtenu un succès critique.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "archimage",
      palier: 3,
      type: "Solo",
      categorie: "Royaume",
      nom: "Archimage",
      description:
        "Un chercheur de connaissances secrètes, reclus dans une tour remplie de grimoires.",
      motivation: "corrompre, détruire, submerger de pouvoir maléfique",
      difficulte: 18,
      seuilMineur: 24,
      seuilMajeur: 45,
      blessure: 5,
      stress: 8,
      modAttaque: 5,
      attaqueStandard: "Grand bâton d'archimage : longue, 3d10 mag",
      experience: "Objets ésotériques +4",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "L'Archimage peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Égide orbitale",
          tag: "passive",
          texte:
            "Lorsque l'Archimage apparaît, il invoque six disques d'énergie magique qui gravitent autour de lui. Placez un dé d'Égide (d6) sur ce bloc de stats avec la face 6 visible Quand un PJ réussit une attaque contre l'Archimage, lancez un d6. Si le résultat est inférieur ou égal à la valeur du dé d'Égide, réduisez de 1 la valeur de ce dernier et ignorez les dégâts. Un PJ peut effectuer un jet de Savoir pour réduire de 1 la valeur du dé d'Égide en cas de succès, ou de 2 en cas de succès avec Espoir.",
        },
        {
          nom: "Salve de force",
          tag: "action",
          texte:
            "Dépensez autant de Peurs que vous le souhaitez et lancez autant de d4. L'Archimage lance un nombre de projectiles de force magiques infaillibles égal au résultat total. Pour chaque projectile de force, une créature jusqu'à Longue portée coche un PB. Une même créature peut être ciblée par un maximum de trois projectiles.",
        },
        {
          nom: "Boule de feu",
          tag: "action",
          texte:
            "Cochez autant de Stress que vous le souhaitez pour cibler le même nombre de PJ jusqu'à Longue portée. Toutes les cibles doivent réussir un jet de réaction d'Agilité ou subir 4d10 dégâts magiques.",
        },
        {
          nom: "Contresort",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ réussit un jet d'Incantation, vous pouvez dépenser une Peur pour que l'Archimage effectue un jet de réaction avec une Difficulté égale au résultat du jet d'Incantation. Sur un succès, le jet d'Incantation du PJ est un échec et vous placez un jeton sur ce bloc de stats. Utiliser à nouveau cette aptitude coûte un nombre de Peurs supplémentaires égal au nombre de jetons sur ce bloc de stats. Vous ne pouvez pas contrer un succès critique.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "baudroie-geante",
      palier: 3,
      type: "Traqueur",
      categorie: "Aquatique",
      nom: "Charme-lanterne",
      description:
        "Une énorme créature aquatique qui attire ses proies imprudentes grâce à son pédoncule céphalique capable de changer de forme.",
      motivation:
        "parler par l'intermédiaire d'une tige céphalique métamorphosée, refermer le piège d'un coup, séduire grâce à un savoir secret",
      difficulte: 16,
      seuilMineur: 16,
      seuilMajeur: 32,
      blessure: 6,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Mâchoires : mêlée, 3d8+2 phy",
      experience: "Charmer +3, Secrets +3",
      aptitudes: [
        {
          nom: "Pédoncule métamorphe",
          tag: "action",
          texte:
            "La masse membraneuse située à l'extrémité du pédoncule du Charme-lanterne peut prendre n'importe quelle forme humanoïde. Cochez un Stress pour choisir un PJ jusqu'à Courte portée. Son joueur doit vous indiquer qui son PJ trouve le plus digne de confiance. Le pédoncule céphalique du Charme-lanterne prend l'apparence de cette personne et acquiert la capacité de parler avec sa voix.",
        },
        {
          nom: "Attirer",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Charme-lanterne tente d'attirer un PJ jusqu'à Courte portée. Le PJ doit réussir un jet de réaction de Présence (18) ou se déplacer à portée de Mêlée du Charme-lanterne. Si le pédoncule du Charme-lanterne a pris la forme d'une personne en qui le PJ a confiance, ce dernier a un désavantage au jet de réaction.",
        },
        {
          nom: "Gulp",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ se déplace en Mêlée, vous pouvez dépenser une Peur pour effectuer un jet d'attaque contre lui. Si l'attaque réussit, la cible subit 3d6 dégâts physiques et elle est Avalée. Tant qu'elle est Avalée, la cible est Bloquée et subit 3d6 dégâts physiques quand le Charme-lanterne est mis en avant. Le Charme-lanterne régurgite toutes les créatures Avalées quand il subit des dégâts Majeurs ou Graves.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "dandy",
      palier: 3,
      type: "Social",
      categorie: "Mort-vivant",
      nom: "Catrin",
      description:
        "Un squelette richement paré, doté d'un appétit insatiable pour l'or.",
      motivation: "attirer l'attention, dominer la conversation, tout dérober",
      difficulte: 17,
      seuilMineur: 20,
      seuilMajeur: 32,
      blessure: 5,
      stress: 6,
      modAttaque: 3,
      attaqueStandard: "Flamme spirituelle : longue, 3d8+5 mag",
      experience: "Conteur +2, Opulence +2",
      aptitudes: [
        {
          nom: "Attiré par la richesse",
          tag: "passive",
          texte:
            "Les PJ qui ont sur eux au moins un sac d'or ont l'avantage lors des jets de Présence visant à influencer le Catrin.",
        },
        {
          nom: "Le poids de l'opulence",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Catrin tourne son regard vers le PJ qui porte le plus d'or. La cible doit réussir un jet de réaction d'Instinct ou perdre un Espoir pour chaque sac d'or qu'elle transporte. Si le PJ perd son dernier Espoir ou s'il n'a plus d'Espoir à perdre, à la place il coche un Stress.",
        },
        {
          nom: "Échec coûteux",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ en Mêlée rate un jet d'action, vous pouvez cocher un Stress pour que le Catrin lui vole effrontément une poignée d'or. X 5 À 7)",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "chimere",
      palier: 3,
      type: "Cogneur",
      categorie: "Monstre",
      nom: "Chimère",
      description:
        "Un monstre géant cracheur de feu, doté d'une tête de lion, d'un corps de chèvre et d'une queue de serpent.",
      motivation:
        "arpenter son territoire, jouer avec la nourriture, tuer du bétail",
      difficulte: 17,
      seuilMineur: 22,
      seuilMajeur: 40,
      blessure: 9,
      stress: 5,
      modAttaque: 5,
      attaqueStandard: "Griffes : mêlée, 3d12 phy",
      experience: "Prédateur +3",
      aptitudes: [
        {
          nom: "Mâchoires déchiqueteuses",
          tag: "passive",
          texte:
            "Lorsque la Chimère réussit une attaque contre un PJ, la cible doit cocher 2 Emplacements d'armure pour réduire la gravité d'un seuil.",
        },
        {
          nom: "Double coup de griffes",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer deux attaques standard. Si les deux attaques touchent une même cible, leurs dégâts s'additionnent.",
        },
        {
          nom: "Souffle de feu",
          tag: "action",
          texte:
            "Dépensez une Peur pour cibler jusqu'à trois PJ situés devant la Chimère à Courte portée. Chaque cible doit faire un jet de réaction d'Agilité (20). Celles qui échouent subissent 3d12 dégâts magiques. Celles qui réussissent doivent choisir entre cocher un Emplacement d'armure ou un Stress.",
        },
        {
          nom: "Frappe du serpent",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ à Courte portée cible la Chimère avec une attaque, vous pouvez cocher un Stress pour attaquer ce PJ en premier. Sur un succès, infligez 4d4+10 dégâts physiques et le PJ est Empoisonné jusqu'à son prochain repos ou jusqu'à ce qu'il réussisse un jet de Savoir (20). Tant qu'elle est Empoisonnée, une cible doit lancer un d6 avant d'effectuer un jet d'action. Sur un résultat inférieur ou égal à 3, elle doit cocher un Stress.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "cryptimoth",
      palier: 3,
      type: "Traqueur",
      categorie: "Monstre",
      nom: "Cryptipyrale",
      description:
        "Une grande créature ressemblant à un papillon de nuit aux yeux rouges, qui marche debout et annonce des événements mystérieux ou maléfiques.",
      motivation:
        "écholocaliser, voler silencieusement, se fondre dans les ombres",
      difficulte: 14,
      seuilMineur: 16,
      seuilMajeur: 30,
      blessure: 5,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Griffes : mêlée, 3d8+5 phy",
      experience: "Sombres augures +3",
      aptitudes: [
        {
          nom: "Terrifiant",
          tag: "passive",
          texte:
            "Lorsque le Cryptipyrale réussit une attaque, tous les PJ à Courte portée perdent un Espoir et vous gagnez une Peur.",
        },
        {
          nom: "Crissement psychique",
          tag: "action",
          texte:
            "Dépensez 2 Peurs pour que le Cryptipyrale libère une déflagration d'énergie psychique. Chaque PJ jusqu'à Longue portée a des visions du terrifiant destin qui le guette. Chaque cible doit faire un jet de réaction d'Instinct (16). Les cibles qui échouent subissent 3d8 dégâts magiques directs et sont Vulnérables jusqu'à leur prochain repos. Les cibles qui réussissent doivent cocher un Stress ou subir la moitié des dégâts.",
        },
        {
          nom: "Essaim d'ombres",
          tag: "action",
          texte:
            "Dépensez une Peur pour que la Cryptipyrale fasse apparaître un essaim de créatures d'ombre ressemblant à des papillons de nuit jusqu'à Longue portée. L'essaim occupe une zone à Courte portée et bloque le champ de vision. Les créatures qui ne sont pas des Cryptipyrales sont Vulnérables dans cette zone et doivent cocher un Stress pour la traverser. Un PJ peut dissiper l'essaim en réussissant un jet d'Incantation (12).",
        },
        {
          nom: "Regard de paranoïa",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Cryptipyrale fixe du regard un PJ situé jusqu'à Courte portée et le rende Paranoïaque. Tant qu'il est Paranoïaque, la victime se méfie des autres PJ et ne peut Aider un allié ou participer à des jets d'Équipe. Pour effacer cet état, le PJ doit réussir un jet d'Instinct (16) ou, pendant un repos, participer à l'acte de pause Se préparer avec au moins un autre membre du groupe.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "demon-metamorphe",
      palier: 3,
      type: "Social",
      categorie: "Déchu",
      nom: "Fiélon métamorphe",
      description:
        "Une entité maléfique qui se fait passer pour une personne de confiance.",
      motivation: "inciter à la trahison, semer la zizanie, usurper l'identité",
      difficulte: 17,
      seuilMineur: 20,
      seuilMajeur: 32,
      blessure: 4,
      stress: 8,
      modAttaque: 3,
      attaqueStandard: "Lame cachée : mêlée, 3d8+3 phy",
      experience: "Manipulation +3, Imitateur +2",
      aptitudes: [
        {
          nom: "Nature fiélonique",
          tag: "passive",
          texte:
            "Le Fiélon est résistant aux dégâts magiques et ne peut pas être trompé par des illusions magiques.",
        },
        {
          nom: "Usurpation d'identité",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Fiélon se transforme par magie en un humanoïde avec lequel il a déjà interagi. Un PJ qui cible le Fiélon alors que celui-ci a pris l'apparence d'une personne qui lui est chère doit réussir un jet de réaction d'Instinct ou l'attaque échoue et le PJ doit cocher un Stress.",
        },
        {
          nom: "Devenir invisible",
          tag: "action",
          texte:
            "Cochez un Stress pour que le Fiélon soit Caché jusqu'à ce qu'il effectue un jet d'action ou subisse des dégâts.",
        },
        {
          nom: "Conseil sournois",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ effectue un jet d'action alors que le Fiélon est présent dans la scène, vous pouvez cocher un Stress afin d'ajouter 1d6 au résultat de son dé de Peur.",
        },
        {
          nom: "Démasqué ! (Changement de phase)",
          tag: "réaction",
          texte:
            "Lorsque le Fiélon est vaincu ou que les PJ découvrent sa véritable identité, remplacez le Fiélon par un Fiélon métamorphe révélé et mettez-le immédiatement en avant.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "demon-metamorphe-demasque",
      palier: 3,
      type: "Solo",
      categorie: "Déchu",
      nom: "Fiélon métamorphe révélé",
      description:
        "Un humanoïde imposant, doté d'une tête d'insecte et de plusieurs paires d'yeux rouges brillants.",
      motivation:
        "réclamer des âmes, semer la confusion et égarer, s'échapper vers les Cercles inférieurs, se téléporter",
      difficulte: 17,
      seuilMineur: 20,
      seuilMajeur: 32,
      blessure: 10,
      stress: 8,
      modAttaque: 3,
      attaqueStandard: "Griffes de mante : très courte, 3d12+5 phy",
      experience: "Lié à l'Enfer +3, Immortel +2",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le Fiélon peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Résistance fiélonique",
          tag: "passive",
          texte:
            "Le Fiélon est résistant aux dégâts magiques et ne peut pas être trompé par des illusions magiques.",
        },
        {
          nom: "Rage démoniaque",
          tag: "action",
          texte:
            "Dépensez une Peur pour effectuer une attaque standard avec un bonus au jet d'attaque égal au nombre de Stress que le Fiélon a cochés. Sur un succès, l'attaque inflige des dégâts directs.",
        },
        {
          nom: "Galerie des miroirs",
          tag: "action",
          texte:
            "Cochez 2 Stress pour que le Fiélon invoque quatre doubles illusoires et active un compte à rebours de doubles (4). Quand le Fiélon est ciblé par une attaque, il bénéficie d'un bonus à sa Difficulté égal à la valeur actuelle du dé de compte à rebours. Le compte à rebours diminue quand un PJ rate une attaque contre le Fiélon. Quand il arrive à terme, les doubles disparaissent",
        },
        {
          nom: "Griffe fulgurante",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Fiélon libère un arc d'énergie magique. Effectuez une attaque contre toutes les cibles à Courte portée. Celles qui sont touchées subissent 3d20 dégâts magiques.",
        },
        {
          nom: "Jeux d'esprit",
          tag: "réaction",
          texte:
            "Lorsqu'une attaque visant le Fiélon depuis une portée supérieure à Très courte réussit avec Peur, vous pouvez cocher un Stress pour que le Fiélon échange instantanément sa place avec un PJ situé à Très courte portée. Ce PJ subit les dégâts à sa place.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "drake",
      palier: 3,
      type: "Traqueur",
      categorie: "Draconien",
      nom: "Drake",
      description:
        "Un quadrupède griffu au corps écailleux et serpentiforme, qui se met volontiers au service de ses cousins, les dragons.",
      motivation:
        "frapper le premier, protéger le maître, s'enrouler et écraser, se faufiler dans les repaires et les ruines",
      difficulte: 14,
      seuilMineur: 16,
      seuilMajeur: 30,
      blessure: 5,
      stress: 3,
      modAttaque: 4,
      attaqueStandard: "Griffes & dents : mêlée, 3d8+5 phy",
      experience: "Vicieux +3",
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "Le Drake peut être mis en avant jusqu'à deux fois par tour de MJ. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "Chien de garde",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ inflige des dégâts à une créature à Courte portée, vous pouvez cocher un Stress pour que le Drake se déplace afin d'intercepter l'attaque et en subir les dégâts à sa place. Si l'attaquant se trouve en Mêlée par rapport à la nouvelle positiod du Drake, vous pouvez immédiatement le mettre en avant sans dépenser de Peur.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "dullahan",
      palier: 3,
      type: "Cogneur",
      categorie: "Mort-vivant",
      nom: "Dullahan",
      description:
        "Un spectre à cheval tenant sa propre tête coupée dans une main et brandissant un fouet fabriqué à partir d'une colonne vertébrale humaine dans l'autre.",
      motivation:
        "condamner d'un seul regard, donner de puissants coups de sabots, galoper sur l'eau",
      difficulte: 17,
      seuilMineur: 22,
      seuilMajeur: 40,
      blessure: 7,
      stress: 4,
      modAttaque: 3,
      attaqueStandard: "Fouet vertébral : très courte, 3d10+1 mag",
      experience: "Nocturne +3",
      aptitudes: [
        {
          nom: "Ectoplasme",
          tag: "passive",
          texte:
            "Le Dullahan est résistant aux dégâts physiques. Cochez un Stress pour avancer à Courte portée à travers des objets solides.",
        },
        {
          nom: "Monture spectrale",
          tag: "passive",
          texte:
            "Tant qu'il chevauche sa monture, le Dullahan peut se déplacer jusqu'à Longue portée au lieu de Courte portée avant de faire une action. Si le Dullahan est désarçonné, sa monture disparaît jusqu'à ce que vous cochiez un Stress pour l'invoquer à nouveau. Le Dullahan est Vulnérable tant qu'il ne chevauche pas sa monture.",
        },
        {
          nom: "Frappe de fouet d'os",
          tag: "action",
          texte:
            "Cochez un Stress pour porter une attaque contre une cible en Mêlée. Sur un succès, la cible subit 4d4+10 dégâts physiques directs et elle est Vulnérable jusqu'à ce qu'elle efface un PB.",
        },
        {
          nom: "Regard mortel",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir un PJ jusqu'à Longue portée. La cible doit faire un jet de réaction de Présence (19). Sur un succès, elle coche un Stress. En cas d'échec, elle coche un PB et active un compte à rebours funeste (4). Il diminue quand le Dullahan est mis en avant. Quand il arrive à terme, la cible doit faire un acte de mort. Si le Dullahan est vaincu ou que les PJ se reposent, tous les comptes à rebours funestes cessent.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "enfants-de-la-nuit-2-pb",
      palier: 3,
      type: "Horde",
      categorie: "Monstre",
      nom: "Enfant de la nuit (2/PB)",
      description:
        "Une multitude de créatures nocturnes maléfiques sous l'emprise d'un mal ancestral.",
      motivation:
        "infester des communautés, ramener des victimes au maître, se faufiler dans l'ombre",
      difficulte: 16,
      seuilMineur: 17,
      seuilMajeur: 32,
      blessure: 7,
      stress: 4,
      modAttaque: 1,
      attaqueStandard: "Crocs & griffes : mêlée, 3d6+8 phy",
      experience: "Terroriser +3",
      aptitudes: [
        {
          nom: "Horde (2d6+2)",
          tag: "passive",
          texte:
            "Lorsque les Enfants de la nuit ont coché au moins la moitié de leurs PB, leur attaque standard n'inflige plus que 2d6+2 dégâts physiques.",
        },
        {
          nom: "Grossir les rangs",
          tag: "action",
          texte:
            "Une fois par scène, cochez autant de Stress que vous le souhaitez pour que les Enfants de la nuit ouvrent un portail d'où jaillissent des renforts qui viennent grossir les rangs de la Horde. Effacez un nombre de PB égal au nombre de Stress cochés.",
        },
        {
          nom: "Submerger",
          tag: "réaction",
          texte:
            "Quand les Enfants de la nuit cochent des PB à la suite d'une attaque en Mêlée, vous pouvez cocher un Stress pour effectuer une attaque standard contre leur assaillant.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "habitant-des-profondeurs",
      palier: 3,
      type: "Meneur",
      categorie: "Aquatique",
      nom: "Guetteur des profondeurs",
      description:
        "Une énorme lamproie psychique aux yeux d'un noir d'encre et dotée de tentacules toxiques.",
      motivation:
        "abuser de son pouvoir, explorer des ruines englouties, rechercher l'adoration",
      difficulte: 17,
      seuilMineur: 22,
      seuilMajeur: 42,
      blessure: 6,
      stress: 6,
      modAttaque: 5,
      attaqueStandard: "Dents & tentacules : courte, 3d10+4 phy",
      experience: "Anciens mystères +2, Eaux sombres +2",
      aptitudes: [
        {
          nom: "Déflagration psychique",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir jusqu'à trois cibles à Courte portée et les forcer à effectuer un jet de réaction d'Instinct ou de Savoir. Celles qui réussissent cochent un Stress. Celles qui ratent subissent 3d10+4 dégâts magiques directs et sont Vulnérables jusqu'à ce qu'elles soient mises en avant.",
        },
        {
          nom: "Mort cérébrale",
          tag: "action",
          texte:
            "Cochez un Stress pour choisir un PJ Vulnérable à Très courte portée. La cible coche 1d4 Stress et le Guetteur des profondeurs efface le même nombre de PB.",
        },
        {
          nom: "Appel des profondeurs",
          tag: "action",
          texte:
            "Dépensez 2 Peurs pour invoquer 1d4 Ondins maudits qui apparaissent à Longue portée et sont immédiatement mis en avant.",
        },
        {
          nom: "Contamination des muqueuses",
          tag: "action",
          texte:
            "Effectuez un jet d'attaque contre un PJ à Très courte portée. Sur un succès, le Guetteur des profondeurs utilise ses tentacules pour immobiliser la cible et la couvrir d'un limon toxique. La cible est Bloquée jusqu'à ce qu'elle se libère ou s'échappe en réussissant un jet de Force ou de Finesse. Chaque fois que le Guetteur des profondeurs est mis en avant, tous les PJ Bloqués de cette manière subissent 3d8 dégâts physiques directs. Le Guetteur des profondeurs libère toutes les créatures Bloquées par lui quand il est vaincu ou subit des dégâts Graves.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "jeune-dragon-de-feu",
      palier: 3,
      type: "Solo",
      categorie: "Draconien",
      nom: "Jeune dragon de feu",
      description:
        "Un dragon pourpre doté de quatre membres puissants et d'ailes fumantes.",
      motivation:
        "déchiqueter, défendre son repaire, incendier, prendre, surgir, voler",
      difficulte: 18,
      seuilMineur: 21,
      seuilMajeur: 34,
      blessure: 10,
      stress: 6,
      modAttaque: 7,
      attaqueStandard: "Morsure & griffes : courte, 4d10 phy",
      experience: "Rage incandescente +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le Dragon peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "Intimidant",
          tag: "passive",
          texte:
            "Quand vous dépensez une Peur pour mettre en avant le Dragon, tous les PJ jusqu'à Courte portée doivent cocher un Stress ou perdre un Espoir.",
        },
        {
          nom: "Souffle de flammes",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Dragon lance une déflagration de flammes contre toutes les cibles situées devant lui à Courte portée. Chaque cible doit faire un jet de réaction d'Agilité. Les cibles qui échouent subissent 4d8+3 dégâts magiques. Les cibles qui réussissent doivent cocher un Stress ou subir la moitié des dégâts. Les cibles qui cochent des PB à cause de cette attaque sont Vulnérables jusqu'à ce qu'elles effacent un PB.",
        },
        {
          nom: "Éruption",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Dragon fende le sol de sa queue, déclenchant ainsi une explosion de lave. Choisissez un point jusqu'à Longue portée. Chaque PJ sur la ligne entre le Dragon et le point choisi doit réussir un jet de réaction d'Agilité ou être brûlé et devenir Vulnérable jusqu'à son prochain repos. Vous gagnez une Peur pour chaque PJ ayant échoué.",
        },
        {
          nom: "Écailles ardentes",
          tag: "réaction",
          texte:
            "Lorsqu'une créature jusqu'à Très courte portée attaque le Dragon, l'attaquant doit cocher un Stress.",
        },
        {
          nom: "Lacérer et brûler",
          tag: "réaction",
          texte:
            "Lorsque le Dragon réussit une attaque standard, vous gagnez une Peur et pouvez cocher un Stress pour que l'attaque inflige 10 dégâts magiques supplémentaires.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "lamie",
      palier: 3,
      type: "Traqueur",
      categorie: "Monstre",
      nom: "Lamie",
      description:
        "Un monstre humanoïde à queue de serpent qui rôde la nuit pour absorber l'énergie vitale des personnes endormies.",
      motivation:
        "absorber la force vitale, attaquer ceux qui ne se doutent de rien, endormir, éviter la lumière du soleil, se faufiler dans les hautes herbes",
      difficulte: 17,
      seuilMineur: 18,
      seuilMajeur: 35,
      blessure: 6,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Dague incurvée : mêlée, 3d8+4 phy",
      experience: "Sournois +3",
      aptitudes: [
        {
          nom: "Constriction",
          tag: "action",
          texte:
            "Cochez un Stress pour que la Lamie enroule sa queue autour d'un PJ en Mêlée et le broie. La cible doit réussir un jet de réaction de Finesse ou être Étreinte jusqu'à ce que la Lamie se déplace ou subisse des dégâts Majeurs ou supérieurs. Tant qu'elle est Étreinte, la cible est Bloquée et doit cocher un Stress lorsque la Lamie est mise en avant.",
        },
        {
          nom: "Absorption de vie",
          tag: "action",
          texte:
            "Cochez un Stress pour forcer une cible Vulnérable ou Bloquée en Mêlée à cocher 1d4-1 PB. Puis la Lamie efface un nombre égal de PB.",
        },
        {
          nom: "Toxine du sommeil",
          tag: "réaction",
          texte:
            "Lorsque la Lamie réussit une attaque standard contre un PJ, vous pouvez dépenser une Peur pour le rendre Vulnérable jusqu'à ce qu'il réussisse un jet d'Instinct (19).",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "lapin-cramoisi",
      palier: 3,
      type: "Solo",
      categorie: "Bête",
      nom: "Lièvre pourpre",
      description: "Un lapin aux yeux rouges qui ne pense qu'à tuer.",
      motivation: "être mignon, sautiller partout, viser la gorge",
      difficulte: 18,
      seuilMineur: 20,
      seuilMajeur: 35,
      blessure: 10,
      stress: 6,
      modAttaque: 3,
      attaqueStandard: "Morsure bondissante : très courte, 3d20 phy",
      experience: "Vicieux +4",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le Lièvre peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "« Ohhh… »",
          tag: "passive",
          texte:
            "Quand le Lièvre apparaît pour la première fois, il est Trop mignon. Pour attaquer une créature Trop mignonne, un PJ doit réussir un jet de réaction d'Instinct (20). Effacez l'état Trop mignon si un PJ inflige des dégâts au Lièvre ou si ce dernier attaque un PJ.",
        },
        {
          nom: "Terrifiant",
          tag: "passive",
          texte:
            "Lorsque le Lièvre réussit une attaque, tous les PJ à Courte portée perdent un Espoir et vous gagnez une Peur.",
        },
        {
          nom: "Frappe bondissante à la jugulaire",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Lièvre bondisse à portée de Mêlée d'une cible située jusqu'à Longue portée et effectue une attaque contre elle. Sur un succès, infligez 3d20 dégâts physiques directs. Si la cible coche des PB à cause de cette attaque, elle est Vulnérable jusqu'à ce qu'elle efface un PB.",
        },
        {
          nom: "Évasif",
          tag: "réaction",
          texte:
            "Lorsque le Lièvre subit des dégâts, lancez un d6. Sur un résultat supérieur ou égal à 4, réduisez les dégâts de moitié. Si les dégâts étaient déjà réduits de moitié, le Lièvre n'en subit aucun.",
        },
        {
          nom: "« Fuyez ! »",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ sans Espoir est mis en avant jusqu'à Très longue portée du Lièvre, il doit réussir un jet de réaction de Présence ou utiliser son action pour fuir le champ de bataille jusqu'à ce qu'il dépense un Espoir pour y revenir.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "licorne",
      palier: 3,
      type: "Standard",
      categorie: "Divin",
      nom: "Licorne",
      description:
        "Un avatar céleste de la bonté, prenant la forme d'un cheval d'une beauté surnaturelle avec une longue corne en spirale jaillissant de sa tête.",
      motivation:
        "déjouer le mal, percevoir les émotions et les intentions, protéger ce qui est sacré",
      difficulte: 17,
      seuilMineur: 19,
      seuilMajeur: 36,
      blessure: 7,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Sabot & corne : mêlée, 3d10+3 mag",
      experience: "Magie +3, Nature +3",
      aptitudes: [
        {
          nom: "Lance céleste",
          tag: "passive",
          texte:
            "L'attaque standard de la Licorne inflige le double des dégâts à une créature qui lui a infligé des dégâts.",
        },
        {
          nom: "Toucher guérisseur",
          tag: "action",
          texte:
            "La Licorne touche de sa corne un allié en Mêlée et canalise en lui une énergie curative. Cochez autant de Stress que vous le souhaitez pour effacer autant de PB.",
        },
        {
          nom: "Aura protectrice",
          tag: "action",
          texte:
            "Cochez un Stress pour que la Licorne crée une aura magique étincelante. Tant que l'aura est active, les jets d'attaque contre la licorne ou un allié jusqu'à Très courte portée ont un désavantage. Cet effet dure jusqu'à ce que la Licorne subisse des dégâts.",
        },
        {
          nom: "Téléportation",
          tag: "action",
          texte:
            "Cochez un Stress pour que la Licorne se téléporte jusqu'à Très longue portée. La Licorne peut transporter jusqu'à trois alliés situés à Très courte portée d'elle.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "manticore",
      palier: 3,
      type: "Solo",
      categorie: "Monstre",
      nom: "Manticore",
      description:
        "Une créature légendaire dotée d'un visage humain, d'un corps de lion, d'une queue de scorpion et d'ailes de dragon.",
      motivation:
        "attaquer en piqué, balayer, bondir, griffer, mordre, poser des énigmes, tromper",
      difficulte: 17,
      seuilMineur: 20,
      seuilMajeur: 35,
      blessure: 12,
      stress: 6,
      modAttaque: 6,
      attaqueStandard: "Dents & griffes : très courte, 3d12+6 phy",
      experience: "Énigmes +3, Proliférer +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "La Manticore peut être mise en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Devinette",
          tag: "passive",
          texte:
            "La Manticore est obsédée par les énigmes et peut être distraite par des casse-têtes, des jeux de mots ou d'autres divertissements semi-intellectuels.",
        },
        {
          nom: "Ailée",
          tag: "passive",
          texte:
            "Lorsqu'elle est en vol, la Manticore bénéficie d'un bonus de +2 à sa Difficulté et à ses jets d'attaque.",
        },
        {
          nom: "Assaut bondissant",
          tag: "action",
          texte:
            "Dépensez une Peur pour que la Manticore bondisse à portée de Mêlée d'une cible située jusqu'à Longue portée et effectue une attaque contre elle. Sur un succès, infligez 3d20+6 dégâts physiques et la cible est Chancelante jusqu'à ce qu'elle dépense un Espoir. Tant qu'elle est Chancelante, la cible a un désavantage à ses jets d'attaque.",
        },
        {
          nom: "Pointes caudales paralysantes",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer un jet d'attaque contre une cible à Courte portée. Sur un succès, la cible subit 3d8 dégâts physiques et est Bloquée jusqu'à ce qu'elle parvienne à surmonter les effets de la toxine en réussissant un jet de Force.",
        },
        {
          nom: "Mâchoires verrouillées",
          tag: "réaction",
          texte:
            "Lorsque la Manticore réussit une attaque standard contre une cible en Mêlée, vous pouvez cocher un Stress pour verrouiller ses mâchoires. La cible est alors Bloquée et Vulnérable jusqu'à ce qu'elle parvienne à s'échapper en réussissant un jet de Force (19).",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "nuee-de-chauves-souris-vampires-5-pb",
      palier: 3,
      type: "Horde",
      categorie: "Bête",
      nom: "Vampire (nuée de chauves-souris) (5/PB)",
      description: "Une nuée de chauves-souris buveuses de sang.",
      motivation: "murmurer, occulter la lune, répandre la maladie",
      difficulte: 15,
      seuilMineur: 16,
      seuilMajeur: 30,
      blessure: 8,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Crocs : mêlée, 3d6+6 phy",
      experience: "Sang +3",
      aptitudes: [
        {
          nom: "Horde (2d6)",
          tag: "passive",
          texte:
            "Lorsque la Nuée a coché au moins la moitié de ses PB, son attaque standard n'inflige plus que 2d6 dégâts physiques.",
        },
        {
          nom: "Multitude aveuglante",
          tag: "passive",
          texte:
            "La Nuée est si dense qu'elle bloque la vision de toute personne avec laquelle elle entre en contact. Les créatures en Mêlée ont un désavantage pour effectuer des attaques contre des adversaires autres que la Nuée.",
        },
        {
          nom: "Suceurs de sang",
          tag: "réaction",
          texte:
            "Lorsque la Nuée inflige des dégâts à une cible, vous pouvez cocher un Stress pour qu'elle s'en nourrisse. La cible coche un PB supplémentaire et la Nuée efface un PB.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "ondine-maudite",
      palier: 3,
      type: "Standard",
      categorie: "Aquatique",
      nom: "Ondin maudit",
      description:
        "Une créature mi-poisson, mi-humaine, liée par un lien psychique aux Guetteurs des profondeurs.",
      motivation:
        "frapper depuis les ombres, séparer les ennemis, tirer parti de l'environnement aquatique",
      difficulte: 16,
      seuilMineur: 18,
      seuilMajeur: 35,
      blessure: 5,
      stress: 4,
      modAttaque: 3,
      attaqueStandard: "Trident à chaîne : longue, 3d6 phy",
      experience: "Aquatique +3",
      aptitudes: [
        {
          nom: "Queue de poisson",
          tag: "passive",
          texte: "L'Ondin est Vulnérable hors de l'eau.",
        },
        {
          nom: "Se liguer",
          tag: "passive",
          texte:
            "L'Ondin bénéficie d'un bonus de +2 aux jets d'attaque contre les cibles en Mêlée avec un ou plusieurs alliés.",
        },
        {
          nom: "« Venez par ici ! »",
          tag: "réaction",
          texte:
            "Lorsque l'Ondin réussit une attaque standard contre une cible située à une portée supérieure à Mêlée, vous pouvez cocher un Stress pour la rapprocher en Mêlée. Si vous le faites, vous pouvez dépenser une Peur pour effectuer une attaque standard avec un avantage contre la cible.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "phenix",
      palier: 3,
      type: "Distant",
      categorie: "Bête",
      nom: "Phénix",
      description:
        "Un aigle gigantesque, fait de flammes magiques, impossible à tuer, et recherché pour son plumage aux vertus curatives.",
      motivation:
        "échapper aux poursuivants, manier la lumière et les flammes, vivre intensément, voler à travers les cieux",
      difficulte: 18,
      seuilMineur: 19,
      seuilMajeur: 30,
      blessure: 6,
      stress: 6,
      modAttaque: 4,
      attaqueStandard: "Trait de feu : très longue, 3d10+3 mag",
      experience: "Éclatant +4, Légendaire +3",
      aptitudes: [
        {
          nom: "Aura purificatrice",
          tag: "passive",
          texte:
            "Tout PJ qui effectue une action à portée de Mêlée du Phénix peut dépenser un Espoir pour se purifier dans sa chaleur apaisante, effaçant ainsi un PB ou un Stress ainsi que tous ses états.",
        },
        {
          nom: "Semence de feu",
          tag: "réaction",
          texte:
            "Le Phénix saigne un feu magique. Lorsque le Phénix coche un PB, invoquez un Élémentaire de feu mineur à Très courte portée.",
        },
        {
          nom: "Résurrection",
          tag: "évolution",
          texte:
            "Lorsque le Phénix est vaincu, il se transforme en un nuage de cendres qui, quand il se disperse, dévoile un œuf fumant. L'œuf est immunisé contre tous les dégâts, et dégage une aura de chaleur qui inflige 3d4 dégâts magiques directs à quiconque le touche. Au bout de 7 jours, l'œuf éclot pour donner naissance à un nouveau Phénix avec tous ses PB et son Stress effacés.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "plesiosaure",
      palier: 3,
      type: "Standard",
      categorie: "Aquatique",
      nom: "Plésiosaure",
      description:
        "Un lézard marin de la taille d'une petite embarcation, doté d'un long cou et de quatre nageoires.",
      motivation:
        "manger des poissons, nager paisiblement, plonger plus profondément",
      difficulte: 16,
      seuilMineur: 18,
      seuilMajeur: 35,
      blessure: 7,
      stress: 5,
      modAttaque: 2,
      attaqueStandard: "Morsure : très courte, 3d8+5 phy",
      experience: "Lochs +3",
      aptitudes: [
        {
          nom: "Ce n'est qu'une rumeur",
          tag: "passive",
          texte:
            "Lorsqu'il est profondément enfoncé dans l'eau, le plésiosaure ne peut être ni localisé ni pris pour cible.",
        },
        {
          nom: "Mur d'eau",
          tag: "action",
          texte:
            "Cochez un Stress pour que le plésiosaure jaillisse de l'eau et retombe à sa surface, projetant un mur d'eau d'un côté de son corps. Chaque PJ jusqu'à Longue portée de ce côté du plésiosaure doit réussir un jet de réaction d'Agilité (18) ou subir 3d10 dégâts physiques et être repoussé à Longue portée.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "pretre-de-la-douleur",
      palier: 3,
      type: "Social",
      categorie: "Royaume extérieurs",
      nom: "Prêtre de la douleur",
      description:
        "Un membre d'un ordre religieux issu d'une autre dimension, voué à l'exploration des limites de la souffrance et de l'extase humaines.",
      motivation:
        "les tenter avec leurs désirs les plus profonds, repérer les innocents ou les curieux, se nourrir d'émotions",
      difficulte: 16,
      seuilMineur: 16,
      seuilMajeur: 32,
      blessure: 6,
      stress: 5,
      modAttaque: 0,
      attaqueStandard: "Instruments de torture : mêlée, 3d6+4 phy",
      experience: "Expérimentation +4",
      aptitudes: [
        {
          nom: "Voyage entre les mondes",
          tag: "action",
          texte:
            "Cochez un Stress pour placer le prêtre n'importe où jusqu'à Longue portée et le mettre immédiatement à nouveau en avant.",
        },
        {
          nom: "Plaisir et douleur",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ se trouvant à Courte portée du Prêtre gagne un Espoir ou coche des PB, lancez un d8. Sur un 8, le Prêtre ouvre un portail vers sa dimension d'origine et s'y enfuit avec le membre du groupe le plus proche. Vous gagnez 1d6 Peurs. Le portail reste ouvert jusqu'à ce que le Prêtre soit vaincu ou à nouveau mis en avant.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "roc",
      palier: 3,
      type: "Solo",
      categorie: "Bête",
      nom: "Roc",
      description:
        "Un faucon géant qui niche dans les montagnes et déclenche des tempêtes.",
      motivation:
        "cracher la foudre et faire retentir le tonnerre, lacérer de ses serres, observer de loin, protéger les œufs",
      difficulte: 18,
      seuilMineur: 20,
      seuilMajeur: 35,
      blessure: 12,
      stress: 6,
      modAttaque: 3,
      attaqueStandard: "Bec & serres : très courte, 3d12+8 phy",
      experience: "Sommets escarpés +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le Roc peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "Oiseau de proie",
          tag: "passive",
          texte:
            "Une fois par tour de MJ, le Roc peut se déplacer jusqu'à Longue portée avant ou après avoir effectué une action.",
        },
        {
          nom: "Ça va secouer",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Roc déclenche une tempête de foudre et de tonnerre. Effectuez un jet d'attaque contre 1d4+1 cibles jusqu'à Longue portée. Celles qui sont touchées subissent 3d12 dégâts magiques. Puis chaque cible jusqu'à Longue portée du Roc doit effectuer un jet de réaction d'Agilité (20). Celles qui échouent subissent 3d8 dégâts physiques et sont repoussées à Courte portée. Les cibles qui réussissent doivent cocher un Stress.",
        },
        {
          nom: "Étreinte écrasante",
          tag: "réaction",
          texte:
            "Lorsque le Roc réussit une attaque standard, vous pouvez cocher un Stress pour qu'il écrase la cible avec ses serres, la forçant à cocher 1d4 Stress et la Bloquant jusqu'à ce qu'elle réussisse un jet de Force (20).",
        },
        {
          nom: "Gardien du nid",
          tag: "évolution",
          texte:
            "Lorsque les œufs du Roc sont menacés, celui-ci acquiert les aptitudes suivantes :",
        },
        {
          nom: "Colérique",
          tag: "passive",
          texte:
            "Le Roc bénéficie d'un bonus de +2 à sa Difficulté et d'un bonus aux jets de dégâts égal au nombre Stress qu'il a cochés.",
        },
        {
          nom: "Aura électrique",
          tag: "passive",
          texte:
            "Le Roc bénéficie d'une résistance aux dégâts magiques. Les PJ qui ratent un jet jusqu'à Très courte portée doivent dépenser un Espoir ou cocher 1d4 Stress.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "roi-des-ombres-chevauchant",
      palier: 3,
      type: "Soutien",
      categorie: "Esprit",
      nom: "Roi d'ombre sur sa sinistre monture",
      description:
        "L'ombre d'un souverain oublié, condamné à sillonner les cieux sur le dos d'une anguille ailée au service d'un mal encore plus grand.",
      motivation:
        "inspirer la terreur, surveiller les cieux, trouver des objets magiques",
      difficulte: 15,
      seuilMineur: 24,
      seuilMajeur: 38,
      blessure: 8,
      stress: 5,
      modAttaque: 4,
      attaqueStandard: "Lance d'arçon maudite : courte, 3d10+6 mag",
      experience: "Guetteur +3",
      aptitudes: [
        {
          nom: "Sinistre monture",
          tag: "passive",
          texte:
            "Tant que le Roi d'ombre est sur sa monture, il bénéficie d'un bonus de +2 à sa Difficulté. Lorsque le Roi d'ombre subit des dégâts Graves, il est désarçonné de sa monture. Si le Roi d'ombre est désarçonné, sa monture disparaît jusqu'à ce que vous cochiez un Stress pour l'invoquer à nouveau.",
        },
        {
          nom: "Lumière et ombre",
          tag: "passive",
          texte:
            "Le Roi d'ombre a un avantage sur les jets d'attaque lorsqu'il se trouve dans l'ombre ou dans les ténèbres, mais un désavantage lorsqu'il se trouve en pleine lumière.",
        },
        {
          nom: "Chasseur de reliques",
          tag: "passive",
          texte:
            "Le Roi d'ombre a un avantage sur les jets d'attaque contre les PJ équipés d'armes ou d'armures magiques.",
        },
        {
          nom: "Chant infernal",
          tag: "action",
          texte:
            "Dépensez 2 Peurs pour que la monture du Roi d'ombre pousse un cri à glacer le sang qui résonne sur tout le champ de bataille. Tous les PJ jusqu'à Longue portée doivent faire un jet de réaction de Présence (18). Les cibles qui réussissent doivent cocher un Stress. Les cibles qui échouent cochent un Stress et perdent un Espoir. Si un PJ ne peut pas perdre d'Espoir, vous gagnez 2 Peurs.",
        },
        {
          nom: "Soutien aérien",
          tag: "réaction",
          texte:
            "Trois fois par scène, vous pouvez dépenser une Peur pour qu'un allié jusqu'à Longue portée relance une attaque ratée avec un avantage.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "seigneur-vampire",
      palier: 3,
      type: "Solo",
      categorie: "Mort-vivant",
      nom: "Vampire (seigneur)",
      description:
        "Un seigneur vampire cruel issu d'une époque révolue depuis longtemps, condamné à l'immortalité.",
      motivation: "corrompre, détruire, submerger de pouvoir maléfique",
      difficulte: 18,
      seuilMineur: 24,
      seuilMajeur: 45,
      blessure: 7,
      stress: 7,
      modAttaque: 5,
      attaqueStandard: "Griffes : mêlée, 3d10+2 phy",
      experience: "Mal +3, Noble +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le Seigneur vampire peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Cœur de minuit",
          tag: "passive",
          texte:
            "Compte à rebours sur le long terme (6). Le Seigneur vampire conserve son cœur caché dans un endroit sûr. S'il est détruit, le Seigneur vampire meurt. Sinon, quand le Seigneur vampire est vaincu, activez le compte à rebours. Il diminue chaque fois que les PJ terminent un long repos. Quand il arrive à terme, le Seigneur vampire renaît à Courte portée du cœur, avec tous ses PB et son Stress effacés.",
        },
        {
          nom: "Terrifiant",
          tag: "passive",
          texte:
            "Lorsque le Seigneur vampire réussit un jet d'attaque, tous les PJ à Courte portée perdent un Espoir et vous gagnez une Peur.",
        },
        {
          nom: "Déchaîner le feu de l'enfer",
          tag: "action",
          texte:
            "Cochez un Stress pour que le Seigneur vampire invoque momentanément 1d4 rafales de feu de l'Enfer jusqu'à Longue portée. Chaque rafale inflige 3d6 dégâts magiques à chaque cible jusqu'à Très courte portée. Si une cible subit des dégâts provenant de plusieurs salves, additionnez ces dégâts.",
        },
        {
          nom: "Résurgence",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ à Très courte portée effectue un jet avec Espoir, vous pouvez dépenser une Peur pour effacer un PB ou un Stress.",
        },
        {
          nom: "Se fondre dans l'ombre",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ inflige des dégâts au Seigneur vampire, vous pouvez dépenser une Peur pour lancer un d6. Sur un résultat supérieur ou égal à 5, annulez les dégâts, puis téléportez le Seigneur vampire vers un point situé jusqu'à Longue portée.",
        },
        {
          nom: "Aile de l'enfer",
          tag: "évolution",
          texte:
            "Lorsque le Seigneur vampire coche la moitié de ses PB, il se transforme en Aile de l'enfer, une créature démoniaque gigantesque ressemblant à une chauve-souris. Il gagne les aptitudes « Sur des ailes écarlates » et « Bain de sang » et remplace son attaque standard par l'attaque standard suivante : Griffes : Courte | 3d12+6 phy.",
        },
        {
          nom: "Sur des ailes écarlates",
          tag: "passive",
          texte:
            "En vol, l'Aile de l'enfer gagne un bonus de +1 à sa Difficulté.",
        },
        {
          nom: "Bain de sang",
          tag: "réaction",
          texte:
            "Lorsque l'Aile de l'enfer subit des dégâts Majeurs ou supérieurs, le sol jusqu'à Très courte portée se couvre de sang, infligeant 3d10 dégâts magiques à toutes les autres créatures présentes dans la zone. Quand l'Aile de l'enfer est mise en avant lors des tours de MJ suivants, toutes les autres créatures présentes dans cette zone subissent 3d6 dégâts magiques.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "spectre-chuchotant",
      palier: 3,
      type: "Traqueur",
      categorie: "Esprit",
      nom: "Spectre-murmure",
      description:
        "Les échos des promesses non tenues et des rêves inassouvis se matérialisent sous la forme d'un linceul flottant et translucide, fait de velours noir en lambeaux, aux contours vaguement humanoïdes.",
      motivation:
        "attacher les membres, faire tomber d'une grande hauteur, s'enrouler autour des têtes, soulever du sol, virevolter dans les airs",
      difficulte: 16,
      seuilMineur: 20,
      seuilMajeur: 32,
      blessure: 6,
      stress: 6,
      modAttaque: 4,
      attaqueStandard: "Contact d'ombre : mêlée, 3d8+4 mag",
      experience: "Rêves +4",
      aptitudes: [
        {
          nom: "Ectoplasme supérieur",
          tag: "passive",
          texte:
            "Le Spectre est résistant aux dégâts physiques et peut traverser les objets solides.",
        },
        {
          nom: "Lugubre",
          tag: "passive",
          texte:
            "Lorsque le Spectre réussit une attaque, tous les PJ à Courte portée cochent un Stress et vous gagnez une Peur.",
        },
        {
          nom: "Linceul cauchemardesque",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Spectre s'enroule autour d'un PJ en Mêlée, Enveloppant ainsi la cible jusqu'à ce que celle-ci réussisse un jet de Force pour se débarrasser du Spectre ou que ce dernier subisse des dégâts Majeurs ou supérieurs. Tant qu'elle est Enveloppée, la cible a un désavantage pour ses jets d'attaque et coche un Stress lorsqu'elle effectue un jet avec Peur. De plus, les dégâts qui seraient infligés au Spectre sont répartis à parts égales entre ce dernier et la cible Enveloppée.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "suceur-d-entrailles",
      palier: 3,
      type: "Traqueur",
      categorie: "Déchu",
      nom: "Traîne-entrailles",
      description:
        "Un démon vampirique dont le haut du corps se détache au coucher du soleil pour survoler les villages voisins à la recherche de victimes. Il possède un torse ailé d'où pendent les entrailles.",
      motivation: "déchirer en deux, s'agripper à une proie, sucer le sang",
      difficulte: 14,
      seuilMineur: 16,
      seuilMajeur: 30,
      blessure: 5,
      stress: 3,
      modAttaque: 2,
      attaqueStandard: "Longs ongles : mêlée, 2d6+7 phy",
      experience: "Volant +3",
      aptitudes: [
        {
          nom: "Rassembler ou mourir",
          tag: "passive",
          texte:
            "Le Traîne-entrailles meurt s'il n'a pas réussi à rassembler les deux moitiés de son corps avant l'aube.",
        },
        {
          nom: "Viscères enchevêtrantes",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Traîne-entrailles s'accroche à une cible jusqu'à Très courte portée. La victime est Bloquée jusqu'à ce qu'elle parvienne à s'échapper en réussissant un jet de Force (16).",
        },
        {
          nom: "Succion de la vie",
          tag: "action",
          texte:
            "Cochez un Stress pour que le Traîne-entrailles boive le sang d'une cible Bloquée en Mêlée. La cible coche un PB et le Traîne-entrailles efface un PB.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "titan-de-feu",
      palier: 3,
      type: "Solo",
      categorie: "Géant",
      nom: "Titan de feu",
      description:
        "Un colosse en armure, à la peau gris cendré et aux cheveux flamboyants. Il manie une grande épée qu'il a magistralement créée dans sa propre forge.",
      motivation:
        "agir avec courage, faire la guerre, réfléchir de manière tactique",
      difficulte: 18,
      seuilMineur: 19,
      seuilMajeur: 35,
      blessure: 10,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Grande épée : courte, 3d12+4 phy",
      experience: "Forge +5, Tactique +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le Titan peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Armure magistrale",
          tag: "passive",
          texte:
            "Compte à rebours (3). Quand le Titan apparaît pour la première fois, activez le compte à rebours. Il diminue quand le Titan subit des dégâts Majeurs ou Graves. Jusqu'à ce que le compte à rebours arrive à son terme, réduisez les dégâts imminents de 1d12. Quand il arrive à terme, le Titan gagne un bonus de +1 à sa Difficulté et à ses jets d'attaque.",
        },
        {
          nom: "Élan",
          tag: "passive",
          texte:
            "Quand le Titan réussit une attaque contre un PJ, vous gagnez une Peur.",
        },
        {
          nom: "Lancer de rocher",
          tag: "action",
          texte:
            "Cochez un Stress pour choisir un point situé jusqu'à Longue portée, puis effectuez une attaque contre toutes les cibles se trouvant entre le Titan et ce point. Celles qui sont touchées subissent 3d12 dégâts physiques.",
        },
        {
          nom: "Briseur de crâne",
          tag: "action",
          texte:
            "Cochez un Stress pour placer un jeton sur ce bloc de stats. La prochaine fois que le Titan est mis en avant, vous devez dépenser le jeton de ce bloc de stats et effectuer une attaque contre un PJ jusqu'à Courte portée. Sur un succès, infligez 3d20+5 dégâts physiques directs. Sur un échec, la cible doit cocher un Stress.",
        },
        {
          nom: "Cœur ardent",
          tag: "réaction",
          texte:
            "Lorsque le Titan coche au moins la moitié de ses PB, vous pouvez dépenser une Peur et cocher autant de Stress que vous le souhaitez pour effacer le même nombre de PB.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "titan-de-givre",
      palier: 3,
      type: "Cogneur",
      categorie: "Géant",
      nom: "Titan du givre",
      description:
        "Un colosse à la peau bleue, aux cheveux givrés et qui porte sur lui les trophées de ses batailles passées.",
      motivation:
        "accumuler les trophées, mener des raids et piller, mettre à l'épreuve",
      difficulte: 17,
      seuilMineur: 22,
      seuilMajeur: 40,
      blessure: 10,
      stress: 4,
      modAttaque: 7,
      attaqueStandard: "Doubles haches : très courte, 3d10+2 phy",
      experience: "Froid +3, Guerre +3",
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "Le Titan peut être mis en avant jusqu'à deux fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Cor de guerre",
          tag: "action",
          texte:
            "Cochez un Stress pour obliger chaque PJ jusqu'à Longue portée à réussir un jet de réaction de Présence ou devoir cocher un Stress et être Vulnérable jusqu'après la prochaine attaque contre lui.",
        },
        {
          nom: "Ruée du taureau",
          tag: "action",
          texte:
            "Cochez un Stress pour avancer à Courte portée et effectuer un jet d'attaque contre une cible en Mêlée. Sur un succès, infligez 4d10+2 dégâts physiques et repoussez la cible à Courte portée.",
        },
        {
          nom: "Frappe fendante",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ coche des PB à cause de l'attaque standard du Titan, vous pouvez cocher un Stress pour forcer un autre PJ à Très courte portée, contre lequel l'attaque aurait réussi, à cocher le même nombre de PB.",
        },
        {
          nom: "Chasseur de trophées",
          tag: "réaction",
          texte:
            "Lorsque le Titan vainc un PJ, il s'empare de l'objet le plus précieux de ce dernier pour en faire un trophée.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "titan-de-la-tempete",
      palier: 3,
      type: "Solo",
      categorie: "Géant",
      nom: "Titan des tempêtes",
      description:
        "Un colosse ancestral, sage et capricieux, dont les cheveux sont faits de brume et dont la peau crépite d'électricité.",
      motivation: "attendre, exploser de rage, observer",
      difficulte: 20,
      seuilMineur: 35,
      seuilMajeur: 70,
      blessure: 11,
      stress: 8,
      modAttaque: 7,
      attaqueStandard: "Éclair : longue, 3d20+10 mag",
      experience: "Puissance de la tempête +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le Titan peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Élan",
          tag: "passive",
          texte:
            "Quand le Titan réussit une attaque contre un PJ, vous gagnez une Peur.",
        },
        {
          nom: "Sphères de foudre",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Titan fasse apparaître 1d4 sphères d'énergie électrique à Courte portée. Quand le Titan est mis en avant, il peut déplacer chaque sphère jusqu'à Courte portée. Lorsqu'une sphère se déplace à Très courte portée d'un PJ, celui-ci subit 4d6 dégâts magiques, puis la sphère disparaît. Chaque sphère a la même Difficulté que le Titan et disparaît si une créature lui inflige des dégâts magiques.",
        },
        {
          nom: "Faiseur de tempête",
          tag: "action",
          texte:
            "Cochez un Stress pour que le Titan invoque une tempête. Tous les PJ jusqu'à Courte portée du Titan doivent faire un jet de réaction de Force. Les cibles qui ratent subissent 3d12 dégâts magiques et sont Vulnérables jusqu'à ce qu'elles soient mises en avant. Celles qui réussissent subissent seulement la moitié des dégâts.",
        },
        {
          nom: "Coup de tonnerre",
          tag: "action",
          texte:
            "Dépensez une Peur pour cibler jusqu'à trois PJ situés devant la Titan à Courte portée. Chaque cible coche un Stress et est Vulnérable jusqu'à ce qu'elle effectue un jet avec Espoir.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "tortue-de-mer-titanesse",
      palier: 3,
      type: "Solo",
      categorie: "Aquatique",
      nom: "Tortue de mer gargantuesque",
      description:
        "Une tortue de mer gigantesque dotée d'une carapace et d'un bec aussi durs que l'adamantine.",
      motivation:
        "accumuler les richesses, couler des navires marchands, guetter, utiliser les vagues comme abri",
      difficulte: 18,
      seuilMineur: 21,
      seuilMajeur: 41,
      blessure: 10,
      stress: 6,
      modAttaque: 7,
      attaqueStandard: "Mâchoires broyeuses : très courte, 3d12+7 phy",
      experience: "Haute mer +5",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "La Tortue peut être mise en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "Morsure perforante",
          tag: "passive",
          texte:
            "Lorsque la Tortue réussit une attaque standard contre un PJ, celui-ci doit soit cocher un Emplacement d'armure sans en recevoir les bénéfices, soit subir le double de dégâts.",
        },
        {
          nom: "Frappe caudale",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer une attaque standard contre tous les PJ jusqu'à Très courte portée. Sur un succès, chaque cible subit 1d12 dégâts physiques supplémentaires et est repoussée de la Tortue jusqu'à Courte portée.",
        },
        {
          nom: "Aspersion gigatonique",
          tag: "action",
          texte:
            "Dépensez une Peur pour que la Tortue utilise son poids afin de produire un mur d'eau inarrêtable qui cible toutes les créatures jusqu'à Longue portée. Chaque PJ doit effectuer un jet de réaction de Force. Les cibles qui échouent sont repoussées de la Tortue à Courte portée, subissent 4d8 dégâts physiques et sont temporairement Vulnérables. Les cibles qui réussissent doivent cocher un Stress. Pour chaque cible qui échoue, vous gagnez une Peur.",
        },
        {
          nom: "Souffle de vapeur",
          tag: "action",
          texte:
            "Dépensez 2 Peurs pour que la Tortue projette un jet de vapeur surchauffée visant tous les PJ situés devant elle à Courte portée. Chaque cible doit faire un jet de réaction d'Agilité. Les cibles qui échouent subissent 4d8 dégâts magiques et sont temporairement Vulnérables. Les cibles qui réussissent doivent cocher un Stress ou subir la moitié des dégâts.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "ver-des-sables",
      palier: 3,
      type: "Cogneur",
      categorie: "Monstre",
      nom: "Wyrm des sables",
      description:
        "Un gigantesque ver fouisseur doté d'une carapace et de mâchoires redoutables. Ce chasseur intelligent et opportuniste peut « nager » dans le sable aussi vite qu'un guépard court sur la terre ferme.",
      motivation:
        "creuser un tunnel et jaillir, manger et s'enfuir, prendre en embuscade par en dessous, utiliser les deux extrémités",
      difficulte: 17,
      seuilMineur: 21,
      seuilMajeur: 40,
      blessure: 6,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Morsure : très courte, 3d8+4 phy",
      experience: "Perception des vibrations +4",
      aptitudes: [
        {
          nom: "Dard caudal venimeux",
          tag: "action",
          texte:
            "Cochez un Stress pour attaquer une cible à Courte portée. Sur un succès, la cible subit 3d10+2 dégâts physiques et doit réussir un jet de réaction de Force ou être Bloquée et Vulnérable jusqu'à ce qu'elle effectue un jet avec Espoir.",
        },
        {
          nom: "Dévorer",
          tag: "action",
          texte:
            "Effectuez une attaque contre une cible en Mêlée. Sur un succès, le Wyrm Avale sa cible. Tant qu'elle est Avalée, la cible est Bloquée et coche un PB quand le Wyrm est mis en avant. Le Wyrm régurgite toutes les créatures Avalées quand il subit des dégâts Majeurs ou Graves.",
        },
        {
          nom: "Affamé, mais pas stupide",
          tag: "réaction",
          texte:
            "Lorsque le Wyrm perd la moitié de ses PB ou Avale une créature, lancez un d6. Sur un résultat inférieur ou égal à 3, le Wyrm se retire en lieu sûr.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "vouivre",
      palier: 3,
      type: "Standard",
      categorie: "Draconien",
      nom: "Vouivre",
      description:
        "Un dragon à deux pattes qui s'envole de son nid perché au sommet d'une montagne pour dévorer le bétail.",
      motivation:
        "attraper et saisir, projeter une longue ombre, tourbillonner dans les airs",
      difficulte: 16,
      seuilMineur: 18,
      seuilMajeur: 35,
      blessure: 7,
      stress: 5,
      modAttaque: 2,
      attaqueStandard: "Dents & griffes : très courte, 3d8+5 phy",
      experience: "Menace aérienne +4",
      aptitudes: [
        {
          nom: "Double frappe",
          tag: "action",
          texte:
            "Cochez un Stress pour que la Vouivre effectue deux attaques standard. Si les deux attaques touchent une même cible, leurs dégâts s'additionnent.",
        },
        {
          nom: "Hurlement terrifiant",
          tag: "action",
          texte:
            "Dépensez une Peur pour que la Vouivre pousse un hurlement à glacer le sang. Tous les PJ jusqu'à Longue portée sont Terrifiés jusqu'à ce qu'ils réussissent un jet de Présence (18) pour se débarrasser de cet état, ou jusqu'à ce que la Vouivre soit vaincue. Tant qu'un PJ est Terrifié, il ne gagne pas d'Espoir quand il effectue un jet avec Espoir.",
        },
        {
          nom: "Serrer",
          tag: "réaction",
          texte:
            "Lorsque la Vouivre réussit une attaque contre un PJ, vous pouvez dépenser une Peur pour qu'elle le Bloque dans ses griffes jusqu'à ce que le PJ réussisse un jet de Force (18) ou que la Vouivre subisse des dégâts Majeurs ou supérieurs. Tant qu'il est ainsi Bloqué, la PJ a un désavantage pour ses jets d'attaque.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "abomination-cephilith",
      palier: 4,
      type: "Cogneur",
      categorie: "céphilith",
      nom: "Céphilith (abomination)",
      description:
        "Une créature batracienne bestiale et massive issue des marais. Sous sa peau translucide, on peut discerner des sangsues ressemblant à des têtards qui se tortillent.",
      motivation:
        "bondir de manière menaçante, fracasser et agripper, se déplacer avec une rapidité surprenante, soulever des charges lourdes",
      difficulte: 19,
      seuilMineur: 35,
      seuilMajeur: 70,
      blessure: 7,
      stress: 5,
      modAttaque: 4,
      attaqueStandard: "Poings brumeux : mêlée, 4d10+10 phy",
      experience: "Brute +3",
      aptitudes: [
        {
          nom: "Peau toxique",
          tag: "passive",
          texte:
            "Un PJ qui entre en contact physique avec l'Abomination doit lancer un d6. Sur un résultat inférieur ou égal à 3, le PJ doit cocher un Emplacement d'armure ou perdre 2 PB.",
        },
        {
          nom: "Étreinte d'ours",
          tag: "action",
          texte:
            "Cochez un stress pour effectuer une attaque standard contre une cible en Mêlée. Sur un succès, la cible subit des dégâts standard et elle est Empoignée jusqu'à ce qu'elle parvienne à s'échapper en réussissant un jet de Force. Tant qu'elle est Empoignée, la cible est Vulnérable et Bloquée.",
        },
        {
          nom: "Crunch !",
          tag: "action",
          texte:
            "Dépensez une Peur pour infliger 4d12 dégâts physiques directs à une créature Empoignée par l'Abomination.",
        },
        {
          nom: "Attaque de langue",
          tag: "action",
          texte:
            "Dépensez une Peur pour que l'Abomination attire en Mêlée une cible située jusqu'à Longue portée, puis mettez immédiatement l'Abomination à nouveau en avant.",
        },
        {
          nom: "Sangsues fouisseuses",
          tag: "réaction",
          texte:
            "Lorsque l'Abomination subit des dégâts Majeurs ou supérieurs, sa peau éclate, libérant une nuée de larves sous-cutanées. Tous les PJ à Courte portée doivent faire un jet de réaction d'Agilité. Les cibles qui échouent sont couvertes de 2d4 sangsues qui s'enfouissent sous leur peau. Tant que les sangsues n'ont pas été délogées en réussissant un jet de Finesse (21), les dégâts subis par la cible sont augmentés de +1 pour chaque sangsue sous sa peau.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "ch-ur-sacre-6-pb",
      palier: 4,
      type: "Horde",
      categorie: "Divin",
      nom: "Chœur sacré (6/PB)",
      description:
        "Une légion céleste d'humanoïdes ailés dont le chant provoque des larmes de recueillement religieux.",
      motivation: "faire entendre ses voix, faire taire l'incrédulité",
      difficulte: 17,
      seuilMineur: 24,
      seuilMajeur: 48,
      blessure: 7,
      stress: 6,
      modAttaque: 2,
      attaqueStandard: "Déflagration vocale : longue, 4d10 mag",
      experience: "Musique +2",
      aptitudes: [
        {
          nom: "Horde (2d10)",
          tag: "passive",
          texte:
            "Lorsque le Chœur a coché au moins la moitié de ses PB, son attaque standard n'inflige plus que 2d10 dégâts magiques.",
        },
        {
          nom: "Coda céleste",
          tag: "passive",
          texte:
            "Compte à rebours (Boucle 3). Le chant divin du Chœur s'amplifie à chaque refrain. Quand le Chœur apparaît pour la première fois, activez le compte à rebours. Il diminue chaque fois qu'un PJ gagne un Espoir. Quand il arrive à terme, placez un jeton sur ce bloc de stats. Le Chœur gagne un bonus à ses jets de dégâts égal au nombre de jetons sur ce bloc de stats.",
        },
        {
          nom: "Assaut sonore",
          tag: "action",
          texte:
            "Le Chœur libère d'un seul coup toute l'énergie divine qu'il a accumulée en retirant tous les jetons sur ce bloc de stats. Pour chaque jeton retiré, infligez 1d12 dégâts magiques directs à chaque ennemi à Courte portée.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "cipactli",
      palier: 4,
      type: "Solo",
      categorie: "Monstre",
      nom: "Cipactli",
      description:
        "Un crocodile gigantesque dont le corps est recouvert d'un patchwork d'écailles de poisson, de peau de crapaud et de dizaines de bouches affamées.",
      motivation: "dévorer, transformer les terres, piétiner",
      difficulte: 20,
      seuilMineur: 35,
      seuilMajeur: 60,
      blessure: 8,
      stress: 5,
      modAttaque: 8,
      attaqueStandard: "Morsure : courte, 4d8+12 phy",
      experience: "Affamé +3, Primordial +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le Cipactli peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "Beaucoup trop de bouches",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer une attaque standard contre toutes les cibles à Très courte portée. Les cibles touchées par le Cipactli doivent aussi cocher un Stress.",
        },
        {
          nom: "Alimentation frénétique",
          tag: "action",
          texte:
            "Dépensez une Peur pour forcer tous les PJ jusqu'à Courte portée à réussir un jet de réaction d'Instinct ou subir 4d6 dégâts physiques directs. Le Cipactli efface un PB pour chaque créature ayant subi des dégâts Graves lors de cette attaque.",
        },
        {
          nom: "Foulée sismique",
          tag: "action",
          texte:
            "Cochez un Stress pour obliger chacun des PJ jusqu'à Longue portée à effectuer un jet de réaction d'Agilité. Les cibles qui ratent cochent 2 Stress et sont Vulnérables jusqu'à ce qu'elles subissent des dégâts. Les cibles qui réussissent doivent cocher un Stress.",
        },
        {
          nom: "Sang de vie",
          tag: "réaction",
          texte:
            "Lorsque le Cipactli subit des dégâts Graves, son sang gicle au sol et se transforme instantanément en jungle. Toutes les créatures jusqu'à Courte portée sont temporairement Bloquées.",
        },
        {
          nom: "Explosion verdoyante",
          tag: "réaction",
          texte:
            "Lorsque le Cipactli coche son dernier PB, de son corps jaillit une végétation dense qui se répand sur le paysage.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "supreme-demiurge-adonix",
      palier: 4,
      type: "Solo",
      categorie: "Divin",
      nom: "Démiurge suprême Adonix",
      description:
        "L'ange à quatre visages issu des Saintes Hauteurs qui se manifeste dans le Royaume mortel sous la forme d'un tétraèdre flottant doté de nombreux yeux et de plusieurs paires d'ailes métalliques recouvertes de plumes.",
      motivation:
        "donner vie par la parole, établir sa domination, s'exiler de la réalité, planer au-dessus de tout",
      difficulte: 20,
      seuilMineur: 35,
      seuilMajeur: 70,
      blessure: 12,
      stress: 10,
      modAttaque: 8,
      attaqueStandard: "Coup d'aile : courte, 4d12+10 phy",
      experience: "Omnipotence +10, N'ayez pas peur +5",
      aptitudes: [
        {
          nom: "Impitoyable (4)",
          tag: "passive",
          texte:
            "Adonix peut être mis en avant jusqu'à quatre fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Archonte élémentaire",
          tag: "action",
          texte:
            "Cochez un Stress pour lancer un d4. Adonix active l'effet correspondant : 1. Rayon de feu. Adonix manifeste un rayon de feu élémentaire dont la largeur est Très courte. Le rayon s'étend à partir d'Adonix jusqu'à l'autre extrémité du champ de bataille. Toutes les cibles sur la trajectoire du rayon doivent faire un jet de réaction d'Agilité. Celles qui échouent subissent des dégâts Graves. Celles qui réussissent subissent des dégâts Mineurs. 2. Coup de tonnerre. Toutes les créatures jusqu'à Longue portée cochent un Stress et sont Vulnérables jusqu'à ce qu'elles réussissent un jet d'attaque ou que le Démiurge soit vaincu. 3. Éclair. Effectuez une attaque contre une cible jusqu'à Très longue portée. Si elle réussit, elle inflige 4d8 dégâts magiques. Si tous les résultats sont pairs, effectuez la même attaque contre une autre cible, en répétant le cycle jusqu'à ce que vous obteniez un résultat impair ou que vous n'ayez plus de cibles. 4. Tempête de glace. Chaque PJ jusqu'à Courte portée doit réussir un jet de réaction de Force ou cocher 1d4 Stress et être Bloqué jusqu'à ce qu'il dépense un Espoir pour s'échapper.",
        },
        {
          nom: "De l'Alpha à l'Oméga",
          tag: "évolution",
          texte:
            "Lorsqu'Adonix est vaincu, il renaît sous sa forme Oméga et efface tous ses PB et son Stress. Chaque PJ jusqu'à Très longue portée doit réussir un jet de réaction de Présence ou perdre un Espoir. Pour chaque Espoir ainsi perdu, gagnez une Peur. Sous cette forme, Adonix gagne les aptitudes suivantes :",
        },
        {
          nom: "Condamnation",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir un PJ et activer un compte à rebours de condamnation (1d8) pour celui-ci. Il diminue quand Adonix est mis en avant. Quand il arrive à terme, le PJ coche tous ses PB. Le compte à rebours cesse si Adonix subit des dégâts Graves. Vous ne pouvez avoir qu'un seul compte à rebours de condamnation actif en même temps.",
        },
        {
          nom: "Armageddon",
          tag: "réaction",
          texte:
            "Lorsqu'Adonix est à nouveau vaincu, il libère une tempête de réalité qui ébranle les royaumes jusqu'à leurs fondations. Lancez un d6. Sur un résultat de 5 ou 6, chaque PJ doit effectuer un acte de mort.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "vouivre-demoniaque",
      palier: 4,
      type: "Sbire",
      categorie: "Draconien",
      nom: "Fiélwyrm",
      description:
        "Un reptile bipède né d'une mystérieuse et ancienne magie draconique. Les Fiélwyrms sont davantage le prolongement de la volonté de leur maître draconique que des êtres à part entière.",
      motivation: "grouiller, se sacrifier, servir, tenir la position",
      difficulte: 17,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: 3,
      attaqueStandard: "Armes du trésor : mêlée, 11 phy",
      experience: "Lien draconique +2",
      aptitudes: [
        {
          nom: "Sbire (13)",
          tag: "passive",
          texte:
            "Le Fiélwyrm est vaincu dès qu'il subit des dégâts. Pour chaque tranche de 13 dégâts infligés au Fiélwyrm, le PJ triomphe d'un Sbire de plus (qui doit se trouver à portée de l'attaque).",
        },
        {
          nom: "Morsure venimeuse",
          tag: "action",
          texte:
            "Dépensez une Peur pour effectuer une attaque contre une cible en Mêlée. Sur un succès, infligez 4d4+4 dégâts physiques et Empoisonnez la cible jusqu'à ce qu'elle réussisse un jet de Force (20). Tant qu'elle est Empoisonnée, une cible doit lancer un d6 avant d'effectuer un jet d'action. Sur un résultat inférieur ou égal à 4, elle doit cocher un Stress.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir une cible et mettre en avant tous les Fiélwyrms à Courte portée de celle-ci. Ces Sbires approchent de la cible jusqu'à être en Mêlée avec elle et font un jet d'attaque commun. Sur un succès, chacun inflige 11 dégâts physiques. Combinez ces dégâts.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "dragon-de-rubis",
      palier: 4,
      type: "Standard",
      categorie: "Draconien",
      nom: "Dragon rubis",
      description:
        "Un immense dragon ailé avec des flammes qui couvent sous ses écailles scintillantes incrustées de pierres précieuses. La chaleur de son corps fait fondre la pierre.",
      motivation: "faire fondre, fendre la terre, protéger le trésor",
      difficulte: 19,
      seuilMineur: 30,
      seuilMajeur: 50,
      blessure: 6,
      stress: 4,
      modAttaque: 6,
      attaqueStandard: "Dents et griffes : courte, 4d10+8 phy",
      experience: "Montagnes +4",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le Dragon peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "Redoutable",
          tag: "passive",
          texte:
            "Lorsque le Dragon réussit une attaque contre un PJ ou qu'un PJ jusqu'à Longue portée rate un jet d'action, vous gagnez une Peur.",
        },
        {
          nom: "Souffle de fusion",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Dragon crache une déflagration de flammes contre toutes les cibles situées devant lui jusqu'à Courte portée. Chaque cible doit réussir un jet de réaction d'Agilité ou subir 4d12+10 dégâts magiques et cocher un Emplacement d'armure sans en recevoir les bénéfices (elle peut toutefois cocher un autre Emplacement pour réduire les dégâts).",
        },
        {
          nom: "Fissure volcanique",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Dragon claque sa queue contre le sol, ouvrant ainsi une fissure de lave qui se répand sur la zone jusqu'à Courte portée. Tous les PJ de la zone doivent faire un jet de réaction d'Agilité. Les cibles qui réussissent s'écartent immédiatement de la zone affectée. Celles qui échouent subissent 4d8+5 dégâts magiques. Tant que le Dragon n'est pas vaincu, toute créature qui pénètre dans cette zone subit 4d8+5 dégâts magiques.",
        },
        {
          nom: "Sang-chaud",
          tag: "réaction",
          texte:
            "Lorsqu'une créature jusqu'à Très courte portée réussit une attaque contre le Dragon, le sang de ce dernier jaillit de la blessure et la brûle, la forçant à cocher un Emplacement d'armure. Si elle ne peut pas cocher d'Emplacement d'armure, elle doit cocher 1d4 PB.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "gardien-du-continuum",
      palier: 4,
      type: "Cogneur",
      categorie: "Artificielle",
      nom: "Exécuteur temporel",
      description:
        "Un être mécanique géant issu d'une dimension hors du temps, construit par les Gardiens du Temps afin de préserver le Continuum sacré.",
      motivation:
        "rétablir la ligne temporelle, servir les Seigneurs de la continuité, traquer les hérétiques temporels",
      difficulte: 20,
      seuilMineur: 42,
      seuilMajeur: 68,
      blessure: 8,
      stress: 5,
      modAttaque: 4,
      attaqueStandard: "Marteau d'adamantine : très courte, 40 phy directs",
      experience: "Anomalies temporelles +3",
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "L'Exécuteur peut être mis en avant jusqu'à deux fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Boucle temporelle",
          tag: "passive",
          texte:
            "Compte à rebours (Boucle 2d6). Quand l'Exécuteur apparaît pour la première fois, activez le compte à rebours. Il diminue quand l'Exécuteur est mis en avant. Quand il arrive à terme, l'Exécuteur efface ses PB, son Stress et ses états. Relancez le compte à rebours quand l'Exécuteur subit des dégâts Graves.",
        },
        {
          nom: "Déplacement temporel",
          tag: "action",
          texte:
            "Cochez un Stress pour que l'Exécuteur se téléporte vers un point jusqu'à Très longue portée, puis mettez-le à nouveau en avant.",
        },
        {
          nom: "Retour en arrière instantané",
          tag: "réaction",
          texte:
            "Lorsque l'Exécuteur rate une attaque, vous pouvez dépenser une Peur pour relancer le dé.",
        },
        {
          nom: "Inversion de polarité",
          tag: "réaction",
          texte:
            "Jusqu'à trois fois par scène, vous pouvez dépenser une Peur pour retourner n'importe quel dé lancé sur sa face opposée. Cet effet ne peut pas modifier un succès critique.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "griffon",
      palier: 4,
      type: "Standard",
      categorie: "Monstre",
      nom: "Griffon",
      description:
        "Une grande créature ressemblant à un lion avec la tête, les serres et les ailes d'un aigle.",
      motivation: "attaquer en piqué, chasser, chercher une ouverture",
      difficulte: 18,
      seuilMineur: 30,
      seuilMajeur: 45,
      blessure: 6,
      stress: 4,
      modAttaque: 4,
      attaqueStandard: "Bec & serres : très courte, 4d8+4 phy",
      experience: "Richesses +5, Sens affûtés +3",
      aptitudes: [
        {
          nom: "Accumulateur de trésors",
          tag: "passive",
          texte:
            "Lorsqu'un PJ coche n'importe quel nombre de PB à cause de l'attaque du Griffon, il peut choisir à la place de donner au Griffon un nombre équivalent de sacs d'or.",
        },
        {
          nom: "Lacération en piqué",
          tag: "action",
          texte:
            "Déplacez le Griffon jusqu'à Longue portée et effectuez une attaque standard contre une cible se trouvant sur la trajectoire.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "legion-spectrale-10-pb",
      palier: 4,
      type: "Horde",
      categorie: "Mort-vivant",
      nom: "Légion effroyable (10/PB)",
      description:
        "Une armée innombrable de fantômes qui a été réveillée d'un sommeil sans rêves pour honorer un serment ancestral.",
      motivation: "grouiller, servir, submerger",
      difficulte: 17,
      seuilMineur: 25,
      seuilMajeur: 45,
      blessure: 8,
      stress: 5,
      modAttaque: 2,
      attaqueStandard: "Armements spectraux : courte, 4d6+10 mag",
      experience: "Tactiques +2",
      aptitudes: [
        {
          nom: "Horde (2d6+5)",
          tag: "passive",
          texte:
            "Lorsque la Légion a coché au moins la moitié de ses PB, son attaque standard n'inflige plus que 2d6+5 dégâts magiques.",
        },
        {
          nom: "Nécroplasmique",
          tag: "passive",
          texte:
            "La Légion est immunisée contre les dégâts physiques et subit le double de dégâts magiques.",
        },
        {
          nom: "Acte final",
          tag: "réaction",
          texte:
            "Lorsque la Légion est vaincue, elle effectue une attaque standard contre toutes les cibles situées à Courte portée avant d'être dissipée.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "machine-de-guerre-gigantesque",
      palier: 4,
      type: "Solo",
      categorie: "Artificielle",
      nom: "Machine de guerre gargantuesque",
      description:
        "Une créature artificielle en adamantine de 30 m de haut avec des yeux en pierres précieuses et qui est alimentée par un creuset de flammes élémentaires situé dans sa poitrine.",
      motivation: "broyer, détruire",
      difficulte: 20,
      seuilMineur: 48,
      seuilMajeur: 88,
      blessure: 10,
      stress: 6,
      modAttaque: 7,
      attaqueStandard: "Poings de fer : courte, 4d12+10 phy",
      experience: "Indestructible +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "La Machine peut être mise en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "Taille impressionnante",
          tag: "passive",
          texte:
            "Lorsque la Machine entre sur le champ de bataille, chaque PJ doit soit perdre un Espoir, soit cocher 1d4 Stress.",
        },
        {
          nom: "Coup de poing fusée",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer une attaque contre une cible à Courte portée. Sur un succès, la cible subit 4d12+10 dégâts physiques directs et coche 2 Emplacements d'armure sans bénéficier de leurs avantages.",
        },
        {
          nom: "Piétinement fracassant",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir un point situé à Courte portée et effectuez un jet d'attaque contre tous les ennemis se trouvant à Courte portée de ce point. Les cibles contre lesquelles l'attaque réussit subissent 4d12 dégâts physiques directs et sont Vulnérables jusqu'à ce qu'elles soient mises en avant. De plus, la zone affectée devient un terrain accidenté et un PJ doit réussir un jet de réaction d'Agilité (16) pour pouvoir la traverser.",
        },
        {
          nom: "Suralimenté",
          tag: "réaction",
          texte:
            "Compte à rebours (Boucle 2d6). Activez ce compte à rebours quand vous mettez la Machine en avant pour la première fois. Il diminue chaque fois que la Machine est mise en avant. Quand il arrive à terme, placez un jeton sur ce bloc de stats tandis que le creuset sur la poitrine de la Machine s'embrase d'une flamme magique. Pour chaque jeton sur ce bloc de stats, la Machine bénéficie d'un bonus de +1 à sa Difficulté et à ses jets d'attaque, et son attaque standard inflige 1d12 dégâts supplémentaires. Retirez un jeton quand la Machine subit des dégâts Graves.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "mere-des-eaux",
      palier: 4,
      type: "Solo",
      categorie: "Monstre",
      nom: "Mère de l'eau",
      description:
        "Un serpent gigantesque recouvert de fourrure qui chasse dans de vastes étendues d'eau.",
      motivation:
        "attirer les ennemis dans l'eau, contrôler le champ de bataille, écraser le monde",
      difficulte: 20,
      seuilMineur: 40,
      seuilMajeur: 70,
      blessure: 12,
      stress: 8,
      modAttaque: 8,
      attaqueStandard: "Morsure : très courte, 4d10+5 phy",
      experience: "Rivières +4",
      aptitudes: [
        {
          nom: "Segmentée",
          tag: "passive",
          texte:
            "Le corps de la Mère de l'eau est divisé en trois segments : la Tête, le Centre et la Queue. La Mère de l'eau se déplace toujours en commençant par la Tête, entraînant le Centre puis la Queue dans son sillage. Une créature peut attaquer la Mère de l'eau à condition qu'au moins un de ses segments se trouve à portée. Cependant, la Mère de l'eau ne peut effectuer une attaque standard que contre une cible se trouvant à portée de sa Tête. Si une attaque inflige des dégâts à la Mère de l'eau et que sa Tête se trouve à portée, l'attaque inflige 1d10 dégâts supplémentaires.",
        },
        {
          nom: "Mange le monde",
          tag: "action",
          texte:
            "Dépensez une Peur pour que la Mère de l'eau inspire brusquement. Chaque PJ à Courte portée de sa Tête doit réussir un jet de réaction de Force ou cocher un Stress et être attiré à portée de Mêlée de la Tête. Puis la Mère de l'eau effectue une attaque standard contre toutes les cibles situées à portée de Mêlée de sa Tête.",
        },
        {
          nom: "Constriction",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer une attaque contre toutes les cibles à portée de Mêlée du segment du Centre. Les cibles contre lesquelles l'attaque réussit subissent 4d8+8 dégâts physiques et sont temporairement Bloquées. Au début de chaque tour de MJ, vous pouvez cocher un Stress pour forcer toutes les cibles Bloquées par de la Mère de l'eau à cocher un PB.",
        },
        {
          nom: "Afflux de venin",
          tag: "réaction",
          texte:
            "Lorsque la Mère de l'eau réussit une attaque standard, vous pouvez dépenser une Peur pour rendre la cible Vulnérable jusqu'à la fin de la scène.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "mere-dragon-mitera",
      palier: 4,
      type: "Solo",
      categorie: "Draconien",
      nom: "Mère-dragon Mitéra",
      description:
        "Un dragon gigantesque à sept têtes, aux écailles de diamant éblouissantes qui scintillent de toutes les couleurs de l'arc-en-ciel.",
      motivation:
        "contrôler le champ de bataille, repousser les envahisseurs, semer la destruction, utiliser toutes les options disponibles, voler",
      difficulte: 16,
      seuilMineur: 35,
      seuilMajeur: 65,
      blessure: 12,
      stress: 10,
      modAttaque: 8,
      attaqueStandard: "Morsure & lacération : courte, 4d10+10 phy",
      experience: "Antique +5",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Mitéra peut être mise en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "Peau de diamant",
          tag: "passive",
          texte:
            "Compte à rebours (7). Quand Mitéra apparaît pour la première fois, activez le compte à rebours. Mitéra gagne un bonus à sa Difficulté égal à la valeur actuelle du dé de compte à rebours. Il diminue en fonction de l'aptitude « Sept-Têtes » de Mitéra. Quand le compte à rebours arrive à son terme, Mitéra devient Vulnérable et gagne un bonus de +2 à ses jets d'attaque.",
        },
        {
          nom: "Souffle élémentaire",
          tag: "action",
          texte:
            "Cochez un Stress pour que Mitéra libère de l'énergie élémentaire par l'une de ses têtes de votre choix : 1. Feu. Infligez 4d12 dégâts magiques à 1d4+1 cibles jusqu'à Courte portée. Les cibles qui subissent des dégâts doivent cocher un Emplacement d'armure ou cocher 2 PB de plus. 2. Foudre. Infligez 4d12 dégâts magiques à 1d6 cibles jusqu'à Longue portée, à condition que chaque cible au-delà de la première se trouve à Courte portée de la précédente. 3. Acide. Chaque PJ à Courte portée devant Mitéra doit faire un jet de réaction d'Agilité. Les cibles qui échouent doivent cocher 2 Emplacements d'armure et 2 PB. Les cibles qui réussissent doivent cocher 1 Emplacement d'armure et 1 PB. 4. Poison. Un miasme de gaz toxique provenant des marais rend Malades toutes les cibles situées à Courte portée de Mitéra. Tant qu'elle est Malade, une cible a un désavantage aux jets d'action jusqu'à ce qu'elle coche 1d4 Stress pour se débarrasser de cet état. 5. Glace. Chaque cible située devant Mitéra à Courte portée subit 4d8+8 dégâts magiques et est Bloquée par la glace jusqu'à ce qu'elle parvienne à se libérer en réussissant un jet de Force. De plus, cette zone est recouverte de glace et un PJ doit réussir un jet de réaction d'Agilité pour pouvoir la traverser. 6. Ténèbres. Un nuage d'ombres magiques envahit une zone à Courte portée. Les créatures à l'intérieur du nuage, à l'exception de Mitéra, sont Vulnérables et ont un désavantage pour les jets d'action qui dépendent de la vue. Le nuage se dissipe lorsque cette option de Souffle élémentaire est supprimée par l'aptitude « Sept-têtes » de Mitéra. 7. Lumière. Un rayon de pure énergie lumineuse inflige 28 dégâts magiques directs à chaque créature se trouvant sur une ligne s'étendant jusqu'à Très longue portée.",
        },
        {
          nom: "Balayage de queue",
          tag: "action",
          texte:
            "Dépensez une Peur pour attaquer toutes les cibles situées à Courte portée. Les cibles touchées par cette attaque subissent 2d20+10 dégâts physiques et sont repoussées à Longue portée. Les cibles qui cochent des PB à cause de cette attaque sont Vulnérables jusqu'à ce qu'elles effacent un PB. Les cibles contre lesquelles cette attaque a échoué doivent cocher un Stress.",
        },
        {
          nom: "Redoutable",
          tag: "réaction",
          texte:
            "Lorsque Mitéra réussit un jet d'attaque contre un PJ ou qu'un PJ jusqu'à Longue portée rate un jet, vous gagnez une Peur.",
        },
        {
          nom: "Sept-Têtes",
          tag: "réaction",
          texte:
            "Quand Mitéra subit des dégâts, lancez un d8. Supprimez définitivement l'option de Souffle élémentaire correspondant au résultat. Sur un résultat de 8, ou si l'option correspondante a déjà été supprimée, diminuer de 1 le compte à rebours de Peau de diamant (voir « Peau de diamant »).",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "messager-de-la-famine",
      palier: 4,
      type: "Soutien",
      categorie: "Cavaliers de l'Apocalypse",
      nom: "Héraut de la famine",
      description:
        "Un corps desséché chevauchant un cheval blanc flétri. Il est couvert de bouches et entouré d'un essaim de mouches.",
      motivation: "affaiblir, appauvrir, drainer, flétrir",
      difficulte: 18,
      seuilMineur: 26,
      seuilMajeur: 42,
      blessure: 6,
      stress: 5,
      modAttaque: 4,
      attaqueStandard: "Fouet barbelé : courte, 4d8+10 phy",
      experience: "Faim +2, Soif +2",
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "Le Héraut peut être mis en avant jusqu'à deux fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Monture",
          tag: "passive",
          texte:
            "Quand le Héraut est sur sa monture, il gagne un bonus de +2 à sa Difficulté. Quand il subit des dégâts Graves, il est désarçonné. Si le Héraut est désarçonné, sa monture disparaît jusqu'à ce que vous cochiez un Stress pour l'invoquer à nouveau.",
        },
        {
          nom: "Fringales",
          tag: "passive",
          texte:
            "Compte à rebours (Décroissant 6). Quand le Héraut apparaît pour la première fois, activez le compte à rebours. Il diminue quand le Héraut est mis en avant. Quand il arrive à terme, tous les PJ jusqu'à Longue portée cochent un Stress et sont Affamés. Tant qu'il est Affamé, un PJ ne peut dépenser de l'Espoir tant qu'il ne se débarrasse pas de cet état en réussissant un jet d'Instinct.",
        },
        {
          nom: "Drainage d'essence",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir jusqu'à trois PJ. Chaque cible subit 4d6 dégâts magiques.",
        },
        {
          nom: "Bien trop de bouches",
          tag: "action",
          texte:
            "Cochez un Stress pour attaquer un PJ en Mêlée. Sur un succès, le Héraut agrippe la cible et la mord, lui infligeant 4d6 dégâts physiques. De plus, la cible est Bloquée jusqu'à ce qu'elle parvienne à se libérer en réussissant un jet de Force.",
        },
        {
          nom: "Toucher flétrissant",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Héraut caresse le visage d'un PJ Bloqué en Mêlée. La cible coche 2 Stress et soit elle perd un Espoir, soit elle coche 1d4 PB.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "messager-de-la-guerre",
      palier: 4,
      type: "Cogneur",
      categorie: "Cavaliers de l'Apocalypse",
      nom: "Héraut de la guerre",
      description:
        "Un guerrier en armure noire avec un casque à cornes et brandissant une bannière ensanglantée.",
      motivation:
        "détruire totalement, frapper avec son bouclier, porter des coups puissants, savourer les combats, se battre avec honneur",
      difficulte: 21,
      seuilMineur: 40,
      seuilMajeur: 70,
      blessure: 9,
      stress: 4,
      modAttaque: 5,
      attaqueStandard: "Hache de combat : très courte, 4d20 phy",
      experience: "Armure lourde +3",
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "Le Héraut peut être mis en avant jusqu'à deux fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Monture",
          tag: "passive",
          texte:
            "Quand le Héraut est sur sa monture, il gagne un bonus de +2 à sa Difficulté. Quand il subit des dégâts Graves, il est désarçonné. Si le Héraut est désarçonné, sa monture disparaît jusqu'à ce que vous cochiez un Stress pour l'invoquer à nouveau.",
        },
        {
          nom: "Dé de fer",
          tag: "action",
          texte:
            "Cochez un Stress pour que le Héraut tente une attaque totale et risquée. Effectuez une attaque standard avec un avantage. Sur un succès, la cible coche un PB de plus. Sur un échec, le Héraut devient Vulnérable jusqu'à ce qu'il subisse des dégâts ou en inflige.",
        },
        {
          nom: "Commandant suprême",
          tag: "action",
          texte:
            "Une fois par scène, dépensez une Peur pour invoquer 1d6 Soldats saints jusqu'à Courte portée et mettez immédiatement l'un d'entre eux en avant.",
        },
        {
          nom: "Bélier",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ rate un jet d'action jusqu'à Courte portée, vous pouvez dépenser une Peur pour vous déplacer à portée de Mêlée de ce PJ et effectuer une attaque standard avec avantage contre lui. Sur un succès, le PJ subit des dégâts standard et il est Vulnérable jusqu'à ce qu'il soit mis en avant.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "messager-de-la-mort",
      palier: 4,
      type: "Traqueur",
      categorie: "Cavaliers de l'Apocalypse",
      nom: "Héraut de la mort",
      description:
        "Un cadavre desséché chevauchant un cheval squelettique. Ses yeux sont cousus et son corps est enveloppé dans un linceul funéraire fait de poussière et de cendres.",
      motivation:
        "agir rapidement, apporter le juger, faucher, prendre des âmes, traquer sans relâche",
      difficulte: 18,
      seuilMineur: 28,
      seuilMajeur: 52,
      blessure: 6,
      stress: 6,
      modAttaque: 8,
      attaqueStandard: "Grande faux : courte, 4d10+10 phy",
      experience: "Jugement +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Le Héraut peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Monture",
          tag: "passive",
          texte:
            "Quand le Héraut est sur sa monture, il gagne un bonus de +2 à sa Difficulté. Quand il subit des dégâts Graves, il est désarçonné. Si le Héraut est désarçonné, sa monture disparaît jusqu'à ce que vous cochiez un Stress pour l'invoquer à nouveau.",
        },
        {
          nom: "Craignez le faucheuse",
          tag: "passive",
          texte:
            "Lorsqu'une créature est vaincue jusqu'à Longue portée du Héraut, vous gagnez une Peur.",
        },
        {
          nom: "Décapiter",
          tag: "action",
          texte:
            "Dépensez 2 Peurs pour que le Héraut effectue un jet d'attaque contre un PJ jusqu'à Courte portée. Sur un succès, lancez un d6. Sur un résultat de 6, la cible coche tous ses PB et doit effectuer un acte de mort.",
        },
        {
          nom: "Réveiller les morts",
          tag: "action",
          texte:
            "Dépensez une Peur et cochez autant de Stress que vous le souhaitez pour que le Héraut ressuscite un allié vaincu jusqu'à Longue portée. L'allié ressuscité efface un nombre de PB égal au nombre de Stress cochés. L'allié est immédiatement mis en avant.",
        },
        {
          nom: "De la cendre à la cendre, de la poussière à la poussière",
          tag: "réaction",
          texte:
            "Lorsque le Héraut coche des PB, vous pouvez cocher un Stress pour qu'un allié jusqu'à Longue portée coche ces PB à sa place.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "messager-de-la-peste",
      palier: 4,
      type: "Meneur",
      categorie: "Cavaliers de l'Apocalypse",
      nom: "Héraut de la pestilence",
      description:
        "Un amas gonflé et putride d'insectes et de limaces grouillantes ayant une forme humanoïde et chevauchant un cheval rongé par les vers.",
      motivation:
        "corrompre la pureté, infecter les faibles, répandre la peste et les maladies",
      difficulte: 20,
      seuilMineur: 37,
      seuilMajeur: 70,
      blessure: 7,
      stress: 8,
      modAttaque: 8,
      attaqueStandard: "Toucher de corruption : mêlée, 4d10+10 mag",
      experience: "Pourriture +3",
      aptitudes: [
        {
          nom: "Halo de contagion",
          tag: "passive",
          texte:
            "Le Héraut est Contagieux. Quand un PJ à Courte portée d'une créature Contagieuse effectue une action, il lance un d6. Sur un résultat de 1, le PJ devient Contagieux. Tant qu'il est Contagieux, un PJ a un désavantage aux jets d'action jusqu'à ce qu'il dépense 3 Espoirs pour se débarrasser de cet état. Les adversaires Contagieux ne sont pas affectés par cet état.",
        },
        {
          nom: "Monture",
          tag: "passive",
          texte:
            "Quand le Héraut est sur sa monture, il gagne un bonus de +2 à sa Difficulté. Quand il subit des dégâts Graves, il est désarçonné. Si le Héraut est désarçonné, sa monture disparaît jusqu'à ce que vous cochiez un Stress pour l'invoquer à nouveau.",
        },
        {
          nom: "Nuée de sauterelles",
          tag: "action",
          texte:
            "Dépensez 2 Peurs pour que le Héraut invoque une nuée de sauterelles en un point jusqu'à Longue portée. Chaque PJ jusqu'à Courte portée de ce point doit soit cocher un Emplacement d'armure, soit subir 4d10 dégâts physiques directs et lancer un d6. Sur un résultat de 1 ou 2, le PJ devient Contagieux.",
        },
        {
          nom: "Éclosion de grenouilles",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Héraut fasse apparaître une couvée de grenouilles malades dans la bouche de trois PJ jusqu'à Courte portée. Chaque PJ doit réussir un jet de réaction de Présence ou subir 4d12 dégâts magiques et lancer un d6. Sur un résultat de 1 à 3, le PJ devient Contagieux.",
        },
        {
          nom: "Porteur de peste",
          tag: "action",
          texte:
            "Cochez autant de Stress que vous le souhaitez, dans la limite du nombre de PJ présents dans la scène. Pour chaque Stress coché, le Héraut invoque 1d4 Légions de zombis Contagieux jusqu'à Longue portée et l'une d'elles est immédiatement mise en avant.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "larve-cephilith",
      palier: 4,
      type: "Sbire",
      categorie: "céphilith",
      nom: "Céphilith (rejeton)",
      description:
        "Un parasite ressemblant à un calmar qui s'accroche au crâne de sa proie, inondant le cerveau de la victime de neurotoxines extradimensionnelles.",
      motivation: "décamper, engourdir, grimper, incuber, se nourrir",
      difficulte: 18,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: 3,
      attaqueStandard: "Ventouses barbelées : mêlée, 9 phy",
      experience: "Psychique +2",
      aptitudes: [
        {
          nom: "Sbire (12)",
          tag: "passive",
          texte:
            "Le Rejeton est vaincu dès qu'il subit des dégâts. Pour chaque tranche de 12 dégâts infligés au Rejeton, le PJ triomphe d'un Sbire de plus (qui doit se trouver à portée de l'attaque).",
        },
        {
          nom: "Plonger dans le coma",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Rejeton s'accroche à la tête d'un PJ en Mêlée. Le PJ doit cocher un Stress alors que le Rejeton injecte dans son cerveau des substances psycho-chimiques. Il doit cocher un Stress supplémentaire chaque fois qu'un PJ rate un jet avec Peur. Le PJ peut se débarrasser du Rejeton en dépensant un nombre d'Espoirs égal au nombre de Stress qu'il a cochés. Si un PJ coche son dernier Stress alors que le Rejeton est accroché à lui, il doit effectuer un acte de mort. Si le PJ meurt, vous pouvez dépenser une Peur pour le réanimer sous forme de Novice céphilith.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir une cible et mettre en avant tous les Rejetons céphiliths à Courte portée de cette dernière. Ces Sbires approchent de la cible jusqu'à être en Mêlée avec elle et font un jet d'attaque commun. Sur un succès, chacun inflige 9 dégâts physiques. Combinez ces dégâts.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "novice-cephilith",
      palier: 4,
      type: "Sbire",
      categorie: "céphilith",
      nom: "Céphilith (novice)",
      description:
        "Une personnalité du Royaume mortel qui a cédé son esprit à des entités extradimensionnelles en échange de pouvoirs surnaturels.",
      motivation:
        "aider les autres à voir la Vérité, chercher des connaissances interdites, ouvrir la voie à la Vérité",
      difficulte: 16,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 1,
      modAttaque: 2,
      attaqueStandard: "Puissance surnaturelle : mêlée, 12 phy",
      experience: "Visions +2",
      aptitudes: [
        {
          nom: "Sbire (12)",
          tag: "passive",
          texte:
            "Le Novice est vaincu dès qu'il subit des dégâts. Pour chaque tranche de 12 dégâts infligés au Novice, le PJ triomphe d'un Sbire de plus (qui doit se trouver à portée de l'attaque).",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir une cible et mettre en avant tous les Novices céphiliths à Courte portée de cette dernière. Ces Sbires approchent de la cible jusqu'à être en Mêlée avec elle et font un jet d'attaque commun. Sur un succès, chacun inflige 12 dégâts physiques. Combinez ces dégâts.",
        },
        {
          nom: "Sacrifice de soi",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Novice charge une cible jusqu'à Longue portée et se fonde à elle. Infligez 12 dégâts magiques directs à la cible et le Novice est vaincu. 8 À 10)",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "ombre-separee",
      palier: 4,
      type: "Sbire",
      categorie: "Esprit",
      nom: "Ombre dissociée",
      description:
        "Une ombre vivante en deux dimensions liée à des surfaces planes.",
      motivation:
        "maudire la lumière, se diviser et se reformer, se glisser entre les fissures",
      difficulte: 19,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 1,
      stress: 2,
      modAttaque: 3,
      attaqueStandard: "Strangulation : courte, 10 mag",
      experience: null,
      aptitudes: [
        {
          nom: "Sbire (12)",
          tag: "passive",
          texte:
            "L'Ombre est vaincue dès qu'elle subit des dégâts. Pour chaque tranche de 12 dégâts infligés à l'Ombre, le PJ triomphe d'un Sbire de plus (qui doit se trouver à portée de l'attaque).",
        },
        {
          nom: "Empoignade des ombres",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer une attaque contre une cible jusqu'à Courte portée. Sur un succès, la cible est Vulnérable et doit cocher un Stress lorsqu'elle effectue une action, jusqu'à ce que l'Ombre soit vaincue.",
        },
        {
          nom: "Attaque de groupe",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir une cible et mettre en avant toutes les Ombres dissociées à Courte portée de cette dernière. Ces Sbires approchent de la cible jusqu'à être en Mêlée avec elle et font un jet d'attaque commun. Sur un succès, chacune inflige 10 dégâts magiques. Combinez ces dégâts.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "pretre-cephilith",
      palier: 4,
      type: "Meneur",
      categorie: "Royaume extérieurs",
      nom: "Céphilith (prêtre)",
      description:
        "Un humanoïde originaire des Royaumes extérieurs, perpétuellement humide et sans visage. Il a des doigts allongés et une peau translucide sous laquelle on peut apercevoir grouiller des vers.",
      motivation:
        "briser les esprits des mécréants, chanter ses louanges, préparer ce monde à l'arrivée du titan céphilith",
      difficulte: 20,
      seuilMineur: 37,
      seuilMajeur: 70,
      blessure: 7,
      stress: 5,
      modAttaque: 8,
      attaqueStandard: "Frappe psychique : longue, 4d10+10 mag",
      experience: "Royaumes extérieurs +4",
      aptitudes: [
        {
          nom: "Déflagration psychique",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir jusqu'à trois PJ jusqu'à Courte portée et les forcer à effectuer un jet de réaction de Savoir. Les cibles qui réussissent subissent 2d10+5 dégâts magiques directs. Celles qui ratent subissent 4d10+10 dégâts magiques directs et sont Vulnérables jusqu'à ce qu'elles soient mises en avant.",
        },
        {
          nom: "Incursion cérébrale",
          tag: "action",
          texte:
            "Dépensez une Peur pour choisir une cible Vulnérable en Mêlée. Le prêtre saisit sa victime et enfonce ses doigts allongés dans ses oreilles, son nez et sa bouche. La cible doit réussir un jet de réaction de Force ou cocher 1d6 Stress, et le Prêtre efface un nombre équivalent de Stress.",
        },
        {
          nom: "Emprise télékinétique",
          tag: "réaction",
          texte:
            "Lorsque le Prêtre réussit une attaque standard contre un PJ, vous pouvez cocher un Stress pour Bloquer sa cible jusqu'à ce qu'elle dépense un Espoir.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "seigneur-de-guerre-titan-de-feu",
      palier: 4,
      type: "Meneur",
      categorie: "Géant",
      nom: "Titan de feu seigneur de guerre",
      description:
        "Un colosse incandescent, obsédé par le combat, revêtu d'une armure personnalisée et brandissant un énorme maillet.",
      motivation:
        "affronter ses rivaux, construire des machines de guerre colossales, dominer les plus faibles",
      difficulte: 21,
      seuilMineur: 33,
      seuilMajeur: 66,
      blessure: 9,
      stress: 8,
      modAttaque: 6,
      attaqueStandard: "Maillet : très courte, 4d10+10 phy",
      experience: "Tactiques +4",
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "Le Seigneur de guerre peut être mis en avant jusqu'à deux fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Colosse artisan",
          tag: "passive",
          texte:
            "Compte à rebours (6). Quand le Seigneur de guerre entre en scène, activez le compte à rebours. Il diminue quand le Seigneur de guerre est mis en avant. Quand il arrive à terme, invoquez la Machine de guerre gargantuesque, qui apparaît aux abords du champ de bataille et est immédiatement mise en avant.",
        },
        {
          nom: "Lâchez les chiens de guerre",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Seigneur de guerre invoque deux Meutes de molosses démoniaques, qui apparaissent à Courte portée et sont immédiatement mis en avant.",
        },
        {
          nom: "Frappe tournoyante",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer une attaque standard contre toutes les cibles à Très courte portée et gagner une Peur.",
        },
        {
          nom: "Briseur de sol",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Seigneur de guerre fende le sol d'un coup de maillet et effectuez une attaque contre un groupe situé à Courte portée. Les cibles contre lesquelles l'attaque réussie subissent 4d10+10 dégâts directs. La zone affectée devient un terrain accidenté et un PJ doit réussir un jet de réaction d'Agilité (16) pour pouvoir la traverser.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "seigneur-demon-berzug",
      palier: 4,
      type: "Solo",
      categorie: "Déchu",
      nom: "Seigneur démon Berzug",
      description:
        "Le souverain d'une profonde strate des Cercles inférieurs. C'est une immense bête hybride dotée d'une queue de serpent, de pattes arrière de lézard, de bras terminés par des pinces de crabe et d'une tête de loup à deux visages.",
      motivation: "détrôner ses rivaux, détruire la bonté, semer le chaos",
      difficulte: 20,
      seuilMineur: 35,
      seuilMajeur: 70,
      blessure: 12,
      stress: 8,
      modAttaque: 8,
      attaqueStandard: "Griffes abyssales : courte, 4d12+10 phy",
      experience: "Connaissances infernales +3",
      aptitudes: [
        {
          nom: "Impitoyable (3)",
          tag: "passive",
          texte:
            "Berzug peut être mis en avant jusqu'à trois fois par tour de MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Frappe du chaos",
          tag: "action",
          texte:
            "Cochez un Stress pour que Berzug frappe jusqu'à trois PJ jusqu'à Courte portée et oblige chaque cible à effectuer un jet de réaction d'Agilité. Les cibles qui échouent subissent 4d20 dégâts physiques. Celles qui réussissent subissent seulement la moitié des dégâts.",
        },
        {
          nom: "Contempler l'abîme",
          tag: "action",
          texte:
            "Dépensez une Peur pour que Berzug croise le regard d'un PJ situé jusqu'à Longue portée. La cible doit réussir un jet de réaction de Présence ou subir l'un des états suivants (lancez un d6 et utilisez le résultat correspondant) : 1–2 : Médusé. La cible se déplace immédiatement à portée de Mêlée de Berzug et elle est Vulnérable et Bloquée jusqu'à ce qu'elle se débarrasse de cet état en réussissant un jet d'Instinct. 3–4 : Confus. La cible coche un Stress chaque fois qu'elle effectue un jet d'action, jusqu'à ce qu'elle se débarrasse de cet état en réussissant un jet de Savoir. 5–6 : Subjugué. Jusqu'à ce que le PJ réussisse un jet de Présence pour se débarrasser de cet état, vous pouvez le mettre en avant pendant un tour de MJ, comme s'il s'agissait d'un adversaire. Lorsque vous le faites, choisissez une cible située à Courte portée du PJ Subjugué. Le PJ Subjugué se déplace à portée de Mêlée de la cible et effectue une attaque d'arme contre celle-ci en utilisant un d20 au lieu des dés de Dualité.",
        },
        {
          nom: "Coup écrasant",
          tag: "réaction",
          texte:
            "Lorsqu'un PJ coche des PB à cause de l'attaque standard de Berzug, vous pouvez cocher un Stress pour le forcer à cocher le même nombre de Stress. Vous gagnez une Peur.",
        },
        {
          nom: "Horrifiant",
          tag: "passive",
          texte:
            "Quand un PJ rate un jet d'attaque contre Berzug, vous gagnez une Peur.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "chouette-maudite",
      palier: 4,
      type: "Soutien",
      categorie: "Monstre",
      nom: "Chouette ensorceleuse",
      description:
        "Une chouette effraie géante et vengeresse avec une envergure de 4,5 m et un visage humain.",
      motivation: "dévorer l'essence, maudire, prédire la mort",
      difficulte: 19,
      seuilMineur: 27,
      seuilMajeur: 47,
      blessure: 4,
      stress: 3,
      modAttaque: 7,
      attaqueStandard: "Serres acérées : très courte, 4d8+5 phy",
      experience: "Magie +2, Traqueur nocturne +2",
      aptitudes: [
        {
          nom: "Mauvais présage",
          tag: "passive",
          texte:
            "Lorsqu'un PJ à Courte portée effectue un jet d'action, son dé de Peur gagne un bonus égal au total de la Peur dont vous disposez.",
        },
        {
          nom: "Barrière ensorcelée",
          tag: "passive",
          texte: "La Chouette ensorceleuse est résistante aux dégâts magiques.",
        },
        {
          nom: "Imitation de voix",
          tag: "action",
          texte:
            "Dépensez une Peur pour que la Chouette, d'une voix ressemblant à celle d'un être cher, appelle une créature se trouvant à portée de voix. La cible doit réussir un jet de réaction d'Instinct ou se déplacer jusqu'à Longue portée en direction de la Chouette.",
        },
        {
          nom: "Regard cauchemardesque",
          tag: "action",
          texte:
            "Dépensez une Peur pour que la Chouette Afflige de cauchemars éveillés un PJ jusqu'à Longue portée, à moins que la cible ne réussisse un jet de réaction de Savoir. Tant qu'elle est Affligée, la cible ne peut pas effacer de PB ou de Stress. La cible peut se débarrasser de cet état si un autre PJ utilise un acte de pause pour réconforter la créature Affligée.",
        },
        {
          nom: "Visions d'une fin violente",
          tag: "réaction",
          texte:
            "Lorsque la Chouette ensorceleuse est la cible d'une attaque, vous pouvez dépenser une Peur pour obliger l'attaquant à effectuer un jet de réaction de Présence. En cas d'échec, il coche 1d4 Stress, car son esprit est submergé d'images angoissantes.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "titan-cephilith",
      palier: 4,
      type: "Solo",
      categorie: "céphilith",
      nom: "Céphilith (titan)",
      description:
        "Une entité transdimensionnelle ayant la forme d'un humanoïde ailé impossiblement grand, doté d'une tête en forme de pieuvre et de rangées d'yeux lumineux.",
      motivation:
        "convoquer et dévorer les adeptes, déverser le chaos, pervertir la réalité, envahir le Royaume mortel",
      difficulte: 20,
      seuilMineur: 38,
      seuilMajeur: 68,
      blessure: 10,
      stress: 10,
      modAttaque: 8,
      attaqueStandard: "Pseudo-griffe : courte, 4d8+10 mag",
      experience: "Chaos +5, Psychique +5",
      aptitudes: [
        {
          nom: "Impitoyable (X)",
          tag: "passive",
          texte:
            "Le Titan peut être mis en avant jusqu'à X fois par tour de MJ, X correspondant au nombre de PJ présents dans la scène. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
        },
        {
          nom: "Terrifiant",
          tag: "passive",
          texte:
            "Lorsque le Titan réussit une attaque, tous les PJ à Courte portée perdent un Espoir et vous gagnez une Peur.",
        },
        {
          nom: "Une simple projection",
          tag: "passive",
          texte:
            "Le Titan apparaît dans le Royaume mortel sous la forme d'une projection psychique évoquant sa véritable apparence. Il est immunisé contre les dégâts physiques et résistant aux dégâts magiques.",
        },
        {
          nom: "Cri psychique",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Titan projette un déferlement de visions cauchemardesques des Royaumes extérieurs capables de briser l'esprit. Tous les PJ jusqu'à Longue portée doivent faire un jet de réaction de Présence (22). Les cibles qui échouent subissent 4d12 dégâts magiques directs. Les cibles qui réussissent doivent cocher un Stress.",
        },
        {
          nom: "Invoquer des adorateurs",
          tag: "action",
          texte:
            "Dépensez une Peur pour invoquer 1d4 Abominations céphilithes, qui apparaissent jusqu'à Longue portée, puis choisissez-en une à mettre immédiatement en avant.",
        },
        {
          nom: "« Il est là… »",
          tag: "évolution",
          texte:
            "Lorsque le Titan a coché la moitié de ses PB, il se manifeste complètement, efface ses PB et perd l'aptitude « Une simple projection ». Tant qu'il est sous cette forme, une créature qui coche des PB à cause de l'attaque standard du Titan doit cocher un PB de plus",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "titan-des-nuages",
      palier: 4,
      type: "Social",
      categorie: "Géant",
      nom: "Titan des nuages",
      description:
        "Un géant à la peau bleue, d'une inconcevable beauté, vêtu des plus belles soieries et couvert de bijoux. Il se délecte des plaisirs raffinés et vit dans un palais céleste regorgeant de trésors.",
      motivation:
        "acquérir des objets rares et précieux, célébrer la beauté, ne jamais laisser passer un pari intéressant",
      difficulte: 18,
      seuilMineur: 26,
      seuilMajeur: 42,
      blessure: 6,
      stress: 5,
      modAttaque: 3,
      attaqueStandard:
        "Lame sertie de pierres précieuses : très courte, 4d6+8 phy",
      experience: "Luxe +3, Noblesse +3",
      aptitudes: [
        {
          nom: "Frappe foudroyante",
          tag: "action",
          texte:
            "Cochez un Stress pour porter une attaque contre une cible jusqu'à Longue portée. Sur un succès, infligez 4d10+4 dégâts magiques et lancez un d6. Sur un résultat supérieur ou égal à 4, l'éclair rebondit et le Titan lance cette attaque contre une autre cible jusqu'à Très courte portée de la première. Chaque fois que la foudre rebondit, réduisez les dégâts qu'elle inflige de 1d10.",
        },
        {
          nom: "Tisseur de brume",
          tag: "action",
          texte:
            "Dépensez une Peur et choisissez un point à Longue portée. Le Titan invoque un épais brouillard dans la zone jusqu'à Courte portée de ce point. Le Titan est Caché pour les ennemis se trouvant à l'intérieur et de l'autre côté du brouillard, et a un avantage pour ses attaques contre les créatures qui s'y trouvent. Le brouillard persiste jusqu'à ce que le Titan coche un PB.",
        },
        {
          nom: "Transformation nébuleuse",
          tag: "action",
          texte:
            "Cochez un Stress pour que le Titan se transforme en un nuage brumeux qui envahit une zone à Très courte portée. Sous cette forme, le Titan subit le double de dégâts magiques et est immunisé contre les dégâts physiques. Cette forme perdure jusqu'à ce que le Titan décide d'y renoncer ou subisse des dégâts Graves.",
        },
        {
          nom: "Libérer la ménagerie",
          tag: "action",
          texte:
            "Une fois par scène, cochez autant de Stress que vous le souhaitez pour invoquer un nombre équivalent de Griffons, qui apparaissent à Courte portée.",
        },
        {
          nom: "Manipulateur du vent",
          tag: "action",
          texte:
            "Dépensez une Peur pour que le Titan projette un souffle de vent sur une cible à Courte portée. La cible subit 4d6+8 dégâts physiques et est repoussée à Longue portée depuis sa position actuelle.",
        },
        {
          nom: "Quitte ou double",
          tag: "réaction",
          texte:
            "Quand vous gagnez de la Peur en raison d'une attaque contre le Titan, vous pouvez lancer un d6. Sur un résultat impair, vous ne gagnez pas de Peur. Sur un résultat pair, vous gagnez 2 Peurs au lieu d'une seule.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "dragonnet-3-pb",
      palier: 4,
      type: "Horde",
      categorie: "Draconien",
      nom: "Jeunes wyrms (3/PB)",
      description:
        "Une couvée de dragons qui viennent d'éclore. À leur naissance, ils sont furieux, affamés et stupides.",
      motivation: "déchirer, dévorer, grouiller",
      difficulte: 17,
      seuilMineur: 25,
      seuilMajeur: 45,
      blessure: 8,
      stress: 5,
      modAttaque: 2,
      attaqueStandard: "Minuscules griffes & mâchoires : mêlée, 4d6+10 phy",
      experience: "Lien draconique +2",
      aptitudes: [
        {
          nom: "Horde (2d6+5)",
          tag: "passive",
          texte:
            "Lorsque les Jeunes wyrms ont coché au moins la moitié de leurs PB, leur attaque standard n'inflige plus que 2d6+5 dégâts physiques.",
        },
        {
          nom: "Affamés",
          tag: "réaction",
          texte:
            "Une fois par tour de MJ, lorsqu'un PJ coche un PB à la suite d'une attaque des Fiélwyrms, vous pouvez dépenser une Peur pour mettre à nouveau les Fiélwyrms en avant.",
        },
        {
          nom: "Submerger",
          tag: "réaction",
          texte:
            "Quand les Fiélwyrms subissent des dégâts Mineurs à la suite d'une attaque en Mêlée, vous pouvez cocher un Stress pour effectuer une attaque standard avec un avantage contre leur assaillant.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027)",
      id: "xero-le-destructeur-de-chateaux",
      palier: 4,
      type: "Solo",
      categorie: "Déchu",
      nom: "Xéro, le tueur de châteaux",
      description: "Un reptile bipède aussi grand qu'un château.",
      motivation:
        "laisser un sillage de destruction, piétiner des communautés, raser des bâtiments",
      difficulte: 20,
      seuilMineur: 35,
      seuilMajeur: 70,
      blessure: 12,
      stress: 10,
      modAttaque: 8,
      attaqueStandard: "Balayage de queue : courte, 4d12+6 phy",
      experience: "Destruction +5",
      aptitudes: [
        {
          nom: "Impitoyable (X)",
          tag: "passive",
          texte:
            "Xéro peut être mis en avant jusqu'à X fois par tour du MJ, X correspondant au nombre de PJ présents dans la scène. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "Dommages collatéraux",
          tag: "passive",
          texte:
            "Rien, à l'exception du relief naturel, ne peut entraver, ralentir ou affecter les déplacements de Xéro. Tous les éléments de terrain ou obstacles destructibles se trouvant sur le chemin de Xéro sont détruits lorsque celui-ci les traverse.",
        },
        {
          nom: "Piétinement gigatonique",
          tag: "action",
          texte:
            "Dépensez une Peur pour que Xéro frappe fort du pied, provoquant un tremblement de terre localisé. Chaque PJ en Mêlée subit 4d12 dégâts physiques et est Bloqué jusqu'à ce qu'il parvienne à se dégager en réussissant un jet de Finesse. Toute créature située au-delà de la portée de Mêlée mais jusqu'à Courte portée doit réussir un jet de réaction d'Instinct ou être repoussée à Longue portée. Si une cible est repoussée, elle doit soit cocher un Emplacement d'armure, soit subir 4d12 dégâts physiques lorsqu'elle retombe.",
        },
        {
          nom: "Foulée puissante",
          tag: "action",
          texte:
            "Cochez un Stress pour avancer à Courte portée. Chaque PJ dont Xéro traverse l'emplacement doit réussir un jet de réaction de Force ou soit cocher 2 Emplacements d'armure, soit subir des dégâts Graves.",
        },
        {
          nom: "Souffle radioactif",
          tag: "action",
          texte:
            "Dépensez une Peur pour que Xéro charge un rayon nucléaire. Placez un jeton sur ce bloc de stats. La prochaine fois que Xéro est mis en avant, vous pouvez dépenser ce jeton et projeter un rayon à Très longue portée. La largeur du rayon est de Courte portée. Tous les PJ de la zone doivent faire un jet de réaction d'Agilité. Les cibles qui échouent subissent 4d12+12 dégâts magiques directs. Celles qui réussissent subissent seulement la moitié des dégâts. Xéro ne peut plus utiliser cette aptitude jusqu'à ce qu'il subisse des dégâts Graves.",
        },
        {
          nom: "Régénération",
          tag: "action",
          texte:
            "Jusqu'à trois fois par scène, dépensez autant de Peur que vous le souhaitez pour effacer le même nombre de PB.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027, règne de la drakanthrope)",
      id: "Tristane-Lykona",
      palier: 4,
      type: "Solo",
      categorie: "Draconien",
      nom: "Tristane Lykona",
      description:
        "Majestueuse sous sa forme de faune, d’une beauté grotesque sous sa forme de dragon aux écailles pourpres, la reine drakanthrope utilise la magie pour vaincre tous ceux qui menacent son règne.",
      motivation:
        "apprendre de nouveaux sorts, atteindre les étoiles, régner par la terreur, se transformer",
      difficulte: null,
      seuilMineur: null,
      seuilMajeur: null,
      blessure: 11,
      stress: 8,
      modAttaque: null,
      attaqueStandard: null,
      experience: "Savoir arcanique +5, Mort venue du ciel +5",
      aptitudes: [
        {
          nom: "Impitoyable (4)",
          tag: "passive",
          texte:
            "Tristane peut être mise en avant jusqu'à quatre fois par tour du MJ. Dépensez de la Peur comme d'habitude pour la mettre en avant.",
        },
        {
          nom: "Transformation",
          tag: "action",
          texte:
            "Cochez un Stress pour que Tristane passe de sa forme de dragon à sa forme de faune et inversement. Quand elle est sous une forme, elle en utilise les aptitudes et les statistiques.",
        },
        {
          nom: "Se repaître de la peur",
          tag: "réaction",
          texte:
            "Lorsqu’un PJ à Courte portée rate un jet avec Peur, Tristane peut effacer un PB ou un Stress.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027, règne de la drakanthrope)",
      id: "forme-de-faune-de-Tristane",
      palier: 4,
      type: "Solo",
      categorie: "Draconien",
      nom: "Forme de faune de Tristane",
      description:
        "Cette forme reflète le charme diabolique, la civilité et la ruse de Tristane. C'est son corps d'origine et la forme qui lui est la plus familière. Elle l'adopte lorsqu'elle supervise les affaires de son royaume, et c'est la forme sous laquelle les PJ ont le plus de chances de l'affronter en dehors des combats.",
      motivation: null,
      difficulte: 18,
      seuilMineur: 35,
      seuilMajeur: 70,
      blessure: null,
      stress: null,
      modAttaque: 6,
      attaqueStandard: "Incantation occulte : longue, 4d8+14 mag",
      experience: null,
      aptitudes: [
        {
          nom: "Téléportation de combat",
          tag: "passive",
          texte:
            "Avant ou après avoir effectué une attaque standard, vous pouvez cocher un Stress pour que Tristane se téléporte en un point jusqu’à Longue portée.",
        },
        {
          nom: "Ronces",
          tag: "action",
          texte:
            "Dépensez une Peur pour viser un groupe à Longue portée. Chaque cible doit réussir un jet de réaction d’Agilité, ou subir 2d8+7 dégâts magiques et être Bloquée jusqu’à ce qu’elle parvienne à se libérer en réussissant un jet de Force. Les ronces persistent jusqu’à ce que Tristane subisse des dégâts Graves, utilise à nouveau cette aptitude ou mette fin à l’effet.",
        },
        {
          nom: "Regard de pierre",
          tag: "réaction",
          texte:
            "Quand Tristane subit des dégâts à cause d’une attaque jusqu’à Courte portée, vous pouvez dépenser 2 Peurs pour obliger l’assaillant à effectuer un jet de réaction d’Instinct. En cas d’échec, la cible doit dépenser 3 Espoirs ou subir la Malédiction pétrifiante. Jusqu’à ce qu’elle se soit débarrassée de cet état, la cible et l’équipement qu’elle porte sont transformés en pierre. Tant qu’elle est affectée par la Malédiction pétrifiante, la cible est Bloquée et Vulnérable, ne peut pas agir et gagne un bonus de +10 à ses seuils de dégâts.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027, règne de la drakanthrope)",
      id: "forme-de-dragon-de-Tristane",
      palier: 4,
      type: "Solo",
      categorie: "Draconien",
      nom: "Forme de dragon de Tristane",
      description:
        "Cette forme reflète l'impitoyable intolérance de Tristane, qui emprunte la forme de Sazanthe, dragon autrefois pacifique, pour semer la peur parmi son peuple. Sous sa forme de dragon, Tristane est rapace et terrifiante, ayant abandonné les artifices de la civilité et de la royauté pour assouvir ses envies primitives.",
      motivation: null,
      difficulte: 20,
      seuilMineur: 40,
      seuilMajeur: 80,
      blessure: null,
      stress: null,
      modAttaque: 8,
      attaqueStandard: "Griffes et crocs : courte, 4d10+10 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Volante",
          tag: "passive",
          texte: "En vol, Tristane bénéficie d’un bonus de +3 à sa Difficulté.",
        },
        {
          nom: "Terrifiante",
          tag: "passive",
          texte:
            "Lorsque Tristane réussit une attaque, tous les PJ jusqu’à Longue portée perdent un Espoir tandis que vous gagnez une Peur.",
        },
        {
          nom: "Souffle",
          tag: "action",
          texte:
            "Dépensez 2 Peurs pour que Tristane exhale un nuage d’énergie magique qui se répand dans une zone à Courte portée. Toutes les cibles de la zone doivent faire un jet de réaction de Présence. Sur un échec, la cible doit cocher 3 Stress ou être victime de la Malédiction du drake-garou. Tant qu’elle est sous l’effet de la Malédiction du drake-garou, la cible lâche son équipement et son butin, puis se transforme en un adversaire Drake-garou sous le contrôle du MJ. Une fois débarrassée de cet état, la cible ne conserve aucun souvenir de la période passée en tant que drake-garou.",
        },
        {
          nom: "Balayage de queue",
          tag: "réaction",
          texte:
            "Lorsque Tristane coche au moins 1 PB à la suite d’une attaque à Très courte portée, vous pouvez cocher un Stress pour infliger 2d10+10 dégâts physiques à toutes les créatures se trouvant à cette portée.",
        },
      ],
    },
    {
      source: "Espoir et Peur (2027, règne de la drakanthrope)",
      id: "drake-garou",
      palier: 1,
      type: "Standard",
      categorie: "Draconien",
      nom: "Drake-garou",
      description:
        "Une personne transformée en prédateur draconique sans ailes par le souffle d’un drakanthrope.",
      motivation: "Faim de chair, chasser en petites meutes",
      difficulte: 12,
      seuilMineur: 8,
      seuilMajeur: 14,
      blessure: 5,
      stress: 2,
      modAttaque: 2,
      attaqueStandard: "Griffes et crocs : mêlée, 1d8+3 phy",
      experience: "Chasseur de meute +3",
      aptitudes: [
        {
          nom: "Grimpeur",
          tag: "passive",
          texte: "Le Drake-garou escalade aussi facilement qu’il court.",
        },
        {
          nom: "Tactique de meute",
          tag: "passive",
          texte:
            "Si un Drake-garou réussit une attaque standard alors qu’un autre Drake-garou se trouve en Mêlée par rapport à sa cible, il lui inflige 1d8+6 dégâts physiques au lieu de ses dégâts normaux et vous gagnez une Peur.",
        },
        {
          nom: "Apparence innocente",
          tag: "action",
          texte:
            "Le Drake-garou prend par magie l’apparence qu’il avait avant sa transformation, tout en conservant ses griffes et ses crocs. Cette forme perdure jusqu’à ce qu’il meure ou qu’il utilise à nouveau cette aptitude pour reprendre sa forme draconique.",
        },
      ],
    },
    {
      source: "La voleuse de souhaits",
      id: "arcaniste-de-la-plume-noire",
      palier: 1,
      type: "Distant",
      categorie: "Plume-Noire",
      nom: "Arcaniste de la Plume-Noire",
      description:
        "Un mage aguerri par les combats qui mêle lumière et ombre pour semer la destruction par la magie.",
      motivation: "entraver et aveugler, développer des pouvoirs magiques",
      difficulte: 13,
      seuilMineur: 5,
      seuilMajeur: 10,
      blessure: 3,
      stress: 3,
      modAttaque: 1,
      attaqueStandard: "Bâton éclipse : longue, 1d10+6 mag",
      experience: "Magie +3",
      aptitudes: [
        {
          nom: "Foulée du vide",
          tag: "passive",
          texte:
            "Avant ou après avoir effectué une attaque standard, vous pouvez cocher un Stress pour vous téléporter en un point à Longue portée.",
        },
        {
          nom: "Salve de rayons",
          tag: "action",
          texte:
            "Dépensez une Peur pour projeter une salve de rayons lumineux magiques. Toutes les cibles de la scène doivent faire un jet de réaction de Présence. Les cibles qui échouent subissent 1d12+2 dégâts magiques. Celles qui réussissent subissent seulement la moitié des dégâts.",
        },
        {
          nom: "Protection des ombres",
          tag: "réaction",
          texte:
            "Lorsque l'arcaniste subit des dégâts à cause d'une attaque jusqu'à Courte portée, infligez 1d6+2 dégâts magiques à l'attaquant et placez un jeton sur ce bloc de stats. Cette réaction ne peut pas être réutilisée tant que l'Arcaniste n'a pas dépensé une action pour retirer le jeton de ce bloc de stats.",
        },
      ],
    },
    {
      source: "La voleuse de souhaits",
      id: "stabitha-plume-noire-voleuse-de-souhaits",
      palier: 1,
      type: "Standard",
      categorie: "Plume-Noire",
      nom: "Stabitha Plume-Noire : Voleuse de souhaits",
      description:
        "Une maîtresse voleuse, experte en illusions, se faisant passer pour un personnage noble.",
      motivation: "fuir, esquiver, semer la confusion, se cacher, désorienter",
      difficulte: 14,
      seuilMineur: 8,
      seuilMajeur: 16,
      blessure: 5,
      stress: 4,
      modAttaque: 3,
      attaqueStandard: "Couteau stylet : mêlée, 1d8+5 phy",
      experience: "Tromperie +4",
      aptitudes: [
        {
          nom: "Mains agiles",
          tag: "action",
          texte:
            "Effectuez une attaque contre une cible en Mêlée. Sur un succès, infligez 1d8+2 dégâts physiques. Stabitha dérobe un objet ou un consommable dans l'inventaire de sa cible.",
        },
        {
          nom: "Assourdir et aveugler",
          tag: "action",
          texte:
            "Cocher un Stress pour provoquer une explosion de lumière et de son n'importe où sur le champ de bataille. Toutes les cibles situées à Très courte portée de ce point doivent réussir un jet de réaction d'Instinct (13) ou cocher 1d4 Stress.",
        },
        {
          nom: "Grande révélation (Changement de phase)",
          tag: "réaction",
          texte:
            "Quand Stabitha coche son dernier PB, remplacez là par sa forme de frelon et mettez là immédiatement en avant.",
        },
      ],
    },
    {
      source: "La voleuse de souhaits",
      id: "assassin-de-la-plume-noire",
      palier: 1,
      type: "Traqueur",
      categorie: "Plume-Noire",
      nom: "Assassin de la Plume-Noire",
      description:
        "Une crapule rusée aussi douée pour les embuscades que pour les poisons.",
      motivation: "détourner l'attention, frapper depuis l'ombre, gêner",
      difficulte: 13,
      seuilMineur: 4,
      seuilMajeur: 9,
      blessure: 3,
      stress: 3,
      modAttaque: 3,
      attaqueStandard: "Dagues de jet : courte, 1d8+3 phy",
      experience: "Magie +3",
      aptitudes: [
        {
          nom: "Venin de la Plume-Noire",
          tag: "passive",
          texte:
            "Les cibles qui cochent des PB à la suite d'une attaque de l'assassin sont Vulnérables jusqu'à ce qu'elles effacent un PB.",
        },
        {
          nom: "Sorti de nulle part",
          tag: "passive",
          texte: "L'Assassin a un avantage sur les attaques s'il est Caché.",
        },
        {
          nom: "Bombe fumigène",
          tag: "action",
          texte:
            "L'Assassin lance une bombe fumigène jusqu'à Longue portée. La bombe dégage de la fumée à Courte portée et toutes les cibles qui se trouvent dans cette zone sont Sonnées. Une cible Sonnée a un désavantage sur ses jets jusqu'à ce qu'elle dépense un Espoir pour mettre un terme à cet état. L'assassin est Caché tant qu'il est dans la fumée.",
        },
      ],
    },
    {
      source: "La voleuse de souhaits",
      id: "stabitha-plume-noire-frelon",
      palier: 1,
      type: "Solo",
      categorie: "Plume-Noire",
      nom: "Stabitha Plume-Noire : Frelon",
      description:
        "Une grande fée aux traits rappelant ceux d'un frelon et avec des ailes d'insecte.",
      motivation: "envenimer, capturer",
      difficulte: 15,
      seuilMineur: 8,
      seuilMajeur: 16,
      blessure: 9,
      stress: 3,
      modAttaque: 5,
      attaqueStandard: "Arbalète à répétition : longue, 1d20+5 mag",
      experience: "Tromperie +4, Volant +5",
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "Stabitha peut être mise en avant jusqu'à deux fois par tour de MJ. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "Élan",
          tag: "passive",
          texte:
            "Quand Stabitha réussit une attaque contre un PJ, vous gagnez une Peur.",
        },
        {
          nom: "Pointe empoisonnée",
          tag: "passive",
          texte:
            "Lorsque Stabitha inflige des dégâts à un PJ, la cible coche également un stress.",
        },
        {
          nom: "Salve rapide",
          tag: "action",
          texte:
            "Cochez un Stress pour effectuer un jet d'attaque contre toutes les cibles situées devant Stabitha jusqu'à Longue portée. Les cibles que vous réussissez à toucher subissent 1d8+7 dégâts physiques.",
        },
        {
          nom: "Riposte perforante",
          tag: "réaction",
          texte:
            "Quand Stabitha subit des dégâts à la suite d'une attaque en Mêlée, vous pouvez dépenser une Peur pour obliger l'assaillant à faire un jet de réaction d'Agilité. En cas d'échec, il subit 1d10+2 dégâts physiques lorsque Stabitha le poignarde avec une lame cachée.",
        },
      ],
    },
    {
      source: "La Selection du Papillon",
      id: "aglais-nymphalini",
      palier: 1,
      type: "Standard",
      categorie: "Royaume",
      nom: "Aglaïs Nymphalini",
      description: "Reine respectée du Royaume et puissante barde",
      motivation: "maîtriser les mots et protéger Cordulia",
      difficulte: 13,
      seuilMineur: 9,
      seuilMajeur: 15,
      blessure: 5,
      stress: 3,
      modAttaque: 3,
      attaqueStandard: "Sceptre légendaire (deux mains) : longue, 1d6+9 mag",
      experience: "Protéger Cordulia +2, Convaincre +2",
      aptitudes: [
        {
          nom: "Incrédule",
          tag: "passive",
          texte:
            "Tous les jets pour de Présence contre elle subissent un désavantage.",
        },
        {
          nom: "Faire une scène",
          tag: "action",
          texte:
            "Cochez 1 Stress pour Distraire temporairement une cible à Courte portée, ce qui impose un malus de -2 à sa Difficulté.",
        },
      ],
    },
    {
      source: "La Selection du Papillon",
      id: "mante-religieuse",
      palier: 1,
      type: "Solo",
      categorie: "Insecte",
      nom: "Mante religieuse",
      description: "Mante religieuse de 7 m de haut aux mandibules acérées.",
      motivation: "attraper, broyer, faire peur",
      difficulte: 14,
      seuilMineur: 6,
      seuilMajeur: 13,
      blessure: 10,
      stress: 5,
      modAttaque: 3,
      attaqueStandard: "Morsure de mandibules : courte, 2d8+3 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Impitoyable (2)",
          tag: "passive",
          texte:
            "La Mante peut être mise en avant jusqu'à 2 fois par tour de MJ. Vous devez dépenser de la Peur normalement pour chaque mise en avant.",
        },
        {
          nom: "Faiblesse thoracique",
          tag: "passive",
          texte:
            "Si les PJ visent spécifiquement le thorax de la mante, ils bénéficient d'un bonus de dégâts de +1d4.",
        },
        {
          nom: "Morsure Violente",
          tag: "passive",
          texte:
            "Les morsures contre un PJ Saisi (voir plus loin) bénéficient d'un bonus de dégâts de +1d8.",
        },
        {
          nom: "Effrayer",
          tag: "action",
          texte:
            "Dépensez 1 Peur pour révéler les effrayants motifs à l'intérieur de ses pattes. Les PJ doivent réussir un jet de réaction d'Instinct ou être Effrayés : jusqu'à ce qu'ils puissent cocher 2 Stress, les PJ ne peuvent pas attaquer la mante et sont Vulnérables. Dépensez 2 Peurs supplémentaires pour Corrompre un PJ Effrayé : Le PJ devra passer son prochain tour à agir contre ses alliés. Il reste Effrayé même après la fin de son tour.",
        },
        {
          nom: "Saisir",
          tag: "action",
          texte:
            "Dépensez 1 Peur pour saisir un PJ avec ses pattes avant. Le PJ visé doit réussir un jet de réaction d'Agilité ou être Bloqué.",
        },
      ],
    },
    {
      source: "La Selection du Papillon",
      id: "cordulia-nymphalini",
      palier: 1,
      type: "Standard",
      categorie: "Royaume",
      nom: "Cordulia Nymphalini",
      description: "Princesse tête brûlée et apprentie druidesse",
      motivation: "prouver son indépendance et impressionner sa mère",
      difficulte: 12,
      seuilMineur: 6,
      seuilMajeur: 10,
      blessure: 4,
      stress: 2,
      modAttaque: 1,
      attaqueStandard: "Bâton (deux mains) : mêlée, 1d10+3 phy",
      experience: null,
      aptitudes: [
        {
          nom: "Régénération",
          tag: "passive",
          texte:
            "Tous les jets de ses alliés pour effacer des points de Blessure effectués à Courte portée de Cordulia bénéficient d'un bonus de +1d4.",
        },
        {
          nom: "Clarté de la nature",
          tag: "action",
          texte: "Cochez 1 Stress pour qu'un allié efface 2 Stress.",
        },
      ],
    },
    {
      source: "La Selection du Papillon",
      id: "silen-viminal",
      palier: 1,
      type: "Soutien",
      categorie: "Royaume",
      nom: "Silen Viminal",
      description: "Archimage érudit et observateur",
      motivation:
        "protéger Cordulia par l'enseignement, et préparer Aglaïs à l'inévitable départ de sa fille.",
      difficulte: 11,
      seuilMineur: 8,
      seuilMajeur: 16,
      blessure: 5,
      stress: 3,
      modAttaque: 2,
      attaqueStandard:
        "Grand bâton légendaire (deux mains) : très longue, 1d6+9 mag",
      experience: "Protéger Cordulia +2",
      aptitudes: [
        {
          nom: "Deus ex machina.",
          tag: "action",
          texte:
            "Si les PJ se retrouvent dans une position critique, faites intervenir Silen. Dans un éclat de lumière éblouissant, Silen brandit son bâton et fonce en direction de l'ennemi. Le sort qu'iel utilise est si puissant qu'il vient à bout de la menace, quelle qu'elle soit. Silen se sacrifie, mettant instantanément fin au combat, et sans autre victime. Le royaume ne sera plus jamais le même, et la reine ne le pardonnera jamais aux PJ. Ils ne pourront plus remettre un pied dans le Royaume Nymphalini (si un PJ décide d'interrompre ce sacrifice, il est lui-même sacrifié, mettant là aussi fin au combat. Aucun sort ne peut le ressusciter).",
        },
      ],
    },
    {
      source: "Les Serments de Vaudemer (PNJ Notable)",
      id: "capitaine-rok-brand",
      palier: 2,
      type: "Meneur",
      categorie: "",
      nom: "Capitaine Rok Brand",
      description: "Le commandant demi-orc de la Compagnie des Rotiaux",
      motivation: "diriger ses troupes par l'exemple",
      difficulte: 14,
      seuilMineur: 8,
      seuilMajeur: 15,
      blessure: 6,
      stress: 3,
      modAttaque: 3,
      attaqueStandard: "Grande épée : Mêlée, 1d12+4 phy",
      experience: "",
      aptitudes: [
        {
          nom: "Dépassement de soi",
          tag: "reaction",
          texte:
            "Chaque fois que Rok Brand perd un PB il peut cocher un Stress supplémentaire pour réaliser une contre-attaque immédiate sur celui qui vient de le blesser.",
        },
        {
          nom: "Momentum",
          tag: "reaction",
          texte:
            "Chaque fois que Rok Brand réussit une attaque contre un PJ, gagnez une Peur.",
        },
        {
          nom: "Second souffle",
          tag: "action",
          texte:
            "Une fois par scène, dépensez une Peur pour effacer 2 Stress et 2 PB.",
        },
      ],
    },
    {
      source: "Les Serments de Vaudemer (PNJ Notable)",
      id: "l-esprit-du-gouffre",
      palier: 3,
      type: "Cogneur",
      categorie: "",
      nom: "L'Esprit du Gouffre",
      description: "Son pouvoir élémentaire est à la fois de pierre et d'eau",
      motivation:
        "écraser, faire s'abattre des trombes d'eau, noyer, renverser",
      difficulte: 16,
      seuilMineur: 15,
      seuilMajeur: 32,
      blessure: 5,
      stress: 3,
      modAttaque: 5,
      attaqueStandard: "Poing de pierre : Très courte, 3d10+1 phy",
      experience: "",
      aptitudes: [
        {
          nom: "Frappe écrasante",
          tag: "passif",
          texte:
            "Chaque fois que l'Esprit réussit une attaque, la cible doit cocher un Emplacement d'armure sans en recevoir les bénéfices (elle peut toujours utiliser son armure pour réduire les dégâts en cochant d'autres emplacements). Si la cible ne peut pas cocher d'Emplacement d'armure, elle doit choisir entre cocher un Stress ou un PB.",
        },
        {
          nom: "Jet d'eau",
          tag: "action",
          texte:
            "Cochez un Stress pour attaquer une cible à Courte portée. Sur un succès, 2d4+7 dégâts physiques sont infligés et la cible a un désavantage sur sa prochaine action. Si elle échoue, elle devra alors cocher un Stress.",
        },
        {
          nom: "Momentum",
          tag: "reaction",
          texte:
            "Chaque fois que l'Esprit réussit une attaque contre un PJ, gagnez une Peur.",
        },
        {
          nom: "Montagne immobile",
          tag: "passif",
          texte:
            "L'Esprit réduit les effets d'une attaque censée lui provoquer du recul de deux rangs de portée (par exemple, de Longue à Très Courte portée).",
        },
        {
          nom: "Prise noyante",
          tag: "action",
          texte:
            "Dépensez une Peur pour réaliser une attaque contre toutes les cibles à Très Courte portée. Celles qui sont touchées deviennent Bloquées et Vulnérables tandis que l'Esprit cherche à les noyer. Se libérer demande un jet de Force ou d'Instinct et permet de supprimer les deux états.",
        },
      ],
    },
    {
      source: "Les Serments de Vaudemer (scénario 3)",
      id: "elementaire-d-eau",
      palier: 2,
      type: "Cogneur",
      categorie: "",
      nom: "Élémentaire d'eau",
      description:
        "Un être humanoïde qui semble composé d'eau à demi solidifiée.",
      motivation: "effrayer, protéger la Gorge-chant, repousser",
      difficulte: 14,
      seuilMineur: 7,
      seuilMajeur: 14,
      blessure: 3,
      stress: 3,
      modAttaque: 3,
      attaqueStandard: "Eau sous pression : Courte, 1d10+4 mag",
      experience: "",
      aptitudes: [
        {
          nom: "Flot déstabilisant",
          tag: "action",
          texte:
            "Cochez un Stress pour obliger toutes les cibles au contact à cocher un Stress et devenir Vulnérable jusqu'à leur prochain repos ou leur prochain gain de PB.",
        },
        {
          nom: "Immunité physique",
          tag: "passif",
          texte: "L'Élémentaire est résistant aux dégâts physiques.",
        },
      ],
    },
    {
      source: "Les Serments de Vaudemer",
      id: "elementaire-de-sable-et-de-sel (scénario 3)",
      palier: 2,
      type: "Traqueur",
      categorie: "",
      nom: "Élémentaire de sable et de sel",
      description:
        "Un être humanoïde qui semble composé de poudre de cristaux en perpétuel mouvement.",
      motivation: "immobiliser, protéger la Gorge-chant, submerger",
      difficulte: 13,
      seuilMineur: 7,
      seuilMajeur: 14,
      blessure: 4,
      stress: 3,
      modAttaque: 3,
      attaqueStandard: "Jet de sable : Courte, 1d10+4 mag",
      experience: "",
      aptitudes: [
        {
          nom: "Composition cristalline",
          tag: "passif",
          texte:
            "L'Élémentaire est rendu Vulnérable lorsqu'il est exposé à de l'eau ou du feu.",
        },
        {
          nom: "Engloutir",
          tag: "action",
          texte:
            "Cochez un Stress pour obliger toutes les cibles prises dans les sables mouvants à subir un PB.",
        },
        {
          nom: "Immunité physique",
          tag: "passif",
          texte: "L'Élémentaire est résistant aux dégâts physiques.",
        },
        {
          nom: "Sable mouvant",
          tag: "action",
          texte:
            "Réalisez une attaque standard contre toutes les cibles en Mêlée. Sur une réussite, elles sont prises dans les sables mouvants et doivent cocher 2 Stress. Une telle cible peut cocher un Stress supplémentaire lors de sa prochaine action, et être alors libérée. Un autre personnage peut aussi leur venir en aide de la même manière et les libérer en dépensant un Espoir ou en cochant un Stress.",
        },
      ],
    },
  ],
};
