import React from 'react';

const PokemonSearchForm = ({ 
  pokemon, 
  setPokemon, 
  onSubmit, 
  loading 
}) => {
  return (
    <div>
      <h2 className="titulo-login">Buscar Pokémon</h2>
      <form onSubmit={onSubmit} className="form-box">
        <div className="form-group">
          <label htmlFor="pokemonInput">Nome do Pokémon</label>
          <input
            id="pokemonInput"
            type="text"
            value={pokemon}
            onChange={(e) => setPokemon(e.target.value)}
            className="form-control"
            placeholder="Digite o nome do Pokémon"
            disabled={loading}
          />
        </div>
        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </form>
    </div>
  );
};

export default PokemonSearchForm;