import { initLayout, refreshScrollReveal } from './main.js';

initLayout('about');

function setupSingleSelect(containerId, onChange) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.querySelectorAll('.calc-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.calc-option').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      onChange();
    });
  });
}

function setupMultiSelect(containerId, onChange) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.querySelectorAll('.calc-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      onChange();
    });
  });
}

function recalculate() {
  const typeBtn = document.querySelector('#calc-type .calc-option.active');
  const designBtn = document.querySelector('#calc-design .calc-option.active');
  const urgencyBtn = document.querySelector('#calc-urgency .calc-option.active');
  const extrasBtns = Array.from(document.querySelectorAll('#calc-extras .calc-option.active'));

  const basePrice = Number(typeBtn?.dataset.price || 0);
  const baseDays = Number(typeBtn?.dataset.days || 0);

  const designPrice = Number(designBtn?.dataset.price || 0);
  const designDays = Number(designBtn?.dataset.days || 0);

  const urgencyMult = Number(urgencyBtn?.dataset.multiplier || 1);
  const daysMult = Number(urgencyBtn?.dataset.daysMult || 1);

  const extrasPrice = extrasBtns.reduce((sum, b) => sum + Number(b.dataset.price || 0), 0);
  const extrasDays = extrasBtns.reduce((sum, b) => sum + Number(b.dataset.days || 0), 0);

  const total = Math.round((basePrice + designPrice + extrasPrice) * urgencyMult);
  const totalDays = Math.max(3, Math.round((baseDays + designDays + extrasDays) * daysMult));

  document.getElementById('calc-total-price').textContent = `${total.toLocaleString('ru-RU')} ₽`;
  document.getElementById('calc-total-days').textContent = `~${totalDays} дн.`;

  const summaryParts = [
    `• Тип: ${typeBtn?.dataset.label || ''}`,
    `• Дизайн: ${designBtn?.dataset.label || ''}`,
    `• Срочность: ${urgencyBtn?.dataset.label || ''}`,
  ];
  if (extrasBtns.length > 0) {
    summaryParts.push(`• Опции: ${extrasBtns.map((b) => b.dataset.label).join(', ')}`);
  }

  document.getElementById('calc-breakdown').innerHTML = summaryParts
    .map((line) => `<div style="margin-bottom: 4px;">${line}</div>`)
    .join('');
}

setupSingleSelect('calc-type', recalculate);
setupSingleSelect('calc-design', recalculate);
setupSingleSelect('calc-urgency', recalculate);
setupMultiSelect('calc-extras', recalculate);

recalculate();
refreshScrollReveal();
