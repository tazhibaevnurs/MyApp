const currencyRates: Record<string, number> = {
  USD: 93,
  EUR: 101,
  RUB: 1,
};

export const convertToRub = (amount: number, currency: string) =>
  amount * (currencyRates[currency] ?? 1);
