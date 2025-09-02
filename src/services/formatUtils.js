export const formatUtils = {
  getCategoryIcon(category) {
    if (!category || !category.name) return "📦";

    const iconMap = {
      "pokeballs": "⚪",
      "medicine": "🏥",
      "berries": "🍓",
      "battle-items": "⚔️",
      "key-items": "🔑",
      "held-items": "💎",
      "evolution": "🔄",
      "species-specific": "🎯",
      "training": "💪",
      "plates": "🏛️",
      "collectibles": "🏆",
      "consumables": "🍯",
      "event-items": "⭐",
      "gameplay": "🎮",
      "plot-advancement": "📜",
      "unused": "❌",
      "loot": "💰",
      "all-mail": "📧",
      "vitamins": "💊",
      "healing": "❤️",
      "pp-recovery": "🔋",
      "revival": "✨",
      "status-cures": "🌟",
      "mulch": "🌱",
      "special-balls": "🌈",
      "standard-balls": "⚾",
      "dex-completion": "📚",
      "scarves": "🧣",
      "jewels": "💍",
      "mega-stones": "💎",
      "memories": "🧠",
      "z-crystals": "💠",
      "species-candies": "🍬",
      "catching-bonus": "🎯",
      "dynamax-crystals": "🔮"
    };

    return iconMap[category.name] || "📦";
  },

  formatCategoryName(categoryName) {
    if (categoryName === "all") return "Todas as categorias";

    return categoryName
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  },

  getEffectText(item) {
    if (item.effect_entries && item.effect_entries.length > 0) {
      const englishEffect = item.effect_entries.find(
        (e) => e.language.name === "en"
      );
      return englishEffect?.short_effect || "Sem descrição disponível";
    }
    return "Sem descrição disponível";
  }
};