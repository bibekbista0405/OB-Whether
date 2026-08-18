const apiKey = "b16ede18ce384ed7a0f215735253006";

async function getWeather() {
  const city = document.getElementById('city').value.trim();
  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      alert("City not found");
      throw new Error("City not found");
    }
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    console.error("Error fetching weather data:", error);
  }
}

function displayWeather(data) {
  document.getElementById('location').innerText = `${data.location.name}, ${data.location.country}`;
  document.getElementById('temperature').innerText = `${data.current.temp_c}°C`;
  document.getElementById('description').innerText = data.current.condition.text;
  document.getElementById('humidity').innerText = data.current.humidity;
  document.getElementById('wind').innerText = data.current.wind_kph;
  document.getElementById('icon').src = `https:${data.current.condition.icon}`;

  const card = document.getElementById('weather-card');
  card.style.display = 'flex';
  card.style.animation = 'popup 1s forwards';
}
