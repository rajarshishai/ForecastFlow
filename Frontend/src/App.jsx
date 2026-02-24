import React, { useState, useEffect } from 'react';
import { fetchWeatherData } from './API/weatherApi';
import LeftPanel from './Components/LeftPanel';
import SearchBar from './Components/SearchBar';
import Forecast from './Components/Forecast';
import MainWeatherDisplay from './Components/MainWeatherDisplay';

function App() {
  const [location, setLocation] = useState('Kolkata');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch weather data on component mount
  useEffect(() => {
    const getInitialWeather = async () => {
      await handleSearch(location);
    };
    getInitialWeather();
  }, []);

  // Function to handle search
  const handleSearch = async (city) => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchWeatherData(city);
      setWeatherData(data);
      setLocation(data.locationName);
    } catch (err) {
      setError(err.message);
      console.log(err.message);

      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-4 font-sans">
      <div className="w-full max-w-7xl min-h-screen md:min-h-0 md:h-[90vh] bg-gray-800 rounded-3xl shadow-2xl p-6 flex flex-col md:flex-row">
        {/* Left Side Panel */}
        <div className="w-full md:w-1/4 bg-gray-700 rounded-2xl p-6 mb-6 md:mb-0 md:mr-6 flex flex-col justify-between">
          <LeftPanel weatherData={weatherData} location={location} />
        </div>

        {/* Main Weather Display */}
        <div className="w-full md:w-3/4 flex flex-col">
          <header className="flex justify-between items-center mb-6">
            <h2 className="text-sm md:text-lg text-gray-400">{location} ({new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })})</h2>
            <div className="flex items-center space-x-4">
              <SearchBar onSearch={handleSearch} />
            </div>
          </header>

          <main className="grow flex flex-col justify-center items-center relative">
            {loading && <p className="text-xl">Loading weather data...</p>}
            {error && <p className="text-xl text-red-500">{error}</p>}

            {!loading && !error && weatherData && (
              <>
                <MainWeatherDisplay weatherData={weatherData} />
                <hr className="w-full border-gray-700 my-4" />
                <Forecast dailyForecast={weatherData.dailyForecast} />
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App
