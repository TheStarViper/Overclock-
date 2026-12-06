const shopData = {
    cooler: {
        label: "Coolers",
        items: [
            ["Air Cooling", 1],
            ["120mm AIO", 1],
            ["360mm AIO", 1],
            ["Liquid Nitrogen", 1],
            ["Liquid Helium", 1],
            ["Carbonite Cooler", 1],
            ["Neptunium Heatsink", 1],
            ["Interdimensional Heatsink", 1],
        ],
    },
    interface: {
        label: "Interface",
        items: [
            ["Toothpaste", 1],
            ["Thermal Paste", 1],
            ["Diamond Thermal Paste", 1],
            ["Liquid Metal", 1],
        ],
    },
    cpu: {
        label: "CPUs",
        items: [
            ["Bintel i3 4300", 1],
            ["Bintel i5 9700", 1],
            ["Bintel i7", 1],
            ["Bintel i9", 1],
            ["Piezen 5", 1],
            ["Piezen 7", 1],
            ["Piezen 9", 1],
            ["Threadfixer 6000", 1],
            ["Threadfixer 7000", 1],
            ["Threadfixer 8000", 1],
            ["Threadfixer 9000", 1],
            ["Threadfixer 99999", 1],
        ],
    },
};

function showShop(category) {
    document.getElementById("shopCategories").innerHTML = Object.entries(shopData).map(([key, data]) => {
        return `<button class="shopCategory" data-category="${key}">${data.label}</button>`;
    }).join("");

    document.getElementById("shopItems").innerHTML = shopData[category].items.map(([name, cost]) => {
        return `<button class="upgrade">${name} Cost: ${cost}</button>`;
    }).join("");
}

document.getElementById("shopCategories").addEventListener("click", (event) => {
    const Category = event.target.closest(".shopCategory");
    if (Category) {
        showShop(Category.dataset.category);
    }
});

showShop("cooler");

showShop("cooler");