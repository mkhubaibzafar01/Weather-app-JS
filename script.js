const cityInput = document.getElementById('city-input');
const btn = document.getElementById('search-btn');
const msg = document.getElementById('msg-box');
const result = document.getElementById('weather-result');
const cityName = document.getElementById('city-name');
const temperature = document.getElementById('temperature');
const humidity = document.getElementById('humidity');
const speed = document.getElementById('wind-speed');
const condition = document.getElementById('condition');

btn.addEventListener('click', async () => {
    let searchedCity = cityInput.value.trim();

    if (searchedCity === "") {
        console.log('please enter city name');
        return;
    }

    msg.innerHTML = `<p>Loading....</p>`;
    result.style.display = 'none';

    try {
        let geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${searchedCity}&count=1&language=en&format=json`;
        let geoResponse = await fetch(geoUrl);
        let geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            msg.innerHTML = `<p style="color: red;">City not found! Try again.</p>`;
            return;
        }

        let lat = geoData.results[0].latitude;
        let lon = geoData.results[0].longitude;
        let correctCityName = geoData.results[0].name;

        let weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;
        let response = await fetch(weatherUrl);
        let data = await response.json();

        msg.innerHTML = "";
        result.style.display = 'block';

        cityName.innerHTML = correctCityName;
        temperature.innerText = `Temperature: ${data.current.temperature_2m}°C`;
        humidity.innerText = `Humidity: ${data.current.relative_humidity_2m}%`;
        speed.innerText = `Speed: ${data.current.wind_speed_10m} km/h`;

        let weatherCode = data.current.weather_code;
        let weatherText = "Clear";

        if (weatherCode === 0) {
            weatherText = "Sunny / Clear";
        } else if (weatherCode >= 1 && weatherCode <= 3) {
            weatherText = "Partly Cloudy";
        } else if (weatherCode >= 45 && weatherCode <= 48) {
            weatherText = "Foggy";
        } else if (weatherCode >= 51 && weatherCode <= 67) {
            weatherText = "Rainy";
        } else if (weatherCode >= 71 && weatherCode <= 77) {
            weatherText = "Snowy";
        } else if (weatherCode >= 95 && weatherCode <= 99) {
            weatherText = "Thunderstorm";
        }

        condition.innerText = `Condition: ${weatherText}`;

    } catch (error) {
        console.error(error);
        msg.innerHTML = `<p style="color: red;">Something went wrong!</p>`;
    }
});

cityInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        btn.click();
    }
});