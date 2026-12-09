/* ==========================================================================
   STANDALONE AUTHENTICATION UI
   Shared toast utility + password visibility + login email format check.
   Form validation itself is handled by the existing forms.js.
   ========================================================================== */

(function () {
  'use strict';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function ensureToastRegion() {
    let region = document.querySelector('.toast-region');
    if (!region) {
      region = document.createElement('div');
      region.className = 'toast-region';
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      document.body.appendChild(region);
    }
    return region;
  }

  function showToast(message, variant = 'success') {
    const region = ensureToastRegion();
    const toast = document.createElement('div');
    toast.className = `toast toast--${variant}`;
    toast.innerHTML = `<span class="toast__dot" aria-hidden="true"></span><span>${escapeHtml(message)}</span>`;
    region.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  }

  window.SunGridUI = { showToast, escapeHtml };

  function setError(input, message) {
    const field = input.closest('.form-field');
    if (!field) return;
    field.classList.add('has-error');
    const error = field.querySelector('.form-error');
    if (error) error.textContent = message;
  }

  function initPasswordToggles() {
    document.querySelectorAll('[data-auth-password-toggle]').forEach((button) => {
      const input = document.getElementById(button.getAttribute('data-auth-password-toggle'));
      if (!input) return;

      button.addEventListener('click', () => {
        const visible = input.type === 'password';
        input.type = visible ? 'text' : 'password';
        button.classList.toggle('is-visible', visible);
        button.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
        button.setAttribute('aria-pressed', String(visible));
        input.focus();
      });
    });
  }

  function initLoginEmailFormat() {
    const form = document.getElementById('login-form');
    const input = document.getElementById('login-identity');
    if (!form || !input) return;

    form.addEventListener('submit', (event) => {
      const value = input.value.trim();
      if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        event.preventDefault();
        event.stopImmediatePropagation();
        setError(input, 'Enter a valid email address.');
        showToast('Enter a valid email address.', 'warn');
        input.focus();
      }
    });
  }

  function initRecoveryAccessibility() {
    const trigger = document.getElementById('forgot-password-trigger');
    const panel = document.getElementById('forgot-password-panel');
    if (!trigger || !panel) return;

    trigger.setAttribute('aria-controls', 'forgot-password-panel');
    trigger.addEventListener('click', () => {
      setTimeout(() => {
        const open = panel.style.display === 'block';
        trigger.setAttribute('aria-expanded', String(open));
        if (open) {
          const field = panel.querySelector('input');
          if (field) field.focus();
        }
      }, 0);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPasswordToggles();
    initLoginEmailFormat();
    initRecoveryAccessibility();
  });
})();
