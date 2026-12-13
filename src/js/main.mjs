import { sfx } from "./sfx.mjs";
for (const id of [
	"winCountdown", "winCount", "winScreen", "winCash", "winRelics", "winRestart",
	"startScreen", "startBtn", "gameOver", "finalCash", "finalGhz", "restart",
	"heatOverlay", "meltdownWarning", "meltdownCount", "shopItems", "relicSlots",
	"ownedRelics", "relicTimer", "rerollBtn", "perSecond", "cpu",
]) {
	if (!document.getElementById(id)) console.warn("missing #" + id);
}
const shopData = {
    cooler: {
        icon: "assets/img/cooler.svg",
        items: [
            ["Air Cooling", 650, 1.25],
            ["120mm AIO", 3000, 1.85],
            ["360mm AIO", 14000, 2.65],
            ["Liquid Nitrogen", 65000, 3.8],
            ["Liquid Helium", 290000, 5.2],
            ["Carbonite Cooler", 1200000, 7.2],
            ["Neptunium Heatsink", 4500000, 10],
            ["Interdimensional Heatsink", 22000000, 14],
        ],
    },

    interface: {
        icon: "assets/img/interface.svg",
        items: [
            ["Toothpaste", 450, 1.06],
            ["Thermal Paste", 7000, 1.16],
            ["Diamond Thermal Paste", 60000, 1.28],
            ["Liquid Metal", 500000, 1.4],
            ["Graphene Pad", 2500000, 1.55],
            ["Plasma Film", 11000000, 1.7],
            ["Singularity Gel", 52000000, 1.85],
        ],
    },

    cpu: {
        icon: "assets/img/cpu.svg",
        items: [
            ["Bintel b3 4300", 2200, 3.6, 1.5],
            ["Bintel b5 9700", 8000, 4.0, 2.1],
            ["Bintel b7 10700", 18000, 4.4, 2.8],
            ["Bintel b9 14900", 40000, 4.8, 3.8],
            ["Bintel b7 12700X", 90000, 5.0, 5.2],
            ["Bintel b9 15900X", 180000, 5.2, 7],
            ["Piezen 5", 410000, 5.6, 10],
            ["Piezen 7", 950000, 6.0, 15],
            ["Piezen 9", 2300000, 6.6, 23],
            ["Threadfixer 6000", 6000000, 7.2, 37],
            ["Threadfixer 7000", 15000000, 7.8, 60],
            ["Threadfixer 8000", 38000000, 8.6, 95],
            ["Threadfixer 9000", 95000000, 9.6, 155],
            ["Threadfixer 99999", 240000000, 11.0, 250],
        ],
    },

    ram: {
        icon: "assets/img/ram.svg",
        items: [
            ["2GB Stick", 1000, 1.12],
            ["8GB Stick", 5000, 1.28],
            ["16GB Kit", 22000, 1.5],
            ["32GB Kit", 100000, 1.85],
            ["64GB ECC", 480000, 2.3],
            ["128GB Server RAM", 2300000, 2.9],
            ["256GB Server RAM", 8000000, 3.6],
            ["1TB Optane", 20000000, 4.5],
            ["Infinite Memory", 85000000, 5.5],
        ],
    },

    gpu: {
        icon: "assets/img/gpu.svg",
        items: [
            ["Integrated Graphics", 4000, 1.15, 1.06],
            ["Used GTX", 18000, 1.4, 1.12],
            ["Midrange Card", 80000, 1.8, 1.2],
            ["Enthusiast Card", 360000, 2.2, 1.28],
            ["Dual GPU", 1600000, 2.7, 1.38],
            ["Workstation GPU", 7500000, 3.4, 1.48],
            ["Liquid-Cooled Titan", 35000000, 4.1, 1.58],
            ["Black Hole GPU", 160000000, 5, 1.68],
        ],
    },
};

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
    "Bintel b7 10700": "Fast, hot.",
    "Bintel b9 14900": "Bintel's flagship. Raises your top speed a lot, and makes a lot of heat.",
    "Bintel b7 12700X": "A refreshed high-end chip with a stronger cash multiplier.",
    "Bintel b9 15900X": "An enthusiast CPU that bridges Bintel and Piezen.",
    "Piezen 5": "Piezen's budget chip. Efficient and surprisingly quick.",
    "Piezen 7": "More cores, higher clocks, better efficiency.",
    "Piezen 9": "A high-end chip built to be pushed to its limit.",
    "Threadfixer 6000": "A workstation chip with a staggering number of threads.",
    "Threadfixer 7000": "Faster, denser, and demanding to cool.",
    "Threadfixer 8000": "Pushes clocks into places silicon wasn't meant for.",
    "Threadfixer 9000": "Nearly the end for conventional chips.",
    "Threadfixer 99999": "The final CPU.",

    "2GB Stick": "A little extra memory. Cash x1.12.",
    "8GB Stick": "Enough room to multitask. Cash x1.28.",
    "16GB Kit": "Dual channel memory. Cash x1.5.",
    "32GB Kit": "Never closes a tab again. Cash x1.85.",
    "64GB ECC": "Error-correcting memory for serious work. Cash x2.3.",
    "128GB Server RAM": "Built for data centers. Cash x2.9.",
    "256GB Server RAM": "Built for data centers. Cash x3.6.",
    "1TB Optane": "AI RAM. Cash x4.5.",
    "Infinite Memory": "Remembers everything, forever. Cash x5.5.",

    "Integrated Graphics": "Shares the CPU's die. Cash x1.15, heat x1.06.",
    "Used GTX": "Survived a crypto farm. Cash x1.4, heat x1.12.",
    "Midrange Card": "Solid and affordable. Cash x1.8, heat x1.2.",
    "Enthusiast Card": "Three fans. Cash x2.2, heat x1.28.",
    "Dual GPU": "Two very hot cards. Cash x2.7, heat x1.38.",
    "Workstation GPU": "Built to render all night. Cash x3.4, heat x1.48.",
    "Liquid-Cooled Titan": "Liquid cooled monsta. Cash x4.1, heat x1.58.",
    "Black Hole GPU": "Swallows power, light and your cooling budget. Cash x5, heat x1.68.",
};

const relics = {
    luckyPenny: {
        name: "Lucky Penny",
        rarity: "common",
        cost: 3500,
        desc: "+18% cash per second.",
        effect: { income: 1.18 },
    },

    deskFan: {
        name: "Desk Fan",
        rarity: "common",
        cost: 4200,
        desc: "+20% cooling.",
        effect: { cooling: 1.20 },
    },

    heatSticker: {
        name: "Heat Sink Sticker",
        rarity: "common",
        cost: 5500,
        desc: "Generate 15% less heat.",
        effect: { heat: 0.85 },
    },

    emergencyFuse: {
        name: "Emergency Fuse",
        rarity: "uncommon",
        cost: 12000,
        desc: "+5 seconds on the shutdown countdown.",
        effect: { meltdown: 5 },
    },

    peaBag: {
        name: "Frozen Pea Bag",
        rarity: "uncommon",
        cost: 30000,
        desc: "+35% cooling.",
        effect: { cooling: 1.35 },
    },

    goldCalc: {
        name: "Golden Calculator",
        rarity: "uncommon",
        cost: 42000,
        desc: "+35% cash per second.",
        effect: { income: 1.35 },
    },

    acUnit: {
        name: "Window AC Unit",
        rarity: "uncommon",
        cost: 65000,
        desc: "The room is 15°C colder.",
        effect: { ambient: 15 },
    },

    goldPins: {
        name: "Gold Plated Pins",
        rarity: "rare",
        cost: 230000,
        desc: "+60% cash per second, but 8% more heat.",
        effect: { income: 1.60, heat: 1.08 },
    },

    stickyNote: {
        name: "Sticky Note",
        rarity: "common",
        cost: 4500,
        desc: "+3 seconds on the shutdown countdown.",
        effect: { meltdown: 3 },
    },

    pocketChange: {
        name: "Pocket Change",
        rarity: "common",
        cost: 2800,
        desc: "+$75 cash per second and +8% income.",
        effect: { passive: 75, income: 1.08 },
    },

    eggTimer: {
        name: "Egg Timer",
        rarity: "common",
        cost: 4800,
        desc: "The relic shop refresh timer is 25% shorter.",
        effect: { refresh: 0.75 },
    },

    rubberDuck: {
        name: "Rubber Duck",
        rarity: "common",
        cost: 6200,
        desc: "Survive 10°C hotter before shutdown.",
        effect: { maxTemp: 10 },
    },

    heatSponge: {
        name: "Heat Sponge",
        rarity: "common",
        cost: 5200,
        desc: "Temperature changes 35% slower and gain 15% cooling.",
        effect: { inertia: 0.65, cooling: 1.15 },
    },

    hotSauce: {
        name: "Hot Sauce",
        rarity: "common",
        cost: 4500,
        desc: "+5% cash per second for every 10°C above 30°C.",
        effect: { hotIncome: 0.05 },
    },

    couponBook: {
        name: "Coupon Book",
        rarity: "common",
        cost: 5500,
        desc: "Upgrades cost 6% less.",
        effect: { discount: 0.94 },
    },

    loyaltyCard: {
        name: "Loyalty Card",
        rarity: "uncommon",
        cost: 40000,
        desc: "Upgrades cost 12% less.",
        effect: { discount: 0.88 },
    },

    displayCase: {
        name: "Display Case",
        rarity: "uncommon",
        cost: 55000,
        desc: "The relic shop offers 2 additional relics and has a 10% shorter refresh timer.",
        effect: { slots: 2, refresh: 0.90 },
    },

    secondWind: {
        name: "Second Wind",
        rarity: "rare",
        cost: 230000,
        desc: "Survive one shutdown and increase the temperature limit by 5°C.",
        effect: { revive: 1, maxTemp: 5 },
    },

    nineLives: {
        name: "Nine Lives",
        rarity: "rare",
        cost: 950000,
        desc: "Survive three additional shutdowns.",
        effect: { revive: 3 },
    },

    wholesale: {
        name: "Wholesale Contract",
        rarity: "rare",
        cost: 500000,
        desc: "Upgrades cost 25% less.",
        effect: { discount: 0.75 },
    },

    blackMarket: {
        name: "Black Market",
        rarity: "rare",
        cost: 380000,
        desc: "The relic shop has a 50% shorter refresh timer.",
        effect: { refresh: 0.50},
    },
}
};

const ownedRelics = [];

let baseMaxGhz = 3.0;

const blankMods = () => ({
    income: 1,
    cooling: 1,
    heat: 1,
    discount: 1,
    inertia: 1,
    refresh: 1,
    maxGhz: 0,
    meltdown: 0,
    ambient: 0,
    passive: 0,
    interest: 0,
    hotIncome: 0,
    refund: 0,
    maxTemp: 0,
    revive: 0,
    slots: 0,
});

const additive = [
    "maxGhz",
    "meltdown",
    "ambient",
    "passive",
    "interest",
    "hotIncome",
    "refund",
    "maxTemp",
    "revive",
    "slots",
];

let relicMods = blankMods();
let revivesUsed = 0;
let started = false;
const WIN_GHZ = 11;
const WIN_SECONDS = 20;
let winTimer = null;
let won = false;

const winCountdown = document.getElementById("winCountdown");
const winCount = document.getElementById("winCount");
const price = (cost) => Math.ceil(cost * Math.max(0.3, relicMods.discount));

function applyRelics() {
    const mods = blankMods();

    for (const id of ownedRelics) {
        for (const [key, value] of Object.entries(relics[id].effect)) {
            if (additive.includes(key)) {
                mods[key] += value;
            } else {
                mods[key] *= value;
            }
        }
    }

    relicMods = mods;
    maxGHz = baseMaxGhz + mods.maxGhz;
}

// GAME BALANCE

const AMBIENT = 30;
const HEAT_PER_GHZ2 = 12;
const BASE_COOLING = 0.9;
const BASE_INTERFACE = 1;
const TEMP_RESPONSE = 0.25;
const MAX_TEMP = 100;
const WARN_START = 80;
const MELTDOWN_SECONDS = 3;

const BASE_INCOME = 18;

let bestGhz = 0;
let meltdown = null;
let temperature = AMBIENT;

const heatOverlay = document.getElementById("heatOverlay");
const meltdownWarning = document.getElementById("meltdownWarning");
const meltdownCount = document.getElementById("meltdownCount");

const front = document.getElementById("front");
const back = document.getElementById("back");
const card = document.getElementById("card");

document.getElementById("flip").onclick = () =>
    card.classList.toggle("flipped");

export let dead = false;
export let maxGHz = 3.0;

let cash = 650000000;
let cashMultiplier = 1;

const levels = Object.fromEntries(
    Object.keys(shopData).map((key) => [key, 0])
);

const shopItems = document.getElementById("shopItems");
const cashEl = document.getElementById("cash");
const temperatureEl = document.getElementById("temperature");

temperatureEl.textContent = temperature;

const BLUE = [21, 101, 184];
const RED = [201, 52, 63];

function drawCpu() {
    const p = "assets/img/";

    front.src = `${p}cpu-${levels.cpu}.svg`;

    back.style.backgroundImage =
        `url(${p}cooler-${levels.cooler}.svg),` +
        `url(${p}interface-${levels.interface}.svg),` +
        `url(${p}cpu-${levels.cpu}.svg)`;
}

function tierColor(i, count) {
    const t = count > 1 ? i / (count - 1) : 0;

    const [r, g, b] = BLUE.map((c, k) =>
        Math.round(c + (RED[k] - c) * t)
    );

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

            const [name, cost] = maxed
                ? ["Maxed out", 0]
                : data.items[level];

            const tiers = data.items
                .map(([tierName], i) => {
                    const state =
                        i < level ? " owned" :
                        i === level ? " next" : "";

                    return `
                        <span
                            class="tier${state}"
                            style="--c:${tierColor(i, count)}"
                            title="${tierName}">
                        </span>`;
                })
                .join("");

            return `
                <button
                    class="upgradeRow${maxed ? " maxed" : ""}"
                    data-category="${key}">

                    <span class="upgradeIcon"
                        style="background-image:url('assets/img/${key}-${Math.min(level + 1, count)}.svg')">
                    </span>

                    <span class="upgradeInfo">
                        <span class="upgradePrice">
                            ${maxed ? "MAX" : "$" + price(cost).toLocaleString()}
                        </span>

                        <span class="upgradeName">
                            ${name}
                        </span>
                    </span>

                    <span class="upgradeTiers">
                        ${tiers}
                    </span>
                </button>`;
        })
        .join("");

    updateAffordability();
}

function updateAffordability() {
    shopItems.querySelectorAll(".upgradeRow").forEach((row) => {
        const key = row.dataset.category;
        const next = shopData[key].items[levels[key]];

        row.classList.toggle(
            "affordable",
            Boolean(next) && cash >= price(next[1])
        );
    });
}

function floatText(text, x, y) {
    const el = document.createElement("div");

    el.className = "floatText";
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;

    el.addEventListener("animationend", () => el.remove());

    document.body.appendChild(el);
}

function replay(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
}

function flyRelic(from, target, id) {
    const to = target.getBoundingClientRect();
    const el = document.createElement("div");

    el.className = "flyingRelic";
    el.style.backgroundImage = `url('${relicIcon(id)}')`;
    el.style.left = `${from.left}px`;
    el.style.top = `${from.top}px`;
    el.style.width = `${from.width}px`;
    el.style.height = `${from.width}px`;

    document.body.appendChild(el);

    target.style.visibility = "hidden";

    el.animate(
        [
            {
                transform: "translate(0, 0) scale(1)"
            },
            {
                transform:
                    `translate(${to.left - from.left}px, ` +
                    `${to.top - from.top}px) ` +
                    `scale(${to.width / from.width})`
            },
        ],
        {
            duration: 500,
            easing: "cubic-bezier(.3, .7, .3, 1)"
        }
    ).onfinish = () => {
        el.remove();
        target.style.visibility = "";
        target.classList.add("new");
    };
}

function buy(key) {
    if (dead) return;

    const next = shopData[key].items[levels[key]];

    if (!next) return;

    const cost = price(next[1]);

    if (cash < cost) {
        sfx.deny();
        return;
    }

    sfx.buy(levels[key]);

    const rect = shopItems
        .querySelector(`.upgradeRow[data-category="${key}"]`)
        .getBoundingClientRect();

    cash -= cost;
    cash += cost * relicMods.refund;

    if (key === "cpu") {
        baseMaxGhz = next[2];
        cashMultiplier = next[3];

        applyRelics();
    }

    levels[key]++;

    drawCpu();
    showShop();

    const row = shopItems.querySelector(
        `.upgradeRow[data-category="${key}"]`
    );

    card.animate(
        [
            { scale: 1 },
            { scale: 1.12, offset: 0.35 },
            { scale: 1 }
        ],
        {
            duration: 500,
            easing: "ease-out"
        }
    );

    const tier = row.querySelectorAll(".tier")[levels[key] - 1];

    if (tier) {
        tier.classList.add("justBought");
    }

    replay(card, "upgraded");

    floatText(
        "-$" + cost.toLocaleString(),
        rect.left + 90,
        rect.top + 14
    );

    showCash();
    showPerSecond();
}

function showCash() {
    cashEl.textContent = Math.floor(cash).toLocaleString();
}

shopItems.addEventListener("click", (event) => {
    const row = event.target.closest(".upgradeRow");

    if (row) {
        buy(row.dataset.category);
    }
});

const perSecondEl = document.getElementById("perSecond");

const statOf = (key, none, index = 2) =>
    levels[key] > 0
        ? shopData[key].items[levels[key] - 1][index]
        : none;

function moneyPerSecond() {
    const ghz = currentGhz();

    const hot =
        1 +
        (relicMods.hotIncome * Math.max(0, temperature - AMBIENT)) / 10;

    const earned =
        ghz ** 2 *
        cashMultiplier *
        statOf("ram", 1) *
        statOf("gpu", 1) *
        relicMods.income *
        hot *
        BASE_INCOME;

    return Math.floor(
        earned +
        relicMods.passive +
        cash * relicMods.interest +
        0.000001
    );
}

function showPerSecond() {
    perSecondEl.textContent =
        "$" + moneyPerSecond().toLocaleString() + "/s";
}

function currentGhz() {
    return parseFloat(document.getElementById("ghz").textContent) || 0;
}

function currentCooling() {
    const cooler =
        levels.cooler > 0
            ? shopData.cooler.items[levels.cooler - 1][2]
            : BASE_COOLING;

    const paste =
        levels.interface > 0
            ? shopData.interface.items[levels.interface - 1][2]
            : BASE_INTERFACE;

    return cooler * paste * relicMods.cooling;
}

function updateTemperature(dt) {
    const heat =
        currentGhz() ** 2 *
        HEAT_PER_GHZ2 *
        relicMods.heat *
        statOf("gpu", 1, 3);

    const target =
        AMBIENT -
        relicMods.ambient +
        heat / currentCooling();

    temperature +=
        (target - temperature) *
        (1 - Math.exp(-TEMP_RESPONSE * relicMods.inertia * dt));
}

function showTemperature() {
    temperatureEl.textContent = Math.round(temperature);
}

const GLOW_RED = [200, 30, 30];
const GLOW_YELLOW = [255, 205, 40];
const GLOW_ORANGE = [255, 120, 20];

function updateGlow(heat, holding) {
	let color = GLOW_RED;
	let strength = heat;

	if (holding) {
		const t = Math.min(1, heat * 3);
		color = GLOW_YELLOW.map((c, i) =>
			Math.round(c + (GLOW_ORANGE[i] - c) * t),
		);
		const pulse = 0.55 + 0.15 * Math.sin(performance.now() / 300);
		strength = Math.max(heat, pulse);
	}

	heatOverlay.style.setProperty("--glow", color.join(","));
	heatOverlay.style.opacity = strength;
}

function checkWin(dt) {
	if (currentGhz() >= WIN_GHZ) {
		if (winTimer === null) {
			winTimer = WIN_SECONDS;
			winCountdown.hidden = false;
		}

		winTimer -= dt;
		winCount.textContent = Math.max(0, winTimer).toFixed(1) + "s";

		if (winTimer <= 0) winGame();
	} else if (winTimer !== null) {
		winTimer = null;
		winCountdown.hidden = true;
	}
}

function winGame() {
	won = true;
	dead = true;
	winTimer = null;
	winCountdown.hidden = true;
	heatOverlay.classList.remove("flashing");
	heatOverlay.style.opacity = 0;
	meltdownWarning.hidden = true;

	sfx.win();
	document.getElementById("winCash").textContent =
		"$" + Math.floor(cash).toLocaleString();
	document.getElementById("winTime").textContent = formatStopwatch(elapsed);
	document.getElementById("winRelics").textContent = ownedRelics.length;
	document.getElementById("winScreen").hidden = false;
}

document.getElementById("winRestart").addEventListener("click", () => {
	location.reload();
});

function checkGameOver(dt) {
	const limit = MAX_TEMP + relicMods.maxTemp;
	const warnAt = WARN_START + relicMods.maxTemp;
	const heat = Math.min(
		1,
		Math.max(0, (temperature - warnAt) / (limit - warnAt)),
	);
	updateGlow(heat, winTimer !== null);
	sfx.overheat(heat);

    if (Math.round(temperature) >= limit) {
        if (meltdown === null) {
            sfx.alarm();

            meltdown = MELTDOWN_SECONDS + relicMods.meltdown;

            heatOverlay.classList.add("flashing");
            meltdownWarning.hidden = false;
        }

        meltdown -= dt;

        meltdownCount.textContent =
            Math.max(0, meltdown).toFixed(1) + "s";

        sfx.countdown(meltdown);

        if (meltdown <= 0) {
            if (revivesUsed < relicMods.revive) {
                revivesUsed++;

                sfx.revive();
                sfx.countdown(null);

                temperature = limit - 40;
                meltdown = null;

                heatOverlay.classList.remove("flashing");
                meltdownWarning.hidden = true;

                return;
            }

            sfx.gameOver();

            dead = true;

            heatOverlay.classList.remove("flashing");
            meltdownWarning.hidden = true;

            document.getElementById("finalCash").textContent =
                "$" + Math.floor(cash).toLocaleString();

            document.getElementById("finalGhz").textContent =
                bestGhz.toFixed(1) + " GHz";

            document.getElementById("gameOver").hidden = false;
        }
    } else if (meltdown !== null) {
        sfx.countdown(null);

        meltdown = null;

        heatOverlay.classList.remove("flashing");
        meltdownWarning.hidden = true;
    }
}

document.getElementById("restart").addEventListener("click", () => {
    location.reload();
});

// MAIN GAME LOOP

setInterval(() => {
	if (dead || !started) return;
	cash += moneyPerSecond() * 0.02;
	updateTemperature(0.02);
	checkWin(0.02);
	if (dead) return;
	checkGameOver(0.02);

    showCash();
    showTemperature();
    showPerSecond();
    updateAffordability();
}, 20);

showShop();
showCash();
showPerSecond();

// TOOLTIPS

const tooltip = document.createElement("div");

tooltip.id = "tooltip";

document.body.appendChild(tooltip);

function tooltipFor(target) {
    const row = target.closest(".upgradeRow");

    if (!row) return null;

    const key = row.dataset.category;
    const tier = target.closest(".tier");

    const index = tier
        ? [...tier.parentElement.children].indexOf(tier)
        : levels[key];

    const item = shopData[key].items[index];

    if (!item) return null;

    const [name, cost, stat, extra] = item;

    const benefit =
        key === "cpu"
            ? `Max ${stat.toFixed(1)} GHz · Income ×${extra}`
            : key === "gpu"
                ? `Income ×${stat} · Heat ×${extra}`
                : key === "ram"
                    ? `Income ×${stat}`
                    : `Cooling ×${stat}`;

    const status =
        index < levels[key]
            ? "Owned"
            : `$${price(cost).toLocaleString()}`;

    return `
        <strong>${name}</strong>
        <p>${descriptions[name] ?? ""}</p>
        <p>${benefit}</p>
        <span>${status}</span>`;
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

    if (left < 8) {
        left = event.clientX + 16;
    }

    let top = event.clientY - tooltip.offsetHeight / 2;

    top = Math.max(
        8,
        Math.min(top, window.innerHeight - tooltip.offsetHeight - 8)
    );

    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
});

shopItems.addEventListener("mouseleave", () => {
    tooltip.style.display = "none";
});

// RELIC SHOP

const RELIC_SLOTS = 4;

const REFRESH_SECONDS = 90;

const RARITY_WEIGHT = {
    common: 6,
    uncommon: 3,
    rare: 1
};

let offer = [];
let rerollCost = 2500;
let relicTimeLeft = REFRESH_SECONDS;

const relicSlotsEl = document.getElementById("relicSlots");
const ownedRelicsEl = document.getElementById("ownedRelics");
const relicTimerEl = document.getElementById("relicTimer");
const rerollBtn = document.getElementById("rerollBtn");

const relicIcon = (id) =>
    `assets/img/relics/${id}.svg`;

const cap = (text) =>
    text[0].toUpperCase() + text.slice(1);

function pickRelics(count) {
    let pool = Object.keys(relics).filter(
        (id) => !ownedRelics.includes(id)
    );

    const fresh = pool.filter(
        (id) => !offer.includes(id)
    );

    if (fresh.length >= count) {
        pool = fresh;
    }

    const picked = [];

    while (picked.length < count && pool.length) {
        const total = pool.reduce(
            (sum, id) =>
                sum + RARITY_WEIGHT[relics[id].rarity],
            0
        );

        let roll = Math.random() * total;

        const index = pool.findIndex(
            (id) =>
                (roll -= RARITY_WEIGHT[relics[id].rarity]) < 0
        );

        picked.push(
            pool.splice(Math.max(0, index), 1)[0]
        );
    }

    while (picked.length < count) {
        picked.push(null);
    }

    return picked;
}

function renderRelicShop() {
    relicSlotsEl.innerHTML = offer
        .map((id) => {
            if (!id) {
                return `
                    <div class="relicSlot sold">
                        <span class="relicIcon"></span>
                        <span class="relicName">Sold</span>
                        <span class="relicPrice">&nbsp;</span>
                    </div>`;
            }

            const relic = relics[id];

            return `
                <button
                    class="relicSlot rarity-${relic.rarity}"
                    data-id="${id}">

                    <span class="relicIcon"
                        style="background-image:url('${relicIcon(id)}')">
                    </span>

                    <span class="relicName">
                        ${relic.name}
                    </span>

                    <span class="relicPrice">
                        $${relic.cost.toLocaleString()}
                    </span>
                </button>`;
        })
        .join("");

    rerollBtn.innerHTML =
        `<span>REROLL</span><b>$${rerollCost.toLocaleString()}</b>`;

    updateRelicAffordability();
}

function renderOwnedRelics() {
    ownedRelicsEl.innerHTML = ownedRelics
        .map(
            (id) => `
                <div
                    class="ownedRelic rarity-${relics[id].rarity}"
                    data-id="${id}"
                    style="background-image:url('${relicIcon(id)}')">
                </div>`
        )
        .join("");
}

function updateRelicAffordability() {
    relicSlotsEl
        .querySelectorAll(".relicSlot[data-id]")
        .forEach((el) => {
            el.classList.toggle(
                "affordable",
                cash >= relics[el.dataset.id].cost
            );
        });

    rerollBtn.classList.toggle(
        "affordable",
        cash >= rerollCost
    );
}

function refreshRelics() {
    offer = pickRelics(RELIC_SLOTS + relicMods.slots);

    relicTimeLeft =
        REFRESH_SECONDS * relicMods.refresh;

    renderRelicShop();

    relicSlotsEl
        .querySelectorAll(".relicSlot")
        .forEach((el, i) => {
            el.style.animationDelay = `${i * 70}ms`;
            el.classList.add("deal");
        });
}

function rerollRelics() {
    if (dead) return;

    if (cash < rerollCost) {
        sfx.deny();
        return;
    }

    sfx.reroll();

    cash -= rerollCost;

    rerollCost =
        Math.ceil((rerollCost * 1.55) / 50) * 50;

    showCash();
    refreshRelics();

    tooltip.style.display = "none";
}

function buyRelic(id) {
    const relic = relics[id];

    if (dead || !relic) return;

    if (cash < relic.cost) {
        sfx.deny();
        return;
    }

    sfx.relic();

    const oldRefresh = relicMods.refresh;

    const slotEl = relicSlotsEl.querySelector(
        `[data-id="${id}"]`
    );

    const iconRect = slotEl
        .querySelector(".relicIcon")
        .getBoundingClientRect();

    const slotRect = slotEl.getBoundingClientRect();

    cash -= relic.cost;

    ownedRelics.push(id);

    offer[offer.indexOf(id)] = null;

    applyRelics();

    relicTimeLeft *= relicMods.refresh / oldRefresh;

    showShop();
    showCash();
    showPerSecond();

    renderRelicShop();
    renderOwnedRelics();

    flyRelic(
        iconRect,
        ownedRelicsEl.lastElementChild,
        id
    );

    floatText(
        "-$" + relic.cost.toLocaleString(),
        slotRect.left + slotRect.width / 2,
        slotRect.top
    );

    tooltip.style.display = "none";
}

relicSlotsEl.addEventListener("click", (event) => {
    const slot = event.target.closest(".relicSlot[data-id]");

    if (slot) {
        buyRelic(slot.dataset.id);
    }
});

rerollBtn.addEventListener("click", rerollRelics);

function formatTime(seconds) {
    const total = Math.ceil(Math.max(0, seconds));

    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}s`;
}

let lastRelicTick = performance.now();

setInterval(() => {
    const now = performance.now();

    const dt = Math.min(
        (now - lastRelicTick) / 1000,
        1
    );

    lastRelicTick = now;

    if (dead) return;

    sfx.hum(currentGhz());

    relicTimeLeft -= dt;

    if (relicTimeLeft <= 0) {
        refreshRelics();
        sfx.refresh();
    }

    relicTimerEl.textContent =
        formatTime(relicTimeLeft);

    updateRelicAffordability();
}, 100);

function relicTipHtml(id, owned) {
    const relic = relics[id];

    const status = owned
        ? "Owned"
        : "$" + relic.cost.toLocaleString();

    return `
        <strong>${relic.name}</strong>
        <p>${relic.desc}</p>
        <span>${cap(relic.rarity)}: ${status}</span>`;
}

function moveTooltip(event) {
    let left =
        event.clientX - tooltip.offsetWidth - 16;

    if (left < 8) {
        left = event.clientX + 16;
    }

    let top =
        event.clientY - tooltip.offsetHeight / 2;

    top = Math.max(
        8,
        Math.min(
            top,
            window.innerHeight - tooltip.offsetHeight - 8
        )
    );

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

        tooltip.innerHTML =
            relicTipHtml(el.dataset.id, owned);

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

const startScreen = document.getElementById("startScreen");

document.getElementById("startBtn").addEventListener("click", () => {
	started = true;
	startScreen.classList.add("leaving");
	setTimeout(() => (startScreen.hidden = true), 400);
});

window.addEventListener(
	"keydown",
	(event) => {
		if (!started && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
			event.stopPropagation();
		}
	},
	true,
);


const stopwatchEl = document.getElementById("stopwatchTime");
let elapsed = 0;
let lastWatch = performance.now();

function formatStopwatch(seconds) {
	const m = Math.floor(seconds / 60);
	const s = Math.floor(seconds % 60);
	const tenth = Math.floor((seconds * 10) % 10);
	return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${tenth}`;
}

setInterval(() => {
	const now = performance.now();
	const dt = Math.min((now - lastWatch) / 1000, 1);
	lastWatch = now;
	if (dead || !started) return;

	elapsed += dt;
	stopwatchEl.textContent = formatStopwatch(elapsed);
}, 50);