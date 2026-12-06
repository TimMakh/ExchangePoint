import { CBR_JSON_URL, CURRENCIES } from './config.js';

export async function fetchMarketRates() {
  const res = await fetch(CBR_JSON_URL);

  if (!res.ok) {
    throw new Error('не получилось загрузить курс');
  }

  const json = await res.json();
  const rates = {};

  for (const valuta of CURRENCIES) {
    const row = json.Valute[valuta];
    if (!row) {
      continue;
    }
    rates[valuta] = row.Value / row.Nominal;
  }

  return {
    rates: rates,
    date: json.Date,
  };
}