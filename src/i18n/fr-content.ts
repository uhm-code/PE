/** Textes français des projets et du journal. Clés identiques à src/data/projects.ts. */

import type { Content } from './types.ts';

export const frContent: Content = {
  projects: {
    'casa-curva': {
      title: 'Casa Curva',
      subtitle: 'Une maison qui tient son jardin comme une main en creux',
      location: 'Auroville, Tamil Nadu',
      client: 'Privé',
      materials: ['Terre crue', 'Enduit de chaux', 'Teck récupéré'],
      summary:
        'Une maison de plain-pied dessinée d’un seul trait courbe autour d’un banian, pour que chaque pièce s’ouvre deux fois : à l’ombre et au soleil.',
      story: [
        'Le programme était banal — une maison pour deux personnes et beaucoup de livres — mais le terrain demandait autre chose. Il descendait vers l’ouest, avec un vieux banian au centre : un plan rectangulaire aurait signifié abattre l’arbre ou construire un couloir à côté. La maison est donc devenue un croissant, et l’arbre le milieu du plan.',
        'Les murs sont en terre crue issue du terrassement, mêlée d’un peu de chaux et laissée non scellée, si bien que les pièces changent légèrement de couleur avec la mousson. Rien dans la maison ne se rencontre à angle droit, sauf les bibliothèques, que les clients ont exigées et qui, à l’usage, opposent une belle obstination à toute cette courbure.',
      ],
      highlights: [
        'Un seul mur continu de terre crue, 41 m, coulé en neuf levées',
        'Chaque pièce s’ouvre sur la cour et sur un jardin extérieur',
        'Aucun couloir : la circulation est la partie la plus large de la courbe',
      ],
      awards: ['Prix régional de la construction en terre, 1981'],
    },
    'paviljoen-rond': {
      title: 'Pavillon Rond',
      subtitle: 'Une salle de lecture où il n’y a aucun angle où s’asseoir',
      location: 'Auroville, zone internationale',
      client: 'Bibliothèque de quartier d’Auroville',
      materials: ['Casuarina', 'Verre coulé', 'Fibre de coco'],
      summary:
        'Une salle de lecture publique circulaire, construite comme un anneau de nervures de casuarina avec un œil vitré en son centre.',
      story: [
        'Le pavillon est un anneau de 22 m de diamètre, ouvert de 6 m au sommet. Par temps couvert, la lumière arrive comme un cylindre doux ; en saison sèche, elle traverse le sol comme une horloge lente. Les nervures ont été taillées dans des casuarinas abattus dans la ceinture verte et assemblées en onze jours, sans grue.',
        'Les assises suivent le mur en un long banc continu. Il n’y a pas d’endroit évident pour s’isoler, et c’était voulu : les bibliothécaires voulaient une salle où lire en public soit convivial plutôt qu’exposé.',
      ],
      highlights: [
        '38 nervures de bois, toutes de longueur différente, issues d’arbres abattus sur place',
        'Acoustique réglée par un plafond de fibre de coco qui absorbe le médium',
        'Se démonte en six charrettes — la parcelle n’est prêtée que vingt ans',
      ],
      awards: ['Prix indien du bois d’œuvre, 1988 — mention'],
    },
    'teahouse-of-nine-arcs': {
      title: 'Pavillon de thé des neuf arcs',
      subtitle: 'Neuf ouvertures, une pièce, quatre saisons',
      location: 'Kodaikanal, Tamil Nadu',
      client: 'École de thé privée',
      materials: ['Bambou', 'Papier fait main', 'Galet de rivière'],
      summary:
        'Une salle de thé dont les murs sont neuf arcs peu profonds, chacun cadrant une partie différente du jardin et se fermant d’un panneau de papier.',
      story: [
        'Neuf arcs, neuf vues. La pièce est assez petite pour que les arcs se lisent comme une seule enceinte festonnée plutôt que comme neuf fenêtres ; mais chacun est posé à une profondeur différente, et le jardin arrive en neuf nuances de vert légèrement distinctes.',
        'Le sol est une dalle unique de pierre de rivière, usée là où l’on marche. Nous avons passé une saison à décider la hauteur de l’appui — 42 cm — parce que c’est la hauteur à laquelle un invité assis voit la mousse mais pas la clôture.',
      ],
      highlights: [
        'Neuf arcs à neuf profondeurs, de 12 à 40 cm',
        'Les panneaux de papier ferment la pièce sans l’étouffer',
        'Construite par trois charpentiers en un hiver de colline',
      ],
      awards: ['Prix du savoir-faire en architecture, Chennai, 1995'],
    },
    'cupula-library': {
      title: 'Bibliothèque Cúpula',
      subtitle: 'Une salle civique avec un dôme qui s’entend',
      location: 'Puducherry',
      client: 'Municipalité de Puducherry',
      materials: ['Béton de chaux', 'Terracotta', 'Teck'],
      summary:
        'Une bibliothèque de quartier organisée autour d’un dôme peu profond, avec des terrasses de lecture qui montent en spirale sur sa face intérieure.',
      story: [
        'Le dôme fait 31 m de diamètre pour 4 m de profondeur seulement — assez plat pour se lire comme un plafond soulevé plutôt qu’un monument. Sa face intérieure porte un habillage acoustique en béton de chaux, pressé d’un motif repris des tuiles du bâtiment voisin, plus vieux de deux siècles.',
        'Les terrasses montent à l’intérieur du dôme en une seule spirale. On entend tourner une page trois terrasses au-dessus de soi ; les bibliothécaires nous avaient prévenus, puis, au bout d’un mois, nous ont demandé de ne rien changer.',
      ],
      highlights: [
        'Dôme de 31 m en béton de chaux, coulé sur un cintre de terre',
        'Les terrasses montent en 3,5 tours jusqu’au lanterneau',
        'Rafraîchissement passif : le dôme aspire l’air par des conduits enterrés',
      ],
      awards: ['Prix d’architecture civique de l’Inde du Sud, 2003'],
    },
    'the-clay-ring': {
      title: 'L’Anneau de terre',
      subtitle: 'Douze chambres autour d’une cour d’eau',
      location: 'Auroville, ceinture verte',
      client: 'Maison d’hôtes privée',
      materials: ['Terre crue', 'Chaux', 'Pierre de taille'],
      summary:
        'Une petite maison d’hôtes construite en anneau : douze chambres courbes autour d’une cour d’eau peu profonde, rafraîchie par l’évaporation et l’ombre.',
      story: [
        'Douze chambres, aucun couloir, aucune porte qui se fait face. Chaque chambre est un segment d’anneau et chacune a une forme légèrement différente, car un anneau divisé en douze parties égales produit malgré tout douze pièces inégales — un fait que nous avons choisi de savourer plutôt que de corriger.',
        'La cour retient vingt centimètres d’eau. D’avril à octobre, elle abaisse la température des chambres de quatre degrés sans le moindre élément mécanique. En saison sèche, elle est vidée et devient l’endroit le plus silencieux du bâtiment.',
      ],
      highlights: [
        'Douze chambres, douze plans différents, un seul anneau',
        'La cour évaporative rafraîchit l’anneau d’environ 4 °C en été',
        'Murs en terre crue de 60 cm, faits de la terre du terrain',
      ],
      awards: ['Prix indien du design hôtelier, 2011'],
    },
    'rotunda-bathhouse': {
      title: 'Bains Rotonde',
      subtitle: 'Des bains publics construits à partir de trois cercles',
      location: 'Mahabalipuram, Tamil Nadu',
      client: 'Ville de Mahabalipuram',
      materials: ['Brique', 'Pierre', 'Fonte'],
      summary:
        'Trois rotondes imbriquées — chaude, tiède, froide — qui rétablissent une tradition de bain public à côté des anciens bassins du temple.',
      story: [
        'Trois cercles de tailles différentes, tangents l’un à l’autre, chacun avec sa température et son caractère acoustique. La salle chaude est petite et bruyante d’eau ; la froide est vaste et silencieuse ; la tiède, entre les deux, est celle où l’on parle.',
        'La brique vient d’une aile démolie du marché voisin, nettoyée à la main et posée dans le même appareil. Environ un tiers du bâtiment est, matériellement, un autre bâtiment.',
      ],
      highlights: [
        'Trois rotondes tangentes de 9, 14 et 21 m',
        '31 % de la brique provient d’une démolition voisine',
        'Tous les bassins sont de plain-pied et accessibles en fauteuil',
      ],
      awards: ['Prix du patrimoine vivant, 2018'],
    },
    'silo-sonata': {
      title: 'Sonate des silos',
      subtitle: 'Huit silos à grain, une salle de concert',
      location: 'Auroville, zone industrielle',
      client: 'Fondation culturelle d’Auroville',
      materials: ['Béton armé', 'Acier', 'Bois récupéré'],
      summary:
        'Huit silos à grain désaffectés creusés en salle de concert de 900 places, qui conservent les cylindres comme la salle elle-même.',
      story: [
        'Les huit cylindres ont été vidés plutôt que démolis. Leurs parois sont devenues les murs de la salle ; les vides entre eux, des foyers, des buvettes et des escaliers. Seuls deux éléments structurels neufs ont été ajoutés, tous deux circulaires.',
        'Le programme acoustique demandait une boîte à chaussures. Nous avons livré huit cylindres et beaucoup d’argumentation ; après la première répétition, les musiciens ont demandé qu’on laisse le béton non peint. Il l’est resté.',
      ],
      highlights: [
        '8 cylindres conservés ; 0 démoli',
        'Structure neuve limitée à deux noyaux circulaires',
        'Temps de réverbération de 2,1 s, mesuré, sans amplification',
      ],
      awards: ['Prix de la réaffectation, 2022', 'Prix de l’acoustique des salles de concert, 2023'],
    },
    'sunroom-for-two': {
      title: 'La Chambre du soleil',
      subtitle: 'Une pièce de 34 m² qui suit le soleil',
      location: 'Auroville, Tamil Nadu',
      client: 'Privé',
      materials: ['Bois lamellé-collé', 'Fibre de coco', 'Enduit d’argile'],
      summary:
        'Un atelier de jardin pour deux illustrateurs : une pièce ronde, un bureau courbe et une fenêtre qui suit l’après-midi.',
      story: [
        'Une seule pièce ronde au fond d’un jardin, 6,6 m de diamètre, avec un bureau courbe qui longe le mur sur quatre mètres. La toiture est un cône de lamellé-collé qui se soulève de 30 cm en son centre — assez pour tirer l’air chaud vers une couronne de petites ouvertures.',
        'Le chantier a commencé en janvier et doit s’achever avant la mousson. Les clients ont demandé, raisonnablement, que le bureau soit terminé en premier.',
      ],
      highlights: [
        'Une pièce de 6,6 m de diamètre, sans angle',
        'Bureau courbe de 4 m en une seule pièce lamellée-collée',
        'Murs en fibre de coco enduite d’argile, respirants et réparables',
      ],
      awards: [],
    },
  },

  journal: [
    {
      slug: 'against-the-right-angle',
      title: 'Contre l’angle droit',
      body: [
        'Un angle droit n’est pas neutre. C’est une décision sur la façon dont quelqu’un va se déplacer, sur l’endroit où il s’arrêtera, sur ce qu’il pourra voir sans tourner la tête. Nous en construisons des millions, puis nous nous demandons pourquoi les bâtiments ressemblent à de la paperasse.',
        'Ici, la terre rouge et la mousson décident beaucoup. Un mur droit reçoit le soleil de midi en plein fouet ; un mur courbe le fait glisser. Ce n’est pas une préférence esthétique, c’est une question de température à quatre heures de l’après-midi.',
        'Ce contre quoi je suis, au fond, ce n’est pas l’angle, c’est l’évidence. L’angle devrait avoir à se défendre, comme une courbe.',
      ],
    },
    {
      slug: 'nine-arcs-nine-depths',
      title: 'Neuf arcs, neuf profondeurs',
      body: [
        'Le pavillon de thé m’a appris qu’une forme répétée n’est intéressante que répétée imparfaitement. Neuf arcs identiques auraient été un diagramme. Neuf arcs à neuf profondeurs sont devenus une pièce.',
        'Nous avons construit trois maquettes grandeur réelle à l’atelier et nous nous sommes assis dans chacune un après-midi. Les écarts allaient de 8 à 30 cm. Tout le monde les distinguait immédiatement, et personne ne savait dire pourquoi. C’est à cette échelle qu’on habite vraiment un bâtiment.',
      ],
    },
    {
      slug: 'what-the-silo-kept',
      title: 'Ce que le silo a gardé',
      body: [
        'La réaffectation se raconte d’ordinaire comme une économie. C’est aussi une négociation avec un bâtiment qui a des opinions. Les silos avaient des parois de 400 mm et aucune fenêtre, et toutes nos premières esquisses cherchaient à les adoucir.',
        'Les musiciens ont tranché. Ils sont entrés dans les cylindres vides, ont chanté un accord, et nous ont demandé de laisser le béton tranquille. La salle finale est à 71 % de matière d’origine en volume, et les parties que nous avons ajoutées sont les choses les plus discrètes de la pièce.',
      ],
    },
    {
      slug: 'notes-on-a-round-house',
      title: 'Notes sur une maison ronde',
      body: [
        'Tout le monde vous prévient au sujet des meubles. Oui, une pièce ronde est ingrate pour un buffet. Mais une pièce ronde est généreuse avec un lit, une natte, une chaise et quelqu’un qui lit à l’ombre, c’est-à-dire l’essentiel de ce à quoi sert une maison ici.',
        'La vraie difficulté, c’est la porte. Dans une courbe, il faut convaincre un chambranle d’être droit, ou épaissir tout le mur pour le recevoir. À Casa Curva, nous avons épaissi le mur et transformé les tableaux en bancs.',
      ],
    },
  ],
};
