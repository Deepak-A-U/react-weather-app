# React Weather App

A responsive, modern weather application built with React that provides real-time weather data for cities around the world. The app features a dynamic UI, an autocomplete search functionality, and error handling.

<img width="1918" height="928" alt="image" src="https://github.com/user-attachments/assets/d20b3821-a9be-4565-af7a-3937ac8f114e" />

## About The Project

This project was built as a hands-on learning exercise to master fundamental and advanced concepts in React. It started as a simple component to display static data and evolved into a fully interactive, API-driven application. The primary goal was to understand state management, side effects, and asynchronous operations in a real-world scenario.

## Key Features

- **Real-Time Weather Data:** Fetches and displays current weather, including temperature, condition, and location from the [WeatherAPI](https://www.weatherapi.com/).
- **Autocomplete City Search:** As you type, a list of suggested cities appears, preventing guesswork and improving user experience.
- **Debounced API Requests:** Search suggestions are only fetched after the user pauses typing, preventing excessive API calls and optimizing performance.
- **Dynamic UI:** The interface provides clear feedback for loading states and handles potential errors gracefully if a city is not found.

## What I Learned

This project was a deep dive into the core mechanics of React. Here are the key takeaways:

- **State and Lifecycle Management:** Gained a strong understanding of the `useState` hook for managing component state (like user input and API responses) and the `useEffect` hook for handling side effects.
- **Asynchronous Operations:** Mastered fetching data from a third-party REST API asynchronously using `async/await`.
- **Conditional Rendering:** Learned to build a dynamic UI that renders different components for loading, error, and success states, preventing crashes and improving UX.
- **Controlled Components:** Implemented interactive forms by creating controlled components where the input's value is driven by React state.
- **Advanced Hook Patterns:** Successfully implemented debouncing within a `useEffect` hook by using `setTimeout` and its `cleanup` function (`clearTimeout`) to create an efficient autocomplete feature.

## Technologies Used

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [WeatherAPI.com](https://www.weatherapi.com/)

