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

// ---------- PRÉ-LANÇAMENTO ----------
// Enquanto o curso está sendo gravado, "Comprar" mostra um aviso em vez de ir ao checkout.
// Para LANÇAR: troque PRELAUNCH para false (e faça o Deploy). PROGRESS = % mostrado na barra.
const PRELAUNCH = true;
const PROGRESS = 97;
(function () {
  if (!PRELAUNCH) return;
  const FREE = 'https://membros.swatec.com.br/cadastrar.php';
  const DISCORD = 'https://discord.gg/EGTnQ2p8F6';
  function open() {
    if (document.querySelector('.pl-modal')) return;
    const m = document.createElement('div');
    m.className = 'pl-modal';
    m.innerHTML = '<div class="pl-box" role="dialog" aria-modal="true" aria-labelledby="plT">' +
      '<button type="button" class="pl-x" aria-label="Fechar">×</button>' +
      '<div class="pl-ico">🚀</div>' +
      '<p class="pl-kick">Pré-lançamento</p>' +
      '<h2 id="plT">Aguarde o lançamento!</h2>' +
      '<p class="pl-txt">Estamos finalizando as aulas com o <b>passo a passo de como fazer o desbloqueio e instalar seus jogos</b>. ' +
      'As vendas abrem assim que tudo estiver no ar, pra você não pagar e encontrar a área vazia.</p>' +
      '<div class="pl-bar"><div class="pl-fill" style="width:0"></div></div>' +
      '<p class="pl-pct"><b>' + PROGRESS + '%</b> concluído 😊</p>' +
      '<a class="btn big full" href="' + FREE + '">Criar conta grátis enquanto isso</a>' +
      '<p class="pl-small">Grátis: Biblioteca, jogos e comunidade já liberados. Você é avisado no lançamento.</p>' +
      '<a class="pl-dc" href="' + DISCORD + '" target="_blank" rel="noopener noreferrer">Acompanhar no Discord</a>' +
      '</div>';
    document.body.appendChild(m);
    document.body.style.overflow = 'hidden';
    setTimeout(function () { m.querySelector('.pl-fill').style.width = PROGRESS + '%'; }, 80);
    function close() { m.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', esc);
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.pl-x')) close(); });
  }
  document.addEventListener('click', function (e) {
    const a = e.target.closest && e.target.closest('a[href*="pay.kirvano.com"]');
    if (!a) return;
    e.preventDefault();
    open();
  });
})();
