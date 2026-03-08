import styled from 'styled-components';

export const MovieItemContainer = styled.div`
    background-color: #222;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    transition: transform 0.3s, box-shadow 0.3s;

    &:hover {
        transform: scale(1.05);
        box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
    }

    img {
        width: 100%;
        height: auto;
        display: block;
    }

    .movie-info {
        padding: 10px;
        color: white;
        text-align: center;
    }

    .movie-title {
        font-size: 1.2rem;
        font-weight: bold;
        margin: 10px 0;
    }

    .movie-description {
        font-size: 0.9rem;
        color: #aaa;
    }
`;