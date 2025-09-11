
export const formatCurrencyBR = (value: string | number) => {
  const number = typeof value === "string" ? parseFloat(value) : value;
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(number);
};

export const parseCurrencyInput = (input: string): number => {
  if (!input) return 0;
  const rawValue = input.replace(/\D/g, "");
  return parseFloat(rawValue) / 100; 
};

export const parseCurrencyBR = (value: string) => {
  if (!value) return 0;
  const normalized = value.replace(/\./g, "").replace(",", ".");
  return parseFloat(normalized) || 0;
};
