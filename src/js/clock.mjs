import { maxGHz, dead } from "../JS/main.mjs";

const STEP = 0.2;
const TICK_MS = 2;

const ghzEl = document.getElementById("ghz");

let ghz = 0;
let target = 0;

function faster() {
    if (dead) return;
    target = Math.min(maxGHz, target + STEP);
}

function slower() {
    target = Math.max(0, target - STEP);
}

function tick() {
    if (dead) target = 0;
    const diff = target - ghz;
    ghz = Math.abs(diff) < 0.02 ? target : ghz + diff * 0.15;
    ghzEl.textContent = ghz.toFixed(1);
}

document.getElementById("increaseSpeed").addEventListener("click", faster);
document.getElementById("decreaseSpeed").addEventListener("click", slower);

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") faster();
    if (event.key === "ArrowLeft") slower();
});

setInterval(tick, TICK_MS);
tick();

export { ghz, maxGHz as MAX_GHZ };