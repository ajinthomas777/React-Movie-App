
// MovieCard component receives props (movies), 
const MovieCard = (movies) => {
  console.log(movies) // Log the props to console for debugging

  return (
    <div className="movie">
      
      {/* Display the year of release */}
      <div>
        <p>{movies.movie.Year}</p>
        { console.log(movies.movie.Year) } // Debug log for movie year
      </div>

      {/* Display the poster. If not available, use placeholder */}
      <div>
        <img 
          src={movies.movie.Poster !== "N/A" 
            ? movies.movie.Poster 
            : "https://via.placeholder.com/400"} 
          alt={movies.movie.Title} 
        />
      </div>

      {/* Display movie type (movie/series) and title */}
      <div>
        <span>{movies.movie.Type}</span>
        <h3>{movies.movie.Title}</h3>
      </div>
    </div>
  );
}

export default MovieCard; 
// Export MovieCard so it can be imported into App.jsx
