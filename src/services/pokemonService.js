import axios from "axios";

// Configuração base da API
const POKEMON_API_BASE = "https://pokeapi.co/api/v2";

class PokemonService {
  // Buscar dados básicos do Pokémon
  async fetchPokemonData(pokemonName) {
    try {
      const response = await axios.get(
        `${POKEMON_API_BASE}/pokemon/${pokemonName.toLowerCase()}`
      );
      return response.data;
    } catch (error) {
      throw new Error("Pokémon não encontrado");
    }
  }

  // Buscar dados da espécie
  async fetchSpeciesData(speciesUrl) {
    try {
      const response = await axios.get(speciesUrl);
      return response.data;
    } catch (error) {
      throw new Error("Dados da espécie não encontrados");
    }
  }

  // Buscar fraquezas baseadas nos tipos
  async fetchWeaknesses(pokemonData) {
    try {
      const typeUrls = pokemonData.types.map((t) => t.type.url);
      const weaknessesSet = new Set();

      for (const url of typeUrls) {
        const typeRes = await axios.get(url);
        const typeData = typeRes.data;

        typeData.damage_relations.double_damage_from.forEach((weakness) => {
          weaknessesSet.add(weakness.name);
        });
      }

      return Array.from(weaknessesSet);
    } catch (error) {
      console.error("Erro ao buscar fraquezas:", error);
      return [];
    }
  }

  // Buscar vantagens baseadas nos tipos
  async fetchAdvantages(pokemonData) {
    try {
      const typeUrls = pokemonData.types.map((t) => t.type.url);
      const advantagesSet = new Set();

      for (const url of typeUrls) {
        const typeRes = await axios.get(url);
        const typeData = typeRes.data;

        typeData.damage_relations.double_damage_to.forEach((advantage) => {
          advantagesSet.add(advantage.name);
        });
      }

      return Array.from(advantagesSet);
    } catch (error) {
      console.error("Erro ao buscar vantagens:", error);
      return [];
    }
  }

  // Buscar cadeia evolutiva
  async fetchEvolutions(speciesData) {
    try {
      const evolutionRes = await axios.get(speciesData.evolution_chain.url);
      const evolutionData = evolutionRes.data;

      const evolutionNames = [];

      const extractEvolutions = (chain) => {
        evolutionNames.push(chain.species.name);
        if (chain.evolves_to && chain.evolves_to.length > 0) {
          chain.evolves_to.forEach((evolution) => {
            extractEvolutions(evolution);
          });
        }
      };

      extractEvolutions(evolutionData.chain);
      return evolutionNames;
    } catch (error) {
      console.error("Erro ao buscar evoluções:", error);
      return [];
    }
  }

  // Buscar efeitos das habilidades
  async fetchAbilityEffects(abilities) {
    try {
      const effects = {};

      for (const abilityObj of abilities) {
        const abilityRes = await axios.get(abilityObj.ability.url);
        const abilityData = abilityRes.data;

        const effect = abilityData.effect_entries.find(
          (entry) => entry.language.name === "en"
        );
        
        const abilityName = this.capitalizeName(
          abilityObj.ability.name.replace(/-/g, " ")
        );
        
        effects[abilityName] = effect 
          ? effect.short_effect 
          : "Efeito não disponível";
      }

      return effects;
    } catch (error) {
      console.error("Erro ao buscar efeitos das habilidades:", error);
      return {};
    }
  }

  // Buscar golpes (limitando para performance)
  async fetchMoves(moves, limit = 10) {
    try {
      const movesData = [];
      const limitedMoves = moves.slice(0, limit);

      for (const moveObj of limitedMoves) {
        const moveRes = await axios.get(moveObj.move.url);
        const moveData = moveRes.data;

        const flavorText = moveData.flavor_text_entries.find(
          (entry) => entry.language.name === "en"
        );

        movesData.push({
          nome: moveData.name,
          tipo: moveData.type.name,
          power: moveData.power,
          accuracy: moveData.accuracy,
          pp: moveData.pp,
          descricao: flavorText
            ? flavorText.flavor_text
            : "Descrição não disponível",
        });
      }

      return movesData;
    } catch (error) {
      console.error("Erro ao buscar golpes:", error);
      return [];
    }
  }

  // Buscar todos os dados do Pokémon de uma vez
  async fetchCompletePokemonData(pokemonName) {
    try {
      // Busca dados básicos
      const pokemonData = await this.fetchPokemonData(pokemonName);
      
      // Busca dados da espécie
      const speciesData = await this.fetchSpeciesData(pokemonData.species.url);

      // Busca dados adicionais em paralelo
      const [
        weaknesses,
        advantages,
        evolutions,
        abilityEffects,
        moves
      ] = await Promise.all([
        this.fetchWeaknesses(pokemonData),
        this.fetchAdvantages(pokemonData),
        this.fetchEvolutions(speciesData),
        this.fetchAbilityEffects(pokemonData.abilities),
        this.fetchMoves(pokemonData.moves)
      ]);

      return {
        pokemon: pokemonData,
        species: speciesData,
        weaknesses,
        advantages,
        evolutions,
        abilityEffects,
        moves
      };
    } catch (error) {
      throw error;
    }
  }

  // Método utilitário para capitalizar nomes
  capitalizeName(name) {
    return name.charAt(0).toUpperCase() + name.slice(1);
  }
}

// Exporta uma instância única do serviço
export default new PokemonService();