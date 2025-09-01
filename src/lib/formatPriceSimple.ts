export const formatPriceSimple = (price: number) => {
  // Format standard pour les petits montants
  const formattedPrice = price.toLocaleString("fr-FR", {
    style: "currency",
    currency: "XOF",
  });
  return formattedPrice;
};
