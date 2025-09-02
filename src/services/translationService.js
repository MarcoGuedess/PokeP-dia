// Serviço para tradução de termos do Pokémon
class TranslationService {
  // Mapeamento de estatísticas
  statsTranslation = {
    hp: "HP",
    attack: "Ataque",
    defense: "Defesa",
    "special-attack": "Ataque Especial",
    "special-defense": "Defesa Especial",
    speed: "Velocidade",
  };

  // Mapeamento de tipos
  typesTranslation = {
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

  // Mapeamento de cores
  colorsTranslation = {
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

  // Traduzir estatística
  translateStat(stat) {
    return this.statsTranslation[stat] || stat;
  }

  // Traduzir tipo
  translateType(type) {
    return this.typesTranslation[type] || type;
  }

  // Traduzir cor
  translateColor(color) {
    return this.colorsTranslation[color] || color;
  }

  // Capitalizar nome
  capitalizeName(name) {
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  // Limpar texto de formatação especial
  cleanFlavorText(text) {
    return text.replace(/\f/g, " ");
  }

  // Obter URL do ícone do tipo
  getTypeIconUrl(type) {
    return `https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/${type}.svg`;
  }

  // Obter sprite do Pokémon por nome
  getPokemonSpriteUrl(pokemonName, isHighQuality = false) {
    if (isHighQuality) {
      return `https://img.pokemondb.net/sprites/home/normal/${pokemonName}.png`;
    }
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonName}.png`;
  }

  // Formatar altura do Pokémon
  formatHeight(height) {
    return `${height / 10} m`;
  }

  // Formatar peso do Pokémon
  formatWeight(weight) {
    return `${weight / 10} kg`;
  }

  // Obter texto de descrição preferencial (português ou inglês)
  getPreferredFlavorText(flavorTextEntries) {
    const ptEntry = flavorTextEntries?.find(
      (entry) => entry.language.name === "pt"
    );
    const enEntry = flavorTextEntries?.find(
      (entry) => entry.language.name === "en"
    );
    
    const selectedEntry = ptEntry || enEntry;
    return selectedEntry 
      ? this.cleanFlavorText(selectedEntry.flavor_text)
      : "Descrição não disponível";
  }

  // Formatar nome de habilidade
  formatAbilityName(abilityName) {
    return this.capitalizeName(abilityName.replace(/-/g, " "));
  }

  // Formatar nome de versão do jogo
  formatGameVersion(versionName) {
    return this.capitalizeName(versionName);
  }
}

// Exporta uma instância única do serviço
export default new TranslationService();