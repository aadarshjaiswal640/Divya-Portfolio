'use strict';

// ─── EmailJS Config ───────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = 'service_uscrahw';
const EMAILJS_TEMPLATE_ID = 'template_kcgtwpt';
const EMAILJS_PUBLIC_KEY  = 'F_M20dDaEsHXweY8f';

// ─── Init EmailJS ─────────────────────────────────────────────────────────────
emailjs.init(EMAILJS_PUBLIC_KEY);

// ─── Toast helper ─────────────────────────────────────────────────────────────
function showToast(message, type) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const icon = type === 'success' ? '✓' : '✕';

  const toast = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.innerHTML =
    '<span class="toast-icon">' + icon + '</span>' +
    '<span>' + message + '</span>';

  container.appendChild(toast);

  setTimeout(function () {
    toast.classList.add('hiding');
    setTimeout(function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 320);
  }, 4500);
}

// ─── Sidebar toggle ───────────────────────────────────────────────────────────
const elementToggleFunc = function (elem) { elem.classList.toggle('active'); };

const sidebar    = document.querySelector('[data-sidebar]');
const sidebarBtn = document.querySelector('[data-sidebar-btn]');
sidebarBtn.addEventListener('click', function () { elementToggleFunc(sidebar); });

// ─── Contact form ─────────────────────────────────────────────────────────────
const form       = document.querySelector('[data-form]');
const formInputs = document.querySelectorAll('[data-form-input]');
const formBtn    = document.querySelector('[data-form-btn]');
const formBtnSpan = formBtn ? formBtn.querySelector('span') : null;

// Enable / disable Send button based on validity
if (form && formInputs.length && formBtn) {
  formInputs.forEach(function (input) {
    input.addEventListener('input', function () {
      formBtn.disabled = !form.checkValidity();
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // ── Validation ────────────────────────────────────────────────────────────
    const nameVal    = form.querySelector('[name="name"]').value.trim();
    const emailVal   = form.querySelector('[name="email"]').value.trim();
    const subjectVal = form.querySelector('[name="subject"]').value.trim();
    const messageVal = form.querySelector('[name="message"]').value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameVal || !emailVal || !subjectVal || !messageVal) {
      showToast('Please fill in all fields.', 'error');
      return;
    }
    if (!emailPattern.test(emailVal)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    // ── Loading state ─────────────────────────────────────────────────────────
    formBtn.disabled = true;
    if (formBtnSpan) formBtnSpan.textContent = 'Sending...';

    // ── Send via EmailJS ──────────────────────────────────────────────────────
    var templateParams = {
      name:    nameVal,
      email:   emailVal,
      subject: subjectVal,
      message: messageVal
    };

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
      .then(function () {
        showToast("Message sent successfully! I'll get back to you soon.", 'success');
        form.reset();
        formBtn.disabled = true;
        if (formBtnSpan) formBtnSpan.textContent = 'Send Message';
      })
      .catch(function () {
        showToast('Failed to send message. Please try again.', 'error');
        formBtn.disabled = false;
        if (formBtnSpan) formBtnSpan.textContent = 'Send Message';
      });
  });
}

// ─── Page navigation ──────────────────────────────────────────────────────────
const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages           = document.querySelectorAll('[data-page]');

navigationLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    const target = this.innerHTML.trim().toLowerCase();
    pages.forEach(function (page) {
      page.classList.toggle('active', page.dataset.page === target);
    });
    navigationLinks.forEach(function (l) { l.classList.remove('active'); });
    this.classList.add('active');
    window.scrollTo(0, 0);
  });
});
