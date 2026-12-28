(() => {
  const video = $('#cinema');
  let scene = '';
  video.muted = true;
  video.loop = true;
  video.autoplay = true;
  video.playsInline = true;

  function resume() {
    if (!video.paused && !video.ended && !video.error) return;
    video.muted = true;
    if (video.error) video.load();
    // Some browsers wait for a user gesture before allowing playback.
    video.play().catch(() => {});
  }

  function sync() {
    const name = root.dataset.theme === 'dark' ? 'night' : 'day';
    if (scene === name) return;
    scene = name;
    video.classList.remove('playable');
    video.src = video.dataset[name];
    video.load();
    resume();
  }

  video.addEventListener('playing', () => video.classList.add('playable'));
  video.addEventListener('error', () => video.classList.remove('playable'));
  video.addEventListener('ended', () => {video.currentTime = 0;resume()});
  document.addEventListener('visibilitychange', () => {if (!document.hidden) resume()});
  window.addEventListener('pageshow', resume);
  window.addEventListener('focus', resume);
  document.addEventListener('pointerdown', resume, {passive:true});
  document.addEventListener('keydown', resume);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) resume();
    }).observe(video);
  }
  new MutationObserver(sync).observe(root, {attributes:true, attributeFilter:['data-theme']});
  sync();
})();
