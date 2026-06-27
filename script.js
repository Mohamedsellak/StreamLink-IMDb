// ══════════════════════════════════════════════
// StreamLink — Application Logic
// ══════════════════════════════════════════════

(function () {
  'use strict';

  // ── Initialize Lucide icons ──
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ── DOM references ──
  const input       = document.getElementById('url-input');
  const actionArea  = document.getElementById('action-area');
  const btnTV       = document.getElementById('btn-tv');
  const btnMovie    = document.getElementById('btn-movie');
  const fieldStatus = document.getElementById('field-status');

  let hasValidId = false;

  // ── Extract IMDb ID from URL ──
  function extract(url) {
    const m = url.match(/\/title\/(tt\d+)/i);
    return m ? m[1] : null;
  }

  // ── Show action buttons ──
  function setReady(id) {
    const base = 'https://streamimdb.ru/embed/';
    btnTV.href    = base + 'tv/'    + id;
    btnMovie.href = base + 'movie/' + id;

    // Show green checkmark
    fieldStatus.classList.add('visible');

    if (!hasValidId) {
      hasValidId = true;
      actionArea.style.display = 'flex';
      // Force repaint to trigger CSS transition
      void actionArea.offsetWidth;
      actionArea.classList.add('show');
    }
  }

  // ── Hide action buttons ──
  function setDisabled() {
    fieldStatus.classList.remove('visible');

    if (hasValidId) {
      hasValidId = false;
      actionArea.classList.remove('show');
      setTimeout(function () {
        if (!hasValidId) {
          actionArea.style.display = 'none';
        }
      }, 350);
      btnTV.href    = '#';
      btnMovie.href = '#';
    }
  }

  // ── Handle input changes ──
  function onInput() {
    var id = extract(input.value.trim());
    if (id) {
      input.classList.remove('error');
      setReady(id);
    } else {
      setDisabled();
    }
  }

  // ── Event listeners ──
  input.addEventListener('input', onInput);

  // Shake on Enter if invalid
  input.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    if (!hasValidId) {
      input.classList.add('error', 'shake');
      setTimeout(function () {
        input.classList.remove('shake', 'error');
      }, 600);
    }
  });

  // Auto-focus the input
  input.focus();
})();
