import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div style={{
      textAlign: "center",
      padding: "10px",
      color: "white",
      backgroundColor: "#dc3545",
      height: "50vh",
    }}>
      <h1>404 - Página não encontrada</h1>
      <p>Grupo MaG - Essa página não existe.</p>
      <Link to="/" style={{ color: "#fff", textDecoration: "underline" }}>
        Ir para página de Login 
      </Link>
    </div>
  );
}

export default NotFound;