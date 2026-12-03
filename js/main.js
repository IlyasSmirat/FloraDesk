import { loadPlants } from "./data.js";
import { updateDashboard } from "./dashbord.js";
import {
    nameRegex,
    quantityRegex,
    priceRegex,
    imageRegex
} from "./validation.js";
import { getCityCoordinates, getWeather } from "./weather.js";

const button = document.getElementById("menu-toggle");
const sidebar = document.querySelector(".sidebar-nav");
const form = document.getElementById("plant-form");
const nameInput = document.getElementById("plant-name");
const categoryInput = document.getElementById("plant-category");
const expositionInput = document.getElementById("plant-exposition");
const quantityInput = document.getElementById("plant-quantity");
const priceInput = document.getElementById("plant-price");
const imageInput = document.getElementById("plant-image");
const cityInput = document.getElementById("city-input");
const weatherButton = document.getElementById("weather-button");
const weatherLoading = document.getElementById("weather-loading");
const weatherError = document.getElementById("weather-error");
const weatherCity = document.getElementById("weather-city");
const temperature = document.getElementById("temperature");
const windSpeed = document.getElementById("wind-speed");
const precipitation = document.getElementById("precipitation");
const weatherAdvice = document.getElementById("weather-advice");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-plants");

button.addEventListener("click", function () {
    sidebar.classList.toggle("is-open");
});

function displayPlants(plants) {
    const container = document.getElementById("plants-container");

    container.textContent = "";
    if(plants.length === 0){
        const message = document.createElement("p");
        message.textContent = "No plants found.";
        container.appendChild(message);
        return;
    }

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

let plants = [];
let allPlants = [];

async function initDashboard() {
    plants = await loadPlants();
    allPlants = [...plants];

    displayCategories();

    displayPlants(plants);
    updateDashboard(plants);
}

function displayCategories() {
    const categories = [...new Set(allPlants.map(plant => plant.category))];

    categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;

        categoryFilter.appendChild(option);
    });
}

initDashboard();

categoryFilter.addEventListener("change", function () {
    const selectedCategory = categoryFilter.value;

    const filteredPlants = allPlants.filter(plant =>
        selectedCategory === "all" || plant.category === selectedCategory
    );

    displayPlants(filteredPlants);
});

sortSelect.addEventListener("change", function () {
    const sortValue = sortSelect.value;

    const sortedPlants = [...allPlants];

    if (sortValue === "name-asc") {
        sortedPlants.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortValue === "name-desc") {
        sortedPlants.sort((a, b) => b.name.localeCompare(a.name));
    }

    if (sortValue === "price-asc") {
        sortedPlants.sort((a, b) => a.price - b.price);
    }

    if (sortValue === "price-desc") {
        sortedPlants.sort((a, b) => b.price - a.price);
    }

    if (sortValue === "quantity-asc") {
    sortedPlants.sort((a, b) => a.quantity - b.quantity);
    }

    if (sortValue === "quantity-desc") {
        sortedPlants.sort((a, b) => b.quantity - a.quantity);
    }

    displayPlants(sortedPlants);
});

searchInput.addEventListener("input", function () {
    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredPlants = allPlants.filter(plant =>
        plant.name.toLowerCase().includes(searchValue) ||
        (plant.scientificName || "").toLowerCase().includes(searchValue)
    );

    displayPlants(filteredPlants);
});

weatherButton.addEventListener("click", async function () {
    const city = cityInput.value.trim();

    if (city === "") {
        weatherError.textContent = "Please enter a city";
        return;
    }
    weatherError.textContent = "";
    weatherLoading.textContent = "Loading weather...";

    try {
        const cityData = await getCityCoordinates(city);
        const weatherData = await getWeather(
            cityData.latitude,
            cityData.longitude
        );
        weatherCity.textContent = cityData.name;
        temperature.textContent = weatherData.temperature_2m;
        windSpeed.textContent = weatherData.wind_speed_10m;
        precipitation.textContent = weatherData.precipitation;
        if(weatherData.precipitation > 0){
            weatherAdvice.textContent = "Rain is expected. Reduce watering for your plants.";
        }else{
            weatherAdvice.textContent = "No rain detected. Check your plants' soil before watering.";
        }

    } catch (error) {
        weatherError.textContent = error.message;
    } finally {
        weatherLoading.textContent = "";
    }
});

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
    }

    plants.push(newPlant);
    displayPlants(plants);
    updateDashboard(plants);
    form.reset();
});

