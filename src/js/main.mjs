const shopData = {
    cooler: {
        icon: "images/cooler.png",
        items: [
            ["Air Cooling", 800],
            ["120mm AIO", 3500],
            ["360mm AIO", 17000],
            ["Liquid Nitrogen", 85000],
            ["Liquid Helium", 350000],
            ["Carbonite Cooler", 1250000],
            ["Neptunium Heatsink", 4000000],
            ["Interdimensional Heatsink", 20000000],
        ],
    },
    interface: {
        icon: "images/interface.png",
        items: [
            ["Toothpaste", 600],
            ["Thermal Paste", 12500],
            ["Diamond Thermal Paste", 100000],
            ["Liquid Metal", 850000],
            ["Graphene Pad", 3500000],
            ["Plasma Film", 17000000],
            ["Singularity Gel", 85000000],
        ],
    },
    cpu: {
        icon: "images/cpu.png",
        items: [
            ["Bintel i3 4300", 4000],
            ["Bintel i5 9700", 17000],
            ["Bintel i7", 50000],
            ["Bintel i9", 125000],
            ["Piezen 5", 350000],
            ["Piezen 7", 850000],
            ["Piezen 9", 2000000],
            ["Threadfixer 6000", 5000000],
            ["Threadfixer 7000", 12500000],
            ["Threadfixer 8000", 35000000],
            ["Threadfixer 9000", 85000000],
            ["Threadfixer 99999", 200000000],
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
    return Math.floor(ghz * ghz * 25 + 0.000001);
}

function showPerSecond() {
    perSecondEl.textContent =
        "$" + moneyPerSecond().toLocaleString() + "/s";
}
setInterval(() => {
    cash += moneyPerSecond();

    showCash();
    showPerSecond();
    updateAffordability();
}, 1000);

showShop();
showCash();
showPerSecond();