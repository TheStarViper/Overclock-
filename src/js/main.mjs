const shopData = {
    cooler: {
        icon: "assets/img/cooler.svg",
        items: [
            ["Air Cooling",                                800,    1.6],
            ["120mm AIO",                                 3500,    2.5],
            ["360mm AIO",                                17000,    4],
            ["Liquid Nitrogen",                          85000,    7],
            ["Liquid Helium",                           350000,    12],
            ["Carbonite Cooler",                       1250000,    20],
            ["Neptunium Heatsink",                     4000000,    35],
            ["Interdimensional Heatsink",             20000000,    60],
        ],
    },
    interface: {
        icon: "assets/img/interface.svg",
        items: [
            ["Toothpaste",                                 600,    1.1],
            ["Thermal Paste",                            12500,    1.25],
            ["Diamond Thermal Paste",                   100000,    1.5],
            ["Liquid Metal",                            850000,    1.8],
            ["Graphene Pad",                           3500000,    2.2],
            ["Plasma Film",                           17000000,    2.7],
            ["Singularity Gel",                       85000000,    3.5],
        ],
    },
    cpu: {
        icon: "assets/img/cpu.svg",
        items: [
            ["Bintel i3 4300",                    4000,      3.8,     1.5],
            ["Bintel i5 9700",                   17000,      4.2,       2],
            ["Bintel i7",                        50000,      4.6,       3],
            ["Bintel i9",                       125000,      5.0,       5],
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

const AMBIENT = 30;
const HEAT_PER_GHZ2 = 6;
const BASE_COOLING = 0.9;
const BASE_INTERFACE = 1;
const TEMP_RESPONSE = 0.25;

let temperature = AMBIENT;

export let dead = false;
export let maxGHz = 3.0;
let cash = 0;
let cashMultiplier = 1;
const levels = Object.fromEntries(Object.keys(shopData).map((key) => [key, 0]));

const shopItems = document.getElementById("shopItems");
const cashEl = document.getElementById("cash");
const temperatureEl = document.getElementById("temperature");
temperatureEl.textContent = temperature;

const BLUE = [21, 101, 184];
const RED = [201, 52, 63];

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
                <span class="upgradeIcon" style="background-image:url('${
                    data.icon
                }')"></span>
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
    const next = shopData[key].items[levels[key]];
    if (!next || cash < next[1]) return;

    cash -= next[1];

    if (key === "cpu") {
        maxGHz = next[2];
        cashMultiplier = next[3];
    }

    levels[key]++;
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
    return Math.floor(ghz * ghz * cashMultiplier * 25 + 0.000001);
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
    return cooler * paste;
}

function updateTemperature(dt) {
    const heat = currentGhz() ** 2 * HEAT_PER_GHZ2;
    const target = AMBIENT + heat / currentCooling();
    temperature += (target - temperature) * (1 - Math.exp(-TEMP_RESPONSE * dt));
}

function showTemperature() {
    temperatureEl.textContent = Math.round(temperature);
}

function checkGameOver() {
    if (temperature >= 100) {
        dead = true;
        document.getElementById("gameOver").hidden = false;
    }
}

document.getElementById("restart").addEventListener("click", () => {
    location.reload();
});



setInterval(() => {
    if (dead) return;

    cash += moneyPerSecond() * 0.02;
    updateTemperature(0.02);
    checkGameOver();

    showCash();
    showTemperature();
    showPerSecond();
    updateAffordability();
}, 20);

showShop();
showCash();
showPerSecond();