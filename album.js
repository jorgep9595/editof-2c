const ALBUM_CONFIG = {
  music: "assets/audio/album.mp3",
  cover: "assets/images/album/portada.png",
  menuUrl: "index.html"
};

const albumEntries = [
  {
    name: "Rubén",
    signature: "Rubén",
    image: "assets/images/album/recuerdo1.png",
    message: `Hola amigo. Oye feliz cumpleaños nose que decirte amigo siempre me costo decir o expresar sentimientos pero quiero que sepas que espero que la pases bien, eres una gran persona, sé que sin ti , sin tu ayuda, sin tus consejos y sin tus palabras, yo ya habría caído, por eso en este día te quiero decir gracias y que cumplas más años, pedazo de zopenco, pero se te quiere.`,
  },
  {
    name: "Jax",
    signature: "Jackye",
    image: "assets/images/album/recuerdo2.png",
    message: `Feliz cumpoeaños Ami mejor amigo y la persona más inteligente que he conocido. Te admiro y te quiero mucho ❤️`,
  },
  {
    name: "Sicario",
    signature: "Sicario",
    image: "assets/images/album/recuerdo3.png",
    message: `Editof, me sobran las palabras para describir cuánto te quiero madafaker, en este poco tiempo te has convertido en alguien muy importante para mí, en alguien que en verdad puedo confiar, gracias por siempre estar ahí, pásatela increíble hoy en tu día, y a darle con los proyectos que eres el mejor. ⭐️`,
  },
  {
    name: "Senku",
    signature: "Senku",
    image: "assets/images/album/recuerdo4.png",
    message: `Que este nuevo año de vida esté lleno de éxitos, buenas vibras y sueños cumplidos. ¡Eres grande, Editof! Disfruta de tu día al máximo.`,
  },
  {
    name: "Kraken",
    signature: "Kraken",
    image: "assets/images/album/recuerdo5.png",
    message: `Feliz cumpleaños Edit... quiero darte las gracias por tantos momentos y tantas cosas que hemos vivido a través de tus streams. No sabes cuánto te aprecio y quiero, por eso, para celebrar tu cumpleaños, te dedico estas palabras... Lo quiero mucho. Que la pase bien y que siempre, pero siempre, le vaya bien esté donde esté... De un pulpo a su patrón favorito.... lo quiero mucho. Feliz cumpleaños Editof.`,
  },
  {
    name: "Dylan",
    signature: "Dylan",
    image: "assets/images/album/recuerdo6.png",
    message: `¡Feliz cumpleaños Editof!`,
  },
  {
    name: "Tanket",
    signature: "Tanket",
    image: "assets/images/album/recuerdo10.png",
    message: `FELIZ CUMPLE EDITOOOOOOOFF este regalo es la muestra de afecto que tengo hacia ti.`,
  },
  {
    name: "Nana",
    signature: "Nana Banana",
    image: "assets/images/album/recuerdo11.png",
    message: `Feliz cumpleaños mi amo Editof, el que me azota con látigo encuerado y el que le quiero llenar de mayonesa ese mini elote que tienes, deseo que cumplas más y en vez de aumentar esos números te aumente el pito, para que me hagas tuya y me azotes con él, me pongas como chocolate caliente, se le quiere mi pitín cortito mexicano ❤️ pásala rico como quiero darte
De Nana para Editof`,
  },
  {
    name: "Tanooki",
    signature: "Tanooki",
    image: "assets/images/album/recuerdo7.png",
    message: `Vaaaale, y después de trabajar en todo esto me toca escribir. Qué más puedo decirte, sinceramente debo primero debo agradecer ya que todo esto que vivo técnicamente es gracias a tu canal y tu decisión de hacer streams. A veces la diferencia de edad no se nota y agradezco haber encontrado un amigo de tu calidad. Espero sigas disfrutando de la vida y todo lo bueno que esta trae, porque no todo es malo o difícil. ¡Muchas felicidades! Te deseo muchos años más, muchos más recuerdos agradables y nunca pierdas esa escencia creativa que inspira a las personas a tu alrededor. Feliz cumpleaños, Editofu-san.`,
  },
  {
    name: "Yukki",
    signature: "MegamamiYukki",
    image: "assets/images/album/recuerdo8.png",
    message: `Ya casi cumplimos un año de conocernos y, aunque suene poco tiempo, la verdad es que te has vuelto una persona muy especial en mi día a día :3

Me gusta mucho que cuando nos juntamos para hacer el mal podemos ser bien caóticos, aunque nuestras maldades sean ligeritas y nunca nada serio (buscar la muerte de Tanooki a base de risa o el maltrato al elfo masoquista de Ruben), obvio. Aun así, siempre logras hacer que el rato sea divertido.

También sé que a veces no somos los mejores comunicándonos, pero incluso con eso, me gusta pasar tiempo contigo. Me alegra haberte conocido y que formes parte de mis días, aunque sea desde la distancia. Gracias por estar, por las risas, por el caos y por ser alguien importante para mí :3
Feliz cumpleaños porqueriota wiwiwi  ♡`,
  },
  {
    name: "Mensaje Final",
    signature: "Todos",
    image: "assets/images/album/recuerdo9.png",
    message: `Feliz cumpleaños, Editof.

Gracias por existir y formar parte de esta aventura.`,
  }
];

const AlbumAudio = {
  currentMusic: null,
  volume: 0.6,
  muted: false,

  init() {
    const savedVolume = localStorage.getItem("albumVolume");
    const savedMuted = localStorage.getItem("albumMuted");

    if (savedVolume !== null) {
      this.volume = Number(savedVolume);
    }

    if (savedMuted !== null) {
      this.muted = savedMuted === "true";
    }

    const muteButton = document.getElementById("albumMuteButton");
    const volumeSlider = document.getElementById("albumVolumeSlider");

    if (volumeSlider) {
      volumeSlider.value = this.volume;
      volumeSlider.addEventListener("input", () => {
        this.setVolume(Number(volumeSlider.value));
      });
    }

    if (muteButton) {
      muteButton.textContent = this.muted ? "🔇" : "🔊";
      muteButton.addEventListener("click", () => {
        const muted = this.toggleMute();
        muteButton.textContent = muted ? "🔇" : "🔊";
      });
    }
  },

  playMusic(src) {
    if (!src) return;

    if (this.currentMusic && this.currentMusic.dataset.src === src) {
      return;
    }

    if (this.currentMusic) {
      this.currentMusic.pause();
      this.currentMusic.currentTime = 0;
    }

    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = this.muted ? 0 : this.volume;
    audio.dataset.src = src;

    this.currentMusic = audio;

    audio.play().catch(() => {
      console.log("La música del álbum iniciará cuando el usuario interactúe.");
    });
  },

  setVolume(value) {
    this.volume = value;

    if (this.currentMusic && !this.muted) {
      this.currentMusic.volume = this.volume;
    }

    localStorage.setItem("albumVolume", String(this.volume));
  },

  toggleMute() {
    this.muted = !this.muted;

    if (this.currentMusic) {
      this.currentMusic.volume = this.muted ? 0 : this.volume;
    }

    localStorage.setItem("albumMuted", String(this.muted));
    return this.muted;
  }
};

let currentPageIndex = 0;
let albumOpened = false;

const albumApp = () => document.getElementById("albumApp");

document.addEventListener("DOMContentLoaded", () => {
  AlbumAudio.init();
  renderCover();
});

function renderCover() {
  albumOpened = false;

  albumApp().innerHTML = `
    <main class="album-screen">
      <section class="album-cover-view">
        <h1 class="album-title">ÁLBUM DE EDITOF</h1>

        <img 
          class="book-cover" 
          src="${ALBUM_CONFIG.cover}" 
          alt="Portada del álbum"
          onerror="this.style.display='none'"
        >

        <div class="album-button-row">
          <button class="album-button" id="openAlbumButton">ABRIR ÁLBUM</button>
          <a class="album-button" href="${ALBUM_CONFIG.menuUrl}">VOLVER AL INICIO</a>
        </div>
      </section>
    </main>
  `;

  document.getElementById("openAlbumButton").addEventListener("click", () => {
    albumOpened = true;
    AlbumAudio.playMusic(ALBUM_CONFIG.music);
    renderBook();
  });
}

function renderBook() {
  const leftEntry = albumEntries[currentPageIndex];
  const rightEntry = albumEntries[currentPageIndex + 1];

  const totalPages = Math.ceil(albumEntries.length / 2);
  const currentPage = Math.floor(currentPageIndex / 2) + 1;

  albumApp().innerHTML = `
    <main class="album-screen">
      <section class="book-view">
        <div class="book-shell page-turn" id="bookShell">
          ${renderBookPage(leftEntry, currentPageIndex)}
          ${renderBookPage(rightEntry, currentPageIndex + 1)}
        </div>

        <div class="book-status">
          Página ${currentPage} de ${totalPages} (puedes hacer click en las páginas)
        </div>

        <div class="album-button-row">
          <button class="album-button" id="prevPageButton" ${currentPageIndex === 0 ? "disabled" : ""}>ANTERIOR</button>
          <button class="album-button" id="nextPageButton" ${currentPageIndex + 2 >= albumEntries.length ? "disabled" : ""}>SIGUIENTE</button>
          <button class="album-button" id="closeBookButton">CERRAR LIBRO</button>
          <a class="album-button" href="${ALBUM_CONFIG.menuUrl}">VOLVER AL INICIO</a>
        </div>
      </section>
    </main>

    <div class="entry-modal hidden" id="entryModal">
      <div class="entry-modal-card" id="entryModalCard"></div>
    </div>
  `;

  document.querySelectorAll("[data-entry-index]").forEach((entryButton) => {
    entryButton.addEventListener("click", () => {
      const index = Number(entryButton.dataset.entryIndex);
      openEntryModal(albumEntries[index]);
    });
  });

  document.getElementById("prevPageButton").addEventListener("click", () => {
    if (currentPageIndex > 0) {
      currentPageIndex -= 2;
      renderBook();
    }
  });

  document.getElementById("nextPageButton").addEventListener("click", () => {
    if (currentPageIndex + 2 < albumEntries.length) {
      currentPageIndex += 2;
      renderBook();
    }
  });

  document.getElementById("closeBookButton").addEventListener("click", () => {
    renderCover();
  });

  setupModalClose();
}

function renderBookPage(entry, index) {
  if (!entry) {
    return `
      <article class="book-page empty">
        <p>Esta página está esperando otro recuerdo...</p>
      </article>
    `;
  }

  return `
    <article class="book-page">
      <button class="album-entry" data-entry-index="${index}">
        <img 
          class="entry-thumb" 
          src="${entry.image}" 
          alt="${entry.name}"
          onerror="this.style.border='4px dashed #2d1608'; this.style.background='#111';"
        >
        <h2 class="entry-name">${entry.name}</h2>
        <p class="entry-preview">${createPreview(entry.message)}</p>
      </button>
    </article>
  `;
}

function createPreview(message) {
  const cleanMessage = String(message || "").replace(/\s+/g, " ").trim();

  if (cleanMessage.length <= 115) {
    return cleanMessage;
  }

  return `${cleanMessage.slice(0, 115)}...`;
}

function openEntryModal(entry) {
  const modal = document.getElementById("entryModal");
  const card = document.getElementById("entryModalCard");

  card.innerHTML = `
    <img 
      class="modal-image" 
      src="${entry.image}" 
      alt="${entry.name}"
      onerror="this.style.border='2px dashed white'; this.style.background='#111';"
    >

    <section class="modal-content">
      <h2 class="modal-title">${entry.name}</h2>
      <div class="modal-message">${escapeHtml(entry.message)}</div>
      <div class="modal-signature">— ${escapeHtml(entry.signature || entry.name)}</div>
      <div class="modal-hint">Click fuera de esta ventana para cerrar.</div>
    </section>
  `;

  modal.classList.remove("hidden");
}

function setupModalClose() {
  const modal = document.getElementById("entryModal");
  const card = document.getElementById("entryModalCard");

  modal.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  card.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  window.onkeydown = (event) => {
    if (event.key === "Escape") {
      modal.classList.add("hidden");
    }
  };
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;")
    .replaceAll("\n", "<br>");
}