import React from 'react';

const PokemonInfoDisplay = ({ data, species }) => {
  const capitalizeName = (name) => {
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  if (!data) return null;

  return (
    <div className="info-principal2">
      <img
        src={
          data.sprites.other?.["official-artwork"]?.front_default ||
          data.sprites.front_default
        }
        alt={data.name}
        className="pokemon-main-img"
      />
      <h3>{capitalizeName(data.name)}</h3>
      <p>
        <strong>Altura:</strong> {data.height / 10} m
      </p>
      <p>
        <strong>Peso:</strong> {data.weight / 10} kg
      </p>
      <p>
        <strong>Experiência base:</strong> {data.base_experience}
      </p>
      <p>
        <strong>Ordem na Pokédex:</strong> #{data.order}
      </p>
    </div>
  );
};

export default PokemonInfoDisplay;