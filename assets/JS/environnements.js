// Donnees des environnements Daggerheart (genere depuis ENVIRONNEMENTS.ods).
// Champs : id, nom, palier, type, description, impulsions, difficulte, adversaires,
// aptitudes [{nom, tag, texte, questions}], source.
// Dans "texte", chaque ligne est un paragraphe ; une ligne qui commence par "- "est une puce.
var ENVIRONNEMENTS_DATA = {
  version: 1,
  source: "ENVIRONNEMENTS.ods",
  environnements: [
    {
      id: "ascension-de-falaise",
      nom: "Ascension de falaise",
      palier: 1,
      type: "Traversée",
      description:
        "Une falaise abrupte et rocheuse suffisamment haute pour rendre la traversée dangereuse.",
      impulsions:
        "Faire chuter les gens mal préparer vers une mort sur les rochers, attirer les gens par la promesse de ce qu'ils trouveront en haut.",
      difficulte: 12,
      adversaires:
        "Créature artificielle, défenseur enraciné, scopion géant, serpent de verre",
      aptitudes: [
        {
          nom: "L'ascension",
          tag: "Passive",
          texte:
            "L'ascension de la falaise utilise un compte à rebours de progression (12). Il diminue selon les critères suivants lorsque les PC effectuent un jet d'action pour grimper :\n- Succès critique : Cochez 3\n- Réussir avec espoir : Cochez 2\n- Réussir avec la peur : Cochez 1\n- Échec avec espoir : pas d'avancement\n- Échec avec peur : Cochez 1\nQuand le compte à rebours se déclenche, le groupe atteint le sommet de la falaise.",
          questions:
            "Dans quelles formations étranges sont disposées les pierres ? Quels avertissements inquiétants les aventuriers précédents ont-ils laissés ?",
        },
        {
          nom: "Pitons restant",
          tag: "Passive",
          texte:
            "Les grimpeurs précédents ont laissé derrière eux de grandes tiges métalliques que les grimpeurs peuvent utiliser pour faciliter leur ascension. Si un PJutilisant les pitons échoue à un jet d'action pour grimper, il peut marquer un stress au lieu de cocher le compte à rebours vers le haut.",
          questions:
            "Que vous disent la forme et le matériau de ces pitons sur les grimpeurs précédents ? À quelle distance sont-ils les uns des autres ?",
        },
        {
          nom: "Chute",
          tag: "Action",
          texte:
            "Dépensez une peur de voir la poignée d'un PC tomber en panne, le faisant tomber vers le sol. S'ils ne sont pas sauvés lors de l'action suivante, ils doivent faire un jet ; augmentez le compte à rebours de 1 et ils subissent 1d12 dégâts physiques si le compte à rebours est compris entre 8 et 12, 2d12 entre 4 et 7 et 3d12 à 3 ou moins.",
          questions:
            "Comment pouvez-vous dire combien d’autres sont déjà tombés ici ? Qu'est-ce qui vit dans ces murs et qui pourrait tenter d'effrayer les aventuriers et de les pousser à tomber dans un repas facile ?",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "bosquet-abandonnee",
      nom: "Bosquet abandonnée",
      palier: 1,
      type: "Exploration",
      description:
        "Un ancien bosquet druidique en jachère et entièrement récupéré par la nature.",
      impulsions: "Attirez les curieux, faites écho au passé",
      difficulte: 11,
      adversaires:
        "Bêtes (ours, loup sinistre, serpent de verre), gardiens du bosquet (Tréant mineur, soldat sylvestre, jeune dryade)",
      aptitudes: [
        {
          nom: "Champ de bataille envahi par la végétation",
          tag: "Passive",
          texte:
            "Il y a eu une bataille c'est dérouler ici. Un PJ peut faire un jet d'Instinct pour identifier les preuves de ce combat. En cas de succès avec espoir, apprenez les trois informations ci-dessous. En cas de succès avec peur, apprenez deux inforamation. En cas d'échec, un PJ peut marquer un Stress pour en apprendre une infmormation et obtenir un avantage sur le prochain jet d'action pour étudier cet environnement. Un PJ doté d'une formation ou d'une expérience appropriée peut apprendre un détail supplémentaire et poser une question complémentaire sur la scène et obtenir une réponse véridique (mais pas toujours complète).\n- Des traces d'une bataille (armes et branches cassées, gouges dans le sol) jonchent le sol.\n- Un tronc d'arbre recouvert de mousse est en fait le cadavre d'un Tréant.\n- Les arbres encore debout sont tordus de manière étrange, comme par une magie puissante.",
          questions:
            "Pourquoi ces deux groupe se sont-ils affrontés? Pourquoi le bosquet n'est-il plus utilisé?",
        },
        {
          nom: "Liane épineuse",
          tag: "Action",
          texte:
            "Choisissez un point dans le bosquet. Toutes les cibles situées à très courte distance de ce point doivent réussir sur un jet de réaction d'agilité ou subir des dégâts physiques de 1d8+3 et être bloqué par des Liane épineuse. La bloquage dure jusqu'à ce qu'ils soient libérés avec un jet de finesse ou de force réussi ou en infligeant au moins 6 dégâts aux vignes.",
        },
        {
          nom: "Vous êtes pas les bienvenue",
          tag: "Action",
          texte:
            "Un jeune Dryade, deux soldats sylvestres et un nombre de traîtres mineurs égal au nombre de PJ semblent affronter le groupe pour leur intrusion.",
        },
        {
          nom: "Profanateur",
          tag: "Action",
          texte:
            "Dépensez une peur pour invoquer un adversaire du chaos mineur attiré par les échos de la violence et de la discorde. Ils apparaissent à distance d'un PJ choisi et prennent immédiatement le devant de la scène.",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "place-du-marche-anime",
      nom: "Place du Marché animé",
      palier: 1,
      type: "Social",
      description:
        "Le cœur économique de la ville, avec des artisans locaux, des marchands itinérants et des clients de toutes les classes sociales.",
      impulsions:
        "Acheter bas, vendre haut, tenter et séduire avec des marchandises venues de près comme de loin",
      difficulte: 10,
      adversaires:
        "Gardes (Garde à lame, Chef de la garde), Voleur masqué, Marchand",
      aptitudes: [
        {
          nom: "Faire pencher la balance",
          tag: "Passive",
          texte:
            "Les PJ peuvent obtenir l'avantage à un jet de Présence en offrant une poignée d'or dans le cadre de l'interaction.",
          questions:
            "N'importe quelle pièce sera-t-elle acceptée, ou seulement la monnaie locale ? Avec quelle ostentation les PJ offrent-ils ce pot-de-vin ?",
        },
        {
          nom: "Trouvaille inattendue",
          tag: "Action",
          texte:
            "Révélez aux PJ que l'un des marchands possède quelque chose qu'ils veulent ou dont ils ont besoin, comme de la nourriture de chez eux, un livre rare, des composants magiques, une carte au trésor douteuse ou une clé magique.",
          questions:
            "Quel prix, au-delà de l'or, le marchand exigera-t-il en échange de cette rareté ?",
        },
        {
          nom: "Doigts Agiles",
          tag: "Action",
          texte:
            "Un voleur tente de dérober quelque chose à un PJ. Le PJ doit réussir un jet d'Instinct pour remarquer le voleur, sinon il perd un objet au choix du MJ tandis que le voleur s'enfuit à distance Proche. Pour récupérer l'objet volé, les PJ doivent accomplir un compte à rebours de progression (6) pour rattraper le voleur avant que celui-ci n'accomplisse un compte à rebours de conséquence (4) et ne s'échappe vers sa cachette.",
          questions:
            "Qu'est-ce qui a poussé cette personne à voler à la tire ? Où se trouve la cachette du voleur, et comment est-elle restée inaperçue ?",
        },
        {
          nom: "Noyè dans la foule",
          tag: "Réaction",
          texte:
            "Lorsque l'un des PJ se sépare du groupe, la foule se déplace et le coupe du reste de l'équipe.",
          questions:
            "Où le mouvement de la foule l'emporte-t-il ? Que ressent-il à se retrouver seul, mais entouré de monde ?",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "prendre-en-embuscade",
      nom: "Prendre en Embuscade",
      palier: 1,
      type: "Événement",
      description:
        "Une embuscade est tendue par les PJ pour prendre des adversaires au dépourvu.",
      impulsions: "S'échapper, se regrouper, protéger les plus vulnérables",
      difficulte: "Spéciale (voir « Force relative »)",
      adversaires: "Tous",
      aptitudes: [
        {
          nom: "Force relative",
          tag: "Passive",
          texte:
            "La Difficulté de cet environnement est égale à celle de l'adversaire ayant la Difficulté la plus élevée.",
        },
        {
          nom: "Ça viens d’ou ? ?",
          tag: "Réaction",
          texte:
            "Lorsqu'un PJ déclenche l'embuscade contre des adversaires qui ne se doutent de rien, vous perdez 2 Peur et le premier jet d'attaque d'un PJ a l'avantage.",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "pris-en-embuscade",
      nom: "Pris en Embuscade",
      palier: 1,
      type: "Événement",
      description:
        "Une embuscade est tendue pour prendre le groupe au dépourvu.",
      impulsions: "Submerger, disperser, encercler",
      difficulte: "Spéciale (voir « Force relative »)",
      adversaires: "Tous",
      aptitudes: [
        {
          nom: "Force relative",
          tag: "Passive",
          texte:
            "La Difficulté de cet environnement est égale à celle de l'adversaire ayant la Difficulté la plus élevée.",
        },
        {
          nom: "Surprise !",
          tag: "Action",
          texte:
            "Les assaillants se révèlent au groupe, vous gagnez 2 Peur et le devant de la scène passe immédiatement à l'un des adversaires embusqués.",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "riviere-tumultueuse",
      nom: "Rivière tumultueuse",
      palier: 1,
      type: "Traversée",
      description:
        "Une rivière au courant rapide, sans pont, assez profonde pour emporter la plupart des gens.",
      impulsions:
        "Barrer le passage, emporter les imprudents, diviser la terre",
      difficulte: 10,
      adversaires:
        "Bêtes (Ours, Serpent de verre), Bandits du couteau sinueux (Maudisseur, Brisegenoux, Laquais, Lieutenant, Ombre, Tireur)",
      aptitudes: [
        {
          nom: "Traversée dangereuse",
          tag: "Passive",
          texte:
            "Traverser la rivière demande au groupe d'accomplir un compte à rebours de progression (4). Un PJ qui obtient un échec avec Peur est immédiatement visé par l'action « Courant de fond », sans qu'il faille dépenser de Peur pour cette aptitude.",
          questions:
            "Certains PJ ont-ils déjà franchi des rivières comme celle-ci à gué ? L'un d'eux a-t-il peur de la noyade ?",
        },
        {
          nom: "Courant de fond",
          tag: "Action",
          texte:
            "Dépensez 1 Peur pour entraîner un PJ dans le courant de fond. Il doit faire un jet de réaction d'Agilité. Sur un échec, il subit 1d6+1 dégâts physiques et est emporté en aval d'une distance Proche, devenant Vulnérable jusqu'à ce qu'il sorte de la rivière. Sur un succès, il doit marquer un Stress.",
          questions:
            "Quelles breloques et babioles gisent au fond du lit de la rivière ? Des prédateurs nagent-ils dans ces eaux ?",
        },
        {
          nom: "Chasseur patient",
          tag: "Action",
          texte:
            "Dépensez 1 Peur pour invoquer un Serpent de verre à portée Proche d'un PJ choisi. Le serpent apparaît dans la rivière ou près d'elle et prend immédiatement le devant de la scène pour utiliser son action « Serpent tourbillonnant ».",
          questions:
            "Quels trésors la bête garde-t-elle dans son terrier ? Quels voyageurs sont déjà tombés victimes de ce prédateur ?",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "taverne-locale",
      nom: "Taverne locale",
      palier: 1,
      type: "Social",
      description: "Une taverne animée qui sert de centre social à sa ville.",
      impulsions:
        "Offrir des opportunités aux aventuriers, nourrir la communauté",
      difficulte: 10,
      adversaires:
        "Gardes (Garde à épéiste, Chef de la garde), Mercenaires (Persécuteur, Lamesort, Lame-mage, Maître d'armes), Marchand",
      aptitudes: [
        {
          nom: "Tout le monde en parle",
          tag: "Passive",
          texte:
            "Un PJ peut interroger le barman, le personnel ou les clients sur les événements locaux, les rumeurs et le travail disponible avec un jet de Présence. Sur un succès, il choisit deux des détails ci-dessous à apprendre, ou trois sur un succès critique. Sur un échec, il en choisit un et marque un Stress, car le local se lance dans un bavardage sans intérêt.\n- Une rumeur fascinante liée au passé d'un PJ\n- Un travail prometteur pour le groupe, lié à une menace ou à une situation proche\n- Un folklore local qui rejoint quelque chose qu'ils ont vu\n- Des commérages de la ville qui laissent entrevoir un problème de la communauté",
          questions:
            "Qui détient quelles informations ? Quels commérages les habitants se mettent-ils à répandre sur les PJ ?",
        },
        {
          nom: "Chantez pour votre souper",
          tag: "Passive",
          texte:
            "Un PJ peut se produire une fois devant les clients en faisant un jet de Présence. Sur un succès, il gagne 1d4 poignées d'or (2d4 sur un succès critique). Sur un échec, il marque un Stress.",
          questions:
            "Quel morceau interprétez-vous ? Que signifie-t-il pour vous ? Quand l'avez-vous joué pour la dernière fois devant un public ?",
        },
        {
          nom: "Étranger mystérieux",
          tag: "Action",
          texte:
            "Révélez un étranger qui cache son identité, tapi dans un box sombre.",
          questions:
            "Que veut-il ? Quelle impression a-t-il des PJ ? Quelles manières ou quels accessoires le caractérisent ?",
        },
        {
          nom: "Quelqu'un arrive en ville",
          tag: "Action",
          texte:
            "Introduisez un PNJ important qui veut engager le groupe pour une mission ou qui est lié au passé d'un PJ.",
          questions:
            "Savait-il que les PJ étaient là ? Que veut-il dans cette ville ?",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "villle-frontaliere",
      nom: "Villle Frontalière",
      palier: 1,
      type: "Social",
      description:
        "Une petite ville en bordure d'une nation ou d'une région, proche d'un donjon, de tombes ou d'autres destinations d'aventure.",
      impulsions:
        "Conduire les désespérés à une mort certaine, tirer profit d'un espoir en lambeaux",
      difficulte: 12,
      adversaires:
        "Bandits du couteau sinueux (Maudisseur, Casseur de genoux, Laquais, Lieutenant, Ombre, Tireur), Voleur masqué, Marchand",
      aptitudes: [
        {
          nom: "Les rumeurs courent",
          tag: "Passive",
          texte:
            "Les commérages sont la monnaie qui circule le plus vite dans le royaume. Un PJ peut se renseigner sur les événements majeurs avec un jet de Présence. Ce qu'il apprend dépend du résultat de son jet, selon les critères suivants :\n- Succès critique : il apprend deux événements majeurs. Le PJ peut poser une question de suivi sur l'une des rumeurs et obtenir une réponse sincère (mais pas toujours complète).\n- Succès avec Espoir : il apprend deux événements, dont au moins un est lié au passé du personnage.\n- Succès avec Peur : il apprend une rumeur alarmante liée au passé du personnage.\n- Tout échec : les habitants réagissent mal à ses questions. Le PJ doit marquer un Stress pour apprendre une rumeur pertinente.",
          questions:
            "Quelles nouvelles les PJ entendent-ils, qu'ils pourraient transmettre à des voyageurs curieux ? Que pensent les habitants de ces événements ?",
        },
        {
          nom: "Société de la Boussole brisée",
          tag: "Passive",
          texte:
            "Une société d'aventuriers tient ici un quartier général, où les héros échangent des nouvelles et des rumeurs, trinquent à leurs succès imaginaires et complotent pour nuire à leurs rivaux.",
          questions:
            "Quelles vantardises les aventuriers d'ici lancent-ils, et lesquelles vous semblent vraies ?",
        },
        {
          nom: "Groupe rival",
          tag: "Passive",
          texte:
            "Un autre groupe d'aventuriers est ici, à la recherche du même trésor ou des mêmes pistes que les PJ.",
          questions:
            "Quel PJ a un lien avec l'un des membres du groupe rival ? Viennent-ils d'abord vers ce PJ, ou attendent-ils qu'il fasse le premier pas ?",
        },
        {
          nom: "Ce serait dommage qu'il arrive quelque chose à votre boutique",
          tag: "Action",
          texte:
            "Les PJ voient des hommes de main d'un chef du crime local racketter une boutique d'articles divers.",
          questions: "Quels ennuis cela cause-t-il si les PJ interviennent ?",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "cite-hantee",
      nom: "Cité hantée",
      palier: 2,
      type: "Exploration",
      description:
        "Une cité abandonnée, peuplée des esprits agités d'époques révolues.",
      impulsions:
        "Égarer et désorienter, rejouer des apocalypses publiques comme intimes",
      difficulte: 14,
      adversaires:
        "Fantômes (Archer spectral, Capitaine spectral, Gardien spectral), versions fantomatiques d'autres adversaires (voir « Forme fantomatique »)",
      aptitudes: [
        {
          nom: "Savoir enfoui",
          tag: "Passive",
          texte:
            "La cité a d'innombrables mystères à dévoiler. Un PJ qui cherche à en savoir plus sur la cité déchue peut faire un jet d'Instinct ou de Savoir pour apprendre des choses sur ce lieu et découvrir du butin (potentiellement hanté).\n- Succès critique : il obtient des informations précieuses et un objet utile qui s'y rapporte.\n- Succès avec Espoir : il obtient des informations précieuses.\n- Succès avec Peur : il découvre des informations vagues ou incomplètes.\n- Tout échec : il marque un Stress pour trouver une piste après une fouille exhaustive.",
          questions:
            "Quels secrets la cité renferme-t-elle ? Pourquoi tant de fantômes s'attardent-ils ici ? Quels aventuriers condamnés y ont déjà connu un sombre sort ?",
        },
        {
          nom: "Forme fantomatique",
          tag: "Passive",
          texte:
            "Les adversaires qui apparaissent ici ont une forme fantomatique. Ils ont une résistance aux dégâts physiques et peuvent marquer un Stress pour traverser des objets solides jusqu'à portée Proche.",
          questions:
            "Quelles blessures de leur forme physique révèlent la cause de leur mort ? Quel but inassouvi les retient dans le Plan mortel ?",
        },
        {
          nom: "Cul-de-sac",
          tag: "Action",
          texte:
            "Les fantômes d'une époque révolue font apparaître des scènes du passé, comme une fête de rue, un conseil municipal ou un cambriolage. Ces hantises modifient la disposition de la cité autour des PJ : elles leur bloquent le chemin derrière eux, les forcent à faire un détour ou leur présentent un défi, par exemple en les prenant pour des voleurs rivaux lors du cambriolage.",
          questions:
            "Que veulent de vous les fantômes ? De quoi avez-vous besoin d'eux ?",
        },
        {
          nom: "Et vint L'Apocalypse",
          tag: "Action",
          texte:
            "Dépensez 1 Peur pour faire surgir l'écho d'un désastre passé qui a ravagé la cité. Activez un compte à rebours de progression (5) tandis que la catastrophe se rejoue autour des PJ. Pour terminer le compte à rebours et échapper au cataclysme, les PJ doivent surmonter des menaces comme des incendies déchaînés, des civils en panique, des bâtiments qui s'effondrent ou des rues qui s'écroulent, tout en se remémorant l'histoire et en cherchant des indices pour fuir l'inévitable.",
          questions:
            "S'agit-il du désastre qui a conduit à l'abandon de la cité ? Que sait-on de ce désastre, et comment cela pourrait-il aider les PJ à s'échapper ?",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "col-de-montagne",
      nom: "Col de montagne",
      palier: 2,
      type: "Traversée",
      description:
        "Des pics rocheux qui percent les nuages, avec un sentier sinueux qui monte et redescend en de nombreux lacets.",
      impulsions:
        "Exiger un tribut glacial en vivres et en endurance, révéler un sommeil magique, ralentir le voyage",
      difficulte: 15,
      adversaires:
        "Bêtes (Ours, Aigle géant, Serpent de verre), Crâne du chaos, Minotaure Démolisseur, Chasseur redoutable",
      aptitudes: [
        {
          nom: "Symbole gravés",
          tag: "Passive",
          texte:
            "De grands signes et gravures ont été faits dans la montagne. Un PJ ayant un passé ou une Expérience pertinents y reconnaît une magie météorologique qui renforce la puissance des vents glacials. Un PJ qui réussit un jet de Savoir peut se rappeler des informations sur les sceaux, d'éventuels renseignements sur leurs créateurs et la façon de les dissiper. Si un PJ obtient un succès critique, il reconnaît que les sceaux sont d'un style créé par des enchanteurs de haute naissance et il a l'avantage à un jet pour les dissiper.",
          questions:
            "Qui a jeté cet enchantement ? Est-il à proximité ? Pourquoi voulait-il rendre le temps plus redoutable ?",
        },
        {
          nom: "Avalanche",
          tag: "Action",
          texte:
            "Dépensez 1 Peur pour sculpter la montagne d'un torrent glacé et provoquer une avalanche. Tous les PJ sur sa trajectoire doivent réussir un jet de réaction d'Agilité ou de Force, sinon ils sont renversés et emportés le long de la montagne. Un PJ qui utilise une corde, des pitons ou un autre équipement d'escalade a l'avantage à ce jet. Les cibles qui échouent sont projetées en bas de la montagne à portée Loin, subissent 2d20 dégâts physiques et doivent marquer un Stress. Les cibles qui réussissent doivent marquer un Stress.",
          questions:
            "Comment les PJ tentent-ils de résister à l'avalanche ? Quelle approche adoptent-ils pour éviter d'être ensevelis ou de dévaler la montagne ?",
        },
        {
          nom: "Nid de rapaces",
          tag: "Réaction",
          texte:
            "Lorsque les PJ pénètrent sur le territoire de chasse des rapaces, deux Aigles géants apparaissent à portée Très loin d'un PJ choisi, voyant dans les PJ des proies probables.",
          questions:
            "Depuis combien de temps les aigles n'ont-ils pas trouvé de proie ? Ont-ils des œufs dans leur nid, ou des petits sans plumes ?",
        },
        {
          nom: "Vents glacials",
          tag: "Réaction",
          texte:
            "Compte à rebours (Boucle 4). Lorsque les PJ entrent dans le col, activez le compte à rebours. Lorsqu'il se déclenche, tous les personnages qui traversent le col doivent réussir un jet de réaction de Force, sinon ils marquent un Stress. Un PJ portant des vêtements adaptés au froid extrême a l'avantage à ces jets.",
          questions:
            "Quelles parties du corps des PJ s'engourdissent en premier ? Comment essaient-ils de se réchauffer tout en continuant d'avancer ?",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "rituel-du-culte",
      nom: "Rituel du culte",
      palier: 2,
      type: "Événement",
      description:
        "Un culte déchu se rassemble autour d'un sceau des dieux vaincus et d'un bûcher qui brûle d'une lueur verdâtre et maladive.",
      impulsions:
        "Profaner la terre, unir le Royaume Mortel aux Cercles d'en inférieur",
      difficulte: 14,
      adversaires:
        "Culte des Déchus (Adepte du culte, Initié du culte, Gardien des secrets)",
      aptitudes: [
        {
          nom: "Terre profanée",
          tag: "Passive",
          texte:
            "Les cultistes ont consacré ce lieu aux dieux Déchus, et leur influence impie s'y infiltre. Réduisez le dé d'Espoir des PJ à un d10 tant qu'ils se trouvent dans cet environnement. La profanation peut être levée par un compte à rebours de progression (6).",
          questions:
            "Comment les PJ remarquent-ils d'abord que quelque chose cloche ici ? Quelles peurs refont surface tandis que l'espoir est tenu à distance ?",
        },
        {
          nom: "Puissance blasphématoire",
          tag: "Action",
          texte:
            "Une partie de la puissance du rituel est détournée vers un membre du culte pour repousser les intrus. Choisissez un adversaire pour qu'il soit Imprégné d'une terrible magie jusqu'à la fin de la scène ou jusqu'à sa défaite. Un adversaire Imprégné prend immédiatement le devant de la scène et obtient l'un des avantages suivants, ou les trois si vous dépensez 1 Peur :\n- Il a l'avantage à toutes ses attaques.\n- Il inflige 1d10 dégâts supplémentaires sur une attaque réussie.\n- Il obtient l'aptitude suivante : Implacable (2) - Passive : cet adversaire peut passer sous les projecteurs plusieurs fois par tour du MJ. Dépensez de la Peur comme d'habitude pour lui donner le devant de la scène.",
          questions:
            "Comment l'ennemi change-t-il d'apparence ? Quelles peurs ses coups font-ils remonter à la surface ?",
        },
        {
          nom: "L'invocation",
          tag: "Réaction",
          texte:
            "Compte à rebours (6). Lorsque les PJ entrent dans la scène ou que le culte commence le rituel pour invoquer un démon, activez le compte à rebours. Désignez un adversaire pour mener le rituel. Le compte à rebours diminue chaque fois qu'un PJ obtient un résultat avec Peur. Lorsqu'il se déclenche, invoquez un Démon mineur à portée Très proche du meneur du rituel. Si le meneur est vaincu, le compte à rebours prend fin sans effet, car le rituel échoue.",
          questions:
            "Que fera le culte de ce démon tenu en laisse s'il réussit ? Que tentera-t-il d'invoquer ensuite ?",
        },
        {
          nom: "Achever le rituel",
          tag: "Réaction",
          texte:
            "Si le meneur du rituel est visé par une attaque ou un sort, un allié à portée Très proche de lui peut marquer un Stress pour être visé à sa place par cette attaque ou ce sort.",
          questions:
            "Que ressent-on en voyant une telle dévotion tournée vers la quête de la peur et de la domination ?",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "temple-sacre",
      nom: "Temple sacré",
      palier: 2,
      type: "Social",
      description:
        "Un temple animé mais bien entretenu, qui dispense des soins et accueille des offices réguliers, sous la direction d'un prêtre ou d'un séraphin.",
      impulsions:
        "Relier le Royaume Mortel aux Sanctuaires d'en Haut, manifester la puissance du divin, apporter aide et réconfort aux fidèles",
      difficulte: 13,
      adversaires: "Gardes (Garde archer, Garde à épéiste, Chef de la garde)",
      aptitudes: [
        {
          nom: "Un lieu de guérison",
          tag: "Passive",
          texte:
            "Un PJ qui se repose dans le Temple sacré efface automatiquement toutes ses Blessures.",
          questions:
            "Quelle odeur a l'encens ? Quels chants les acolytes entonnent-ils ?",
        },
        {
          nom: "Conseil divin",
          tag: "Passive",
          texte:
            "Un PJ qui prie une divinité dans le Temple sacré peut faire un jet d'Instinct pour recevoir des réponses. Si le dieu qu'il implore n'est pas le bienvenu dans ce temple, ce jet est fait avec désavantage.\n- Succès critique : le PJ obtient une information claire. De plus, il gagne 1d4 Espoir, qui peut être réparti entre les membres du groupe s'ils partagent la vision et les conseils reçus.\n- Succès avec Espoir : le PJ reçoit une information claire.\n- Succès avec Peur : le PJ reçoit de brefs éclairs de perspicacité et une impression émotionnelle qui lui transmet une réponse.\n- Tout échec : le PJ ne reçoit que des éclairs vagues. Il peut marquer un Stress pour recevoir une image claire, sans contexte.",
          questions:
            "Que ressentez-vous lorsque cette vision vous touche ? Quel sentiment persiste après que les images se sont dissipées ?",
        },
        {
          nom: "Espoir Continu",
          tag: "Réaction",
          texte:
            "Une fois par scène, chaque PJ peut marquer un Stress pour transformer un résultat avec Peur en résultat avec Espoir.",
          questions:
            "Quelles émotions ou quels souvenirs associez-vous à ces moments où la peur vous étreint ?",
        },
        {
          nom: "Censure divine",
          tag: "Réaction",
          texte:
            "Lorsque les PJ ont commis une intrusion, un blasphème ou une offense envers le clergé, vous pouvez dépenser 1 Peur pour invoquer un Haut Séraphin et 1d4 Gardes à lame à portée Proche du prêtre principal afin de faire respecter sa volonté.",
          questions:
            "Quels symboles ou icônes portent-ils, signalant qu'ils sont les agents consacrés de la divinité ? Qui dirige le groupe, et qu'est-ce qui l'a mené à cette vocation ?",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "bataille-rangee",
      nom: "Bataille rangée",
      palier: 3,
      type: "Événement",
      description:
        "Un combat massif entre deux grands groupes de combattants armés.",
      impulsions:
        "S'emparer de gens, de terres et de richesses, verser le sang par cupidité et pour la gloire",
      difficulte: 17,
      adversaires:
        "Mercenaires (Mercenaire, Persécuteur, Lamesort, Maître d'armes), Forces nobles (Escadron d'archers, Conscrit, Soldat d'élite, Chevalier du royaume)",
      aptitudes: [
        {
          nom: "Perdu dans une mer d’acier",
          tag: "Passive",
          texte:
            "Traverser un champ de bataille en plein combat est extrêmement dangereux. Un PJ doit réussir un jet d'Agilité pour se déplacer, et ne peut aller que jusqu'à portée Proche en cas de succès. Si un adversaire est à portée de Mêlée, il doit marquer un Stress pour faire un jet d'Agilité afin de se déplacer.",
          questions:
            "Les combattants vous prennent-ils pour l'ennemi ou pour des intrus ? Pouvez-vous distinguer l'ami de l'ennemi dans la mêlée ?",
        },
        {
          nom: "Raser et piller",
          tag: "Action",
          texte:
            "La force assaillante fait monter les enchères en allumant un incendie, en volant un bien précieux, en enlevant une personne importante ou en massacrant la population.",
          questions:
            "Qu'y a-t-il de précieux ici ? Qui est le plus vulnérable ?",
        },
        {
          nom: "Magie de guerre",
          tag: "Action",
          texte:
            "Dépensez 1 Peur : un mage de l'un des camps lance une magie destructrice à grande échelle. Choisissez un point du champ de bataille à portée Très loin du mage. Toutes les cibles à portée Proche de ce point doivent faire un jet de réaction d'Agilité. Celles qui échouent subissent 3d12+8 dégâts magiques et doivent marquer un Stress.",
          questions:
            "Quelle forme prend l'attaque : boule de feu, pluie d'acide, tempête de lames ? Quel objectif tactique cette attaque vise-t-elle, et que se passe-t-il ensuite ?",
        },
        {
          nom: "Des Renforts !",
          tag: "Action",
          texte:
            "Invoquez un Chevalier du royaume, un nombre de Sbires de palier 3 égal au nombre de PJ et deux adversaires de votre choix, à portée Loin d'un PJ choisi, en guise de renforts. Le Chevalier du royaume prend immédiatement le devant de la scène.",
          questions:
            "Qui visent-ils en premier ? Quelle formation adoptent-ils ?",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "coeur-brulant-de-la-foret",
      nom: "Cœur brûlant de la forêt",
      palier: 3,
      type: "Exploration",
      description:
        "Une épaisse cendre indigo emplit l'air autour d'un arbre gigantesque couvert de mousse, qui brûle éternellement de flammes d'un bleu maladif.",
      impulsions:
        "Battre un rythme étrange que tous suivent, corrompre les bois",
      difficulte: 16,
      adversaires:
        "Bêtes (Ours, Serpent de verre), Élémentaires (Étincelle élémentaire), Défenseurs de la nature (Dryade, Tréant chêne, Chevalier cerf)",
      aptitudes: [
        {
          nom: "Foyer de magie du Chaos",
          tag: "Passive",
          texte:
            "Lorsqu'un PJ fait un jet d'incantation, il doit lancer deux dés de Peur et garder le résultat le plus élevé.",
          questions:
            "Que ressent-on à pratiquer la magie dans ce lieu touché par le chaos ? Que craignez-vous qu'il arrive si vous perdez le contrôle du sort ?",
        },
        {
          nom: "La flamme indigo",
          tag: "Passive",
          texte:
            "Les PJ qui s'approchent de l'arbre central peuvent faire un jet de Savoir pour tenter d'identifier la magie qui a consumé cet environnement.\n- Sur un succès : ils apprennent trois des détails ci-dessous. Sur un succès avec Peur, ils en apprennent deux.\n- Sur un échec : ils peuvent marquer un Stress pour en apprendre un et obtenir l'avantage au prochain jet d'action pour enquêter sur cet environnement.\n- Détails : il s'agit du résultat d'une magie Déchue. La corruption se propage par la mousse cendreuse. Elle ne peut être purifiée que par un rituel de magie de la nature accompagné d'un compte à rebours de progression (8).",
          questions:
            "Quel culte déchu a corrompu ces bois ? Qu'a-t-il déjà fait du bois et de la sève maudits de cet arbre ?",
        },
        {
          nom: "Ronces",
          tag: "Action",
          texte:
            "Des lianes vivantes, hérissées d'épines, jaillissent des sous-bois pour piéger les PJ. Une cible doit réussir un jet de réaction d'Agilité, sinon elle devient Entravée et Vulnérable jusqu'à ce qu'elle se libère, ce qui efface les deux états, grâce à un jet de Finesse ou de Force réussi ou en infligeant 10 dégâts aux lianes. Lorsque la cible fait un jet pour s'échapper, elle subit 1d8+4 dégâts physiques et perd 1 Espoir.",
          questions:
            "Quels souvenirs douloureux les lianes font-elles remonter en perçant la chair ?",
        },
        {
          nom: "Manifestations de charbon",
          tag: "Action",
          texte:
            "Des animaux déformés, enveloppés de flammes indigo, déferlent sur un point de votre choix. Toutes les cibles à portée Proche de ce point doivent faire un jet de réaction d'Agilité. Celles qui échouent subissent 3d12+3 dégâts physiques. Celles qui réussissent subissent la moitié des dégâts.",
          questions:
            "S'agit-il de vrais animaux consumés par la flamme, ou de simples constructions de la magie corruptrice ?",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "siege-du-chateau",
      nom: "Siège du château",
      palier: 3,
      type: "Événement",
      description:
        "Un siège en cours, où une force assaillante se bat pour pénétrer dans un château fortifié.",
      impulsions:
        "Saigner la volonté de se battre, percer les murs, faire monter la tension",
      difficulte: 17,
      adversaires:
        "Mercenaires (Persécuteur, Lamesort, Lamesort, Maître d'armes), Forces nobles (Escadron d'archers, Conscrit, Soldat d'élite, Chevalier du royaume)",
      aptitudes: [
        {
          nom: "Entrée secrète",
          tag: "Passive",
          texte:
            "Un PJ peut trouver ou se rappeler un passage secret menant au château en réussissant un jet d'Instinct ou de Savoir.",
          questions:
            "Comment entrent-ils sans révéler le passage aux assaillants ? Des défenseurs surveillent-ils ce passage ?",
        },
        {
          nom: "Machines de siège (changement d'environnement)",
          tag: "Action",
          texte:
            "Compte à rebours de conséquence (5). La force assaillante déploie des machines de siège pour tenter de raser les fortifications des défenseurs. Activez le compte à rebours au début du siège (pour un siège prolongé, faites-en plutôt un compte à rebours à long terme). Lorsqu'il se déclenche, les fortifications des défenseurs sont percées et les assaillants s'engouffrent. Vous gagnez 2 Peur, puis passez à l'environnement Bataille rangée et lui donnez le devant de la scène.",
          questions:
            "Quelles machines de siège sont déployées ? Sont-elles magiques, ordinaires ou un mélange des deux ? Quelles défenses les personnages doivent-ils surmonter pour prendre le château d'assaut ?",
        },
        {
          nom: "Des Renforts !",
          tag: "Action",
          texte:
            "Invoquez un Chevalier du royaume, un nombre de Sbires de palier 3 égal au nombre de PJ et deux adversaires de votre choix, à portée Loin d'un PJ choisi, en guise de renforts. Le Chevalier du royaume prend immédiatement le devant de la scène.",
          questions:
            "Qui visent-ils en premier ? Quelle formation adoptent-ils ?",
        },
        {
          nom: "Dégâts collatéraux",
          tag: "Réaction",
          texte:
            "Lorsqu'un adversaire est vaincu, vous pouvez dépenser 1 Peur pour qu'un tir perdu d'une machine de siège frappe un point du champ de bataille. Toutes les cibles à portée Très proche de ce point doivent faire un jet de réaction d'Agilité.\n- Les cibles qui échouent subissent 3d8+3 dégâts physiques ou magiques et doivent marquer un Stress.\n- Les cibles qui réussissent doivent marquer un Stress.",
          questions:
            "Quels débris l'attaque disperse-t-elle ? Qu'est-ce que le coup a brisé qui ne pourra pas être facilement réparé ?",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "cour-imperiale",
      nom: "Cour impériale",
      palier: 4,
      type: "Social",
      description:
        "Le somptueux manoir d'un puissant empire, luxueusement décoré de trésors volés.",
      impulsions:
        "Justifier et perpétuer la domination impériale, séduire les rivaux par des promesses de pouvoir et de confort",
      difficulte: 20,
      adversaires:
        "Garde à épéiste, Courtisane, Chevalier du royaume, Monarque, Espion",
      aptitudes: [
        {
          nom: "Tous les chemins mènent ici",
          tag: "Passive",
          texte:
            "Dans la Cour impériale, un PJ a le désavantage aux jets de Présence faits pour accomplir des actions qui ne cadrent pas avec le mode de vie impérial ou qui ne soutiennent pas la domination de l'empire.",
          questions:
            "Comment l'usage de la langue rend-il difficile ne serait-ce que d'évoquer d'autres façons de vivre ? Quels avantages évidents liés à la loyauté créent une friction quand vous tentez de parler d'alternatives ?",
        },
        {
          nom: "Vassaux rivaux",
          tag: "Passive",
          texte:
            "Les PJ peuvent trouver à la cour des sujets, des vassaux et des solliciteurs de l'empire, chacun rivalisant pour obtenir des faveurs, cherchant à se rapprocher du pouvoir, échangeant des services contre de la loyauté et s'élevant au-dessus des autres. Certains peuvent être désespérés de saper leurs rivaux, tandis que d'autres peuvent même être ouverts à des discussions frôlant la sédition.",
          questions:
            "Que leur rapporte la vassalité, et que leur a-t-elle coûté ? Quelle exploitation les pousse à envisager de s'opposer à l'imparable ?",
        },
        {
          nom: "La gravité de l'empire",
          tag: "Action",
          texte:
            "Dépensez 1 Peur pour offrir à un PJ une occasion en or ou une proposition qui satisferait un objectif majeur, en échange de son obéissance ou de son soutien à l'empire. La cible doit faire un jet de réaction de Présence. Sur un échec, elle doit marquer tout son Stress ou accepter l'offre. Si elle a déjà marqué tout son Stress, elle doit réduire sa jauge de Stress de 1d4. Sur un succès, elle doit marquer 1d4 Stress, éprouvée par la tentation.",
          questions:
            "Que veulent si désespérément les PJ qu'ils pourraient envisager de se rallier à ce pouvoir impitoyable ? Comment les agents impériaux ont-ils appris les plus grands désirs du PJ ?",
        },
        {
          nom: "Décret impérial",
          tag: "Action",
          texte:
            "Dépensez 1 Peur pour faire diminuer de 1d4 un compte à rebours à long terme lié au programme de l'empire. Si cela le déclenche, une proclamation liée à ce programme est annoncée à la cour tandis que le plan est exécuté.",
          questions:
            "Quelle démonstration de puissance ou quel transfert de richesses a été nécessaire pour accélérer ce plan ? Quelles vies ont été bouleversées pour que cela se produise ?",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "ossuaire-du-necromancien",
      nom: "Ossuaire du nécromancien",
      palier: 4,
      type: "Exploration",
      description:
        "Une crypte poussiéreuse avec une bibliothèque, des couloirs tortueux et d'abondants sarcophages, éclaboussée du sang d'envahisseurs malchanceux.",
      impulsions:
        "Déconcerter les intrus, s'enfoncer dans des secrets qu'il vaudrait mieux laisser enfouis, manifester la non-vie, déchaîner un raz-de-marée de morts-vivants",
      difficulte: 19,
      adversaires:
        "Cortège de l'archinécromancien (Zombie perfectionné, Légion de zombies)",
      aptitudes: [
        {
          nom: "Pas de place pour les vivants",
          tag: "Passive",
          texte:
            "Une aptitude ou une action qui efface des Blessures exige de dépenser 1 Espoir. Si elle coûte déjà de l'Espoir, un PJ doit dépenser 1 Espoir supplémentaire.",
          questions:
            "Que ressent-on à essayer de guérir dans un lieu aussi opposé à la vie ?",
        },
        {
          nom: "Des siècles de connaissance",
          tag: "Passive",
          texte:
            "Un PJ peut fouiller la bibliothèque et le laboratoire et faire un jet de Savoir pour apprendre des informations sur les arcanes, l'histoire locale et les plans du Nécromancien.",
          questions:
            "Quels sont les titres des tomes ? Sur quel projet le nécromancien travaille-t-il, et que révèle-t-il de ses plans ?",
        },
        {
          nom: "Explosion squelettique",
          tag: "Action",
          texte:
            "Toutes les cibles à portée Proche d'un point de votre choix dans cet environnement doivent réussir un jet de réaction d'Agilité, sinon elles subissent 4d8+8 dégâts physiques causés par des éclats d'os, tandis qu'une partie de l'ossuaire explose autour d'elles.",
          questions:
            "Quelle ancienne architecture squelettique est détruite ? Quels os se logent dans votre armure ?",
        },
        {
          nom: "Aura de mort",
          tag: "Action",
          texte:
            "Une fois par scène, lancez un d4. Chaque mort-vivant à portée Loin du Nécromancien peut effacer un nombre de Blessures et de Stress égal au résultat. Le mort-vivant choisit comment répartir ce total entre Blessures et Stress.",
          questions:
            "Comment ce pouvoir se manifeste-t-il ? Les morts-vivants paraissent-ils plus vivants ou, paradoxalement, plus décomposés mais plus vigoureux ?",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "royaume-du-chaotique",
      nom: "Royaume du Chaotique",
      palier: 4,
      type: "Traversée",
      description:
        "Un espace d'un autre monde où les lois de la réalité sont instables et dangereuses.",
      impulsions:
        "Anéantir la certitude, consumer la puissance, défier la logique",
      difficulte: 20,
      adversaires:
        "Monstruosités des Royaumes extérieurs (Abomination, Corrupteur, Serviteur)",
      aptitudes: [
        {
          nom: "Architecture impossible",
          tag: "Passive",
          texte:
            "Le haut est le bas, le bas est la droite, la droite est un escalier. La gravité et l'orientation elles-mêmes sont en flux, et toute tentative de se déplacer dans ce royaume est une odyssée en soi, qui exige un compte à rebours de progression (8). Sur un échec, un PJ doit marquer un Stress en plus des autres conséquences du jet.",
          questions:
            "Que ressent-on à se déplacer dans un espace aussi étranger au Royaume Mortel ? Sur quel repère ou quel point vous fixez-vous pour garder l'équilibre ? Quels étranges repères traversez-vous au fil de votre voyage ?",
        },
        {
          nom: "Cet endroit vous privera de tout ce que vous êtes",
          tag: "Action",
          texte:
            "Compte à rebours (Boucle 14). Activez le compte à rebours. Lorsqu'il se déclenche, tous les PJ doivent réussir un jet de réaction de Présence, sinon leur trait le plus élevé est temporairement réduit de 1d4, à moins qu'ils ne marquent un nombre de Stress égal à sa valeur. Les points de trait perdus sont regagnés si le PJ obtient un succès critique ou s'échappe du Royaume du Chaos.",
          questions:
            "Comment cet endroit tente-t-il de vous voler ce qui fait de vous une légende ? Que ressent-on lorsque ce pouvoir vous est arraché ?",
        },
        {
          nom: "Défaire",
          tag: "Action",
          texte:
            "Sur un échec, ils subissent 4d10 dégâts magiques directs. Sur un succès, ils doivent marquer un Stress.",
          questions:
            "Quel aperçu d'autres mondes entrevoyez-vous pendant que cet endroit tente de vous défaire ? Quelle facette essentielle de votre personnalité cet anéantissement tente-t-il d'effacer ?",
        },
        {
          nom: "Prédateurs des Royaumes extérieurs",
          tag: "Action",
          texte:
            "Dépensez 1 Peur pour invoquer une Abomination des Royaumes extérieurs, un Corrupteur des Royaumes extérieurs et 2d6 Asservis des Royaumes extérieurs, qui apparaissent à portée Proche d'un PJ choisi, défiant la logique et la causalité. Donnez immédiatement le devant de la scène à l'un de ces adversaires ; vous pouvez dépenser 1 Peur supplémentaire pour réussir automatiquement l'attaque standard de cet adversaire.",
          questions:
            "Quels vestiges à demi dévorés de l'âme brisée ces monstruosités rejettent-elles en poursuivant la chair vivante ? Quels reflets déchiquetés de leur ancienne humanité entrevoyez-vous entre deux instants d'une malveillance inextinguible ?",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "usurpation-divine",
      nom: "Usurpation divine",
      palier: 4,
      type: "Événement",
      description:
        "Un rituel colossal conçu pour forcer les portes des Sanctuaires d'en Haut et détrôner les Nouveaux Dieux eux-mêmes.",
      impulsions:
        "Accumuler la puissance, inspirer une crainte écrasante, faire taire toute contestation",
      difficulte: 20,
      adversaires:
        "Archinécromancien, Soldat choc déchues, Chasseur redoutable, Oracle funeste, Zombie perfectionné",
      aptitudes: [
        {
          nom: "Derniers préparatifs",
          tag: "Passive",
          texte:
            "Lorsque l'environnement prend le devant de la scène pour la première fois, désignez un adversaire comme l'Usurpateur cherchant à renverser les dieux. Activez un compte à rebours à long terme (8) tandis que l'Usurpateur rassemble ce dont il a besoin pour mener le rituel. Lorsqu'il se déclenche, donnez le devant de la scène à cet environnement pour utiliser l'aptitude « Début de la fin ». Tant que cet environnement reste en jeu, vous pouvez détenir jusqu'à 15 Peur.",
          questions:
            "Que manque-t-il encore à l'Usurpateur : le cœur d'un Haut Séraphin ? Les dernières notes d'une ancienne vignette ? La loyauté de deux ennemis jurés ? Les larmes de chagrin d'une âme pure ?",
        },
        {
          nom: "Bénédiction divine",
          tag: "Passive",
          texte:
            "Lorsqu'un PJ obtient un succès critique, il peut dépenser 2 Espoir pour recharger une capacité normalement limitée en utilisations (comme une fois par repos ou une fois par session).",
          questions:
            "Quel dieu vous favorise alors que vous luttez contre cette usurpation ? Comment votre puissance renouvelée reflète-t-elle son influence ?",
        },
        {
          nom: "Abondance de profanaeurs",
          tag: "Action",
          texte:
            "Dépensez 2 Peur pour invoquer 1d4+2 Troupes de choc déchues, qui apparaissent à portée Proche de l'Usurpateur pour l'assister dans son siège divin. Donnez immédiatement le devant de la scène aux Troupes de choc pour utiliser une action « Attaque de groupe ».",
          questions:
            "Quel Haut Déchu ces troupes servent-elles ? De la chair de quel dieu veulent-elles se repaître ?",
        },
        {
          nom: "Tueur de dieux",
          tag: "Action",
          texte:
            "Si le compte à rebours du Siège divin (voir « Début de la fin ») s'est déclenché, vous pouvez dépenser 3 Peur pour décrire l'Usurpateur tuant l'un des dieux des Sanctuaires d'en Haut, se repaissant de sa puissance et gagnant en force. L'Usurpateur efface 2 Blessures. Augmentez sa Difficulté, ses dégâts ou son modificateur d'attaque, ou donnez-lui une nouvelle aptitude issue du dieu abattu.",
          questions:
            "Quel dieu trouve sa fin ? Quelles sont ses dernières paroles ? Comment le nouveau pouvoir volé de l'Usurpateur se manifeste-t-il ?",
        },
      ],
      source: "Livre de règle (2026)",
    },
    {
      id: "atelier-d-alchimiste-abandonne",
      nom: "Atelier d'alchimiste abandonné ",
      palier: 1,
      type: "Exploration",
      description:
        "Un laboratoire alimenté par la foudre, construit par un scientifique en quête du secret de l'immortalité.",
      impulsions:
        "Abattre la barrière entre la vie et la mort, attirer la foudre du ciel, pousser les machines au-delà de leurs limites",
      difficulte: 11,
      adversaires:
        "Vestiges d’expériences (Créature artificielle, Élémentaire de feu mineur, Zombi mastodonte rapiécé, Nuée de rats)",
      aptitudes: [
        {
          nom: "Cabinet de curiosités",
          tag: "Passive",
          texte:
            "Les étagères, les placards et les tables de l’atelier sont encombrés d’objets macabres, notamment des parties de corps conservées dans des bocaux remplis de formol et des instruments chirurgicaux ensanglantés. Une fois par scène, un PJ peut effectuer un jet d’Instinct pour tenter de repérer quelque chose d’utile au milieu du chaos.",
          questions:
            "Qu’est-ce que l’alchimiste étudiait ? Quelle odeur vous assaille lorsque vous fouillez ses affaires ?",
        },
        {
          nom: "Étrange machine",
          tag: "Passive",
          texte:
            "L’atelier abrite de nombreux instruments scientifiques insolites et les divers éléments d’une étrange machine. Un PJ peut effectuer un jet de Savoir pour comprendre comment elle fonctionne. Sur un succès, il parvient à la faire fonctionner. En cas d’échec, il casse quelque chose et subit 1d8+4 dégâts magiques directs à cause du choc électrique et des produits chimiques dont il est aspergé.",
          questions:
            "Quelle est la fonction de cette machine ? Que mesurent ces instruments ?",
        },
        {
          nom: "C’est vivant !",
          tag: "Action",
          texte:
            "Compte à rebours de conséquence (6). Un orage se prépare, menaçant de faire s’abattre la foudre sur le paratonnerre installé au sommet de l’atelier. Activez le compte à rebours et décrivez comment la puissance de l’orage croît en intensité chaque fois que le compte à rebours diminue lorsqu’un PJ effectue un jet d’action. Quand il arrive à terme, la foudre s’abat sur le paratonnerre et provoque une surcharge des machines de l’atelier, qui explosent après avoir redonné vie à l’un des projets abandonnés de l’alchimiste. Chaque cible à Courte portée de la machine doit réussir un jet de réaction d’Agilité ou subir 1d10 dégâts magiques. Invoquez une Expérience ratée dans l’atelier et gagnez une Peur pour chaque PJ à Très courte portée de la chose.",
          questions:
            "Que tentait d’accomplir l’alchimiste avec cette expérience ? Où a-t-il trouvé les matériaux nécessaires ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "cimetiere-maudit",
      nom: "Cimetière maudit",
      palier: 1,
      type: "Exploration",
      description:
        "Un cimetière tentaculaire, parsemé de pierres tombales délabrées, d’arbres tordus hantés par les morts et de cryptes envahies par la mousse et le lierre.",
      impulsions:
        "les attirer avec la promesse d’un trésor enfoui dans un tombeau, les enterrer six pieds sous terre, les étouffer dans le brouillard, libérer les morts qui ne trouvent pas le repos",
      difficulte: 11,
      adversaires:
        "Esprits corrompus (Défenseur enraciné, Apparition), Mort-vivant (Guerrier squelette, Meute de zombis, Zombi mastodonte rapiécé) ",
      aptitudes: [
        {
          nom: "De la place pour un de plus",
          tag: "Passive",
          texte:
            "Si un PJ coche son dernier PB au cimetière, il se transforme en Ectoplasme au lieu d’effectuer un acte de mort. Tant qu’il est un Ectoplasme, un PJ peut communiquer avec les vivants, mais ne peut pas interagir avec le monde physique ; il doit rester à Courte portée de son cadavre ou traverser le voile de la mort. Le PJ se débarrasse de cet état quand il efface un PB.",
          questions:
            "Quelles nouvelles informations ou expériences un PJ acquiert-il en devenant un ectoplasme ? Comment le groupe peut-il réunir l’esprit et le corps du PJ ? Que se passe-t-il si le rituel ne se déroule pas comme prévu ?",
        },
        {
          nom: "Terre consacrée",
          tag: "Passive",
          texte:
            "Au centre du cimetière se trouve une chapelle qui semble intacte. En réussissant un jet d’Instinct, un PJ peut découvrir que ce bâtiment est protégé contre les habitants du cimetière. À l’intérieur, les PJ ont l’avantage aux jets d’action visant à combattre ou à repousser les esprits et les morts-vivants.",
          questions:
            "Qui a consacré ce lieu, et qu’est-il advenu de ces personnes ? Quelles reliques sacrées peut-on y trouver ?",
        },
        {
          nom: "Miasme brumeux",
          tag: "Action",
          texte:
            "Dépensez une Peur pour recouvrir une zone située à Longue portée d’un brouillard ectoplasmique qui suinte de la terre détrempée. Quand un PJ effectue un jet avec Peur quand il est dans le miasme, il coche un Stress.",
          questions:
            "Quelles horreurs les PJ aperçoivent-ils dans le brouillard ? Quelle odeur perturbante le miasme dégage-t-il ?",
        },
        {
          nom: "Les morts se relèvent",
          tag: "Action",
          texte:
            "Dépensez une Peur pour que des mains de morts-vivants jaillissent de la terre sous les pieds d’un PJ. La cible doit réussir un jet de réaction d’Agilité ou de Présence ou cocher un Stress et se retrouver temporairement Bloquée lorsque des mains l’agrippent.",
          questions:
            "Qui étaient ces gens de leur vivant ? Pourquoi ont-ils été enterrés ici ? Pourquoi ne restent-ils pas morts ?",
        },
        {
          nom: "Les morts ne meurent pas facilement",
          tag: "Réaction",
          texte:
            "Lorsqu’un adversaire coche son dernier PB, lancez un d6. Sur un résultat de 5 ou 6, l’adversaire ne coche pas son dernier PB.",
          questions:
            "Qui a ordonné à cette terre de rejeter la mort ? En quoi les morts réanimés ici sont-ils différents ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "fete-locale",
      nom: "Fête locale",
      palier: 1,
      type: "Social",
      description:
        "Les roturiers comme les nobles affluent des environs pour une semaine de festivités.",
      impulsions:
        "Mettre en valeur la culture et l’histoire locales, nouer de nouvelles relations, renforcer la communauté",
      difficulte: 11,
      adversaires:
        "Sécurité du festival (Garde épéiste, Chef de la garde), Personnalités locales (Roturier, Marchand, Noble mesquin), Vauriens en tout genre (Bandit et Laquais du Couteau sinueux)",
      aptitudes: [
        {
          nom: "Commémoration",
          tag: "Passive",
          texte:
            "Cette période de l’année marque un anniversaire important ou un événement astronomique, comme la fondation de la ville ou le solstice d’été. En réussissant un jet de Savoir, un PJ peut répondre à l’une des questions suivantes (ou à deux, s’il obtient un succès critique). En cas d’échec, il ne répond qu’à une seule question, mais vous décidez quelle partie de sa réponse est inexacte et vous gagnez une Peur.\n• Cette fête célèbre une récolte ou un produit d’exportation essentiel à l’économie locale. Qu’est-ce que c’est ?\n• Pourquoi la fête n’a-t-elle pas eu lieu l’année dernière ?\n• Cette fête est similaire à une autre qui se tient dans une région voisine. En quoi diffèrent-elles ?",
          questions:
            "Que célèbrent les habitants ? Pourquoi cette fête est-elle réputée ? Comment les PJ en ont-ils entendu parler ?",
        },
        {
          nom: "Machinations politiques",
          tag: "Passive",
          texte:
            "Alors que tout le monde est réuni au même endroit, les habitants en profitent pour apaiser les querelles, trouver de nouvelles opportunités commerciales et influencer la politique locale. Un PJ peut s’en mêler en effectuant un jet de Présence. Sur un succès, il noue des liens avec une personnalité locale susceptible de lui proposer un emploi, de lui communiquer des informations importantes ou de lui présenter des individus utiles. En cas d’échec, il coche un Stress.",
          questions:
            "Quelle nouvelle crise est au cœur de toutes les discussions ? Pourquoi cette communauté ne peut-elle pas résoudre ce problème toute seule ? Quelle récompense peut-elle offrir aux PJ en échange de leur aide ?",
        },
        {
          nom: "Que les jeux commencent !",
          tag: "Action",
          texte:
            "L’un des événements phares de la fête est une compétition sportive ou une série de jeux. Si un ou plusieurs PJ y participent, faites-leur affronter des rivaux. Pour l’emporter, les PJ doivent achever un compte à rebours de progression (5) afin de gagner des épreuves ou de marquer des points avant que leurs rivaux ne terminent un compte à rebours de conséquences (5).",
          questions:
            "Quelles compétences ou quels dons ce concours permet-il de mettre en valeur ? Que remporte le vainqueur ? Pourquoi ni les PJ ni leurs rivaux, ne peuvent se permettre de perdre ?",
        },
        {
          nom: "Légende locale",
          tag: "Action",
          texte:
            "Le festival culmine avec l’arrivée d’un personnage issu du folklore local qui accomplit des tâches particulières pour la communauté, comme distribuer des friandises aux enfants, taquiner la noblesse ou bénir les récoltes de l’année suivante. Si les PJ font preuve de la déférence et du respect qui lui sont dus, ils reçoivent une bénédiction appropriée, telle qu’une prophétie énigmatique ou une babiole magique, et gagnent 1d4 Espoir qu’ils se répartissent entre eux. S’ils insultent la personnalité, ils subissent 1d6+2 dégâts magiques, car celle-ci les maudit, et vous gagnez une Peur.",
          questions:
            "S’agit-il d’un être unique ou d’un rôle transmis de génération en génération ? A-t-il un aspect particulier ? D’où lui vient le pouvoir d’accorder des faveurs et d’infliger des malédictions ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "grand-festin",
      nom: "Grand festin",
      palier: 1,
      type: "Social",
      description:
        "Une fête pour toute la communauté avec beaucoup trop d’alcool, de nourriture et de divertissements.",
      impulsions:
        "rassembler tout le monde, célébrer un événement mémorable, encourager l’exubérance festive",
      difficulte: 11,
      adversaires:
        "Apprenti assassin, Garde, Marchand, Noble mesquin, Mercenaire, Espion",
      aptitudes: [
        {
          nom: "Bavardages et amitiés rapides",
          tag: "Passive",
          texte:
            "Tout le monde est là pour passer un bon moment. Les PJ ont l’avantage lors des jets de Présence pour nouer des contacts avec les autres festoyeurs",
          questions:
            "Quelle est la raison de cette fête ? Où se déroule-t-elle ? Qui paie pour cette fête ?",
        },
        {
          nom: "Divertissements de la soirée",
          tag: "Action",
          texte:
            "L’hôte du banquet donne le coup d’envoi des divertissements de la soirée. Chaque PJ peut effectuer un jet d’action pour initier un spectacle, une compétition ou toute autre distraction ludique. Un PJ qui réussit devient un Invité d’honneur. Jusqu’à la fin du festin, un Invité d’honneur peut réclamer un présent à l’hôte, puis effacer cet état.",
          questions:
            "Qu’est-ce que l’hôte souhaite voir ou entendre par-dessus tout ? Que peut-il offrir aux PJ en échange ?",
        },
        {
          nom: "Il y en a toujours un...",
          tag: "Action",
          texte:
            "Dépensez une Peur pour Piéger un PJ dans une conversation avec la personne la plus désagréable de la fête jusqu’à ce qu’il réussisse un jet d’action pour échapper à ce trou noir social. Tant qu’il est Piégé, un PJ ne peut effectuer de jets d’action sauf pour tenter de se débarrasser de cet état. Quand un PJ Piégé rate un jet d’action, il coche un Stress.",
          questions:
            "Qu’est-ce qui rend cet individu si déplaisant ? Qu’est-ce qui tient à cœur au PJ et que cet individu minimise ou rejette sans cesse ? De quelle chose ennuyeuse ou pénible cet individu n’arrête-t-il pas de parler ?",
        },
        {
          nom: "Dernière tournée",
          tag: "Réaction",
          texte:
            "Après une longue nuit, les festoyeurs commencent à se disperser. À la fin du festin, tous les PJ ayant pris part aux festivités effacent tout leur Stress et gagnent un Espoir. De plus, chaque Invité d’honneur efface tous ses PB et gagne un Espoir supplémentaire, puis efface cet état. Chaque PJ qui a trop bu doit réussir un jet de réaction de Force, sous peine d’avoir la Gueule de bois jusqu’à son prochain repos. Un PJ qui a la Gueule de bois subit un malus de −1 à ses jets d’action.",
          questions:
            "Quelles histoires farfelues les PJ se racontent-ils les uns aux autres en quittant la fête ? Qui les PJ voient-ils en train de flirter de manière inattendue juste après ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "marais-corrompu",
      nom: "Marais corrompu",
      palier: 1,
      type: "Traversée",
      description:
        "Une étendue insalubre d’eau vaseuse, de créatures toxiques et de pourriture.",
      impulsions:
        "corrompre, accentuer la putréfaction, révéler ce qui est perverti et contre nature, écœurer",
      difficulte: 11,
      adversaires:
        "n’importe quel mort-vivant (Squelette, Zombi, Gardien spectral), Rat géant, Viscosité verte, Ronces enchevêtrées",
      aptitudes: [
        {
          nom: "Maladie du marais",
          tag: "Passive",
          texte:
            "À la fin d'un repos long, chaque PJ doit réussir un jet de réaction de Force ou gagner un dé de Maladie d4, en commençant avec la valeur 1 face visible. Si un PJ rate ce jet et a déjà un dé de Maladie, il augmente la valeur de 1, jusqu'à un maximum de 4. Un PJ ayant un dé de Maladie subit un malus à ses jets d'action égal à sa valeur. Quand un PJ ayant un dé de Maladie devrait effacer un PB, il peut à la place diminuer la valeur de son dé de Maladie de 1. Quand la valeur du dé tomberait à 0, retirez-le.",
          questions:
            "Le marais grouille-t-il de vie, est-il rempli de décomposition, ou les deux ? Quelle force a flétri ce marais, et quels signes de ses origines subsistent ?",
        },
        {
          nom: "Lumières dansantes",
          tag: "Action",
          texte:
            "Dépensez une Peur pour recouvrir de pollen toxique une zone située à Longue portée. Chaque cible dans cette zone doit réussir un jet de réaction de Force ou d’Instinct ou subir 1d6+3 dégâts magiques et être Vulnérable jusqu’à la fin de la scène.",
          questions:
            "Comment pouvez-vous savoir que les plantes qui émettent ce pollen sont carnivores ? Quels cauchemars ou paysages oniriques l’odeur du pollen suscite-t-elle ?",
        },
        {
          nom: "Fange marécageuse",
          tag: "passive",
          texte:
            "Lorsqu’un PJ se déplace dans le cadre d’une action, il ne peut le faire que jusqu’à Très courte portée. Les jets d’action pour se déplacer plus loin qu’à Très courte portée ont un désavantage. Avant de faire son jet, un PJ peut cocher un Stress pour ne pas subir ce désavantage.",
          questions:
            "Quelles créatures, vivantes ou non, se cachent sous la surface trouble de l’eau ? Où et comment les PJ peuvent-ils échapper un moment à cette eau nauséabonde ?",
        },
        {
          nom: "Lumières dansantes",
          tag: "Action",
          texte:
            "Au début d’un repos, vous pouvezdépenser une Peur pour que des orbes flottants ensorcellent un PJ épuisé et l’entraînent plus profondément dans le marais. Un autre PJ peut utiliser un acte de pause afin d’effectuer un jet d’action pour le retrouver. En cas de succès, les deux PJ reviennent au campement et peuvent choisir leurs actes de pause normalement. En cas d’échec, ou si personne ne part à sa recherche, le PJ perdu revient quelques heures plus tard, couvert de boue et pire encore, et ne peut pas choisir d’actes de pause avant son prochain repos.",
          questions:
            "Qu’est-ce que le PJ égaré a vu dans ces lumières qui l’ont attiré vers les ténèbres ? Quels autres aperçus d’une beauté surprenante les PJ vont-ils découvrir ici ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "mine-abandonnee",
      nom: "Mine abandonnée",
      palier: 1,
      type: "Traversée",
      description:
        "Un dédale sinueux de tunnels abandonnés, creusés dans la roche par une société minière vouée à disparaître.",
      impulsions:
        "empoisonner le groupe avec des gaz mortels, provoquer des secousses et des effondrements, diviser le groupe, le faire s’égarer",
      difficulte: 11,
      adversaires:
        "Araignées tramesombres (Rampant tramesombre, Fileur tramesombre, Nuée de tramesombres), Fantômes de mineurs (Poltergeist, Feux follets)",
      aptitudes: [
        {
          nom: "Obscurité totale",
          tag: "Passive",
          texte:
            "Il n’y a aucune lumière, naturelle ou autre, dans ces galeries minières souterraines. Demandez aux PJ ce qu’ils utilisent pour s’éclairer ou comment ils s’orientent dans l’obscurité. Ceux qui ne disposent pas d’une source de lumière fiable effectuent leurs jets d’action et de réaction avec un désavantage.",
          questions:
            "Quel type de combustible alimente la source de lumière du groupe, et quelle est son autonomie ? Quelle attention indésirable cette lumière attire-t-elle ?",
        },
        {
          nom: "Labyrinthe",
          tag: "Passive",
          texte:
            "Le groupe doit terminer un compte à rebours de progression (4) pour trouver la sortie des mines. Chaque fois qu’un PJ effectue un jet avec Espoir pour trouver son chemin, il découvre l’une des curiosités suivantes.\n• Un filon non exploité de métaux précieux ou de pierres précieuses\n• Divers outils miniers, dont un wagonnet cassé (mais réparable) en adamantine\n• Les échos psychiques de la fin tragique des mineurs\n• Les cadavres desséchés des mineurs qui se sont égarés dans les galeries\n• Les vestiges de toiles d’araignées tramesombres",
          questions:
            "Qu’est-ce que les mineurs extrayaient autrefois ici ? Qui, dans le groupe, sait s’orienter sous terre ? Qu’est-ce que les PJ redoutent le plus dans ces sombres souterrains ?",
        },
        {
          nom: "Dans la toile de l'araignée",
          tag: "Action",
          texte:
            "Dépensez une Peur pour invoquer une Reine tramesombre dans son repaire parsemé de toiles d’araignée. Elle descend du plafond à Courte portée d’un PJ et elle est immédiatement mise en avant.",
          questions:
            "Comment la reine tramesombre utilise sa tanière à son avantage ? Quels vestiges de ses repas passés le groupe peut-il trouver ici ?",
        },
        {
          nom: "Effondrement imminent",
          tag: "Réaction",
          texte:
            "Compte à rebours (2). \nLa première fois que les PJ effectuent un jet avec Peur, décrivez le sol qui vibre légèrement tandis que des rochers bougent au-dessus de leurs têtes et activez le compte à rebours. Il diminue quand un PJ effectue un jet avec Peur. Quand il arrive à terme, chaque PJ doit réussir un jet de réaction d’Agilité ou subir 1d8+3 dégâts physiques et être temporairement Bloqué par les décombres.",
          questions:
            "Quels autres signes d’instabilité le groupe remarque-t-il dans les mines ? À quels nouveaux dangers la configuration du réseau de tunnels expose-t-elle le groupe ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "raid-de-pillards",
      nom: "Raid de pillards",
      palier: 1,
      type: "Événement",
      description:
        "Un bateau pirate débarque son équipage dans un port ou un village côtier pour se livrer au pillage et au saccage.",
      impulsions:
        "provoquer des incendies, les submerger par la vitesse et le nombre, prendre tout ce qui n’est pas cloué au sol",
      difficulte: 11,
      adversaires:
        "Équipage du navire (Capitaine pirate, Pirates pillards, Pirate dur à cuire)",
      aptitudes: [
        {
          nom: "Mobiliser les habitants",
          tag: "Passive",
          texte:
            "Compte à rebours de progression (5).\nQuand les pirates arrivent, activez le compte à rebours. Il diminue quand un PJ réussit un jet d’action visant à endiguer le chaos et la destruction causés par l’attaque des pirates. Quand il arrive à terme, les habitants, inspirés par les actions du groupe, se joignent à la lutte contre les pirates. Chaque PJ gagne un dé de Moral (d6), qu’il peut dépenser pour améliorer un jet d’action, de réaction ou de dégâts.",
          questions:
            "En quoi les pirates menacent-ils ou mettent-ils en danger la ville, outre le fait d’attaquer ses habitants ? De quelles défenses les PJ peuvent-ils tirer profit ?",
        },
        {
          nom: "Pourparlers",
          tag: "Passive",
          texte:
            "Sur un jet de Savoir réussi, un PJ connaît assez bien la loi des pirates pour exiger un pourparler avec le Capitaine pirate. Une fois le pourparler exigé, le capitaine suspend le combat pour permettre à un PJ de demander la paix ou de négocier les conditions de reddition avec un jet de Présence.",
          questions:
            "Pourquoi ces pirates respectent-ils assez ce capitaine pour le suivre ? Qu'est-ce qui leur importe plus que le butin mal acquis ?",
        },
        {
          nom: "Tirez aux canons !",
          tag: "Action",
          texte:
            "Dépensez jusqu’à 3 Peurs pour que le bateau pirate tire avec ses canons pendant le combat. Pour chaque Peur dépensée, choisissez un endroit du champ de bataille. Chaque PJ à Courte portée d’un ou plusieurs de ces endroits doit effectuer un jet de réaction d’Agilité. Ceux qui ratent subissent 1d8+3 dégâts physiques. Les cibles qui réussissent doivent cocher un Stress ou subir la moitié des dégâts.",
          questions:
            "Quels dommages collatéraux ces boulets de canon provoquent-ils ? Qui mettent-ils en danger ?",
        },
        {
          nom: "Faire des prisonniers",
          tag: "Réaction",
          texte:
            "Lorsqu’un nombre de pirates égal au nombre de PJ dans la scène a été vaincu, lancez un d6. Sur un résultat de 5 ou 6, les pirates changent de tactique, ils capturent des habitants et se replient sur leur navire afin de pouvoir demander une rançon ultérieurement. Activez un compte à rebours de conséquence (4). Il diminue quand un PJ effectue un jet d’action. Quand il arrive à terme, les pirates partent avec leurs captifs.",
          questions:
            "Qui sont les meilleurs prisonniers pour les pirates, et pourquoi ? Que demandent-ils en échange de la libération des captifs ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "tenez-bon-!",
      nom: "Tenez bon !",
      palier: 1,
      type: "Événement",
      description:
        "Palier 1 ÉvénementLe groupe doit repousser plusieurs vagues d’ennemis suffisamment longtemps pour permettre à un allié d’accomplir un objectif important.",
      impulsions:
        "faire déferler des vagues d’ennemis sur les PJ, ne leur laisser aucun répit, cibler ce qu’ils protègent",
      difficulte: 11,
      adversaires: "Gardes, Couteaux sinueux, Pirates, Squelettes, Zombis",
      aptitudes: [
        {
          nom: "Gardes du corps",
          tag: "Passive",
          texte:
            "Les PJ doivent protéger un PNJ (leur « Protégé ») suffisamment longtemps pour que celui-ci puisse mener à bien une tâche, comme achever un rituel magique ou réparer un dispositif mécanique. Au début de la scène, activez un compte à rebours de tâche avec une valeur égale au nombre de PJ dans la scène. Ce compte à rebours diminue quand les PJ triomphent d’une vague d’adversaires. Quand il arrive à son terme, le Protégé termine sa tâche.",
          questions:
            "Qui les PJ protègent-ils, et qu’est-ce que leur Protégé essaie d’accomplir ? Qui tente de les arrêter ? Que se passera-t-il si le Protégé ne parvient pas à mener à bien sa tâche ?",
        },
        {
          nom: "« Je n’échouerai pas ! »",
          tag: "Passive",
          texte:
            "Lorsque la première vague d’adversaires apparaît, placez un compte à rebours de résolution à côté du Protégé, dont la valeur est égale au nombre de PJ présents dans la scène. Quand un adversaire effectue une attaque contre le Protégé, elle réussit automatiquement et diminue de 1 le compte à rebours de résolution. Quand il arrive à son terme, le Protégé fuit, meurt ou est neutralisé.",
          questions:
            "Pourquoi cette tâche est-elle tellement importante pour le Protégé ? Qu’est-ce qui peut briser sa résolution ?",
        },
        {
          nom: "Multitudes grouillantes",
          tag: "Passive",
          texte:
            "Tous les adversaires acquièrent l’aptitude Impitoyable (2) : ils peuvent être mis en avant jusqu’à deux fois par tour du MJ. Vous devez dépenser de la Peur normalement pour le mettre en avant.",
          questions:
            "D’où provient le nouveau pouvoir de ces adversaires ? Existe-t-il un moyen de les en priver ?",
        },
        {
          nom: "Vagues après vagues",
          tag: "Réaction",
          texte:
            "Lorsqu’il n’y a aucun adversaire dans la scène, invoquez une vague d’adversaires à Longue portée du Protégé. Chaque vague est constituée de deux Sbires de palier 1 pour chaque PJ de la scène.",
          questions:
            "D’où viennent ces adversaires ? Qui les dirige dans l’ombre ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "bal-masque",
      nom: "Bal masqué",
      palier: 2,
      type: "Social",
      description:
        "Un gala mondain où des festoyeurs masqués échangent secrets et faveurs.",
      impulsions:
        "danser toute la nuit, manger et faire la fête, conclure des accords secrets, échanger des informations précieuses",
      difficulte: 14,
      adversaires:
        "Agents (Voleur masqué, Maître assassin, Espion), Festoyeurs (Courtisane, Baron marchand, Conseiller royal)",
      aptitudes: [
        {
          nom: "Costumes obligatoires",
          tag: "Passive",
          texte:
            "Tous les participants au bal doivent se présenter en costume. Les PJ ont l’avantage lors des jets de Présence pour convaincre leurs interlocuteurs qu’ils sont quelqu’un, ou quelque chose, qu’ils ne sont pas.",
          questions:
            "En quoi les PJ sont-ils déguisés ? Que révèlent leurs costumes sur leur véritable personnalité ?",
        },
        {
          nom: "« Voulez-vous danser ? »",
          tag: "Passive",
          texte:
            "En dansant, un PJ peut effectuer un jet d’Agilité à la place d’un jet de Présence pour influencer les autres.",
          questions:
            "Qu’est-ce qui caractérise ou rend uniques les danses qui sont à la mode ici ? Où les PJ les ont-ils apprises ?",
        },
        {
          nom: "Erreur sur la personne",
          tag: "Action",
          texte:
            "Une personnalité très importante confond un PJ avec une personnalité encore plus importante. La cible peut tirer parti de ce malentendu en effectuant un jet de réaction de Présence. Sur un succès, le PJ peut demander à son interlocuteur de lui rendre un service, de lui transmettre une information cruciale ou de lui présenter quelqu’un. En cas d’échec, le PJ coche un Stress alors que sa véritable identité est dévoilée et qu’il est menacé d’être mis à la porte.",
          questions:
            "Avec qui la personnalité l’a-t-elle confondu ? Quelles possibilités cette erreur lui accorde-t-il ? Quels dangers entraîne-t-elle ?",
        },
        {
          nom: "Cape et dague",
          tag: "Action",
          texte:
            "Dépensez une Peur pour qu’un agent tente de voler un objet de valeur ou d’assassiner une personnalité importante. Un PJ peut effectuer un jet d’Instinct pour tenter de le repérer avant qu’il n’atteigne son objectif. Sur un succès, le PJ a la possibilité d’intervenir. Sur un échec avec Peur, le PJ est impliqué à tort dans le crime.",
          questions:
            "Pour qui travaille cet agent ? Pourquoi a-t-il été envoyé au bal masqué ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "cabane-de-sorciere",
      nom: "Cabane de sorcière",
      palier: 2,
      type: "Exploration",
      description:
        "Une cabane rustique et sans fenêtres soutenue par deux énormes pattes de poulet.",
      impulsions:
        "leur faire peur, les retenir jusqu’au retour de la sorcière, les enfermer à l’intérieur, les emmener ailleurs, les attirer avec des curiosités magiques",
      difficulte: 14,
      adversaires:
        "Cabane aux pattes de poulet, Défenses enchantées (Gargouille, Simulacre vorace, Épouvantail), Valdenhax, les victimes de la sorcière (Citrouilles-lanternes, Bonnets-rouges mordeurs)",
      aptitudes: [
        {
          nom: "Plus grande à l'intérieur",
          tag: "Passive",
          texte:
            "Bien que de l’extérieur la cabane ressemble à une simple chaumière rustique d’une seule pièce, l’intérieur est un domaine en constante évolution, d’une splendeur envoûtante, regorgeant de nombreuses chambres, bibliothèques et jardins intérieurs, entre autres installations mystérieuses.",
          questions:
            "Y a-t-il une certaine logique dans la façon dont la cabane se réorganise ? Quel est l’endroit le plus surprenant que les PJ pourraient découvrir ici ?",
        },
        {
          nom: "Collection de poupées effrayantes",
          tag: "Passive",
          texte:
            "Compte à rebours (5).\n Partout dans la cabane, les personnages peuvent apercevoir une multitude de poupées en porcelaine ou en bois aux yeux étrangement réalistes. Dès que le groupe entre dans le champ de vision d’une poupée, activez le compte à rebours. Il diminue quand un PJ rate un jet ou effectue un jet avec Peur. Quand il arrive à terme, les poupées s’animent et attaquent. Invoquez un nombre de poupées vivantes (Bonnets-rouges mordeurs) égal au double du nombre de PJ.",
          questions:
            "Qui étaient ces poupées auparavant ? Y a-t-il un moyen de les libérer de leur captivité ?",
        },
        {
          nom: "Breuvage des sorcières",
          tag: "Passive",
          texte:
            "La cabane abrite un atelier contenant tous les outils et ingrédients dont une sorcière pourrait avoir besoin, y compris un grand chaudron en fer posé sur un feu qui couve. Un PJ qui souhaite utiliser l’atelier peut effectuer un jet d’Incantation pour fabriquer une potion magique ou un poison figurant dans le tableau des Consommables.\n• N’importe quel échec. L’expérience lui explose au visage… littéralement. Le PJ subit 2d10+2 dégâts magiques.\n• N’importe quel succès. Le personnage lance un nombre de d12 égal à 1 + son palier. Il additionne les résultats et obtient le consommable correspondant à cette valeur dans le tableau des Consommables. S’il obtient un succès critique, il peut relancer tous les d12 dont le résultat est de 1.",
          questions:
            "Dans quels types de concoctions la sorcière de cette cabane est-elle spécialisée ? Que ferait la sorcière si elle découvrait que les PJ utilisent ses affaires ?",
        },
        {
          nom: "Délocalisation",
          tag: "Réaction",
          texte:
            "Le temps s’écoule différemment à l’intérieur de la cabane de la sorcière. Quand la porte de la cabane se referme, lancez un d6. Sur un résultat supérieur ou égal à 4, la cabane se déplace vers un autre emplacement, souvent incroyablement lointain, que les PJ découvrent lorsqu’ils ouvrent à nouveau la porte.",
          questions:
            "Pourquoi la cabane se déplace-t-elle si souvent ? Où souhaite-t-elle emmener les PJ ? Y a-t-il un moyen de la diriger vers un endroit précis ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "braquage",
      nom: "Braquage",
      palier: 2,
      type: "Événement",
      description:
        "Le groupe doit accéder à un lieu caché ou bien protégé pour mettre la main sur les informations ou les objets qui s’y trouvent.",
      impulsions:
        "pousser les PJ à se préparer et à se séparer, les confronter à des obstacles, les piéger à l’intérieur, épuiser leurs ressources",
      difficulte: 14,
      adversaires:
        "Chef de la garde, Minotaure démolisseur, Gardien des secrets, Gardien spectral",
      aptitudes: [
        {
          nom: "Préparatifs",
          tag: "Passive",
          texte:
            "Avant le braquage, chaque PJ a la possibilité de recueillir une information cruciale, de surveiller les lieux ou de se procurer un outil ou une ressource utile. Donnez à chaque joueur l’occasion de décrire un obstacle qu’il s’attend à rencontrer et la manière dont il s’est préparé à le surmonter, puis demandez-lui de faire un jet d’action. Sur un succès, il obtient l’information ou la ressource qu’il recherchait. Sur un succès avec Peur, cela s’avère moins utile qu’il ne l’escomptait (par exemple, il découvre l’emplacement d’un point d’accès caché, mais apprend que s’y introduire sera probablement difficile et bruyant).",
          questions:
            "Comment le PJ gagne-t-il cet avantage ? Agit-il seul ou demande-t-il de l’aide ? Quelles complications imprévues surviennent pendant le braquage ?",
        },
        {
          nom: "Infiltration",
          tag: "Passive",
          texte:
            "Définissez l’objectif du braquage et lancez deux comptes à rebours dynamiques : un compte à rebours de progression (12) qui représente les efforts du groupe pour atteindre son objectif, et un compte à rebours de conséquence (10) qui représente le risque croissant d’être découvert et capturé. Faites progresser les deux selon le tableau Progression des comptes à rebours dynamiques au fur et à mesure que les PJ effectuent des jets d’action pour mener à bien le braquage. Si le compte à rebours de progression arrive à son terme en premier, mettez en avant cet environnement afin d’utiliser l’aptitude Exfiltration. Si le compte à rebours de conséquence arrive à son terme en premier, gagnez 1d4 Peurs, mettez en avant cet environnement et utilisez l’aptitude « Donner l’alerte ».",
          questions:
            "Que recherche le groupe et où cela se trouve-t-il ? À quels obstacles inattendus seront-ils confrontés ? Que se passera-t-il si le groupe est pris sur le fait ?",
        },
        {
          nom: "Il fallait s’y attendre",
          tag: "Passive",
          texte:
            "Une fois par session, un PJ peut dépenser un Espoir pour expliquer comment il s’est préparé à la situation actuelle et révéler une information vitale (comme l’emplacement d’un passage secret ou le mot de passe d’une zone interdite) ou produire un objet utile (comme l’uniforme d’un cultiste ou un consommable ordinaire caché dans sa botte).",
          questions:
            "Qu’est-ce que les PJ avaient préparé à l’avance ? Comment savaient-ils qu’ils en auraient besoin ? Combien cela leur a-t-il coûté ou à qui doivent-ils une faveur ?",
        },
        {
          nom: "Exfiltration",
          tag: "Réaction",
          texte:
            "Lorsque le compte à rebours de progression arrive à son terme, le groupe s’empare de l’objet du braquage et doit réussir un jet d’action de groupe pour s’échapper sans se faire capturer. En cas d’échec, chaque PJ subit 2d12 dégâts physiques directs et doit cocher un Stress.",
          questions:
            "Pourquoi est-il plus dangereux de sortir que d’entrer ? Quels événements imprévus viennent contrecarrer le plan d’évasion initial du groupe ?",
        },
        {
          nom: "Donner l’alerte",
          tag: "Réaction",
          texte:
            "Lorsque le compte à rebours de conséquence arrive à son terme, le groupe est découvert et ce lieu est désormais en Alerte maximale. Invoquez dans la scène un nombre d’adversaires de palier 2 égal au nombre de PJ et mettez-en un en avant immédiatement. Tant que cet environnement est en Alerte maximale, tous les adversaires gagnent un bonus de +1 à leur Difficulté.",
          questions:
            "En quoi ces adversaires sont-ils particulièrement efficaces pour défendre cet endroit ? Que savent-ils sur cet endroit qui leur donne un avantage ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "donjon-mortel",
      nom: "Donjon mortel",
      palier: 2,
      type: "Exploration",
      description:
        "Un réseau souterrain faiblement éclairé, composé de tunnels et de salles regorgeant de monstres, de pièges et de trésors.",
      impulsions:
        "déclencher des pièges, épuiser les ressources du groupe, les attirer avec des trésors, les confronter à des monstres, les égarer",
      difficulte: 14,
      adversaires:
        "Habitants des donjons (Traquegueule, Viscosité verte, Simulacre vorace, Mange-rouille), Aventuriers rivaux (Géant bagarreur, Voleur masqué, Magicien de guerre)",
      aptitudes: [
        {
          nom: "Méandres",
          tag: "Passive",
          texte:
            "Compte à rebours (6). \nQuand le groupe entre dans le donjon, activez le compte à rebours. Il diminue quand un PJ réussit un jet d’action pour s’orienter dans le dédale. Quand il arrive à terme, les PJ atteignent la partie la plus profonde, la plus sombre et la mieux défendue du donjon.",
          questions:
            "Quelle récompense abrite le cœur du labyrinthe ? Qui a construit ce dédale pour la protéger ?",
        },
        {
          nom: "Plein les poches",
          tag: "Passive",
          texte:
            "Une fois par repos, les PJ peuvent découvrir un trésor caché dans le donjon, soit sur les cadavres d’anciens explorateurs, soit derrière des portes secrètes. En réussissant un jet pour s’orienter dans le donjon, un PJ peut dépenser jusqu’à 5 Espoirs pour lancer le même nombre de d6. Chaque résultat obtenu permet au groupe d’obtenir le butin ou l’équipement suivant :\n1. Pierres précieuses, bijoux, bibelots ou pièces de monnaie représentant l’équivalent d’une poignée d’or\n2. Un objet ou un consommable ordinaire\n3. Un objet ou un consommable inhabituel\n4. Un objet ou un consommable rare\n5. Un objet ou un consommable légendaire\n6. Une arme ou une armure du palier du groupe",
          questions:
            "Qui étaient leurs anciens propriétaires ? Comment les PJ comptent-ils faire sortir du donjon les objets qu’ils ont dérobés ?",
        },
        {
          nom: "Monstre errant",
          tag: "Réaction",
          texte:
            "Lorsque le groupe pénètre dans une nouvelle zone du donjon, vous pouvez dépenser une Peur pour invoquer jusqu’à Longue portée 1d4 adversaires d’un palier inférieur ou égal à celui du groupe, puis lancer un d6. Sur un résultat de 1 ou 2, les PJ remarquent des signes avant-coureurs et peuvent se préparer à la rencontre ; le premier PJ à effectuer un jet d’action bénéficie d’un avantage pour ce jet. Sur un résultat de 3 ou 4, le combat se déroule comme d’habitude. Sur un résultat de 5 ou 6, les adversaires prennent l’avantage sur les PJ et sont immédiatement mis en avant, et vous gagnez une Peur.",
          questions:
            "Comment ces créatures se sont-elles retrouvées ici ? Que faisaient elles lorsque les PJ les ont rencontrées ?",
        },
        {
          nom: "Pièges mortels",
          tag: "Réaction",
          texte:
            "Lorsqu’un PJ rate un jet d’action pour s’orienter dans le donjon, activez un piège ou un danger tel qu’une fosse à pointes, un couloir de lames oscillantes ou une pièce verrouillée qui se remplit lentement d’eau. Les héros doivent réussir un jet d’action de groupe pour désactiver le piège, le désarmer ou lui échapper. En cas d’échec, chaque PJ participant au jet d’action de groupe subit 2d6+3 dégâts physiques ou magiques (au choix du MJ).",
          questions:
            "Quels types de pièges et de dangers se cachent dans ce donjon ? Que vous révèle leur conception sur celui ou celle qui les a imaginés ? Certains d’entre eux ont-ils été déclenchés avant l’arrivée du groupe ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "duel",
      nom: "Duel",
      palier: 2,
      type: "Événement",
      description:
        "Un adversaire défie l’un des PJ en combat singulier, tandis que le reste du groupe l’aide en restant à l’écart.",
      impulsions:
        "se focaliser sur un seul PJ, le pousser à prendre trop de risques, lui infliger une défaite humiliante, laisser le reste du groupe en retrait",
      difficulte: "Spéciale (voir « Force relative »)",
      adversaires: "Tous",
      aptitudes: [
        {
          nom: "J'exige réparation.",
          tag: "Passive",
          texte:
            "Lorsqu’un adversaire défie un PJ en combat singulier, ce dernier choisit s’il accepte ou non. S’il refuse, il doit cocher un Stress et vous gagnez une Peur. Si un PJ accepte le défi lancé par un adversaire, activez un compte à rebours de progression (6) et un compte à rebours de conséquence (4). Si le compte à rebours de progression arrive à terme en premier, le PJ remporte le duel et obtient une faveur ou une concession de la part de son adversaire. Si le compte à rebours de conséquence arrive à terme en premier, l’adversaire remporte le duel et réclame une faveur ou une concession au PJ.",
          questions:
            "Pourquoi ce PJ a-t-il été choisi ? Que compte-t-il gagner s’il l’emporte ?",
        },
        {
          nom: "Force relative",
          tag: "Passive",
          texte:
            "La Difficulté de cet environnement est égale à celle de l’adversaire qui a lancé le défi.",
          questions: "QQui a lancé le défi ? Pour quoi se bat-il ?",
        },
        {
          nom: "Règles du combat",
          tag: "Passive",
          texte:
            "Pendant le duel, le PJ défié est le seul à pouvoir effectuer des jets d’action. Les autres PJ ne peuvent l’aider qu’indirectement : ils peuvent Aider un allié, lancer des jets d’action de groupe ou des jets d’Équipe, et utiliser n’importe laquelle de leurs aptitudes qui n’affecte pas directement l’adversaire qui lance le défi.",
          questions:
            "Où se déroule ce conflit ? Comment l’environnement permet-il au reste du groupe d’aider son allié sans interférer ?",
        },
        {
          nom: "Coups bas",
          tag: "Action",
          texte:
            "Dépensez une Peur pour que l’adversaire qui lance le défi ou l’un de ses alliés triche. Un PJ peut remarquer cette manœuvre sournoise en réussissant un jet de réaction d’Instinct et réagir en conséquence.",
          questions:
            "Qu’est-ce qui est interdit dans ce combat ? Comment les alliés de l’adversaire parviennent-ils à contourner les règles sans les enfreindre, ou à les enfreindre sans se faire prendre ? Comment les PJ peuvent-ils rétablir l’équilibre ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "journee-a-la-plage",
      nom: "Journée à la plage",
      palier: 2,
      type: "Social",
      description:
        "Le groupe fait une pause dans son aventure pour se reposer et se détendre dans un village balnéaire.",
      impulsions:
        "évoquer des images de sable et de vagues, leur laisser le temps de souffler, les préparer au conflit qui les attend",
      difficulte: 14,
      adversaires: "Aucun",
      aptitudes: [
        {
          nom: "Repos & relaxation",
          tag: "Passive",
          texte:
            "Le groupe se retrouve dans un lieu où les soucis et les conflits du monde extérieur s’évanouissent. Lorsque les PJ se reposent ici, ils gagnent un acte de pause supplémentaire, le MJ ne gagne pas de Peur et aucun compte à rebours à long terme ne progresse.",
          questions:
            "Qu’est-ce qui rend cet endroit si relaxant ? Est-ce qu’il vous rappelle un endroit où vous êtes déjà allé ?",
        },
        {
          nom: "« Notre histoire jusqu’à présent… »",
          tag: "Passive",
          texte:
            "Une fois par scène, lorsqu’un PJ évoque un moment mémorable de la campagne en discutant avec un autre PJ, ils gagnent tous les deux un Espoir.",
          questions:
            "Quels sons, quelles odeurs ou quelles sensations ce souvenir évoquet-il ? En quoi ce moment vous a-t-il changé à jamais ou en quoi a-t-il modifié l’opinion que vous aviez de votre compagnon ?",
        },
        {
          nom: "Problème local",
          tag: "Action",
          texte:
            "Dépensez une Peur pour interrompre le répit d’un PJ avec une complication mineure, comme une bande de vagabonds grincheux sur la plage, un fan trop exubérant ou un très gros coup de soleil. Le PJ doit gérer la situation avec élégance ou cocher un Stress dû à l’embarras ou à la frustration qui en résulte.",
          questions:
            "Pourquoi ce PJ attire-t-il leur attention ? Qu’est-ce qui intéresse davantage les gens du coin que ces aventuriers récemment arrivés ?",
        },
        {
          nom: "Défilé de mode",
          tag: "Réaction",
          texte:
            "Alors que le groupe se prépare pour sa première journée à la plage, demandez à chaque joueur de décrire comment son PJ modifie sa tenue pour qu’elle soit plus adaptée à cet environnement. Le MJ donne au PJ qui a la tenue la plus appropriée un dé de Fraîcheur (d6), qui peut s’ajouter à n’importe quel jet d’action ou de réaction.",
          questions:
            "Quelle est la mode locale ? Où les PJ se procurent-ils leurs nouveaux articles et accessoires sur le thème de la plage ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "vaste-desert",
      nom: "Vaste désert",
      palier: 2,
      type: "Traversée",
      description:
        "Une étendue aride de dunes de sable, de salines désolées et de formations rocheuses sculptées par le vent.",
      impulsions:
        "déshydrater, révéler une beauté désolée, présager d’un danger à l’horizon",
      difficulte: 14,
      adversaires:
        "Tunnelier acide, Pillards du désert (Bandits du Couteau sinueux), Requin terrestre, Wyrm des sables",
      aptitudes: [
        {
          nom: "Sables sans fin",
          tag: "Passive",
          texte:
            "Compte à rebours (8).\n Pour traverser le désert, le groupe doit achever le compte à rebours. Il diminue quand un PJ réussit un jet d’action pour s’orienter dans cet étendue apparemment infinie.",
          questions:
            "Comment les PJ se déplacent-ils dans le désert ? Outre la distance considérable et le manque d’eau, qu’est-ce qui rend cette région difficile à traverser ?",
        },
        {
          nom: "Réserve d'eau",
          tag: "Passive",
          texte:
            "Lorsque le groupe entame sa traversée, placez sur ce bloc de stats un nombre de jetons égal à 1 + le nombre de PJ présents dans la scène. Retirez un jeton à la fin de chaque long repos ou lorsqu’un PJ rate un jet d’action pour s’orienter dans le désert. Lorsqu’un jeton devrait être retiré mais qu’il n’en reste plus, chaque PJ coche un PB et un Stress. Un PJ peut ajouter un jeton à ce bloc de stats en utilisant un acte de pause et en réussissant un jet de Savoir pour trouver de l’eau.",
          questions:
            "De quels types de plantes ou de reliefs conservant l’eau dans le désert les PJ ont-ils entendu parler ? Comment les PJ collectent-ils et transportent-ils l’eau qu’ils trouvent ?",
        },
        {
          nom: "Sables changeants",
          tag: "Passive",
          texte:
            "En raison des dunes en perpétuel mouvement et des vents violents, il est difficile de pister une créature dans cet environnement. Les jets d’action pour traquer des créatures à travers le désert sont faits avec un désavantage.",
          questions:
            "Comment les dunes et le paysage changent-ils chaque fois que les héros se reposent ? Qu’est-ce qui est enseveli ou révélé par le vent ?",
        },
        {
          nom: "Averse orageuse",
          tag: "Action",
          texte:
            "Dépensez une Peur pour qu'une pluie torrentielle trempe la terre. Chaque PJ doit soit chercher un abri contre l'orage, soit recueillir l'eau de pluie. Chaque PJ qui cherche un abri marque un Stress. Les PJ qui recueillent l'eau de pluie font un jet d'action de groupe.\n- Succès avec Espoir : ajoutez 1d4 jetons à la Réserve d'eau.\n- Succès avec Peur : ajoutez 1 jeton à la Réserve d'eau.\n- Échec avec Espoir : chaque PJ ayant participé au jet d'action de groupe marque un Stress.\n- Échec avec Peur : chaque PJ ayant participé au jet d'action de groupe marque un Stress, et le PJ ayant obtenu le résultat le plus bas subit 2d8+4 dégâts physiques de l'orage.",
          questions:
            "À quoi l'orage ressemble-t-il aux yeux des héros quand il approche de très loin ? Est-il naturel ou surnaturel ? Comment le savez-vous ?",
        },
        {
          nom: "Tempête de sable",
          tag: "Action",
          texte:
            "Dépensez une Peur pour qu’une pluie torrentielle s’abatte sur la région. Chaque PJ doit soit se mettre à l’abri de la tempête, soit récupérer l’eau de pluie. Chaque PJ qui cherche un abri coche un Stress. Les PJ qui collectent de l’eau effectuent un jet d’action de groupe.\n• Sur un succès avec Espoir, ajoutez 1d4 jetons à la Réserve d’eau.\n• Sur un succès avec Peur, ajoutez 1 jeton à la Réserve d’eau.\n• Sur un échec avec Espoir, chaque PJ ayant participé au jet d’action de groupe coche un Stress.\n• Sur un échec avec Peur, chaque PJ ayant participé au jet d’action de groupe coche un Stress et le PJ qui a obtenu le moins bon résultat subit 2d8+4 dégâts physiques à cause de la tempête.",
          questions:
            "Comment la tempête apparaît-elle aux yeux des héros alors qu’elle s’approche à des kilomètres de là ? Cette tempête est-elle naturelle ou non ? Comment peut-on le savoir ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "voyage-océanique",
      nom: "Voyage océanique",
      palier: 2,
      type: "Traversée",
      description:
        "Pour atteindre une destination lointaine, les PJ acceptent de travailler à bord d’un navire.",
      impulsions:
        "dévoiler ce qui se cache sous les vagues, les détourner de leur route, faire couler le navire, épuiser leurs ressources",
      difficulte: 14,
      adversaires:
        "Habitants des abysses (Anguilles électriques, Kraken, Requin, Sirène), Pirates (Capitaine pirate, Pirates pillards)",
      aptitudes: [
        {
          nom: "Pleine mer",
          tag: "Passive",
          texte:
            "Compte à rebours (8).\nPour atteindre leur destination, les PJ doivent achever un compte à rebours de Pleine mer. Il diminue quand un PJ réussit un jet d’action pour aider à la navigation du navire.",
          questions:
            "Quelle est la destination du navire ? De quels dangers sur cette route l’équipage parle-t-il à voix basse ?",
        },
        {
          nom: "Pénurie de rationst",
          tag: "Passive",
          texte:
            "La première fois qu’un PJ obtient un échec avec Peur au cours de ce voyage, l’équipage découvre que la nourriture et l’eau potable stockées dans la cale du vaisseau ont été contaminées par des nuisibles et de la moisissure. Jusqu’à ce que le groupe atteigne sa destination, un PJ qui effectue un jet d’action pour faire reculer le compte à rebours de Pleine mer doit réussir un jet de réaction de Force ou cocher un Stress au préalable.",
          questions:
            "Que s’est-il passé avec les rations ? Quelles mesures radicales les membres d’équipage prennent-ils pour éviter de mourir de faim et de soif ?",
        },
        {
          nom: "Pirates !",
          tag: "Action",
          texte:
            "Dépensez une Peur pour qu’un membre d’équipage, posté dans le nid-de-pie, repère des voiles noires à l’horizon ! Activez un compte à rebours de conséquence (4). S’il arrive à terme avant que le groupe n’atteigne sa destination, les pirates rattrapent le navire et l’abordent. Gagnez une Peur, puis invoquez un Capitaine pirate et trois Hordes de Pirates pillards à Courte portée du groupe.",
          questions:
            "Le capitaine reconnaît-il le navire qui les poursuit ? Pour quelles pratiques peu courtoises les pirates de cette région sont-ils réputés ?",
        },
        {
          nom: "Mauvais temps",
          tag: "Réaction",
          texte:
            "Lorsque le compte à rebours de Pleine mer atteint un nombre impair, lancez un d6. Si le résultat est supérieur ou égal à 4, le navire se retrouve confronté à des conditions météorologiques défavorables, telles qu’un banc de brouillard rendant la navigation difficile ou une tempête menaçant de le faire chavirer. Chaque PJ doit réussir un jet de réaction en utilisant un trait approprié choisi par le MJ, ou cocher 1d4 Stress.",
          questions:
            "En quoi ces conditions météorologiques sont-elles différentes de tout ce que les PJ ont connu jusqu’à présent ? Comment s’organisent-ils avec l’équipage pour surmonter ce danger ?",
        },
        {
          nom: "Ici règnent les monstres",
          tag: "Réaction",
          texte:
            "Lorsque le compte à rebours de Pleine mer atteint un nombre pair, lancez un d6. Sur un résultat supérieur ou égal à 4, invoquez 1d4 Habitants des abysses.",
          questions:
            "Qu’est-ce qui attire ces créatures vers le navire ? Existe-t-il un moyen de les repousser sans combattre ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "casino-haut-de-gamme",
      nom: "Casino haut de gamme",
      palier: 3,
      type: "Social",
      description:
        "Une salle de jeux fastueuse où des marchands et des nobles fortunés viennent dilapider leur fortune.",
      impulsions:
        "leur laisser entrevoir le gros lot juste hors de leur portée, les éblouir par le spectacle, exploiter leurs vices",
      difficulte: 16,
      adversaires:
        "Sécurité automatisée (Gardes caveau), Joueurs (Courtisane, Baron marchand, Noble mesquin, Espion)",
      aptitudes: [
        {
          nom: "Paillettes et glamour",
          tag: "Passive",
          texte:
            "Le spectacle grandiose de cet endroit peut envoûter même le client le plus blasé. Tant qu’ils sont ici, les PJ ont un désavantage aux jets de réaction provoqués par un membre du personnel ou un habitué du casino.",
          questions:
            "Qu’y a-t-il de si merveilleux dans les aménagements du casino ? Sont-ils vraiment magiques ou simplement des merveilles banales poussées à un extrême impossible ?",
        },
        {
          nom: "La chance sourit aux audacieux",
          tag: "Passive",
          texte:
            "Une fois par long repos, un PJ peut miser n’importe quelle somme d’or en indiquant le montant qu’il souhaite parier et en lançant son dé d’Espoir. Si le résultat est supérieur ou égal à 7, le PJ remporte une somme équivalente et double ainsi sa mise. Sur un résultat inférieur ou égal à 6, il perd tout.",
          questions:
            "À quel jeu le PJ choisit-il de jouer ? Quelles sont les règles de ce casino ? Y a-t-il autre chose que l’or pour lequel les PJ sont prêts à prendre des risques ?",
        },
        {
          nom: "La Maison gagne toujours",
          tag: "Réaction",
          texte:
            "Lorsqu’un adversaire rate un jet, vous pouvez dépenser une Peur pour le transformer en réussite.",
          questions:
            "Cet endroit bénéficie-t-il d’une chance incroyable, ou bien une malédiction s’abat-elle sur quiconque franchit ses portes ?",
        },
        {
          nom: "Sécurité automatisée",
          tag: "Réaction",
          texte:
            "Lorsqu’un PJ tente de tricher à un jeu du casino et échoue, il doit cocher un Stress en activant le système de sécurité mécanique du casino. Gagnez une Peur et invoquez un Geôlier garde caveau et une Tourelle pour chaque PJ ainsi qu’une Sentinelle garde caveau. Tous les adversaires apparaissent jusqu’à Longue portée des PJ, et la Sentinelle garde caveau est immédiatement mise en avant.",
          questions:
            "Qui a construit ces machines ? Pourquoi sont-elles préférables aux êtres vivants ?",
        },
        {
          nom: "Le terrain de jeu du diable",
          tag: "Réaction",
          texte:
            "Si les PJ parviennent à déjouer le système de sécurité automatisé du casino ou tentent de partir avec des gains volés, vous pouvez dépenser un nombre de Peurs égal au nombre de PJ pour invoquer le véritable propriétaire du casino, un Démon de l’Avarice, à Courte portée d’un PJ. Le Démon est immédiatement mis en avant et empêche à tout prix le groupe de s’échapper..",
          questions:
            "Comment le démon a-t-il réussi à dissimuler son influence jusqu’à présent ? Comment le casino lui-même change-t-il pour révéler sa véritable nature ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "citadelle-engloutie",
      nom: "Citadelle engloutie",
      palier: 3,
      type: "Exploration",
      description:
        "Palier 3 ExplorationLes ruines englouties d’une civilisation disparue depuis longtemps, regorgeant de technologies anciennes et de magie noire.",
      impulsions:
        "les attirer vers les profondeurs, les noyer, dévoiler des merveilles anciennes",
      difficulte: 16,
      adversaires: "Ondin maudit, Guetteur des profondeurs, Plésiosaure",
      aptitudes: [
        {
          nom: "Environnement sous-marin",
          tag: "Passive",
          texte:
            "Cet environnement est sous-marin (voir les règles « Se déplacer et se battre sous l’eau » page 168 du livre de règles). \nEn plus de ces règles, une créature qui respire de l’air doit utiliser un compte à rebours de réserve d’air. Sa valeur initiale est égale à 3 + son palier, et il diminue chaque fois qu’elle effectue une action. Si un PJ rate un jet d’action ou effectue un jet avec Peur, vous pouvez utiliser un acte de MJ pour diminuer de 1 de plus son compte à rebours. Si le jet est un échec avec Peur, vous pouvez le diminuer de 2 de plus. Une fois que le compte à rebours arrive à son terme, un PJ doit cocher un Stress chaque fois qu’il effectue une action sous l’eau tant qu’il n’est pas remonté à l’air libre.",
          questions:
            "Avez-vous déjà connu quelqu’un qui s’est noyé ? Que pensez-vous qu’il faille faire pour garder son calme et économiser son air ?",
        },
        {
          nom: "Poches d'air",
          tag: "Passive",
          texte:
            "Un PJ peut réinitialiser son compte à rebours de réserve d’air à sa valeur initiale en localisant une poche d’air en réussissant un jet de Savoir ou d’Instinct.",
          questions:
            "Quels signes ou structures recherchez-vous ? Qu’est-ce que cela vous fait de savoir que cela pourrait être votre dernière goulée d’air ?",
        },
        {
          nom: "Technologie perdue",
          tag: "Passive",
          texte:
            "Les ruines sont gravées d’étranges runes magiques et jonchées de vestiges d’une technologie perdue. Un PJ peut effectuer un jet de Savoir pour obtenir des informations utiles sur cette civilisation disparue à partir des runes ou des objets qu’il trouve.",
          questions:
            "Qui a autrefois vécu ici ? Comment fonctionnait leur technologie ? Pourquoi ont-ils fini par être anéantis et précipités dans les profondeurs ?",
        },
        {
          nom: "Habitants des profondeurs",
          tag: "Action",
          texte:
            "Dépensez une Peur pour invoquer jusqu’à deux Guetteurs des profondeurs et 1d6 Ondins maudits qui tenteront de soumettre les PJ à leur volonté. Ces adversaires apparaissent à Courte portée d’un PJ, puis l’un d’entre eux est immédiatement mis en avant.",
          questions:
            "Pourquoi ces créatures restent-elles ici, au milieu des ruines ? Ne veulent-elles pas ou ne peuvent-elles pas faire renaître cette civilisation autrefois prospère ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "eruption-volcanique",
      nom: "Éruption volcanique",
      palier: 3,
      type: "Événement",
      description:
        "Une éruption de chaleur et de roche en fusion qui ne laisse derrière elle qu’un paysage calciné et désolé.",
      impulsions:
        "semer la panique, bloquer les issues, isoler, les pousser à trouver rapidement un abri, diviser le groupe",
      difficulte: 16,
      adversaires:
        "Étincelle élémentaire, Élémentaire de lave (Élémentaire de terre supérieur), Dragon volcanique",
      aptitudes: [
        {
          nom: "Terrain instable",
          tag: "Passive",
          texte:
            "Le terrain ici est accidenté. Il bouge constamment et est susceptible de s’effondrer à tout moment. Les PJ qui ratent un jet d’Agilité pour se déplacer doivent coche un PB et sont temporairement Bloqués.",
          questions:
            "Quelles formes et couleurs étranges les personnages discernent-ils dans la lave refroidie ? Comment les gens de la région parviennent-ils à garder l’équilibre sur cette surface lisse et brillante ?",
        },
        {
          nom: "Violente éruption",
          tag: "Action",
          texte:
            "Dépensez une Peur pour provoquer une éruption à l’endroit de votre choix, projetant de la lave dans les airs et la répandant au sol. Toutes les cibles jusqu’à Très courte portée de ce point perdent un Espoir et subissent 3d8+3 dégâts physiques. La zone jusqu’à Très courte portée du point d’éruption se transforme en lave jusqu’à la fin de la scène. Une créature qui pénètre dans la lave ou la traverse subit 3d8+3 dégâts physiques. Jusqu’à la fin de la scène, vous pouvez dépenser une Peur pour étendre la zone de lave d’un cran (par exemple, de Très courte à Courte ou de Courte à Longue).",
          questions:
            "Qu’est-ce qui donne l’impression que la lave est vivante ? Comment les PJ peuvent-ils anticiper son comportement ?",
        },
        {
          nom: "Émanation de gaz toxique",
          tag: "Action",
          texte:
            "Dépensez une Peur pour ouvrir une faille d’où jaillit du gaz toxique à l’endroit de votre choix, créant un nuage qui recouvre tout jusqu’à Longue portée. Tant qu’il se trouve à l’intérieur du nuage, un PJ doit surveiller sa réserve d’air à l’aide d’un compte à rebours de réserve d’air. Sa valeur initiale est égale à 3 + son palier, et il diminue chaque fois qu’elle effectue une action. Si un PJ rate un jet d’action ou effectue un jet avec Peur, vous pouvez utiliser un acte de MJ pour diminuer de 1 de plus son compte à rebours. Si le jet est un échec avec Peur, vous pouvez le diminuer de 2 de plus. À la fin du compte à rebours, un PJ doit cocher un Stress chaque fois qu’il effectue une action jusqu’à ce qu’il quitte la zone du nuage.",
          questions:
            "Quels sont les signes qui permettent de détecter la présence de gaz toxiques ? Quel goût perdure dans la bouche des PJ après avoir inhalé le gaz ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "mega-tempete",
      nom: "Méga-tempête",
      palier: 3,
      type: "Événement",
      description:
        "Un phénomène météorologique extrême survient soudainement, obligeant le groupe à trouver un équilibre entre sa propre survie et la sécurité des autres.",
      impulsions:
        "faire souffler des vents violents, provoquer des coulées de boue, faire s’effondrer des bâtiments, inonder, projeter des débris, illuminer le ciel",
      difficulte: 16,
      adversaires: "Élémentaire d’eau supérieur, Titan des tempêtes",
      aptitudes: [
        {
          nom: "Front orageux",
          tag: "Passive",
          texte:
            "Compte à rebours (8). \nQuand la tempête arrive, activez le compte à rebours. Il diminue chaque fois qu’un PJ fait un jet avec Espoir. Quand il arrive à terme, la tempête se disperse ou se dirige vers une autre région.",
          questions:
            "Quel est l’endroit le plus sûr pour se mettre à l’abri de la tempête ? Pour quoi les gens d’ici sont-ils prêts à risquer leur vie ?",
        },
        {
          nom: "Conditions dangereuses",
          tag: "Passive",
          texte:
            "En raison des vents violents, du brouillard et de la couverture nuageuse de la méga-tempête, il est extrêmement difficile de s’orienter et de se déplacer dans cette région. Les PJ ne peuvent pas se déplacer dans le cadre d’un jet d’action sans réussir un jet de réaction d’Agilité.",
          questions:
            "Qui d’autre s’est perdu dans la tourmente ? Comment pouvez-vous les évacuer de la zone ?",
        },
        {
          nom: "Dépression explosive",
          tag: "Action",
          texte:
            "Dépensez une Peur pour provoquer un phénomène météorologique extrême, tel qu’un violent orage électrique ou une tornade, à l’endroit de votre choix. Chaque cible se trouvant à Courte portée de ce point doit réussir un jet de réaction en utilisant un trait de votre choix pour éviter d’être blessée par une averse de grêle, projetée en l’air, foudroyée par la foudre ou affectée par un effet similaire. Les cibles qui ratent subissent 2d10+2 dégâts du type de votre choix.",
          questions:
            "Les PJ ont-ils connu de pires conditions météorologiques ? Quels éléments présents dans les environs immédiats les PJ peuvent-ils utiliser pour se protéger ?",
        },
        {
          nom: "Coeur de tempête",
          tag: "Action",
          texte:
            "Dépensez une Peur pour révéler la batterie vivante de la Méga-tempête. Invoquez un géant des tempêtes ou un élémentaire d’eau supérieur à Longue portée d’un PJ, puis mettez-le immédiatement en avant. Tant que cet adversaire n’aura pas été vaincu, le compte à rebours du front orageux ne diminue pas. Quand cet adversaire est vaincu, la méga-tempête se termine.",
          questions:
            "Cette créature a-t-elle provoqué la tempête pour servir ses propres intérêts, ou est-elle au service d’une entité encore plus puissante ? Pourquoi a-t-elle choisi cet endroit pour le détruire ?",
        },
        {
          nom: "Panique dans les rues",
          tag: "Action",
          texte:
            "La méga-tempête sème la terreur et le chaos parmi les habitants. Décrivez comment elle met un PNJ en danger. Si le prochain PJ à être mis en avant n’utilise pas son action pour sauver le PNJ en danger, vous gagnez une Peur.",
          questions:
            "Qui profite de cette situation ? Qui sont censés être les dirigeants, et qu’est-ce qui leur est arrivé ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "taniere-du-dragon",
      nom: "Tanière du dragon",
      palier: 3,
      type: "Exploration",
      description:
        "Des amas d’or de bijoux et d’objets anciens au cœur d’un volcan en activité.",
      impulsions:
        "les attirer dans les niveaux inférieurs, les empêcher de fuir, les attirer avec des trésors, réveiller le dragon",
      difficulte: 16,
      adversaires: "Sbires du dragon (Drake, Vouivre), Jeune dragon de feu",
      aptitudes: [
        {
          nom: "Le dragon s'éveille",
          tag: "Passive",
          texte:
            "Compte à rebours de conséquence (8).\nLe dragon qui a amassé ce trésor dort quelque part sur, sous ou près de son butin. Activez le compte à rebours quand les PJ entrent dans la tanière. Quand il arrive à terme, le dragon se réveille et chaque PJ doit réussir un jet de réaction de Présence ou cocher un Stress. Pour chaque Stress coché de cette manière, gagnez une Peur.",
          questions: "Ou sommeille le dragon ? De quoi rêve-t-il ?",
        },
        {
          nom: "Amas de trésors",
          tag: "Passive",
          texte:
            "Au cœur de l’antre se trouve une montagne de trésors. Si le groupe souhaite localiser le trésor, il doit achever un compte à rebours de progression (12). Quand il arrive à terme, le groupe peut diminuer de 1 le compte à rebours de conséquence pour fouiller le tas de trésors en lançant un nombre de d12 égal à 1 + son palier sur la table des objets ou des consommables (ils choisissent).",
          questions:
            "Comment le groupe a-t-il eu connaissance de ce trésor ? Qu’espère-t-il y trouver ?",
        },
        {
          nom: "Activité volcanique",
          tag: "Action",
          texte:
            "Dépensez une Peur pour déclencher une éruption volcanique. Chaque PJ doit faire un jet de réaction d’Agilité. Les cibles qui échouent sont brûlées par des jets de lave et de flammes alors que le sol s’effondre autour d’elles et subissent 3d8+5 dégâts physiques. Celles qui réussissent subissent seulement la moitié des dégâts.",
          questions:
            "Quelles voies d’évacuation sont bloquées par la configuration changeante du volcan ? Comment les PJ se protègent-ils de la chaleur étouffante ?",
        },
        {
          nom: "Chiens de garde",
          tag: "Réaction",
          texte:
            "Lorsqu’un PJ rate un jet pour s’orienter dans l’antre, vous pouvez dépenser une Peur pour invoquer 1d6 Drakes et jusqu’à deux Vouivres, qui apparaissent à Courte portée d’un PJ et sont immédiatement mis en avant.",
          questions:
            "Pourquoi ces créatures servent-elles le dragon endormi ? Quels indices le groupe découvre-t-il qui laissent présager leur présence ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "royaume-astral",
      nom: "Royaume astral",
      palier: 3,
      type: "Traversée",
      description:
        "Un univers psychique d’énergie et d’émotions, où ceux qui ont un esprit fort peuvent redéfinir les règles de la réalité.",
      impulsions:
        "Attaquer leur psychisme, faire resurgir leurs peurs inconscientes, fausser leur perception des choses",
      difficulte: 16,
      adversaires:
        "Démon du désespoir, Étincelle élémentaire, Prêtre de la douleur, Vampires psychiques (Chef vampire, Enfant de la nuit)",
      aptitudes: [
        {
          nom: "Expérience extracorporelle",
          tag: "Passive",
          texte:
            "Le groupe ne se trouvant pas physiquement dans ce plan, les jets de Force, d’Agilité et de Finesse échouent automatiquement. De plus, lorsqu’un personnage devrait cocher un PB, il doit à la place perdre un Espoir ou cocher un Stress. S’il ne peut pas cocher un Stress, il doit effectuer un acte de mort.",
          questions:
            "En quoi la projection de votre manifestation mentale diffère-t-elle de votre apparence physique ? Laquelle considérez-vous comme votre véritable identité ?",
        },
        {
          nom: "Manifestations mentales",
          tag: "Passive",
          texte:
            "En réussissant un jet de Savoir, les PJ peuvent modifier l’environnement psychique, par exemple en inversant la gravité ou en faisant apparaître un escalier qui s’assemble instantanément. Un PJ peut utiliser une manifestation mentale une fois par scène pour obtenir un avantage lors d’un jet pour s’orienter dans le Royaume Astral.",
          questions:
            "Ce que vous manifestez est-il un souvenir tiré de la vie réelle ou le fruit de votre imagination ? Sur quel détail essentiel vous concentrezvous pour le rendre plus stable ?",
        },
        {
          nom: "La matière n’est qu’illusion",
          tag: "Passive",
          texte:
            "Compte à rebours (10). \nIci, le temps et la distance sont relatifs, et le simple fait de se déplacer dans cet espace exige un effort de volonté. Pour traverser le Royaume Astral, le groupe doit achever le compte à rebours en utilisant uniquement des jets de Savoir, d’Instinct ou de Présence. En cas d’échec avec Peur, un PJ subit 3d8 dégâts magiques directs.",
          questions:
            "Est-ce que vous vous orientez ici par la raison ou l’intuition ? En quoi est-ce différent ici ?",
        },
        {
          nom: "Adversaires astraux",
          tag: "Passive",
          texte:
            "Les adversaires du Royaume Astral sont immunisés contre les dégâts physiques, car ce sont des projections psychiques et non des êtres de chair et de sang.",
          questions:
            "En quoi la forme astrale d’un adversaire diffère-t-elle de sa forme physique ? Pourquoi ces projections psychiques sont-elles attirées par les PJ ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "desert-de-cristal",
      nom: "Désert de cristal",
      palier: 3,
      type: "Traversée",
      description:
        "Un paysage hostile et étrange, où se dressent des tours de cristal étincelantes",
      impulsions:
        "leur infliger de profondes coupures, briser leur psychisme, leur montrer leur véritable reflet",
      difficulte: 16,
      adversaires:
        "Volcillant adulte, Créatures artificielles, Étincelle élémentaire, Garde caveau, Spectre-murmure",
      aptitudes: [
        {
          nom: "Résonance harmonique",
          tag: "Passive",
          texte:
            "Les cristaux de cet endroit vibrent d’énergie magique. Un PJ peut utiliser un acte de pause pour tenter de s’Harmoniser à cet environnement en réussissant un jet d’Incantation. Tant qu’il est Harmonisé, le PJ a l’avantage à ses jets d’Incantation dans le désert de cristal. Le PJ se débarrasse de cet état quand il quitte le désert de cristal.",
          questions:
            "En quoi vous harmoniser avec ce lieu modifie-t-il votre expérience sensorielle de celui-ci ? Quel son ou quelle chanson de votre enfance cet endroit vous rappelle-t-il ?",
        },
        {
          nom: "Anomalies gravitationnelles",
          tag: "Action",
          texte:
            "Le panorama est parsemé de phénomènes étranges et localisés qui déforment les distances et les directions. Dépensez une Peur pour modifier la gravité à un endroit donné. Chaque cible à Courte portée de cet endroit doit effectuer un jet de réaction de Savoir pour définir sa nouvelle trajectoire. Les cibles qui ratent leur jet subissent 3d8+4 dégâts physiques et sont projetées en l’air et au loin. Les cibles qui réussissent doivent cocher un Stress ou subir la moitié des dégâts.",
          questions:
            "Que ressent-on lorsque son corps et son esprit luttent pour retrouver leur équilibre ? Y a-t-il un moyen d’en tirer profit ?",
        },
        {
          nom: "Reflet arcanique",
          tag: "Action",
          texte:
            "Dépensez une Peur pour permettre à un nombre illimité de PJ d’apercevoir, dans le cristal, le reflet de ce qu’ils étaient autrefois ou de ce qu’ils pourraient devenir. Les cibles doivent faire un jet de réaction d’Instinct. Celles qui réussissent entrevoient une version meilleure d’elles-mêmes et peuvent remplacer une Expérience. Celles qui échouent ont une vision de leur sombre passé, ou d’un avenir encore plus sombre, et doivent cocher un Stress. Vous gagnez une Peur pour chaque cible ayant échoué.",
          questions:
            "Qui les PJ voient-ils de l’autre côté du cristal ? Quels sentiments cela suscite-t-il chez eux ?",
        },
        {
          nom: "Terrain tranchant",
          tag: "Réaction",
          texte:
            "Lorsqu’un PJ rate un jet pour s’orienter dans le désert, il doit effectuer un jet de réaction de Finesse. En cas d’échec, il se coupe aux arêtes acérées du terrain. Des éclats de cristal magique s’incrustent dans leur blessure et grandissent peu à peu, les Cristallisant progressivement. Activer un compte à rebours de Cristallisation (1) pour ce PJ. Tant qu’il ne s’est pas débarrassé de cet état en réussissant un jet de Savoir, un PJ qui se Cristallise avance son compte à rebours de Cristallisation au début de chaque repos et subit un malus à son Esquive égal à sa valeur. Le compte à rebours se termine quand le PJ s’est débarrassé de cet état.",
          questions:
            "À quoi ressemble le cristal au fur et à mesure de sa croissance ? Quelle sensation procure-t-il ?",
        },
        {
          nom: "Brassage psychique",
          tag: "Réaction",
          texte:
            "Lorsque les PJ prennent un long repos, vous pouvez dépenser une Peur pour échanger leurs psychés. Rassemblez toutes les fiches de personnage des joueurs, puis mélangez-les et redistribuez-les au hasard. Chaque fiche de personnage est accompagnée des cartes de domaines et des aides de jeu correspondant à ce PJ. Un PJ peut regagner sa psyché s’il réussit un jet de Savoir ; il échange alors sa fiche avec le joueur qui détient sa fiche de personnage.",
          questions:
            "Qu’est-ce que cela fait de se retrouver dans la peau d’un autre ? Si vous pouviez choisir de lui ressembler sur un point, lequel choisiriez vous ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "tour-de-l-archimage",
      nom: "Tour de l'archimage",
      palier: 3,
      type: "Exploration",
      description:
        "Une tour d’une hauteur vertigineuse qui transperce les cieux et rayonne d’une incroyable puissance.",
      impulsions:
        "collecter de l’énergie magique, expulser les intrus, dévoiler l’inconnu, libérer des déflagrations d’énergie magique",
      difficulte: 16,
      adversaires:
        "Créations alchimiques (Chimère, Lamie, Manticore), Archimage",
      aptitudes: [
        {
          nom: "Défenses mystiques",
          tag: "Passive",
          texte:
            "Compte à rebours (12). \nPour escalader la tour, les PJ doivent achever le compte à rebours. En cas d’échec ou de jet avec Peur, ils déclenchent un des nombreux dangers et pièges magiques de l’archimage et subissent 3d10 dégâts magiques. En cas d’échec avec Peur, les dégâts infligés gagnent un bonus égal au niveau du PJ.",
          questions:
            "Que vous révèlent les conceptions des défenses de l’archimage sur son domaine d’expertise spécifique ? Quel élément caractéristique ou quelle touche distinctive les pièges et les obstacles ont-ils tous en commun ?",
        },
        {
          nom: "Aire de l'archimage",
          tag: "Passive",
          texte:
            "Le dernier étage de la tour abrite un laboratoire composé de nombreuses salles, bibliothèques et ateliers contenant tout le nécessaire pour étudier la magie la plus complexe. Un PJ avec un trait d’Incantation peut effectuer un jet de Savoir pour s’intéresser aux recherches de l’archimage. En cas de succès, il bénéficie d’un bonus de +1 à ses jets d’Incantation jusqu’à son prochain long repos. En cas d’échec, les choses tournent mal et il subit 3d8+4 dégâts magiques.",
          questions:
            "Quelle partie de cette zone vous attire le plus ? Que vous révèlent les notes de l’archimage ?",
        },
        {
          nom: "Adversaires amalgamés",
          tag: "Réaction",
          texte:
            "Dépensez une Peur pour invoquer deux adversaires à Courte portée d’un PJ. Chaque adversaire peut utiliser les capacités de l’autre comme s’il s’agissait des siennes.",
          questions:
            "Quelles créatures l’archimage a-t-il choisi de combiner ? Qu’espérait-il apprendre en faisant cela ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "convergence-la-cite-des-portails",
      nom: "Convergence, la cité des portails",
      palier: 4,
      type: "Social",
      description:
        "Une métropole tentaculaire, véritable carrefour de la création, où se rassemblent des personnalités influentes venues de tous les royaumes.",
      impulsions:
        "leur faire découvrir des coutumes étrangères, les confronter à une variété infinie qui donne le vertige, les tenter avec l’impossible",
      difficulte: 20,
      adversaires:
        "Êtres influents (Archinécromancien, Seigneur démon Berzug, Titan de feu seigneur de guerre, Grand séraphin, Monarque, Oracle funeste, Seigneur vampire), Voyageurs et Habitants (n’importe quelles créatures)",
      aptitudes: [
        {
          nom: "Abondance des impossibilités",
          tag: "Passive",
          texte:
            "Convergence est un carrefour où se croisent dieux, monstres, extraterrestres et toutes sortes de voyageurs interdimensionnels. La vie des mortels n’intéressant généralement pas ces êtres, les PJ ont un désavantage pour les jets d’action visant à les influencer, à moins qu’ils ne disposent d’un moyen de pression à leur encontre ou qu’ils sachent ce qui leur tient à cœur.",
          questions:
            "Quels genres d’êtres règnent actuellement sur la ville ? Quelles étranges coutumes pratiquent-ils ? Quel PJ est le plus déconcerté ou choqué par ces coutumes, et lequel les adopte comme siennes ?",
        },
        {
          nom: "Au cœur du Multivers",
          tag: "Passive",
          texte:
            "La cité de Convergence dispose d’un portail ou d’une porte menant à chaque royaume de l’existence.",
          questions:
            "Où (ou quand) le groupe souhaite-t-il se rendre ? Où se trouve ce portail, et qui contrôle cette zone ?",
        },
        {
          nom: "Inventaire infini",
          tag: "Passive",
          texte:
            "Cette ville a la solution à tous les problèmes, à condition de la trouver. Un PJ cherchant un objet particulier doté de propriétés extraordinaires peut effectuer un jet d’Instinct ou de Présence pour le trouver au marché pan-dimensionnel de la ville. _n• Succès critique. Le PJ trouve l’objet parfait, et le marchand qui le possède ne demande en échange qu’une chose insignifiante.\n• Succès avec Espoir. Le PJ trouve l’objet parfait et peut l’échanger contre un autre objet de valeur équivalente.\n• Succès avec Peur. Le PJ trouve l’objet parfait, mais le marchand qui le détient n’accepte de l’échanger que contre quelque chose que le groupe ne peut pas lui offrir… pour l’instant.\n• Tout échec. Le PJ coche un Stress, car il se lance dans une quête vaine et ne trouve rien. Le PJ peut cocher un autre Stress pour transformer ce résultat en un succès avec Peur.",
          questions:
            "Qui a l’objet dont a besoin le groupe ? Que veut-il en échange ?",
        },
        {
          nom: "Ne pas attirer l’attention",
          tag: "Passive",
          texte:
            "Compte à rebours (6). \n Puisque tout est possible à Convergence, la ville dispose d’une administration labyrinthique chargée d’édicter et de faire respecter les décrets régissant l’ensemble des échanges et des interactions entre les royaumes. Quand le groupe arrive à Convergence, déclenchez le compte à rebours. Il diminue quand un PJ fait quelque chose qui perturbe le délicat équilibre politique de la cité. Quand il arrive à terme, les PJ sont Recherchés jusqu’à ce qu’ils blanchissent leur nom auprès des autorités. Quand un PJ Recherché effectue un jet avec Peur, vous pouvez invoquer 1d4 Exécuteurs temporels qui apparaissent à Très courte portée, sont immédiatement mis en avant et tentent d’appréhender le groupe.",
          questions:
            "Qu’a fait le groupe (ou qu’envisage-t-il de faire) pour attirer l’attention et susciter la colère des responsables de la cité ? Comment peut-il régler ce problème ?",
        },
        {
          nom: "Une offre qu'on ne peut refuser",
          tag: "Action",
          texte:
            ". Convergence abrite un réseau fragile de factions rivales. Dépensez une Peur pour que l’une d’elles présente aux PJ une solution facile à un problème difficile en échange de leur allégeance. Si le groupe refuse, chaque PJ doit cocher un Stress et il ne pourra plus solliciter l’aide de cette faction à l’avenir.",
          questions:
            "Quelle faction apporte son soutien au groupe ? Contre qui veut-elle que le groupe agisse ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "royaume-de-la-lune",
      nom: "Royaume de la Lune",
      palier: 4,
      type: "Exploration",
      description:
        "Les ruines mystérieuses, lumineuses et isolées d’un royaume lunaire disparu depuis longtemps, où résonnent encore la magie oubliée et la technologie antique.",
      impulsions:
        "brouiller la frontière entre rêve et réalité, laisser la conscience aller et venir comme la marée, murmurer les échos d’une ancienne opulence",
      difficulte: 20,
      adversaires:
        "Faune locale (Cryptipyrale, Yufo), Esprit de la Souveraine de la lune (Archinécromancien), Reliques réactivées (Créature artificielle, Garde caveau)",
      aptitudes: [
        {
          nom: "Atmosphère onirique",
          tag: "Passive",
          texte:
            "Tout dans le Royaume de la lune semble vaporeux et issu d’un songe. Vos bonds vous propulsent loin et tous les bruits sont étouffés. L’atmosphère est chargée d’une poussière cristalline irisée qui change d’aspect en fonction des pensées ou des émotions et qui pourrait enregistrer des souvenirs du passé ou des visions de l’avenir. Une fois par scène, un PJ peut effectuer un jet d’Instinct pour déchiffrer les traces psychiques laissées par des événements passés.",
          questions:
            "Quelles odeurs ou sensations éthérées les PJ perçoivent-ils ? Comment l’atmosphère influence-t-elle leurs interactions ?",
        },
        {
          nom: "Ruines silencieuses",
          tag: "Passive",
          texte:
            "L’architecture imposante, aux teintes argentées et bleues, de la capitale est intacte, mais envahie par une flore bioluminescente qui clignote au rythme des marées lunaires. Un PJ qui réussit un jet de Finesse peut récolter une plante lunaire sans la tuer. Un PJ qui mange une ou plusieurs plantes lunaires vivantes bénéficie d’un bonus de +1 à ses jets d’Incantation jusqu’à son prochain long repos.",
          questions:
            "À quelle flore terrestre ces plantes lunaires ressemblent-elles ? Quel goût ont-elles, et quels effets physiques ont-elles sur celui qui les mange ?",
        },
        {
          nom: "Astrologium lunaire",
          tag: "Passive",
          texte:
            "Au sommet de la plus haute tour de la capitale se trouve une machine à rêves en cristal capable de faire revivre l’histoire. Un PJ qui réussit un jet de Savoir peut réparer la machine. Une fois la machine réparée, un PJ qui réussit un jet de Présence peut la faire fonctionner pour découvrir l’histoire de l’ascension et de la chute du Royaume de la lune.\n• Succès critique. Le PJ perçoit des informations claires sur les événements et les personnalités majeures de l’histoire du Royaume de la lune. Il gagne 1d4 Espoirs, qu’il peut répartir entre les membres du groupe avec lesquels il partage ses visions.\n• Succès avec Espoir. Le PJ perçoit des informations claires sur les événements et les personnalités majeures de l’histoire du Royaume de la lune.\n• N’importe quel résultat avec Peur. Le PJ ne perçoit que de brefs flashs et des sensations liés à la fin cataclysmique du royaume. Si le jet était un échec, l’esprit du PJ est submergé de visions et il subit 4d10+5 dégâts magiques.",
          questions:
            "À quoi ressemble cette machine et comment fonctionne-t-elle ? Que découvrent les PJ au sujet de l’histoire du Royaume de la lune ?",
        },
        {
          nom: "Le tombeau de la Souveraine de la Lune",
          tag: "Réaction",
          texte:
            "La dernière souveraine du Royaume de la lune repose dans un cercueil de sélénite, au plus profond de la citadelle. Effectuer un jet avec Peur en examinant sa chambre provoque l’apparition de son ombre maléfique qui s’éveille et attaque. Invoquez l’esprit de la Souveraine de la lune (Archinécromancien) à côté de son cercueil et mettez-la immédiatement en avant.",
          questions:
            "Qui l’a inhumée ici et pourquoi ? Peut-elle être ressuscitée ou bien la destruction de son esprit est-elle la seule issue possible ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "royaume-des-morts",
      nom: "Royaume des morts",
      palier: 4,
      type: "Traversée",
      description:
        "Une étendue d’eau paisible, apparemment infinie, dépourvue de couleur et de rires.",
      impulsions:
        "noyer dans le désespoir, absorber la vie, entraîner dans un sommeil sans fin",
      difficulte: 20,
      adversaires: "Tous (voir « Habitants marqués par la mort »)",
      aptitudes: [
        {
          nom: "Mer de pénombre",
          tag: "Passive",
          texte:
            "Ce royaume est un océan argenté sans limites, enveloppé de grisaille, où ni les étoiles ni l’horizon ne sont visibles. Les PJ sentent sur leurs jambes la force d’un courant subtil, mais il est trop faible pour troubler la surface lisse et miroitante de l’eau. Les jets d’action effectués pour se repérer dans ce royaume sont désavantagés.",
          questions:
            "Quels dangers se cachent sous la surface ? Comment trouver les limites d’un monde sans fin, et qu’y a-t-il au-delà ?",
        },
        {
          nom: "Le fardeau de l'éveil",
          tag: "Passive",
          texte:
            "Il est impossible de dormir ici. Lorsque le groupe se repose, chaque PJ peut choisir un seul acte de pause.",
          questions:
            "Quelles pensées empêchent les PJ de dormir ici ? Comment peuventils se soutenir mutuellement sans sombrer eux-mêmes dans le désespoir ?",
        },
        {
          nom: "Habitants touchés par la mort",
          tag: "Passive",
          texte:
            "Toutes les créatures mortelles finissent par traverser cet endroit au cours de leur voyage vers l’au-delà, mais celles qui s’y attardent ou y errent sont perverties et mutées par la pénombre. Tous les adversaires que le groupe rencontre ici sont des Ternis. Décrivez comment leur séjour ici les a transformés en quelque chose de pire que la mort. Quand un PJ subit des dégâts à cause de l’attaque d’un adversaire Terni, il doit aussi cocher un Stress. Si un PJ est vaincu ici, au lieu d’effectuer un acte de mort, il devient un adversaire Terni contrôlé par le MJ.",
          questions:
            "Pourquoi ces créatures refusent-elles de partir ? Y a-t-il une certaine logique dans les formes que la pénombre leur fait prendre ?",
        },
        {
          nom: "La froideur de la mort",
          tag: "Action",
          texte:
            "Dépensez une Peur pour forcer un PJ à effectuer un jet de réaction de Présence alors que la Mer de pénombre aspire la chaleur de son sang et de ses os. Sur un échec, il subit 4d10 dégâts magiques directs. Sur un succès, il doit cocher un Stress.",
          questions:
            "Qu’est-ce que cela fait de sentir sa volonté de vivre être lentement aspirée ? Comment se concentrer malgré le désespoir ?",
        },
        {
          nom: "Abandonnez tout espoir",
          tag: "Réaction",
          texte:
            "Lorsqu’un PJ dépense un Espoir dans le royaume des morts, il doit lancer un d6. Sur un résultat impair, il doit dépenser un Espoir supplémentaire ou perdre le bénéfice de l’Espoir déjà dépensé",
          questions:
            "En ce lieu maudit, quel regret ronge votre conscience ? Quels souvenirs vous retiennent encore au Royaume mortel ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "tribunal-du-temps",
      nom: "Tribunal du temps",
      palier: 4,
      type: "Événement",
      description:
        "Un ou plusieurs PJ sont arrachés de force à la ligne temporelle et traduits en justice pour crimes contre la continuité.",
      impulsions: "découvrir la vérité, rendre justice, annuler leurs pouvoirs",
      difficulte: 20,
      adversaires:
        "Luge (Monarque), Jury (Chœur sacré), Exécuteurs (Exécuteurs temporels)",
      aptitudes: [
        {
          nom: "Hors du temps",
          tag: "Passive",
          texte:
            "Le procès se déroule dans une dimension de poche qui existe au-delà de l’influence des autres royaumes. Ici, les PJ ne peuvent pas utiliser leurs aptitudes ou capacités. Chaque joueur doit ranger ses cartes de domaine dans son caveau.",
          questions:
            "À part la salle d’audience, qu’y a-t-il d’autre dans cette dimension de poche ? Quelles puissances maintiennent la barrière universelle qui protège cet endroit ?",
        },
        {
          nom: "Procès devant un jury",
          tag: "Passive",
          texte:
            "À l’issue de la procédure, le jury vote pour décider s’il convient d’acquitter ou de condamner le groupe. Lorsque la séance est ouverte, l’accusation présente ses arguments à l’encontre des PJ. Lancez un compte à rebours (9). Il diminue quand un PJ effectue un jet d’action. Quand il arrive à terme, les PJ et le MJ lancent leurs dés de Jugement. Si le total du groupe est supérieur ou égal à celui du MJ, les PJ sont acquittés.",
          questions:
            "Quels PJ sont jugés ? De quoi sont-ils accusés ? Quelles pénalités un verdict de culpabilité pourrait-il entraîner ?",
        },
        {
          nom: "Avocat de la défense",
          tag: "Passive",
          texte:
            "Un PJ peut effectuer un jet d’action pour plaider son innocence (par exemple, un jet de Savoir pour interpréter la lettre de la loi, un jet de Présence pour jouer sur les émotions du jury, ou un jet d’Instinct pour mettre en évidence les failles dans l’argumentation de l’accusation). Sur un succès, le groupe gagne un dé de Jugement (d6). Avec un succès critique, il en gagne deux. En cas d’échec, l’accusation réfute l’argument du PJ, et vous gagnez un dé de Jugement (d6).",
          questions:
            "Quel est le point faible du dossier de l’accusation ? Quel est le point fort de la défense du groupe ?",
        },
        {
          nom: "Avocat de l'accusation",
          tag: "Action",
          texte:
            "L’accusation présente un élément de preuve accablant (tel qu’un témoignage oculaire, des résultats d’analyses ou une pièce à conviction prélevée sur les lieux du crime), et vous gagnez un dé de Jugement (d6). Un PJ peut cocher un Stress pour tenter de réfuter un élément de preuve à l’aide d’un jet de réaction de Savoir, d’Instinct ou de Présence. Sur un succès, le groupe gagne le dé de Jugement à votre place. Sur un échec, vous gagnez un dé de Jugement supplémentaire (d6).",
          questions:
            "Qui dirige l’accusation, et quel est son lien avec le Conseil du Temps ? Sur quelle forme de magie ou de technologie ce tribunal s’appuie-t-il pour présenter et enregistrer les éléments de preuve ?",
        },
        {
          nom: "« Silence dans la salle ! »",
          tag: "Réaction",
          texte:
            "Lorsque les PJ tentent de s’échapper ou de mettre fin au procès par la force, invoquez à Courte portée un nombre d’Exécuteurs temporels égal au nombre de PJ présents dans la scène et mettez immédiatement l’un d’entre eux en avant.",
          questions:
            "L’autorité de ce tribunal mérite-t-elle le respect ? Outre la puissance du Conseil du Temps et de ses agents, qu’est-ce qui justifie leur contrôle de la ligne temporelle ?",
        },
      ],
      source: "Espoir et Peur (2027)",
    },
    {
      id: "poursuite-a-travers-richebourg",
      nom: "Poursuite à travers Richebourg",
      palier: 1,
      type: "Événement",
      description:
        "Poursuivre la voleuse de souhait à travers Richebourg pendant la fête d'anniversaire de Gerdi.",
      impulsions:
        "creuser l'écart entre les poursuivants et leur proie, désorienter et distraire, semer le groupe",
      difficulte: 12,
      adversaires:
        "Guet de la ville (Garde archer, Garde épéiste), Petits malfrats (Bandit du couteau sinueux, Laquais du Couteau sinueux), Festoyeurs (Courtisane, Courtisan, Voleur masqué, Baron marchand, Noble mesquin)",
      aptitudes: [
        {
          nom: "La poursuite commence",
          tag: "Passive",
          texte:
            "Au début de la scène, activez deux comptes à rebours dynamiques : un compte à rebours de progression (8) et un compte à rebours de conséquence (5). Si les PJ ont identifié la voleuse avant que le compte à rebours d'enquête de la scène précédente ne soit arrivé à son terme, réduisez le compte à rebours de progression de 2. Voir « Terminer la poursuite » pour savoir ce qui se passe quand le compte à rebours se termine.",
          questions:
            "La voleuse compte-t-elle davantage sur la discrétion, la rapidité ou ses talents d'acrobate pour s'échapper ? Vers quel quartier de la ville semble-t-elle se diriger ?",
        },
        {
          nom: "Mouvement de foule",
          tag: "Action",
          texte:
            "Dépensez une Peur pour que la foule des festivaliers isole un personnage du reste du groupe.",
          questions:
            "Où se dirige la foule des festoyeurs ? Comment le PJ égaré tente-t-il de rejoindre le groupe ?",
        },
        {
          nom: "Cachée à la vue de tous",
          tag: "Action",
          texte:
            "Dépensez une Peur pour que la voleuse se déguise en passant et se fonde dans la foule. Le PJ le plus proche doit réussir un jet de réaction d'Instinct pour la repérer, sinon le compte à rebours des conséquences est réduit de 1.",
          questions:
            "En qui la voleuse se déguise-t-elle ? Dans sa précipitation, comment se trahit-elle ?",
        },
      ],
      source: "La voleuse de souhaits",
    },
    {
      id: "conserver-la-tiare",
      nom: "Conserver la tiare",
      palier: 1,
      type: "Événement",
      description:
        "Empêcher le groupe de s'emparer de la tiare pendant qu'ils combattent la Voleuse de souhait.",
      impulsions:
        "détourner l'attention, disperser le groupe, se passer la tiare",
      difficulte: 12,
      adversaires:
        "Stabitha Plume-Noire (Voleuse de souhaits, Frelon), Complices (Assassins de la Plume-Noire, Arcanistes de la Plume-Noire)",
      aptitudes: [
        {
          nom: "Porter la couronne",
          tag: "Passive",
          texte:
            "Au début de la scène, la tiare se met à briller de la lumière des étoiles. La personne qui détient la tiare de Gerdi est Favorisée par le destin. Tant qu'elle est Favorisée, elle a l'avantage pour les jets d'action et ne peut pas être Cachée. Un combattant peut s'emparer de la tiare s'il réussit un jet d'action contre celui qui la porte. Le porteur laisse tomber la tiare s'il subit des dégâts Graves ou supérieurs.",
          questions:
            "En quoi la lumière des étoiles modifie-t-elle l'aspect de la tiare ? En quoi la tiare modifie-t-elle l'apparence de celui qui la détient ?",
        },
        {
          nom: "Passer la tiare",
          tag: "Action",
          texte:
            "Un adversaire lance la tiare à un allié situé jusqu'à Longue portée. Chaque personnage se trouvant à Très courte portée de la tiare peut effectuer un jet de réaction de Finesse contre celui qui la lance afin de l'intercepter.",
          questions:
            "Comment les adversaires communiquent-ils entre eux sans que les PJ ne se doutent de leurs intentions ? Comment les adversaires mettent-ils à profit leurs talents de discrétion et d'acrobatie pour se passer la tiare entre eux",
        },
      ],
      source: "La voleuse de souhaits",
    },
    {
      id: "chateau-de-vaudemer",
      nom: "Château de Vaudemer",
      palier: 2,
      type: "Social",
      description:
        "Une réunion dans un château féodal et les intrigues qui s'y trament.",
      impulsions:
        "faire monter la tension, nouer des alliances, user la volonté de combattre",
      difficulte: 14,
      adversaires:
        "Mercenaires (Lamesort, Maître d'armes, Persécuteur, Spadassin) ; Forces nobles (Chevalier du royaume, Conscrits, Escouade d'archers, Soldats d'élite)",
      aptitudes: [
        {
          nom: "Entrée secrète",
          tag: "Passive",
          texte:
            "Un PJ peut découvrir ou se souvenir d'un passage caché menant à l'intérieur du château avec un jet réussi d'Instinct ou de Connaissance.",
          questions:
            "Comment peuvent-ils s'en servir sans révéler cette voie aux assaillants ? Les défenseurs surveillent-ils déjà ce passage ?",
        },
        {
          nom: "L'occasion de tous les serments",
          tag: "Action",
          texte:
            "Dépensez une Peur pour offrir à un PJ une occasion en or ou la possibilité de satisfaire un objectif majeur, à condition qu'il accepte les termes d'un pacte (à votre discrétion). Le PJ doit réussir un jet de Réaction de Présence. En cas d'échec, il doit cocher 2 Stress ou accepter l'offre.",
          questions:
            "Que désirent les PJ avec une telle intensité qu'ils pourraient envisager de pactiser avec un pouvoir impitoyable ? Comment les nobles locaux (ou les marchands, ou la pègre) ont-ils découvert leurs désirs les plus intimes ?",
        },
        {
          nom: "Question de standing",
          tag: "Passive",
          texte:
            "Tant qu'un PJ se trouve dans la haute cour, et n'est pas lié à la noblesse, il subit un désavantage à ses jets de Présence pour toute action qui ne correspond pas aux traditions de Vaudemer.",
          questions:
            "Comment l'usage du langage rend-il difficile, même en paroles, d'imaginer d'autres manières de vivre ? Quels avantages évidents à la loyauté créent une tension dès qu'on évoque d'autres voies possibles ?",
        },
        {
          nom: "Des yeux partout",
          tag: "Réaction",
          texte:
            "Quand un PJ obtient un résultat avec Peur, dépensez une Peur pour qu'un loyal serviteur des complotistes (ou des Vaudemer) surprenne une conversation des PJ au château. Un PJ doit réussir un jet de Réaction d'Instinct pour remarquer que le groupe est écouté.",
          questions:
            "Comment les complotistes (ou les Vaudemer) ont-ils compromis ce témoin ? Qui est-il exactement ?",
        },
      ],
      source: "Les serments de Vaudemer",
    },
  ],
};
