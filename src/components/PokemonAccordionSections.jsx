import React from 'react';
import { Accordion } from "react-bootstrap";

const PokemonAccordionSections = ({
  data,
  species,
  habilidadeEfeitos,
  golpes,
  evolucoes,
  fraquezas,
  resistencias,
  traduzirTipo,
  traduzirStat,
  traduzirCor,
  capitalizeName,
  getIconUrl
}) => {
  return (
    <div className="accordion-grid">
      <div className="accordion-col">
        <Accordion defaultActiveKey="0">
          <Accordion.Item eventKey="0">
            <Accordion.Header>Tipos</Accordion.Header>
            <Accordion.Body>
              <ul>
                {data.types.map((t) => (
                  <li key={t.slot}>{traduzirTipo(t.type.name)}</li>
                ))}
              </ul>
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="1">
            <Accordion.Header>Habilidades</Accordion.Header>
            <Accordion.Body>
              <ul>
                {data.abilities.map((a) => (
                  <li key={a.ability.name}>
                    <strong>
                      {capitalizeName(a.ability.name.replace(/-/g, " "))}:
                    </strong>{" "}
                    {habilidadeEfeitos[
                      capitalizeName(a.ability.name.replace(/-/g, " "))
                    ] || "Carregando..."}
                  </li>
                ))}
              </ul>
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="2">
            <Accordion.Header>Estatísticas</Accordion.Header>
            <Accordion.Body>
              <ul>
                {data.stats.map((s) => (
                  <li key={s.stat.name}>
                    {traduzirStat(s.stat.name)}: {s.base_stat}
                  </li>
                ))}
              </ul>
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="3">
            <Accordion.Header>Jogos</Accordion.Header>
            <Accordion.Body>
              <ul>
                {data.game_indices.map((g) => (
                  <li key={g.version.name}>
                    {g.version.name.charAt(0).toUpperCase() +
                      g.version.name.slice(1)}
                  </li>
                ))}
              </ul>
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="4">
            <Accordion.Header>Golpes </Accordion.Header>
            <Accordion.Body>
              {golpes.length > 0 ? (
                <ul>
                  {golpes.map((g, index) => (
                    <li key={index}>
                      <strong>{g.nome}</strong> ({traduzirTipo(g.tipo)}) -
                      Força: {g.power || "?"}, Precisão:{" "}
                      {g.accuracy || "?"}, PP: {g.pp || "?"}
                      <br />
                      <em>{g.descricao}</em>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Carregando golpes...</p>
              )}
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </div>

      <div className="accordion-col">
        <Accordion>
          <Accordion.Item eventKey="0">
            <Accordion.Header>Curiosidades</Accordion.Header>
            <Accordion.Body>
              <p>
                <strong>Cor:</strong>{" "}
                {species
                  ? traduzirCor(species.color.name)
                  : "Carregando..."}
                <br />
                <strong>Descrição:</strong>{" "}
                {species?.flavor_text_entries
                  ?.find(
                    (e) =>
                      e.language.name === "pt" || e.language.name === "en"
                  )
                  ?.flavor_text.replace(/\f/g, " ") ||
                  "Carregando descrição..."}
              </p>
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="1">
            <Accordion.Header>Árvore Evolutiva</Accordion.Header>
            <Accordion.Body>
              {evolucoes.length > 0 ? (
                <ul>
                  {evolucoes.map((name) => (
                    <li key={name}>
                      <img
                        src={`https://img.pokemondb.net/sprites/home/normal/${name}.png`}
                        alt={name}
                        width={60}
                        onError={(e) => {
                          e.target.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${name}.png`;
                        }}
                      />
                      <br />
                      {capitalizeName(name)}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Carregando evoluções...</p>
              )}
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="2">
            <Accordion.Header>Fraquezas</Accordion.Header>
            <Accordion.Body>
              {fraquezas.length > 0 ? (
                <ul>
                  {fraquezas.map((type) => (
                    <li key={type} className="type-item">
                      <img
                        src={getIconUrl(type)}
                        alt={type}
                        className="type-icon"
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                      <strong> {traduzirTipo(type)}</strong>: Recebe dano
                      dobrado.
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Carregando fraquezas...</p>
              )}
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="3">
            <Accordion.Header>Vantagens</Accordion.Header>
            <Accordion.Body>
              {resistencias.length > 0 ? (
                <ul>
                  {resistencias.map((type) => (
                    <li key={type} className="type-item">
                      <img
                        src={getIconUrl(type)}
                        alt={type}
                        className="type-icon"
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                      <strong> {traduzirTipo(type)}</strong>: Causa dano
                      dobrado nesse tipo.
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Carregando vantagens...</p>
              )}
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </div>
    </div>
  );
};

export default PokemonAccordionSections;