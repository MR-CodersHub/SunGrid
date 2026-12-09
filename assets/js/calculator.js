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
      const netCost = Math.round(grossCost * 0.7);

      const annualSavingsYear1 = Math.min(monthlyBill * 12, Math.round(annualGeneration * tariff));
      let cumulative25 = 0;
      for (let yr = 0; yr < 25; yr++) {
        const genFactor = Math.pow(0.996, yr);
        const rateFactor = Math.pow(1.032, yr);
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
    [propertyEl, tariffInput, sunHoursInput, shadeInput, offsetRange, batterySelect].forEach((el) => {
      el.addEventListener('input', calculate);
      el.addEventListener('change', calculate);
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        propertyEl.value = 'residential';
        billRange.value = 280;
        billInput.value = 280;
        tariffInput.value = 0.21;
        sunHoursInput.value = 5.0;
        shadeInput.value = 0.92;
        offsetRange.value = 95;
        batterySelect.value = 15.4;
        calculate();
        if (window.SunGridUI) window.SunGridUI.showToast('Calculator reset to benchmark residential profile.');
      });
    }

    calculate();
  });
})();
