// Serviço para análise de batalhas entre Pokémon
class BattleService {
  // Tabela de efetividade de tipos (multiplicadores de dano)
  typeEffectiveness = {
    normal: {
      rock: 0.5,
      ghost: 0,
      steel: 0.5,
    },
    fire: {
      fire: 0.5,
      water: 0.5,
      grass: 2,
      ice: 2,
      bug: 2,
      rock: 0.5,
      dragon: 0.5,
      steel: 2,
    },
    water: {
      fire: 2,
      water: 0.5,
      grass: 0.5,
      ground: 2,
      rock: 2,
      dragon: 0.5,
    },
    electric: {
      water: 2,
      electric: 0.5,
      grass: 0.5,
      ground: 0,
      flying: 2,
      dragon: 0.5,
    },
    grass: {
      fire: 0.5,
      water: 2,
      grass: 0.5,
      poison: 0.5,
      ground: 2,
      flying: 0.5,
      bug: 0.5,
      rock: 2,
      dragon: 0.5,
      steel: 0.5,
    },
    ice: {
      fire: 0.5,
      water: 0.5,
      grass: 2,
      ice: 0.5,
      ground: 2,
      flying: 2,
      dragon: 2,
      steel: 0.5,
    },
    fighting: {
      normal: 2,
      ice: 2,
      poison: 0.5,
      psychic: 0.5,
      bug: 0.5,
      rock: 2,
      ghost: 0,
      dark: 2,
      steel: 2,
      fairy: 0.5,
    },
    poison: {
      grass: 2,
      poison: 0.5,
      ground: 0.5,
      rock: 0.5,
      ghost: 0.5,
      steel: 0,
      fairy: 2,
    },
    ground: {
      fire: 2,
      electric: 2,
      grass: 0.5,
      poison: 2,
      flying: 0,
      bug: 0.5,
      rock: 2,
      steel: 2,
    },
    flying: {
      electric: 0.5,
      grass: 2,
      ice: 0.5,
      fighting: 2,
      bug: 2,
      rock: 0.5,
      steel: 0.5,
    },
    psychic: {
      fighting: 2,
      poison: 2,
      psychic: 0.5,
      dark: 0,
      steel: 0.5,
    },
    bug: {
      fire: 0.5,
      grass: 2,
      fighting: 0.5,
      poison: 0.5,
      flying: 0.5,
      psychic: 2,
      ghost: 0.5,
      dark: 2,
      steel: 0.5,
      fairy: 0.5,
    },
    rock: {
      fire: 2,
      ice: 2,
      fighting: 0.5,
      ground: 0.5,
      flying: 2,
      bug: 2,
      steel: 0.5,
    },
    ghost: {
      normal: 0,
      psychic: 2,
      ghost: 2,
      dark: 0.5,
    },
    dragon: {
      dragon: 2,
      steel: 0.5,
      fairy: 0,
    },
    dark: {
      fighting: 0.5,
      psychic: 2,
      ghost: 2,
      dark: 0.5,
      fairy: 0.5,
    },
    steel: {
      fire: 0.5,
      water: 0.5,
      electric: 0.5,
      ice: 2,
      rock: 2,
      steel: 0.5,
      fairy: 2,
    },
    fairy: {
      fire: 0.5,
      fighting: 2,
      poison: 0.5,
      dragon: 2,
      dark: 2,
      steel: 0.5,
    },
  };

  // Calcular efetividade de tipo
  calculateEffectiveness(attackerType, defenderTypes) {
    let totalMultiplier = 1;

    defenderTypes.forEach((defenderType) => {
      const effectiveness = this.typeEffectiveness[attackerType]?.[defenderType] || 1;
      totalMultiplier *= effectiveness;
    });

    return totalMultiplier;
  }

  // Obter descrição da efetividade
  getEffectivenessText(multiplier) {
    if (multiplier === 0) return "Não causa dano";
    if (multiplier === 0.25) return "Pouco efetivo (0,25x)";
    if (multiplier === 0.5) return "Pouco efetivo (0,5x)";
    if (multiplier === 1) return "Efetividade normal(1x)";
    if (multiplier === 2) return "Super efetivo (2x)";
    if (multiplier === 4) return "Extremamente efetivo (4x)";
    return `${multiplier}x efetivo`;
  }

  // Analisar vantagem de tipos entre dois Pokémon
  analyzeTypeAdvantage(pokemon1, pokemon2) {
    const types1 = pokemon1.types.map((t) => t.type.name);
    const types2 = pokemon2.types.map((t) => t.type.name);

    const advantages = [];

    // Analisa cada tipo do pokemon1 contra pokemon2
    types1.forEach((type1) => {
      const effectiveness = this.calculateEffectiveness(type1, types2);
      if (effectiveness !== 1) {
        advantages.push({
          attacker: pokemon1.name,
          attackerType: type1,
          defender: pokemon2.name,
          multiplier: effectiveness,
          description: this.getEffectivenessText(effectiveness),
        });
      }
    });

    // Analisa cada tipo do pokemon2 contra pokemon1
    types2.forEach((type2) => {
      const effectiveness = this.calculateEffectiveness(type2, types1);
      if (effectiveness !== 1) {
        advantages.push({
          attacker: pokemon2.name,
          attackerType: type2,
          defender: pokemon1.name,
          multiplier: effectiveness,
          description: this.getEffectivenessText(effectiveness),
        });
      }
    });

    return advantages;
  }

  // Calcular total de stats de um Pokémon
  calculateTotalStats(pokemon) {
    return pokemon.stats.reduce((acc, stat) => acc + stat.base_stat, 0);
  }

  // Obter stat específico de um Pokémon
  getStat(pokemon, statName) {
    const stat = pokemon.stats.find((s) => s.stat.name === statName);
    return stat ? stat.base_stat : 0;
  }

  // Determinar recomendação de batalha
  determineBattleRecommendation(poke1, poke2, advantages, total1, total2) {
    const superEffective1 = advantages.filter(
      (v) => v.attacker === poke1.name && v.multiplier >= 2
    );
    const superEffective2 = advantages.filter(
      (v) => v.attacker === poke2.name && v.multiplier >= 2
    );

    // Sistema de pontuação
    let points1 = 0;
    let points2 = 0;

    // Pontos por vantagem de stats (máximo 30 pontos)
    const statsDifference = Math.abs(total1 - total2);
    if (total1 > total2) {
      points1 += Math.min(30, Math.floor(statsDifference / 10));
    } else if (total2 > total1) {
      points2 += Math.min(30, Math.floor(statsDifference / 10));
    }

    // Pontos por vantagem de tipo
    superEffective1.forEach((v) => {
      if (v.multiplier === 4) points1 += 25; // Super vantagem
      else if (v.multiplier === 2) points1 += 15; // Vantagem normal
    });

    superEffective2.forEach((v) => {
      if (v.multiplier === 4) points2 += 25; // Super vantagem
      else if (v.multiplier === 2) points2 += 15; // Vantagem normal
    });

    // Pontos por velocidade (importante para atacar primeiro)
    const speed1 = this.getStat(poke1, "speed");
    const speed2 = this.getStat(poke2, "speed");

    if (speed1 > speed2) points1 += 10;
    else if (speed2 > speed1) points2 += 10;

    // Determinar vencedor baseado na pontuação
    const difference = Math.abs(points1 - points2);
    const poke1Name = this.capitalizeName(poke1.name);
    const poke2Name = this.capitalizeName(poke2.name);

    if (points1 > points2) {
      if (difference >= 30) {
        return `🏆 **${poke1Name} VENCERIA** com grande vantagem! (${points1} vs ${points2} pontos)`;
      } else if (difference >= 15) {
        return `⚔️ **${poke1Name} seria favorito** (${points1} vs ${points2} pontos)`;
      } else {
        return `🤝 Batalha equilibrada com leve vantagem para **${poke1Name}** (${points1} vs ${points2} pontos)`;
      }
    } else if (points2 > points1) {
      if (difference >= 30) {
        return `🏆 **${poke2Name} VENCERIA** com grande vantagem! (${points2} vs ${points1} pontos)`;
      } else if (difference >= 15) {
        return `⚔️ **${poke2Name} seria favorito** (${points2} vs ${points1} pontos)`;
      } else {
        return `🤝 Batalha equilibrada com leve vantagem para **${poke2Name}** (${points2} vs ${points1} pontos)`;
      }
    } else {
      return `⚖️ **Empate perfeito!** Ambos têm chances iguais (${points1} pontos cada)`;
    }
  }

  // Análise completa de batalha entre dois Pokémon
  analyzeCompleteBattle(poke1, poke2) {
    if (!poke1 || !poke2) return null;

    // Comparação de stats base
    const total1 = this.calculateTotalStats(poke1);
    const total2 = this.calculateTotalStats(poke2);

    // Análise de vantagem de tipos
    const typeAdvantages = this.analyzeTypeAdvantage(poke1, poke2);

    // Determina vantagem geral
    let generalAdvantage = "";
    const advantage1 = typeAdvantages.filter(
      (v) => v.attacker === poke1.name && v.multiplier > 1
    );
    const advantage2 = typeAdvantages.filter(
      (v) => v.attacker === poke2.name && v.multiplier > 1
    );

    const poke1Name = this.capitalizeName(poke1.name);
    const poke2Name = this.capitalizeName(poke2.name);

    if (advantage1.length > advantage2.length) {
      generalAdvantage = `${poke1Name} tem vantagem de tipo`;
    } else if (advantage2.length > advantage1.length) {
      generalAdvantage = `${poke2Name} tem vantagem de tipo`;
    } else if (advantage1.length === 0 && advantage2.length === 0) {
      generalAdvantage = "Nenhum Pokémon tem vantagem de tipo";
    } else {
      generalAdvantage = "Ambos têm vantagens de tipo";
    }

    return {
      statsComparison:
        total1 > total2
          ? `${poke1Name} tem stats superiores (${total1} vs ${total2})`
          : total1 < total2
          ? `${poke2Name} tem stats superiores (${total2} vs ${total1})`
          : "Stats equivalentes",
      typeAdvantage: generalAdvantage,
      typeDetails: typeAdvantages,
      recommendation: this.determineBattleRecommendation(
        poke1,
        poke2,
        typeAdvantages,
        total1,
        total2
      ),
    };
  }

  // Método utilitário para capitalizar nomes
  capitalizeName(name) {
    return name.charAt(0).toUpperCase() + name.slice(1);
  }
}

// Exporta uma instância única do serviço
export default new BattleService();