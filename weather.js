// Weather box on the front page. Data: Open-Meteo.com (free, no key, CC BY 4.0)
const weatherBox = document.getElementById('weather');
const weatherPlaces = ['Beşiktaş', 'Beyoğlu', 'Kadıköy'];
const weatherUrl = 'https://api.open-meteo.com/v1/forecast'
    + '?latitude=41.043,41.037,40.99&longitude=29.006,28.977,29.027'
    + '&current=temperature_2m,weather_code,wind_speed_10m'
    + '&daily=weather_code,temperature_2m_max,temperature_2m_min'
    + '&timezone=Europe%2FIstanbul&forecast_days=4';

// Small drawings for the weather, one line thick like the marks on a printed chart
const cloud = '<path d="M12 33h22a8 8 0 0 0 1-16 12 12 0 0 0-23-1 8.5 8.5 0 0 0 0 17z"/>';
const weatherIcons = {
    sun: '<circle cx="24" cy="24" r="9"/><path d="M24 4v7M24 37v7M4 24h7M37 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5"/>',
    partly: '<path d="M30 4v5M43 9l-4 4M44 22h-4M20 8l3 4M23 13a9 9 0 0 1 15 9"/>' + '<g transform="translate(-3 7)">' + cloud + '</g>',
    cloud: cloud,
    fog: '<path d="M6 14h36M10 21h28M6 28h36M12 35h24"/>',
    rain: cloud + '<path d="M16 38l-3 7M25 38l-3 7M34 38l-3 7"/>',
    snow: cloud + '<path d="M15 38v6M12 41h6M32 38v6M29 41h6M24 41v6M21 44h6"/>',
    storm: cloud + '<path d="M25 33l-5 7h6l-4 7"/>'
};

// WMO weather codes: https://open-meteo.com/en/docs
function describeWeather(code) {
    if (code === 0) return ['Clear', 'sun'];
    if (code <= 2) return ['Partly cloudy', 'partly'];
    if (code === 3) return ['Overcast', 'cloud'];
    if (code <= 48) return ['Fog', 'fog'];
    if (code <= 57) return ['Drizzle', 'rain'];
    if (code <= 67) return ['Rain', 'rain'];
    if (code <= 77) return ['Snow', 'snow'];
    if (code <= 82) return ['Showers', 'rain'];
    if (code <= 86) return ['Snow showers', 'snow'];
    return ['Thunderstorm', 'storm'];
}

function weatherIcon(name) {
    return '<svg viewBox="0 0 48 48" aria-hidden="true">' + weatherIcons[name] + '</svg>';
}

function degrees(value) {
    return String(Math.round(value)).replace('-', '−').replace(/^−0$/, '0') + '°';
}

function showWeather(data) {
    const clubs = ['bjk', 'gs', 'fb'];
    const html = data.map((place, index) => {
        const [text, icon] = describeWeather(place.current.weather_code);
        const days = place.daily.time.slice(1, 4).map((date, i) => {
            const [dayText, dayIcon] = describeWeather(place.daily.weather_code[i + 1]);
            const day = new Date(date + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short' });
            return `<li title="${dayText}"><b>${day}</b>${weatherIcon(dayIcon)}<span class="visually-hidden">${dayText}</span>${degrees(place.daily.temperature_2m_max[i + 1])} / ${degrees(place.daily.temperature_2m_min[i + 1])}</li>`;
        }).join('');
        return `<article class="${clubs[index]}">
            <h3>${weatherPlaces[index]}</h3>
            <p class="weather-now">${weatherIcon(icon)}<strong>${degrees(place.current.temperature_2m)}</strong></p>
            <p><b>${text}</b><br>High ${degrees(place.daily.temperature_2m_max[0])}, low ${degrees(place.daily.temperature_2m_min[0])}<br>Wind ${Math.round(place.current.wind_speed_10m)} km/h</p>
            <ul>${days}</ul>
        </article>`;
    }).join('');
    const time = data[0].current.time.slice(11, 16);
    weatherBox.innerHTML = html;
    document.getElementById('weather-note').innerHTML = 'Istanbul time ' + time + '. Weather data by <a class="text-link" href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo.com</a>.';
}

async function loadWeather() {
    // A forecast younger than 30 minutes is used again, so the service gets few requests
    try {
        const saved = JSON.parse(sessionStorage.getItem('weather'));
        if (saved && Date.now() - saved.time < 30 * 60 * 1000) {
            showWeather(saved.data);
            return;
        }
    } catch (error) { /* no saved forecast */ }
    try {
        const response = await fetch(weatherUrl, { signal: AbortSignal.timeout(8000), referrerPolicy: 'no-referrer' });
        if (!response.ok) throw new Error('Weather service: ' + response.status);
        const data = await response.json();
        showWeather(data);
        try { sessionStorage.setItem('weather', JSON.stringify({ time: Date.now(), data })); } catch (error) { /* storage is off */ }
    } catch (error) {
        weatherBox.innerHTML = '<p class="weather-missing">The weather did not reach the press in time. Check your connection, or try again later.</p>';
    }
}
loadWeather();
