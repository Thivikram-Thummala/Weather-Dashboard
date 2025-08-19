    const API_URL = 'https://api.openweathermap.org/data/2.5/weather';
    const API_KEY = '69831bd66ef43a4cd34a9a31ca000535';

    const elements = {
        cityInput: document.getElementById('cityInput'),
        searchBtn: document.getElementById('searchBtn'),
        loading: document.getElementById('loading'),
        error: document.getElementById('error'),
        weatherContent: document.getElementById('weatherContent'),
        
        // Main weather display
        cityName: document.getElementById('cityName'),
        weatherDescription: document.getElementById('weatherDescription'),
        weatherIcon: document.getElementById('weatherIcon'),
        temperature: document.getElementById('temperature'),
        feelsLike: document.getElementById('feelsLike'),
        humidity: document.getElementById('humidity'),
        windSpeed: document.getElementById('windSpeed'),
        
        // Detailed information
        tempCurrent: document.getElementById('tempCurrent'),
        tempFeels: document.getElementById('tempFeels'),
        tempMin: document.getElementById('tempMin'),
        tempMax: document.getElementById('tempMax'),
        pressure: document.getElementById('pressure'),
        humidityDetail: document.getElementById('humidityDetail'),
        visibility: document.getElementById('visibility'),
        seaLevel: document.getElementById('seaLevel'),
        windSpeedDetail: document.getElementById('windSpeedDetail'),
        windDirection: document.getElementById('windDirection'),
        windGust: document.getElementById('windGust'),
        sunrise: document.getElementById('sunrise'),
        sunset: document.getElementById('sunset'),
        daylight: document.getElementById('daylight'),
        country: document.getElementById('country'),
        coordinates: document.getElementById('coordinates'),
        timezone: document.getElementById('timezone'),
        cloudiness: document.getElementById('cloudiness'),
        weatherId: document.getElementById('weatherId'),
        lastUpdated: document.getElementById('lastUpdated')
    };

    function showLoading() {
        elements.loading.classList.remove('hidden');
        elements.error.classList.add('hidden');
        elements.weatherContent.classList.add('hidden');
    }

    function showError() {
        elements.loading.classList.add('hidden');
        elements.error.classList.remove('hidden');
        elements.weatherContent.classList.add('hidden');
    }

    function showWeather() {
        elements.loading.classList.add('hidden');
        elements.error.classList.add('hidden');
        elements.weatherContent.classList.remove('hidden');
    }

    function formatTime(timestamp, timezoneOffset) {
        const date = new Date((timestamp + timezoneOffset) * 1000);
        return date.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            timeZone: 'UTC'
        });
    }

    function getWindDirection(degrees) {
        const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
        return directions[Math.round(degrees / 22.5) % 16];
    }

    function calculateDaylight(sunrise, sunset) {
        const daylightSeconds = sunset - sunrise;
        const hours = Math.floor(daylightSeconds / 3600);
        const minutes = Math.floor((daylightSeconds % 3600) / 60);
        return `${hours}h ${minutes}m`;
    }

    function updateWeatherDisplay(data) {
        // Main weather display
        elements.cityName.textContent = `${data.name}, ${data.sys.country}`;
        elements.weatherDescription.textContent = data.weather[0].description;
        elements.weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        elements.temperature.textContent = Math.round(data.main.temp);
        elements.feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
        elements.humidity.textContent = `${data.main.humidity}%`;
        elements.windSpeed.textContent = `${data.wind.speed} m/s`;

        // Temperature details
        elements.tempCurrent.textContent = `${Math.round(data.main.temp)}°C`;
        elements.tempFeels.textContent = `${Math.round(data.main.feels_like)}°C`;
        elements.tempMin.textContent = `${Math.round(data.main.temp_min)}°C`;
        elements.tempMax.textContent = `${Math.round(data.main.temp_max)}°C`;

        // Atmospheric conditions
        elements.pressure.textContent = `${data.main.pressure} hPa`;
        elements.humidityDetail.textContent = `${data.main.humidity}%`;
        elements.visibility.textContent = data.visibility ? `${(data.visibility / 1000).toFixed(1)} km` : 'N/A';
        elements.seaLevel.textContent = data.main.sea_level ? `${data.main.sea_level} hPa` : 'N/A';

        // Wind information
        elements.windSpeedDetail.textContent = `${data.wind.speed} m/s`;
        elements.windDirection.textContent = data.wind.deg ? `${data.wind.deg}° (${getWindDirection(data.wind.deg)})` : 'N/A';
        elements.windGust.textContent = data.wind.gust ? `${data.wind.gust} m/s` : 'N/A';

        // Sun information
        elements.sunrise.textContent = formatTime(data.sys.sunrise, data.timezone);
        elements.sunset.textContent = formatTime(data.sys.sunset, data.timezone);
        elements.daylight.textContent = calculateDaylight(data.sys.sunrise, data.sys.sunset);

        // Location information
        elements.country.textContent = data.sys.country;
        elements.coordinates.textContent = `${data.coord.lat.toFixed(2)}, ${data.coord.lon.toFixed(2)}`;
        elements.timezone.textContent = `UTC${data.timezone >= 0 ? '+' : ''}${data.timezone / 3600}`;

        // Additional details
        elements.cloudiness.textContent = `${data.clouds.all}%`;
        elements.weatherId.textContent = data.weather[0].id;
        elements.lastUpdated.textContent = new Date().toLocaleString();

        showWeather();
    }

    async function fetchWeather(city) {
        showLoading();
        
        try {
            const response = await fetch(`${API_URL}?q=${encodeURIComponent(city)}&units=metric&APPID=${API_KEY}`);
            
            if (!response.ok) {
                throw new Error('Weather data not found');
            }
            
            const data = await response.json();
            updateWeatherDisplay(data);
        } catch (error) {
            console.error('Error fetching weather:', error);
            showError();
        }
    }

    // Search button
    elements.searchBtn.addEventListener('click', () => {
        const city = elements.cityInput.value.trim();
        if (city) {
            fetchWeather(city);
        }
    });

    elements.cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const city = elements.cityInput.value.trim();
            if (city) {
                fetchWeather(city);
            }
        }
    });


    // Load default weather on page load
    fetchWeather('London,UK');
    