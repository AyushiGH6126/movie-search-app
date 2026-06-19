import React from 'react'
import "./SearchBar.css";

const SearchBar = ({ searchTerm, setSearchTerm,searchMovies }) => {
    return (
        <div className='search-bar'>
            <input type="text"
                placeholder="Search for a movie..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)} />

            <button onClick={searchMovies}
            >Search</button>
        </div>

    );
};

export default SearchBar;