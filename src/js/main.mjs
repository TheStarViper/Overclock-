const shopData = {
    cooler: {
        icon: "images/cooler.png",
        items: [
            ["Air Cooling", 20],
            ["120mm AIO", 80],
            ["360mm AIO", 400],
            ["Liquid Nitrogen", 2000],
            ["Liquid Helium", 8000],
            ["Carbonite Cooler", 30000],
            ["Neptunium Heatsink", 100000],
            ["Interdimensional Heatsink", 500000],
        ],
    },
    interface: {
        icon: "images/interface.png",
        items: [
            ["Toothpaste", 15],
            ["Thermal Paste", 300],
            ["Diamond Thermal Paste", 2500],
            ["Liquid Metal", 20000],
            ["Graphene Pad", 80000],
            ["Plasma Film", 400000],
            ["Singularity Gel", 2000000],
        ],
    },
    cpu: {
        icon: "images/cpu.png",
        items: [
            ["Bintel i3 4300", 100],
            ["Bintel i5 9700", 400],
            ["Bintel i7", 1200],
            ["Bintel i9", 3000],
            ["Piezen 5", 8000],
            ["Piezen 7", 20000],
            ["Piezen 9", 50000],
            ["Threadfixer 6000", 120000],
            ["Threadfixer 7000", 300000],
            ["Threadfixer 8000", 800000],
            ["Threadfixer 9000", 2000000],
            ["Threadfixer 99999", 5000000],
        ],
    },
};

let cash = 0;
const levels = Object.fromEntries(Object.keys(shopData).map((key) => [key, 0]));

const shopItems = document.getElementById("shopItems");
const cashEl = document.getElementById("cash");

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
    const next = shopData[key].items[levels[key]];
    if (!next || cash < next[1]) return;

    cash -= next[1];
    levels[key]++;
    showShop();
    showCash();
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
    return ghz * ghz * 0.6;
}

function showPerSecond() {
    const text = moneyPerSecond().toLocaleString(undefined, {
        maximumFractionDigits: 2,
    });
    perSecondEl.textContent = "$" + text + "/s";
}

setInterval(() => {
    cash += moneyPerSecond() * 0.25;
    showCash();
    showPerSecond();
    updateAffordability();
}, 250);

showShop();
showCash();
showPerSecond();