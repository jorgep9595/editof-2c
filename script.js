const app = () => document.getElementById("app");
let currentSceneId = null;
let dialogueIndex = 0;

function goToScene(sceneId) {
  const scene = SCENES[sceneId];
  if (!scene) return console.error("Escena no encontrada:", sceneId);

  currentSceneId = sceneId;
  dialogueIndex = 0;
  document.body.onclick = null;
  window.onkeydown = null;
  window.onkeyup = null;
  BattleSystem.stop();

  if (scene.music) AudioManager.playMusic(scene.music);

  if (scene.type === "battle") {
    BattleSystem.start(scene.battleId);
    return;
  }

  const renderers = {
    menu: renderMenu,
    dialogue: renderDialogue,
    visualNovel: renderVisualNovel,
    renderImage: renderImage,
    imageOnly: renderImage,
    choice: renderChoice,
    badEnding: renderBadEnding,
    secretEnding: renderSecretEnding,
    secretScene: renderSecretScene
  };

  const renderer = renderers[scene.type];
  if (!renderer) return console.error("Tipo de escena no soportado:", scene.type);
  renderer(scene);
}

function renderMenu(scene) {
  const albumUnlocked = localStorage.getItem("albumUnlocked") === "true";

  app().innerHTML = `
    <main class="undertale-menu-screen">
      <section class="undertale-menu-logo-area">
        <img 
          class="undertale-menu-logo" 
          src="assets/images/ui/menu-logo.png" 
          alt="Logo del juego"
          onerror="this.style.display='none'"
        >
      </section>

      <section class="undertale-menu-box">
        ${scene.buttons.map((button) => {
          if (button.action === "album") {
            return `
              <button 
                class="undertale-menu-option ${albumUnlocked ? "" : "locked"}" 
                data-action="album"
              >
                <span class="menu-heart">♥</span>
                <span>${albumUnlocked ? "ÁLBUM" : "ÁLBUM"}</span>
              </button>
            `;
          }

          return `
            <button class="undertale-menu-option" data-next="${button.next}">
              <span class="menu-heart">♥</span>
              <span>${button.label}</span>
            </button>
          `;
        }).join("")}
      </section>
    </main>
  `;

  document.querySelectorAll("[data-next]").forEach((btn) => {
    btn.addEventListener("click", () => goToScene(btn.dataset.next));
  });

  document.querySelector("[data-action='album']")?.addEventListener("click", () => {
    if (albumUnlocked) {
      window.location.href = "album.html";
    } else {
      //alert("El álbum se desbloquea al encontrar el secreto del final bueno.");
    }
  });

}

function renderDialogue(scene) {
  app().innerHTML = `
    <main class="scene" style="background-image: url('${scene.background || "assets/images/backgrounds/menu-bg.png"}')">
      <section class="scene-content dialogue-card">
        <div class="vn-text" id="dialogueText"></div>
        <p class="vn-hint">Click para continuar</p>
      </section>
    </main>`;
  setupDialogueProgress(scene, document.getElementById("dialogueText"));
}

function renderVisualNovel(scene) {
  app().innerHTML = `
    <main class="vn-frame" style="background-image: url('${scene.background}')">
      <section class="vn-box ${isPapyrusScene(scene) ? "papyrus-dialogue" : ""}">
        <div class="vn-speaker">${scene.speaker || ""}</div>
        <div class="vn-text" id="vnText"></div>
        <div class="vn-hint">Click o Enter para continuar</div>
      </section>
    </main>`;
  setupDialogueProgress(scene, document.getElementById("vnText"));
}

function isPapyrusScene(scene) {
  const speaker = String(scene.speaker || "").toLowerCase();
  return speaker.includes("papyrus");
}

function setupDialogueProgress(scene, textElement) {
  const showLine = () => {
    textElement.textContent = scene.lines[dialogueIndex] || "";
  };

  const advance = () => {
    dialogueIndex++;
    if (dialogueIndex >= scene.lines.length) {
      goToScene(scene.next || "menu");
    } else {
      showLine();
    }
  };

  showLine();
  setTimeout(() => {
    document.body.onclick = advance;
    window.onkeydown = (event) => {
      if (event.key === "Enter" || event.key === " ") advance();
    };
  }, 100);
}

function renderChoice(scene) {
  app().innerHTML = `
    <main class="scene" style="background-image: url('${scene.background}')">
      <section class="scene-content choice-card">
        <div class="vn-speaker">${scene.speaker || ""}</div>
        <div class="vn-text">
          ${scene.lines.map((line) => `<p>${line}</p>`).join("")}
        </div>
        <div class="choice-buttons">
          ${scene.choices.map((choice) => `<button class="game-button" data-next="${choice.next}">${choice.label}</button>`).join("")}
        </div>
      </section>
    </main>`;
  document.body.onclick = null;
  window.onkeydown = null;
  document.querySelectorAll("[data-next]").forEach((btn) => btn.addEventListener("click", () => goToScene(btn.dataset.next)));
}

function renderBadEnding(scene) {
  app().innerHTML = `
    <main class="scene" style="background-image: url('${scene.background}')">
      <section class="scene-content ending-card">
        <h1 class="menu-title">${scene.title}</h1>
        <div class="vn-text">${scene.lines.map((line) => `<p>${line}</p>`).join("")}</div>
        <div class="ending-buttons">
          <button class="game-button" id="retryChoice">VOLVER A ELEGIR</button>
        </div>
      </section>
    </main>`;
  document.getElementById("retryChoice").addEventListener("click", () => goToScene(scene.retry));
}

function renderSecretEnding(scene) {
  app().innerHTML = `
    <main class="scene" style="background-image: url('${scene.background}')">
      <img class="secret-object" id="secretObject" src="${scene.secretImage}" alt="Objeto secreto" title="¿Qué es eso?" onerror="this.style.border='2px solid gold'; this.style.background='gold';">
      <section class="scene-content dialogue-card">
        <div class="vn-text">${scene.lines.map((line) => `<p>${line}</p>`).join("")}</div>
        <p class="secret-note">Busca el objeto que cae en el fondo...</p>
      </section>
    </main>`;
  document.getElementById("secretObject").addEventListener("click", () => goToScene(scene.secretNext));
}

function renderSecretScene(scene) {
  localStorage.setItem("albumUnlocked", "true");
  app().innerHTML = `
    <main class="scene" style="background-image: url('${scene.background}')">
      <section class="scene-content ending-card">
        <h1 class="menu-title">SECRETO ENCONTRADO</h1>
        <div class="vn-text">${scene.lines.map((line) => `<p>${line}</p>`).join("")}</div>
        <div class="ending-buttons">
          <a class="game-button" href="album.html">ABRIR ÁLBUM</a>
          <button class="game-button" id="backMenu">VOLVER AL MENÚ</button>
        </div>
      </section>
    </main>`;
  document.getElementById("backMenu").addEventListener("click", () => goToScene("menu"));
}

function renderImage(scene) {
  app().innerHTML = `
    <main class="image-only-frame" id="imageOnlyFrame" style="background-image: url('${scene.background}')">
      ${scene.showHint === false ? "" : `<div class="image-only-hint">Click o Enter para continuar</div>`}
    </main>
  `;

  const frame = document.getElementById("imageOnlyFrame");

  const advance = () => {
    goToScene(scene.next || "menu");
  };

  frame.addEventListener("click", advance);

  window.onkeydown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      advance();
    }
  };
}

document.addEventListener("DOMContentLoaded", () => {
  AudioManager.init();
  goToScene("menu");
});

