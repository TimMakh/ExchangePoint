import { CURRENCIES } from './config.js';
import { fetchMarketRates } from './api.js';
import { buildRateRows, ratesWithMargin, calcObmen } from './rates.js';
import {
  renderRatesTable,
  setRatesUpdated,
  setStatus,
  getMarginRub,
  getSellCurrency,
  getBuyCurrency,
  syncCalcCurrencyTags,
  bindControls,
  updateCalcHint,
  updateCalcResult,
  setCalcAmountOut,
} from './ui.js';

let kursyCBR = null;

function drawTable() {
  if (!kursyCBR) {
    return;
  }

  const tbody = document.querySelector('#rates-tbody');
  const n = getMarginRub();
  const rows = buildRateRows(kursyCBR, CURRENCIES, n);
  renderRatesTable(tbody, rows);
}

async function loadRates() {
  setStatus('загрузка...', '');

  try {
    const answer = await fetchMarketRates();
    kursyCBR = answer.rates;

    drawTable();
    setRatesUpdated(answer.date);
    setStatus('готово', 'success');

    calc();
  } catch (err) {
    setStatus(err.message, 'error');
  }
}

function calc() {
  const prodaju = getSellCurrency();
  const pokupaju = getBuyCurrency();
  syncCalcCurrencyTags();

  const n = getMarginRub();
  const vvod = Number(document.querySelector('#calc-amount-in').value);

  if (prodaju !== 'RUB' && kursyCBR && kursyCBR[prodaju] === undefined) {
    updateCalcHint('Нет курса для ' + prodaju);
    setCalcAmountOut(0);
    updateCalcResult(0, pokupaju);
    return;
  }

  if (pokupaju !== 'RUB' && kursyCBR && kursyCBR[pokupaju] === undefined) {
    updateCalcHint('Нет курса для ' + pokupaju);
    setCalcAmountOut(0);
    updateCalcResult(0, pokupaju);
    return;
  }

  if (!kursyCBR) {
    updateCalcHint('Курс: —');
    setCalcAmountOut(0);
    updateCalcResult(0, pokupaju);
    return;
  }

  const result = calcObmen(prodaju, pokupaju, vvod, kursyCBR, n);

  if (prodaju === 'RUB') {
    const sell = ratesWithMargin(kursyCBR[pokupaju], n).sell;
    updateCalcHint('Отдаёте ₽, покупаем ' + pokupaju + ' по ' + sell.toFixed(2) + ' ₽');
  } else if (pokupaju === 'RUB') {
    const buy = ratesWithMargin(kursyCBR[prodaju], n).buy;
    updateCalcHint('Продаёте ' + prodaju + ' по ' + buy.toFixed(2) + ' ₽, получаете ₽');
  } else {
    updateCalcHint('Меняем ' + prodaju + ' → ' + pokupaju + ' через рубль');
  }

  setCalcAmountOut(result);
  updateCalcResult(result, pokupaju);
}

document.addEventListener('DOMContentLoaded', function () {
  bindControls(loadRates, calc);

  loadRates();
});