import { MovieItemContainer } from '../styles/MovieItemContainer';
import { Link } from 'react-router-dom';

function MovieItem({ movie }) {
    return (
        <MovieItemContainer>
            <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} alt={movie.title} />
            <div className="movie-info">
                <Link to={`/movie/${movie.id}`}><div className="movie-title">{movie.title}</div></Link>
                <div className="movie-description">{movie.overview}</div>
            </div>
        </MovieItemContainer >
    );
}

export { MovieItem };

