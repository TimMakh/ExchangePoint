import { MARGIN_RUB } from './config.js';

function fix2(chislo) {
  return Number(chislo).toFixed(2);
}

export function renderRatesTable(tbody, rows) {
  tbody.innerHTML = '';

  if (rows.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 4;
    td.textContent = 'нет данных';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const tr = document.createElement('tr');

    const td1 = document.createElement('td');
    td1.textContent = row.currency;

    const td2 = document.createElement('td');
    td2.className = 'rate-buy';
    td2.textContent = fix2(row.buy);

    const td3 = document.createElement('td');
    td3.className = 'rate-sell';
    td3.textContent = fix2(row.sell);

    const td4 = document.createElement('td');
    td4.className = 'rate-market';
    td4.textContent = fix2(row.market);

    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);
    tbody.appendChild(tr);
  }
}

export function setRatesUpdated(dateStr) {
  const el = document.querySelector('#rates-updated');
  if (!el) return;

  const d = new Date(dateStr);
  el.textContent = d.toLocaleString('ru-RU');
  el.setAttribute('datetime', dateStr);
}

export function setStatus(text, tip) {
  const bar = document.querySelector('#status-bar');
  if (!bar) return;

  bar.textContent = text;
  bar.classList.remove('is-error', 'is-success');

  if (tip === 'error') {
    bar.classList.add('is-error');
  }
  if (tip === 'success') {
    bar.classList.add('is-success');
  }
}

export function getMarginRub() {
  return MARGIN_RUB;
}

export function getSellCurrency() {
  return document.querySelector('#calc-sell').value;
}

export function getBuyCurrency() {
  return document.querySelector('#calc-buy').value;
}

export function syncCalcCurrencyTags() {
  document.querySelector('#calc-currency-in').textContent = getSellCurrency();
  document.querySelector('#calc-currency-out').textContent = getBuyCurrency();
}

export function bindControls(onRefresh, onCalc) {
  document.querySelector('[data-action="refresh-rates"]').addEventListener('click', onRefresh);

  document.querySelector('#calc-swap').addEventListener('click', function () {
    const sellSel = document.querySelector('#calc-sell');
    const buySel = document.querySelector('#calc-buy');
    const old = sellSel.value;
    sellSel.value = buySel.value;
    buySel.value = old;
    onCalc();
  });

  document.querySelector('#calc-submit').addEventListener('click', onCalc);
  document.querySelector('#calc-amount-in').addEventListener('input', onCalc);
  document.querySelector('#calc-sell').addEventListener('change', onCalc);
  document.querySelector('#calc-buy').addEventListener('change', onCalc);
}

export function updateCalcHint(text) {
  document.querySelector('#calc-rate-hint').textContent = text;
}

export function updateCalcResult(sum, znak) {
  const block = document.querySelector('#calc-result');
  const cur = document.querySelector('#calc-result-currency');

  if (sum <= 0) {
    block.firstChild.textContent = '— ';
    cur.textContent = znak;
    return;
  }

  block.firstChild.textContent = fix2(sum) + ' ';
  cur.textContent = znak;
}

export function setCalcAmountOut(sum) {
  const pole = document.querySelector('#calc-amount-out');
  if (sum <= 0) {
    pole.value = '';
  } else {
    pole.value = fix2(sum);
  }
}