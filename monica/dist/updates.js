(() => {
  'use strict';
  // Apply only to this document. Third-party frames manage their own menus.
  const notice = $('#privacyNotice');
  let hideNotice;
  document.addEventListener('contextmenu', event => {
    event.preventDefault();
    const container = $('#booking').open ? $('#booking') : document.body;
    if (notice.parentNode !== container) container.appendChild(notice);
    notice.hidden = false;
    clearTimeout(hideNotice);
    hideNotice = setTimeout(() => { notice.hidden = true; }, 3400);
  }, {capture:true});

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const line = $('.reading-line');
  let observer, scheduled = false;
  function progress() {
    scheduled = false;
    const range = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0;
    line.style.transform = 'scaleX(' + ratio + ')';
  }
  function queueProgress() {
    if (!scheduled && !reduce.matches) {
      scheduled = true;
      requestAnimationFrame(progress);
    }
  }
  function watch(selector) {
    if (!observer) return;
    document.querySelectorAll(selector).forEach((node, index) => {
      if (node.classList.contains('seen')) return;
      node.style.setProperty('--delay', node.classList.contains('lesson') ? (index % 5) * 48 + 'ms' : '0ms');
      node.classList.add('enter');
      observer.observe(node);
    });
  }
  function motion() {
    observer?.disconnect();
    observer = null;
    if (reduce.matches || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.enter').forEach(node => node.classList.remove('enter'));
      return;
    }
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('seen');
          observer.unobserve(entry.target);
        }
      }
    }, {rootMargin:'0px 0px 24px 0px',threshold:0});
    watch('.feed-intro, .feed-shell, .bar, .lesson, .split > div');
    queueProgress();
  }
  reduce.addEventListener('change', motion);
  window.addEventListener('scroll', queueProgress, {passive:true});
  window.addEventListener('resize', queueProgress);
  window.addEventListener('lessonsrendered', () => {watch('.lesson');queueProgress()});
  if ('ResizeObserver' in window) new ResizeObserver(queueProgress).observe(document.body);
  motion();

  // TikTok owns the profile data, including counts and which public posts are shown.
  const host = $('#feedHost'), note = $('#feedNote'), message = $('#feedMessage');
  const retry = $('#retry'), template = $('#creatorCard');
  const interval = 5 * 60 * 1000;
  let startedAt = 0, loadId = 0, deadline, tag, detector, current, ready = false;
  function state(key) {
    ready = !key;
    host.classList.toggle('ready', ready);
    host.setAttribute('aria-hidden', String(!ready));
    host.inert = !ready;
    note.hidden = ready;
    retry.hidden = ready || key === 'fetching' || key === 'offline';
    if (key) {
      message.dataset.t = key;
      message.textContent = t(key);
    }
    queueProgress();
  }
  function cancel() {
    clearTimeout(deadline);
    detector?.disconnect();
    detector = null;
  }
  function unavailable() {
    loadId++;
    cancel();
    tag?.remove();
    current = null;
    host.replaceChildren();
    state(navigator.onLine === false ? 'offline' : 'unavailable');
  }
  function refresh(force = false) {
    if (document.hidden || (!force && Date.now() - startedAt < interval)) return;
    if (navigator.onLine === false) {
      if (!ready) unavailable();
      return;
    }
    // Don't interrupt someone interacting with a clip.
    if (!force && ready && ((matchMedia('(hover: hover)').matches && host.matches(':hover')) || host.contains(document.activeElement))) return;
    startedAt = Date.now();
    const ticket = ++loadId;
    cancel();
    function done(frame) {
      if (ticket !== loadId || frame !== current || !host.contains(frame)) return;
      cancel();
      state(null);
    }
    function track(frame) {
      if (!frame || frame === current || ticket !== loadId) return;
      current = frame;
      const onLoaded = () => {
        if (frame.src?.startsWith('https://')) {
          frame.removeEventListener('load', onLoaded);
          done(frame);
        }
      };
      frame.addEventListener('load', onLoaded);
    }
    deadline = setTimeout(() => {if(ticket === loadId) unavailable()}, 20000);
    if (ready && current && host.contains(current) && current.src.startsWith('https://')) {
      const frame = current;
      current = null;
      track(frame);
      frame.src = frame.src;
      return;
    }
    tag?.remove();
    current = null;
    state('fetching');
    host.replaceChildren(template.content.cloneNode(true));
    detector = new MutationObserver(() => track(host.querySelector('iframe')));
    detector.observe(host, {childList:true, subtree:true});
    tag = document.createElement('script');
    tag.src = 'https://www.tiktok.com/embed.js';
    tag.async = true;
    tag.onerror = () => {if (ticket === loadId) unavailable()};
    document.body.appendChild(tag);
  }
  retry.addEventListener('click', () => refresh(true));
  window.addEventListener('online', () => refresh(true));
  window.addEventListener('offline', () => {if (!ready) unavailable()});
  document.addEventListener('visibilitychange', () => {if (!document.hidden) refresh()});
  window.addEventListener('pageshow', event => {if(event.persisted) refresh()});
  setInterval(() => refresh(), 30000);
  refresh(true);
})();
