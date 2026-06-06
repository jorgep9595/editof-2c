const BattleSystem = {
  battle: null,
  app: null,
  box: null,
  heart: null,
  hpFill: null,
  hpNumber: null,
  textBox: null,
  saveButton: null,
  maxHp: 20,
  hp: 20,
  turn: 0,
  attackActive: false,
  invulnerable: false,
  animationFrame: null,
  attackTimer: null,
  heartPosition: { x: 360, y: 140 },
  keys: { ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false, w: false, a: false, s: false, d: false, W: false, A: false, S: false, D: false },
  orbs: [],
  hack: false,

  start(battleId) {
    this.stop();
    this.battle = BATTLES[battleId];
    this.app = document.getElementById("app");
    if (!this.battle || !this.app) return console.error("Batalla no encontrada:", battleId);

    this.maxHp = 20;
    if (typeof this.hp !== "number" || this.hp <= 0) {
      this.hp = 20;
    }
    this.turn = 0;
    this.attackActive = false;
    this.invulnerable = false;
    this.orbs = [];

    AudioManager.playMusic(this.battle.music);
    this.render();
    this.bindKeys();
    this.updateHp();
    this.setText(`* ${this.battle.name} está bajo una magia oscura. (Usa las flechas o WASD para moverte.)`);

    setTimeout(() => this.startEnemyAttack(), 5200);
  },

  render() {
    this.app.innerHTML = `
      <main class="battle-screen">
        <h1 class="battle-title">LIBERAR A ${this.battle.name.toUpperCase()}</h1>
        <section class="enemy-zone">
          <img class="enemy-portrait" src="${this.battle.enemyImage}" alt="${this.battle.name}" onerror="this.style.display='none'">
        </section>
        <section class="battle-box" id="battleBox">
          <div class="player-heart" id="playerHeart"></div>
        </section>
        <section class="battle-ui">
          <div class="hp-row">
            <span class="hp-label">HP</span>
            <div class="hp-bar"><div class="hp-fill" id="hpFill"></div></div>
            <span class="hp-number" id="hpNumber">20 / 20</span>
          </div>
          <div class="battle-textbox" id="battleTextBox">* ...</div>
          <div class="battle-actions">
            <button class="battle-action-button" id="saveButton" disabled>SALVAR</button>
          </div>
        </section>
      </main>`;

    this.box = document.getElementById("battleBox");
    this.heart = document.getElementById("playerHeart");
    this.hpFill = document.getElementById("hpFill");
    this.hpNumber = document.getElementById("hpNumber");
    this.textBox = document.getElementById("battleTextBox");
    this.saveButton = document.getElementById("saveButton");

    const boxRect = this.box.getBoundingClientRect();
    this.heartPosition.x = boxRect.width / 2;
    this.heartPosition.y = boxRect.height / 2;
    this.updateHeartPosition();
    this.saveButton.addEventListener("click", () => this.handleSave());
  },

  bindKeys() {
    window.onkeydown = (event) => {
      if (event.key in this.keys) {
        this.keys[event.key] = true;
        event.preventDefault();
      }
    };
    window.onkeyup = (event) => {
      if (event.key in this.keys) {
        this.keys[event.key] = false;
        event.preventDefault();
      }
    };
  },

startEnemyAttack() {
  this.attackActive = true;
  this.saveButton.disabled = true;
  this.clearOrbs();

  const phaseNumber = this.turn + 1;
  this.setText(`* ${this.battle.name} ataca. Fase ${phaseNumber}.`);

  const durationByPhase = [5200, 5400, 8000];
  //const durationByPhase = [200, 400, 1000];
  const duration = durationByPhase[this.turn] || 4200;

  const startTime = performance.now();

  this.spawnAttackPattern();

  const loop = (currentTime) => {
    const elapsed = currentTime - startTime;

    this.moveHeart();
    this.moveOrbs();
    this.checkCollisions();

    if (elapsed < duration) {
      this.animationFrame = requestAnimationFrame(loop);
    } else {
      this.endEnemyAttack();
    }
  };

  this.animationFrame = requestAnimationFrame(loop);
},

  endEnemyAttack() {
    this.attackActive = false;
    this.saveButton.disabled = false;
    this.clearOrbs();
    this.setText("* ¡Ahora! Presiona SALVAR para hacer que recuerde.");
  },

  spawnAttackPattern() {
  const boxRect = this.box.getBoundingClientRect();

  const phase = this.turn + 1;

  const phaseConfig = {
    1: {
      minSize: 118,
      maxSize: 258,
      minSpeedY: 2.8,
      maxSpeedY: 4.8,
      maxSpeedX: 4.2,
      minDelay: 560,
      maxDelay: 680
    },
    2: {
      minSize: 84,
      maxSize: 168,
      minSpeedY: 4.2,
      maxSpeedY: 5.8,
      maxSpeedX: 4.8,
      minDelay: 260,
      maxDelay: 460
    },
    3: {
      minSize: 78,
      maxSize: 128,
      minSpeedY: 5.0,
      maxSpeedY: 7.2,
      maxSpeedX: 5.8,
      minDelay: 120,
      maxDelay: 340
    }
  };

  const config = phaseConfig[phase] || phaseConfig[1];

  const spawnOrb = () => {
    if (!this.attackActive) return;

    const image = this.getRandomAttackImage();
    const size = this.randomBetween(config.minSize, config.maxSize);
    const radius = size / 2;

    const orb = {
      x: Math.random() * boxRect.width,
      y: -radius,
      size,
      radius,
      speedX: (Math.random() - 0.5) * config.maxSpeedX,
      speedY: this.randomBetween(config.minSpeedY, config.maxSpeedY),
      element: document.createElement("div")
    };

    orb.element.className = "attack-orb";
    orb.element.style.width = `${size}px`;
    orb.element.style.height = `${size}px`;
    orb.element.innerHTML = `<img src="${image}" alt="">`;

    this.box.appendChild(orb.element);
    this.orbs.push(orb);

    const nextDelay = this.randomBetween(config.minDelay, config.maxDelay);
    setTimeout(spawnOrb, nextDelay);
  };

  spawnOrb();
},

  getRandomAttackImage() {
    const images = this.battle.attackObjects;
    if (!this.hack) {
      this.hack = true;
      return images[0];
    }
    return images[Math.floor(Math.random() * images.length)];
  },

  randomBetween(min, max) {
    return min + Math.random() * (max - min);
  },

  moveHeart() {
    const speed = 4.2;
    const boxRect = this.box.getBoundingClientRect();
    if (this.keys.ArrowUp || this.keys.w || this.keys.W) this.heartPosition.y -= speed;
    if (this.keys.ArrowDown || this.keys.s || this.keys.S) this.heartPosition.y += speed;
    if (this.keys.ArrowLeft || this.keys.a || this.keys.A) this.heartPosition.x -= speed;
    if (this.keys.ArrowRight || this.keys.d || this.keys.D) this.heartPosition.x += speed;
    this.heartPosition.x = Math.max(14, Math.min(boxRect.width - 14, this.heartPosition.x));
    this.heartPosition.y = Math.max(14, Math.min(boxRect.height - 14, this.heartPosition.y));
    this.updateHeartPosition();
  },

  updateHeartPosition() {
    this.heart.style.left = `${this.heartPosition.x}px`;
    this.heart.style.top = `${this.heartPosition.y}px`;
  },

  moveOrbs() {
    const boxRect = this.box.getBoundingClientRect();

    this.orbs.forEach((orb) => {
      orb.x += orb.speedX;
      orb.y += orb.speedY;

      if (orb.x < orb.radius || orb.x > boxRect.width - orb.radius) {
        orb.speedX *= -1;
      }

      orb.element.style.left = `${orb.x}px`;
      orb.element.style.top = `${orb.y}px`;
    });

    this.orbs = this.orbs.filter((orb) => {
      const isVisible = orb.y < boxRect.height + orb.radius + 40;

      if (!isVisible && orb.element.parentElement) {
        orb.element.remove();
      }

      return isVisible;
    });
  },

  checkCollisions() {
    if (this.invulnerable) return;

    const heartRadius = 12;

    for (const orb of this.orbs) {
      const dx = this.heartPosition.x - orb.x;
      const dy = this.heartPosition.y - orb.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const collisionPadding = 8;

      if (distance < heartRadius + orb.radius - collisionPadding) {
        this.takeDamage(3);
        break;
      }
    }
  },

  takeDamage(amount) {
    if (this.invulnerable) return;
    const nextHp = this.hp - amount;
    this.hp = nextHp < 1 ? this.hp / 2 : nextHp;
    this.updateHp();
    this.startInvulnerability();
    AudioManager.playSfx(this.battle.hitSound, 1);
  },

  startInvulnerability() {
    this.invulnerable = true;
    this.heart.classList.add("invulnerable");
    setTimeout(() => {
      this.invulnerable = false;
      if (this.heart) this.heart.classList.remove("invulnerable");
    }, 1000);
  },

  updateHp() {
    const percentage = Math.max(0, Math.min(100, (this.hp / this.maxHp) * 100));
    this.hpFill.style.width = `${percentage}%`;
    const displayHp = this.hp >= 1 ? Math.round(this.hp) : this.hp.toFixed(4);
    this.hpNumber.textContent = `${displayHp} / ${this.maxHp}`;
  },

  handleSave() {
    if (this.attackActive) return;
    const memory = this.battle.memories[this.turn] || "Editof recordó algo importante...";
    this.setText(`* ${memory}`);
    AudioManager.playSfx(this.battle.saveSound, .8);
    this.turn++;
    this.saveButton.disabled = true;
    if (this.turn >= 3) {
      setTimeout(() => this.finishBattle(), 8200);
    } else {
      setTimeout(() => this.startEnemyAttack(), 8400);
    }
  },

  finishBattle() {
    //this.hp = this.maxHp;
    //this.updateHp();
    this.setText(`* ${this.battle.thanksMessage}`);
    setTimeout(() => goToScene(this.battle.nextScene), 5200);
  },

  setText(text) { if (this.textBox) this.textBox.textContent = text; },
  clearOrbs() {
    this.hack = false;
    this.orbs.forEach((orb) => { if (orb.element?.parentElement) orb.element.remove(); });
    this.orbs = [];
  },
  stop() {
    if (this.animationFrame) cancelAnimationFrame(this.animationFrame);
    if (this.attackTimer) clearTimeout(this.attackTimer);
    this.clearOrbs();
    this.attackActive = false;
  }
};
