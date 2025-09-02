import "../App.css";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Pikachu from "../styles/Pikachu.png";
import "../styles/index.css";
import { RiLogoutBoxFill } from "react-icons/ri";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import emailjs from '@emailjs/browser';

const Menu = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Configuração do EmailJS
  const EMAIL_SERVICE_ID = 'service_onkr9bv';
  const EMAIL_TEMPLATE_ID = 'template_c4wmkx9';
  const EMAIL_PUBLIC_KEY = '8kvtbEWRcTH_aFHhe';

  // Mapeamento de rotas para nomes amigáveis
  const getPageName = (pathname) => {
    const pageMap = {
      '/dashboard': 'PokeDex',
      '/itens': 'Itens e Berries',
      '/email': 'Sobre',
      '/minigame': 'Minigame'
    };
    return pageMap[pathname] || 'Página Desconhecida';
  };

  // Função para enviar email de auditoria
  const sendAuditEmail = async (pageName, pathname) => {
    try {
      console.log('🚀 Iniciando envio de email...');
      
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const userName = user.name || user.email || 'Usuário não identificado';
      
      const templateParams = {
        user_name: userName,
        page_name: pageName,
        page_url: pathname,
        access_time: new Date().toLocaleString('pt-BR', {
          timeZone: 'America/Sao_Paulo',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        }),
        email: 'victorguedes709@gmail.com'
      };

      console.log('📧 Parâmetros do email:', templateParams);
      console.log('🔧 Configurações:', {
        SERVICE_ID: EMAIL_SERVICE_ID,
        TEMPLATE_ID: EMAIL_TEMPLATE_ID,
        PUBLIC_KEY: EMAIL_PUBLIC_KEY
      });

      const result = await emailjs.send(
        EMAIL_SERVICE_ID,
        EMAIL_TEMPLATE_ID,
        templateParams,
        EMAIL_PUBLIC_KEY
      );

      console.log('✅ Email de auditoria enviado com sucesso!', result);
      console.log('📨 Status:', result.status);
      console.log('📄 Texto:', result.text);
      
    } catch (error) {
      console.error('❌ Erro ao enviar email de auditoria:', error);
      console.error('🔍 Detalhes do erro:', {
        message: error.message,
        status: error.status,
        text: error.text
      });
    }
  };

  // useEffect para monitorar mudanças de rota
  useEffect(() => {
    console.log('🔄 Mudança de rota detectada:', location.pathname);
    
    // Inicializar EmailJS
    try {
      emailjs.init(EMAIL_PUBLIC_KEY);
      console.log('🔑 EmailJS inicializado com sucesso');
    } catch (error) {
      console.error('❌ Erro ao inicializar EmailJS:', error);
    }

    // Enviar email quando houver mudança de rota
    if (location.pathname !== '/') {
      const pageName = getPageName(location.pathname);
      console.log('📍 Página atual:', pageName, 'URL:', location.pathname);
      sendAuditEmail(pageName, location.pathname);
    } else {
      console.log('🏠 Página de login - não enviando email');
    }
  }, [location.pathname]);

  const handleLogout = () => {
    console.log('🚪 Processo de logout iniciado');
    
    // Enviar email de logout antes de sair
    sendAuditEmail('Logout - Saída do Sistema', '/logout');
    
    // Aguardar um pouco para o email ser enviado antes de fazer logout
    setTimeout(() => {
      console.log('🧹 Removendo usuário do localStorage');
      localStorage.removeItem("user");
      navigate("/");
    }, 2000); // Aumentei para 2 segundos para dar mais tempo
  };

  return (
    <>
      {/* NAVBAR */}
      <Navbar expand="lg" className="custom-navbar">
        <Container>
          <Navbar.Brand className="d-flex align-items-center">
            <img src={Pikachu} width={50} alt="logo" className="me-2" />
            <span className="navbar-title">PokéPedia</span>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav.Link as={Link} to="/dashboard">
              <img
                src="https://img.icons8.com/color/512/pokedex.png"
                alt="Pokédex"
                width={24}
                className="me-2"
              />
              PokeDex
            </Nav.Link>

            <Nav.Link as={Link} to="/itens">
              <img
                src="https://img.icons8.com/color/512/backpack.png"
                alt="Itens e Berries"
                width={24}
                className="me-2"
              />
              Itens e Berries
            </Nav.Link>

            <Nav.Link as={Link} to="/sobre">
              <img
                src="https://img.icons8.com/color/512/info.png"
                alt="Sobre"
                width={24}
                className="me-2"
              />
              Sobre
            </Nav.Link>

            <Nav.Link as={Link} to="/minigame">
              <img
                src="https://img.icons8.com/color/512/controller.png"
                alt="Minigame"
                width={24}
                className="me-2"
              />
              Minigame
            </Nav.Link>
            
            <Nav.Link onClick={handleLogout} title="Sair">
              <RiLogoutBoxFill size={20} />
            </Nav.Link>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* CONTEÚDO */}
      {children}

      {/* FOOTER */}
      <footer className="custom-footer text-center text-lg-start">
        <div className="text-center p-3">
          © 2025 MaG:{" "}
          <a
            className="footer-link"
            href="https://gitlab.com/alunos-dfe/projeto.6-portal-de-enderecamento-inteligente"
            target="_blank"
            rel="noreferrer"
          >
            PokéPedia
          </a>
        </div>
      </footer>
    </>
  );
};

export default Menu;