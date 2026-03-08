import styled from 'styled-components';

const FooterContainer = styled.footer`
    text-align: center;
    padding: 20px;
    background: #141414;
    color: white;
    font-size: 0.9rem;
    border-top: 1px solid #333;

    a {
        color: #00bcd4;
        text-decoration: none;
        transition: color 0.3s;

        &:hover {
            color: #fff;
        }
    }
`;

export function Footer() {
    return (
        <FooterContainer>
            <p>© 2026 My Movies. All rights reserved.</p>
            <p>
                Made with ❤️ by <a href="https://github.com/">Rafa</a>
            </p>
        </FooterContainer>
    );
}