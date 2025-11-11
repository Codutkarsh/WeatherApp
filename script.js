const apiKey = "b554d9570b2c090d81ea30bfbd6338da";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");

searchBtn.addEventListener("click", async () => {
    const city = cityInput.value.trim();
    if (city === "") {
        weatherInfo.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }
      try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await response.json();

    if (data.cod === "404") {
      weatherInfo.innerHTML = `<p>City not found. Please try again.</p>`;
    } else {
      const { name, main, weather } = data;
      weatherInfo.innerHTML = `
        <h2>${name}</h2>
        <p>${weather[0].description}</p>
        <p>🌡️ Temperature: ${main.temp} °C</p>
        <p>💧 Humidity: ${main.humidity}%</p>
      `;
    }
  } catch (error) {
    weatherInfo.innerHTML = "<p>Error fetching data. Try again later.</p>";
  }
});