import { useState, useEffect } from 'react';
import { MoviesService } from '../api/MoviesService';

export function useMovies() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchMovies = async () => {
            try {
                setLoading(true);
                const { data } = await MoviesService.getMovies();
                setMovies(data.results);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchMovies();

    }, []);


    return { movies, loading, error };
}

export function useMovie(id) {
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const { data } = await MoviesService.getMovieById(id);
                console.log(data);
                setMovie(data);
            } catch (err) {
                console.error(err);
            }
        }
        fetchMovie();

    }, [id]);


    return movie;
}