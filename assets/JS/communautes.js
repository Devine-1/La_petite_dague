// Données COMMUNAUTES_DATA — modifiez ce fichier librement, la structure reste au format JSON.
const COMMUNAUTES_DATA = {
  communautes: [
    {
      source: "Livre de règle (2026)",
      nom: "Liée à la mer",
      description:
        "pour appartenir à une communauté liée a la mer, vous devez vivre près d'une vaste étendue d'eau",
      aptitude: {
        nom: "Connaître la marée",
        description:
          "Vous percevez le flux et le reflux de la vie. losrque vous effectuez un jets avec peur, posez un jeton sur votre carte de communauté. Vous pouvez y placer un nombre de jetons égal à votre niveau. avant de faire un jet d'action, vous pouvez dépenser autant de ces jetons que vous le voulez. Chacun vous donne un bonus de +1 au jet. A la fin de la session, les jetons non dépenser sont perdu.",
      },
    },
    {
      source: "Livre de règle (2026)",
      nom: "Liée à la nature",
      description:
        "Faire partie d'une communauté originaire de la nature, c'est avoire grandi au coeur de la forêt.",
      aptitude: {
        nom: "Pied léger",
        description:
          "Vous mouvement sont naturellement silencieux. vous avez un avantage sur les jets visant à vous déplacer sans être entendu.",
      },
    },
    {
      source: "Livre de règle (2026)",
      nom: "Liée à la noblesse",
      description:
        "Faire partie d'une communauté liée à la noblesse signifie que vous etes habitué à une vie d'élégance. D'opulence et de prestige dans les échelons supérieur de la société.",
      aptitude: {
        nom: "privilège",
        description:
          "Vous avez un avantage sur vos jet lorsque vous fréquentez des nobles, négocier au prix ou tirez parti de votre réputation pour obtenir ce que vous voulez.",
      },
    },
    {
      source: "Livre de règle (2026)",
      nom: "Liée à la ruse",
      description:
        "Etre originaire d'une communauté liée à la ruse implique que vous avez grandi au sein d'un groupe opérant en dehors de la loi, comme des criminels, des escrocs et des arnaqueurs.",
      aptitude: {
        nom: "Crapule",
        description:
          "Vous avez avantage sur les jets visant a négocier avec des criminels, à repère un mensonge ou à trouver un endroit sûr ou se cacher.",
      },
    },
    {
      source: "Livre de règle (2026)",
      nom: "Liée à l'érrance",
      description:
        "En tant que menbre d'une communauté liée à l'érrance, vous avez mené une vie de nomade, sans foyer permanent, et rencontré des nombreuses cultures.",
      aptitude: {
        nom: "Sac de nomade",
        description:
          "Ajouter un sac de nomade à votrre inventaire. une fois par session, vous pouvez dépenser un espoir pour fouiller dedans et sortir un objet courant utile dans votre situation. Voyer avec votre MJ pour déterminer quel objet vous sortez.",
      },
    },
    {
      source: "Livre de règle (2026)",
      nom: "Liée à l'ordre",
      description:
        "Faire partie d'une communauté liée à l'ordre , c'est appartenir à un collectivité qui se concentre sur la discipline ou la religion et respecte un ensemble de principequi reflétent votre expérienceen son sein.",
      aptitude: {
        nom: "Dévoué",
        description:
          "Notez trois adages ou valeur que votre éduction vous a inculqués. uen fois par repos , vous pouvez lancer un D20 comme dés d'espoire à condition de décrire comment vous incarnez ces principes par votre action actuelle.",
      },
    },
    {
      source: "Livre de règle (2026)",
      nom: "Liée au savoir",
      description:
        "Faire partie d'une communauté liée au savoir signifie que vous venez d'une société qui favorise les prouesse académiques ou politique.",
      aptitude: {
        nom: "Cultivé",
        description:
          "Vous avez un avantage sur vos jet concernant histoire, la culture ou la politique liée à une personne ou un lieu éminent.",
      },
    },
    {
      source: "Livre de règle (2026)",
      nom: "Liée aux falaises",
      description:
        "En tant que menbre d'une communauté liée aux falaises, vous vous sentez chez vous parmi les pic rocheux et les falaises abuptes des montagnes.",
      aptitude: {
        nom: "Assuré",
        description:
          "Vous avez avantage sur les jets pour franchir des falaises et des corniches dangereuses, vous déplacer dans des environnemment difficiles et utiliser votre savoir en matière de survie.",
      },
    },
    {
      source: "Livre de règle (2026)",
      nom: "Liée aux souterrains",
      description:
        "En tant que menbre d'une communauté liée aux souterrains, vous avez grandi sous terre.",
      aptitude: {
        nom: "Vie dans la pénombre",
        description:
          "Lorsque vous vous trouvez dans une zone ou la lumière est faible ou l'ombre est épaisse, vous avez un avantage sur les jets visant à vous cacher, à enquêter ou à percevoir des détails dans cette zone.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      nom: "Liée au froid",
      description:
        "Faire partie d’une communauté gelée signifie que vous venez d’un endroit de neige et de glace.",
      aptitude: {
        nom: "Résistant",
        description:
          "Lorsque vous vous reposez, vous effacez un point de Blessure.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      nom: "Liée à la guerre",
      description:
        "Faire partie d’une communauté de guerre signifie que vous venez d’un endroit qui est, ou a été, ravagé par la guerre.",
      aptitude: {
        nom: "Bravoure",
        description:
          "Une fois par session, quand vous êtes contraint de cocher un Stress, à la place vous pouvez dépenser un Espoir.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      nom: "Liée au désert",
      description:
        "Faire partie d'une communauté dune signifie que vous avez élu domicile parmi les sables mouvants et le climat aride du désert.",
      aptitude: {
        nom: "Oasis",
        description:
          "Pendant un court repos, vous ou un allié pouvez relancer un dé utilisé pour un acte de pause et choisir le résultat le plus élevé.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      nom: "Liée à la liberté",
      description:
        "Faire partie d'une communauté libre signifie que vous faites partie d'un collectif qui vivait autrefois sous un régime tyrannique mais qui est maintenant libéré.",
      aptitude: {
        nom: "Libre",
        description:
          "Une fois par session quand vous effectuez un jet avec Peur, vous pouvez à la place effectuer un jet avec Espoir.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      nom: "Liée au foyer",
      description:
        "Faire partie d'une communauté du foyer signifie que vous venez d'origines modestes, ayant vécu dans un village modeste ou une campagne pittoresque.",
      aptitude: {
        nom: "Soudé",
        description:
          "Une fois par long repos, vous pouvez dépenser n’importe quel nombre d’Espoirs pour octroyer à un allié jusqu’à Longue portée le même nombre d’Espoirs.",
      },
    },
    {
      source: "Espoir et Peur (2027)",
      nom: "Liée à la renaissance",
      description:
        "Vous étiez autrefois membre d’une communauté différente dont vous ne faites plus partie",
      aptitude: {
        nom: "Famille d’accueil",
        description:
          "Une fois par repos, vous pouvez dépenser un Espoir pour utiliser l’Expérience d’un allié comme si elle était la vôtre. Quand vous le faites, expliquez comment le temps passé avec cet allié vous a préparé à ce moment.\n\nLorsque vous rejoignez une nouvelle communauté ou que vous redécouvrez celle que vous avez quittée, vous pouvez échanger définitivement cette carte contre celle de cette communauté",
      },
    },
  ],
};
