// Capitalize first letter
const capitalize = (text = "") => {
    if (!text) {
        return "Unknown";
    }

    return text.charAt(0).toUpperCase() + text.slice(1);
}

// Convert Kelvin to Celsius
const kelvinToCelsius = (temp) => {
    if (temp === undefined || temp === null) {
        return null;
    }

    return (temp - 273.15).toFixed(1);
};

export const formatWeatherData = (data) => {
    if (!data) {
        return null;
    }

    return {
        lat: data.coord?.lat,
        lon: data.coord?.lon,

        city: data.name,
        country: data.sys?.country,

        temperature: kelvinToCelsius(data.main?.temp),
        feelsLike: kelvinToCelsius(data.main?.feels_like),
        lowTemp: kelvinToCelsius(data.main?.temp_min),
        highTemp: kelvinToCelsius(data.main?.temp_max),

        humidity: data.main?.humidity,
        pressure: data.main?.pressure,

        windSpeed: data.wind?.speed,
        windDirection: data.wind?.deg,

        description: capitalize(
            data.weather?.[0]?.description
        ),

        main: data.weather?.[0]?.main,

        icon: data.weather?.[0]?.icon,

        iconUrl: `https://openweathermap.org/img/wn/${data.weather?.[0]?.icon}@2x.png`,

        precipitationProbability:
            data.rain?.["1h"] ||
            data.rain?.["3h"] ||
            0,
    }
}