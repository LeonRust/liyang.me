  document.documentElement.classList.add('js');
  var isEn = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  (function () {
    var root = document.documentElement;
    var btns = Array.prototype.slice.call(document.querySelectorAll('[data-theme-toggle]'));
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (!btns.length) return;
    var saved = null;
    try { saved = localStorage.getItem('echoli-theme'); } catch (e) {}
    var qp = new URLSearchParams(location.search).get('theme');
    if (qp === 'light' || qp === 'dark') saved = qp;
    if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);

    function apply() {
      var theme = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      if (themeMeta) themeMeta.setAttribute('content', theme === 'light' ? '#EDF1F0' : '#0C1112');
      btns.forEach(function (btn) {
        var label = btn.querySelector('[data-theme-label]');
        if (label) label.textContent = isEn ? (theme === 'light' ? 'Light' : 'Dark') : (theme === 'light' ? '浅色' : '深色');
        btn.setAttribute('aria-label', isEn ? (theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme') : (theme === 'light' ? '切换为深色主题' : '切换为浅色主题'));
      });
    }
    apply();
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('echoli-theme', next); } catch (e) {}
        apply();
      });
    });
  })();
  (function () {
    var head = document.getElementById('siteHead');
    if (!head) return;
    var onScroll = function () {
      if (window.scrollY > 8) head.classList.add('is-scrolled');
      else head.classList.remove('is-scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  })();
  (function () {
    var form = document.getElementById('contactForm');
    if (!form) return;
    var status = document.getElementById('formStatus');
    var submit = form.querySelector('[type="submit"]');
    if (!status || !submit) return;
    var startedAt = Date.now();
    var strings = isEn ? {
      sending: 'Sending…',
      success: 'Received. I will get back to you soon.',
      invalid: 'Some details did not pass validation. Please check your name, email, and message.',
      tooLong: 'That is too long. Please shorten it and try again.',
      rate: 'Too many attempts. Please wait a moment and try again.',
      timeout: 'The request timed out. Please try again.',
      error: 'Could not send. Please try again later, or reach me via GitHub.'
    } : {
      sending: '发送中…',
      success: '已收到，我会尽快回复。',
      invalid: '提交的信息未通过校验，请检查称呼、邮箱和留言。',
      tooLong: '内容过长，请精简后重试。',
      rate: '提交太频繁，请稍后再试。',
      timeout: '请求超时，请稍后再试。',
      error: '发送失败，请稍后再试，或通过 GitHub 联系。'
    };
    function setStatus(text, isError) {
      status.className = isError ? 'form-status is-error' : 'form-status';
      status.textContent = text;
    }
    function hidden(name, value) {
      var input = form.querySelector('input[name="' + name + '"]');
      if (!input) {
        input = document.createElement('input');
        input.type = 'hidden';
        input.name = name;
        form.appendChild(input);
      }
      input.value = value;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      hidden('_ts', String(startedAt));
      hidden('_page', location.pathname);
      hidden('_locale', isEn ? 'en' : 'zh');
      submit.disabled = true;
      form.setAttribute('aria-busy', 'true');
      setStatus(strings.sending, false);
      var controller = new AbortController();
      var timer = setTimeout(function () { controller.abort(); }, 16000);
      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
        signal: controller.signal
      })
        .then(function (res) {
          if (res.ok) {
            form.reset();
            setStatus(strings.success, false);
            return;
          }
          setStatus(res.status === 429 ? strings.rate : res.status === 400 ? strings.invalid : res.status === 413 ? strings.tooLong : strings.error, true);
        })
        .catch(function (err) {
          setStatus(err && err.name === 'AbortError' ? strings.timeout : strings.error, true);
        })
        .finally(function () {
          clearTimeout(timer);
          submit.disabled = false;
          form.removeAttribute('aria-busy');
        });
    });
  })();
  (function () {
    var menu = document.querySelector('.menu');
    if (!menu) return;
    var summary = menu.querySelector('summary');
    var closeBtn = menu.querySelector('.menu-close');
    var lastFocus = null;
    if (summary) summary.setAttribute('aria-expanded', 'false');
    var main = document.getElementById('main');
    var footer = document.querySelector('footer');
    function sync() {
      var open = menu.open;
      document.body.classList.toggle('menu-open', open);
      if (summary) summary.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (main) main.toggleAttribute('inert', open);
      if (footer) footer.toggleAttribute('inert', open);
      if (open) {
        lastFocus = document.activeElement;
        if (closeBtn) setTimeout(function () { closeBtn.focus(); }, 20);
      } else if (lastFocus) {
        lastFocus.focus();
        lastFocus = null;
      }
    }
    menu.addEventListener('toggle', sync);
    if (closeBtn) closeBtn.addEventListener('click', function () { menu.open = false; });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.open = false; });
    });
    document.addEventListener('keydown', function (e) {
      if (!menu.open) return;
      if (e.key === 'Escape') { menu.open = false; return; }
      if (e.key !== 'Tab') return;
      var panel = menu.querySelector('.menu-panel');
      if (!panel) return;
      var nodes = Array.prototype.slice.call(panel.querySelectorAll('a[href], button:not([disabled])'));
      if (!nodes.length) return;
      var first = nodes[0], last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
  })();

  (function () {
    var host = document.querySelector('[data-lang-switch]');
    if (!host) return;
    var btn = host.querySelector('.lang-btn');
    var menu = host.querySelector('.lang-menu');
    if (!btn || !menu) return;
    function items() {
      return Array.prototype.slice.call(menu.querySelectorAll('.lang-item'));
    }
    function close(returnFocus) {
      host.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      menu.hidden = true;
      if (returnFocus) btn.focus();
    }
    function open(focusItem) {
      host.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      menu.hidden = false;
      if (focusItem) {
        var target = menu.querySelector('.lang-item.is-active') || items()[0];
        if (target) target.focus();
      }
    }
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (menu.hidden) open(false);
      else close(false);
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'Down') {
        e.preventDefault();
        open(true);
      }
    });
    menu.addEventListener('keydown', function (e) {
      var nodes = items();
      if (!nodes.length) return;
      var index = nodes.indexOf(document.activeElement);
      if (e.key === 'Escape') { e.preventDefault(); close(true); }
      else if (e.key === 'ArrowDown' || e.key === 'Down') { e.preventDefault(); nodes[(index + 1 + nodes.length) % nodes.length].focus(); }
      else if (e.key === 'ArrowUp' || e.key === 'Up') { e.preventDefault(); nodes[(index - 1 + nodes.length) % nodes.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); nodes[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); nodes[nodes.length - 1].focus(); }
    });
    document.addEventListener('click', function (e) { if (!host.contains(e.target)) close(false); });
    document.addEventListener('focusin', function (e) { if (!host.contains(e.target)) close(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) close(true); });
  })();
