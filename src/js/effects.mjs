import { ghz, MAX_GHZ } from "./clock.mjs";

const cpu = document.getElementById("cpu");
const bg = document.getElementById("CPUbg");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

function centerLight() {
    const box = cpu.getBoundingClientRect();
    bg.style.left = box.left + box.width / 2 + "px";
    bg.style.top = box.top + box.height / 2 + "px";
}
centerLight();
addEventListener("resize", centerLight);

const spin = bg.animate(
    { rotate: ["0deg", "360deg"] },
    { duration: 40000, iterations: Infinity }
);
if (calm) {
    spin.pause();
} else {
    cpu.animate(
        { translate: ["0 0", "0 -8px", "0 0"] },
        { duration: 3200, iterations: Infinity, easing: "ease-in-out" }
    );
}

function hit() {
    cpu.animate(
        [{ filter: "brightness(2)" }, { filter: "brightness(1)" }],
        { duration: 250, composite: "add" }
    );
    cpu.animate(
        { transform: ["translate(0, 0)", "translate(-4px, 2px)", "translate(4px, -2px)", "translate(0, 0)"] },
        { duration: 150 }
    );
}

function ripple() {
    const box = cpu.getBoundingClientRect();

    for (const delay of [0, 120]) {
        const ring = document.createElement("div");
        ring.className = "ripple";
        ring.style.left = box.left + box.width / 2 + "px";
        ring.style.top = box.top + box.height / 2 + "px";
        document.body.append(ring);

        const grow = ring.animate(
            [
                { width: "80px", height: "80px", opacity: 1 },
                { width: "640px", height: "640px", opacity: 0 },
            ],
            { duration: 900, delay, easing: "ease-out", fill: "backwards" }
        );
        grow.onfinish = () => ring.remove();
    }
}

cpu.addEventListener("pointerdown", () => {
    ripple();
});

setInterval(() => {
    const p = ghz / MAX_GHZ; 

    spin.playbackRate = 1 + p * 4;
    bg.style.opacity = 0.4 + p * 0.6;

    const glow = 8 + p * 24;
    cpu.style.filter = `drop-shadow(0 0 ${glow}px rgba(255, 176, 46, ${0.2 + p * 0.6}))`;
}, 50);
