// Configuración de los 24 días del Calendario de Adviento
// Personalizado para Luis & Karla ("Rokyy") con fotos reales de pareja

const CALENDAR_CONFIG = {
  year: 2026,
  month: 11, // Diciembre (mes 11 en JS)
  coupleNames: "Luis & Karla",
  nickname: "Rokyy",
  anniversary: "25 de Julio",
  subtitle: "Para Rokyy con todo mi amor • Desde aquel 25 de Julio 🎄✨",
  ambientMusicEnabled: true,
  ambientMusicUrl: "assets/audio/musica-fondo.mp3",
  whatsappNumber: "584122285207",
  
  days: [
    {
      day: 1,
      title: "Día 1: Pieza por Pieza, Rokyy",
      subtitle: "Arma nuestra foto para leer una carta especial",
      gameType: "puzzle",
      gameData: {
        gridSize: 3,
        photoUrl: "assets/images/foto-01.jpg",
        hint: "Toca las piezas para intercambiarlas y armar la foto"
      },
      reward: {
        type: "letter",
        photoUrl: "assets/images/foto-01.jpg",
        quote: "Cada recuerdo contigo se queda grabado para siempre en mi corazón, Rokyy.",
        letterContent: `Rokyy,

Quise dejar este espacio aquí para recordarte algo que quizás no te digo lo suficiente: gracias por hacer que hasta los días más simples se sientan especiales cuando estás cerca.

Me encanta volver a ver nuestras fotos, recordar nuestro viaje a la Colonia Tovar, nuestras risas y cada paso que hemos dado juntos desde aquel 25 de julio. No importa cuántos diciembres pasen, siempre voy a elegir caminar de tu mano.

Te amo muchísimo, Rokyy. ❤️`
      }
    },
    {
      day: 2,
      title: "Día 2: Crucigrama de Nuestro Amor",
      subtitle: "¿Cuánto recuerdas de nuestra historia?",
      gameType: "crossword",
      gameData: {
        clues: [
          { number: 1, direction: "across", clue: "Lo que sentimos el uno por el otro desde el primer día", answer: "AMOR", row: 0, col: 1 },
          { number: 2, direction: "down", clue: "Como nos decimos de cariño con todo el corazón", answer: "ROKYY", row: 0, col: 4 },
          { number: 3, direction: "across", clue: "Mes de nuestro aniversario más especial (25 de...)", answer: "JULIO", row: 1, col: 0 }
        ]
      },
      reward: {
        type: "coupon",
        photoUrl: "assets/images/foto-02.jpg",
        quote: "Las palabras se quedan cortas para decirte cuánto te amo, Rokyy.",
        coupon: {
          title: "Vale por una tarde de café y postre para Rokyy",
          details: "Canjeable cuando tú quieras. Yo invito al lugar más cálido y acogedor.",
          code: "ROKYY-CAFE-02"
        }
      }
    },
    {
      day: 3,
      title: "Día 3: Sorpresa de tu Mamá 🎬",
      subtitle: "Raspa la lámina dorada para descubrir un mensaje muy especial",
      gameType: "scratch",
      gameData: {
        coverColor: "#C5A059",
        secretText: "¡Tienes un video lleno de amor de parte de tu mamá! ❤️🎬"
      },
      reward: {
        type: "video",
        photoUrl: "assets/images/foto-20.jpg",
        quote: "El amor de una mamá es la bendición más grande de la vida. ❤️",
        videoUrl: "assets/video/video-dia-3.mp4",
        videoTitle: "🎬 Video sorpresa de parte de tu mamá",
        note: "Dale play y sube el volumen para ver este hermoso mensaje de tu mamá ✨"
      }
    },
    {
      day: 4,
      title: "Día 4: Memoria de Luis & Karla",
      subtitle: "Encuentra los pares de nuestros momentos",
      gameType: "memory",
      gameData: {
        cards: ["🎄", "☕", "❤️", "❄️", "🎁", "✨"]
      },
      reward: {
        type: "audio",
        photoUrl: "assets/images/foto-04.jpg",
        quote: "Hacemos la mejor pareja del universo.",
        audioUrl: "assets/audio/audio-dia-4.mp3",
        audioTitle: "Canción dedicada para Rokyy ✨",
        note: "Escucha esta canción que elegí especialmente para ti."
      }
    },
    {
      day: 5,
      title: "Día 5: Carta de tu Prima Angela",
      subtitle: "Rompe el sello de cera para desdoblar este mensaje especial",
      gameType: "letter",
      gameData: {
        sealColor: "#8b0000",
        envelopeTitle: "De tu prima Angela • Para una mujer increíble"
      },
      reward: {
        type: "letter",
        photoUrl: "assets/images/carta-angela.jpg",
        letterContent: `Hola mamita,

hoy quiero decirte que eres una súper increíble mujer, admiro lo capaz que eres de muchas cosas, lo trabajadora y constante que eres, te mereces todo lo bonito que llega a tu vida y estoy segura de que muchas cosas más vienen a ti.

Te ama mucho,
tu prima Angela.
¡Que lo disfrutes! ❤️`,
        quote: "Te mereces todo lo bonito que llega a tu vida.",
        note: "Un mensaje lleno de orgullo y cariño de parte de tu prima Angela."
      }
    },
    {
      day: 6,
      title: "Día 6: La Palabra Secreta",
      subtitle: "Adivina la palabra del día (5 letras)",
      gameType: "wordle",
      gameData: {
        secretWord: "ROKYY",
        hint: "El apodo más especial y tierno que solo tú y yo compartimos"
      },
      reward: {
        type: "photo_quote",
        photoUrl: "assets/images/foto-06.jpg",
        quote: "Nadie en el mundo dice 'Rokyy' con la dulzura con la que tú lo dices.",
        note: "Esa palabra encierra todas nuestras risas, secretos y abrazos."
      }
    },
    {
      day: 7,
      title: "Día 7: La Ruleta de la Noche",
      subtitle: "Gira la ruleta navideña para decidir nuestro plan de hoy",
      gameType: "wheel",
      gameData: {
        options: [
          "Cena romántica en casa 🕯️",
          "Paseo a ver luces navideñas 🌟",
          "Chocolate caliente y manta 🍫",
          "Noche de masajes para Rokyy 💆",
          "Maratón de películas navideñas 🎬",
          "Cocinar algo rico juntos 🍪"
        ]
      },
      reward: {
        type: "coupon",
        photoUrl: "assets/images/foto-07.jpg",
        quote: "Cualquier plan es perfecto si es contigo, Rokyy.",
        coupon: {
          title: "Plan Concedido para Rokyy",
          details: "El plan que salió en la ruleta se cumple hoy sin excusas.",
          code: "RULETA-ROKYY-07"
        }
      }
    },
    {
      day: 8,
      title: "Día 8: Trivia de Nuestro Amor",
      subtitle: "Demuestra tus conocimientos sobre nosotros",
      gameType: "trivia",
      gameData: {
        question: "¿Qué fecha marcó el inicio del mejor capítulo de nuestras vidas?",
        options: [
          "El 25 de Julio",
          "Nuestro viaje a la Colonia Tovar",
          "Aquel primer beso inolvidable",
          "¡Todas las anteriores son inolvidables!"
        ],
        correctIndex: 3,
        explanation: "¡Exacto! El 25 de julio comenzó todo, pero cada momento contigo —desde nuestro viaje a la Colonia Tovar hasta aquel primer beso— es un tesoro."
      },
      reward: {
        type: "photo_quote",
        photoUrl: "assets/images/foto-08.jpg",
        quote: "El 25 de julio fue el inicio de mi historia favorita.",
        note: "Y me alegra saber que cada día juntos sigue siendo el mejor capítulo."
      }
    },
    {
      day: 9,
      title: "Día 9: Video de Marso 🎬",
      subtitle: "Un video sorpresa de parte de Marso para ti",
      gameType: "video",
      gameData: {},
      reward: {
        type: "video",
        photoUrl: "assets/images/foto-09.jpg",
        quote: "Un mensaje muy especial en video de parte de Marso ❤️",
        videoUrl: "assets/video/video-dia-9.mp4",
        videoTitle: "🎬 Video sorpresa de Marso",
        note: "Dale play y sube el volumen para ver este mensaje con mucho cariño de parte de Marso ✨"
      }
    },
    {
      day: 10,
      title: "Día 10: Sorpresa de tu Hermano Emma 🎙️",
      subtitle: "Arma esta foto para escuchar un mensaje de tu hermano Emma",
      gameType: "puzzle",
      gameData: {
        gridSize: 3,
        photoUrl: "assets/images/foto-emma.jpg",
        hint: "Ordena las piezas para desbloquear el audio de Emma"
      },
      reward: {
        type: "audio",
        photoUrl: "assets/images/foto-emma.jpg",
        quote: "Aunque a veces moleste, siempre te quiero, hermana. ❤️",
        audioUrl: "assets/audio/audio-dia-10-emma.m4a",
        audioTitle: "Mensaje de voz de tu hermano Emma 🎙️",
        note: "Dale play y sube el volumen para escuchar este mensaje de parte de tu hermano Emma 😂❤️"
      }
    },
    {
      day: 11,
      title: "Día 11: Raspadito Dulce",
      subtitle: "Raspa la superficie para descubrir una sorpresa tierna",
      gameType: "scratch",
      gameData: {
        coverColor: "#9e2a2b",
        secretText: "¡Te amo más de lo que las estrellas brillan en Nochebuena, Rokyy! ✨"
      },
      reward: {
        type: "photo_quote",
        photoUrl: "assets/images/foto-11.jpg",
        quote: "Eres la casualidad más linda y mi destino favorito.",
        note: "Gracias por llenar de magia y risas cada rincón de mi vida."
      }
    },
    {
      day: 12,
      title: "Día 12: Memoria de Corazones",
      subtitle: "Empareja los iconos de nuestros planes favoritos",
      gameType: "memory",
      gameData: {
        cards: ["🍿", "🍕", "✈️", "🛋️", "🍷", "💖"]
      },
      reward: {
        type: "photo_quote",
        photoUrl: "assets/images/foto-12.jpg",
        quote: "Llegamos a la mitad de camino hacia la Navidad, Rokyy.",
        note: "¡Y aún nos quedan 12 días llenos de sorpresas hermosas!"
      }
    },
    {
      day: 13,
      title: "Día 13: El Crucigrama de Nuestro Hogar",
      subtitle: "Pistas sobre nosotros y lo que sentimos",
      gameType: "crossword",
      gameData: {
        clues: [
          { number: 1, direction: "across", clue: "Viene envuelto bajo el árbol con lazos en Navidad, pero para mí el más grande eres tú", answer: "REGALO", row: 2, col: 0 },
          { number: 2, direction: "down", clue: "No es una casa ni cuatro paredes; es dondequiera que estés tú abrazándome", answer: "HOGAR", row: 0, col: 2 },
          { number: 3, direction: "across", clue: "La sensación de tranquilidad profunda que me da recostar mi cabeza en tu pecho", answer: "PAZ", row: 3, col: 1 }
        ]
      },
      reward: {
        type: "photo_quote",
        photoUrl: "assets/images/foto-13.jpg",
        quote: "El mejor regalo de cada Navidad siempre serás tú, Rokyy.",
        note: "Contigo tengo hogar, paz y el amor más bonito que jamás soñé."
      }
    },
    {
      day: 14,
      title: "Día 14: La Palabra Secreta 2",
      subtitle: "Adivina la palabra del día (5 letras)",
      gameType: "wordle",
      gameData: {
        secretWord: "JULIO",
        hint: "El mes en que nuestras vidas se unieron para siempre"
      },
      reward: {
        type: "photo_quote",
        photoUrl: "assets/images/foto-14.jpg",
        quote: "Un 25 de julio cambió mi destino, y hoy no cambiaría nada.",
        note: "Cada aniversario es un recordatorio de la gran fortuna que tengo al tenerte."
      }
    },
    {
      day: 15,
      title: "Día 15: Carta de tu Prima Alondra",
      subtitle: "Rompe el sello para leer este mensaje tan especial",
      gameType: "letter",
      gameData: {
        sealColor: "#2d6a4f",
        envelopeTitle: "De tu prima Alondra • Con todo su orgullo y amor"
      },
      reward: {
        type: "letter",
        photoUrl: "assets/images/carta-alondra.jpg",
        letterContent: `Te amo y estoy muy orgullosa de ti, de lo fuerte y valiente que eres. Tu incansable lucha te llevará a tener muchísimo éxito en la vida.

Sigue conservando ese carisma y esa elocuencia que te caracterizan; estoy segura de que te harán llegar muy lejos. Me llena de orgullo ver la mujer que eres y la excelencia profesional que estás alcanzando, mamita.

Hay alguien que estoy segura de que está aún más orgullosa que yo: mi abuela Olga. Que Dios y ella sigan guiando tu camino y rodeándote de gente maravillosa.

Te amo muchísimo, mi Karlita bella. ❤️

— Tu prima Alondra`,
        quote: "Te amo y estoy muy orgullosa de ti, mi Karlita bella.",
        note: "Un mensaje lleno de orgullo, bendiciones y amor de parte de tu prima Alondra."
      }
    },
    {
      day: 16,
      title: "Día 16: Rompecabezas de Recuerdos",
      subtitle: "Arma nuestra foto para desbloquear tu canción especial",
      gameType: "puzzle",
      gameData: {
        gridSize: 3,
        photoUrl: "assets/images/foto-16.jpg",
        hint: "Arma la imagen para desbloquear tu canción"
      },
      reward: {
        type: "audio",
        photoUrl: "assets/images/foto-16.jpg",
        quote: "Desde aquel 25 de julio supe que cada pieza de mi vida encajaba contigo.",
        note: "Vivir este mes de diciembre a tu lado es el mejor regalo, Rokyy. Cada instante juntos es perfecto.",
        audioUrl: "assets/audio/audio-dia-1.mp3",
        audioTitle: "Canción especial para Rokyy 🎵"
      }
    },
    {
      day: 17,
      title: "Día 17: Trivia Cómplice",
      subtitle: "¿Quién es más probable que...?",
      gameType: "trivia",
      gameData: {
        question: "¿Quién de los dos es más consentido/a cuando estamos juntos?",
        options: [
          "Luis, ¡le encanta que lo consientan!",
          "Karla, ¡se merece todos los mimos!",
          "¡Los dos nos consentimos por igual!",
          "Depende de quién se despierte más cariñoso"
        ],
        correctIndex: 2,
        explanation: "¡Exacto! El secreto de Luis & Karla es consentirse y cuidarse todos los días."
      },
      reward: {
        type: "photo_quote",
        photoUrl: "assets/images/foto-17.jpg",
        quote: "Consentir a Rokyy es mi actividad favorita.",
        note: "Nunca dejaré de buscar maneras de sacarte una sonrisa."
      }
    },
    {
      day: 18,
      title: "Día 18: Raspadito Navideño Especial",
      subtitle: "Raspa la esfera dorada para descubrir tu mensaje",
      gameType: "scratch",
      gameData: {
        coverColor: "#b08968",
        secretText: "Eres lo mejor que me ha pasado en la vida, Rokyy. ¡Te amo infinito! ✨❤️"
      },
      reward: {
        type: "photo_quote",
        photoUrl: "assets/images/foto-18.jpg",
        quote: "Gracias por existir y hacer mis días tan felices, Rokyy.",
        note: "Cada momento contigo vale oro para mí."
      }
    },
    {
      day: 19,
      title: "Día 19: Memoria Navideña",
      subtitle: "Encuentra los pares de adornos",
      gameType: "memory",
      gameData: {
        cards: ["🔔", "🕯️", "⛄", "🌟", "🦌", "🍪"]
      },
      reward: {
        type: "audio",
        photoUrl: "assets/images/foto-19.jpg",
        quote: "Cada detalle tuyo es un tesoro que guardo con amor.",
        audioUrl: "assets/audio/audio-dia-19.mp3",
        audioTitle: "Canción: Por qué me enamoras cada día más, Rokyy ❤️",
        note: "Dale play y recuerda lo especial que eres para mí."
      }
    },
    {
      day: 20,
      title: "Día 20: La Ruleta de los Recuerdos",
      subtitle: "Gira para elegir qué recuerdo repasaremos hoy",
      gameType: "wheel",
      gameData: {
        options: [
          "Nuestra primera cita 📸",
          "Aquel 25 de julio de aniversario 🗓️",
          "La anécdota que más nos hace reír 😂",
          "Nuestro abrazo más largo y tierno 🫂",
          "Cuando nos dijimos Rokyy por primera vez ✨",
          "El momento en que supimos que era amor verdadero ❤️"
        ]
      },
      reward: {
        type: "photo_quote",
        photoUrl: "assets/images/foto-03.jpg",
        quote: "Nuestra historia es mi libro favorito, Rokyy.",
        note: "¡Y cada página a tu lado vale la pena vivirla mil veces!"
      }
    },
    {
      day: 21,
      title: "Día 21: La Palabra Secreta 3",
      subtitle: "Adivina la palabra del día (5 letras)",
      gameType: "wordle",
      gameData: {
        secretWord: "HOGAR",
        hint: "No es un lugar físico, eres tú para mí"
      },
      reward: {
        type: "photo_quote",
        photoUrl: "assets/images/foto-21.jpg",
        quote: "Hogar es dondequiera que estés tú, Rokyy.",
        note: "Faltan solo 3 días para Nochebuena. La emoción de celebrarlo juntos es infinita."
      }
    },
    {
      day: 22,
      title: "Día 22: El Crucigrama de Navidad",
      subtitle: "Descifra estas pistas navideñas",
      gameType: "crossword",
      gameData: {
        clues: [
          { number: 1, direction: "down", clue: "Cae suave y fría del cielo de diciembre, pero a tu lado no existe el frío", answer: "NIEVE", row: 0, col: 4 },
          { number: 2, direction: "across", clue: "Brilla en la punta del árbol y en tus ojos cuando sonríes", answer: "ESTRELLA", row: 2, col: 0 },
          { number: 3, direction: "across", clue: "Lo que se pide con los ojos cerrados a las doce, aunque mi deseo ya eres tú", answer: "DESEO", row: 4, col: 3 }
        ]
      },
      reward: {
        type: "photo_quote",
        photoUrl: "assets/images/foto-22.jpg",
        quote: "La paz más profunda la encuentro en tus ojos, Rokyy.",
        note: "Falta muy poquito para Nochebuena y mi único deseo sigue siendo compartir mil Navidades más contigo."
      }
    },
    {
      day: 23,
      title: "Día 23: Víspera de la Víspera",
      subtitle: "Raspa para descubrir la antesala de Navidad",
      gameType: "scratch",
      gameData: {
        coverColor: "#7b1825",
        secretText: "¡Mañana es Nochebuena! Prepárate para el regalo más grande, Rokyy ❤️"
      },
      reward: {
        type: "photo_quote",
        photoUrl: "assets/images/foto-23.jpg",
        quote: "La víspera se llena de magia cuando sé que la pasaré a tu lado.",
        note: "No puedo dejar de sonreír pensando en todo lo que hemos vivido este mes."
      }
    },
    {
      day: 24,
      title: "Día 24: La Gran Nochebuena 🎄",
      subtitle: "El sobre dorado final. Rompe el sello conmemorativo.",
      gameType: "letter",
      gameData: {
        sealColor: "#d4af37",
        envelopeTitle: "Para el amor de mi vida, Rokyy, en esta Nochebuena"
      },
      reward: {
        type: "letter",
        photoUrl: "assets/images/foto-15.jpg",
        letterContent: `¡Feliz Navidad Rokyy! 🎄✨

Hoy llegamos al final de este calendario, pero es solo el inicio de todo lo hermoso que nos queda por vivir juntos.

Desde aquel 25 de julio en que comenzó nuestra historia, cada día ha sido una aventura inolvidable. Si Papá Noel me preguntara qué deseo este año, le diría que no me falta nada: porque tener tus risas, tus abrazos cuando hace frío y tu amor incondicional es más de lo que jamás soñé.

Gracias por ser mi paz, mi cómplice, Rokyy y mi hogar.

Te amo con todo mi corazón, hoy, mañana y todas las Navidades que están por venir.

¡Feliz Nochebuena, mi amor! ❤️🥂`,
        quote: "Tú eres mi milagro de Navidad preferido, Rokyy.",
        audioUrl: "assets/audio/audio-dia-24.mp3",
        audioTitle: "Nuestra canción de Nochebuena 🥂❤️",
        coupon: {
          title: "Vale por una vida entera haciéndote feliz",
          details: "Sin fecha de caducidad. Válido por siempre para Rokyy.",
          code: "AMOR-ETERNO-ROKYY-24"
        }
      }
    }
  ]
};
