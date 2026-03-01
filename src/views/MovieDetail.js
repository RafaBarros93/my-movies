import { useParams } from "react-router";
import { useMovie } from "../hooks/useMovies";

export const MovieDetail = () => {
    const { id } = useParams();
    const movie = useMovie(id);

    return (
        <>
            <h1>{movie?.title}</h1>

            <article>
                {movie?.overview}
            </article>
        </>
    )
}