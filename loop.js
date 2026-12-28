(() => {
  const video = $('#cinema');
  const button = $('#motionButton');
  let scene = '', stopped = false, blocked = false, attempt = 0;
  video.muted = true;
  video.loop = true;
  video.autoplay = true;
  video.playsInline = true;

  function label(){
    const off = stopped || blocked;
    const title = t(off ? 'playFilm' : 'pauseFilm');
    button.setAttribute('aria-label', title);
    button.title = title;
    $('#motionButton use').setAttribute('href', off ? '#play' : '#pause');
  }

  function resume(){
    if (stopped) return;
    if (video.paused === false && !video.ended && !video.error) return;
    const id = ++attempt;
    video.muted = true;
    if (video.error) video.load();
    video.play().catch(() => {
      if (id !== attempt || stopped) return;
      blocked = true;
      label();
    });
  }

  function sync(){
    const name = root.dataset.theme === 'dark' ? 'night' : 'day';
    if (name !== scene) {
      ++attempt;
      scene = name;
      video.classList.remove('playable');
      video.src = video.dataset[name];
      video.load();
      resume();
    }
    label();
  }

  video.addEventListener('playing', () => {
    if (stopped) {video.pause();return}
    blocked = false;
    video.classList.add('playable');
    label();
  });
  video.addEventListener('ended', () => {
    if (!stopped) {video.currentTime = 0;resume()}
  });
  video.addEventListener('error', () => {
    video.classList.remove('playable');
    blocked = true;
    label();
  });
  button.addEventListener('click', () => {
    stopped = !(stopped || blocked || video.paused);
    video.autoplay = !stopped;
    blocked = false;
    ++attempt;
    if (stopped) video.pause();
    else resume();
    label();
  });

  document.addEventListener('visibilitychange', () => {if (!document.hidden) resume()});
  window.addEventListener('pageshow', resume);
  window.addEventListener('focus', resume);
  document.addEventListener('pointerdown', e => {
    if (!button.contains(e.target) && (blocked || video.paused)) resume();
  }, {passive:true});
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && video.paused) resume();
    }).observe(video);
  }
  new MutationObserver(sync).observe(root, {attributes:true, attributeFilter:['data-theme','lang']});
  sync();
})();
