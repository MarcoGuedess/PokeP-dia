import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import PokemonDetail from "./pages/PokemonDetail";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import PrivateRoute from "./routes/PrivateRoute";
import Menu from "./components/Menu";
import Sobre from "./pages/Sobre";
import Itens from "./pages/Itens";
import "./styles/index.css";
import PokemonBattleGame from "./pages/PokemonBattleGame";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota pública - Login */}
        <Route path="/" element={<Login />} />

        {/* Rota protegida - Itens */}
        <Route
          path="/itens"
          element={
            <PrivateRoute>
              <Menu>
                <Itens />
              </Menu>
            </PrivateRoute>
          }
        />

        {/* Rota protegida - Dashboard */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Menu>
                <Dashboard />
              </Menu>
            </PrivateRoute>
          }
        />

        {/* Rota protegida - Email */}
        <Route
          path="/sobre"
          element={
            <PrivateRoute>
              <Menu>
                <Sobre />
              </Menu>
            </PrivateRoute>
          }
        />

        {/* Rota protegida - Detalhes do Pokémon */}
        <Route
          path="/pokemon/:nomePokemon"
          element={
            <PrivateRoute>
              <Menu>
                <PokemonDetail />
              </Menu>
            </PrivateRoute>
          }
        />

        <Route
          path="/minigame"
          element={
            <PrivateRoute>
              <Menu>
                <PokemonBattleGame />
              </Menu>
            </PrivateRoute>
          }
        />

        {/* Rota 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
