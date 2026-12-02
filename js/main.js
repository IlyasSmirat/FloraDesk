import { loadPlants } from "./data.js";

const button = document.getElementById("menu-toggle");
const sidebar = document.querySelector(".sidebar-nav");
const form = document.getElementById("plant-form");
const nameInput = document.getElementById("plant-name");
const categoryInput = document.getElementById("plant-category");
const expositionInput = document.getElementById("plant-exposition");
const quantityInput = document.getElementById("plant-quantity");
const priceInput = document.getElementById("plant-price");
const imageInput = document.getElementById("plant-image");

button.addEventListener("click", function () {
    sidebar.classList.toggle("is-open");
});

function displayPlants(plants) {
    const container = document.getElementById("plants-container");

    container.textContent = "";

    plants.forEach(plant => {
        const card = document.createElement("article");
        card.classList.add("plant-card");

        const image = document.createElement("img");
        image.src = plant.image || "./assets/images/default.webp";
        image.alt = plant.name;

        const name = document.createElement("h3");
        name.textContent = plant.name;
        name.classList.add("card-title")

        const scientificName = document.createElement("p");
        scientificName.textContent = plant.scientificName;

        const category = document.createElement("p");
        category.textContent = "Category: " + plant.category;

        const exposition = document.createElement("p");
        exposition.textContent = "Exposition: " + plant.exposition;

        const quantity = document.createElement("p");
        quantity.textContent = "Quantity: " + plant.quantity;

        const price = document.createElement("p");
        price.textContent = "Price: " + plant.price + " DH";

        const editButton = document.createElement("button");
        editButton.textContent = "Modifier";

        editButton.addEventListener("click", function () {
        startEditPlant(plant.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";

        deleteButton.addEventListener("click", function () {
        if (confirm("Are you sure you want to delete this plant?")) {
            plants = plants.filter(p => p.id !== plant.id);
            displayPlants(plants);
            updateDashboard(plants);
        }
    });

        card.append(
            image,
            name,
            scientificName,
            category,
            exposition,
            quantity,
            price,
            editButton,
            deleteButton
        );
        if (plant.quantity <= 5) {
        const criticalBadge = document.createElement("span");
        criticalBadge.textContent = "Stock critique";
        criticalBadge.classList.add("critical-stock");

        card.appendChild(criticalBadge);
        }
        container.appendChild(card);
    });
}

let editingPlantId = null;

function startEditPlant(id) {
    const plant = plants.find(plant => plant.id === id);

    nameInput.value = plant.name;
    categoryInput.value = plant.category;
    expositionInput.value = plant.exposition;
    quantityInput.value = plant.quantity;
    priceInput.value = plant.price;
    imageInput.value = plant.image || "";
    editingPlantId = id;
    form.querySelector("button[type='submit']").textContent = "Modifier la plante";
}

function updateDashboard(plants) {  
    const totalReferences = plants.length;

    const totalQuantity = plants.reduce((total, plant) => {
        return total + plant.quantity;
    }, 0);

    const inventoryValue = plants.reduce((total, plant) => {
        return total + (plant.quantity * plant.price);
    }, 0);

    document.getElementById("total-references").textContent = totalReferences;
    document.getElementById("total-quantity").textContent = totalQuantity;
    document.getElementById("inventory-value").textContent = inventoryValue + " DH";
}

let plants = [];

async function initDashboard() {
    plants = await loadPlants();
    displayPlants(plants);
    updateDashboard(plants);
}

initDashboard();

nameInput.addEventListener("input", function () {
    const error = document.getElementById("name-error");

    if (!nameRegex.test(nameInput.value.trim())) {
        error.textContent = "Invalid plant name";
    } else {
        error.textContent = "";
    }
});

categoryInput.addEventListener("input", function () {
    const error = document.getElementById("category-error");

    if (categoryInput.value.trim() === "") {
        error.textContent = "Category is required";
    } else {
        error.textContent = "";
    }
});

expositionInput.addEventListener("input", function () {
    const error = document.getElementById("exposition-error");

    if (expositionInput.value.trim() === "") {
        error.textContent = "Exposition is required";
    } else {
        error.textContent = "";
    }
});

quantityInput.addEventListener("input", function () {
    const error = document.getElementById("quantity-error");

    if (!quantityRegex.test(quantityInput.value.trim())) {
        error.textContent = "Quantity must be a positive integer";
    }else {
        error.textContent = "";
    }
});

priceInput.addEventListener("input", function () {
    const error = document.getElementById("price-error");

    if(!priceRegex.test(priceInput.value.trim()) || Number(priceInput.value) <= 0) {
        error.textContent = "Price must be positive";
    }else {
        error.textContent = "";
    }
});

const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
const quantityRegex = /^\d+$/;
const priceRegex = /^\d+(\.\d+)?$/;
const imageRegex =  /^https?:\/\/.+/i;
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const category = categoryInput.value.trim();
    const exposition = expositionInput.value.trim();
    const quantity = quantityInput.value.trim();
    const price = priceInput.value.trim();
    const image = imageInput.value.trim();

    if (!nameRegex.test(name)) {
        alert("Invalid plante nom");
        return;
    }

    if (!category || !exposition) {
        alert("Veillier remplir les champs obligatoire !");
        return;
    }

    if (!quantityRegex.test(quantity)) {
        alert("Quantity doit etre a positive integer");
        return;
    }

    if (!priceRegex.test(price) || Number(price) <= 0) {
        alert("Prix doit etre positive");
        return;
    }

    if (image && !imageRegex.test(image)) {
        alert("Please enter a valid image URL");
        return;
    }

    const newPlant = {
        id: Date.now(),
        name: name,
        category: category,
        exposition: exposition,
        quantity: Number(quantity),
        price: Number(price),
        image: image
    };

    if (editingPlantId !== null) {
    const plant = plants.find(plant => plant.id === editingPlantId);

    plant.name = name;
    plant.category = category;
    plant.exposition = exposition;
    plant.quantity = Number(quantity);
    plant.price = Number(price);
    plant.image = image;

    editingPlantId = null;
    

    }else{

    }

    plants.push(newPlant);
    displayPlants(plants);
    updateDashboard(plants);
    form.reset();
});

