/*
 * Guide: the price calculator. No libraries.
 *
 * Every price the calculator can give is already in the table beside it, so the guide reads and
 * works without this file. Here the result panel appears, adds the plan to the pool size, multiplies
 * by twelve, adds any one-off jobs, and settles in when it changes. "Get a free quote for this" carries
 * the choice down into the quote form at the foot of the page.
 */
(() => {
  'use strict';

  const calc = document.querySelector('[data-cost-calc]');
  if (!calc) return;

  const result = calc.querySelector('[data-calc-result]');
  const monthOut = calc.querySelector('[data-calc-month]');
  const yearOut = calc.querySelector('[data-calc-year]');
  const summary = calc.querySelector('[data-calc-summary]');
  const quote = calc.querySelector('[data-calc-quote]');
  if (!result || !monthOut || !yearOut) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const money = (n) => `$${n.toLocaleString('en-US')}`;
  const list = (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);

  /* A short settle-in for a figure that has just changed. Never for reduced motion. */
  const settle = (el) => {
    if (reducedMotion.matches || typeof el.animate !== 'function') return;
    el.animate([{ opacity: 0, transform: 'translateY(0.2em)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(0.22, 0.7, 0.2, 1)' });
  };

  const read = () => {
    const plan = calc.querySelector('input[name="calc-plan"]:checked');
    const size = calc.querySelector('input[name="calc-size"]:checked');
    const extras = [...calc.querySelectorAll('input[name="calc-extra"]:checked')];
    const month = Number(plan.dataset.price) + Number(size.dataset.add);
    const year = month * 12 + extras.reduce((sum, x) => sum + Number(x.dataset.cost), 0);
    const from = extras.some((x) => x.dataset.from);
    return { plan, size, extras, month, year, from };
  };

  const update = (animate) => {
    const { plan, size, extras, month, year, from } = read();
    const monthText = money(month);
    const yearText = `${from ? 'From ' : ''}${money(year)}`;
    if (monthOut.value !== monthText) { monthOut.value = monthText; if (animate) settle(monthOut); }
    if (yearOut.value !== yearText) { yearOut.value = yearText; if (animate) settle(yearOut); }
    if (summary) {
      const extra = extras.length ? `, plus ${list(extras.map((x) => x.dataset.label))}` : '';
      summary.textContent = `${plan.dataset.label} for a pool ${size.dataset.label}, for 12 months${extra}.`;
    }
  };

  calc.addEventListener('change', () => update(true));
  result.hidden = false;
  update(false);

  /* Carry the choice into the quote form, if the page has one, without overwriting anything typed there. */
  if (quote) {
    quote.addEventListener('click', () => {
      const { plan, size, extras, month, year, from } = read();
      const planField = document.getElementById('quote-plan');
      const sizeField = document.getElementById('quote-size');
      const message = document.getElementById('quote-message');
      if (planField) planField.value = plan.value;
      if (sizeField) sizeField.value = size.value;
      if (message && !message.value) {
        const extra = extras.length ? ` I'd also like ${list(extras.map((x) => x.dataset.label))}.` : '';
        message.value = `From your calculator: ${plan.dataset.label.toLowerCase()} at ${money(month)} a month, ${from ? 'from ' : ''}${money(year)} for the first year.${extra}`;
      }
    });
  }
})();
