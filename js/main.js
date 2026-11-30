const button = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");

button.addEventListener("click", function () {
    sidebar.classList.toggle("is-open");
});

fetch("data/plants.json")
    .then(response => response.json())
    .then(data => {
        const plants = data.plants;

        // Calculate dashboard values
        const totalReferences = plants.length;

        const totalQuantity = plants.reduce((total, plant) => {
            return total + plant.quantity;
        }, 0);

        const inventoryValue = plants.reduce((total, plant) => {
            return total + (plant.quantity * plant.price);
        }, 0);

        // Display values in the dashboard
        document.getElementById("total-references").textContent = totalReferences;
        document.getElementById("total-quantity").textContent = totalQuantity;
        document.getElementById("inventory-value").textContent = inventoryValue + " DH";
    })
    .catch(error => {
        console.error("Error loading plants:", error);
    });
