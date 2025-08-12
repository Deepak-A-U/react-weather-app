import React, { useState, useEffect } from 'react';
import './Weather.css'; // Import the CSS file

function Weather() {
    const [searchInput, setSearchInput] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [query, setQuery] = useState('New Delhi'); // Default city
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);

    // This useEffect handles the autocomplete suggestions
    useEffect(() => {
        if (searchInput.length < 2) {
            setSuggestions([]);
            return;
        }
        // Debounce timer
        const handler = setTimeout(() => {
            const fetchSuggestions = async () => {
                const response = await fetch(`https://api.weatherapi.com/v1/search.json?key=d749cba8baca447286b71553251208&q=${searchInput}`);
                const data = await response.json();
                setSuggestions(data);
            };
            fetchSuggestions();
        }, 300);
        // Cleanup function to cancel the timer
        return () => clearTimeout(handler);
    }, [searchInput]);

    // This useEffect fetches the actual weather data
    useEffect(() => {
        const fetchWeather = async () => {
            if (!query) return;
            setLoading(true);
            const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=d749cba8baca447286b71553251208&q=${query}`);
            const data = await response.json();
            setWeatherData(data);
            setLoading(false);
        };
        fetchWeather();
    }, [query]);

    // Handles clicks on both the search button and suggestions
    const handleSearch = (searchTerm) => {
        setQuery(searchTerm);
        setSearchInput(''); // Clear input to fix bug
        setSuggestions([]);
    };

    return (
        <div className="weather-app">
            <div className="search-box">
                <input
                    type='text'
                    placeholder='Enter a City...'
                    value={searchInput}
                    onChange={(event) => setSearchInput(event.target.value)}
                />
                <button onClick={() => handleSearch(searchInput)}>Search</button>

                {suggestions.length > 0 && (
                    <ul className="suggestions-list">
                        {suggestions.map((city) => (
                            <li key={city.id} onClick={() => handleSearch(city.name)}>
                                {city.name}, {city.country}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="weather-info">
                {loading && <h2>Loading...</h2>}
                {weatherData && weatherData.error && <h2>{weatherData.error.message}</h2>}
                {weatherData && weatherData.current && (
                    <>
                        <h2 className="location">{weatherData.location.name}</h2>
                        <h2 className="temperature">{Math.round(weatherData.current.temp_c)}°</h2>
                        <img className="condition-icon" src={weatherData.current.condition.icon} alt={weatherData.current.condition.text} />
                        <h3 className="condition-text">{weatherData.current.condition.text}</h3>
                    </>
                )}
            </div>
        </div>
    );
}

export default Weather;