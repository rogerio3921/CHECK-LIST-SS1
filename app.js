/* Check List Cirurgia Segura – OMS
   app.js – comportamento da interface */

(function () {
  'use strict';

  /* ── Preencher data e hora atuais por padrão ── */
  function setDefaults() {
    var today = new Date();
    var dateStr = today.toISOString().slice(0, 10);
    var timeStr = today.toTimeString().slice(0, 5);

    var dateCirurgia = document.getElementById('data-cirurgia');
    if (dateCirurgia && !dateCirurgia.value) dateCirurgia.value = dateStr;

    var horaInicio = document.getElementById('hora-inicio');
    if (horaInicio && !horaInicio.value) horaInicio.value = timeStr;
  }

  /* ── Progresso visual das fases ── */
  function updatePhaseProgress(phase) {
    var section = phase.closest('section');
    if (!section) return;

    var checkboxes = section.querySelectorAll('input[type="checkbox"]');
    var checked = section.querySelectorAll('input[type="checkbox"]:checked');

    if (checkboxes.length === 0) return;

    var pct = Math.round((checked.length / checkboxes.length) * 100);

    var bar = section.querySelector('.progress-bar-inner');
    var label = section.querySelector('.progress-label');

    if (!bar) {
      // Create progress bar on first interaction
      var wrapper = document.createElement('div');
      wrapper.className = 'progress-wrapper no-print';
      wrapper.innerHTML =
        '<div class="progress-bar"><div class="progress-bar-inner" style="width:0%"></div></div>' +
        '<span class="progress-label">0%</span>';
      var phaseHeader = section.querySelector('.phase-header');
      if (phaseHeader) phaseHeader.insertAdjacentElement('afterend', wrapper);
      bar = section.querySelector('.progress-bar-inner');
      label = section.querySelector('.progress-label');
    }

    bar.style.width = pct + '%';
    label.textContent = pct + '%';

    if (pct === 100) {
      bar.style.background = 'var(--green-mid)';
    } else {
      bar.style.background = '';
    }
  }

  /* ── Botão Imprimir ── */
  document.getElementById('btn-imprimir').addEventListener('click', function () {
    window.print();
  });

  /* ── Botão Limpar ── */
  document.getElementById('btn-limpar').addEventListener('click', function () {
    if (!confirm('Deseja realmente limpar todos os campos do formulário?')) return;

    // Reset text inputs, dates, times, textareas
    document.querySelectorAll('input[type="text"], input[type="date"], input[type="time"], textarea')
      .forEach(function (el) { el.value = ''; });

    // Uncheck checkboxes and radios
    document.querySelectorAll('input[type="checkbox"], input[type="radio"]')
      .forEach(function (el) { el.checked = false; });

    // Reset progress bars
    document.querySelectorAll('.progress-bar-inner').forEach(function (bar) {
      bar.style.width = '0%';
      bar.style.background = '';
    });
    document.querySelectorAll('.progress-label').forEach(function (lbl) {
      lbl.textContent = '0%';
    });

    setDefaults();
  });

  /* ── Listeners on checkboxes for progress ── */
  document.querySelectorAll('.phase input[type="checkbox"]').forEach(function (cb) {
    cb.addEventListener('change', function () { updatePhaseProgress(this); });
  });

  /* ── Alergia field visibility ── */
  document.querySelectorAll('input[name="alergia"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
      var field = document.getElementById('alergia-desc');
      if (field) field.style.display = this.value === 'sim' ? 'block' : 'none';
    });
  });

  // Hide alergia desc by default
  (function () {
    var field = document.getElementById('alergia-desc');
    if (field) field.style.display = 'none';
  })();

  /* ── Init ── */
  setDefaults();

})();
