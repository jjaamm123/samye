import { useState, useEffect } from 'react';
import { CurrencyContext } from './currency-context';

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState(
    () => localStorage.getItem('app_currency') || 'USD'
  );

  useEffect(() => {
    localStorage.setItem('app_currency', currency);
  }, [currency]);

  const toggleCurrency = () => {
    setCurrency((prev) => (prev === 'USD' ? 'NPR' : 'USD'));
  };

  const formatAmount = (amountInUSD) => {
    if (amountInUSD == null || Number.isNaN(Number(amountInUSD))) return '';
    const NPR_RATE = 133.5;
    if (currency === 'USD') {
      return `$${Number(amountInUSD).toLocaleString('en-US')}`;
    }
    return `Rs ${Math.round(Number(amountInUSD) * NPR_RATE).toLocaleString('en-IN')}`;
  };

  const formatPrice = (priceInUSD) => {
    const amount =
      typeof priceInUSD === 'object' && priceInUSD !== null
        ? priceInUSD.amount
        : priceInUSD;
    return formatAmount(amount);
  };

  return (
    <CurrencyContext.Provider
      value={{ currency, toggleCurrency, formatPrice, formatAmount }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};
