
const items = document.querySelectorAll(".gallery-item");
const buttons = document.querySelectorAll(".filter-button");

// Show only the right pictures (categry based)
function showCategory(category) {
    for (let i = 0; i < items.length; i++) {
        if (category === "all" || items[i].dataset.category === category) {
            items[i].classList.remove("hidden");
        } else {
            items[i].classList.add("hidden");
        }
    }
}

// Mark which button is active
function setActiveButton(activeButton) {
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }
    activeButton.classList.add("active");
}

// Button stuff
document.querySelector("#btn-all").addEventListener("click", function () {
    showCategory("all");
    setActiveButton(this);
});

document.querySelector("#btn-spells").addEventListener("click", function () {
    showCategory("spells");
    setActiveButton(this);
});

document.querySelector("#btn-evolutions").addEventListener("click", function () {
    showCategory("evolutions");
    setActiveButton(this);
});