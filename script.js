async function getWeather() {
    const location = document.getElementById("locationInput").value.trim();
    const errorEl = document.getElementById("error");
    const weatherEl = document.getElementById("weatherResult");

    // Reset UI
    errorEl.classList.add("hidden");
    weatherEl.classList.add("hidden");

    if (!location) {
        errorEl.textContent = "Please enter a location!";
        errorEl.classList.remove("hidden");
        return;
    }

    try {
        const apiKey = "937f3bef128f46e6b8842502260301"; // Your API key
        const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            throw new Error(data.error.message);
        }

        // Populate UI
        document.getElementById("cityName").textContent = `${data.location.name}, ${data.location.country}`;
        document.getElementById("temp").textContent = `🌡 Temperature: ${data.current.temp_c}°C`;
        document.getElementById("condition").textContent = `Condition: ${data.current.condition.text}`;
        document.getElementById("humidity").textContent = `💧 Humidity: ${data.current.humidity}%`;
        document.getElementById("wind").textContent = `🌬 Wind: ${data.current.wind_kph} kph`;

        weatherEl.classList.remove("hidden");

    } catch (err) {
        errorEl.textContent = "Could not fetch weather: " + err.message;
        errorEl.classList.remove("hidden");
    }
}
