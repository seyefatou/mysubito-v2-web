export const formatPrice = (price: number, useSuffix: boolean = true) => {
  // Si on veut utiliser les suffixes pour les grands montants
  if (useSuffix && price >= 100000) {
    if (price >= 1000000000) {
      // Milliards (G)
      return `${(price / 1000000000).toFixed(1)}G F CFA`;
    } else if (price >= 1000000) {
      // Millions (M)
      return `${(price / 1000000).toFixed(1)}M F CFA`;
    } else if (price >= 1000) {
      // Milliers (k)
      return `${(price / 1000).toFixed(1)}k F CFA`;
    }
  }

  // Format standard pour les petits montants
  return price.toLocaleString("fr-FR", {
    style: "currency",
    currency: "XOF",
  });
};

// Fonction spécifique pour le dashboard avec suffixes
export const formatPriceWithSuffix = (price: number) => {
  return formatPrice(price, true);
};

// Fonction pour garder le format original sans suffixes
export const formatPriceOriginal = (price: number) => {
  return formatPrice(price, false);
};
