const API_BASE = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const currentLocationBtn = document.getElementById('currentLocationBtn');
const cityName = document.getElementById('cityName');
const temp = document.getElementById('temp');
const description = document.getElementById('description');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');
const visibility = document.getElementById('visibility');
const date = document.getElementById('date');
const weatherIcon = document.getElementById('weatherIcon');
const forecastContainer = document.getElementById('forecastContainer');
const alertBox = document.getElementById('alertBox');

const weatherIcons = {
    'clear': 'fas fa-sun',
    'cloudy': 'fas fa-cloud',
    'rainy': 'fas fa-cloud-rain',
    'snowy': 'fas fa-snowflake',
    'stormy': 'fas fa-bolt',
    'foggy': 'fas fa-smog'
};

const wmoCodesMap = {
    0: { desc: 'Clear sky', icon: 'clear' },
    1: { desc: 'Mainly clear', icon: 'clear' },
    2: { desc: 'Partly cloudy', icon: 'cloudy' },
    3: { desc: 'Overcast', icon: 'cloudy' },
    45: { desc: 'Foggy', icon: 'foggy' },
    61: { desc: 'Rain', icon: 'rainy' },
    71: { desc: 'Snow', icon: 'snowy' },
    95: { desc: 'Thunderstorm', icon: 'stormy' }
};

document.addEventListener('DOMContentLoaded', () => {
    loadWeatherByCoordinates(40, 0);
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    currentLocationBtn.addEventListener('click', handleCurrentLocation);
});

async function handleSearch() {
    const query = searchInput.value.trim();
    if (!query) {
        showAlert('Enter a city name', 'error');
        return;
    }

    try {
        const response = await fetch(`${GEOCODING_API}?name=${encodeURIComponent(query)}&count=1&language=en&format=json`);
        const data = await response.json();

        if (!data.results || data.results.length === 0) {
            showAlert('City not found', 'error');
            return;
        }

        const result = data.results[0];
        loadWeatherByCoordinates(result.latitude, result.longitude, `${result.name}, ${result.country}`);
        searchInput.value = '';
    } catch (error) {
        console.error('Search error:', error);
        showAlert('Error searching city', 'error');
    }
}

function handleCurrentLocation() {
    if (!navigator.geolocation) {
        showAlert('Geolocation not supported', 'error');
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            loadWeatherByCoordinates(latitude, longitude);
        },
        (error) => {
            showAlert('Unable to get location', 'error');
        }
    );
}

async function loadWeatherByCoordinates(lat, lon, customCityName = null) {
    try {
        let displayName = customCityName;
        if (!displayName) {
            try {
                const geoResponse = await fetch(`${GEOCODING_API}?latitude=${lat}&longitude=${lon}&count=1&language=en&format=json`);
                const geoData = await geoResponse.json();
                if (geoData.results && geoData.results.length > 0) {
                    const result = geoData.results[0];
                    displayName = `${result.name}, ${result.country}`;
                }
            } catch (e) {
                displayName = `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
            }
        }

        const params = new URLSearchParams({
            latitude: lat,
            longitude: lon,
            current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl,visibility',
            daily: 'weather_code,temperature_2m_max,temperature_2m_min',
            temperature_unit: 'celsius',
            wind_speed_unit: 'kmh',
            timezone: 'auto'
        });

        const response = await fetch(`${API_BASE}?${params}`);
        const data = await response.json();

        updateCurrentWeather(data, displayName);
        updateForecast(data);
        showAlert(`Weather for ${displayName} loaded`, 'success');
    } catch (error) {
        console.error('Weather fetch error:', error);
        showAlert('Error loading weather', 'error');
    }
}

function updateCurrentWeather(data, displayName) {
    const current = data.current;
    const weatherCode = current.weather_code;
    const weatherInfo = wmoCodesMap[weatherCode] || { desc: 'Unknown', icon: 'cloudy' };

    cityName.textContent = displayName;
    temp.textContent = Math.round(current.temperature_2m);
    description.textContent = weatherInfo.desc;
    feelsLike.textContent = `Feels like: ${Math.round(current.apparent_temperature)}°C`;
    humidity.textContent = `${current.relative_humidity_2m}%`;
    windSpeed.textContent = `${Math.round(current.wind_speed_10m)} km/h`;
    pressure.textContent = `${Math.round(current.pressure_msl)} mb`;
    visibility.textContent = `${Math.round(current.visibility / 1000)} km`;

    weatherIcon.className = weatherIcons[weatherInfo.icon] || weatherIcons.cloudy;

    const now = new Date();
    date.textContent = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function updateForecast(data) {
    forecastContainer.innerHTML = '';
    const daily = data.daily;

    for (let i = 1; i < Math.min(6, daily.time.length); i++) {
        const forecastDate = new Date(daily.time[i]);
        const weatherCode = daily.weather_code[i];
        const weatherInfo = wmoCodesMap[weatherCode] || { desc: 'Unknown', icon: 'cloudy' };
        const maxTemp = Math.round(daily.temperature_2m_max[i]);
        const minTemp = Math.round(daily.temperature_2m_min[i]);

        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="day">${forecastDate.toLocaleDateString('en-US', { weekday: 'short' })}</div>
            <div class="icon">
                <i class="${weatherIcons[weatherInfo.icon] || weatherIcons.cloudy}"></i>
            </div>
            <div class="temp">${maxTemp}°</div>
            <div class="temp-range">${minTemp}° / ${maxTemp}°</div>
            <div class="description">${weatherInfo.desc}</div>
        `;
        forecastContainer.appendChild(card);
    }
}

function showAlert(message, type) {
    alertBox.textContent = message;
    alertBox.className = `alert-box ${type}`;
    
    setTimeout(() => {
        alertBox.classList.add('hidden');
    }, 4000);
}