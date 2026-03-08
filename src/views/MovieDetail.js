import { useParams } from "react-router";
import { useMovie } from "../hooks/useMovies";
import styled from "styled-components";

const MovieDetailContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
    color: white;

    img {
        width: 300px;
        border-radius: 10px;
        margin-bottom: 20px;
    }

    .details {
        text-align: center;
        max-width: 600px;
    }

    .title {
        font-size: 2rem;
        font-weight: bold;
        margin-bottom: 10px;
    }

    .overview {
        font-size: 1.2rem;
        color: #ccc;
    }
`;

export const MovieDetail = () => {
    const { id } = useParams();
    const movie = useMovie(id);

    return (
        <MovieDetailContainer>
            <img src={`https://image.tmdb.org/t/p/w500${movie?.poster_path}`} alt={movie?.title} />
            <div className="details">
                <div className="title">{movie?.title}</div>
                <div className="overview">{movie?.overview}</div>
            </div>
        </MovieDetailContainer>
    );
};