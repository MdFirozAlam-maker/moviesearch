import React from 'react'

const MovieCard = ({ movie, isFavorite, onToggleFavorite }) => {
    
  return (
    <div className='movie-card'>
        <div className='movie-poster-wrap'>
            <img src={movie.Poster} alt={movie.Title} />
        </div>

        <div className='movie-info'>
            <h3 className='movie-title'>{movie.title}</h3>
            <p className='movie-meta'>
                {movie.Year} • {movie.Type}
            </p>

            <p className='movie-rating'>⭐ {movie.rating}</p>
            <div className="movie-card-footer">
            <button className='movie-btn'>View Details</button>
            <button
              className={`fav-btn ${isFavorite ? "active" : ""}`}
              onClick={onToggleFavorite}
            > {isFavorite ? "♥ Saved" : "♡ Favorite"}

            </button>

            </div>
        </div>
      
    </div>
  )
}

export default MovieCard
