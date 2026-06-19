import React, { useState, useEffect } from 'react';
import SearchBar from '../Components/SearchBar/SearchBar';
import MovieCard from '../Components/MovieCard/MovieCard';
import "./Homepage.css";

const Homepage = () => {

  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);

  const searchMovies = async (query) => {
    const response = await fetch(
      `https://www.omdbapi.com/?s=${query}&apikey=14d8ee6`
    );

    const data = await response.json();

    if (data.Search) {
      setMovies(data.Search);
    } else {
      setMovies([]);
    }
  };

  useEffect(() => {
    searchMovies("action"); 
  }, []);

  return (
    <div>
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        searchMovies={() => searchMovies(searchTerm)}
      />

      <div className="movies-container">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
          />
        ))}
      </div>
    </div>
  );
};

export default Homepage;