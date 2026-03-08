import { MovieItem } from "./MovieItem";
import { MoviesListContainer } from '../styles/MoviesListContainer';

function MoviesList({ movies }) {
    return (
        <MoviesListContainer>
            {movies.map((movie) => (
                <MovieItem key={movie.id} movie={movie} />
            ))}
        </MoviesListContainer>
    );
}

export { MoviesList };
