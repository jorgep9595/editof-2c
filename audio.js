const AudioManager = {
  currentMusic: null,
  volume: 0.6,
  muted: false,

  init() {
    const savedVolume = localStorage.getItem("birthdayVolume");
    const savedMuted = localStorage.getItem("birthdayMuted");

    if (savedVolume !== null) this.volume = Number(savedVolume);
    if (savedMuted !== null) this.muted = savedMuted === "true";

    const muteButton = document.getElementById("muteButton");
    const volumeSlider = document.getElementById("volumeSlider");

    if (volumeSlider) {
      volumeSlider.value = this.volume;
      volumeSlider.addEventListener("input", () => this.setVolume(Number(volumeSlider.value)));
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
    if (this.currentMusic && this.currentMusic.dataset.src === src) return;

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
      console.log("La música iniciará después de una interacción del usuario.");
    });
  },

  playSfx(src, volumeMultiplier = 1) {
    if (!src || this.muted) return;
    const sfx = new Audio(src);
    sfx.volume = Math.min(this.volume * volumeMultiplier, 1);
    sfx.play().catch(() => {});
  },

  setVolume(value) {
    this.volume = value;
    if (this.currentMusic && !this.muted) this.currentMusic.volume = this.volume;
    localStorage.setItem("birthdayVolume", String(this.volume));
  },

  toggleMute() {
    this.muted = !this.muted;
    if (this.currentMusic) this.currentMusic.volume = this.muted ? 0 : this.volume;
    localStorage.setItem("birthdayMuted", String(this.muted));
    return this.muted;
  }
};
