(function () {
  // Instagram: carga su script solo cuando una publicación está por verse
  var publicaciones = document.querySelectorAll('.instagram-media');
  if (publicaciones.length) {
    var cargar = function () {
      if (document.getElementById('instagram-embed')) return;
      var s = document.createElement('script');
      s.id = 'instagram-embed';
      s.async = true;
      s.src = 'https://www.instagram.com/embed.js';
      document.body.appendChild(s);
    };
    if ('IntersectionObserver' in window) {
      var vista = new IntersectionObserver(function (entradas) {
        if (entradas.some(function (e) { return e.isIntersecting; })) { vista.disconnect(); cargar(); }
      }, { rootMargin: '900px' });
      publicaciones.forEach(function (p) { vista.observe(p); });
    } else { cargar(); }
  }

  // Visor de fotos con teclado: flechas para pasar, Esc para cerrar
  var visor = document.querySelector('.a26-visor');
  var fotos = Array.prototype.slice.call(document.querySelectorAll('.a26-galeria button'));
  if (!visor || !fotos.length) return;
  var imagen = visor.querySelector('img'), pie = visor.querySelector('p'), actual = 0;
  function mostrar(i) {
    actual = (i + fotos.length) % fotos.length;
    var alt = fotos[actual].querySelector('img').alt;
    imagen.src = fotos[actual].dataset.grande;
    imagen.alt = alt;
    pie.textContent = alt + ' (' + (actual + 1) + ' de ' + fotos.length + ')';
  }
  fotos.forEach(function (f, i) { f.addEventListener('click', function () { mostrar(i); visor.showModal(); }); });
  visor.querySelector('.a26-visor__cerrar').addEventListener('click', function () { visor.close(); });
  visor.querySelector('.a26-visor__antes').addEventListener('click', function () { mostrar(actual - 1); });
  visor.querySelector('.a26-visor__despues').addEventListener('click', function () { mostrar(actual + 1); });
  visor.addEventListener('close', function () { fotos[actual].focus(); });
  visor.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') mostrar(actual - 1);
    if (e.key === 'ArrowRight') mostrar(actual + 1);
  });
})();
