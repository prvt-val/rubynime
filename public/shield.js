(() => {
  'use strict';

  const SHIELD_ID = 'vanimeSecurityShield';
  let shieldActive = false;

  function isEditableTarget(target) {
    if (!target || !(target instanceof Element)) return false;
    return Boolean(
      target.closest('input, textarea, select, [contenteditable="true"], #rubyChatMessages, pre, code')
    );
  }

  function pauseAllMedia() {
    document.querySelectorAll('video, audio').forEach((el) => {
      try {
        if (!el.paused) el.pause();
      } catch {
        // abaikan
      }
    });
  }

  function showShield(reasonText) {
    if (shieldActive) return;
    shieldActive = true;
    pauseAllMedia();

    let overlay = document.getElementById(SHIELD_ID);
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = SHIELD_ID;
      overlay.className = 'vanime-shield-overlay';
      overlay.innerHTML = `
        <div class="vanime-shield-card" role="alertdialog" aria-modal="true">
          <div class="vanime-shield-icon" aria-hidden="true">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter">
              <path d="M12 2L4 5v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V5l-8-3z"/>
              <path d="M12 8v4"/>
              <path d="M12 16h.01"/>
            </svg>
          </div>
          <h2>SECURITY SHIELD AKTIF</h2>
          <p class="vanime-shield-reason"></p>
          <p class="vanime-shield-hint">Tutup Developer Tools / inspeksi halaman atau gunakan browser normal untuk melanjutkan streaming di VaNime.</p>
        </div>
      `;
      document.body.appendChild(overlay);
    }

    const reasonEl = overlay.querySelector('.vanime-shield-reason');
    if (reasonEl) {
      reasonEl.textContent = reasonText || 'Aktivitas inspeksi atau otomasi terdeteksi.';
    }
    overlay.classList.add('active');
  }

  function hideShield() {
    if (!shieldActive) return;
    shieldActive = false;
    const overlay = document.getElementById(SHIELD_ID);
    if (overlay) {
      overlay.classList.remove('active');
    }
  }

  // 1. Deteksi Bot / Headless Browser
  function checkAutomationBot() {
    if (
      navigator.webdriver === true ||
      window.callPhantom ||
      window._phantom ||
      window.__nightmare ||
      window.Cypress
    ) {
      showShield('Akses browser otomatis / bot tidak diizinkan.');
      return true;
    }
    return false;
  }

  // 2. Blokir Klik Kanan (kecuali input/textarea/kode chat)
  document.addEventListener(
    'contextmenu',
    (e) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    },
    true
  );

  // 3. Blokir Seleksi Teks & Drag (kecuali input/textarea/kode chat)
  document.addEventListener(
    'selectstart',
    (e) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    },
    true
  );

  document.addEventListener(
    'dragstart',
    (e) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    },
    true
  );

  // 4. Blokir Shortcut DevTools, View-Source, dan Save Page
  document.addEventListener(
    'keydown',
    (e) => {
      const key = String(e.key || '').toUpperCase();
      const ctrlOrCmd = e.ctrlKey || e.metaKey;

      if (key === 'F12') {
        e.preventDefault();
        e.stopPropagation();
        showShield('Shortcut Developer Tools (F12) dinonaktifkan.');
        return;
      }

      if (ctrlOrCmd && e.shiftKey && (key === 'I' || key === 'J' || key === 'C' || key === 'K')) {
        e.preventDefault();
        e.stopPropagation();
        showShield('Shortcut Developer Tools dinonaktifkan.');
        return;
      }

      if (ctrlOrCmd && !e.shiftKey && (key === 'U' || key === 'S')) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
    },
    true
  );

  // 5. Deteksi DevTools via Dimensi Docked + Timing Trap
  function checkDevToolsOpen() {
    if (checkAutomationBot()) return;

    const isTouchMobile =
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '') &&
      window.innerWidth <= 920;

    if (!isTouchMobile && window.outerWidth > 0 && window.innerWidth > 480) {
      const widthGap = window.outerWidth - window.innerWidth;
      const heightGap = window.outerHeight - window.innerHeight;
      if (widthGap > 180 || heightGap > 190) {
        showShield('Developer Tools (Docked) terdeteksi terbuka.');
        return;
      }
    }

    if (document.visibilityState === 'visible') {
      const t0 = performance.now();
      // eslint-disable-next-line no-debugger
      debugger;
      const delta = performance.now() - t0;
      if (delta > 140) {
        showShield('Debugger / Inspeksi aktif terdeteksi.');
        return;
      }
    }

    hideShield();
  }

  // Jalankan pengecekan berkala
  if (!checkAutomationBot()) {
    setInterval(checkDevToolsOpen, 1800);
    window.addEventListener('resize', () => {
      setTimeout(checkDevToolsOpen, 150);
    });
  }
})();
