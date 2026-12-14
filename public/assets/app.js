/* Atelier Ronde — progressive enhancement only.
   Everything works without this file: navigation, filtering, search,
   sorting (the select has a submit fallback) and form submission. */
(function () {
  'use strict';

  /* ---------------------------------------------------------- theme ---- */
  var root = document.documentElement;
  var toggle = document.querySelector('[data-theme-toggle]');
  var label = document.querySelector('[data-theme-label]');

  function currentTheme() {
    return root.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function syncToggle() {
    if (!toggle) return;
    var dark = currentTheme() === 'dark';
    toggle.setAttribute('aria-pressed', String(dark));
    if (label) label.textContent = dark ? 'Switch to light theme' : 'Switch to dark theme';
  }

  if (toggle) {
    syncToggle();
    toggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      root.dataset.themeChoice = next;
      try { localStorage.setItem('ronde-theme', next); } catch (e) {}
      syncToggle();
    });
  }

  /* ------------------------------------------------ auto-submit select -- */
  document.querySelectorAll('select[data-autosubmit]').forEach(function (select) {
    select.addEventListener('change', function () {
      if (select.form) select.form.requestSubmit ? select.form.requestSubmit() : select.form.submit();
    });
  });

  /* --------------------------------------------------- contact form ---- */
  var form = document.querySelector('[data-contact-form]');
  if (!form) return;

  var RULES = {
    name: function (v) {
      if (v.trim().length < 2) return 'Please give your name — at least 2 characters.';
      if (v.trim().length > 80) return 'That name is longer than 80 characters.';
      return '';
    },
    email: function (v) {
      if (!v.trim()) return 'Please give an email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return 'That email address does not look right.';
      return '';
    },
    projectType: function (v) {
      return v ? '' : 'Please choose the kind of project.';
    },
    message: function (v) {
      if (v.trim().length < 20) return 'A few more words, please — at least 20 characters.';
      if (v.trim().length > 2000) return 'Please keep the message under 2000 characters.';
      return '';
    },
    consent: function (_v, el) {
      return el.checked ? '' : 'Please confirm we may reply to you.';
    }
  };

  var LABELS = {
    name: 'Name',
    email: 'Email',
    projectType: 'Kind of project',
    message: 'About the project',
    consent: 'Permission to reply'
  };

  function fieldOf(name) {
    return form.elements[name];
  }

  function clearError(name, el) {
    var existing = form.querySelector('#error-' + name);
    if (existing) existing.remove();
    el.removeAttribute('aria-invalid');
    var described = (el.getAttribute('aria-describedby') || '')
      .split(' ')
      .filter(function (id) { return id && id !== 'error-' + name; })
      .join(' ');
    if (described) el.setAttribute('aria-describedby', described);
    else el.removeAttribute('aria-describedby');
  }

  function showError(name, el, message) {
    clearError(name, el);
    var p = document.createElement('p');
    p.className = 'field-error';
    p.id = 'error-' + name;
    var mark = document.createElement('span');
    mark.className = 'field-error-mark';
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = '!';
    p.appendChild(mark);
    p.appendChild(document.createTextNode(message));

    var container = el.closest('.field') || el.parentNode;
    container.appendChild(p);
    el.setAttribute('aria-invalid', 'true');
    var described = (el.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
    if (described.indexOf('error-' + name) === -1) described.push('error-' + name);
    el.setAttribute('aria-describedby', described.join(' '));
  }

  function validateField(name) {
    var el = fieldOf(name);
    if (!el) return '';
    var message = RULES[name] ? RULES[name](el.value, el) : '';
    if (message) showError(name, el, message);
    else clearError(name, el);
    return message;
  }

  Object.keys(RULES).forEach(function (name) {
    var el = fieldOf(name);
    if (!el) return;
    el.addEventListener('blur', function () { validateField(name); });
    el.addEventListener('input', function () {
      if (el.getAttribute('aria-invalid') === 'true') validateField(name);
    });
    if (name === 'consent') {
      el.addEventListener('change', function () { validateField(name); });
    }
  });

  /* live character count */
  var message = fieldOf('message');
  var counter = form.querySelector('[data-message-count]');
  if (message && counter) {
    var updateCount = function () {
      counter.textContent = message.value.length + ' / 2000 characters';
    };
    message.addEventListener('input', updateCount);
    updateCount();
  }

  form.addEventListener('submit', function (event) {
    var failed = Object.keys(RULES).filter(function (name) { return validateField(name) !== ''; });
    var summary = form.querySelector('[data-error-summary]');
    if (summary) summary.remove();

    if (failed.length === 0) {
      var submit = form.querySelector('button[type="submit"]');
      if (submit) {
        submit.disabled = true;
        submit.textContent = 'Sending…';
      }
      return;
    }

    event.preventDefault();
    var box = document.createElement('div');
    box.className = 'error-summary';
    box.setAttribute('role', 'alert');
    box.setAttribute('tabindex', '-1');
    box.setAttribute('data-error-summary', '');

    var heading = document.createElement('h2');
    heading.className = 'error-summary-title';
    heading.textContent = 'Please check ' + failed.length + (failed.length === 1 ? ' field' : ' fields');
    box.appendChild(heading);

    var list = document.createElement('ul');
    failed.forEach(function (name) {
      var li = document.createElement('li');
      var link = document.createElement('a');
      link.href = '#field-' + name;
      link.textContent = (LABELS[name] || name) + ': ' + (form.querySelector('#error-' + name) || {}).textContent;
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var target = fieldOf(name);
        if (target) target.focus();
      });
      li.appendChild(link);
      list.appendChild(li);
    });
    box.appendChild(list);
    form.insertBefore(box, form.firstChild);

    var firstField = fieldOf(failed[0]);
    if (firstField) firstField.focus();
  });
})();
