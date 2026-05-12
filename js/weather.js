async function getWeather() {
  const btn = document.getElementById('weather-btn');
  btn.textContent = '⏳ Fetching...';
  btn.disabled = true;

  if (!navigator.geolocation) {
    alert('Geolocation is not supported by your browser.');
    btn.textContent = '📍 Get My Weather';
    btn.disabled = false;
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      try {
        // Using Open-Meteo API — free, no key needed
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m&timezone=auto`;
        const response = await fetch(url);
        const data = await response.json();

        const temp = data.current_weather.temperature;
        const wind = data.current_weather.windspeed;
        const code = data.current_weather.weathercode;
        const humidity = data.hourly.relativehumidity_2m[0];

        document.getElementById('w-temp').textContent = temp + '°C';
        document.getElementById('w-humidity').textContent = humidity + '%';
        document.getElementById('w-wind').textContent = wind + ' km/h';
        document.getElementById('w-condition').textContent = getWeatherCondition(code);

        btn.textContent = '✅ Weather Updated';

      } catch (err) {
        alert('Could not fetch weather. Please try again.');
        btn.textContent = '📍 Get My Weather';
        btn.disabled = false;
      }
    },
    (error) => {
      alert('Location access denied. Please allow location to get weather.');
      btn.textContent = '📍 Get My Weather';
      btn.disabled = false;
    }
  );
}

function getWeatherCondition(code) {
  if (code === 0) return 'Clear ☀️';
  if (code <= 3) return 'Cloudy ⛅';
  if (code <= 49) return 'Foggy 🌫️';
  if (code <= 67) return 'Rainy 🌧️';
  if (code <= 77) return 'Snowy ❄️';
  if (code <= 82) return 'Showers 🌦️';
  if (code <= 99) return 'Stormy ⛈️';
  return 'Unknown';
}