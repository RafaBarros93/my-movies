import styled from 'styled-components';

const HeaderContainer = styled.header`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 40px;
    background: linear-gradient(to right, #141E30, #243B55);
    color: white;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const Logo = styled.div`
    font-size: 1.8rem;
    font-weight: bold;
`;

const NavMenu = styled.nav`
    display: flex;
    gap: 20px;

    a {
        color: white;
        text-decoration: none;
        font-size: 1rem;
        transition: color 0.3s;

        &:hover {
            color: #00bcd4;
        }
    }
`;

export function Header() {
    return (
        <HeaderContainer>
            <Logo>My Movies</Logo>
            <NavMenu>
                <a href="/">Home</a>
                <a href="/about">About</a>
            </NavMenu>
        </HeaderContainer>
    );
}