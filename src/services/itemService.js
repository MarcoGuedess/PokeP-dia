export const itemService = {
  async fetchCategories() {
    try {
      const res = await fetch("https://pokeapi.co/api/v2/item-category?limit=54");
      const json = await res.json();
      
      const categoryNames = json.results.map((cat) => cat.name);
      console.log("Categorias carregadas:", categoryNames);
      
      return ["all", ...categoryNames];
    } catch (err) {
      console.error("Erro ao carregar categorias:", err);
      // Fallback para categorias hardcoded se a API falhar
      return [
        "all",
        "pokeballs",
        "medicine",
        "berries",
        "battle-items",
        "key-items",
      ];
    }
  },

  async fetchItens() {
    try {
      const res = await fetch("https://pokeapi.co/api/v2/item?limit=250");
      const json = await res.json();

      const detalhes = await Promise.all(
        json.results.map(async (item) => {
          try {
            const resItem = await fetch(item.url);
            const itemData = await resItem.json();

            console.log(`Item ${itemData.name} - Categoria:`, itemData.category);

            return {
              ...itemData,
              type: "item",
            };
          } catch (err) {
            return null;
          }
        })
      );

      return detalhes.filter((item) => item !== null);
    } catch (err) {
      console.error("Erro ao carregar itens:", err);
      return [];
    }
  },

  async fetchBerries() {
    try {
      const res = await fetch("https://pokeapi.co/api/v2/berry?limit=64");
      const json = await res.json();

      const detalhes = await Promise.all(
        json.results.map(async (berry) => {
          try {
            const resBerry = await fetch(berry.url);
            const berryData = await resBerry.json();

            const resItem = await fetch(
              `https://pokeapi.co/api/v2/item/${berry.name}-berry`
            );
            const itemData = await resItem.json();

            return {
              ...berryData,
              sprite: itemData.sprites?.default || null,
              cost: itemData.cost || 0,
              effect:
                itemData.effect_entries?.find((e) => e.language.name === "en")
                  ?.short_effect || "Berry effect",
              type: "berry",
            };
          } catch (err) {
            return null;
          }
        })
      );

      return detalhes.filter((berry) => berry !== null);
    } catch (err) {
      console.error("Erro ao carregar berries:", err);
      return [];
    }
  }
};
