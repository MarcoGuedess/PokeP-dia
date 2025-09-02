import { useState } from 'react';
import pokemonService from '../services/pokemonService';
import battleService from '../services/battleService';

const usePokemonComparison = () => {
  const [comparePokemon, setComparePokemon] = useState("");
  const [compareData, setCompareData] = useState(null);
  const [compareResult, setCompareResult] = useState(null);

  const fetchComparePokemon = async (pokemonName) => {
    try {
      const result = await pokemonService.fetchPokemonData(pokemonName);
      setCompareData(result);
      
      console.log(`Buscando dados de ${pokemonName} para comparação...`);
      
      // Retorna os dados para uso imediato
      return result;
      
    } catch (err) {
      setCompareResult("Erro ao buscar Pokémon para comparação.");
      setCompareData(null);
      throw err;
    }
  };

  const comparePokemonStats = (pokemon1, pokemon2) => {
    if (!pokemon1 || !pokemon2) {
      console.log("Dados insuficientes para comparação", { pokemon1: !!pokemon1, pokemon2: !!pokemon2 });
      return;
    }

    try {
      const analysis = battleService.analyzeCompleteBattle(pokemon1, pokemon2);
      setCompareResult(analysis);
      
      console.log("Comparando Pokémon...", pokemon1.name, "vs", pokemon2.name);
      console.log("Resultado da análise:", analysis);
      
    } catch (error) {
      console.error("Erro ao comparar Pokémon:", error);
      setCompareResult("Erro ao realizar comparação.");
    }
  };

  const resetComparison = () => {
    setComparePokemon("");
    setCompareData(null);
    setCompareResult(null);
  };

  return {
    // Estados
    comparePokemon,
    compareData,
    compareResult,
    
    // Setters
    setComparePokemon,
    
    // Funções
    fetchComparePokemon,
    comparePokemonStats,
    resetComparison
  };
};

export default usePokemonComparison;