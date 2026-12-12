// Manda cada celular direto para a loja certa. No computador, a página mostra os dois botões.
(function () {
  var ios = 'https://apps.apple.com/br/app/id6834571530';
  var android = 'https://play.google.com/store/apps/details?id=br.com.rcpflow.app';
  var ua = navigator.userAgent || '';
  var iPadDesktop = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  if (/android/i.test(ua)) {
    location.replace(android);
  } else if (/iPhone|iPad|iPod/.test(ua) || iPadDesktop) {
    location.replace(ios);
  }
})();
