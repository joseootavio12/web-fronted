var anoSpan = document.getElementById('rodape-ano');

if (anoSpan) {
  anoSpan.textContent = String(new Date().getFullYear());
}
var btnTopo = document.getElementById('btn-voltar-topo');
var alvoTopo = document.getElementById('topo');

if (btnTopo && alvoTopo) {
  function atualizaBotaoTopo() {
    var scrollou = window.scrollY > 300;
    btnTopo.hidden = !scrollou;
    if(scrollou)
    {
        btnTopo.classList.remove('escondendo');
    }else{
        btnTopo.classList.add('escondendo');
    }
  }
  atualizaBotaoTopo();
  window.addEventListener('scroll', atualizaBotaoTopo, { passive: true });

  btnTopo.addEventListener('click', function () {
    alvoTopo.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  //mensagem de visita 
  var msgVisita = document.getElementById('msg-visita');

if (msgVisita) {
  try {
    if (!sessionStorage.getItem('perfilVisitou')) {
      sessionStorage.setItem('perfilVisitou', '1');
      msgVisita.textContent = 'Obrigado por visitar';
    } else {
      msgVisita.textContent = 'Nesta aba você já abriu. Obrigado por visitar.';
    }
  } catch (err) {
    msgVisita.textContent = '';
    msgVisita.style.display = 'none';
  }
}
}