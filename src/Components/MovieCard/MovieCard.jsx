import React from 'react';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
    return (
        <div className="movie-card">

            <img
                src={
                    movie.Poster !== "N/A"
                        ? movie.Poster
                        : "https://via.placeholder.com/300x450?text=No+Image"
                }
                alt={movie.Title}
            />
            <h2>{movie.Title}</h2>

            <p>{movie.Year}</p>
        </div>
    );
};

export default MovieCard;