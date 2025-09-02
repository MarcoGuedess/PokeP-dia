import React, { useState, useEffect } from 'react';
import '../styles/PokemonBattle.css'


const PokemonBattleGame = () => {
  const [pokemon1, setPokemon1] = useState(null);
  const [pokemon2, setPokemon2] = useState(null);
  const [loading, setLoading] = useState(false);
  const [gameState, setGameState] = useState('ready'); // ready, playing, result
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);
  const [playerChoice, setPlayerChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [gameHistory, setGameHistory] = useState([]);

  // Lista de Pokémon populares para o jogo
  const pokemonList = [
    'pikachu', 'charizard', 'blastoise', 'venusaur', 'lucario', 'garchomp',
    'mewtwo', 'rayquaza', 'dialga', 'palkia', 'giratina', 'arceus',
    'dragonite', 'tyranitar', 'salamence', 'metagross', 'latios', 'latias',
    'kyogre', 'groudon', 'alakazam', 'machamp', 'gengar', 'golem',
    'arcanine', 'gyarados', 'lapras', 'snorlax', 'umbreon', 'espeon'
  ];

  // Tabela de efetividade simplificada
  const typeEffectiveness = {
    fire: { grass: 2, ice: 2, bug: 2, steel: 2, water: 0.5, fire: 0.5, rock: 0.5, dragon: 0.5 },
    water: { fire: 2, ground: 2, rock: 2, grass: 0.5, water: 0.5, dragon: 0.5 },
    electric: { water: 2, flying: 2, electric: 0.5, grass: 0.5, ground: 0, dragon: 0.5 },
    grass: { water: 2, ground: 2, rock: 2, fire: 0.5, grass: 0.5, poison: 0.5, flying: 0.5, bug: 0.5, dragon: 0.5, steel: 0.5 },
    ice: { grass: 2, ground: 2, flying: 2, dragon: 2, fire: 0.5, water: 0.5, ice: 0.5, steel: 0.5 },
    fighting: { normal: 2, ice: 2, rock: 2, dark: 2, steel: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, ghost: 0, fairy: 0.5 },
    poison: { grass: 2, fairy: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0 },
    ground: { fire: 2, electric: 2, poison: 2, rock: 2, steel: 2, grass: 0.5, bug: 0.5, flying: 0 },
    flying: { electric: 0.5, grass: 2, ice: 0.5, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
    psychic: { fighting: 2, poison: 2, psychic: 0.5, steel: 0.5, dark: 0 },
    bug: { grass: 2, psychic: 2, dark: 2, fire: 0.5, fighting: 0.5, poison: 0.5, flying: 0.5, ghost: 0.5, steel: 0.5, fairy: 0.5 },
    rock: { fire: 2, ice: 2, flying: 2, bug: 2, fighting: 0.5, ground: 0.5, steel: 0.5 },
    ghost: { psychic: 2, ghost: 2, normal: 0, dark: 0.5 },
    dragon: { dragon: 2, steel: 0.5, fairy: 0 },
    dark: { psychic: 2, ghost: 2, fighting: 0.5, dark: 0.5, fairy: 0.5 },
    steel: { ice: 2, rock: 2, fairy: 2, fire: 0.5, water: 0.5, electric: 0.5, steel: 0.5 },
    fairy: { fighting: 2, dragon: 2, dark: 2, fire: 0.5, poison: 0.5, steel: 0.5 }
  };

  const fetchPokemon = async (name) => {
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      if (!response.ok) throw new Error('Pokémon não encontrado');
      return await response.json();
    } catch (error) {
      console.error('Erro ao buscar Pokémon:', error);
      return null;
    }
  };

  const getRandomPokemon = () => {
    return pokemonList[Math.floor(Math.random() * pokemonList.length)];
  };

  const calculateTypeAdvantage = (attacker, defender) => {
    const attackerTypes = attacker.types.map(t => t.type.name);
    const defenderTypes = defender.types.map(t => t.type.name);
    
    let maxAdvantage = 1;
    
    attackerTypes.forEach(atkType => {
      defenderTypes.forEach(defType => {
        const effectiveness = typeEffectiveness[atkType]?.[defType] || 1;
        if (effectiveness > maxAdvantage) {
          maxAdvantage = effectiveness;
        }
      });
    });
    
    return maxAdvantage;
  };

  const calculateWinner = (poke1, poke2) => {
    const stats1 = poke1.stats.reduce((acc, stat) => acc + stat.base_stat, 0);
    const stats2 = poke2.stats.reduce((acc, stat) => acc + stat.base_stat, 0);
    
    const typeAdv1 = calculateTypeAdvantage(poke1, poke2);
    const typeAdv2 = calculateTypeAdvantage(poke2, poke1);
    
    const score1 = stats1 + (typeAdv1 > 1 ? 50 : 0) - (typeAdv2 > 1 ? 30 : 0);
    const score2 = stats2 + (typeAdv2 > 1 ? 50 : 0) - (typeAdv1 > 1 ? 30 : 0);
    
    return score1 > score2 ? 1 : 2;
  };

  const startNewRound = async () => {
    setLoading(true);
    setGameState('playing');
    setPlayerChoice(null);
    setResult(null);
    
    const name1 = getRandomPokemon();
    const name2 = getRandomPokemon();
    
    if (name1 === name2) {
      return startNewRound(); // Evitar Pokémon iguais
    }
    
    const [poke1, poke2] = await Promise.all([
      fetchPokemon(name1),
      fetchPokemon(name2)
    ]);
    
    if (poke1 && poke2) {
      setPokemon1(poke1);
      setPokemon2(poke2);
    }
    
    setLoading(false);
  };

  const handleChoice = (choice) => {
    if (playerChoice) return; // Evitar múltiplas escolhas
    
    setPlayerChoice(choice);
    const winner = calculateWinner(pokemon1, pokemon2);
    const isCorrect = choice === winner;
    
    setResult({
      correct: isCorrect,
      winner: winner,
      playerChoice: choice
    });
    
    if (isCorrect) {
      setScore(score + 1);
    }
    
    // Adicionar ao histórico
    setGameHistory(prev => [...prev, {
      round,
      pokemon1: pokemon1.name,
      pokemon2: pokemon2.name,
      playerChoice,
      correct: isCorrect,
      winner
    }]);
    
    setGameState('result');
  };

  const nextRound = () => {
    if (round >= 10) {
      setGameState('gameOver');
    } else {
      setRound(round + 1);
      startNewRound();
    }
  };

  const resetGame = () => {
    setScore(0);
    setRound(1);
    setGameHistory([]);
    setGameState('ready');
    setPokemon1(null);
    setPokemon2(null);
  };

  const capitalizeName = (name) => {
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  const getStatTotal = (pokemon) => {
    return pokemon.stats.reduce((acc, stat) => acc + stat.base_stat, 0);
  };

  if (gameState === 'ready') {
    return (
      <div className="pokemon-bg">
        <div className="game-container">
          <div className="game-card">
            <h1 className="game-title">🎮 Batalha Pokémon</h1>
            <p className="subtitle">
              Escolha qual Pokémon venceria em uma batalha baseada em stats e vantagens de tipo!
            </p>
            <div className="instructions">
              <h3>Como Jogar:</h3>
              <ul>
                <li>Você verá 2 Pokémon por rodada</li>
                <li>Escolha qual você acha que venceria</li>
                <li>São 10 rodadas no total</li>
                <li>Ganhe pontos pelos acertos!</li>
              </ul>
            </div>
            <button 
              onClick={startNewRound}
              className="btn-primary"
            >
              Começar Jogo!
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'gameOver') {
    const percentage = (score / 10) * 100;
    let grade = '';
    if (percentage >= 90) grade = '🏆 Mestre Pokémon!';
    else if (percentage >= 70) grade = '⭐ Treinador Expert!';
    else if (percentage >= 50) grade = '👍 Bom Treinador!';
    else grade = '📚 Continue treinando!';

    return (
      <div className="pokemon-bg">
        <div className="game-container">
          <div className="game-card">
            <div className="score-display">
              <h1 className="game-title">🎉 Jogo Finalizado!</h1>
              <div className="score-number">{score}/10</div>
              <div className="score-grade">{grade}</div>
            </div>
            
            <div className="history-section">
              <h3>📊 Histórico das Rodadas:</h3>
              <div style={{maxHeight: '240px', overflowY: 'auto'}}>
                {gameHistory.map((entry, index) => (
                  <div key={index} className={`history-item ${entry.correct ? 'history-correct' : 'history-incorrect'}`}>
                    <span style={{fontWeight: '600'}}>Rodada {entry.round}:</span> {capitalizeName(entry.pokemon1)} vs {capitalizeName(entry.pokemon2)} 
                    {entry.correct ? ' ✅' : ' ❌'}
                  </div>
                ))}
              </div>
            </div>
            
            <div style={{textAlign: 'center'}}>
              <button 
                onClick={resetGame}
                className="btn-primary"
              >
                Jogar Novamente
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="pokemon-bg">
        <div className="game-container">
          <div className="game-card loading-container">
            <div className="loading-spinner">⚡</div>
            <p className="subtitle">Carregando Pokémon...</p>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'result') {
    return (
      <div className="pokemon-bg">
        <div className="game-container">
          <div className="game-card" style={{maxWidth: '1200px'}}>
            <div style={{textAlign: 'center', marginBottom: '30px'}}>
              <h2 className="game-title" style={{fontSize: '2rem'}}>
                {result.correct ? '🎉 Correto!' : '❌ Incorreto!'}
              </h2>
              <p className="subtitle">Rodada {round}/10 | Pontuação: {score}</p>
            </div>
            
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', alignItems: 'center', marginBottom: '30px'}}>
              <div className={`pokemon-card ${result.winner === 1 ? 'winner-highlight' : ''}`}>
                <img 
                  src={pokemon1.sprites.other?.['official-artwork']?.front_default || pokemon1.sprites.front_default}
                  alt={pokemon1.name}
                  className="pokemon-image"
                />
                <h3 className="pokemon-name">{capitalizeName(pokemon1.name)}</h3>
                <p className="pokemon-stats">Stats Total: {getStatTotal(pokemon1)}</p>
                <div className="pokemon-types">
                  {pokemon1.types.map(type => (
                    <span key={type.type.name} className={`type-badge type-${type.type.name}`}>
                      {type.type.name}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="vs-section">
                <div className="vs-text">VS</div>
                {result.winner === 1 ? (
                  <div style={{color: '#10b981', fontWeight: '600'}}>← Vencedor</div>
                ) : (
                  <div style={{color: '#10b981', fontWeight: '600'}}>Vencedor →</div>
                )}
              </div>
              
              <div className={`pokemon-card ${result.winner === 2 ? 'winner-highlight' : ''}`}>
                <img 
                  src={pokemon2.sprites.other?.['official-artwork']?.front_default || pokemon2.sprites.front_default}
                  alt={pokemon2.name}
                  className="pokemon-image"
                />
                <h3 className="pokemon-name">{capitalizeName(pokemon2.name)}</h3>
                <p className="pokemon-stats">Stats Total: {getStatTotal(pokemon2)}</p>
                <div className="pokemon-types">
                  {pokemon2.types.map(type => (
                    <span key={type.type.name} className={`type-badge type-${type.type.name}`}>
                      {type.type.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div style={{textAlign: 'center'}}>
              <button 
                onClick={nextRound}
                className="btn-primary"
              >
                {round >= 10 ? 'Ver Resultado Final' : 'Próxima Rodada'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pokemon-bg">
      <div className="game-container">
        <div className="game-card" style={{maxWidth: '1400px'}}>
          <div style={{textAlign: 'center', marginBottom: '30px'}}>
            <h2 className="game-title">⚔️ Quem Venceria?</h2>
            <p className="subtitle">Rodada {round}/10 | Pontuação: {score}</p>
          </div>
          
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', alignItems: 'center'}}>
            <button 
              onClick={() => handleChoice(1)}
              disabled={playerChoice !== null}
              className="pokemon-card player1"
              style={{border: 'none', background: 'transparent', cursor: playerChoice ? 'default' : 'pointer'}}
            >
              <img 
                src={pokemon1.sprites.other?.['official-artwork']?.front_default || pokemon1.sprites.front_default}
                alt={pokemon1.name}
                className="pokemon-image"
              />
              <h3 className="pokemon-name">{capitalizeName(pokemon1.name)}</h3>
              <p className="pokemon-stats">Stats Total: {getStatTotal(pokemon1)}</p>
              <div className="pokemon-types">
                {pokemon1.types.map(type => (
                  <span key={type.type.name} className={`type-badge type-${type.type.name}`}>
                    {type.type.name}
                  </span>
                ))}
              </div>
              <div style={{marginTop: '20px', color: '#3b82f6', fontWeight: '600'}}>
                Clique para escolher!
              </div>
            </button>
            
            <div className="vs-section">
              <div className="vs-text">VS</div>
              <div className="subtitle">Escolha o vencedor!</div>
            </div>
            
            <button 
              onClick={() => handleChoice(2)}
              disabled={playerChoice !== null}
              className="pokemon-card player2"
              style={{border: 'none', background: 'transparent', cursor: playerChoice ? 'default' : 'pointer'}}
            >
              <img 
                src={pokemon2.sprites.other?.['official-artwork']?.front_default || pokemon2.sprites.front_default}
                alt={pokemon2.name}
                className="pokemon-image"
              />
              <h3 className="pokemon-name">{capitalizeName(pokemon2.name)}</h3>
              <p className="pokemon-stats">Stats Total: {getStatTotal(pokemon2)}</p>
              <div className="pokemon-types">
                {pokemon2.types.map(type => (
                  <span key={type.type.name} className={`type-badge type-${type.type.name}`}>
                    {type.type.name}
                  </span>
                ))}
              </div>
              <div style={{marginTop: '20px', color: '#ef4444', fontWeight: '600'}}>
                Clique para escolher!
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonBattleGame;