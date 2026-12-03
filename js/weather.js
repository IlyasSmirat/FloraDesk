export async function getCityCoordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json&countryCode=MA`;

    const response = await fetch(url);
    if(!response.ok){
        throw new Error("Failed to fetch data");
    }
    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found");
    }

    return data.results[0];
}


export async function getWeather(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`;

    const response = await fetch(url);
    if(!response.ok){
        throw new Error("Failed to fetch data");
    }
    const data = await response.json();

    return data.current;
}
