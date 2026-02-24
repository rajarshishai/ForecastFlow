import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchWeatherData = async (city) => {
  try {
    const response = await axios.get(`${API_URL}/${city}`);
    console.log("API response:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching weather data:", error);

    if(!navigator.onLine) {
      throw new Error("Network error. Please check your internet connection.");
    }
    throw new Error(
      error.response?.data?.message || "Failed to fetch weather data"
    );
  }
};