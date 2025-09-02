import React from "react";
import PokemonSearchForm from "../components/PokemonSearchForm";
import PokemonInfoDisplay from "../components/PokemonInfoDisplay";
import PokemonAccordionSections from "../components/PokemonAccordionSections";
import PokemonComparison from "../components/PokemonComparison";
import LoadingErrorHandler from "../components/LoadingErrorHandler";
import usePokemon from "../hooks/usePokemon";
import usePokemonComparison from "../hooks/usePokemonComparison";
import "../styles/Dashboard.css"

function Dashboard() {
  // Custom hooks para gerenciar estado
  const {
    pokemon,
    data,
    species,
    fraquezas,
    resistencias,
    evolucoes,
    habilidadeEfeitos,
    golpes,
    error,
    loading,
    setPokemon,
    fetchPokemon
  } = usePokemon();

  const {
    comparePokemon,
    compareData,
    compareResult,
    setComparePokemon,
    fetchComparePokemon,
    comparePokemonStats
  } = usePokemonComparison();

  // Handlers
  const handlePokemonSubmit = async (e) => {
    e.preventDefault();
    if (pokemon.trim()) {
      await fetchPokemon(pokemon.trim());
    }
  };

  const handleComparePokemon = async () => {
    if (comparePokemon.trim() && data) {
      try {
        const secondPokemonData = await fetchComparePokemon(comparePokemon.trim());
        
        if (secondPokemonData) {
          comparePokemonStats(data, secondPokemonData);
        }
      } catch (error) {
        console.error("Erro ao buscar Pokémon para comparação:", error);
      }
    } else {
      console.log("Dados insuficientes para comparação", {
        comparePokemon: !!comparePokemon.trim(),
        data: !!data
      });
    }
  };

  // Funções de tradução/formatação
  const traduzirStat = (stat) => {
    const mapa = {
      hp: "HP",
      attack: "Ataque",
      defense: "Defesa",
      "special-attack": "Ataque Especial",
      "special-defense": "Defesa Especial",
      speed: "Velocidade",
    };
    return mapa[stat] || stat;
  };

  const traduzirTipo = (tipo) => {
    const mapa = {
      normal: "Normal",
      fire: "Fogo",
      water: "Água",
      electric: "Elétrico",
      grass: "Grama",
      ice: "Gelo",
      fighting: "Lutador",
      poison: "Veneno",
      ground: "Terra",
      flying: "Voador",
      psychic: "Psíquico",
      bug: "Inseto",
      rock: "Pedra",
      ghost: "Fantasma",
      dragon: "Dragão",
      dark: "Sombrio",
      steel: "Aço",
      fairy: "Fada",
    };
    return mapa[tipo] || tipo;
  };

  const traduzirCor = (cor) => {
    const mapa = {
      black: "Preto",
      blue: "Azul",
      brown: "Marrom",
      gray: "Cinza",
      green: "Verde",
      pink: "Rosa",
      purple: "Roxo",
      red: "Vermelho",
      white: "Branco",
      yellow: "Amarelo",
    };
    return mapa[cor] || cor;
  };

  const capitalizeName = (name) => {
    if (!name || typeof name !== 'string') {
      console.warn('capitalizeName recebeu um valor inválido:', name);
      return 'Nome não disponível';
    }
    
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  const getIconUrl = (type) => {
    return `https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/${type}.svg`;
  };

  return (
    <div className="pokedex-dashboard">
      {/* Background animado */}
      <div className="animated-background">
        <div className="floating-pokeball floating-pokeball-1"></div>
        <div className="floating-pokeball floating-pokeball-2"></div>
        <div className="floating-pokeball floating-pokeball-3"></div>
        <div className="floating-particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className={`particle particle-${i + 1}`}></div>
          ))}
        </div>
      </div>

      {/* Header Premium */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-text">
            <div className="pokeball-icon">
              <div className="pokeball-top"></div>
              <div className="pokeball-bottom"></div>
              <div className="pokeball-center"></div>
            </div>
            <h1 className="main-title">
              <span className="title-gradient">PokéDex</span>
            </h1>
            <p className="subtitle">
              Explore, descubra e compare seus Pokémon favoritos
            </p>
          </div>
        </div>
        <div className="header-decoration"></div>
      </header>

      {/* Container principal */}
      <div className="dashboard-container">
        {/* Seção de busca premium */}
        <section className="search-section">
          <div className="search-card">
            <div className="search-header">
              <h2 className="section-title">
                <span className="search-icon">🔍</span>
                Buscar Pokémon
              </h2>
              <p className="section-description">
                Digite o nome do Pokémon que deseja encontrar
              </p>
            </div>
            
            <div className="search-form-container">
              <PokemonSearchForm
                pokemon={pokemon}
                setPokemon={setPokemon}
                onSubmit={handlePokemonSubmit}
                loading={loading}
              />
            </div>
          </div>
        </section>

        {/* Loading e Error handler */}
        <LoadingErrorHandler
          loading={loading}
          error={error}
          loadingMessage="Carregando dados do Pokémon..."
        />

        {/* Informações do Pokémon */}
        {data && (
          <div className="pokemon-sections">
            {/* Card principal com informações */}
            <section className="info-section">
              <div className="section-card info-card">
                <div className="card-header info-header">
                  <h2 className="card-title">
                    <span className="info-icon">📊</span>
                    Informações do Pokémon
                  </h2>
                </div>
                <div className="card-content">
                  <PokemonInfoDisplay
                    data={data}
                    species={species}
                  />
                </div>
              </div>
            </section>

            {/* Seções do accordion */}
            <section className="details-section">
              <div className="section-card details-card">
                <div className="card-header details-header">
                  <h2 className="card-title">
                    <span className="details-icon">⚡</span>
                    Detalhes Avançados
                  </h2>
                </div>
                <div className="card-content">
                  <PokemonAccordionSections
                    data={data}
                    species={species}
                    habilidadeEfeitos={habilidadeEfeitos}
                    golpes={golpes}
                    evolucoes={evolucoes}
                    fraquezas={fraquezas}
                    resistencias={resistencias}
                    traduzirTipo={traduzirTipo}
                    traduzirStat={traduzirStat}
                    traduzirCor={traduzirCor}
                    capitalizeName={capitalizeName}
                    getIconUrl={getIconUrl}
                  />
                </div>
              </div>
            </section>

            {/* Seção de comparação */}
            <section className="comparison-section">
              <div className="section-card comparison-card">
                <div className="card-header comparison-header">
                  <h2 className="card-title">
                    <span className="comparison-icon">⚔️</span>
                    Comparação de Pokémon
                  </h2>
                </div>
                <div className="card-content">
                  <PokemonComparison
                    data={data}
                    compareData={compareData}
                    comparePokemon={comparePokemon}
                    setComparePokemon={setComparePokemon}
                    onCompare={handleComparePokemon}
                    compareResult={compareResult}
                    traduzirStat={traduzirStat}
                    traduzirTipo={traduzirTipo}
                    capitalizeName={capitalizeName}
                  />
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Estado vazio quando não há dados */}
        {!data && !loading && !error && (
          <section className="empty-state">
            <div className="empty-content">
              <div className="empty-icon">
                <div className="pokeball-empty">
                  <div className="pokeball-empty-top"></div>
                  <div className="pokeball-empty-bottom"></div>
                  <div className="pokeball-empty-center"></div>
                </div>
              </div>
              <h3 className="empty-title">
                Nenhum Pokémon encontrado
              </h3>
              <p className="empty-description">
                Use o campo de busca acima para encontrar um Pokémon e descobrir suas características
              </p>
            </div>
          </section>
        )}
      </div>

      {/* Footer Premium */}
      <footer className="dashboard-footer">
        <div className="footer-content">
          <div className="footer-text">
            <p className="footer-main">
              Pokédex Digital - Dados fornecidos pela PokéAPI
            </p>
            <p className="footer-sub">
              Explore o mundo Pokémon com tecnologia de ponta
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        
      `}</style>
    </div>
  );
}

export default Dashboard;