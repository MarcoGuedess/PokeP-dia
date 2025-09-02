import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function PokemonDetail() {
  const { nomePokemon } = useParams();
  const [pokemonData, setPokemonData] = useState(null);
  const [speciesData, setSpeciesData] = useState(null);
  const [encounters, setEncounters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);

        // Buscar os dados principais do Pokémon
        const pokemonResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${nomePokemon.toLowerCase()}`);
        if (!pokemonResponse.ok) throw new Error('Pokémon não encontrado');
        const pokemonJson = await pokemonResponse.json();
        setPokemonData(pokemonJson);

        // Buscar species (descrição e curiosidades)
        const speciesResponse = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${nomePokemon.toLowerCase()}`);
        const speciesJson = await speciesResponse.json();
        setSpeciesData(speciesJson);

        // Buscar localizações de encontro
        const encounterResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${nomePokemon.toLowerCase()}/encounters`);
        const encounterJson = await encounterResponse.json();
        setEncounters(encounterJson);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [nomePokemon]);

  if (loading) return <p>Carregando informações de {nomePokemon}...</p>;
  if (error) return <p>Erro: {error}</p>;
  if (!pokemonData) return null;

  return (
    <div style={{ padding: '20px' }}>
      <h1>{pokemonData.name.toUpperCase()}</h1>
      <img src={pokemonData.sprites.front_default} alt={pokemonData.name} />

      <h3>Tipos:</h3>
      <ul>
        {pokemonData.types.map((typeObj) => (
          <li key={typeObj.type.name}>{typeObj.type.name}</li>
        ))}
      </ul>

      <h3>Habilidades:</h3>
      <ul>
        {pokemonData.abilities.map((abilityObj) => (
          <li key={abilityObj.ability.name}>{abilityObj.ability.name}</li>
        ))}
      </ul>

      <h3>Stats:</h3>
      <ul>
        {pokemonData.stats.map((statObj) => (
          <li key={statObj.stat.name}>{statObj.stat.name}: {statObj.base_stat}</li>
        ))}
      </ul>

      <h3>Altura:</h3>
      <p>{pokemonData.height / 10} metros</p>

      <h3>Peso:</h3>
      <p>{pokemonData.weight / 10} kg</p>

      <h3>Experiência Base:</h3>
      <p>{pokemonData.base_experience}</p>

      <h3>Jogos em que aparece:</h3>
      <ul>
        {pokemonData.game_indices.map((game) => (
          <li key={game.version.name}>{game.version.name}</li>
        ))}
      </ul>

      {speciesData && (
        <>
          <h3>Descrição (Flavor Text):</h3>
          <p>
            {
              speciesData.flavor_text_entries.find(entry => entry.language.name === 'en')?.flavor_text.replace(/\f/g, ' ')
            }
          </p>

          <h3>Cor do Pokémon:</h3>
          <p>{speciesData.color.name}</p>
        </>
      )}

      <h3>Localizações de Encontro:</h3>
      {encounters.length > 0 ? (
        <ul>
          {encounters.map((loc) => (
            <li key={loc.location_area.name}>{loc.location_area.name.replace(/-/g, ' ')}</li>
          ))}
        </ul>
      ) : (
        <p>Não encontrado em localizações conhecidas.</p>
      )}

      {pokemonData.held_items.length > 0 && (
        <>
          <h3>Itens que pode estar segurando:</h3>
          <ul>
            {pokemonData.held_items.map((itemObj) => (
              <li key={itemObj.item.name}>{itemObj.item.name}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default PokemonDetail;
