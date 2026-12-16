// Transformations : forme particulière qu'un personnage peut adopter ou subir.
// Chargé par index.html via <script src="assets/JS/transformation.js"></script>
const TRANSFORMATIONS_DATA = {
  transformations: [
    {
      id: "demi-dieux",
      nom: "Demi-dieux",
      description:
        "Les demi-dieux sont des créatures mortelles dont les veines coulent avec le sang des dieux.",
      aptitudes: [
        {
          nom: "Don divin",
          description:
            "Vous bénéficiez d’un bonus de +1 aux jets d’action, de réaction et de dégâts.",
        },
        {
          nom: "Fardeau de la divinité",
          description:
            "Lorsque vous échouez à un jet, vous devez cocher un Stress ou le MJ gagne une Peur.",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "fantome",
      nom: "Fantôme",
      description:
        "Les fantômes sont les esprits des personnes autrefois vivantes qui sont liées au royaume mortel.",
      aptitudes: [
        {
          nom: "Affaires inachevées",
          description:
            "En accord avec votre MJ, déterminez quel objectif ou quel désir vous retient dans le Royaume mortel. Lorsque vous l’accomplissez, vous franchissez le voile de la mort.",
        },
        {
          nom: "Éphémère",
          description:
            "Votre corps oscille entre la corporalité et l’immatérialité. Vous êtes résistant aux dégâts physiques, subissez le double de dégâts magiques et pouvez cocher 2 Stress pour traverser momentanément un objet solide.",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "reanime",
      nom: "Réanimé",
      description:
        "Les réanimés sont des créatures qui ont été ramenées à la vie par la magie ou la science.",
      aptitudes: [
        {
          nom: "Cadavre",
          description:
            "Lors d’un repos, vous ne pouvez effacer des points de Blessure que si vous disposez des restes d’une créature récemment décédée. Expliquez comment vous utilisez ces restes pour entretenir votre cadavre.",
        },
        {
          nom: "Refus de mourir",
          description:
            "Quand vous choisissez l’acte de mort Le tout pour le tout et que vous échouez, vous pouvez cocher un point de Blessure de manière permanente pour à la place réussir. Quand vous le faites, vous utilisez toujours la valeur du dé d’Espoir pour effacer des points de Blessure et de Stress. Lorsque vous cochez votre dernier point de Blessure définitivement, vous franchissez le voile de la mort.",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "metamorphes",
      nom: "Métamorphes",
      description:
        "Les métamorphes sont des créatures qui peuvent changer leur forme physique",
      aptitudes: [
        {
          nom: "Changer de forme",
          description:
            "Lors d’un repos, vous pouvez utiliser un acte de pause pour remplacer votre ascendance actuelle par une autre. Lorsque vous le faites, décrivez en quoi votre apparence change.",
        },
        {
          nom: "Transformation superficielle",
          description:
            "Vous ne bénéficiez des avantages que d’une seule aptitude de l’ascendance que vous avez choisie, que vous déterminez au moment de choisir cette ascendance. Vous pouvez utiliser un acte de pause pour choisir une aptitude différente pour cette ascendance.",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "vampire",
      nom: "Vampire",
      description:
        "Les vampires sont des créatures mort-vivant aux crocs acérés qui se nourrissent du sang des vivants.",
      aptitudes: [
        {
          nom: "Crocs",
          description:
            "Effectuez une attaque en utilisant un trait de votre choix pour mordre une cible en Mêlée. Si vous réussissez, vous infligez d6 dégâts physiques, basés sur votre Compétence.",
        },
        {
          nom: "Se nourrir",
          description:
            "Si vous réussissez votre attaque de « Crocs » contre une créature qui peut saigner, vous pouvez cocher un Stress pour vous nourrir. Placez sur cette carte un nombre de jetons égal au nombre de points de Blessure cochés par la cible. Vous pouvez avoir jusqu’à 6 jetons en même temps. Avant d’effectuer un jet d’action, vous pouvez dépenser un jeton pour utiliser un d20 pour votre dé de Peur. Quand vous prenez un long repos, retirez un jeton. Tant qu’il n’y a pas de jetons sur cette carte, vous effectuez vos jets d’action et de réaction avec un désavantage.",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "loup-garou",
      nom: "Loup-garou",
      description:
        "Les loups-garous sont des créatures qui se transforment en grands loups surnaturels.",
      aptitudes: [
        {
          nom: "Forme de Loup",
          description:
            "Quand vous cochez au moins 1 point de Blessure, vous pouvez cocher un Stress pour prendre votre Forme de loup. Sous cette forme, vous gagnez un bonus de 1d10 aux jets d’attaque et de dégâts. Lorsque vous effectuez un jet avec Espoir alors que vous êtes sous Forme de loup, vous devez cocher un Stress. Votre Forme de loup dure jusqu’à ce que vous entriez dans votre « Frénésie hurlante » ou que vous vous reposiez.",
        },
        {
          nom: "Frénésie hurlante",
          description:
            "Quand vous cochez votre dernier Stress alors que vous êtes sous Forme de loup, vous devenez frénétique. Lancez un nombre de dés d20 égal à votre palier et infligez ce nombre de points de dégâts physiques à toutes les créatures situées à Très courte portée, puis quittez votre Forme de loup.",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
  ],
};
