export class AudioManager {
    constructor() {
        this.audio = document.getElementById('bg-audio') || new Audio();
        this.audio.loop = true;
        this.audio.volume = 0.55;
        this.audio.src = '/musics/noinaycoanh.mp3';
        this.isPlaying = false;
        this.audioBtn = document.querySelector('.audio-icon, #audioToggleBtn');
    }

    setAudioUrl(url) {
        if (!url) return;
        const wasPlaying = !this.audio.paused;
        this.audio.src = url;
        if (wasPlaying) {
            this.playOnly();
        }
    }

    setVolume(vol) {
        const v = Number(vol);
        if (!Number.isNaN(v)) {
            this.audio.volume = Math.max(0, Math.min(1, v));
        }
    }

    playOnly() {
        if (!this.audio.src) return;
        const p = this.audio.play();
        if (p && typeof p.then === 'function') {
            p.then(() => {
                this.isPlaying = true;
            }).catch(() => {});
        }
    }

    pause() {
        this.audio.pause();
        this.isPlaying = false;
    }

    toggle() {
        if (this.audio.paused) {
            this.playOnly();
        } else {
            this.pause();
        }
    }
}
