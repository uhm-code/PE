/** Textos de proyectos y diario — español. Las claves coinciden con src/data/projects.ts. */

import type { Content } from './types.ts';

export const esContent: Content = {
  projects: {
    'casa-curva': {
      title: 'Casa Curva',
      subtitle: 'Una casa que sostiene su jardín como una mano ahuecada',
      location: 'Auroville, Tamil Nadu',
      client: 'Privado',
      materials: ['Tierra apisonada', 'Revoco de cal', 'Teca recuperada'],
      summary:
        'Una casa de una sola planta dibujada como una curva continua alrededor de un baniano, de modo que cada estancia se abre dos veces: a la sombra y al sol.',
      story: [
        'El encargo era conocido — una casa para dos personas y muchísimos libros —, pero el terreno pedía otra cosa. Caía hacia el oeste con un baniano viejo en el centro, y un plano rectangular habría significado talar el árbol o construir un pasillo a su lado. Así que la casa se volvió media luna y el árbol pasó a ser el centro del plano.',
        'Los muros son de tierra apisonada sacada de la excavación, mezclada con un poco de cal y dejada sin sellar, así que las estancias cambian ligeramente de color con el monzón. Nada en la casa se encuentra en ángulo recto salvo las estanterías, que los clientes exigieron y que, al final, quedan agradablemente tozudas frente a tanta curva.',
      ],
      highlights: [
        'Un muro continuo de tierra apisonada, de 41 m, ejecutado en nueve tongadas',
        'Todas las estancias se abren al patio y a un jardín exterior',
        'Sin pasillo: la circulación es la parte más ancha de la curva',
      ],
      awards: ['Premio Regional de Construcción en Tierra, 1981'],
    },
    'paviljoen-rond': {
      title: 'Pabellón Redondo',
      subtitle: 'Una sala de lectura sin esquinas donde sentarse',
      location: 'Auroville, Zona Internacional',
      client: 'Biblioteca de barrio de Auroville',
      materials: ['Casuarina', 'Vidrio colado', 'Tablero de fibra de coco'],
      summary:
        'Una sala pública de lectura circular construida como un solo anillo de costillas de casuarina con un óculo acristalado en el centro.',
      story: [
        'El pabellón es un anillo de 22 m de diámetro, con una abertura de 6 m en la parte superior. En un día gris la luz llega como un cilindro suave; en la estación seca se desplaza por el suelo como un reloj lento. Las costillas se cortaron de casuarinas taladas en el Cinturón Verde y se montaron en once días sin grúa.',
        'Los asientos siguen el muro en un banco largo y continuo. No hay un sitio evidente para sentarse solo, y eso fue deliberado: los bibliotecarios querían una sala donde leer en público resultara compañero y no una exposición.',
      ],
      highlights: [
        '38 costillas de madera, cada una de distinta longitud, de árboles talados en el lugar',
        'Acústica ajustada con un techo de fibra de coco que absorbe el registro medio',
        'Se desmonta sobre seis carros: la parcela solo está cedida veinte años',
      ],
      awards: ['Premio Indio de la Madera, 1988 — mención'],
    },
    'teahouse-of-nine-arcs': {
      title: 'Pabellón de té de los nueve arcos',
      subtitle: 'Nueve aberturas, una sala, cuatro estaciones',
      location: 'Kodaikanal, Tamil Nadu',
      client: 'Escuela de té privada',
      materials: ['Bambú', 'Papel hecho a mano', 'Piedra de río'],
      summary:
        'Una sala de té cuyos muros son nueve arcos poco profundos, cada uno enmarcando una parte distinta del jardín y cerrado con una pantalla de papel.',
      story: [
        'Nueve arcos, nueve vistas. La sala es lo bastante pequeña para que los arcos se lean como un único recinto festoneado y no como nueve ventanas separadas, pero cada uno está a una profundidad distinta, así que el jardín llega en nueve tonos de verde ligeramente diferentes.',
        'El suelo es una sola losa de piedra de río, gastada donde la gente pisa. Pasamos una estación entera decidiendo la altura del antepecho — 42 cm al final — porque es la altura a la que un invitado sentado ve el musgo pero no la valla.',
      ],
      highlights: [
        'Nueve arcos a nueve profundidades, de 12 cm a 40 cm',
        'Las pantallas de papel cierran la sala sin sellarla',
        'Construido por tres carpinteros a lo largo de un invierno de montaña',
      ],
      awards: ['Premio de Artesanía en Arquitectura, Chennai, 1995'],
    },
    'cupula-library': {
      title: 'Biblioteca Cúpula',
      subtitle: 'Una sala pública con una cúpula que se puede oír',
      location: 'Puducherry',
      client: 'Municipio de Puducherry',
      materials: ['Limecrete', 'Terracota', 'Teca'],
      summary:
        'Una biblioteca de barrio organizada en torno a una cúpula poco profunda, con terrazas de lectura que suben en espiral por su cara interior.',
      story: [
        'La cúpula mide 31 m de diámetro y solo 4 m de flecha — lo bastante plana para leerse como un techo elevado y no como un monumento. Su cara inferior lleva un revestimiento acústico de limecrete prensado con un dibujo tomado de los azulejos del edificio vecino, dos siglos más antiguo.',
        'Las terrazas suben por el interior de la cúpula en una sola espiral. Se oye pasar una página tres terrazas más arriba, algo que los bibliotecarios nos advirtieron y que, un mes después, nos pidieron que no cambiáramos.',
      ],
      highlights: [
        'Cúpula de limecrete de 31 m, 4 m de flecha, hormigonada in situ sobre un encofrado de tierra perdido',
        'Las terrazas de lectura giran 3,5 vueltas hasta el lucernario',
        'Refrigeración pasiva: la cúpula aspira aire por tubos enterrados',
      ],
      awards: ['Premio de Arquitectura Pública del Sur de la India, 2003'],
    },
    'the-clay-ring': {
      title: 'El anillo de barro',
      subtitle: 'Doce habitaciones alrededor de un patio de agua',
      location: 'Auroville, Cinturón Verde',
      client: 'Casa de huéspedes privada',
      materials: ['Tierra apisonada', 'Cal', 'Piedra labrada'],
      summary:
        'Una pequeña casa de huéspedes construida como un anillo de doce habitaciones curvas en torno a un patio de agua poco profundo, refrescado por la evaporación y la sombra.',
      story: [
        'Doce habitaciones, sin pasillos, sin puertas que se miren unas a otras. Cada habitación es un segmento del anillo y cada una tiene una forma ligeramente distinta, porque un anillo dividido en doce partes iguales sigue produciendo doce habitaciones desiguales — un hecho que decidimos disfrutar en lugar de corregir.',
        'El patio contiene 20 cm de agua. Entre abril y octubre baja cuatro grados la temperatura de las habitaciones que lo rodean sin una sola pieza mecánica. En la estación seca se vacía y se convierte en el lugar más silencioso del edificio.',
      ],
      highlights: [
        'Doce habitaciones, doce plantas distintas, un solo anillo',
        'El patio evaporativo refresca el anillo unos 4 °C en verano',
        'Muros de tierra apisonada de 60 cm, hechos con la tierra del lugar',
      ],
      awards: ['Premio Indio de Diseño Hotelero, 2011'],
    },
    'rotunda-bathhouse': {
      title: 'Baños Rotonda',
      subtitle: 'Un baño público construido a partir de tres círculos',
      location: 'Mahabalipuram, Tamil Nadu',
      client: 'Ayuntamiento de Mahabalipuram',
      materials: ['Ladrillo', 'Piedra', 'Fundición'],
      summary:
        'Tres rotondas entrelazadas — caliente, templada, fría — que recuperan una tradición de baño público junto a los antiguos estanques de los templos.',
      story: [
        'Tres círculos de tamaños distintos, tangentes entre sí, cada uno con su temperatura y su carácter acústico. La sala caliente es pequeña y ruidosa de agua; la fría es grande y silenciosa; la templada, entre ambas, es donde la gente habla.',
        'El ladrillo se recuperó de un ala demolida del mercado vecino, se limpió a mano y se colocó con la misma trabazón. Cerca de un tercio del edificio es, materialmente, otro edificio.',
      ],
      highlights: [
        'Tres rotondas tangentes de 9 m, 14 m y 21 m',
        'El 31 % del ladrillo procede de una demolición cercana',
        'Todas las piscinas son sin escalones y accesibles en silla de ruedas',
      ],
      awards: ['Premio del Patrimonio Vivo, 2018'],
    },
    'silo-sonata': {
      title: 'Sonata de silos',
      subtitle: 'Ocho silos de grano, una sala de conciertos',
      location: 'Auroville, Zona Industrial',
      client: 'Fundación Cultural de Auroville',
      materials: ['Hormigón armado', 'Acero', 'Madera recuperada'],
      summary:
        'Ocho silos de grano en desuso vaciados para convertirse en una sala de conciertos de 900 plazas, conservando los cilindros como sala.',
      story: [
        'Los ocho cilindros se vaciaron en lugar de demolerse. Sus muros pasaron a ser los muros de la sala; los huecos entre ellos, vestíbulos, barras de té y escaleras. Solo se añadieron dos elementos estructurales nuevos, ambos circulares.',
        'El programa acústico pedía una caja de zapatos. Les dimos ocho cilindros y mucha persuasión, y tras el primer ensayo los músicos preguntaron si se podía dejar el hormigón sin pintar. Se dejó.',
      ],
      highlights: [
        '8 cilindros de silo conservados; 0 demolidos',
        'La estructura nueva se limita a dos núcleos circulares',
        'Tiempo de reverberación de 2,1 s, medido, sin amplificación',
      ],
      awards: ['Premio de Reutilización Adaptativa, 2022', 'Premio de Acústica de Salas de Concierto, 2023'],
    },
    'sunroom-for-two': {
      title: 'La habitación del sol',
      subtitle: 'Una estancia de 34 m² que sigue al sol',
      location: 'Auroville, Tamil Nadu',
      client: 'Privado',
      materials: ['Madera laminada encolada', 'Aislamiento de fibra de coco', 'Revoco de arcilla'],
      summary:
        'Un estudio de jardín para dos ilustradoras: una estancia redonda, un escritorio curvo y una ventana que sigue la tarde.',
      story: [
        'Una sola estancia redonda en un jardín trasero, de 6,6 m de diámetro, con un escritorio curvo que sigue el muro a lo largo de 4 m. La cubierta es un cono poco profundo de madera laminada que se eleva 30 cm en el centro, lo justo para arrastrar el aire caliente hacia arriba y sacarlo por un anillo de pequeñas aberturas.',
        'La obra empezó en enero y debe terminar antes del monzón. Los clientes han pedido, con razón, que se termine primero el escritorio.',
      ],
      highlights: [
        'Una estancia de 6,6 m de diámetro, sin esquinas',
        'Escritorio curvo de 4 m en una sola pieza de madera laminada',
        'Muros de fibra de coco con revoco de arcilla, transpirables y reparables',
      ],
      awards: [],
    },
  },

  journal: [
    {
      slug: 'against-the-right-angle',
      title: 'Contra el ángulo recto',
      body: [
        'Un ángulo recto no es neutro. Es una decisión sobre cómo se moverá una persona, dónde se detendrá y qué podrá ver sin girar la cabeza. Construimos millones de ellos y luego nos preguntamos por qué los edificios parecen papeleo.',
        'Aquí la tierra roja y el monzón deciden mucho. Un muro recto recibe el sol del mediodía de lleno; un muro curvo lo deja resbalar. No es una preferencia estética, es una cuestión de temperatura a las cuatro de la tarde.',
        'Contra lo que estoy, al final, no es contra el ángulo sino contra la suposición. El ángulo debería tener que defenderse, como lo hace una curva.',
      ],
    },
    {
      slug: 'nine-arcs-nine-depths',
      title: 'Nueve arcos, nueve profundidades',
      body: [
        'El pabellón de té me enseñó que una forma repetida solo es interesante si se repite de manera imperfecta. Nueve arcos idénticos habrían sido un diagrama. Nueve arcos a nueve profundidades se convirtieron en una sala.',
        'Construimos tres maquetas a tamaño real en el taller y nos sentamos en cada una una tarde entera. Las diferencias entre ellas iban de 8 a 30 cm. Todo el mundo las distinguía de inmediato y nadie sabía decir por qué. Esa es la escala a la que de verdad se viven los edificios.',
      ],
    },
    {
      slug: 'what-the-silo-kept',
      title: 'Lo que el silo conservó',
      body: [
        'La reutilización adaptativa se describe normalmente como un ahorro. También es una negociación con un edificio que tiene opiniones. Los silos tenían muros de 400 mm y ninguna ventana, y todos nuestros primeros esquemas intentaban suavizarlos.',
        'Los músicos lo zanjaron. Se metieron en los cilindros vacíos, cantaron un acorde y nos pidieron que dejáramos el hormigón en paz. La sala final conserva un 71 % del material original en volumen, y las partes que añadimos son lo más silencioso de la sala.',
      ],
    },
    {
      slug: 'notes-on-a-round-house',
      title: 'Notas sobre una casa redonda',
      body: [
        'Todo el mundo te advierte por los muebles. Sí, una estancia redonda es incómoda para un aparador. Pero una estancia redonda es generosa con una cama, una estera, una silla y alguien leyendo a la sombra, que es casi todo para lo que sirve una casa aquí.',
        'La dificultad real es la puerta. En una curva, hay que convencer al marco de que sea recto, o engrosar todo el muro para recibirlo. En Casa Curva engrosamos el muro e hicimos de las jambas asientos.',
      ],
    },
  ],
};
