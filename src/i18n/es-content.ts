/** Spanish project and journal text. Keys match src/data/projects.ts. */

import type { Content } from './types.ts';

export const esContent: Content = {
  projects: {
    'casa-curva': {
      title: 'Casa Curva',
      subtitle: 'Una casa que sostiene su jardín como una mano ahuecada',
      location: 'Oaxaca, México',
      client: 'Privado',
      materials: ['Tierra apisonada', 'Revoco de cal', 'Pino recuperado'],
      summary:
        'Una casa de una sola planta dibujada como una curva continua alrededor de un patio, de modo que cada sala se abre dos veces: a la sombra y al sol.',
      story: [
        'El encargo era de los habituales —una casa para dos personas y muchos libros—, pero el solar pedía otra cosa. Estaba en una pendiente con una jacaranda vieja en el centro, y un plano rectangular habría obligado a talar el árbol o a construir un pasillo a su lado. Así que la casa se hizo media luna y el árbol pasó a ser el centro del plano.',
        'Los muros son de tierra apisonada sacada de la excavación, mezclada con un poco de cal y dejada sin sellar, de modo que las salas cambian ligeramente de color con la estación. Nada en la casa se encuentra en ángulo recto salvo las estanterías, que los clientes exigieron y que, al final, quedan tercamente agradables contra tanta curva.',
      ],
      highlights: [
        'Un solo muro continuo de tierra apisonada, de 41 m, ejecutado en nueve tongadas',
        'Todas las salas dan al patio y a un jardín exterior',
        'Sin pasillo: la circulación es la parte más ancha de la curva',
      ],
      awards: ['Premio Regional de Construcción en Tierra, 2024'],
    },
    'paviljoen-rond': {
      title: 'Paviljoen Rond',
      subtitle: 'Un pabellón de lectura sin esquinas donde sentarse',
      location: 'Róterdam, Países Bajos',
      client: 'Fundación Salas de Lectura del Astillero',
      materials: ['Madera contralaminada', 'Vidrio colado', 'Corcho'],
      summary:
        'Una sala pública de lectura circular en un antiguo astillero, construida como un solo anillo de costillas de madera con un óculo acristalado en el centro.',
      story: [
        'El pabellón es un anillo de 22 m de diámetro con una abertura de 6 m en lo alto. En un día gris la luz llega como un cilindro suave; en uno luminoso se desplaza por el suelo como un reloj lento. Las costillas de madera se cortaron de un único abeto talado en el bosque municipal y se montaron en once días sin necesidad de una grúa grande que exigiera licencia.',
        'Los asientos siguen el muro en un banco largo y sin interrupciones. No hay un sitio evidente para sentarse a solas, y era deliberado: los bibliotecarios querían una sala donde leer en público se sintiera acompañado y no expuesto.',
      ],
      highlights: [
        '38 costillas de madera, cada una de una longitud distinta, cortadas de un solo árbol',
        'Acústica ajustada con un techo de corcho que absorbe el registro medio',
        'Se desmonta en 6 cargas de camión: el alquiler es de solo 20 años',
      ],
      awards: ['Premio Holandés de la Madera, 2022 — mención'],
    },
    'teahouse-of-nine-arcs': {
      title: 'Casa de té de los nueve arcos',
      subtitle: 'Nueve aberturas, una sala, cuatro estaciones',
      location: 'Kioto, Japón',
      client: 'Escuela de té privada',
      materials: ['Ciprés hinoki', 'Papel washi', 'Piedra de río'],
      summary:
        'Una sala de té cuyos muros son nueve arcos poco profundos, cada uno enmarcando una parte distinta del jardín y cada uno cerrado con una pantalla de papel.',
      story: [
        'Nueve arcos, nueve vistas. La sala es lo bastante pequeña para que los arcos se lean como un único recinto festoneado y no como nueve ventanas separadas, pero cada uno está a una profundidad distinta, así que el jardín llega en nueve tonos de verde ligeramente diferentes.',
        'El suelo es una sola losa de piedra de río, gastada donde la gente pisa. Pasamos una estación entera decidiendo la altura del antepecho —42 cm al final— porque es la altura a la que un invitado sentado ve el musgo pero no la valla.',
      ],
      highlights: [
        'Nueve arcos a nueve profundidades, de 12 cm a 40 cm',
        'Las pantallas de papel cierran la sala sin sellarla',
        'Construida por tres carpinteros a lo largo de un invierno',
      ],
      awards: ['Premio Kansai de Artesanía en la Arquitectura, 2020'],
    },
    'cupula-library': {
      title: 'Biblioteca Cúpula',
      subtitle: 'Una sala cívica con una cúpula que se oye',
      location: 'Lisboa, Portugal',
      client: 'Ayuntamiento de Lisboa',
      materials: ['Hormigón de cal', 'Azulejería', 'Roble'],
      summary:
        'Una biblioteca de barrio organizada en torno a una cúpula poco profunda, con terrazas de lectura que suben en espiral por su cara interior.',
      story: [
        'La cúpula tiene 31 m de diámetro y solo 4 m de flecha: lo bastante plana para leerse como un techo elevado y no como un monumento. Su cara inferior lleva un revestimiento acústico de hormigón de cal prensado con un dibujo tomado de los azulejos del edificio vecino, que es 200 años más antiguo y bastante más famoso.',
        'Las terrazas suben por el interior de la cúpula en una sola espiral. Se oye pasar una página tres terrazas más arriba, algo que los bibliotecarios nos advirtieron y que, un mes después, nos pidieron no cambiar.',
      ],
      highlights: [
        'Cúpula de hormigón de cal de 31 m y 4 m de flecha, hormigonada in situ sobre un molde de tierra',
        'Las terrazas de lectura suben 3,5 vueltas hasta el lucernario',
        'Refrigeración pasiva: la cúpula aspira aire por conductos enterrados',
      ],
      awards: ['Premio Ibérico de Arquitectura Cívica, 2023'],
    },
    'the-clay-ring': {
      title: 'El anillo de barro',
      subtitle: 'Doce habitaciones alrededor de un patio de agua',
      location: 'Marrakech, Marruecos',
      client: 'Riad Nūr (operador privado)',
      materials: ['Tapia', 'Estuco tadelakt', 'Mosaico zellige'],
      summary:
        'Una pequeña casa de huéspedes construida como un anillo de doce habitaciones curvas en torno a un patio de agua poco profundo, refrigerado por evaporación y sombra.',
      story: [
        'Doce habitaciones, ningún pasillo, ninguna puerta enfrentada a otra. Cada habitación es un segmento de anillo y cada una tiene una forma ligeramente distinta, porque un anillo dividido en doce partes iguales sigue produciendo doce habitaciones desiguales: un hecho que decidimos disfrutar en lugar de corregir.',
        'El patio contiene 20 cm de agua. Entre abril y octubre baja la temperatura de las habitaciones que lo rodean cuatro grados sin una sola pieza mecánica. En invierno se vacía y se convierte en el lugar más silencioso del edificio.',
      ],
      highlights: [
        'Doce habitaciones, doce plantas distintas, un solo anillo',
        'El patio evaporativo refresca el anillo unos 4 °C en verano',
        'Muros de tapia de 60 cm, hechos con la tierra del solar',
      ],
      awards: ['Premio Norteafricano de Diseño Hotelero, 2025'],
    },
    'rotunda-bathhouse': {
      title: 'Baños Rotonda',
      subtitle: 'Un baño público construido con tres círculos',
      location: 'Budapest, Hungría',
      client: 'Ayuntamiento de Budapest',
      materials: ['Ladrillo', 'Terrazo', 'Fundición'],
      summary:
        'Tres rotondas entrelazadas —caliente, templada, fría— que recuperan una tradición de baño público en un solar que albergaba unos baños desde 1889.',
      story: [
        'Tres círculos de tamaños distintos, tangentes entre sí, cada uno con su temperatura y su carácter acústico. La sala caliente es pequeña y ruidosa de agua; la fría es grande y silenciosa; la templada, entre ambas, es donde la gente habla.',
        'El ladrillo se recuperó del ala demolida de los baños originales, se limpió a mano y se colocó con la misma trabazón. Aproximadamente un tercio del edificio es, en materiales, el edificio que estaba antes ahí.',
      ],
      highlights: [
        'Tres rotondas tangentes de 9 m, 14 m y 21 m',
        'El 31 % de la fábrica de ladrillo procede del edificio de 1889',
        'Todas las piscinas son sin escalones y accesibles en silla de ruedas',
      ],
      awards: ['Premio Europeo de Intervención en el Patrimonio, 2019'],
    },
    'silo-sonata': {
      title: 'Sonata de silos',
      subtitle: 'Ocho silos de grano, una sala de conciertos',
      location: 'Amberes, Bélgica',
      client: 'Fundación Cultural Puerto de Amberes',
      materials: ['Hormigón armado', 'Acero corten', 'Fresno'],
      summary:
        'Una terminal de grano en desuso vaciada hasta convertirse en una sala de conciertos de 900 plazas, que conserva los ocho cilindros de los silos como sala.',
      story: [
        'Los ocho cilindros se vaciaron en lugar de demolerse. Sus muros pasaron a ser los muros de la sala; los huecos entre ellos, vestíbulos, bares y escaleras. Solo se añadieron dos elementos estructurales nuevos, ambos circulares.',
        'El pliego acústico pedía una caja de zapatos. Les dimos ocho cilindros y bastante persuasión, y tras el primer ensayo la orquesta preguntó si los cilindros podían quedarse sin pintar. Se quedaron.',
      ],
      highlights: [
        '8 cilindros de silo conservados; 0 demolidos',
        'Estructura nueva limitada a dos núcleos circulares',
        'Tiempo de reverberación de 2,1 s, medido, sin amplificación',
      ],
      awards: [
        'Premio Flamenco de Reutilización Adaptativa, 2021',
        'Premio de Acústica de Salas de Concierto, 2021',
      ],
    },
    'sunroom-for-two': {
      title: 'La habitación del sol',
      subtitle: 'Una sala de 34 m² que sigue al sol',
      location: 'Copenhague, Dinamarca',
      client: 'Privado',
      materials: ['Madera laminada encolada', 'Aislamiento de lino', 'Revoco de arcilla'],
      summary:
        'Un estudio de jardín para dos ilustradores: una sala redonda, un escritorio curvo y una ventana que sigue la tarde.',
      story: [
        'Una sola sala redonda en un jardín trasero, de 6,6 m de diámetro, con un escritorio curvo que sigue el muro durante 4 m. La cubierta es un cono poco profundo de madera laminada que se eleva 30 cm en el centro, suficiente para arrastrar el aire caliente hacia arriba y fuera por un anillo de pequeñas aberturas.',
        'La obra empezó en marzo y debe terminar antes del invierno. Los clientes han pedido, con razón, que el escritorio se termine primero.',
      ],
      highlights: [
        'Una sala de 6,6 m de diámetro, sin esquinas',
        'Escritorio curvo de 4 m en una sola pieza de madera laminada',
        'Muros de lino con revoco de arcilla, transpirables y reparables',
      ],
      awards: [],
    },
  },

  journal: [
    {
      slug: 'against-the-right-angle',
      title: 'Contra el ángulo recto',
      body: [
        'Un ángulo recto no es neutro. Es una decisión sobre cómo se moverá una persona, dónde se detendrá y qué podrá ver sin girar la cabeza. Construimos millones de ellos y luego nos preguntamos por qué los edificios se sienten como papeleo.',
        'Las curvas no son amables por defecto. Una curva sin motivo es solo un ángulo recto con mejores modales. La prueba que uso es sencilla: ¿la curva le dice algo del lugar, de la luz o de cómo va a caminar alguien? Si no, dibújelo recto.',
        'En el fondo, no estoy contra el ángulo, sino contra la suposición. El ángulo debería tener que argumentar, como lo hace una curva.',
      ],
    },
    {
      slug: 'nine-arcs-nine-depths',
      title: 'Nueve arcos, nueve profundidades',
      body: [
        'La casa de té me enseñó que una forma repetida solo es interesante si se repite de manera imperfecta. Nueve arcos idénticos habrían sido un diagrama. Nueve arcos a nueve profundidades se convirtieron en una sala.',
        'Construimos tres maquetas a tamaño real en el taller y pasamos una tarde sentados en cada una. Las diferencias entre ellas iban de 8 a 30 cm. Todo el mundo las distinguía de inmediato y nadie sabía decir por qué. Esa es la escala en la que de verdad se vive un edificio.',
      ],
    },
    {
      slug: 'what-the-silo-kept',
      title: 'Lo que el silo conservó',
      body: [
        'La reutilización adaptativa se suele contar como un ahorro. También es una negociación con un edificio que tiene opiniones. Los silos tenían muros de 400 mm y ninguna ventana, y todos nuestros primeros esquemas intentaban suavizarlos.',
        'La orquesta lo zanjó. Se metieron en los cilindros vacíos, cantaron un acorde y nos pidieron que dejáramos el hormigón en paz. La sala terminada conserva un 71 % de fábrica original en volumen, y las partes que añadimos son lo más silencioso del conjunto.',
      ],
    },
    {
      slug: 'notes-on-a-round-house',
      title: 'Notas sobre una casa redonda',
      body: [
        'Todo el mundo te advierte por los muebles. Sí, una sala redonda es incómoda para un aparador. Pero una sala redonda es generosa con una mesa, una cama, una silla y una persona leyendo, que es para lo que sirve casi toda una casa.',
        'La dificultad real es la puerta. En una curva hay que convencer al marco de que sea recto, o engrosar todo el muro para recibirlo. En Casa Curva engrosamos el muro e hicimos de los derrames unos asientos.',
      ],
    },
  ],
};
