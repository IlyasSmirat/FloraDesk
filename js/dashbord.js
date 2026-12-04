export function updateDashboard(plants) {  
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