/* ==========================================================================
   SUNGRID INTERACTIVE SOLAR ENERGY & SAVINGS CALCULATOR (WITH RADIAL GAUGE)
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('solar-calculator-form');
    if (!form) return;

    const propertyEl = document.getElementById('calc-property');
    const billRange = document.getElementById('calc-bill-range');
    const billInput = document.getElementById('calc-bill');
    const tariffInput = document.getElementById('calc-tariff');
    const sunHoursInput = document.getElementById('calc-sun-hours');
    const shadeInput = document.getElementById('calc-shade');
    const offsetRange = document.getElementById('calc-offset');
    const offsetDisplay = document.getElementById('calc-offset-val');
    const batterySelect = document.getElementById('calc-battery');
    const creditSelect = document.getElementById('calc-credit');
    const escalatorSelect = document.getElementById('calc-escalator');
    const resetBtn = document.getElementById('calc-reset');

    const outKw = document.getElementById('out-kw');
    const outPanels = document.getElementById('out-panels');
    const outRoofArea = document.getElementById('out-area');
    const outMonthlyKwh = document.getElementById('out-monthly-kwh');
    const outAnnualGen = document.getElementById('out-annual-gen');
    const outGrossCost = document.getElementById('out-gross-cost');
    const outNetCost = document.getElementById('out-net-cost');
    const outAnnualSavings = document.getElementById('out-annual-savings');
    const out25YrSavings = document.getElementById('out-25yr-savings');
    const outPayback = document.getElementById('out-payback');
    const outCo2 = document.getElementById('out-co2');
    const outTrees = document.getElementById('out-trees');
    const outOffsetBar = document.getElementById('out-offset-bar');
    const outQuoteLink = document.getElementById('out-quote-link');
    const gaugeArc = document.getElementById('calc-gauge-arc');
    const gaugeLabel = document.getElementById('calc-gauge-label');

    function syncBillFromRange() {
      billInput.value = billRange.value;
      calculate();
    }

    function syncRangeFromBill() {
      const val = Math.max(40, Math.min(25000, parseFloat(billInput.value) || 220));
      billRange.value = Math.min(3000, val);
      calculate();
    }

    function calculate() {
      const property = propertyEl.value;
      const monthlyBill = Math.max(30, parseFloat(billInput.value) || 240);
      const tariff = Math.max(0.05, Math.min(0.95, parseFloat(tariffInput.value) || 0.19));
      const sunHours = Math.max(2.5, Math.min(7.5, parseFloat(sunHoursInput.value) || 4.8));
      const shadeFactor = parseFloat(shadeInput.value) || 0.92;
      const targetOffsetPct = parseInt(offsetRange.value, 10) || 95;
      const batteryKwh = parseFloat(batterySelect.value) || 0;

      if (offsetDisplay) offsetDisplay.textContent = `${targetOffsetPct}%`;

      const monthlyKwh = monthlyBill / tariff;
      const dailyTargetKwh = (monthlyKwh * (targetOffsetPct / 100)) / 30.437;
      const systemDerate = 0.84;
      const rawKw = dailyTargetKwh / (sunHours * shadeFactor * systemDerate);
      const systemKw = Math.max(2.9, Math.round(rawKw * 10) / 10);

      const panelCount = Math.ceil((systemKw * 1000) / 580);
      const roofSqM = Math.round(panelCount * 2.58);
      const roofSqFt = Math.round(roofSqM * 10.764);

      const annualGeneration = Math.round(systemKw * sunHours * shadeFactor * systemDerate * 365);

      let costPerWatt = 2.72;
      if (property === 'commercial' || systemKw >= 25) costPerWatt = 2.12;
      if (property === 'industrial' || systemKw >= 120) costPerWatt = 1.62;

      const solarCost = systemKw * 1000 * costPerWatt;
      const batteryCost = batteryKwh > 0 ? (batteryKwh / 15.4) * 6850 : 0;
      const grossCost = Math.round(solarCost + batteryCost);
      const creditRate = creditSelect ? (parseFloat(creditSelect.value) || 0) : 0.30;
      const escalatorRate = escalatorSelect ? (parseFloat(escalatorSelect.value) || 0.032) : 0.032;
      const netCost = Math.round(grossCost * (1 - creditRate));

      const annualSavingsYear1 = Math.min(monthlyBill * 12, Math.round(annualGeneration * tariff));
      let cumulative25 = 0;
      for (let yr = 0; yr < 25; yr++) {
        const genFactor = Math.pow(0.996, yr);
        const rateFactor = Math.pow(1 + escalatorRate, yr);
        cumulative25 += annualSavingsYear1 * genFactor * rateFactor;
      }
      const savings25Yr = Math.round(cumulative25 - netCost);
      const paybackYears = Math.max(2.1, Math.round((netCost / Math.max(500, annualSavingsYear1)) * 10) / 10);

      const annualCo2Tons = Math.round(annualGeneration * 0.00041 * 10) / 10;
      const treesEquiv = Math.round(annualCo2Tons * 45);

      outKw.textContent = `${systemKw.toFixed(1)} kW`;
      outPanels.textContent = `${panelCount} panels (580W)`;
      outRoofArea.textContent = `${roofSqM} m² (${roofSqFt.toLocaleString()} sq ft)`;
      outMonthlyKwh.textContent = `${Math.round(monthlyKwh).toLocaleString()} kWh / mo`;
      outAnnualGen.textContent = `${annualGeneration.toLocaleString()} kWh / yr`;
      outGrossCost.textContent = `$${grossCost.toLocaleString()}`;
      outNetCost.textContent = `$${netCost.toLocaleString()}`;
      outAnnualSavings.textContent = `$${annualSavingsYear1.toLocaleString()} / yr`;
      out25YrSavings.textContent = `$${Math.max(0, savings25Yr).toLocaleString()}`;
      outPayback.textContent = `~${paybackYears} Years`;
      outCo2.textContent = `${annualCo2Tons} tons / yr`;
      outTrees.textContent = `${treesEquiv.toLocaleString()} mature trees`;

      if (outOffsetBar) outOffsetBar.style.width = `${targetOffsetPct}%`;

      if (gaugeArc) {
        const radius = 38;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (targetOffsetPct / 100) * circumference;
        gaugeArc.style.strokeDasharray = `${circumference}`;
        gaugeArc.style.strokeDashoffset = `${offset}`;
      }
      if (gaugeLabel) gaugeLabel.textContent = `${targetOffsetPct}%`;

      if (outQuoteLink) {
        const qs = new URLSearchParams({
          property,
          bill: monthlyBill,
          capacity: systemKw.toFixed(1),
          battery: batteryKwh > 0 ? `${batteryKwh} kWh Storage` : 'None'
        });
        outQuoteLink.href = `request-quote.html?${qs.toString()}`;
      }
    }

    billRange.addEventListener('input', syncBillFromRange);
    billInput.addEventListener('input', syncRangeFromBill);
    [propertyEl, tariffInput, sunHoursInput, shadeInput, offsetRange, batterySelect, creditSelect, escalatorSelect].filter(Boolean).forEach((el) => {
      el.addEventListener('input', calculate);
      el.addEventListener('change', calculate);
    });

    const presetButtons = document.querySelectorAll('[data-calc-preset]');
    const presetProfiles = {
      villa: { property: 'residential', bill: 280, tariff: 0.21, sun: '5.0', shade: '0.92', offset: 95, battery: '15.4', credit: '0.30', escalator: '0.032' },
      'ev-home': { property: 'residential', bill: 480, tariff: 0.26, sun: '5.0', shade: '0.92', offset: 100, battery: '30.8', credit: '0.30', escalator: '0.042' },
      commercial: { property: 'commercial', bill: 1850, tariff: 0.19, sun: '5.0', shade: '1.0', offset: 90, battery: '30.8', credit: '0.40', escalator: '0.032' },
      industrial: { property: 'industrial', bill: 4600, tariff: 0.16, sun: '6.1', shade: '1.0', offset: 85, battery: '46.2', credit: '0.40', escalator: '0.042' }
    };

    function applyPreset(key) {
      const p = presetProfiles[key];
      if (!p) return;
      propertyEl.value = p.property;
      billInput.value = p.bill;
      billRange.value = Math.min(3000, p.bill);
      tariffInput.value = p.tariff;
      sunHoursInput.value = p.sun;
      shadeInput.value = p.shade;
      offsetRange.value = p.offset;
      batterySelect.value = p.battery;
      if (creditSelect) creditSelect.value = p.credit;
      if (escalatorSelect) escalatorSelect.value = p.escalator;
      presetButtons.forEach((btn) => {
        const active = btn.getAttribute('data-calc-preset') === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      calculate();
    }

    presetButtons.forEach((btn) => {
      btn.addEventListener('click', () => applyPreset(btn.getAttribute('data-calc-preset')));
    });

    document.querySelectorAll('[data-apply-sun]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const hours = btn.getAttribute('data-apply-sun');
        if (hours) sunHoursInput.value = hours;
        calculate();
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (window.SunGridUI) window.SunGridUI.showToast(`Applied ${hours} peak sun hrs/day benchmark.`);
      });
    });

    document.querySelectorAll('[data-ec-wealth]').forEach((stage) => {
      const buttons = stage.querySelectorAll('[data-ec-curve]');
      const solarPath = stage.querySelector('[data-ec-solar-path]');
      const utilPath = stage.querySelector('[data-ec-util-path]');
      const beDot = stage.querySelector('[data-ec-be-dot]');
      const beVal = stage.querySelector('[data-ec-be-val]');
      const netVal = stage.querySelector('[data-ec-net-val]');
      const rateVal = stage.querySelector('[data-ec-rate-val]');

      const curves = {
        standard: {
          solar: 'M52 178 C160 156, 300 110, 440 62 C520 36, 580 26, 616 20',
          util: 'M52 170 C180 162, 340 138, 480 106 C540 92, 584 78, 616 68',
          cx: '204',
          cy: '144',
          be: '~6.4 Years',
          net: '$66,800',
          rate: '+3.2% / yr'
        },
        'high-tariff': {
          solar: 'M52 178 C150 144, 280 88, 420 42 C510 22, 576 16, 616 14',
          util: 'M52 170 C170 156, 320 120, 460 78 C530 58, 580 44, 616 36',
          cx: '164',
          cy: '138',
          be: '~4.8 Years',
          net: '$98,400',
          rate: '+5.1% / yr'
        },
        commercial: {
          solar: 'M52 178 C140 130, 270 72, 410 34 C500 18, 572 14, 616 12',
          util: 'M52 170 C165 150, 310 112, 455 68 C525 48, 578 36, 616 28',
          cx: '142',
          cy: '132',
          be: '~3.6 Years',
          net: '$412,000',
          rate: 'MACRS + 30% ITC'
        }
      };

      function selectCurve(key) {
        const c = curves[key] || curves.standard;
        buttons.forEach((b) => {
          const active = b.getAttribute('data-ec-curve') === key;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        if (solarPath) solarPath.setAttribute('d', c.solar);
        if (utilPath) utilPath.setAttribute('d', c.util);
        if (beDot) {
          beDot.setAttribute('cx', c.cx);
          beDot.setAttribute('cy', c.cy);
        }
        if (beVal) beVal.textContent = c.be;
        if (netVal) netVal.textContent = c.net;
        if (rateVal) rateVal.textContent = c.rate;
      }

      buttons.forEach((b) => {
        b.addEventListener('click', () => selectCurve(b.getAttribute('data-ec-curve')));
      });
      selectCurve('standard');
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        applyPreset('villa');
        if (window.SunGridUI) window.SunGridUI.showToast('Calculator reset to benchmark residential profile.');
      });
    }

    calculate();
  });
})();
