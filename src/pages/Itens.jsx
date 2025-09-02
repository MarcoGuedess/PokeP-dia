import React, { useEffect, useState } from "react";
import '../styles/Itens.css';

function Itens() {
  const [itens, setItens] = useState([]);
  const [berries, setBerries] = useState([]);
  const [filteredItens, setFilteredItens] = useState([]);
  const [filteredBerries, setFilteredBerries] = useState([]);
  const [favorites, setFavorites] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("itens");

  // NOVO: Estado para categorias dinâmicas
  const [categories, setCategories] = useState(["all"]);

  // Filtros
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [berryFlavor, setBerryFlavor] = useState("all");

  const priceRanges = [
    { value: "all", label: "Todos os preços" },
    { value: "free", label: "Gratuito" },
    { value: "cheap", label: "1-100₽" },
    { value: "medium", label: "101-1000₽" },
    { value: "expensive", label: "1000+₽" },
  ];

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [itens, berries, searchTerm, selectedCategory, priceRange, berryFlavor]);

  const fetchData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        fetchCategories(), // NOVO: Buscar categorias primeiro
        fetchItens(),
        fetchBerries(),
      ]);
    } catch (err) {
      setError("Erro ao carregar os dados.");
    } finally {
      setLoading(false);
    }
  };

  // NOVA FUNÇÃO: Buscar categorias da API
  const fetchCategories = async () => {
    try {
      const res = await fetch("https://pokeapi.co/api/v2/item-category?limit=54");
      const json = await res.json();

      const categoryNames = json.results.map((cat) => cat.name);
      setCategories(["all", ...categoryNames]);

      console.log("Categorias carregadas:", categoryNames);
    } catch (err) {
      console.error("Erro ao carregar categorias:", err);
      // Fallback para categorias hardcoded se a API falhar
      setCategories([
        "all",
        "pokeballs",
        "medicine",
        "berries",
        "battle-items",
        "key-items",
      ]);
    }
  };

  const fetchItens = async () => {
    try {
      const res = await fetch("https://pokeapi.co/api/v2/item?limit=250");
      const json = await res.json();

      const detalhes = await Promise.all(
        json.results.map(async (item) => {
          try {
            const resItem = await fetch(item.url);
            const itemData = await resItem.json();

            // DEBUG: Ver estrutura da categoria
            console.log(
              `Item ${itemData.name} - Categoria:`,
              itemData.category
            );

            return {
              ...itemData,
              type: "item",
            };
          } catch (err) {
            return null;
          }
        })
      );

      setItens(detalhes.filter((item) => item !== null));
    } catch (err) {
      console.error("Erro ao carregar itens:", err);
    }
  };

  const fetchBerries = async () => {
    try {
      const res = await fetch("https://pokeapi.co/api/v2/berry?limit=64");
      const json = await res.json();

      const detalhes = await Promise.all(
        json.results.map(async (berry) => {
          try {
            const resBerry = await fetch(berry.url);
            const berryData = await resBerry.json();

            const resItem = await fetch(
              `https://pokeapi.co/api/v2/item/${berry.name}-berry`
            );
            const itemData = await resItem.json();

            return {
              ...berryData,
              sprite: itemData.sprites?.default || null,
              cost: itemData.cost || 0,
              effect:
                itemData.effect_entries?.find((e) => e.language.name === "en")
                  ?.short_effect || "Berry effect",
              type: "berry",
            };
          } catch (err) {
            return null;
          }
        })
      );

      setBerries(detalhes.filter((berry) => berry !== null));
    } catch (err) {
      console.error("Erro ao carregar berries:", err);
    }
  };

  const applyFilters = () => {
    // Filtrar itens com verificação mais robusta
    let filtered = itens.filter((item) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      // MELHORADA: Verificação de categoria mais robusta
      const matchesCategory =
        selectedCategory === "all" ||
        (item.category &&
          item.category.name &&
          item.category.name === selectedCategory);

      const matchesPrice = filterByPrice(item, priceRange);

      // DEBUG: Log para itens que não passam no filtro de categoria
      if (!matchesCategory && selectedCategory !== "all") {
        console.log(
          `Item ${item.name} não passou no filtro. Categoria do item: ${item.category?.name}, Filtro: ${selectedCategory}`
        );
      }

      return matchesSearch && matchesCategory && matchesPrice;
    });
    setFilteredItens(filtered);

    // Filtrar berries
    let filteredBerriesData = berries.filter((berry) => {
      const matchesSearch = berry.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesFlavor =
        berryFlavor === "all" ||
        berry.flavors?.some(
          (f) => f.flavor.name === berryFlavor && f.potency > 0
        );

      return matchesSearch && matchesFlavor;
    });
    setFilteredBerries(filteredBerriesData);
  };

  const filterByPrice = (item, range) => {
    const cost = item.cost || 0;
    switch (range) {
      case "free":
        return cost === 0;
      case "cheap":
        return cost > 0 && cost <= 100;
      case "medium":
        return cost > 100 && cost <= 1000;
      case "expensive":
        return cost > 1000;
      default:
        return true;
    }
  };

  const toggleFavorite = (itemName) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(itemName)) {
      newFavorites.delete(itemName);
    } else {
      newFavorites.add(itemName);
    }
    setFavorites(newFavorites);
  };

  const getEffectText = (item) => {
    if (item.effect_entries && item.effect_entries.length > 0) {
      const englishEffect = item.effect_entries.find(
        (e) => e.language.name === "en"
      );
      return englishEffect?.short_effect || "Sem descrição disponível";
    }
    return "Sem descrição disponível";
  };

  // MELHORADA: Função getCategoryIcon mais completa
  const getCategoryIcon = (category) => {
    if (!category || !category.name) return "📦";

    switch (category.name) {
      case "pokeballs":
        return "⚪";
      case "medicine":
        return "🏥";
      case "berries":
        return "🍓";
      case "battle-items":
        return "⚔️";
      case "key-items":
        return "🔑";
      case "held-items":
        return "💎";
      case "evolution":
        return "🔄";
      case "species-specific":
        return "🎯";
      case "training":
        return "💪";
      case "plates":
        return "🏛️";
      case "collectibles":
        return "🏆";
      case "consumables":
        return "🍯";
      case "event-items":
        return "⭐";
      case "gameplay":
        return "🎮";
      case "plot-advancement":
        return "📜";
      case "unused":
        return "❌";
      case "loot":
        return "💰";
      case "all-mail":
        return "📧";
      case "vitamins":
        return "💊";
      case "healing":
        return "❤️";
      case "pp-recovery":
        return "🔋";
      case "revival":
        return "✨";
      case "status-cures":
        return "🌟";
      case "mulch":
        return "🌱";
      case "special-balls":
        return "🌈";
      case "standard-balls":
        return "⚾";
      case "dex-completion":
        return "📚";
      case "scarves":
        return "🧣";
      case "jewels":
        return "💍";
      case "mega-stones":
        return "💎";
      case "memories":
        return "🧠";
      case "z-crystals":
        return "💠";
      case "species-candies":
        return "🍬";
      case "catching-bonus":
        return "🎯";
      case "dynamax-crystals":
        return "🔮";
      default:
        return "📦";
    }
  };

  // NOVA FUNÇÃO: Formatar nome da categoria para exibição
  const formatCategoryName = (categoryName) => {
    if (categoryName === "all") return "Todas as categorias";

    return categoryName
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="loading-spinner"></div>
          <p className="loading-text">Carregando itens e berries...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-content">
          <p className="error-message">❌ {error}</p>
          <button onClick={fetchData} className="retry-button">
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="main-content">
        {/* Header */}
        <div className="header">
          <h1 className="header-title">
            🎒 Itens & Berries Pokémon
          </h1>
          <p className="header-subtitle">
            Explore todos os itens e berries do mundo Pokémon
          </p>
        </div>

        {/* Tabs */}
        <div className="tabs-container">
          <div className="tabs-wrapper">
            <button
              onClick={() => setActiveTab("itens")}
              className={`tab-button ${activeTab === "itens" ? "active" : "inactive"}`}
            >
              📦 Itens ({filteredItens.length})
            </button>
            <button
              onClick={() => setActiveTab("berries")}
              className={`tab-button ${activeTab === "berries" ? "active" : "inactive"}`}
            >
              🍓 Berries ({filteredBerries.length})
            </button>
          </div>
        </div>

        {/* Filtros */}
        <div className="filters-container">
          <h3 className="filters-title">🔍 Filtros</h3>
          <div className="filters-grid">
            {/* Busca */}
            <div className="filter-group">
              <label>Buscar</label>
              <input
                type="text"
                placeholder="Digite o nome..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="filter-input"
              />
            </div>

            {/* Categoria (apenas para itens) */}
            {activeTab === "itens" && (
              <div className="filter-group">
                <label>Categoria</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="filter-input"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {formatCategoryName(cat)}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Preço (apenas para itens) */}
            {activeTab === "itens" && (
              <div className="filter-group">
                <label>Faixa de Preço</label>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="filter-input"
                >
                  {priceRanges.map((range) => (
                    <option key={range.value} value={range.value}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Sabor (apenas para berries) */}
            {activeTab === "berries" && (
              <div className="filter-group">
                <label>Sabor</label>
                <select
                  value={berryFlavor}
                  onChange={(e) => setBerryFlavor(e.target.value)}
                  className="filter-input"
                >
                  <option value="all">Todos os sabores</option>
                  <option value="spicy">🌶️ Picante</option>
                  <option value="dry">🍂 Seco</option>
                  <option value="sweet">🍯 Doce</option>
                  <option value="bitter">☕ Amargo</option>
                  <option value="sour">🍋 Azedo</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Grid de Cards */}
        <div className="cards-grid">
          {activeTab === "itens" &&
            filteredItens.map((item) => (
              <div key={item.name} className="card">
                {/* Header do Card */}
                <div className="card-header-item">
                  <div className="card-header-content">
                    <div>
                      <h3 className="card-title">
                        {item.name.replace("-", " ")}
                      </h3>
                      <div className="card-category">
                        <span className="card-category-icon">
                          {getCategoryIcon(item.category)}
                        </span>
                        <span>
                          {item.category?.name?.replace("-", " ") ||
                            "Categoria"}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleFavorite(item.name)}
                      className={`favorite-button ${favorites.has(item.name) ? "active" : "inactive"}`}
                    >
                      ❤️
                    </button>
                  </div>
                </div>

                {/* Conteúdo do Card */}
                <div className="card-content">
                  {/* Sprite */}
                  <div className="card-sprite-container">
                    {item.sprites?.default ? (
                      <img
                        src={item.sprites.default}
                        alt={item.name}
                        className="card-sprite"
                      />
                    ) : (
                      <div className="card-sprite-placeholder">📦</div>
                    )}
                  </div>

                  {/* Preço */}
                  <div className="card-price-container">
                    <span className={`card-price ${item.cost === 0 ? "free" : "paid"}`}>
                      {item.cost === 0 ? "Gratuito" : `${item.cost}₽`}
                    </span>
                  </div>

                  {/* Descrição */}
                  <div className="card-description">
                    {getEffectText(item)}
                  </div>
                </div>
              </div>
            ))}

          {activeTab === "berries" &&
            filteredBerries.map((berry) => (
              <div key={berry.name} className="card">
                {/* Header do Card */}
                <div className="card-header-berry">
                  <div className="card-header-content">
                    <div>
                      <h3 className="card-title">
                        {berry.name} Berry
                      </h3>
                      <div className="card-category">
                        <span className="card-category-icon">🍓</span>
                        <span>Firmeza: {berry.firmness?.name}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleFavorite(berry.name)}
                      className={`favorite-button ${favorites.has(berry.name) ? "active" : "inactive"}`}
                    >
                      ❤️
                    </button>
                  </div>
                </div>

                {/* Conteúdo do Card */}
                <div className="card-content">
                  {/* Sprite */}
                  <div className="card-sprite-container">
                    {berry.sprite ? (
                      <img
                        src={berry.sprite}
                        alt={berry.name}
                        className="card-sprite"
                      />
                    ) : (
                      <div className="card-sprite-placeholder">🍓</div>
                    )}
                  </div>

                  {/* Informações da Berry */}
                  <div className="berry-info">
                    <div className="berry-info-row">
                      <span className="berry-info-label">⏰ Crescimento:</span>
                      <span className="berry-info-value">
                        {berry.growth_time}h
                      </span>
                    </div>

                    <div className="berry-info-row">
                      <span className="berry-info-label">📏 Tamanho:</span>
                      <span className="berry-info-value">
                        {berry.size}mm
                      </span>
                    </div>

                    {berry.cost > 0 && (
                      <div className="berry-info-row">
                        <span className="berry-info-label">💰 Preço:</span>
                        <span className="berry-info-value">
                          {berry.cost}₽
                        </span>
                      </div>
                    )}

                    {/* Sabores */}
                    {berry.flavors && berry.flavors.length > 0 && (
                      <div className="berry-flavors">
                        <p className="berry-flavors-label">🍯 Sabores:</p>
                        <div className="berry-flavors-list">
                          {berry.flavors
                            .filter((f) => f.potency > 0)
                            .map((flavor) => (
                              <span
                                key={flavor.flavor.name}
                                className="berry-flavor-tag"
                              >
                                {flavor.flavor.name} ({flavor.potency})
                              </span>
                            ))}
                        </div>
                      </div>
                    )}

                    {/* Efeito */}
                    {berry.effect && (
                      <div className="berry-effect">
                        {berry.effect}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Mensagem quando não há resultados */}
        {((activeTab === "itens" && filteredItens.length === 0) ||
          (activeTab === "berries" && filteredBerries.length === 0)) && (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h3 className="no-results-title">
              Nenhum resultado encontrado
            </h3>
            <p>Tente ajustar os filtros ou termo de busca</p>
          </div>
        )}

        {/* Footer com estatísticas */}
        <div className="stats-footer">
          <div className="stats-grid">
            <div>
              <div className="stats-number">{itens.length}</div>
              <div className="stats-label">Itens Carregados</div>
            </div>
            <div>
              <div className="stats-number">{berries.length}</div>
              <div className="stats-label">Berries Carregadas</div>
            </div>
            <div>
              <div className="stats-number">{favorites.size}</div>
              <div className="stats-label">Favoritos</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Itens;