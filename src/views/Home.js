import { MoviesList } from "../components/MoviesList";
import { MoviesContainer } from "../styles/MoviesContainer"
import { useMovies } from "../hooks/useMovies";

export const Home = () => {
    const { movies, loading, error } = useMovies();

    return (
        <MoviesContainer>
            <MoviesList movies={movies} loading={loading} error={error} />
        </MoviesContainer>
    )
};
