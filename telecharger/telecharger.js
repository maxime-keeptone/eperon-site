// La page « Télécharger » : UN gros bouton, déjà choisi pour l'ordinateur du visiteur (façon Chrome, Zed, Notion),
// et les gestes d'installation de ce système juste dessous ; ceux des autres ordinateurs restent pliés.
// Sans ce programme : trois gros boutons (Windows, Mac, Linux), la ligne « Mac avec processeur Intel ? » en petit, les trois plis fermés.
// Rien ne part : on lit seulement ce que le navigateur dit de lui-même.
(function () {
  var un = document.getElementById('tel-un');
  var trois = document.getElementById('tel-trois');
  var gros = document.getElementById('tel-gros');
  if (!un || !trois || !gros) return;
  var nav = window.navigator || {};
  var ua = nav.userAgent || '';
  var donnees = nav.userAgentData;
  var plateforme = (donnees && donnees.platform) || nav.platform || '';
  var tactile = (nav.maxTouchPoints || 0) > 1;

  // Téléphone ou tablette (l'iPad se dit « Mac », mais il a un écran tactile).
  var telephone =
    (donnees && donnees.mobile) ||
    /Android|iPhone|iPad|iPod|Mobile/i.test(ua) ||
    (/Mac/i.test(plateforme) && tactile);

  // Téléphone : le message à la place de la phrase, et aucun bouton de téléchargement (telecharger.css).
  if (telephone) {
    document.documentElement.classList.add('tel-sur-telephone');
    var message = document.getElementById('tel-telephone');
    if (message) message.hidden = false;
    return;
  }

  var systeme = '';
  if (/Win/i.test(plateforme) || /Windows/i.test(ua)) systeme = 'windows';
  else if (/Mac/i.test(plateforme) || /Macintosh/i.test(ua)) systeme = 'mac';
  else if (/Linux/i.test(plateforme) || (/Linux/i.test(ua) && !/CrOS/i.test(ua))) systeme = 'linux';
  // Système inconnu (ChromeOS…) : on garde les trois boutons.
  if (!systeme) return;

  // Le lien et la taille d'un fichier : lus dans la liste « Un autre ordinateur ? », le seul endroit où ils sont écrits.
  function ligne(nom) {
    return document.querySelector('#tel-liste [data-systeme="' + nom + '"]');
  }
  function lien(nom) {
    var a = ligne(nom) && ligne(nom).querySelector('a');
    return a ? a.getAttribute('href') : '';
  }
  function taille(nom) {
    var t = document.querySelector('#tel-liste [data-taille="' + nom + '"]');
    return t ? t.textContent : '';
  }
  var intel = document.getElementById('tel-intel');
  var tailleIci = document.getElementById('tel-taille');

  function bouton(texte, fichier, puceInconnue) {
    gros.textContent = texte;
    gros.setAttribute('href', lien(fichier));
    if (tailleIci) tailleIci.textContent = taille(fichier);
    if (intel) intel.hidden = !puceInconnue;
  }

  if (systeme === 'windows') bouton('Télécharger pour Windows', 'windows', false);
  else if (systeme === 'linux') bouton('Télécharger pour Linux', 'linux', false);
  else {
    // Mac : Chrome et Edge disent quelle puce ; Safari et Firefox non. Sans réponse : la puce Apple (la plupart des Mac
    // récents), et une petite ligne pour les Mac avec processeur Intel.
    bouton('Télécharger pour Mac', 'mac-arm', true);
    if (donnees && typeof donnees.getHighEntropyValues === 'function') {
      donnees
        .getHighEntropyValues(['architecture'])
        .then(function (v) {
          if (v && v.architecture === 'arm') bouton('Télécharger pour Mac', 'mac-arm', false);
          else if (v && v.architecture === 'x86') bouton('Télécharger pour Mac', 'mac-intel', false);
        })
        .catch(function () {});
    }
  }
  trois.hidden = true;
  un.hidden = false;

  // Les gestes du système reconnu : sortis de leur pli, ouverts, sous un titre à eux.
  var pli = document.querySelector('#tel-plis details[data-systeme="' + systeme + '"]');
  var ici = document.getElementById('tel-ici');
  if (!pli || !ici) return;
  var corps = pli.querySelector('.tel-pli-corps');
  var titre = document.createElement('h2');
  titre.textContent = pli.getAttribute('data-titre') || '';
  var carte = document.createElement('div');
  carte.className = 'groupe tel-ici-carte';
  if (pli.id) carte.id = pli.id;
  carte.appendChild(corps);
  ici.appendChild(titre);
  ici.appendChild(carte);
  ici.hidden = false;
  pli.parentNode.removeChild(pli);
})();
