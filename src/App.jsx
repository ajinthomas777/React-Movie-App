


import { useState, useEffect } from "react"; 
// Import React hooks: useState (for managing state) & useEffect (for side effects)

import MovieCard from "./MovieCard.jsx"; 
// Import the MovieCard component for displaying individual movie details

import SearchIcon from "./assets/search.svg"; 
// Import the search icon image from assets

import "./App.css"; 
// Import the CSS file for styling

// API URL using OMDB with API key from .env file (Vite requires variables to start with VITE_)
const API_URL = `https://www.omdbapi.com?apikey=${import.meta.env.VITE_OMDB_API_KEY}`;

const App = () => {
  // State to hold the search input value
  const [searchTerm, setSearchTerm] = useState("");
  
  // State to hold the list of movies fetched from API
  const [movies, setMovies] = useState([]);

  // Run this function once when component loads (fetch initial movies)
  useEffect(() => {
    searchMovies("Race"); // Load movies with title "Race" initially
  }, []);

  // Function to search movies by title
  const searchMovies = async (title) => {
    const response = await fetch(`${API_URL}&s=${title}`); // Fetch movies from API
    const data = await response.json(); // Convert response to JSON

    setMovies(data.Search); // Store the movie list in state
  };

  return (
    <div className="app">
      <h1>Movie World</h1> {/* Title of the app */}

      {/* Search bar */}
      <div className="search">
        <input
          value={searchTerm} // Controlled input linked to searchTerm state
          onChange={(e) => setSearchTerm(e.target.value)} // Update searchTerm when typing
          placeholder="Search for movies" // Placeholder text
        />
        <img
          src={SearchIcon} // Search icon
          alt="search"
          onClick={() => searchMovies(searchTerm)} // Call API when user clicks icon
        />
      </div>

      {/* Conditional Rendering: Show movies if available, otherwise show "No movies found" */}
      {movies?.length > 0 ? (
        <div className="container">
          {movies.map((movie) => (
            // Pass each movie object to MovieCard component
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>No movies found</h2>
        </div>
      )}
    </div>
  );
};

export default App; 
// Export the App component so it can be used in main.jsx








// State Management (useState)

// searchTerm → stores what the user types into the search bar.
// movies → stores the list of movies fetched from the API.


// Side Effect (useEffect)

// When the app first loads, useEffect runs once.
// It calls searchMovies("Race") so the user sees an initial set of movies instead of a blank screen.

// Fetching Data (fetch + async/await)

// searchMovies(title) makes an API call to OMDB with the entered search term.
// The JSON response is parsed, and the movies state is updated with the results.

// Search Functionality

// The search input is a controlled component (its value comes from searchTerm, updated on every keystroke).
// When the user clicks the search icon, it triggers searchMovies(searchTerm).

// Conditional Rendering

// If movies contains results, they are displayed in a grid using the MovieCard component.
// If not, a message “No movies found” is shown.




// “The app starts by fetching a default movie (‘Race’) using useEffect. 
// When the user types in the search box, the searchTerm state updates, 
// and clicking the search icon triggers a new API call through searchMovies().
//  The response updates the movies state, which triggers a re-render. 
//  Each movie is then passed as props into MovieCard, where details like 
//  title, year, and poster are displayed. The app uses React hooks (useState, useEffect),
//   controlled inputs, and conditional rendering to achieve this flow.”