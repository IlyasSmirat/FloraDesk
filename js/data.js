
export async function loadPlants() {
    try {
        const response = await fetch("./plants.json");

        if (!response.ok) {
            throw new Error("Failed to load plants.json");
        }

        const data = await response.json();

        return data.plants;

    } catch (error) {
        console.error("Error loading plants:", error);
        return [];
    }
}