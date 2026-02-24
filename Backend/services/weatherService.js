import axios from "axios";

export const getWeatherFromAPI = async (city) => {
    const apiKey = process.env.OPENWEATHER_API_KEY;

    // Geolocation of city
    const geo = await axios.get(
        "https://api.openweathermap.org/geo/1.0/direct",
        {
            params: {
                q: city,
                limit: 1,
                appid: apiKey,
            },
        }
    );

    // If Location not found
    if(!geo.data.length) {
        throw new Error("Location not found");
    }

    // Extracting data from response
    const { lat, lon, name, country } = geo.data[0];

    // Current Weather
    const current = await axios.get(
        `${process.env.BASE_URL}/weather`,
        {
            params: {
                lat,
                lon,
                units: "metric",
                appid: apiKey
            },
        }
    );

    // Forecast 
    const forecast = await axios.get(
        `${process.env.BASE_URL}/forecast`,
        {
            params: {
                lat,
                lon,
                units: "metric",
                appid: apiKey
            },
        }
    );

    return formatWeather(current.data, forecast.data, name, country, lat, lon);
}

// Format weather data function
const formatWeather = (current, forecast, name, country, lat, lon) => {
    const dailyMap = {};

    // Daily forecast
    forecast.list.forEach((item) => {
        const date = item.dt_txt.split(" ")[0];

        // If date not in map
        if(!dailyMap[date]) {
            dailyMap[date] = {
                temps: [],
                wind: [],
                rain: [],
                code: item.weather[0].id,
            };
        }

        // Pushing data
        dailyMap[date].temps.push(item.main.temp);
        dailyMap[date].wind.push(item.wind.speed);
        dailyMap[date].rain.push(item.pop * 100);
    });

    // Daily forecast for next 7 days
    const dailyForecast = Object.keys(dailyMap)
        .slice(0, 7)
        .map((date) => {
            const d = dailyMap[date];

            return {
                date,
                highTemp: Math.max(...d.temps),
                lowTemp: Math.min(...d.temps),
                windSpeed: Math.max(...d.wind),
                precipitationProbability: d.rain.reduce((a, b) => a + b, 0) / d.rain.length, // Average of rain
                weatherCode: d.code,
            };
        });

        return {
            locationName: `${name}, ${country}`,
            temperature: current.main.temp,
            humidity: current.main.humidity,
            windSpeed: current.wind.speed,
            precipitationProbability: forecast.list[0].pop * 100,
            weatherCode: current.weather[0].id,
            highTemp: dailyForecast[0].highTemp,
            lowTemp: dailyForecast[0].lowTemp,
            latitude: lat,
            longitude: lon,
            dailyForecast,
        }
}