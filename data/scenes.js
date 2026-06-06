const SCENES = {
  menu: {
    type: "menu",
    music: "assets/audio/menu.mp3",
    title: "LA AVENTURA DE EDITOF",
    subtitle: "Una historia de rescate, recuerdos y amistad.",
    buttons: [
      { label: "INICIAR", next: "intro1" },
      { label: "ÁLBUM", action: "album" },
      { label: "CRÉDITOS", next: "credits" }
    ]
  },

  credits: {
    type: "renderImage",
    music: "assets/audio/credits.mp3",
    background: "assets/images/backgrounds/credits.png",
    next: "menu"
  },

  intro1: {
    type: "visualNovel",
    music: "assets/audio/intro.mp3",
    background: "assets/images/cinematics/intro-search.png",
    speaker: "Narrador",
    lines: [
      "Editof llevaba tiempo buscando a sus amigos. Se sentía muy solito.",
      "Rubén, Tanooki, Yukki y Senku habían desaparecido sin dejar rastro.",
      "Entonces encontró un agujero extraño, demasiado oscuro para ignorarlo.",
      "Editof: Quizás por aquí encuentre quesadillas con queso.",
    ],
    next: "introFall"
  },

  introFall: {
    type: "visualNovel",
    music: "assets/audio/intro.mp3",
    background: "assets/images/cinematics/intro-fall.png",
    speaker: "Narrador",
    lines: [
      "Editof cayó.",
      "Editof: '¡Aaaay weeeey, echen pajaaaaa!'",
      "-dijo tranquilamente mientras caía a las profundidades.",
      "Milagrosamente, solo se rompió todos los huesos excepto el meñique del pie izquierdo.",
      "Pero no sintió dolor. En la oscuridad, alguien parecía esperarlo."
    ],
    next: "papyrusReveal"
  },

  papyrusReveal: {
    type: "visualNovel",
    music: "assets/audio/final-trap.mp3",
    background: "assets/images/cinematics/darth-papyrus-reveal.png",
    speaker: "Darth Papyrus",
    lines: [
      "NYEH  HEH  HEH... LLEGASTE TARDE, HUMANO.",
      "TUS AMIGOS YA NO PUEDEN ESCUCHARTE.",
      "INTENTA SI QUIERES... PERO YA NINGUNO RECUERDA QUIÉN ES O POR QUÉ... ¿ES?.",
      "NYEH  HEH  HEH  HEH",
    ],
    next: "battleRuben"
  },

  battleRuben: { type: "battle", battleId: "ruben" },
  battleTanooki: { type: "battle", battleId: "tanooki" },
  battleYukki: { type: "battle", battleId: "yukki" },
  battleSenku: { type: "battle", battleId: "senku" },

  finalTrap: {
    type: "choice",
    music: "assets/audio/final-trap.mp3",
    background: "assets/images/final/papyrus-captures-friends.png",
    speaker: "Darth Papyrus",
    lines: [
      "Los cuatro amigos estaban libres... o eso parecía.",
      "De pronto, Darth Papyrus apareció una vez más.",
      "Esta vez no controló sus mentes. Los encerró en cárceles detrás de ellos.",
      "Darth Papyrus: NYEH HEH HEH... únete a mí, humano Editof."
    ],
    choices: [
      { label: "UNIRSE A DARTH PAPYRUS", next: "badEnding" },
      { label: "FINALIZAR EL RESCATE", next: "hiddenPower" }
    ]
  },

  badEnding: {
    type: "badEnding",
    music: "assets/audio/bad-ending.mp3",
    background: "assets/images/final/darth-papyrus-offer.png",
    title: "BAD ENDING",
    lines: [
      "Editof corrió hacia Papyrus primero.",
      "Darth Papyrus sonrió. Era justo lo que esperaba.",
      "Sus amigos quedaron atrapados, alguién gritó: 'Me amarraron como puercooo.'",
      "Tuvieron una cita y comieron espagueti. A Editof le dolió la panza y lo encerraron también."
    ],
    retry: "finalTrap"
  },

  hiddenPower: {
    type: "visualNovel",
    music: "assets/audio/hidden-power.mp3",
    background: "assets/images/final/editof-hidden-power.png",
    speaker: "Narrador",
    lines: [
      "Editof no cayó en la trampa.",
      "Editof: ¡Ni madres, jijo de tu cola!.",
      "Primero liberó a todos por completo.",
      "Entonces algo despertó dentro de él. Quizás hambre... no, un poder oculto.",
      "Usando el recuerdo de todos los caminos recorridos juntos y unos buenos tacos, usó un rayo liberador."
    ],
    next: "papyrusFreed"
  },

  papyrusFreed: {
    type: "visualNovel",
    music: "assets/audio/good-ending.mp3",
    background: "assets/images/final/papyrus-freed.png",
    speaker: "Papyrus",
    lines: [
      "HUMANO... AMIGOS DEL HUMANO...",
      "YO, EL GRAN PAPYRUS, CREO QUE HICE ALGO MUY POCO GRANDE.",
      "GRACIAS POR NO ABANDONARME EN LA OSCURIDAD DE ESA PELUCA AZUL.",
      "AHORA VAYAN. Y NO OLVIDEN COMER ESPAGUETI, NYE  HE  HE."
    ],
    next: "goodEnding"
  },

  goodEnding: {
    type: "secretEnding",
    music: "assets/audio/good-ending.mp3",
    background: "assets/images/final/friends-leaving-castle.png",
    secretImage: "assets/images/final/secret-object.png",
    lines: [
      "Los cinco amigos salieron del castillo.",
      "El mundo subterráneo quedó atrás.",
      "Pero algo pequeño cayó lentamente en el fondo..."
    ],
    secretNext: "secretScene"
  },

  secretScene: {
    type: "secretScene",
    music: "assets/audio/secret-scene.mp3",
    background: "assets/images/final/secret-scene.png",
    lines: [
      "HAS DESBLOQUEADO: EL ÁLBUM DE EDITOF."
    ]
  }
};
