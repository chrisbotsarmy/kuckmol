/* Kuck mol! - page « Haut zu Lëtzebuerg » : webcams du CITA affichées à la demande, et alerte si les données sont anciennes. */
(function(){
  var p = document.querySelector('.lv-ancien');
  if (p) { var t = Date.parse(p.getAttribute('data-collecte')); if (t && Date.now() - t > 3 * 3600e3) p.hidden = false; }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.lv-cam-btn'); if (!b) return;
    var f = b.parentNode, id = f.getAttribute('data-cam'), img = new Image();
    img.alt = f.querySelector('figcaption').textContent; img.width = 400; img.height = 320; img.decoding = 'async';
    img.src = 'https://www.cita.lu/info_trafic/cameras/images/cccam_' + id + '.jpg?t=' + Math.floor(Date.now() / 60000);
    img.onerror = function(){ f.classList.add('lv-cam-ko'); };
    b.replaceWith(img);
  });
})();
