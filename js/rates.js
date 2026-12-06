export function ratesWithMargin(cbr, n) {
  return {
    market: cbr,
    buy: cbr - n,
    sell: cbr + n,
  };
}

export function buildRateRows(allRates, valuty, n) {
  const table = [];

  for (const code of valuty) {
    const cbr = allRates[code];
    if (cbr === undefined) {
      continue;
    }

    const buy = cbr - n;
    const sell = cbr + n;

    table.push({
      currency: code,
      buy: buy,
      sell: sell,
      market: cbr,
    });
  }

  return table;
}

export function calcObmen(sellVal, buyVal, summa, allRates, n) {
  if (summa <= 0) {
    return 0;
  }

  if (sellVal === buyVal) {
    return summa;
  }

  if (sellVal === 'RUB') {
    const sell = ratesWithMargin(allRates[buyVal], n).sell;
    return summa / sell;
  }

  if (buyVal === 'RUB') {
    const buy = ratesWithMargin(allRates[sellVal], n).buy;
    return summa * buy;
  }

  const buySell = ratesWithMargin(allRates[sellVal], n).buy;
  const sellBuy = ratesWithMargin(allRates[buyVal], n).sell;
  const vRub = summa * buySell;
  return vRub / sellBuy;
}