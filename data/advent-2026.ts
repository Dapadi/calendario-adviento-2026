import type { AdventDay, ChristmasEve } from "../types/advent";

// Textos y adaptaciones del PDF facilitado; propuestas según la especificación.
// El contenido del 25 de diciembre procede de la celebración de Nochebuena del PDF.
// La autorización de reutilización pública de los materiales queda pendiente.
export const adventDays: AdventDay[] = [
  {
    "id": 1,
    "date": "2026-11-29",
    "title": "Despierta el corazón",
    "liturgicalCelebration": "I domingo de Adviento",
    "challenge": "Descubre quién necesita ayuda cerca de ti",
    "gospel": {
      "reference": "cf. Mc 13,35",
      "text": "Estad atentos: no sabéis cuándo llegará el dueño de la casa.",
      "adapted": true
    },
    "reflection": "Jesús nos invita a estar atentos para recibirlo. Hoy miramos quién necesita ayuda cerca de nosotros.",
    "prayer": "Ven, Jesús. Abre nuestros ojos para descubrirte y nuestro corazón para quererte.",
    "prayerSource": "pdf",
    "song": {
      "title": "Ven Señor Jesús",
      "artist": "tuyo",
      "youtubeId": "J62eQ8BkL_0",
      "youtubeUrl": "https://www.youtube.com/watch?v=J62eQ8BkL_0"
    },
    "liturgicalColor": "purple",
    "isSunday": true,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 2,
    "date": "2026-11-30",
    "title": "Jesús cuenta contigo",
    "liturgicalCelebration": "San Andrés, apóstol",
    "challenge": "Da una limosna",
    "gospel": {
      "reference": "cf. Mt 4,19-20",
      "text": "Jesús llamó a Andrés y a Pedro, y ellos lo siguieron.",
      "adapted": true
    },
    "reflection": "Jesús invita a dos pescadores a caminar con él. También cuenta contigo para llevar cariño y alegría a los demás.",
    "prayer": "Señor Jesús, abre mi corazón para compartir lo que tengo y escuchar tu llamada.",
    "prayerSource": "original",
    "song": {
      "title": "Habla Señor",
      "artist": "Vale Montes y Nico Cabrera",
      "youtubeId": "6PRclVak3N8",
      "youtubeUrl": "https://www.youtube.com/watch?v=6PRclVak3N8"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 3,
    "date": "2026-12-01",
    "title": "Los pequeños importan",
    "challenge": "Habla de Dios a un amigo que lo necesite",
    "gospel": {
      "reference": "cf. Lc 10,21",
      "text": "Jesús da gracias al Padre por darse a conocer a los pequeños.",
      "adapted": true
    },
    "reflection": "Para hablar con Dios no necesitas palabras difíciles. Puedes contarle lo que te alegra y lo que te preocupa.",
    "prayer": "Padre, aquí estoy. Gracias por quererme y escucharme tal como soy.",
    "prayerSource": "pdf",
    "song": {
      "title": "Sencillamente",
      "artist": "Hakuna Group Music",
      "youtubeId": "dWbjPRB7O1w",
      "youtubeUrl": "https://www.youtube.com/watch?v=dWbjPRB7O1w"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 4,
    "date": "2026-12-02",
    "title": "Pan para compartir",
    "challenge": "Reza al Sagrado Corazón",
    "gospel": {
      "reference": "cf. Mt 15,36",
      "text": "Jesús tomó los panes, dio gracias y los repartió entre la gente.",
      "adapted": true
    },
    "reflection": "Jesús ve que la gente tiene hambre y se ocupa de ella. Compartir lo que tenemos es una forma de preparar su llegada.",
    "prayer": "Sagrado Corazón de Jesús, enséñame a compartir tu amor con quienes me rodean.",
    "prayerSource": "original",
    "song": {
      "title": "Trae el Cielo Aquí",
      "artist": "Barak",
      "youtubeId": "AHw7L9SflXI",
      "youtubeUrl": "https://www.youtube.com/watch?v=AHw7L9SflXI"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 5,
    "date": "2026-12-03",
    "title": "Una casa bien firme",
    "liturgicalCelebration": "San Francisco Javier",
    "challenge": "No te quejes: ofrécelo por nuestro próximo retiro",
    "alternativeChallenge": "Si no participas en un retiro, ofrece tus dificultades por una persona o una comunidad que lo necesite.",
    "gospel": {
      "reference": "cf. Mt 7,24",
      "text": "Quien escucha las palabras de Jesús y las vive construye sobre roca.",
      "adapted": true
    },
    "reflection": "Una casa necesita una base fuerte. Nuestra vida se hace más firme cuando escuchamos a Jesús y aprendemos a amar como él.",
    "prayer": "Jesús, sé mi roca. Ayúdame a convertir mis buenas palabras en gestos de amor.",
    "prayerSource": "pdf",
    "song": {
      "title": "Lo único que quieres",
      "artist": "tuyo",
      "youtubeId": "tPNFDrhxS9U",
      "youtubeUrl": "https://www.youtube.com/watch?v=tPNFDrhxS9U"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 6,
    "date": "2026-12-04",
    "title": "Podemos pedir ayuda",
    "challenge": "Ofrece tu tiempo de estudio o trabajo",
    "gospel": {
      "reference": "cf. Mt 9,29-30",
      "text": "Jesús tocó sus ojos, y los dos hombres pudieron ver.",
      "adapted": true
    },
    "reflection": "Jesús escucha y cuida a quienes sufren. Podemos contarle nuestras dificultades y acompañar con cariño a quien lo pasa mal.",
    "prayer": "Jesús, acompáñame en mi trabajo y en mis dificultades; ayúdame a cuidar a los demás.",
    "prayerSource": "original",
    "song": {
      "title": "Nunca dejas de cuidarme",
      "artist": "tuyo",
      "youtubeId": "jvAV5-5EjAk",
      "youtubeUrl": "https://www.youtube.com/watch?v=jvAV5-5EjAk"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 7,
    "date": "2026-12-05",
    "title": "Regala lo que has recibido",
    "challenge": "Ayuno: no comas lo que más te gusta",
    "alternativeChallenge": "Puedes sustituir el ayuno por otra renuncia voluntaria adecuada a tu edad y circunstancias.",
    "gospel": {
      "reference": "cf. Mt 10,8",
      "text": "Habéis recibido regalos de Dios; compartidlos también sin pedir nada.",
      "adapted": true
    },
    "reflection": "Jesús se preocupa por la gente y envía a sus amigos a cuidarla. Tú también tienes algo bueno que regalar.",
    "prayer": "Jesús, gracias por lo que me has dado. Enséñame a compartirlo con alegría.",
    "prayerSource": "pdf",
    "song": {
      "title": "La Tierra Canta",
      "artist": "Barak",
      "youtubeId": "pCtHNZEC3Vs",
      "youtubeUrl": "https://www.youtube.com/watch?v=pCtHNZEC3Vs"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 8,
    "date": "2026-12-06",
    "title": "Hazle sitio a Jesús",
    "liturgicalCelebration": "II domingo de Adviento",
    "challenge": "Visita a un ser querido al que ves poco",
    "gospel": {
      "reference": "cf. Mc 1,3",
      "text": "Preparad el camino por el que va a llegar el Señor.",
      "adapted": true
    },
    "reflection": "Juan Bautista anuncia que Jesús está cerca. Prepararle el camino es aprender a pedir perdón y a tratar mejor a los demás.",
    "prayer": "Señor, prepara mi corazón para recibirte y acercarme con cariño a mis seres queridos.",
    "prayerSource": "original",
    "song": {
      "title": "Todo Lo Haces Nuevo",
      "artist": "Athenas",
      "youtubeId": "yJTmiht-URU",
      "youtubeUrl": "https://www.youtube.com/watch?v=yJTmiht-URU"
    },
    "liturgicalColor": "purple",
    "isSunday": true,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 9,
    "date": "2026-12-07",
    "title": "Amigos que acercan",
    "liturgicalCelebration": "San Ambrosio",
    "challenge": "Lee el Evangelio del día",
    "gospel": {
      "reference": "cf. Lc 5,20",
      "text": "Jesús vio la fe de aquellos amigos y perdonó al hombre.",
      "adapted": true
    },
    "reflection": "Unos amigos buscan juntos cómo llevar al enfermo hasta Jesús. La amistad de verdad acompaña y encuentra maneras de ayudar.",
    "prayer": "Jesús, gracias por mis amigos. Ayúdame a estar cerca de quien se siente solo.",
    "prayerSource": "pdf",
    "song": {
      "title": "Salmo 23",
      "artist": "Un Corazón, Kim Richards y Marco Barrientos",
      "youtubeId": "CrDOfMy-u04",
      "youtubeUrl": "https://www.youtube.com/watch?v=CrDOfMy-u04"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 10,
    "date": "2026-12-08",
    "title": "María, llena de gracia",
    "liturgicalCelebration": "Inmaculada Concepción de María",
    "challenge": "Visita un Belén",
    "gospel": {
      "reference": "cf. Lc 1,28",
      "text": "María, alégrate: Dios te ha llenado de gracia y está contigo.",
      "adapted": true
    },
    "reflection": "Dios llenó de su gracia a María desde el primer instante de su vida y la guardó libre de pecado. Ella nos ayuda a recibir a Jesús.",
    "prayer": "María, enséñanos a escuchar a Dios y a recibir a Jesús con un corazón abierto.",
    "prayerSource": "pdf",
    "song": {
      "title": "Contigo, María",
      "artist": "Athenas",
      "youtubeId": "kkVtd-kam6A",
      "youtubeUrl": "https://www.youtube.com/watch?v=kkVtd-kam6A"
    },
    "liturgicalColor": "white",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 11,
    "date": "2026-12-09",
    "title": "Descansa junto a Jesús",
    "challenge": "Reza por los cristianos perseguidos",
    "gospel": {
      "reference": "cf. Mt 11,28",
      "text": "Venid a mí cuando os sintáis cansados; yo os daré descanso.",
      "adapted": true
    },
    "reflection": "No hace falta estar siempre contentos ni poder con todo. Jesús nos invita a acercarnos también cuando estamos cansados o preocupados.",
    "prayer": "Jesús, da descanso y fortaleza a los cristianos perseguidos; que nunca les falte compañía.",
    "prayerSource": "original",
    "song": {
      "title": "Llévame a Descansar",
      "artist": "Vale Montes",
      "youtubeId": "1ZoHfvkzebg",
      "youtubeUrl": "https://www.youtube.com/watch?v=1ZoHfvkzebg"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 12,
    "date": "2026-12-10",
    "title": "Pequeño y muy valioso",
    "challenge": "Reza a San José por tu familia",
    "gospel": {
      "reference": "cf. Mt 11,11",
      "text": "El más pequeño en el Reino de Dios es mayor que Juan.",
      "adapted": true
    },
    "reflection": "Jesús admira a Juan y anuncia algo aún más grande: vivir en el Reino de Dios. En él también hay sitio para los pequeños.",
    "prayer": "Jesús, gracias por hacerme un sitio en tu Reino. Ayúdame a crecer en amor.",
    "prayerSource": "pdf",
    "song": {
      "title": "Primero el cielo",
      "artist": "tuyo",
      "youtubeId": "wORZ4jjg8-o",
      "youtubeUrl": "https://www.youtube.com/watch?v=wORZ4jjg8-o"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 13,
    "date": "2026-12-11",
    "title": "Aprende a escuchar",
    "challenge": "Visita al Santísimo",
    "gospel": {
      "reference": "cf. Mt 11,16-17",
      "text": "Jesús comparó a quienes no escuchaban con niños que rechazaban jugar.",
      "adapted": true
    },
    "reflection": "A veces queremos que todo salga a nuestra manera. Jesús nos enseña a escuchar y a alegrarnos con los demás.",
    "prayer": "Jesús, enséñame a escucharte y a encontrarte en el silencio ante el Santísimo.",
    "prayerSource": "original",
    "song": {
      "title": "Aleluya",
      "artist": "Hakuna Group Music",
      "youtubeId": "UlRaDAs6RJw",
      "youtubeUrl": "https://www.youtube.com/watch?v=UlRaDAs6RJw"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 14,
    "date": "2026-12-12",
    "title": "Descubre a quien te guía",
    "liturgicalCelebration": "Feria de Adviento",
    "challenge": "Agradece tres veces",
    "gospel": {
      "reference": "cf. Mt 17,13",
      "text": "Los discípulos entendieron que Jesús les estaba hablando de Juan Bautista.",
      "adapted": true
    },
    "reflection": "Juan preparó la llegada de Jesús, aunque muchos no lo escucharon. Dios también nos ayuda a través de personas que nos enseñan a hacer el bien.",
    "prayer": "Jesús, enséñame a escuchar a quienes me ayudan a hacer el bien.",
    "prayerSource": "pdf",
    "song": {
      "title": "Estoy a la Puerta y Llamo",
      "artist": "Jésed",
      "youtubeId": "Jg-apE6Pn9c",
      "youtubeUrl": "https://www.youtube.com/watch?v=Jg-apE6Pn9c"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 15,
    "date": "2026-12-13",
    "title": "Una alegría que da luz",
    "liturgicalCelebration": "III domingo de Adviento · Gaudete",
    "challenge": "Reza el rosario",
    "gospel": {
      "reference": "cf. Jn 1,7-8",
      "text": "Juan vino para hablar de la luz y ayudar a creer.",
      "adapted": true
    },
    "reflection": "Juan señala a Jesús, que es nuestra luz. Hoy nos alegramos porque la Navidad está muy cerca.",
    "prayer": "Señor, llena mi corazón de alegría y acompáñame al contemplar tu vida con María.",
    "prayerSource": "original",
    "song": {
      "title": "A Ti te alabo",
      "artist": "Hakuna Group Music",
      "youtubeId": "3UM4mgW5lFc",
      "youtubeUrl": "https://www.youtube.com/watch?v=3UM4mgW5lFc"
    },
    "liturgicalColor": "rose",
    "isSunday": true,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 16,
    "date": "2026-12-14",
    "title": "Pregunta con el corazón",
    "liturgicalCelebration": "San Juan de la Cruz",
    "challenge": "Haz examen de conciencia",
    "gospel": {
      "reference": "cf. Mt 21,25",
      "text": "Jesús les preguntó si el bautismo de Juan venía de Dios.",
      "adapted": true
    },
    "reflection": "Algunos preguntan a Jesús sin querer escuchar su respuesta. A Dios podemos preguntarle de verdad y decirle lo que no entendemos.",
    "prayer": "Jesús, quiero conocerte. Ayúdame a hacer preguntas sinceras y a escuchar.",
    "prayerSource": "pdf",
    "song": {
      "title": "(Tú) El Único Rey",
      "artist": "tuyo",
      "youtubeId": "p8QxbcrB5j0",
      "youtubeUrl": "https://www.youtube.com/watch?v=p8QxbcrB5j0"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 17,
    "date": "2026-12-15",
    "title": "Siempre puedes empezar",
    "challenge": "Reza por el Papa",
    "gospel": {
      "reference": "cf. Mt 21,29",
      "text": "El hijo primero se negó, pero después cambió y fue a trabajar.",
      "adapted": true
    },
    "reflection": "Podemos cambiar de idea y elegir el bien, aunque al principio hayamos dicho que no. Amar se nota en lo que hacemos.",
    "prayer": "Jesús, ayúdame a reconocer mis errores y a empezar de nuevo con amor.",
    "prayerSource": "original",
    "song": {
      "title": "Vuelvo otra vez",
      "artist": "tuyo",
      "youtubeId": "8Hpa3rtG6Kc",
      "youtubeUrl": "https://www.youtube.com/watch?v=8Hpa3rtG6Kc"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 18,
    "date": "2026-12-16",
    "title": "El amor se puede ver",
    "challenge": "Visita o reza por tus abuelos",
    "gospel": {
      "reference": "cf. Lc 7,22",
      "text": "Contad a Juan cómo Jesús cura y anuncia la Buena Noticia.",
      "adapted": true
    },
    "reflection": "Jesús muestra con sus curaciones que Dios viene a salvarnos. Su amor nos invita a cuidar a quienes sufren.",
    "prayer": "Jesús, acompaña a quienes están enfermos o tristes. Enséñanos a cuidarlos con ternura.",
    "prayerSource": "pdf",
    "song": {
      "title": "Libre Soy",
      "artist": "Barak con Alex Campos",
      "youtubeId": "053BvHDfIdI",
      "youtubeUrl": "https://www.youtube.com/watch?v=053BvHDfIdI"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 19,
    "date": "2026-12-17",
    "title": "Una historia de familia",
    "liturgicalCelebration": "Feria del 17 de diciembre",
    "challenge": "Reza por tus compañeros de mesa del retiro",
    "alternativeChallenge": "Si no has participado en un retiro, reza por tus amigos, tu familia o tu comunidad.",
    "gospel": {
      "reference": "cf. Mt 1,16",
      "text": "José fue el esposo de María; de ella nació Jesús, el Mesías.",
      "adapted": true
    },
    "reflection": "Antes de Jesús hubo una larga historia de personas muy diferentes. Dios entra en nuestra historia y nos invita a formar parte de su familia.",
    "prayer": "Padre, bendice a mis compañeros y acompáñanos para que sepamos transmitir tu amor.",
    "prayerSource": "original",
    "song": {
      "title": "La Bendición",
      "artist": "Elevation Worship y Elevation Español",
      "youtubeId": "pVb8rGuIkag",
      "youtubeUrl": "https://www.youtube.com/watch?v=pVb8rGuIkag"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 20,
    "date": "2026-12-18",
    "title": "José cuida con amor",
    "liturgicalCelebration": "Feria del 18 de diciembre",
    "challenge": "No uses el móvil",
    "gospel": {
      "reference": "cf. Mt 1,20",
      "text": "El ángel animó a José a recibir sin miedo a María.",
      "adapted": true
    },
    "reflection": "José no entiende todo, pero escucha a Dios y cuida de María. Amar también es estar cerca y ayudar.",
    "prayer": "Dios bueno, dame un corazón atento como el de José para cuidar a los demás.",
    "prayerSource": "pdf",
    "song": {
      "title": "Me Abandono",
      "artist": "Vale Montes y Nico Cabrera",
      "youtubeId": "HJyX0CcaWRc",
      "youtubeUrl": "https://www.youtube.com/watch?v=HJyX0CcaWRc"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 21,
    "date": "2026-12-19",
    "title": "Esperar con confianza",
    "liturgicalCelebration": "Feria del 19 de diciembre",
    "challenge": "Reza por tu párroco",
    "gospel": {
      "reference": "cf. Lc 1,13-14",
      "text": "Gabriel anunció a Zacarías que su hijo Juan traería mucha alegría.",
      "adapted": true
    },
    "reflection": "Zacarías e Isabel llevaban mucho tiempo esperando un hijo. La noticia del ángel los invita a confiar, incluso cuando cuesta entender.",
    "prayer": "Dios bueno, acompaña a nuestro párroco y ayúdanos a servir con paciencia y confianza.",
    "prayerSource": "original",
    "song": {
      "title": "Abba Padre",
      "artist": "Miel San Marcos con Marcela Gándara",
      "youtubeId": "zu5G3Gh3sT4",
      "youtubeUrl": "https://www.youtube.com/watch?v=zu5G3Gh3sT4"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 22,
    "date": "2026-12-20",
    "title": "Un sí lleno de amor",
    "liturgicalCelebration": "IV domingo de Adviento",
    "challenge": "Ofrece tus oraciones por alguien que no te cae bien",
    "gospel": {
      "reference": "cf. Lc 1,38",
      "text": "María respondió que estaba dispuesta a lo que Dios le proponía.",
      "adapted": true
    },
    "reflection": "María dice que sí: quiere ser la madre de Jesús. No necesita tenerlo todo resuelto para dar un paso de confianza.",
    "prayer": "Jesús, quiero hacerte sitio. Ayúdame a decir sí a lo bueno que puedo hacer hoy.",
    "prayerSource": "pdf",
    "song": {
      "title": "Ruah",
      "artist": "Hakuna Group Music",
      "youtubeId": "vuFzfGsMjzI",
      "youtubeUrl": "https://www.youtube.com/watch?v=vuFzfGsMjzI"
    },
    "liturgicalColor": "purple",
    "isSunday": true,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 23,
    "date": "2026-12-21",
    "title": "Lleva alegría contigo",
    "liturgicalCelebration": "Feria del 21 de diciembre",
    "challenge": "Ve a misa",
    "gospel": {
      "reference": "cf. Lc 1,41",
      "text": "Cuando Isabel oyó el saludo de María, su niño saltó de alegría.",
      "adapted": true
    },
    "reflection": "María lleva a Jesús dentro de ella y visita a Isabel. Su presencia trae alegría: también nosotros podemos regalar compañía.",
    "prayer": "Señor, que tu visita nos llene de alegría y nos reúna para celebrar tu amor.",
    "prayerSource": "original",
    "song": {
      "title": "Cómo me mira tu Hijo",
      "artist": "tuyo",
      "youtubeId": "uhYmUqmW3Rg",
      "youtubeUrl": "https://www.youtube.com/watch?v=uhYmUqmW3Rg"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 24,
    "date": "2026-12-22",
    "title": "Gracias de todo corazón",
    "liturgicalCelebration": "Feria del 22 de diciembre",
    "challenge": "Confiésate",
    "gospel": {
      "reference": "cf. Lc 1,46-49",
      "text": "María alaba a Dios y se alegra por todo lo que hace.",
      "adapted": true
    },
    "reflection": "María descubre que Dios hace cosas grandes en los pequeños. Alabar es decirle con alegría cuánto lo queremos y darle gracias.",
    "prayer": "Dios mío, gracias por tu amor. Hoy te doy gracias especialmente por…",
    "prayerSource": "pdf",
    "song": {
      "title": "Digno de Alabar",
      "artist": "Athenas",
      "youtubeId": "A01sjdoL_5I",
      "youtubeUrl": "https://www.youtube.com/watch?v=A01sjdoL_5I"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 25,
    "date": "2026-12-23",
    "title": "Tu vida es un regalo",
    "liturgicalCelebration": "Feria del 23 de diciembre",
    "challenge": "Reflexiona sobre en qué puedes mejorar como cristiano",
    "gospel": {
      "reference": "cf. Lc 1,63-64",
      "text": "Zacarías escribió que el niño se llamaba Juan y comenzó a alabar a Dios.",
      "adapted": true
    },
    "reflection": "El nacimiento de Juan llena de alegría a su familia y a sus vecinos. Cada persona es un regalo, con un nombre y una historia.",
    "prayer": "Jesús, ayúdame a reconocer el bien que recibo y a volver a ti con un corazón sincero.",
    "prayerSource": "original",
    "song": {
      "title": "La Niña de Tus Ojos (Versión Sinfónica)",
      "artist": "Daniel Calveti",
      "youtubeId": "DWFOsZmFAYw",
      "youtubeUrl": "https://www.youtube.com/watch?v=DWFOsZmFAYw"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": false
  },
  {
    "id": 26,
    "date": "2026-12-24",
    "title": "Ya amanece la esperanza",
    "liturgicalCelebration": "24 de diciembre · por la mañana",
    "challenge": "Reza por quienes no tienen con quién celebrar la Nochebuena",
    "gospel": {
      "reference": "cf. Lc 1,78-79",
      "text": "Dios nos visita como un amanecer y nos guía hacia la paz.",
      "adapted": true
    },
    "reflection": "Zacarías anuncia que Dios trae luz y paz. Hoy terminamos el camino de Adviento y nos preparamos para celebrar el nacimiento de Jesús.",
    "prayer": "Ven, Jesús. Llena nuestra casa de tu paz y enséñanos a compartir tu amor.",
    "prayerSource": "pdf",
    "song": {
      "title": "Vamos a Adorarle",
      "artist": "Via Cantus y Vale Montes",
      "youtubeId": "IWLzYBBRots",
      "youtubeUrl": "https://www.youtube.com/watch?v=IWLzYBBRots"
    },
    "liturgicalColor": "purple",
    "isSunday": false,
    "isChristmasEve": true,
    "isChristmas": false
  },
  {
    "id": 27,
    "date": "2026-12-25",
    "title": "¡Ha nacido Jesús!",
    "liturgicalCelebration": "Navidad",
    "challenge": "Celebra el nacimiento de Jesús",
    "gospel": {
      "reference": "cf. Lc 2,11",
      "text": "Hoy os ha nacido un Salvador: Cristo, el Señor.",
      "adapted": true
    },
    "reflection": "La luz que hemos esperado ha llegado. Que su amor transforme nuestro corazón y permanezca con nosotros cada día.",
    "prayer": "Jesús, gracias por venir a nuestra casa. Enséñanos a recibirte y a cuidar de los demás.",
    "prayerSource": "pdf",
    "song": {
      "title": "Hoy en Belén",
      "artist": "Hakuna Group Music",
      "youtubeId": "0kl0jwsFjQg",
      "youtubeUrl": "https://www.youtube.com/watch?v=0kl0jwsFjQg"
    },
    "liturgicalColor": "white",
    "isSunday": false,
    "isChristmasEve": false,
    "isChristmas": true
  }
];

// La apertura a las 18:00 es una decisión de la aplicación, en hora de Madrid.
export const christmasEve: ChristmasEve = {
  "date": "2026-12-24",
  "unlockTime": "18:00",
  "timeZone": "Europe/Madrid",
  "title": "Esta noche, ¡es Navidad!",
  "gospel": {
    "reference": "cf. Lc 2,11",
    "text": "Hoy os ha nacido un Salvador: Cristo, el Señor.",
    "adapted": true
  },
  "reflection": "Al comenzar la celebración de Nochebuena, colocad al Niño en el belén y dadle la bienvenida.",
  "prayer": "Jesús, gracias por venir a nuestra casa. Enséñanos a recibirte y a cuidar de los demás.",
  "prayerSource": "pdf",
  "song": {
    "title": "Hoy en Belén",
    "artist": "Hakuna Group Music",
    "youtubeId": "0kl0jwsFjQg",
    "youtubeUrl": "https://www.youtube.com/watch?v=0kl0jwsFjQg"
  }
};
