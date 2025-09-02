export const filterUtils = {
  filterByPrice(item, range) {
    const cost = item.cost || 0;
    switch (range) {
      case "free":
        return cost === 0;
      case "cheap":
        return cost > 0 && cost <= 100;
      case "medium":
        return cost > 100 && cost <= 1000;
      case "expensive":
        return cost > 1000;
      default:
        return true;
    }
  },

  applyItemFilters(itens, { searchTerm, selectedCategory, priceRange }) {
    return itens.filter((item) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" ||
        (item.category &&
          item.category.name &&
          item.category.name === selectedCategory);

      const matchesPrice = this.filterByPrice(item, priceRange);

      // DEBUG: Log para itens que não passam no filtro de categoria
      if (!matchesCategory && selectedCategory !== "all") {
        console.log(
          `Item ${item.name} não passou no filtro. Categoria do item: ${item.category?.name}, Filtro: ${selectedCategory}`
        );
      }

      return matchesSearch && matchesCategory && matchesPrice;
    });
  },

  applyBerryFilters(berries, { searchTerm, berryFlavor }) {
    return berries.filter((berry) => {
      const matchesSearch = berry.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      
      const matchesFlavor =
        berryFlavor === "all" ||
        berry.flavors?.some(
          (f) => f.flavor.name === berryFlavor && f.potency > 0
        );

      return matchesSearch && matchesFlavor;
    });
  }
};
