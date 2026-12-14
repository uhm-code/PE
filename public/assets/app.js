/* Atelier Ronde — progressive enhancement only.
   Everything works without this file: navigation, filtering, search,
   sorting (the select has a submit fallback) and form submission.
   All user-facing strings come from data-* attributes rendered by the server,
   so the script follows the page language. */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------------------------------------------------------- theme ---- */
  var toggle = document.querySelector('[data-theme-toggle]');
  var label = document.querySelector('[data-theme-label]');

  function currentTheme() {
    return root.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function syncToggle() {
    if (!toggle) return;
    var dark = currentTheme() === 'dark';
    var toLight = toggle.getAttribute('data-label-light') || 'Switch to light theme';
    var toDark = toggle.getAttribute('data-label-dark') || 'Switch to dark theme';
    toggle.setAttribute('aria-pressed', String(dark));
    if (label) label.textContent = dark ? toLight : toDark;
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

  var msg = {
    name: form.getAttribute('data-msg-name') || 'Please give your name.',
    email: form.getAttribute('data-msg-email') || 'That email address does not look right.',
    projectType: form.getAttribute('data-msg-project-type') || 'Please choose the kind of project.',
    message: form.getAttribute('data-msg-message') || 'A few more words, please.',
    consent: form.getAttribute('data-msg-consent') || 'Please confirm we may reply to you.',
    summaryOne: form.getAttribute('data-msg-summary-one') || 'Please check 1 field',
    summaryMany: form.getAttribute('data-msg-summary-many') || 'Please check {n} fields'
  };

  var RULES = {
    name: function (value) {
      return value.trim().length < 2 ? msg.name : '';
    },
    email: function (value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? '' : msg.email;
    },
    projectType: function (value) {
      return value ? '' : msg.projectType;
    },
    message: function (value) {
      return value.trim().length < 20 ? msg.message : '';
    },
    consent: function (_value, element) {
      return element.checked ? '' : msg.consent;
    }
  };

  function labelFor(name) {
    var el = form.querySelector('label[for="field-' + name + '"]');
    return el ? el.textContent.replace('*', '').trim() : name;
  }

  function clearError(name, element) {
    var existing = form.querySelector('#error-' + name);
    if (existing) existing.remove();
    element.removeAttribute('aria-invalid');
    var described = (element.getAttribute('aria-describedby') || '')
      .split(' ')
      .filter(function (id) { return id && id !== 'error-' + name; })
      .join(' ');
    if (described) element.setAttribute('aria-describedby', described);
    else element.removeAttribute('aria-describedby');
  }

  function showError(name, element, message) {
    clearError(name, element);
    var p = document.createElement('p');
    p.className = 'field-error';
    p.id = 'error-' + name;
    var mark = document.createElement('span');
    mark.className = 'field-error-mark';
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = '!';
    p.appendChild(mark);
    p.appendChild(document.createTextNode(message));

    var container = element.closest('.field') || element.parentNode;
    container.appendChild(p);
    element.setAttribute('aria-invalid', 'true');
    var described = (element.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
    if (described.indexOf('error-' + name) === -1) described.push('error-' + name);
    element.setAttribute('aria-describedby', described.join(' '));
  }

  function validateField(name) {
    var element = form.elements[name];
    if (!element) return '';
    var message = RULES[name] ? RULES[name](element.value, element) : '';
    if (message) showError(name, element, message);
    else clearError(name, element);
    return message;
  }

  Object.keys(RULES).forEach(function (name) {
    var element = form.elements[name];
    if (!element) return;
    element.addEventListener('blur', function () { validateField(name); });
    element.addEventListener('input', function () {
      if (element.getAttribute('aria-invalid') === 'true') validateField(name);
    });
    if (name === 'consent') {
      element.addEventListener('change', function () { validateField(name); });
    }
  });

  var message = form.elements.message;
  var counter = form.querySelector('[data-message-count]');
  if (message && counter) {
    var template = counter.getAttribute('data-template') || '{n} / 2000';
    var updateCount = function () {
      counter.textContent = template.replace('{n}', String(message.value.length));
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
        submit.textContent = submit.getAttribute('data-pending') || submit.textContent;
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
    heading.textContent = failed.length === 1
      ? msg.summaryOne
      : msg.summaryMany.replace('{n}', String(failed.length));
    box.appendChild(heading);

    var list = document.createElement('ul');
    failed.forEach(function (name) {
      var li = document.createElement('li');
      var link = document.createElement('a');
      link.href = '#field-' + name;
      var errorNode = form.querySelector('#error-' + name);
      link.textContent = labelFor(name) + ': ' + (errorNode ? errorNode.textContent.replace('!', '').trim() : '');
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var target = form.elements[name];
        if (target) target.focus();
      });
      li.appendChild(link);
      list.appendChild(li);
    });
    box.appendChild(list);
    form.insertBefore(box, form.firstChild);

    var first = form.elements[failed[0]];
    if (first) first.focus();
  });
})();
