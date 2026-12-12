const shopData = {
    cooler: {
        icon: "assets/img/cooler.svg",
        items: [
            ["Air Cooling",                800,  1.2],
            ["120mm AIO",                 3500,  1.8],
            ["360mm AIO",                17000,  2.5],
            ["Liquid Nitrogen",          85000,  3.5],
            ["Liquid Helium",           350000,  4.8],
            ["Carbonite Cooler",       1250000,  6.5],
            ["Neptunium Heatsink",     4000000,  8.5],
            ["Interdimensional Heatsink", 20000000, 11],
        ],
    },
    interface: {
        icon: "assets/img/interface.svg",
        items: [
            ["Toothpaste",                 600,  1.05],
            ["Thermal Paste",            12500,  1.15],
            ["Diamond Thermal Paste",  100000,  1.25],
            ["Liquid Metal",            850000,  1.35],
            ["Graphene Pad",           3500000,  1.5],
            ["Plasma Film",           17000000,  1.65],
            ["Singularity Gel",       85000000,  1.8],
        ],
    },
    cpu: {
        icon: "assets/img/cpu.svg",
        items: [
            ["Bintel b3 4300",                    4000,      3.8,     1.5],
            ["Bintel b5 9700",                   17000,      4.2,       2],
            ["Bintel b7 10700",                  50000,      4.6,       3],
            ["Bintel b9 14900",                 125000,      5.0,       5],
            ["Bintel b7 10700",                  50000,      4.6,       3],
            ["Bintel b9 14900",                 125000,      5.0,       5],
            ["Piezen 5",                        350000,      5.5,       8],
            ["Piezen 7",                        850000,      6.0,      12],
            ["Piezen 9",                       2000000,      6.5,      20],
            ["Threadfixer 6000",               5000000,      7.0,      35],
            ["Threadfixer 7000",              12500000,      7.8,      60],
            ["Threadfixer 8000",              35000000,      8.6,     100],
            ["Threadfixer 9000",              85000000,      9.5,     175],
            ["Threadfixer 99999",            200000000,     11.0,     300],
        ],
    },
};

const cpuImg = document.getElementById("cpu");

const descriptions = {
    "Air Cooling": "A basic fan and heatsink. Enough to keep a stock chip alive.",
    "120mm AIO": "A small liquid loop. Pulls heat off the CPU much faster than air.",
    "360mm AIO": "Three fans and a big radiator for serious sustained overclocks.",
    "Liquid Nitrogen": "Extreme cooling at -196°C.",
    "Liquid Helium": "Colder than space itself. Lets the chip run far past its limits.",
    "Carbonite Cooler": "Freezes heat solid. Nothing gets hot in here.",
    "Neptunium Heatsink": "Drains heat from the die almost instantly.",
    "Interdimensional Heatsink": "Dumps your heat into another dimension. Someone else's problem now.",

    "Toothpaste": "Better than no cooling interface.",
    "Thermal Paste": "Proper paste. Fills the tiny gaps so heat flows to the cooler.",
    "Diamond Thermal Paste": "Diamond dust paste with excellent heat conduction.",
    "Liquid Metal": "Metal that stays liquid.",
    "Graphene Pad": "A one-atom-thick sheet that carries heat sideways and out.",
    "Plasma Film": "A thin plasma layer that moves heat with almost no resistance.",
    "Singularity Gel": "Heat goes in and never comes back out.",

    "Bintel b3 4300": "An old dual-core. A humble starting point.",
    "Bintel b5 9700": "A solid mid-range chip with room to push.",
    "Bintel b7 10700": "Fast, hot",
    "Bintel b9 14900": "Bintel's flagship. Raises your top speed a lot, and makes a lot of heat.",
    "Piezen 5": "Piezen's budget chip. Efficient and surprisingly quick.",
    "Piezen 7": "More cores, higher clocks, better efficiency.",
    "Piezen 9": "A high-end chip built to be pushed to its limit.",
    "Threadfixer 6000": "A workstation chip with a staggering number of threads.",
    "Threadfixer 7000": "Faster, denser, and demanding to cool.",
    "Threadfixer 8000": "Pushes clocks into places silicon wasn't meant for.",
    "Threadfixer 9000": "Nearly the end for conventional chips.",
    "Threadfixer 99999": "The final CPU.",
};

const relics = {
    luckyPenny:   { name: "Lucky Penny",         rarity: "common",   cost: 5000,   desc: "+15% cash per second.",                              effect: { income: 1.15 } },
    deskFan:      { name: "Desk Fan",            rarity: "common",   cost: 6000,   desc: "+15% cooling.",                                      effect: { cooling: 1.15 } },
    heatSticker:  { name: "Heat Sink Sticker",   rarity: "common",   cost: 8000,   desc: "Generate 10% less heat.",                            effect: { heat: 0.9 } },
    emergencyFuse:{ name: "Emergency Fuse",      rarity: "uncommon", cost: 15000,  desc: "+3 seconds on the shutdown countdown.",              effect: { meltdown: 3 } },
    peaBag:       { name: "Frozen Pea Bag",      rarity: "uncommon", cost: 40000,  desc: "+35% cooling.",                                      effect: { cooling: 1.35 } },
    goldCalc:     { name: "Golden Calculator",   rarity: "uncommon", cost: 60000,  desc: "+40% cash per second.",                              effect: { income: 1.4 } },
    acUnit:       { name: "Window AC Unit",      rarity: "uncommon", cost: 90000,  desc: "The room is 8° colder.",                             effect: { ambient: 8 } },
    turboKey:     { name: "Turbo Key",           rarity: "rare",     cost: 250000, desc: "+0.5 GHz max speed.",                                effect: { maxGhz: 0.5 } },
    goldPins:     { name: "Gold Plated Pins",    rarity: "rare",     cost: 400000, desc: "+75% cash per second, but 10% more heat.",           effect: { income: 1.75, heat: 1.1 } },
    charm:        { name: "Overclocker's Charm", rarity: "rare",     cost: 800000, desc: "+1.0 GHz max speed, but 20% more heat.",             effect: { maxGhz: 1, heat: 1.2 } },
};

const ownedRelics = [];
let baseMaxGhz = 5.0;
let relicMods = { income: 1, cooling: 1, heat: 1, maxGhz: 0, meltdown: 0, ambient: 0 };

function applyRelics() {
    const mods = { income: 1, cooling: 1, heat: 1, maxGhz: 0, meltdown: 0, ambient: 0 };
    const additive = ["maxGhz", "meltdown", "ambient"];

    for (const id of ownedRelics) {
        for (const [key, value] of Object.entries(relics[id].effect)) {
            if (additive.includes(key)) mods[key] += value;
            else mods[key] *= value;
        }
    }

    relicMods = mods;
    maxGHz = baseMaxGhz + mods.maxGhz;
}


const AMBIENT = 30;
const HEAT_PER_GHZ2 = 12;
let bestGhz = 0;
const BASE_COOLING = 0.9;
const BASE_INTERFACE = 1;
const TEMP_RESPONSE = 0.25;
const MAX_TEMP = 100;
const WARN_START = 80;
const MELTDOWN_SECONDS = 3;


let meltdown = null;

const heatOverlay = document.getElementById("heatOverlay");
const meltdownWarning = document.getElementById("meltdownWarning");
const meltdownCount = document.getElementById("meltdownCount");

const front = document.getElementById("front");
const back = document.getElementById("back");
const card = document.getElementById("card");
document.getElementById("flip").onclick = () => card.classList.toggle("flipped");

let temperature = AMBIENT;

export let dead = false;
export let maxGHz = 3.0;
let cash = 999999999;
let cashMultiplier = 1;
const levels = Object.fromEntries(Object.keys(shopData).map((key) => [key, 0]));

const shopItems = document.getElementById("shopItems");
const cashEl = document.getElementById("cash");
const temperatureEl = document.getElementById("temperature");
temperatureEl.textContent = temperature;

const BLUE = [21, 101, 184];
const RED = [201, 52, 63];

function drawCpu() {
    const p = "assets/img/";
    front.src = `${p}cpu-${levels.cpu}.svg`;
    back.style.backgroundImage = `url(${p}cooler-${levels.cooler}.svg),url(${p}interface-${levels.interface}.svg),url(${p}cpu-${levels.cpu}.svg)`;
}

function tierColor(i, count) {
    const t = count > 1 ? i / (count - 1) : 0;
    const [r, g, b] = BLUE.map((c, k) => Math.round(c + (RED[k] - c) * t));
    return `rgb(${r} ${g} ${b})`;
}

const maxTiers = Math.max(
    ...Object.values(shopData).map((data) => data.items.length)
);
shopItems.style.setProperty("--max", maxTiers);

function showShop() {
    shopItems.innerHTML = Object.entries(shopData)
        .map(([key, data]) => {
            const level = levels[key];
            const count = data.items.length;
            const maxed = level >= count;
            const [name, cost] = maxed ? ["Maxed out", 0] : data.items[level];

            const tiers = data.items
                .map(([tierName], i) => {
                    const state =
                        i < level ? " owned" : i === level ? " next" : "";
                    return `<span class="tier${state}" style="--c:${tierColor(
                        i,
                        count
                    )}" title="${tierName}"></span>`;
                })
                .join("");

            return `
            <button class="upgradeRow${
                maxed ? " maxed" : ""
            }" data-category="${key}">
                <span class="upgradeIcon" style="background-image:url('assets/img/${key}-${Math.min(level + 1, count)}.svg')"></span>
                <span class="upgradeInfo">
                    <span class="upgradePrice">${
                        maxed ? "MAX" : "$" + cost.toLocaleString()
                    }</span>
                    <span class="upgradeName">${name}</span>
                </span>
                <span class="upgradeTiers">${tiers}</span>
            </button>`;
        })
        .join("");

    updateAffordability();
}

function updateAffordability() {
    shopItems.querySelectorAll(".upgradeRow").forEach((row) => {
        const key = row.dataset.category;
        const next = shopData[key].items[levels[key]];
        row.classList.toggle("affordable", Boolean(next) && cash >= next[1]);
    });
}

function buy(key) {
    if (dead) return;
    bestGhz = Math.max(bestGhz, currentGhz());
    const next = shopData[key].items[levels[key]];
    if (!next || cash < next[1]) return;

    cash -= next[1];

    if (key === "cpu") {
        baseMaxGhz = next[2];
        cashMultiplier = next[3];
        applyRelics();
    }

    levels[key]++;

    drawCpu();

    showShop();
    showCash();
    showPerSecond();
}

function showCash() {
    cashEl.textContent = Math.floor(cash).toLocaleString();
}

shopItems.addEventListener("click", (event) => {
    const row = event.target.closest(".upgradeRow");
    if (row) buy(row.dataset.category);
});

const perSecondEl = document.getElementById("perSecond");

function moneyPerSecond() {
    const ghz = parseFloat(document.getElementById("ghz").textContent) || 0;
    return Math.floor(ghz * ghz * cashMultiplier * relicMods.income * 25 + 0.000001);
}

function showPerSecond() {
    perSecondEl.textContent =
        "$" + moneyPerSecond().toLocaleString() + "/s";
}

function currentGhz() {
    return parseFloat(document.getElementById("ghz").textContent) || 0;
}

function currentCooling() {
    const cooler = levels.cooler > 0
        ? shopData.cooler.items[levels.cooler - 1][2]
        : BASE_COOLING;
    const paste = levels.interface > 0
        ? shopData.interface.items[levels.interface - 1][2]
        : BASE_INTERFACE;
    return cooler * paste * relicMods.cooling;
}

function updateTemperature(dt) {
    const heat = currentGhz() ** 2 * HEAT_PER_GHZ2 * relicMods.heat;
    const target = AMBIENT - relicMods.ambient + heat / currentCooling();
    temperature += (target - temperature) * (1 - Math.exp(-TEMP_RESPONSE * dt));
}

function showTemperature() {
    temperatureEl.textContent = Math.round(temperature);
}

function checkGameOver(dt) {
    const heat = Math.min(1, Math.max(0, (temperature - WARN_START) / (MAX_TEMP - WARN_START)));
    heatOverlay.style.opacity = heat;

    if (Math.round(temperature) >= MAX_TEMP) {
        if (meltdown === null) {
            meltdown = MELTDOWN_SECONDS + relicMods.meltdown;
            heatOverlay.classList.add("flashing");
            meltdownWarning.hidden = false;
        }

        meltdown -= dt;
        meltdownCount.textContent = Math.max(0, meltdown).toFixed(1) + "s";

        if (meltdown <= 0) {
            dead = true;
            heatOverlay.classList.remove("flashing");
            meltdownWarning.hidden = true;
            document.getElementById("finalCash").textContent = "$" + Math.floor(cash).toLocaleString();
            document.getElementById("finalGhz").textContent = bestGhz.toFixed(1) + " GHz";
            document.getElementById("gameOver").hidden = false;
        }
    } else if (meltdown !== null) {
        meltdown = null;
        heatOverlay.classList.remove("flashing");
        meltdownWarning.hidden = true;
    }
}

document.getElementById("restart").addEventListener("click", () => {
    location.reload();
});

setInterval(() => {
    if (dead) return;

    cash += moneyPerSecond() * 0.02;
    updateTemperature(0.02);
    checkGameOver(0.02);

    showCash();
    showTemperature();
    showPerSecond();
    updateAffordability();
}, 20);

showShop();
showCash();
showPerSecond();

const tooltip = document.createElement("div");
tooltip.id = "tooltip";
document.body.appendChild(tooltip);

function tooltipFor(target) {
    const row = target.closest(".upgradeRow");
    if (!row) return null;

    const key = row.dataset.category;
    const tier = target.closest(".tier");
    const index = tier ? [...tier.parentElement.children].indexOf(tier) : levels[key];

    const item = shopData[key].items[index];
    if (!item) return null;

    const [name, cost] = item;
    const status = index < levels[key] ? "Owned" : `$${cost.toLocaleString()}`;
    return `<strong>${name}</strong><p>${descriptions[name] ?? ""}</p><span>${status}</span>`;
}

shopItems.addEventListener("mouseover", (event) => {
    const html = tooltipFor(event.target);
    if (html) {
        tooltip.innerHTML = html;
        tooltip.style.display = "block";
    } else {
        tooltip.style.display = "none";
    }
});

shopItems.addEventListener("mousemove", (event) => {
    let left = event.clientX - tooltip.offsetWidth - 16;
    if (left < 8) left = event.clientX + 16;
    let top = event.clientY - tooltip.offsetHeight / 2;
    top = Math.max(8, Math.min(top, window.innerHeight - tooltip.offsetHeight - 8));

    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
});

shopItems.addEventListener("mouseleave", () => {
    tooltip.style.display = "none";
});

const RELIC_SLOTS = 4;
const REFRESH_SECONDS = 180;
const RARITY_WEIGHT = { common: 6, uncommon: 3, rare: 1 };

let offer = [];
let rerollCost = 2500;
let relicTimeLeft = REFRESH_SECONDS;

const relicSlotsEl = document.getElementById("relicSlots");
const ownedRelicsEl = document.getElementById("ownedRelics");
const relicTimerEl = document.getElementById("relicTimer");
const rerollBtn = document.getElementById("rerollBtn");

const relicIcon = (id) => `assets/img/relics/${id}.svg`;
const cap = (text) => text[0].toUpperCase() + text.slice(1);

function pickRelics(count) {
    let pool = Object.keys(relics).filter((id) => !ownedRelics.includes(id));
    const fresh = pool.filter((id) => !offer.includes(id));
    if (fresh.length >= count) pool = fresh;

    const picked = [];
    while (picked.length < count && pool.length) {
        const total = pool.reduce((sum, id) => sum + RARITY_WEIGHT[relics[id].rarity], 0);
        let roll = Math.random() * total;
        const index = pool.findIndex((id) => (roll -= RARITY_WEIGHT[relics[id].rarity]) < 0);
        picked.push(pool.splice(Math.max(0, index), 1)[0]);
    }
    while (picked.length < count) picked.push(null);
    return picked;
}

function renderRelicShop() {
    relicSlotsEl.innerHTML = offer
        .map((id) => {
            if (!id) {
                return `<div class="relicSlot sold">
                    <span class="relicIcon"></span>
                    <span class="relicName">Sold</span>
                    <span class="relicPrice">&nbsp;</span>
                </div>`;
            }
            const relic = relics[id];
            return `<button class="relicSlot rarity-${relic.rarity}" data-id="${id}">
                <span class="relicIcon" style="background-image:url('${relicIcon(id)}')"></span>
                <span class="relicName">${relic.name}</span>
                <span class="relicPrice">$${relic.cost.toLocaleString()}</span>
            </button>`;
        })
        .join("");

    rerollBtn.innerHTML = `<span>REROLL</span><b>$${rerollCost.toLocaleString()}</b>`;
    updateRelicAffordability();
}

function renderOwnedRelics() {
    ownedRelicsEl.innerHTML = ownedRelics
        .map((id) => `<div class="ownedRelic rarity-${relics[id].rarity}" data-id="${id}"
            style="background-image:url('${relicIcon(id)}')"></div>`)
        .join("");
}

function updateRelicAffordability() {
    relicSlotsEl.querySelectorAll(".relicSlot[data-id]").forEach((el) => {
        el.classList.toggle("affordable", cash >= relics[el.dataset.id].cost);
    });
    rerollBtn.classList.toggle("affordable", cash >= rerollCost);
}

function refreshRelics() {
    offer = pickRelics(RELIC_SLOTS);
    relicTimeLeft = REFRESH_SECONDS;
    renderRelicShop();
}

function rerollRelics() {
    if (dead || cash < rerollCost) return;
    cash -= rerollCost;
    rerollCost = Math.ceil((rerollCost * 1.5) / 50) * 50;
    showCash();
    refreshRelics();
    tooltip.style.display = "none";
}

function buyRelic(id) {
    const relic = relics[id];
    if (dead || !relic || cash < relic.cost) return;

    cash -= relic.cost;
    ownedRelics.push(id);
    offer[offer.indexOf(id)] = null;

    applyRelics();
    showCash();
    renderRelicShop();
    renderOwnedRelics();
    tooltip.style.display = "none";
}

relicSlotsEl.addEventListener("click", (event) => {
    const slot = event.target.closest(".relicSlot[data-id]");
    if (slot) buyRelic(slot.dataset.id);
});

rerollBtn.addEventListener("click", rerollRelics);

function formatTime(seconds) {
    const total = Math.ceil(Math.max(0, seconds));
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}s`;
}

let lastRelicTick = performance.now();
setInterval(() => {
    const now = performance.now();
    const dt = Math.min((now - lastRelicTick) / 1000, 1);
    lastRelicTick = now;
    if (dead) return;

    relicTimeLeft -= dt;
    if (relicTimeLeft <= 0) refreshRelics();

    relicTimerEl.textContent = formatTime(relicTimeLeft);
    updateRelicAffordability();
}, 100);

function relicTipHtml(id, owned) {
    const relic = relics[id];
    const status = owned ? "Owned" : "$" + relic.cost.toLocaleString();
    return `<strong>${relic.name}</strong><p>${relic.desc}</p><span>${cap(relic.rarity)} - ${status}</span>`;
}

function moveTooltip(event) {
    let left = event.clientX - tooltip.offsetWidth - 16;
    if (left < 8) left = event.clientX + 16;
    let top = event.clientY - tooltip.offsetHeight / 2;
    top = Math.max(8, Math.min(top, window.innerHeight - tooltip.offsetHeight - 8));
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
}

function hookRelicTooltip(container, owned) {
    container.addEventListener("mouseover", (event) => {
        const el = event.target.closest("[data-id]");
        if (!el) {
            tooltip.style.display = "none";
            return;
        }
        tooltip.innerHTML = relicTipHtml(el.dataset.id, owned);
        tooltip.style.display = "block";
    });
    container.addEventListener("mousemove", moveTooltip);
    container.addEventListener("mouseleave", () => {
        tooltip.style.display = "none";
    });
}

hookRelicTooltip(relicSlotsEl, false);
hookRelicTooltip(ownedRelicsEl, true);

refreshRelics();
renderOwnedRelics();

drawCpu();