export const formatINR = (value) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value || 0);
};

export const toCrore = (value) => `${(value / 10000000).toFixed(2)} Cr`;
