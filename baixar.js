// Manda cada celular direto para a loja certa. No computador, a página mostra os dois botões.
(function () {
  var ios = 'https://apps.apple.com/br/app/id6834571530';
  var pacote = 'br.com.rcpflow.app';
  // A marcação de origem aparece em Aquisição de usuários, na Play Console.
  var origem = 'referrer=' + encodeURIComponent('utm_source=site&utm_medium=baixar');
  var android = 'https://play.google.com/store/apps/details?id=' + pacote + '&' + origem;
  var ua = navigator.userAgent || '';
  var iPadDesktop = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  if (/android/i.test(ua)) {
    // No navegador do Instagram e do Facebook, o link https da Play abre a página web da loja (sem o
    // botão Instalar do app). market:// abre o app da Play Store; se nada abrir, volta para o https.
    location.href = 'market://details?id=' + pacote + '&' + origem;
    setTimeout(function () { if (!document.hidden) location.replace(android); }, 1500);
  } else if (/iPhone|iPad|iPod/.test(ua) || iPadDesktop) {
    location.replace(ios);
  }
})();
