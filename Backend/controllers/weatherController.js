import cache from "../utils/cache.js";
import { getWeatherFromAPI } from "../services/weatherService.js";

export const getWeather = async (req, res) => {
    try {
        const city = req.params.city;

        // Check if data is in cache
        const cached = cache.get(city);
        
        // If data is in cache return it
        if(cached) {
            return res.json(cached);
        }

        // Get data from API
        const data = await getWeatherFromAPI(city);

        // Set data in cache
        cache.set(city, data);
        
        res.json(data);
    } catch (error) {
        res.status(500).json({
            message: error.message || "Weather fetch failed",
        });
    }
};