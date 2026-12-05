// The Mint Coder - site interactions
(function () {
  'use strict';

  function each(list, fn) {
    Array.prototype.forEach.call(list, fn);
  }

  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  onReady(function () {
    // ----------------------------------------------------------------------
    // Header state
    // ----------------------------------------------------------------------
    var header = document.querySelector('#site-header');
    var ticking = false;

    function updateScroll() {
      if (header) {
        header.classList.toggle('scrolled', (window.scrollY || window.pageYOffset) > 8);
      }
      ticking = false;
    }

    function requestScrollUpdate() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    }

    updateScroll();
    window.addEventListener('scroll', requestScrollUpdate, { passive: true });

    // ----------------------------------------------------------------------
    // Mobile navigation
    // ----------------------------------------------------------------------
    var navToggle = document.querySelector('.nav-toggle');
    var navMenu = document.querySelector('.nav-menu');

    function setMenu(open) {
      if (!navToggle || !navMenu) return;
      navToggle.classList.toggle('active', open);
      navMenu.classList.toggle('active', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('nav-open', open);
    }

    if (navToggle && navMenu) {
      navToggle.addEventListener('click', function (event) {
        event.stopPropagation();
        setMenu(!navMenu.classList.contains('active'));
      });

      document.addEventListener('click', function (event) {
        if (navMenu.classList.contains('active') &&
          !navMenu.contains(event.target) &&
          !navToggle.contains(event.target)) {
          setMenu(false);
        }
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && navMenu.classList.contains('active')) {
          setMenu(false);
          navToggle.focus();
        }
      });

      each(navMenu.querySelectorAll('a'), function (link) {
        link.addEventListener('click', function () { setMenu(false); });
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth > 980 && navMenu.classList.contains('active')) {
          setMenu(false);
        }
      });
    }

    // ----------------------------------------------------------------------
    // Journal topic filter
    // ----------------------------------------------------------------------
    var filterBar = document.querySelector('[data-blog-filters]');
    var blogGrid = document.querySelector('[data-blog-grid]');

    if (filterBar && blogGrid) {
      var cards = Array.prototype.slice.call(blogGrid.querySelectorAll('.blog-card'));
      var chips = Array.prototype.slice.call(filterBar.querySelectorAll('.filter-chip'));
      var status = document.querySelector('[data-filter-status]');

      var applyFilter = function (slug, label) {
        var shown = 0;

        cards.forEach(function (card) {
          var topics = (card.getAttribute('data-topics') || '').split('|');
          var match = slug === 'all' || topics.indexOf(slug) !== -1;
          card.hidden = !match;
          if (match) shown++;
        });

        chips.forEach(function (chip) {
          var isActive = chip.getAttribute('data-filter') === slug;
          chip.classList.toggle('is-active', isActive);
          chip.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });

        if (status) {
          status.textContent = slug === 'all'
            ? 'Showing all ' + shown + ' entries.'
            : shown + ' ' + (shown === 1 ? 'entry' : 'entries') + ' in ' + label + '.';
        }
      };

      filterBar.addEventListener('click', function (event) {
        var chip = event.target.closest('.filter-chip');
        if (!chip) return;
        applyFilter(chip.getAttribute('data-filter'), chip.textContent.trim());
      });

      applyFilter('all', 'All');
    }

    // ----------------------------------------------------------------------
    // Project archive search
    // ----------------------------------------------------------------------
    var projectSearch = document.querySelector('[data-project-search]');
    var projectGrid = document.querySelector('[data-project-grid]');

    if (projectSearch && projectGrid) {
      var projectCards = Array.prototype.slice.call(projectGrid.querySelectorAll('[data-project-card]'));
      var projectStatus = document.querySelector('[data-project-status]');
      var searchTimer = null;

      var applyProjectSearch = function () {
        var query = projectSearch.value.trim().toLowerCase();
        var shown = 0;

        projectCards.forEach(function (card) {
          var haystack = (card.getAttribute('data-search') || '') + ' ' + card.textContent.toLowerCase();
          var match = !query || haystack.indexOf(query) !== -1;
          card.hidden = !match;
          if (match) shown++;
        });

        if (projectStatus) {
          projectStatus.textContent = query
            ? shown + ' of ' + projectCards.length + ' projects match "' + projectSearch.value.trim() + '".'
            : '';
        }
      };

      projectSearch.addEventListener('input', function () {
        window.clearTimeout(searchTimer);
        searchTimer = window.setTimeout(applyProjectSearch, 100);
      });

      applyProjectSearch();
    }

    // ----------------------------------------------------------------------
    // Copy email address
    // ----------------------------------------------------------------------
    var copyButton = document.querySelector('[data-copy-email]');

    if (copyButton) {
      copyButton.addEventListener('click', function () {
        var email = copyButton.getAttribute('data-email');
        var label = copyButton.querySelector('[data-copy-label]') || copyButton;
        var original = label.textContent;

        var finish = function (ok) {
          copyButton.classList.toggle('is-copied', ok);
          label.textContent = ok ? 'Copied' : 'Copy failed';
          window.setTimeout(function () {
            label.textContent = original;
            copyButton.classList.remove('is-copied');
          }, 2000);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(function () { finish(true); }).catch(function () { finish(false); });
        } else {
          finish(false);
        }
      });
    }

    // ----------------------------------------------------------------------
    // Code block copy buttons
    // ----------------------------------------------------------------------
    each(document.querySelectorAll('.post-body pre'), function (pre) {
      var code = pre.querySelector('code');
      if (!code) return;

      var language = 'code';
      var probe = pre;
      while (probe && probe !== document.body) {
        var match = (probe.className || '').match(/language-([a-z0-9+#-]+)/i);
        if (match) {
          language = match[1];
          break;
        }
        probe = probe.parentElement;
      }

      var block = document.createElement('div');
      block.className = 'code-block';
      block.setAttribute('data-lang', language);
      pre.parentNode.insertBefore(block, pre);
      block.appendChild(pre);

      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'code-copy';
      button.textContent = 'Copy';

      button.addEventListener('click', function () {
        var text = code.innerText;
        var done = function () {
          button.textContent = 'Copied';
          window.setTimeout(function () { button.textContent = 'Copy'; }, 1600);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(done);
        } else {
          done();
        }
      });

      block.appendChild(button);
    });
  });
})();
