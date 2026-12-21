/* Sagar Ghimire — portfolio interactions (plain JS, no dependencies) */
(function () {
  'use strict';

  /* Nav scroll border */
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Mobile navigation drawer */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.nav-menu');

  function setMenu(open) {
    if (!toggle || !menu) return;
    menu.classList.toggle('open', open);
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(!menu.classList.contains('open'));
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.classList.contains('open')) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  /* Mark active nav link */
  var current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(function (link) {
    var href = link.getAttribute('href');
    var isProjectDetail =
      (current === 'project-janasagar.html' || current === 'project-mcommunity.html') &&
      href === 'projects.html';
    if (href === current || isProjectDetail) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  /* Subtle reveal on scroll */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('in');
    });
  }

  /* Copy text helper with honest clipboard feedback */
  function copyText(button, text, doneLabel) {
    var originalLabel = button.getAttribute('data-label') || button.textContent;
    button.setAttribute('data-label', originalLabel);
    var existingTimer = button._resetTimer;
    if (existingTimer) clearTimeout(existingTimer);

    function finish(copied) {
      button.textContent = copied ? doneLabel : 'Select & copy manually';
      button.classList.toggle('done', copied);
      button._resetTimer = setTimeout(function () {
        button.textContent = originalLabel;
        button.classList.remove('done');
      }, 2400);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { finish(true); },
        function () { fallbackCopy(text, finish); }
      );
    } else {
      fallbackCopy(text, finish);
    }
  }

  function fallbackCopy(text, finish) {
    var field = document.createElement('textarea');
    var prevFocus = document.activeElement;
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    var copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (err) {
      copied = false;
    }
    field.remove();
    if (prevFocus && prevFocus.focus) prevFocus.focus();
    finish(copied);
  }

  document.querySelectorAll('[data-copy]').forEach(function (button) {
    button.addEventListener('click', function () {
      var targetId = button.getAttribute('data-copy-target');
      var text = targetId
        ? (document.getElementById(targetId) || {}).value || ''
        : button.getAttribute('data-copy') || '';
      if (!text) return;
      copyText(button, text, button.getAttribute('data-copy-done') || 'Copied');
    });
  });

  /* Contact enquiry form -> local mailto draft + copyable fallback (no backend) */
  var enquiry = document.getElementById('enquiry-form');
  if (enquiry) {
    var msgField = enquiry.elements.message;
    msgField.addEventListener('input', function () {
      msgField.setCustomValidity('');
    });

    enquiry.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = enquiry.elements.name.value.trim();
      var type = enquiry.elements.type.value;
      var timeline = enquiry.elements.timeline ? enquiry.elements.timeline.value.trim() : '';
      var message = msgField.value.trim();

      if (!message) {
        msgField.setCustomValidity('Please share a few lines about your project.');
        msgField.reportValidity();
        return;
      }

      var lines = ['Hi Sagar,', '', message];
      if (timeline) lines.push('', 'Timeline / budget: ' + timeline);
      if (name) lines.push('', 'Thanks,', name);
      var body = lines.join('\n');
      var subject = 'Project enquiry — ' + type;

      var draftBox = enquiry.querySelector('.draft-fallback');
      var draftArea = document.getElementById('enquiry-draft');
      var statusEl = enquiry.querySelector('.draft-status');

      if (draftArea) {
        draftArea.value = 'To: sagar.code.88@gmail.com\nSubject: ' + subject + '\n\n' + body;
      }
      if (draftBox) draftBox.hidden = false;
      if (statusEl) {
        statusEl.textContent = 'Draft ready. Continue in your email app, or copy it below.';
      }

      window.location.href =
        'mailto:sagar.code.88@gmail.com?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body);
    });
  }

  /* Footer copyright year */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
