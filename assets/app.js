// ano no rodapé
document.getElementById('yr').textContent = new Date().getFullYear();

// sombra da nav ao rolar
const nav = document.getElementById('nav');
addEventListener('scroll', () => {
  nav.style.boxShadow = scrollY > 10 ? '0 6px 24px rgba(0,0,0,.4)' : 'none';
}, { passive: true });

// aparição suave das seções
const io = new IntersectionObserver((es) => {
  es.forEach(e => { if (e.isIntersecting) { e.target.style.opacity = 1; e.target.style.transform = 'none'; io.unobserve(e.target); } });
}, { threshold: .12 });
document.querySelectorAll('.card,.console,.feat,.step,.shot,.price-card').forEach(el => {
  el.style.opacity = 0; el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  io.observe(el);
});

// garante o autoplay (mudo) dos vídeos de fundo/fileira
document.querySelectorAll('video[autoplay]').forEach(function (v) {
  v.muted = true; v.playsInline = true;
  var p = v.play(); if (p && p.catch) p.catch(function () {});
});

// player de vídeo: clicar na miniatura carrega o YouTube (click-to-play)
(function () {
  const box = document.getElementById('videoBox');
  if (!box) return;
  const yt = box.getAttribute('data-yt');
  const facade = box.querySelector('.video-facade');
  if (!yt || !facade) return;
  facade.addEventListener('click', function () {
    box.innerHTML = '<iframe src="' + yt + '" title="Swatec Club" frameborder="0" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture;web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
  });
})();
