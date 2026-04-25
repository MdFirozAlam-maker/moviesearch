import React, { useEffect } from 'react'
import { useState } from 'react'
import MovieCard from './MovieCard'


const API_KEY = "aea22b4d";

const MovieSearch = () => {
    const [searchTerm, setSearchTerm] = useState("avengers");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showFavorites, setShowFavorites] = useState(false);
    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem("favorites");
        return saved ? JSON.parse(saved) : [];
    });


    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites))
    },[favorites])

    const fetchMovies = async (query) => {
        if(!query) return;

        try {
            setLoading(true);
            setError(null);

            const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`)
            const data = await res.json();

            if(data.Response === 'True') {
                setMovies(data.Search);
            } else {
                setMovies([]);
                setError(data.Error ||"No movies found")
            }
        } catch(err) {
            setError("Failed to fetch movies",err);
            setMovies([])
        } finally {
            setLoading(false);
        }
    }

    // useEffect(() => {
    //     if(!searchTerm) {
    //         setMovies([]);
    //         setError(null);
    //         return;
    //     }

    //     const timeoutId = setTimeout(() => {
    //         fetchMovies(searchTerm)
    //     },600);
    //     return () => clearTimeout(timeoutId)
    // },[searchTerm])

    const keypress = (e) => {
        if(e.key === "Enter") {
            fetchMovies(searchTerm)
        }
    }

    const handleChange = (e) => {
        setSearchTerm(e.target.value);
    }

    useEffect(() => {
        fetchMovies("avengers")
    },[])


    const handleSearch = () => {
        if(!searchTerm.trim()) return;
        fetchMovies(searchTerm)
    }

    const toggleFavorite = (movie) => {
        setFavorites((prevfavs) => {
            const exist = prevfavs.includes(movie.imdbID);
            if (exist) {
                return prevfavs.filter((id) => id !== movie.imdbID)
            } else {
                return [...prevfavs, movie.imdbID]
            }
        })
    }

   const displayedMovies = showFavorites ? movies.filter(movie => favorites.includes(movie.imdbID)) : movies;

   const toggleShowFavorites = () => {
    setShowFavorites(prev => !prev)
   }

  return (
    <div className='movies-page'>
        <header className='movies-header'>
            <h1>🎬 Movie Explorer</h1>
            <p>Search and browse your favourite movies</p>
        </header>

        <div className='movies-controls'>
            <input
             type="text"
             placeholder='Search movies by title...'
             value={searchTerm}
             onChange={handleChange}
             onKeyDown={keypress}
            />

            <button onClick={handleSearch} className='search-btn'>Search</button>
        </div>

        {loading && <p className='movies-empty'>Loading movies....</p>}

        {!loading && error && (
            <p className='movies-empty'>
                {error} {searchTerm && <strong>{searchTerm}</strong>}
            </p>
        )}

        {!loading && !error && movies.length === 0 && (
            <p className='movies-empty'>No movies found.</p>
        )}

        {!loading && !error && movies.length > 0 && (
            <div className='movies-grid'>
                {displayedMovies.map((movie) => (
                    <MovieCard key={movie.imdbID} movie={movie}
                        isFavorite={favorites.includes(movie.imdbID)}
                        onToggleFavorite={() => toggleFavorite(movie)}
                    />
                ))}
            </div>
        )}

        <button onClick={toggleShowFavorites}>{showFavorites ? "Show All" : "ShowFavorites"}</button>
      
    </div>
  )
}

export default MovieSearch
