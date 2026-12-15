/** Italian project and journal text. Keys match src/data/projects.ts. */

import type { Content } from './types.ts';

export const itContent: Content = {
  projects: {
    'casa-curva': {
      title: 'Casa Curva',
      subtitle: 'Una casa che tiene il giardino come una mano a coppa',
      location: 'Auroville, Tamil Nadu',
      client: 'Privato',
      materials: ['Terra battuta', 'Intonaco di calce', 'Teak di recupero'],
      summary:
        'Una casa a un piano disegnata come un’unica curva continua intorno a un baniano, così che ogni stanza si apra due volte: all’ombra e al sole.',
      story: [
        'Il programma era dei più comuni — una casa per due persone e molti libri — ma il terreno chiedeva altro. Scendeva verso ovest con un vecchio baniano al centro, e una pianta rettangolare avrebbe significato abbattere l’albero o costruire un corridoio accanto. Così la casa è diventata una mezzaluna, e l’albero il centro della pianta.',
        'I muri sono in terra battuta ricavata dallo scavo, mescolata con un po’ di calce e lasciata senza sigillante, così le stanze cambiano leggermente colore con il monsone. Nulla in questa casa si incontra ad angolo retto tranne le librerie, che i committenti hanno voluto e che, alla fine, sembrano piacevolmente ostinate contro tutta quella curvatura.',
      ],
      highlights: [
        'Un unico muro di terra battuta, lungo 41 m, gettato in nove strati',
        'Ogni stanza si apre sul cortile e su un giardino esterno',
        'Nessun corridoio: il percorso è la parte più larga della curva',
      ],
      awards: ['Premio regionale per l’edilizia in terra, 1981'],
    },
    'paviljoen-rond': {
      title: 'Padiglione Rotondo',
      subtitle: 'Una sala di lettura senza angoli in cui sedersi',
      location: 'Auroville, Zona Internazionale',
      client: 'Biblioteca di quartiere di Auroville',
      materials: ['Casuarina', 'Vetro colato', 'Pannelli di cocco'],
      summary:
        'Una sala pubblica di lettura circolare, costruita come un unico anello di costole di casuarina con un oculo vetrato al centro.',
      story: [
        'Il padiglione è un anello di 22 m di diametro, con un’apertura di 6 m in sommità. In una giornata grigia la luce arriva come un cilindro morbido; nella stagione secca si sposta sul pavimento come un orologio lento. Le costole sono state ricavate da casuarine abbattute nella Cintura Verde e montate in undici giorni senza gru.',
        'Le sedute seguono il muro in una panca lunga e ininterrotta. Non c’è un posto ovvio per stare soli, ed era voluto: le bibliotecarie volevano una stanza in cui leggere in pubblico sembrasse compagnia e non esposizione.',
      ],
      highlights: [
        '38 costole di legno, ognuna di lunghezza diversa, da alberi abbattuti sul posto',
        'Acustica calibrata con un soffitto di cocco che assorbe il registro medio',
        'Si smonta su sei carri — il terreno è concesso solo per vent’anni',
      ],
      awards: ['Premio indiano del legno, 1988 — menzione'],
    },
    'teahouse-of-nine-arcs': {
      title: 'Padiglione del tè dei nove archi',
      subtitle: 'Nove aperture, una stanza, quattro stagioni',
      location: 'Kodaikanal, Tamil Nadu',
      client: 'Scuola privata del tè',
      materials: ['Bambù', 'Carta fatta a mano', 'Pietra di fiume'],
      summary:
        'Una sala da tè le cui pareti sono nove archi bassi, ognuno inquadra una parte diversa del giardino e ognuno si chiude con un pannello di carta.',
      story: [
        'Nove archi, nove viste. La stanza è abbastanza piccola perché gli archi si leggano come un unico recinto smerlato e non come nove finestre separate, ma ognuno è posto a una profondità diversa, così il giardino arriva in nove sfumature di verde leggermente differenti.',
        'Il pavimento è un’unica lastra di pietra di fiume, consumata dove si passa. Abbiamo passato una stagione a decidere l’altezza del davanzale — 42 cm alla fine — perché è l’altezza alla quale un ospite seduto vede il muschio ma non la recinzione.',
      ],
      highlights: [
        'Nove archi a nove profondità, da 12 cm a 40 cm',
        'I pannelli di carta chiudono la stanza senza sigillarla',
        'Costruito da tre falegnami in un inverno di collina',
      ],
      awards: ['Premio Artigianato in architettura, Chennai, 1995'],
    },
    'cupula-library': {
      title: 'Biblioteca Cúpula',
      subtitle: 'Una sala civica con una cupola che si sente',
      location: 'Puducherry',
      client: 'Municipio di Puducherry',
      materials: ['Calcestruzzo di calce', 'Terracotta', 'Teak'],
      summary:
        'Una biblioteca di quartiere organizzata intorno a una cupola bassa, con terrazze di lettura che salgono a spirale sulla sua superficie interna.',
      story: [
        'La cupola ha 31 m di diametro e solo 4 m di freccia — abbastanza bassa da leggersi come un soffitto sollevato e non come un monumento. Il suo intradosso porta un rivestimento acustico in calcestruzzo di calce, impresso con un motivo ripreso dalle piastrelle dell’edificio accanto, più vecchio di due secoli.',
        'Le terrazze salgono all’interno della cupola in un’unica spirale. Si sente voltare una pagina tre terrazze più in alto, cosa che le bibliotecarie ci avevano segnalato e che, dopo un mese, ci hanno chiesto di non cambiare.',
      ],
      highlights: [
        'Cupola in calcestruzzo di calce di 31 m, alta 4 m, gettata su una centina di terra temporanea',
        'Le terrazze di lettura compiono 3,5 giri fino alla lanterna',
        'Raffrescamento passivo: la cupola aspira aria attraverso tubi interrati',
      ],
      awards: ['Premio di architettura civile dell’India del Sud, 2003'],
    },
    'the-clay-ring': {
      title: 'L’anello di terra',
      subtitle: 'Dodici stanze intorno a un cortile d’acqua',
      location: 'Auroville, Cintura Verde',
      client: 'Casa per ospiti privata',
      materials: ['Terra battuta', 'Calce', 'Pietra tagliata'],
      summary:
        'Una piccola casa per ospiti costruita come anello di dodici stanze curve intorno a un cortile d’acqua basso, raffrescata da evaporazione e ombra.',
      story: [
        'Dodici stanze, nessun corridoio, nessuna porta che guarda un’altra porta. Ogni stanza è un segmento dell’anello e ognuna ha una forma leggermente diversa, perché un anello diviso in dodici parti uguali produce comunque dodici stanze disuguali — un fatto che abbiamo scelto di goderci invece di correggere.',
        'Il cortile contiene 20 cm d’acqua. Tra aprile e ottobre abbassa di quattro gradi la temperatura delle stanze intorno senza un solo elemento meccanico. Nella stagione secca viene svuotato e diventa il luogo più silenzioso dell’edificio.',
      ],
      highlights: [
        'Dodici stanze, dodici piante diverse, un solo anello',
        'Il cortile evaporativo raffresca l’anello di circa 4 °C in estate',
        'Muri in terra battuta di 60 cm, fatti con la terra del sito',
      ],
      awards: ['Premio indiano di design per l’ospitalità, 2011'],
    },
    'rotunda-bathhouse': {
      title: 'Bagni Rotonda',
      subtitle: 'Un bagno pubblico costruito con tre cerchi',
      location: 'Mahabalipuram, Tamil Nadu',
      client: 'Città di Mahabalipuram',
      materials: ['Mattone', 'Pietra', 'Ghisa'],
      summary:
        'Tre rotonde che si intrecciano — calda, tiepida, fredda — per riportare in vita una tradizione di bagno pubblico accanto alle antiche vasche del tempio.',
      story: [
        'Tre cerchi di dimensioni diverse, tangenti tra loro, ognuno con la propria temperatura e il proprio carattere acustico. La stanza calda è piccola e rumorosa d’acqua; quella fredda è grande e silenziosa; quella tiepida, in mezzo, è dove la gente parla.',
        'I mattoni provengono dall’ala demolita del mercato vicino, puliti a mano e posati con lo stesso apparecchio. Circa un terzo dell’edificio è, materialmente, un altro edificio.',
      ],
      highlights: [
        'Tre rotonde tangenti di 9 m, 14 m e 21 m',
        'Il 31 % della muratura viene da una demolizione vicina',
        'Tutte le vasche sono senza gradini e accessibili in carrozzina',
      ],
      awards: ['Premio del patrimonio vivente, 2018'],
    },
    'silo-sonata': {
      title: 'Sonata dei silos',
      subtitle: 'Otto silos per il grano, una sala da concerto',
      location: 'Auroville, Zona Industriale',
      client: 'Fondazione culturale di Auroville',
      materials: ['Cemento armato', 'Acciaio', 'Legno di recupero'],
      summary:
        'Otto silos per il grano in disuso svuotati per diventare una sala da concerto da 900 posti, conservando i cilindri come stanza stessa.',
      story: [
        'Gli otto cilindri sono stati svuotati invece che demoliti. Le loro pareti sono diventate le pareti della sala; gli spazi tra loro, foyer, banconi del tè e scale. Sono stati aggiunti solo due nuovi elementi strutturali, entrambi circolari.',
        'Il programma acustico chiedeva una scatola rettangolare. Abbiamo offerto otto cilindri e molta persuasione, e dopo la prima prova i musicisti hanno chiesto se il cemento potesse restare non verniciato. È rimasto così.',
      ],
      highlights: [
        '8 cilindri conservati; 0 demoliti',
        'Nuova struttura limitata a due nuclei circolari',
        'Tempo di riverbero 2,1 s, misurato, senza amplificazione',
      ],
      awards: ['Premio per il riuso adattivo, 2022', 'Premio acustica per sale da concerto, 2023'],
    },
    'sunroom-for-two': {
      title: 'La stanza del sole',
      subtitle: 'Una stanza di 34 m² che segue il sole',
      location: 'Auroville, Tamil Nadu',
      client: 'Privato',
      materials: ['Legno lamellare', 'Isolamento in cocco', 'Intonaco di argilla'],
      summary:
        'Uno studio da giardino per due illustratori: una stanza rotonda, una scrivania curva e una finestra che segue il pomeriggio.',
      story: [
        'Un’unica stanza rotonda in un giardino sul retro, 6,6 m di diametro, con una scrivania curva che segue il muro per 4 m. Il tetto è un cono basso in legno lamellare che si solleva di 30 cm al centro, quanto basta per tirare l’aria calda verso l’alto e fuori attraverso un anello di piccole aperture.',
        'I lavori sono iniziati a gennaio e dovrebbero finire prima del monsone. I committenti hanno chiesto, ragionevolmente, che la scrivania sia completata per prima.',
      ],
      highlights: [
        'Una stanza di 6,6 m di diametro, senza angoli',
        'Scrivania curva di 4 m in un unico pezzo lamellare',
        'Pareti in cocco con intonaco di argilla, traspiranti e riparabili',
      ],
      awards: [],
    },
  },

  journal: [
    {
      slug: 'against-the-right-angle',
      title: 'Contro l’angolo retto',
      body: [
        'Un angolo retto non è neutro. È una decisione su come una persona si muoverà, dove si fermerà e cosa riuscirà a vedere senza girare la testa. Ne costruiamo milioni e poi ci chiediamo perché gli edifici sembrino pratiche d’ufficio.',
        'Qui la terra rossa e il monsone decidono molto. Un muro dritto prende il sole di mezzogiorno in faccia; un muro curvo lo lascia scivolare. Non è una preferenza estetica, è una questione di temperatura alle quattro del pomeriggio.',
        'Ciò contro cui sono, alla fine, non è l’angolo ma la presunzione. L’angolo dovrebbe dover argomentare a proprio favore, come fa una curva.',
      ],
    },
    {
      slug: 'nine-arcs-nine-depths',
      title: 'Nove archi, nove profondità',
      body: [
        'Il padiglione del tè mi ha insegnato che una forma ripetuta è interessante solo se ripetuta in modo imperfetto. Nove archi identici sarebbero stati un diagramma. Nove archi a nove profondità sono diventati una stanza.',
        'Abbiamo costruito tre modelli a grandezza naturale in laboratorio e ci siamo seduti in ognuno per un pomeriggio. Le differenze tra loro andavano da 8 a 30 cm. Tutti sapevano distinguerli subito, e nessuno sapeva dire perché. È questa la scala alla quale gli edifici si vivono davvero.',
      ],
    },
    {
      slug: 'what-the-silo-kept',
      title: 'Ciò che il silo ha conservato',
      body: [
        'Il riuso adattivo viene di solito descritto come un risparmio. È anche una trattativa con un edificio che ha opinioni. I silos avevano pareti di 400 mm e nessuna finestra, e ogni nostro primo schema cercava di ammorbidirli.',
        'Sono stati i musicisti a decidere. Sono entrati nei cilindri vuoti, hanno cantato un accordo e ci hanno chiesto di lasciare in pace il cemento. La sala finale è per il 71 % materia originale in volume, e le parti che abbiamo aggiunto sono le cose più silenziose della stanza.',
      ],
    },
    {
      slug: 'notes-on-a-round-house',
      title: 'Appunti su una casa rotonda',
      body: [
        'Tutti vi mettono in guardia sui mobili. Sì, una stanza rotonda è scomoda per una credenza. Ma una stanza rotonda è generosa con un letto, una stuoia, una sedia e una persona che legge all’ombra, che è quasi tutto ciò per cui serve una casa qui.',
        'La vera difficoltà è la porta. In una curva, il telaio della porta deve essere convinto a essere dritto, oppure tutto il muro deve ispessirsi per accoglierlo. A Casa Curva abbiamo ispessito il muro e trasformato gli stipi in sedili.',
      ],
    },
  ],
};
