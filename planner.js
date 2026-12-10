
let build = [];

// Which spells to show: "all", "equipped" or "left"
let currentFilter = "all";

// Get elements from the page
const nameInput = document.querySelector("#spell-name");
const categorySelect = document.querySelector("#spell-category");
const addButton = document.querySelector("#add-button");
const message = document.querySelector("#message");
const list = document.querySelector("#build-list");

const countTotal = document.querySelector("#count-total");
const countEquipped = document.querySelector("#count-equipped");
const countLeft = document.querySelector("#count-left");

// Show a message 
function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

// Count the spells and show the numbers
function updateCounts() {
    let equipped = 0;

    for (let i = 0; i < build.length; i++) {
        if (build[i].equipped === true) {
            equipped++;
        }
    }

    countTotal.textContent = build.length;
    countEquipped.textContent = equipped;
    countLeft.textContent = build.length - equipped;
}

// Show the spells on the page
function showList() {
    list.innerHTML = "";

    for (let i = 0; i < build.length; i++) {
        const spell = build[i];

        // Skip spells that do not match the filter
        if (currentFilter === "equipped" && spell.equipped === false) {
            continue;
        }
        if (currentFilter === "left" && spell.equipped === true) {
            continue;
        }

        // Create the list item
        const li = document.createElement("li");
        li.classList.add(spell.colorClass);
        if (spell.equipped === true) {
            li.classList.add("equipped");
        }

        // The name: click on it to equip / unequip
        const nameSpan = document.createElement("span");
        nameSpan.className = "name";
        nameSpan.textContent = spell.name;
        nameSpan.addEventListener("click", function () {
            spell.equipped = !spell.equipped;
            li.classList.toggle("equipped");
            updateCounts();
        });

        // The category text
        const categorySpan = document.createElement("span");
        categorySpan.textContent = " (" + spell.category + ")";

        // The remove button
        const removeButton = document.createElement("button");
        removeButton.className = "remove-button";
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", function () {
            build.splice(i, 1);
            showList();
            updateCounts();
            showMessage("Spell removed.", "success");
        });

        li.appendChild(nameSpan);
        li.appendChild(categorySpan);
        li.appendChild(removeButton);
        list.appendChild(li);
    }
}

// Add a new spell
function addSpell() {
    const name = nameInput.value.trim();
    const category = categorySelect.value;

    if (name === "") {
        showMessage("You must write a spell name.", "error");
        return;
    }

    // Choose a color class for the category
    let colorClass = "";
    if (category === "Blood Magic") {
        colorClass = "blood";
    } else if (category === "Cryomancy") {
        colorClass = "frost";
    } else {
        colorClass = "gravity";
    }

    // Add the spell to the array
    build.push({
        name: name,
        category: category,
        colorClass: colorClass,
        equipped: false
    });

    nameInput.value = "";
    showList();
    updateCounts();
    showMessage(name + " was added.", "success");
}

// Events
addButton.addEventListener("click", addSpell);

document.querySelector("#filter-all").addEventListener("click", function () {
    currentFilter = "all";
    showList();
});

document.querySelector("#filter-equipped").addEventListener("click", function () {
    currentFilter = "equipped";
    showList();
});

document.querySelector("#filter-left").addEventListener("click", function () {
    currentFilter = "left";
    showList();
});