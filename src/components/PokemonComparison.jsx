import React from 'react';

const PokemonComparison = ({
  data,
  compareData,
  comparePokemon,
  setComparePokemon,
  onCompare,
  compareResult,
  traduzirStat,
  traduzirTipo,
  capitalizeName
}) => {
  // Função para renderizar a análise completa
  const renderizarAnaliseCompleta = () => {
    if (!compareResult || typeof compareResult === "string") return null;

    return (
      <div className="analise-completa">
        <h4>Análise de Batalha</h4>

        <div className="stats-comparison">
          <h5>Comparação de Stats:</h5>
          <p>{compareResult.statsComparison}</p>
        </div>

        <div className="type-advantage">
          <h5>Vantagem de Tipos:</h5>
          <p>{compareResult.typeAdvantage}</p>

          {compareResult.typeDetails && compareResult.typeDetails.length > 0 && (
            <ul className="type-details">
              {compareResult.typeDetails.map((vantagem, index) => (
                <li
                  key={index}
                  className={
                    vantagem.multiplier > 1 ? "vantagem" : "desvantagem"
                  }
                >
                  <strong>{capitalizeName(vantagem.attacker)}</strong> (
                  {traduzirTipo(vantagem.attackerType)}) vs{" "}
                  <strong>{capitalizeName(vantagem.defender)}</strong>:{" "}
                  {vantagem.description}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="recomendacao">
          <h5>Recomendação:</h5>
          <p>
            <strong>{compareResult.recommendation}</strong>
          </p>
        </div>
      </div>
    );
  };

  const compararVisualStats = () => {
    if (!data || !compareData) return null;

    return (
      <div className="vs-container">
        <h3 className="vs-titulo">Comparação de Estatísticas</h3>
        <div className="vs-imagens">
          <div className="vs-pokemon">
            <img src={data.sprites.front_default} alt={data.name} />
            <p>{capitalizeName(data.name)}</p>
          </div>
          <h3>VS</h3>
          <div className="vs-pokemon">
            <img
              src={compareData.sprites.front_default}
              alt={compareData.name}
            />
            <p>{capitalizeName(compareData.name)}</p>
          </div>
        </div>
        <table className="vs-tabela">
          <thead>
            <tr>
              <th>Estatística</th>
              <th>{capitalizeName(data.name)}</th>
              <th>{capitalizeName(compareData.name)}</th>
            </tr>
          </thead>
          <tbody>
            {data.stats.map((statObj, idx) => {
              const statName = statObj.stat.name;
              const valor1 = statObj.base_stat;
              const valor2 = compareData.stats[idx].base_stat;
              return (
                <tr key={statName}>
                  <td>{traduzirStat(statName)}</td>
                  <td
                    style={{
                      color:
                        valor1 > valor2
                          ? "green"
                          : valor1 < valor2
                          ? "red"
                          : "yellow",
                    }}
                  >
                    {valor1}
                  </td>
                  <td
                    style={{
                      color:
                        valor2 > valor1
                          ? "green"
                          : valor2 < valor1
                          ? "red"
                          : "yellow",
                    }}
                  >
                    {valor2}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  if (!data) return null;

  return (
    <div className="comparacao-section">
      <h3>Comparar Pokémon</h3>
      <div className="form-group">
        <label htmlFor="compareInput">Comparar com outro Pokémon</label>
        <input
          id="compareInput"
          type="text"
          value={comparePokemon}
          onChange={(e) => setComparePokemon(e.target.value)}
          className="form-control"
          placeholder="Digite outro Pokémon para comparar"
        />
        <button className="btn" onClick={onCompare}>
          Comparar
        </button>
      </div>
      {typeof compareResult === "string" ? (
        <p>
          <strong>{compareResult}</strong>
        </p>
      ) : (
        renderizarAnaliseCompleta()
      )}
      {compararVisualStats()}
    </div>
  );
};

export default PokemonComparison;