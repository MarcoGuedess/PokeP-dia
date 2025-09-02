import "../App.css";
import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Pikachu from '../styles/Pikachu.png';
import "../styles/index.css";
import { Link } from 'react-router-dom';

const MenuLogin = ({ children }) => {
  return (
    <>
      {/* NAVBAR CENTRALIZADA */}
      <Navbar expand="lg" className="justify-content-center" id="Nav">
        <Container className="d-flex justify-content-center">
          <Navbar.Brand className="text-center">
            <img className="App-logo" src={Pikachu} width={50} alt="logo" />
            <Link to="/" style={{ textDecoration: 'none', color: '#e8d1a7', marginLeft: '10px' }}>
              PokéTempo
            </Link>
          </Navbar.Brand>
        </Container>
      </Navbar>

      {/* CONTEÚDO */}
      {children}

      {/* FOOTER */}
      <footer className="custom-footer text-center text-lg-start">
        <div className="text-center p-3">
          © 2025 MaG:{" "}
          <a className="footer-link" href="https://gitlab.com/alunos-dfe/projeto.6-portal-de-enderecamento-inteligente" target="_blank" rel="noreferrer">
            PokéPedia
          </a>
        </div>
      </footer>
    </>
  );
};

export default MenuLogin;
