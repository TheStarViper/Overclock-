const VOLUME = 0.35;

const mix = {
    arrow: 1,
    buy: 1,
    relic: 1,
    deny: 1,
    reroll: 1,
    refresh: 1,
    alarm: 1,
    countdown: 1,
    revive: 1,
    gameOver: 1,
    hum: 5,
    overheat: .5,
};

let ctx = null;
let master = null;
let muted = false;
let hum = null;
let sizzle = null;
let lastBeep = null;
let nextWarn = 0;
let current = 1;

const ready = () => ctx !== null && ctx.state === "running";

function unlock() {
    if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain();
        master.gain.value = muted ? 0 : VOLUME;
        master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
}

window.addEventListener("pointerdown", unlock);
window.addEventListener("keydown", unlock);

function tone(freq, dur, { type = "square", vol = 0.25, to = null, delay = 0 } = {}) {
    if (!ready() || muted || current === 0) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol * current, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(gain).connect(master);
    osc.start(t);
    osc.stop(t + dur + 0.05);
}

function noiseBuffer(seconds) {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
}

function noise(dur, { vol = 0.2, freq = 1500, delay = 0 } = {}) {
    if (!ready() || muted || current === 0) return;
    const t = ctx.currentTime + delay;

    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer(dur);

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = freq;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol * current, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    source.connect(filter).connect(gain).connect(master);
    source.start(t);
}

function startHum() {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.value = 50;
    filter.type = "lowpass";
    filter.frequency.value = 260;
    gain.gain.value = 0;

    osc.connect(filter).connect(gain).connect(master);
    osc.start();
    hum = { osc, gain };
}

function stopHum() {
    if (!hum) return;
    hum.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
    hum.osc.stop(ctx.currentTime + 0.5);
    hum = null;
}

function startSizzle() {
    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer(2);
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 2500;

    const gain = ctx.createGain();
    gain.gain.value = 0;

    source.connect(filter).connect(gain).connect(master);
    source.start();
    sizzle = { source, gain };
}

function stopSizzle() {
    if (!sizzle) return;
    sizzle.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
    sizzle.source.stop(ctx.currentTime + 0.5);
    sizzle = null;
}

const raw = {
    arrow(up, ghz) {
        const freq = 260 + ghz * 45;
        tone(up ? freq : freq * 0.8, 0.06, { vol: 0.15 });
    },

    buy(level = 0) {
        const r = 1 + Math.min(level, 12) * 0.04;
        tone(880 * r, 0.08, { vol: 0.2 });
        tone(1320 * r, 0.2, { vol: 0.2, delay: 0.07 });
    },

    relic() {
        [523, 659, 784, 1047, 1319].forEach((f, i) =>
            tone(f, 0.18, { type: "triangle", vol: 0.25, delay: i * 0.07 })
        );
        noise(0.4, { vol: 0.06, freq: 6000, delay: 0.2 });
    },

    deny() {
        tone(170, 0.2, { type: "sawtooth", to: 110, vol: 0.22 });
    },

    reroll() {
        for (let i = 0; i < 4; i++) noise(0.07, { vol: 0.2, freq: 2500, delay: i * 0.06 });
        tone(300, 0.25, { type: "triangle", to: 600, vol: 0.15, delay: 0.1 });
    },

    refresh() {
        tone(880, 0.1, { type: "sine", vol: 0.25 });
        tone(1175, 0.18, { type: "sine", vol: 0.25, delay: 0.1 });
    },

    alarm() {
        for (let i = 0; i < 3; i++) {
            tone(880, 0.12, { vol: 0.25, delay: i * 0.3 });
            tone(660, 0.12, { vol: 0.25, delay: i * 0.3 + 0.15 });
        }
    },

    countdown(secondsLeft) {
        if (secondsLeft === null) {
            lastBeep = null;
            return;
        }
        const n = Math.ceil(secondsLeft);
        if (n === lastBeep) return;
        lastBeep = n;
        tone(500 + (10 - Math.min(n, 10)) * 60, 0.12, { vol: 0.25 });
    },

    revive() {
        tone(330, 0.5, { type: "sine", to: 990, vol: 0.3 });
        tone(660, 0.5, { type: "triangle", to: 1980, vol: 0.15, delay: 0.1 });
    },

    gameOver() {
        stopHum();
        stopSizzle();
        noise(1.4, { vol: 0.5, freq: 200 });
        noise(0.4, { vol: 0.4, freq: 4000 });
        tone(900, 1.2, { type: "sawtooth", to: 40, vol: 0.25 });
        [392, 330, 262, 196].forEach((f, i) =>
            tone(f, 0.35, { type: "square", vol: 0.2, delay: 0.9 + i * 0.3 })
        );
        tone(98, 1.4, { type: "triangle", vol: 0.3, delay: 2.1 });
    },

    hum(ghz) {
        if (!ready() || muted) return;
        if (!hum) startHum();
        const volume = ghz > 0 ? Math.min(0.06, 0.012 + ghz * 0.004) * current : 0;
        hum.osc.frequency.setTargetAtTime(45 + ghz * 10, ctx.currentTime, 0.1);
        hum.gain.gain.setTargetAtTime(volume, ctx.currentTime, 0.1);
    },

    overheat(heat) {
        if (!ready() || muted) return;

        if (heat < 0.15) {
            if (sizzle) sizzle.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
            return;
        }

        if (!sizzle) startSizzle();
        sizzle.gain.gain.setTargetAtTime(heat * heat * 0.12 * current, ctx.currentTime, 0.1);

        if (heat < 1 && ctx.currentTime >= nextWarn) {
            tone(700 + heat * 500, 0.09, { vol: 0.18 });
            nextWarn = ctx.currentTime + 2 - heat * 1.6;
        }
    },
};

export const sfx = Object.fromEntries(
    Object.entries(raw).map(([name, fn]) => [
        name,
        (...args) => {
            current = mix[name] ?? 1;
            fn(...args);
            current = 1;
        },
    ])
);


const muteBtn = document.createElement("button");
muteBtn.id = "muteBtn";
muteBtn.textContent = "🔊";
muteBtn.title = "Mute (M)";
document.body.appendChild(muteBtn);

function toggleMute() {
    muted = !muted;
    muteBtn.textContent = muted ? "🔇" : "🔊";
    if (master) master.gain.value = muted ? 0 : VOLUME;
    if (muted) {
        stopHum();
        stopSizzle();
    }
}

muteBtn.addEventListener("click", () => {
    unlock();
    toggleMute();
    muteBtn.blur();
});

window.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() === "m") toggleMute();
});