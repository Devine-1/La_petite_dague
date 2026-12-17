// Pugiliste - sous-classe Artiste martial : postures martiales et compteur de Concentration.
// Chargé par index.html via <script src="assets/JS/artiste_martiale.js"></script>
const ARTISTE_MARTIALE_DATA = {
  sous_classe: "Artiste Martial", // même graphie que dans classes.js (réajustée automatiquement plus bas)
  classe: "Pugiliste",

  // Compteur de Concentration (clé technique "focus") : limité de 0 à 6
  focus: { min: 0, max: 6 },

  regles: {
    posture: {
      titre: "Posture",
      texte:
        "Les positions sont des positionnements corporels spéciaux qui permettent aux artistes martiaux d'attaquer, de réagir ou de se défendre au combat. Chaque position confère à votre personnage une capacité, un bonus ou une fonctionnalité différente lorsqu'il est actif.",
      note: "Prenez la fiche des Postures Martiales et choisissez deux postures du palier 1. À chaque montée de niveau, choisissez une posture supplémentaire du même tier ou d'un tier inférieur.",
    },
    focus: {
      titre: "Concentration",
      texte:
        "Les postures sont des positions du corps qui permettent à l’Artiste martial d’attaquer, de réagir ou de se défendre en combat. Tant qu’elle est active, chaque posture accorde à votre personnage une capacité, un bonus ou une aptitude.\n\nVous choisissez deux postures de Palier 1 lorsque vous prenez votre carte de sous-classe de base. Cochez la case à côté de chacune d’elles pour indiquer que votre personnage les connaît et y a accès. Cochez une nouvelle posture de votre palier ou d’un palier inférieur chaque fois que vous gagnez un niveau.",
    },
    changement: {
      titre: "Adopter une posture",
      texte:
        "Vous pouvez dépenser une Concentration pour adopter une posture martiale afin de bénéficier de ses effets. Vous ne pouvez choisir que des postures que vous connaissez. Quand vous adoptez une posture, elle est considérée comme étant votre posture active jusqu’à ce que l’abandonniez.\n\nVous ne pouvez pas avoir plus d’une posture active en même temps. Tant que vous n’avez pas adopté une posture, vous n’êtes pas considéré comme étant dans en posture ni comme ayant une posture active.",
    },
    sortie: {
      titre: "Abandonner une posture",
      texte:
        "Si vous êtes déjà dans une posture lorsque vous passez à une autre posture, vous abandonnez automatiquement celle qui était active auparavant. Vous abandonnez aussi votre posture active lorsque vous subissez des dégâts Graves ou que vous cochez votre dernier point de Blessure. Sinon, vous abandonnez votre posture active à la fin de la scène. Quand vous abandonnez votre posture, vous perdez les avantages qui lui sont associés. ",
    },
  },

  paliers: [
    {
      palier: 1,
      postures: [
        {
          id: "favori",
          nom: "Favori",
          description:
            "Donne un bonus de dégâts égal à un trait de votre choix.",
        },
        {
          id: "vivifiant",
          nom: "Vivifiant",
          description:
            "Sur une attaque réussie, lancez un d4. Sur un 4, gagnez une Concentration",
        },
        {
          id: "rapide",
          nom: "Rapide",
          description:
            "Quand vous effectuez une attaque, vo s pouvez dépenser une Concentration ou cocher un Stress pour cibler une autre créature à portée avec cette attaque.",
        },
        {
          id: "fiable",
          nom: "Fiable",
          description: "+1 à vos jets d'attaque.",
        },
      ],
    },
    {
      palier: 2,
      postures: [
        {
          id: "agressif",
          nom: "Agressif",
          description:
            "Subissez un malus de −1 à l’Esquive. Sur une attaque réussie, lancez un dé de dégâts supplémentaire et ignorez le moins bon résultat.",
        },
        {
          id: "ancre",
          nom: "Ancré",
          description:
            "Vous bénéficiez d’un bonus de +2 à vos seuils de dégâts. Dans cette posture, vous ne pouvez pas être déplacé contre votre volonté.",
        },
        {
          id: "defensive",
          nom: "Défensive",
          description:
            "Les jets d’attaque qui vous visent en Mêlée sont effectués avec un désavantage, à moins que l’attaquant ne coche un Stress pour annuler ce désavantage.",
        },
        {
          id: "dun-autre-monde",
          nom: "D'un autre monde",
          description:
            " Sur une attaque réussie, vous pouvez infliger des dégâts magiques ou physiques.",
        },
      ],
    },
    {
      palier: 3,
      postures: [
        {
          id: "alerte",
          nom: "Alerte",
          description:
            "Quand vous êtes ciblé par une attaque, vous pouvez cocher un Stress pour gagner un bonus d’un d6 à votre Esquive contre cette attaque.",
        },
        {
          id: "effrayant",
          nom: "Effrayant",
          description:
            " Sur une attaque réussie, la cible doit cocher un Stress",
        },
        {
          id: "stable",
          nom: "Stable",
          description:
            " Vous pouvez dépenser une Concentration au lieu d’un Emplacement d’armure pour réduire les dégâts.",
        },
        {
          id: "empoignade",
          nom: "Empoignade",
          description:
            " En cas d’attaque réussie en Mêlée, vous pouvez dépenser une Concentration ou cocher un Stress pour Bloquer temporairement la cible ou la projeter jusqu’à Courte portée.",
        },
      ],
    },
    {
      palier: 4,
      postures: [
        {
          id: "affinée",
          nom: "Affinée",
          description:
            "Dépensez une Concentration avant d’effectuer le jet d’attaque pour gagner un bonus de + 1 à votre Compétence pour cette attaque.",
        },
        {
          id: "exigeant",
          nom: "Exigeant",
          description:
            "Quand vous faites un 1 sur un dé de dégâts, vous pouvez le traiter comme la valeur maximale du dé.",
        },
        {
          id: "rigoureuse",
          nom: "Rigoureuse",
          description:
            "Lorsque vous obtenez un 1 sur un dé de dégâts, vous pouvez le considérer comme la valeur la plus élevée de ce dé.",
        },
        {
          id: "isoler",
          nom: "Isoler",
          description:
            "Gagnez un avantage aux jets d ’attaque quand aucune autre créature ne se trouve à Très courte portée de vous ou de votre cible. ",
        },
      ],
    },
  ],
};

// Le nom de la sous-classe doit être strictement identique à celui de classes.js pour que l'onglet
// « Postures martiales » apparaisse. On le recale ici sur classes.js (majuscules et accents ignorés),
// pour que renommer la sous-classe dans classes.js ne casse plus l'onglet.
(function () {
  try {
    var norm = function (t) {
      return String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
    };
    var classe = CLASSES_DATA.classes.find(function (c) { return c.nom === ARTISTE_MARTIALE_DATA.classe; });
    var sc = classe && (classe.sous_classes || []).find(function (s) {
      return norm(s.nom) === norm(ARTISTE_MARTIALE_DATA.sous_classe);
    });
    if (sc) ARTISTE_MARTIALE_DATA.sous_classe = sc.nom;
  } catch (e) { /* classes.js non chargé : on garde la valeur ci-dessus */ }
})();
