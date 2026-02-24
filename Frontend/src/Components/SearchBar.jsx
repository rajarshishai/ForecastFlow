import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center bg-gray-700 rounded-full px-4 py-2">
      <input
        type="text"
        placeholder="Search location..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="bg-transparent text-white placeholder-gray-400 focus:outline-none w-32 sm:w-40 md:w-64"
      />
      <button type="submit" className="ml-2 text-gray-400 hover:text-white">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </button>
    </form>
  );
};

export default SearchBar;