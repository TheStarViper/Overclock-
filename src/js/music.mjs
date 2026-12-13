import { getAudio } from "./sfx.mjs";

const SONG_URL = "../music.mp3";
const MUSIC_VOLUME = 0.5;
const SPEED_WITH_GHZ = false;

const startScreen = document.getElementById("startScreen");
const endScreens = ["gameOver", "winScreen"].map((id) => document.getElementById(id));
const ghzEl = document.getElementById("ghz");

const song = new Audio(SONG_URL);
song.loop = true;
song.preload = "auto";
song.addEventListener("error", () =>
    console.warn(`music: couldn't load ${SONG_URL}. Check the file name and folder.`)
);

let gain = null;

function connect({ ctx, master }) {
    const source = ctx.createMediaElementSource(song);
    gain = ctx.createGain();
    gain.gain.value = 0;
    source.connect(gain).connect(master);
}

const isStarted = () =>
    !startScreen || startScreen.hidden || startScreen.classList.contains("leaving");
const isOver = () => endScreens.some((el) => el && !el.hidden);
const shouldPlay = () => isStarted() && !isOver();

let wasPlaying = false;

function tick() {
    const audio = getAudio();
    if (!audio) return;
    if (!gain) connect(audio);

    const playing = shouldPlay();
    gain.gain.setTargetAtTime(playing ? MUSIC_VOLUME : 0, audio.ctx.currentTime, 0.3);

    if (playing) {
        wasPlaying = true;
        if (song.paused) song.play().catch(() => {});
        if (SPEED_WITH_GHZ) {
            const ghz = parseFloat(ghzEl.textContent) || 0;
            song.playbackRate = 1 + Math.min(ghz, 11) * 0.015;
        }
    } else if (wasPlaying) {
        wasPlaying = false;
        setTimeout(() => {
            if (!shouldPlay()) {
                song.pause();
                song.currentTime = 0;
            }
        }, 1200);
    }
}

setInterval(tick, 100);