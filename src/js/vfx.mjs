const START_GHZ = 7;
const FULL_GHZ = 11;
const MAX_SHAKE = 1.5; //px
const MAX_TILT = 0.3; //px
const MAX_SPLIT = 6; //px

const ghzEl = document.getElementById("ghz");
const game = document.getElementById("game");
const endScreens = ["gameOver", "winScreen"].map((id) => document.getElementById(id));
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const layer = document.createElement("div");
layer.id = "glitchLayer";
const scan = document.createElement("div");
scan.className = "scan";
layer.appendChild(scan);
document.body.appendChild(layer);

const rand = (min, max) => min + Math.random() * (max - min);

function intensity() {
    const ghz = parseFloat(ghzEl.textContent) || 0;
    const t = (ghz - START_GHZ) / (FULL_GHZ - START_GHZ);
    return Math.min(1, Math.max(0, t)) ** .75;
}

let bars = 0;

function spawnBar(i) {
    if (bars >= 5) return;
    bars++;

    const bar = document.createElement("div");
    bar.className = "glitchBar";

    const full = Math.random() < 0.08;
    bar.style.top = full ? "0" : `${rand(0, 95)}%`;
    bar.style.height = full ? "100%" : `${rand(2, 12 + 20 * i)}px`;
    bar.style.setProperty("--h", `${Math.round(rand(60, 300))}deg`);

    if (!full && Math.random() < 0.5) {
        bar.classList.add("colored");
        bar.style.background = Math.random() < 0.5
            ? "rgba(255, 0, 80, 0.3)"
            : "rgba(0, 230, 255, 0.3)";
    }

    layer.appendChild(bar);
    setTimeout(() => {
        bar.remove();
        bars--;
    }, rand(50, full ? 90 : 170));
}

let last = 0;
let wasShaking = false;

function frame(now) {
    requestAnimationFrame(frame);
    if (now - last < 33) return;
    last = now;

    const over = endScreens.some((el) => el && !el.hidden);
    const i = reduceMotion || over ? 0 : intensity();

    if (i === 0) {
        if (wasShaking) {
            game.style.translate = "";
            game.style.rotate = "";
            document.documentElement.style.setProperty("--split", "0px");
            scan.style.opacity = 0;
            wasShaking = false;
        }
        return;
    }
    wasShaking = true;

    game.style.translate = `${rand(-1, 1) * MAX_SHAKE * i}px ${rand(-1, 1) * MAX_SHAKE * i}px`;
    game.style.rotate = `${rand(-1, 1) * MAX_TILT * i}deg`;

    const spike = Math.random() < i * 0.1 ? 2 : 1;
    document.documentElement.style.setProperty("--split", `${(i * MAX_SPLIT * spike).toFixed(1)}px`);

    scan.style.opacity = (i * 0.4 * rand(0.6, 1)).toFixed(2);

    if (Math.random() < i * 0.14) spawnBar(i);
}

requestAnimationFrame(frame);