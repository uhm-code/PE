/** Textes français des projets et du journal. Clés identiques à src/data/projects.ts. */

import type { Content } from './types.ts';

export const frContent: Content = {
  projects: {
    'casa-curva': {
      title: 'Casa Curva',
      subtitle: 'Une maison qui tient son jardin comme une main en creux',
      location: 'Oaxaca, Mexique',
      client: 'Privé',
      materials: ['Terre crue', 'Enduit de chaux', 'Pin récupéré'],
      summary:
        'Une maison de plain-pied dessinée d’un seul trait courbe autour d’une cour, pour que chaque pièce s’ouvre deux fois : à l’ombre et au soleil.',
      story: [
        'Le programme était banal — une maison pour deux personnes et beaucoup de livres — mais le terrain demandait autre chose. Il était en pente, avec un jacaranda au centre : un plan rectangulaire aurait signifié abattre l’arbre ou construire un couloir à côté. La maison est donc devenue un croissant, et l’arbre le milieu du plan.',
        'Les murs sont en terre crue issue du terrassement, mêlée d’un peu de chaux et laissée non scellée, si bien que les pièces changent légèrement de couleur avec la saison. Rien dans la maison ne se rencontre à angle droit, sauf les bibliothèques, que les clients ont exigées et qui, à l’usage, opposent une belle obstination à toute cette courbure.',
      ],
      highlights: [
        'Un seul mur continu de terre crue, 41 m, coulé en neuf levées',
        'Chaque pièce s’ouvre sur la cour et sur un jardin extérieur',
        'Aucun couloir : la circulation est la partie la plus large de la courbe',
      ],
      awards: ['Prix régional de la construction en terre, 2024'],
    },
    'paviljoen-rond': {
      title: 'Paviljoen Rond',
      subtitle: 'Un pavillon de lecture où il n’y a aucun angle où s’asseoir',
      location: 'Rotterdam, Pays-Bas',
      client: 'Fondation Dockyard Reading Rooms',
      materials: ['Bois lamellé-croisé', 'Verre coulé', 'Liège'],
      summary:
        'Une salle de lecture publique circulaire dans un ancien chantier naval, construite comme un anneau de nervures de bois avec un œil vitré en son centre.',
      story: [
        'Le pavillon est un anneau de 22 m de diamètre, ouvert de 6 m au sommet. Par temps gris, la lumière arrive comme un cylindre doux ; par temps clair, elle traverse le sol comme une horloge lente. Les nervures ont été taillées dans un seul épicéa abattu dans la forêt municipale, puis assemblées en onze jours, sans grue assez grande pour exiger un permis.',
        'Les assises suivent le mur en un long banc continu. Il n’y a pas d’endroit évident pour s’isoler, et c’était voulu : les bibliothécaires voulaient une salle où lire en public soit convivial plutôt qu’exposé.',
      ],
      highlights: [
        '38 nervures de bois, toutes de longueur différente, issues d’un seul arbre',
        'Acoustique réglée par un plafond de liège qui absorbe le médium',
        'Se démonte en 6 camions — le bail n’est que de 20 ans',
      ],
      awards: ['Prix néerlandais du bois, 2022 — mention'],
    },
    'teahouse-of-nine-arcs': {
      title: 'Maison de thé des neuf arcs',
      subtitle: 'Neuf ouvertures, une pièce, quatre saisons',
      location: 'Kyoto, Japon',
      client: 'École de thé privée',
      materials: ['Cyprès hinoki', 'Papier washi', 'Galet de rivière'],
      summary:
        'Une salle de thé dont les murs sont neuf arcs peu profonds, chacun cadrant une partie différente du jardin et se fermant d’un panneau de papier.',
      story: [
        'Neuf arcs, neuf vues. La pièce est assez petite pour que les arcs se lisent comme une seule enceinte festonnée plutôt que comme neuf fenêtres ; mais chacun est posé à une profondeur différente, et le jardin arrive en neuf nuances de vert légèrement distinctes.',
        'Le sol est une dalle unique de pierre de rivière, usée là où l’on marche. Nous avons passé une saison à décider la hauteur de l’appui — 42 cm — parce que c’est la hauteur à laquelle un invité assis voit la mousse mais pas la clôture.',
      ],
      highlights: [
        'Neuf arcs à neuf profondeurs, de 12 à 40 cm',
        'Les panneaux de papier ferment la pièce sans l’étouffer',
        'Construite par trois charpentiers en un hiver',
      ],
      awards: ['Prix Kansai de l’artisanat en architecture, 2020'],
    },
    'cupula-library': {
      title: 'Bibliothèque Cúpula',
      subtitle: 'Une salle civique avec un dôme qui s’entend',
      location: 'Lisbonne, Portugal',
      client: 'Câmara Municipal de Lisboa',
      materials: ['Béton de chaux', 'Azulejo', 'Chêne'],
      summary:
        'Une bibliothèque de quartier organisée autour d’un dôme peu profond, avec des terrasses de lecture qui montent en spirale sur sa face intérieure.',
      story: [
        'Le dôme fait 31 m de diamètre pour 4 m de profondeur seulement — assez plat pour se lire comme un plafond soulevé plutôt qu’un monument. Sa face intérieure porte un habillage acoustique en béton de chaux, pressé d’un motif repris des carreaux du bâtiment voisin, plus vieux de 200 ans et nettement plus célèbre.',
        'Les terrasses montent à l’intérieur du dôme en une seule spirale. On entend tourner une page trois terrasses au-dessus de soi ; les bibliothécaires nous avaient prévenus, puis, au bout d’un mois, nous ont demandé de ne rien changer.',
      ],
      highlights: [
        'Dôme de 31 m en béton de chaux, 4 m de profondeur, coulé sur un cintre de terre',
        'Les terrasses montent en 3,5 tours jusqu’au lanterneau',
        'Rafraîchissement passif : le dôme aspire l’air par des conduits enterrés',
      ],
      awards: ['Prix ibérique d’architecture civique, 2023'],
    },
    'the-clay-ring': {
      title: 'L’Anneau de terre',
      subtitle: 'Douze chambres autour d’une cour d’eau',
      location: 'Marrakech, Maroc',
      client: 'Riad Nūr (exploitant privé)',
      materials: ['Pisé', 'Tadelakt', 'Zellige'],
      summary:
        'Une petite maison d’hôtes construite en anneau : douze chambres courbes autour d’une cour d’eau peu profonde, rafraîchie par l’évaporation et l’ombre.',
      story: [
        'Douze chambres, aucun couloir, aucune porte qui se fait face. Chaque chambre est un segment d’anneau et chacune a une forme légèrement différente, car un anneau divisé en douze parties égales produit malgré tout douze pièces inégales — un fait que nous avons choisi de savourer plutôt que de corriger.',
        'La cour retient 20 cm d’eau. D’avril à octobre, elle abaisse la température des chambres de quatre degrés sans le moindre élément mécanique. En hiver, elle est vidée et devient l’endroit le plus silencieux du bâtiment.',
      ],
      highlights: [
        'Douze chambres, douze plans différents, un seul anneau',
        'La cour évaporative rafraîchit l’anneau d’environ 4 °C en été',
        'Murs en pisé de 60 cm, faits de la terre du terrain',
      ],
      awards: ['Prix nord-africain du design hôtelier, 2025'],
    },
    'rotunda-bathhouse': {
      title: 'Bains Rotonde',
      subtitle: 'Des bains publics construits à partir de trois cercles',
      location: 'Budapest, Hongrie',
      client: 'Ville de Budapest',
      materials: ['Brique', 'Terrazzo', 'Fonte'],
      summary:
        'Trois rotondes imbriquées — chaude, tiède, froide — qui rétablissent une tradition de bain public sur un terrain qui accueille des bains depuis 1889.',
      story: [
        'Trois cercles de tailles différentes, tangents l’un à l’autre, chacun avec sa température et son caractère acoustique. La salle chaude est petite et bruyante d’eau ; la froide est vaste et silencieuse ; la tiède, entre les deux, est celle où l’on parle.',
        'La brique vient de l’aile démolie des bains d’origine, nettoyée à la main et posée dans le même appareil. Environ un tiers du bâtiment est, matériellement, le bâtiment qui se trouvait là avant.',
      ],
      highlights: [
        'Trois rotondes tangentes de 9, 14 et 21 m',
        '31 % de la brique provient du bâtiment de 1889',
        'Tous les bassins sont de plain-pied et accessibles en fauteuil',
      ],
      awards: ['Prix européen de l’intervention patrimoniale, 2019'],
    },
    'silo-sonata': {
      title: 'Sonate des silos',
      subtitle: 'Huit silos à grain, une salle de concert',
      location: 'Anvers, Belgique',
      client: 'Port of Antwerp Cultural Trust',
      materials: ['Béton armé', 'Acier Corten', 'Frêne'],
      summary:
        'Un terminal céréalier désaffecté creusé en salle de concert de 900 places, qui conserve les huit cylindres des silos comme la salle elle-même.',
      story: [
        'Les huit cylindres ont été vidés plutôt que démolis. Leurs parois sont devenues les murs de la salle ; les vides entre eux, des foyers, des bars et des cages d’escalier. Seuls deux éléments structurels neufs ont été ajoutés, tous deux circulaires.',
        'Le programme acoustique demandait une boîte à chaussures. Nous avons livré huit cylindres et beaucoup d’argumentation ; après la première répétition, l’orchestre a demandé qu’on laisse le béton non peint. Il l’est resté.',
      ],
      highlights: [
        '8 cylindres conservés ; 0 démoli',
        'Structure neuve limitée à deux noyaux circulaires',
        'Temps de réverbération de 2,1 s, mesuré, sans amplification',
      ],
      awards: [
        'Prix flamand de la réaffectation, 2021',
        'Prix de l’acoustique des salles de concert, 2021',
      ],
    },
    'sunroom-for-two': {
      title: 'La Chambre du soleil',
      subtitle: 'Une pièce de 34 m² qui suit le soleil',
      location: 'Copenhague, Danemark',
      client: 'Privé',
      materials: ['Bois lamellé-collé', 'Isolation de lin', 'Enduit d’argile'],
      summary:
        'Un atelier de jardin pour deux illustrateurs : une pièce ronde, un bureau courbe et une fenêtre qui suit l’après-midi.',
      story: [
        'Une seule pièce ronde au fond d’un jardin, 6,6 m de diamètre, avec un bureau courbe qui longe le mur sur 4 m. La toiture est un cône de lamellé-collé qui se soulève de 30 cm en son centre — assez pour tirer l’air chaud vers une couronne de petites ouvertures.',
        'Le chantier a commencé en mars et doit s’achever avant l’hiver. Les clients ont demandé, raisonnablement, que le bureau soit terminé en premier.',
      ],
      highlights: [
        'Une pièce de 6,6 m de diamètre, sans angle',
        'Bureau courbe de 4 m en une seule pièce lamellée-collée',
        'Murs en lin enduit d’argile, respirants et réparables',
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
        'Les courbes ne sont pas automatiquement plus douces. Une courbe sans raison n’est qu’un angle droit mieux élevé. Le test que j’utilise est simple : la courbe dit-elle quelque chose du terrain, de la lumière, ou de la manière dont on marchera ? Sinon, redressez-la.',
        'Ce contre quoi je suis, au fond, ce n’est pas l’angle, c’est l’évidence. L’angle devrait avoir à se défendre, comme une courbe.',
      ],
    },
    {
      slug: 'nine-arcs-nine-depths',
      title: 'Neuf arcs, neuf profondeurs',
      body: [
        'La maison de thé m’a appris qu’une forme répétée n’est intéressante que répétée imparfaitement. Neuf arcs identiques auraient été un diagramme. Neuf arcs à neuf profondeurs sont devenus une pièce.',
        'Nous avons construit trois maquettes grandeur réelle à l’atelier et nous nous sommes assis dans chacune un après-midi. Les écarts allaient de 8 à 30 cm. Tout le monde les distinguait immédiatement, et personne ne savait dire pourquoi. C’est à cette échelle qu’on habite vraiment un bâtiment.',
      ],
    },
    {
      slug: 'what-the-silo-kept',
      title: 'Ce que le silo a gardé',
      body: [
        'La réaffectation se raconte d’ordinaire comme une économie. C’est aussi une négociation avec un bâtiment qui a des opinions. Les silos avaient des parois de 400 mm et aucune fenêtre, et toutes nos premières esquisses cherchaient à les adoucir.',
        'L’orchestre a tranché. Ils sont entrés dans les cylindres vides, ont chanté un accord, et nous ont demandé de laisser le béton tranquille. La salle finale est à 71 % de matière d’origine en volume, et les parties que nous avons ajoutées sont les choses les plus discrètes de la pièce.',
      ],
    },
    {
      slug: 'notes-on-a-round-house',
      title: 'Notes sur une maison ronde',
      body: [
        'Tout le monde vous prévient au sujet des meubles. Oui, une pièce ronde est ingrate pour un buffet. Mais une pièce ronde est généreuse avec une table, un lit, une chaise et quelqu’un qui lit, c’est-à-dire l’essentiel de ce à quoi sert une maison.',
        'La vraie difficulté, c’est la porte. Dans une courbe, il faut convaincre un chambranle d’être droit, ou épaissir tout le mur pour le recevoir. À Casa Curva, nous avons épaissi le mur et transformé les tableaux en bancs.',
      ],
    },
  ],
};
