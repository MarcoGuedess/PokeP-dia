import { useState } from 'react';
import pokemonService from '../services/pokemonService'; // ← Importação corrigida


const usePokemon = () => {
  const [pokemon, setPokemon] = useState("");
  const [data, setData] = useState(null);
  const [species, setSpecies] = useState(null);
  const [fraquezas, setFraquezas] = useState([]);
  const [resistencias, setResistencias] = useState([]);
  const [evolucoes, setEvolucoes] = useState([]);
  const [habilidadeEfeitos, setHabilidadeEfeitos] = useState({});
  const [golpes, setGolpes] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchPokemon = async (pokemonName) => {
    setLoading(true);
    setError(null);

    try {
      // Removida a linha duplicada sem sentido
      const result = await pokemonService.fetchCompletePokemonData(pokemonName);
      
      setData(result.pokemon);        
      setSpecies(result.species);     
      setFraquezas(result.weaknesses);
      setResistencias(result.advantages);
      setEvolucoes(result.evolutions);
      setHabilidadeEfeitos(result.abilityEffects);
      setGolpes(result.moves);
      
    } catch (err) {
      console.error("Erro ao buscar Pokémon:", err);
      setError("Pokémon não encontrado. Verifique o nome e tente novamente.");
      resetPokemonData();
    } finally {
      setLoading(false);
    }
  };

  const resetPokemonData = () => {
    setData(null);
    setSpecies(null);
    setFraquezas([]);
    setResistencias([]);
    setEvolucoes([]);
    setHabilidadeEfeitos({});
    setGolpes([]);
  };

  return {
    // Estados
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
    
    // Setters
    setPokemon,
    
    // Funções
    fetchPokemon,
    resetPokemonData
  };
};

export default usePokemon;