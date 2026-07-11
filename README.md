# Weather App ☀️

A modern, responsive weather website built with HTML, CSS, and JavaScript. Get real-time weather information and 5-day forecasts for any location worldwide.

## Features

✨ **Current Weather Display**
- Real-time temperature, humidity, wind speed, pressure, and visibility
- Feels-like temperature calculation
- Weather conditions with emoji icons
- Current date and time

📍 **Location Search**
- Search for weather by city name
- Get your current location weather with one click
- Geolocation support

📅 **5-Day Forecast**
- Daily weather predictions
- High and low temperatures
- Weather condition descriptions

📱 **Responsive Design**
- Works perfectly on desktop, tablet, and mobile
- Beautiful gradient background
- Smooth animations and transitions
- Touch-friendly interface

## How to Use

1. **Open the App**: Open `index.html` in your web browser
2. **Search for a City**: Type a city name in the search box and press Enter or click the search button
3. **Current Location**: Click "Current Location" to get weather for your area (requires location permission)
4. **View Forecast**: Scroll down to see the 5-day forecast

## Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with flexbox and grid
- **JavaScript (ES6+)**: Dynamic functionality and API integration
- **Font Awesome**: Weather and UI icons
- **Open-Meteo API**: Free weather data (no API key required)

## API Used

This app uses the free **Open-Meteo API**:
- Weather data endpoint: `https://api.open-meteo.com/v1/forecast`
- Geocoding endpoint: `https://geocoding-api.open-meteo.com/v1/search`

**Benefits**:
- ✅ No API key required
- ✅ Free and unlimited requests
- ✅ Accurate global weather data
- ✅ Fast response times

## Project Structure

```
.
├── index.html          # Main HTML structure
├── styles.css          # Complete styling
├── app.js             # JavaScript functionality
└── README.md          # This file
```

## Features in Detail

### Weather Display
- Shows current temperature in Celsius
- Displays "feels like" temperature
- Provides 4 key weather metrics: humidity, wind speed, pressure, visibility
- Dynamic weather icons based on conditions

### Search Functionality
- Autocomplete-ready input field
- Real-time city search using geocoding API
- Error handling for invalid searches

### Responsive Layout
- Mobile-first design approach
- Breakpoints for tablets (768px) and phones (480px)
- Adaptive grid layouts

### Visual Design
- Purple gradient background
- White weather cards with shadows
- Smooth animations and hover effects
- Color-coded information cards

## Browser Compatibility

✅ Chrome/Edge (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Installation

1. Clone or download this repository
2. Extract the files to a directory
3. Open `index.html` in your web browser
4. No installation or dependencies required!

## Future Enhancements

🚀 Potential features to add:
- Air quality index (AQI)
- UV index
- Sunrise/sunset times
- Weather alerts
- Multiple city comparison
- Hourly forecast
- Dark mode toggle
- Weather maps
- Historical weather data
- Local storage for favorite cities

## License

Open source - feel free to use and modify!

## Support

If you have any issues or suggestions:
1. Check your internet connection
2. Ensure location services are enabled (for current location)
3. Try searching for a well-known city (e.g., "London", "New York")
4. Clear browser cache and reload the page

---

**Made with ❤️ for weather enthusiasts everywhere** ☁️