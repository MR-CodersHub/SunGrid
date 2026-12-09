/* ==========================================================================
   SUNGRID FORM VALIDATION, PASSWORD METER, COUNTDOWN & QUOTE PRE-FILL
   ========================================================================== */

(function () {
  'use strict';

  function setError(fieldEl, message) {
    const wrapper = fieldEl.closest('.form-field');
    if (!wrapper) return;
    wrapper.classList.add('has-error');
    const errEl = wrapper.querySelector('.form-error');
    if (errEl) errEl.textContent = message;
  }

  function clearError(fieldEl) {
    const wrapper = fieldEl.closest('.form-field');
    if (!wrapper) return;
    wrapper.classList.remove('has-error');
    const errEl = wrapper.querySelector('.form-error');
    if (errEl) errEl.textContent = '';
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
  }

  function attachLiveClear(form) {
    form.querySelectorAll('input, select, textarea').forEach((el) => {
      el.addEventListener('input', () => clearError(el));
      el.addEventListener('change', () => clearError(el));
    });
  }

  /* ------------------------------------------------------------------------
     1. QUOTE PRE-FILL FROM CALCULATOR OR PRICING/SOLUTIONS
     ------------------------------------------------------------------------ */
  function initQuoteForm() {
    const form = document.getElementById('quote-request-form');
    if (!form) return;
    attachLiveClear(form);

    const params = new URLSearchParams(window.location.search);
    if (params.get('property')) {
      const prop = form.querySelector('#q-property');
      if (prop) prop.value = params.get('property');
    }
    if (params.get('bill')) {
      const bill = form.querySelector('#q-bill');
      if (bill) bill.value = params.get('bill');
    }
    if (params.get('capacity')) {
      const cap = form.querySelector('#q-capacity');
      if (cap) cap.value = `${params.get('capacity')} kW`;
    }
    if (params.get('solution')) {
      const solMap = {
        residential: 'Rooftop Grid-Tie',
        commercial: 'Commercial Carport / Flat Roof',
        industrial: 'Industrial Ground/Roof Array',
        hybrid: 'Hybrid Solar + LFP Storage',
        offgrid: 'Off-Grid Autonomous System',
        utility: 'Industrial Ground/Roof Array'
      };
      const installType = form.querySelector('#q-install-type');
      if (installType && solMap[params.get('solution')]) {
        installType.value = solMap[params.get('solution')];
      }
    }
    if (params.get('product') || params.get('package')) {
      const notes = form.querySelector('#q-notes');
      const item = params.get('product') || params.get('package');
      if (notes) notes.value = `Interested in: ${item}`;
    }

    // Dynamic 3-step visual progress stepper
    function syncQuoteStepper() {
      const s1 = document.getElementById('q-step-1');
      const s2 = document.getElementById('q-step-2');
      const s3 = document.getElementById('q-step-3');
      if (!s1 || !s2 || !s3) return;

      const step1Done =
        Boolean((document.getElementById('q-install-type') || {}).value) &&
        Boolean((document.getElementById('q-location') || {}).value) &&
        Boolean((document.getElementById('q-bill') || {}).value);

      const step2Done = Boolean((document.getElementById('q-roof-material') || {}).value) && step1Done;

      const step3Done =
        Boolean((document.getElementById('q-name') || {}).value) &&
        Boolean((document.getElementById('q-email') || {}).value) &&
        Boolean((document.getElementById('q-phone') || {}).value);

      s1.classList.toggle('is-complete', step1Done);
      s2.classList.toggle('is-active', step1Done && !step2Done);
      s2.classList.toggle('is-complete', step2Done);
      s3.classList.toggle('is-active', step1Done && !step3Done);
      s3.classList.toggle('is-complete', step3Done);
    }

    form.addEventListener('input', syncQuoteStepper);
    form.addEventListener('change', syncQuoteStepper);
    syncQuoteStepper();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const requiredIds = ['q-install-type', 'q-property', 'q-location', 'q-bill', 'q-name', 'q-email', 'q-phone'];
      requiredIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el || !el.value.trim()) {
          if (el) setError(el, 'This field is required.');
          valid = false;
        }
      });

      const emailEl = document.getElementById('q-email');
      if (emailEl && emailEl.value.trim() && !isValidEmail(emailEl.value)) {
        setError(emailEl, 'Please enter a valid email address.');
        valid = false;
      }

      if (!valid) {
        if (window.SunGridUI) window.SunGridUI.showToast('Please review the highlighted fields before submitting.', 'warn');
        return;
      }

      const name = document.getElementById('q-name').value.trim();
      const cap = document.getElementById('q-capacity').value.trim() || 'Custom Engineering Assessment';
      const successBox = document.getElementById('quote-success-box');
      if (successBox) {
        document.getElementById('quote-ref-id').textContent = `SG-${Math.floor(100000 + Math.random() * 900000)}`;
        document.getElementById('quote-summary-text').textContent = `Thank you, ${name}. Your preliminary engineering packet (${cap}) has been assigned to a NABCEP-certified SunGrid project engineer. Expect your shade study & itemized proposal within 24 business hours.`;
        form.style.display = 'none';
        successBox.style.display = 'block';
      }
      if (window.SunGridUI) window.SunGridUI.showToast('Quotation request submitted successfully!');
    });
  }

  /* ------------------------------------------------------------------------
     2. CONTACT FORM
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    attachLiveClear(form);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      ['c-name', 'c-email', 'c-topic', 'c-message'].forEach((id) => {
        const el = document.getElementById(id);
        if (!el || !el.value.trim()) {
          if (el) setError(el, 'Required field.');
          valid = false;
        }
      });

      const email = document.getElementById('c-email');
      if (email && email.value.trim() && !isValidEmail(email.value)) {
        setError(email, 'Enter a valid email address.');
        valid = false;
      }

      if (!valid) return;

      const statusBox = document.getElementById('contact-success-box');
      if (statusBox) {
        statusBox.style.display = 'flex';
      }
      form.reset();
      if (window.SunGridUI) window.SunGridUI.showToast('Message received. Our solar engineering desk will reply shortly.');
    });
  }

  /* ------------------------------------------------------------------------
     3. LOGIN & SIGN UP FORMS + PASSWORD VISIBILITY + STRENGTH METER
     ------------------------------------------------------------------------ */
  function initPasswordToggles() {
    document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-toggle-password');
        const input = document.getElementById(targetId);
        if (!input) return;
        const isPass = input.type === 'password';
        input.type = isPass ? 'text' : 'password';
        btn.setAttribute('aria-label', isPass ? 'Hide password' : 'Show password');
      });
    });
  }

  function initLoginForm() {
    const form = document.getElementById('login-form');
    if (!form) return;
    attachLiveClear(form);

    const forgotBtn = document.getElementById('forgot-password-trigger');
    const forgotPanel = document.getElementById('forgot-password-panel');
    const forgotSend = document.getElementById('forgot-send-btn');

    if (forgotBtn && forgotPanel) {
      forgotBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const isVisible = forgotPanel.style.display === 'block';
        forgotPanel.style.display = isVisible ? 'none' : 'block';
      });
    }

    if (forgotSend) {
      forgotSend.addEventListener('click', () => {
        const recEmail = document.getElementById('recovery-email');
        if (!recEmail || !isValidEmail(recEmail.value)) {
          if (window.SunGridUI) window.SunGridUI.showToast('Enter a valid email to send recovery instructions.', 'warn');
          return;
        }
        if (window.SunGridUI) window.SunGridUI.showToast(`Password reset instructions sent to ${recEmail.value.trim()}.`);
        forgotPanel.style.display = 'none';
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const userEl = document.getElementById('login-identity');
      const passEl = document.getElementById('login-password');

      if (!userEl.value.trim() || userEl.value.trim().length < 3) {
        setError(userEl, 'Enter your registered email or username.');
        valid = false;
      }
      if (!passEl.value || passEl.value.length < 6) {
        setError(passEl, 'Password must be at least 6 characters.');
        valid = false;
      }

      if (!valid) return;

      const feedback = document.getElementById('auth-feedback');
      if (feedback) {
        feedback.style.display = 'flex';
      }
      if (window.SunGridUI) window.SunGridUI.showToast('Sign-in verified cleanly!');
    });
  }

  function initSignupForm() {
    const form = document.getElementById('signup-form');
    if (!form) return;
    attachLiveClear(form);

    const passInput = document.getElementById('su-password');
    const strengthFill = document.getElementById('su-strength-fill');
    const strengthLabel = document.getElementById('su-strength-label');

    if (passInput && strengthFill) {
      passInput.addEventListener('input', () => {
        const val = passInput.value;
        let score = 0;
        if (val.length >= 8) score += 25;
        if (/[A-Z]/.test(val)) score += 25;
        if (/[0-9]/.test(val)) score += 25;
        if (/[^A-Za-z0-9]/.test(val)) score += 25;

        strengthFill.style.width = `${score}%`;
        if (score <= 25) {
          strengthFill.style.backgroundColor = '#F27D76';
          if (strengthLabel) strengthLabel.textContent = 'Weak — add uppercase, numbers & symbols';
        } else if (score <= 50) {
          strengthFill.style.backgroundColor = '#F2B84B';
          if (strengthLabel) strengthLabel.textContent = 'Fair — add another character type';
        } else if (score <= 75) {
          strengthFill.style.backgroundColor = '#B6D957';
          if (strengthLabel) strengthLabel.textContent = 'Good password strength';
        } else {
          strengthFill.style.backgroundColor = '#174D3A';
          if (strengthLabel) strengthLabel.textContent = 'Strong cryptographic password';
        }
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const nameEl = document.getElementById('su-name');
      const emailEl = document.getElementById('su-email');
      const phoneEl = document.getElementById('su-phone');
      const passEl = document.getElementById('su-password');
      const confirmEl = document.getElementById('su-confirm');
      const termsEl = document.getElementById('su-terms');

      if (!nameEl.value.trim() || nameEl.value.trim().length < 2) {
        setError(nameEl, 'Please enter your full name.');
        valid = false;
      }
      if (!isValidEmail(emailEl.value)) {
        setError(emailEl, 'Please enter a valid email address.');
        valid = false;
      }
      if (!phoneEl.value.trim() || phoneEl.value.replace(/\D/g, '').length < 7) {
        setError(phoneEl, 'Please enter a valid phone number.');
        valid = false;
      }
      if (!passEl.value || passEl.value.length < 8) {
        setError(passEl, 'Password must be at least 8 characters.');
        valid = false;
      }
      if (confirmEl.value !== passEl.value || !confirmEl.value) {
        setError(confirmEl, 'Passwords do not match.');
        valid = false;
      }
      if (!termsEl.checked) {
        setError(termsEl, 'You must accept the Terms of Service & Privacy Policy.');
        valid = false;
      }

      if (!valid) {
        if (window.SunGridUI) window.SunGridUI.showToast('Please correct the form errors to register.', 'warn');
        return;
      }

      const feedback = document.getElementById('signup-feedback');
      if (feedback) feedback.style.display = 'flex';
      form.reset();
      if (strengthFill) strengthFill.style.width = '0%';
      if (window.SunGridUI) window.SunGridUI.showToast('Account created! Welcome to SunGrid.');
    });
  }

  /* ------------------------------------------------------------------------
     4. NEWSLETTER & COMING SOON COUNTDOWN
     ------------------------------------------------------------------------ */
  function initNewsletterForms() {
    document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        if (!input || !isValidEmail(input.value)) {
          if (window.SunGridUI) window.SunGridUI.showToast('Please enter a valid email address.', 'warn');
          return;
        }
        if (window.SunGridUI) window.SunGridUI.showToast(`Confirmed! ${input.value.trim()} added to SunGrid updates.`);
        input.value = '';
      });
    });
  }

  function initCountdown() {
    const wrap = document.getElementById('coming-soon-countdown');
    if (!wrap) return;

    const targetTime = Date.now() + (28 * 24 * 60 * 60 + 14 * 60 * 60 + 42 * 60) * 1000;
    const dEl = document.getElementById('cd-days');
    const hEl = document.getElementById('cd-hours');
    const mEl = document.getElementById('cd-mins');
    const sEl = document.getElementById('cd-secs');

    function tick() {
      const diff = Math.max(0, targetTime - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      dEl.textContent = String(days).padStart(2, '0');
      hEl.textContent = String(hours).padStart(2, '0');
      mEl.textContent = String(mins).padStart(2, '0');
      sEl.textContent = String(secs).padStart(2, '0');
    }
    tick();
    setInterval(tick, 1000);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPasswordToggles();
    initQuoteForm();
    initContactForm();
    initLoginForm();
    initSignupForm();
    initNewsletterForms();
    initCountdown();
  });
})();
