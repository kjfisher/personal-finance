/* Future Millionaires: hint switch for the step-by-step tools.
   Add to a page with: <script src="/fm-hints.js" defer></script>
   A hint is the gray formula line under a step (<label class="q">… <small>formula</small></label>).
   Three settings, saved on this device:
     miss   = hints show only after a wrong try (default) — practice like the exam
     always = hints always show — extra support while learning
     off    = exam mode — no hints at all
   Teacher links can set it: add ?hints=off, ?hints=miss or ?hints=always to any tool's address. */
(function () {
  if (window.__fmHints) return; window.__fmHints = true;
  var KEY = 'fm-hints', MODES = ['miss', 'always', 'off'];
  var LABEL = { miss: 'Hints: after a miss', always: 'Hints: always on', off: 'Hints: off (exam mode)' };
  var mode = 'miss';
  try { var s = localStorage.getItem(KEY); if (MODES.indexOf(s) >= 0) mode = s; } catch (e) {}
  try { var q = new URLSearchParams(location.search).get('hints'); if (MODES.indexOf(q) >= 0) { mode = q; localStorage.setItem(KEY, q); } } catch (e) {}
  var st = document.createElement('style');
  st.textContent = `
body.fmhint-miss .field:not(.no):not(.shown) .q small{display:none!important}
body.fmhint-off .field .q small{display:none!important}
.fmhint-btn{position:fixed;right:max(14px,env(safe-area-inset-right,0px));bottom:max(14px,env(safe-area-inset-bottom,0px));z-index:9997;
  font:700 15px "Atkinson Hyperlegible","Segoe UI",system-ui,sans-serif;padding:11px 15px;border-radius:999px;border:2px solid #14213D;
  background:#F3F5F8;color:#14213D;box-shadow:0 6px 18px rgba(0,0,0,.22);cursor:pointer;white-space:nowrap;min-height:44px}
.fmhint-btn[data-m="always"]{background:#DDF1EA;border-color:#0F8B6C}
.fmhint-btn[data-m="off"]{background:#14213D;color:#F3F5F8;border-color:#14213D}
.fmhint-btn:focus-visible{outline:3px solid #E0A800;outline-offset:3px}
@media print{.fmhint-btn{display:none}}`;
  document.head.appendChild(st);
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'fmhint-btn';
  function apply() {
    MODES.forEach(function (m) { document.body.classList.toggle('fmhint-' + m, m === mode); });
    b.dataset.m = mode; b.textContent = LABEL[mode];
    b.setAttribute('aria-label', LABEL[mode] + '. Tap to change.');
  }
  b.addEventListener('click', function () {
    mode = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
    try { localStorage.setItem(KEY, mode); } catch (e) {}
    apply();
  });
  document.body.appendChild(b); apply();
  window.fmHintMode = function () { return mode; };
})();
