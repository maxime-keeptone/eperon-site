/* Pendule d’échecs Éperon — sans dépendance, sans rien charger d’Internet.
   Le temps se calcule sur l’horloge réelle (performance.now) : on ne compte
   jamais des tics, donc la pendule ne dérive pas. */
'use strict';

/* ───────────── Tous les textes, au même endroit (pour les traduire) ───────────── */
const TEXTES = {
  titrePage: 'Pendule d’échecs en ligne, gratuite — Éperon',
  blancs: 'Blancs',
  noirs: 'Noirs',
  enHaut: 'En haut',
  enBas: 'En bas',
  aGauche: 'À gauche',
  aDroite: 'À droite',
  joueur: (place) => `Joueur ${place.toLowerCase()}`,
  coups: (n) => (n <= 1 ? `${n} coup` : `${n} coups`),
  coupsSur: (n, total) => `${n} / ${total} coups`,
  invitation: 'Noirs, touchez ici pour lancer',
  enPause: 'En pause',
  enPauseRienPerdu: 'En pause · rien n’est perdu',
  tempsEcoule: 'Temps écoulé',
  gagneAuTemps: (couleur) => `Les ${couleur} gagnent au temps`,
  tempsFaible: 'Temps faible',
  modeCourt: {
    aucun: '',
    fischer: (s) => `+${s} s`,
    delai: (s) => `Délai ${s} s`,
    bronstein: (s) => `Bronstein ${s} s`,
    sablier: () => 'Sablier',
  },
  // la barre
  remettreAZero: 'Remettre à zéro',
  pause: 'Pause',
  reprendre: 'Reprendre',
  reglages: 'Réglages',
  nouvellePartieCourt: 'Nouvelle partie',
  ok: 'OK',
  annuler: 'Annuler',
  zeroTitre: 'Remettre la pendule à zéro ?',
  zeroTexte: 'La partie en cours s’arrête et les deux temps reviennent au départ.',
  // les avis de la feuille
  avisCadenceGardee: 'Cadence enregistrée',
  avisCadenceRetiree: 'Cadence retirée',
  // la feuille de réglages, niveau 1
  sCorriger: 'Corriger le temps',
  sCadence: 'Cadence',
  sVosCadences: 'Vos cadences',
  sPreferences: 'Préférences',
  categories: { bullet: 'Bullet', blitz: 'Blitz', rapide: 'Rapide', classique: 'Classique' },
  cadencePerso: 'Cadence personnalisée',
  enregistrer: 'Enregistrer cette cadence',
  retirerCadence: 'Retirer',
  questionTitre: 'Une partie est en cours',
  nouvellePartieEn: (nom) => `Nouvelle partie en ${nom}`,
  garderPartie: 'Garder la partie en cours',
  sons: 'Sons',
  vibration: 'Vibration',
  vibrationAbsente: 'Pas disponible sur cet appareil',
  alerteFaible: 'Temps faible',
  non: 'Non',
  apparence: 'Apparence',
  habits: ['Sobre', 'Objet', 'Signature'],
  pleinEcran: 'Plein écran',
  signature: 'Éperon, le coach d’échecs gratuit',
  lienEperon: 'https://eperon.io/',
  // le son
  son: 'Son',
  sEcouter: 'Écouter',
  sVolume: 'Volume',
  jeuxSons: {
    bois: ['Bois', 'Un toc mat, comme une pendule mécanique'],
    clic: ['Clic', 'Sec et court'],
    cloche: ['Cloche', 'Douce et claire'],
    goutte: ['Goutte', 'Une goutte d’eau'],
    numerique: ['Numérique', 'Le bip d’une pendule électronique'],
    feutre: ['Feutré', 'Grave et discret'],
    aucun: ['Aucun', 'Silence'],
  },
  ecouterCoup: 'Coup',
  ecouterAlerte: 'Temps faible',
  ecouterDrapeau: 'Fin',
  volumes: ['Doux', 'Moyen', 'Fort'],
  noteIphoneSon: 'Sur iPhone, le son part après votre premier toucher, et le bouton silencieux le coupe.',
  // le plein écran sur iPhone
  pleinIntro: 'Sur iPhone, Safari ne laisse pas une page passer en plein écran. Ajoutée à l’écran d’accueil, la pendule s’ouvre en plein écran et marche sans Internet.',
  pas1: ['Touchez le bouton Partager', 'En bas de Safari. S’il n’est pas visible, touchez d’abord « ··· ».'],
  pas2: ['Choisissez « Sur l’écran d’accueil »', 'Faites défiler la liste si besoin, puis touchez « Ajouter ».'],
  pas3: ['Ouvrez « Pendule » depuis l’écran d’accueil', 'Elle s’ouvre en plein écran et marche sans Internet.'],
  installer: 'Installer sur l’écran d’accueil',
  installerSous: 'Plein écran, et sans Internet',
  astuceIphone: 'Plein écran : installez la pendule',
  astuceInstaller: 'Installez la pendule : plein écran, sans Internet',
  fermer: 'Fermer',
  raccourcis: 'Au clavier : Espace joue le coup, P met en pause.',
  raccourcisPlein: 'Au clavier : Espace joue le coup, P met en pause, F passe en plein écran.',
  // niveau 2 : la cadence personnalisée
  sTemps: 'Temps',
  sMode: 'Mode de temps',
  sPeriodes: 'Deuxième période',
  tempsDepart: 'Départ',
  heures: 'h',
  minutes: 'min',
  secondes: 's',
  ajoutParCoup: 'Ajout par coup',
  delai: 'Délai',
  tempsNul: 'Il faut au moins une seconde.',
  tempsDifferent: 'Temps différent par joueur',
  modes: {
    aucun: ['Sans ajout', 'Rien ne s’ajoute'],
    fischer: ['Ajout par coup', 'Du temps s’ajoute à chaque coup'],
    delai: ['Délai simple', 'Le temps attend avant de baisser'],
    bronstein: ['Bronstein', 'Le temps pris est rendu, jusqu’au délai'],
    sablier: ['Sablier', 'Votre temps passe à l’adversaire'],
  },
  apres: 'Après',
  coupsMot: 'coups',
  ajouter: '+',
  ajouterPeriode: 'Ajouter une période',
  retirerPeriode: 'Retirer cette période',
  duree: (h, m, s) => [h ? `${h} h` : '', m ? `${m} min` : '', s ? `${s} s` : ''].filter(Boolean).join(' ') || '0 s',
  contre: (a, b) => `${a} contre ${b}`,
  resumePeriode: (n, d) => `${n} coups +${d}`,
  resumeMode: { aucun: '', fischer: (s) => `+ ${s} s`, delai: (s) => `délai ${s} s`, bronstein: (s) => `Bronstein ${s} s`, sablier: () => 'sablier' },
};

/* ───────────── Les cadences toutes prêtes ───────────── */
const CADENCES = [
  [1, 0, 'bullet'], [3, 0, 'blitz'], [3, 2, 'blitz'], [5, 0, 'blitz'], [5, 3, 'blitz'],
  [10, 0, 'rapide'], [10, 5, 'rapide'], [15, 10, 'rapide'], [30, 0, 'classique'], [90, 30, 'classique'],
];
const MIN = 60000;
const SEC = 1000;
const CLE = 'eperon.pendule.v1';

function cadenceToutePrete(min, ajoutS) {
  return {
    prete: `${min}+${ajoutS}`,
    meme: true,
    mode: ajoutS > 0 ? 'fischer' : 'aucun',
    joueurs: [{ temps: min * MIN, ajout: ajoutS * SEC }, { temps: min * MIN, ajout: ajoutS * SEC }],
    periodes: [],
  };
}

const REGLAGES_DEPART = {
  cadence: cadenceToutePrete(5, 3),
  sons: 'bois', // un des jeux de sons.js, ou 'aucun'
  volume: 2, // 1 doux · 2 moyen · 3 fort
  vibration: true,
  astuceFermee: false, // la ligne « plein écran » de l’écran prêt, montrée une seule fois
  alerte: 30, // en secondes ; 0 = pas d’alerte
  habit: 2, // 2 Objet (choisi par Maxime le 7 décembre) ; 1 et 3 seulement par ?habit= dans l’adresse
  mesCadences: [],
};

/* ───────────── L’état ───────────── */
let reglages = clone(REGLAGES_DEPART);
let partie = null;
let debutSegment = 0; // performance.now() quand la pendule a (re)démarré
let feuilleOuverte = false;
let verrouEcran = null;
let pauseArrierePlan = false;

function clone(o) { return JSON.parse(JSON.stringify(o)); }
function memes(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

function nouvellePartie(cadence) {
  return {
    statut: 'pret', // pret · marche · pause · drapeau
    cadence: clone(cadence),
    depart: [cadence.joueurs[0].temps, cadence.joueurs[1].temps], // temps au début du tour en cours
    actif: null,
    ecoule: 0, // temps déjà passé dans ce tour, avant le segment en cours
    coups: [0, 0],
    blancs: null,
    drapeau: null,
    alerteFaite: [false, false],
  };
}

function ecouleTour(t) {
  return partie.ecoule + (partie.statut === 'marche' ? t - debutSegment : 0);
}

/* Les deux temps restants, à l’instant t — un calcul, jamais un compte de tics. */
function restants(t) {
  const r = partie.depart.slice();
  const a = partie.actif;
  if (a === null || partie.statut === 'drapeau') return r;
  const e = ecouleTour(t);
  const c = partie.cadence;
  const pris = c.mode === 'delai' ? Math.max(0, e - c.joueurs[a].ajout) : e;
  r[a] -= pris;
  if (c.mode === 'sablier') r[1 - a] += pris;
  return r;
}

/* ───────────── Les gestes ───────────── */
/* Deux doigts en même temps : si l’autre moitié vient de passer la main et que son doigt est encore
   posé, ce toucher est un toucher « en même temps », pas un coup joué : on l’ignore. */
let dernierBasculement = -Infinity;
const doigts = new Map(); // pointerId → moitié touchée

function appuyer(i, { autreDoigt = false } = {}) {
  if (feuilleOuverte || !document.getElementById('alerte').hidden) return;
  const t = performance.now();
  if (autreDoigt && t - dernierBasculement < 150) return;
  if (partie.statut === 'pret') {
    if (astuceAMontrer()) reglages.astuceFermee = true;
    partie.blancs = 1 - i;
    partie.actif = 1 - i;
    partie.statut = 'marche';
    partie.ecoule = 0;
    debutSegment = t;
    dernierBasculement = t;
    retour('coup');
    garderEcran();
    rafraichir();
    sauver();
    return;
  }
  if (partie.statut === 'pause' && partie.actif === i) {
    // la plaque dit déjà « En pause » : on montre seulement où reprendre, sans rien poser par-dessus
    const bp = $('#btn-pause');
    bp.classList.remove('appel');
    void bp.offsetWidth;
    bp.classList.add('appel');
    return;
  }
  if (partie.statut !== 'marche' || partie.actif !== i) return;
  if (verifierDrapeau(t)) return;
  const e = ecouleTour(t);
  const r = restants(t);
  const c = partie.cadence;
  const ajout = c.joueurs[i].ajout;
  if (c.mode === 'fischer') r[i] += ajout;
  if (c.mode === 'bronstein') r[i] += Math.min(e, ajout);
  partie.coups[i] += 1;
  for (const p of c.periodes) if (partie.coups[i] === p.apresCoups) r[i] += p.ajout;
  partie.depart = r;
  dernierBasculement = t;
  partie.actif = 1 - i;
  partie.ecoule = 0;
  debutSegment = t;
  const seuil = reglages.alerte * SEC;
  if (r[1 - i] > seuil + 10 * SEC) partie.alerteFaite[1 - i] = false;
  retour('coup');
  rafraichir();
  sauver();
}

function mettreEnPause() {
  if (partie.statut !== 'marche') return;
  partie.ecoule = ecouleTour(performance.now());
  partie.statut = 'pause';
  lacherEcran();
  rafraichir();
  sauver();
}

function reprendre() {
  if (partie.statut !== 'pause') return;
  partie.statut = 'marche';
  partie.pauseAuto = false;
  partie.rienPerdu = false;
  debutSegment = performance.now();
  garderEcran();
  rafraichir();
  sauver();
}

function remettreAZero() {
  partie = nouvellePartie(reglages.cadence);
  lacherEcran();
  rafraichir();
  sauver();
}

function verifierDrapeau(t) {
  if (partie.statut !== 'marche') return false;
  const r = restants(t);
  const a = partie.actif;
  if (r[a] > 0) return false;
  if (partie.cadence.mode === 'sablier') r[1 - a] += r[a]; // ne rend pas plus que ce qui a été pris
  r[a] = 0;
  partie.depart = r;
  partie.ecoule = 0;
  partie.statut = 'drapeau';
  partie.drapeau = a;
  lacherEcran();
  retour('drapeau');
  rafraichir();
  sauver();
  return true;
}

function verifierAlerte(t) {
  if (partie.statut !== 'marche' || !reglages.alerte) return;
  const a = partie.actif;
  const r = restants(t)[a];
  if (!partie.alerteFaite[a] && r <= reglages.alerte * SEC && partie.depart[a] > reglages.alerte * SEC) {
    partie.alerteFaite[a] = true;
    retour('alerte');
    // un signe à l’écran aussi : le son peut être coupé, et l’iPhone ne vibre pas pour une page
    const cu = $('#curseur');
    cu.classList.remove('eclair');
    void cu.offsetWidth;
    cu.classList.add('eclair');
  }
}

/* Corriger le temps d’un joueur, pendant la pause (ou après le drapeau). */
function corriger(i, delta) {
  const t = performance.now();
  const r = restants(t);
  const voulu = Math.max(0, r[i] + delta);
  partie.depart[i] += voulu - r[i];
  if (partie.statut === 'drapeau' && partie.drapeau === i && voulu > 0) {
    partie.statut = 'pause';
    partie.drapeau = null;
  }
  rafraichir();
  sauver();
}

/* ───────────── Le son et la vibration ───────────── */
let audio = null;
const VOLUMES = { 1: 0.3, 2: 0.6, 3: 1 };
function jouerSon(jeu, genre) {
  if (jeu === 'aucun' || !window.SonsPendule) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    const sortie = audio.createGain();
    sortie.gain.value = VOLUMES[reglages.volume] || 0.6;
    sortie.connect(audio.destination);
    SonsPendule.jouer(audio, sortie, jeu, genre, audio.currentTime + 0.01);
    window.__dernierSon = `${jeu}:${genre}`; // pour les essais
  } catch (_) { /* pas de son sur cet appareil : la pendule marche quand même */ }
}
function retour(genre) {
  if (reglages.vibration && navigator.vibrate) {
    navigator.vibrate(genre === 'coup' ? 12 : genre === 'alerte' ? [40, 80, 40] : [120, 80, 120, 80, 240]);
  }
  jouerSon(reglages.sons, genre);
}

/* ───────────── L’écran reste allumé, le plein écran ───────────── */
async function garderEcran() {
  if (!('wakeLock' in navigator) || verrouEcran || document.visibilityState !== 'visible') return;
  try {
    verrouEcran = await navigator.wakeLock.request('screen');
    verrouEcran.addEventListener('release', () => { verrouEcran = null; });
  } catch (_) { verrouEcran = null; }
}
function lacherEcran() {
  if (verrouEcran) verrouEcran.release().catch(() => {});
  verrouEcran = null;
}
/* Ouverte depuis l’écran d’accueil : elle est déjà en plein écran (iPhone le dit par navigator.standalone). */
const enAppli = navigator.standalone === true || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
document.documentElement.classList.toggle('appli', enAppli);
const surIos = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let invitationInstall = null; // l’évènement « beforeinstallprompt » de Chrome, gardé pour le bouton
function pleinEcranPossible() {
  return !enAppli && !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
}
async function proposerInstallation() {
  if (!invitationInstall) return;
  const ev = invitationInstall;
  invitationInstall = null;
  ev.prompt();
  try { await ev.userChoice; } catch (_) { /* rien */ }
  reglages.astuceFermee = true;
  rafraichir();
  sauver();
}
/* Une ligne fine, sous la plaque du bas, sur l’écran prêt : dite une seule fois, jamais par-dessus rien. */
function astuceAMontrer() {
  if (enAppli || reglages.astuceFermee || partie.statut !== 'pret' || paysage.matches) return '';
  if (surIos) return TEXTES.astuceIphone;
  if (invitationInstall) return TEXTES.astuceInstaller;
  return '';
}
function fermerAstuce() {
  reglages.astuceFermee = true;
  rafraichir();
  sauver();
}
function basculerPleinEcran() {
  const dedans = document.fullscreenElement || document.webkitFullscreenElement;
  if (dedans) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  else {
    const el = document.documentElement;
    (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
  }
}

/* ───────────── Garder l’état : rien ne se perd ───────────── */
function sauver() {
  try {
    const copie = clone(partie);
    if (partie.statut === 'marche') copie.ecoule = ecouleTour(performance.now());
    localStorage.setItem(CLE, JSON.stringify({ v: 1, reglages, partie: copie }));
  } catch (_) { /* stockage plein ou interdit : la pendule continue */ }
}
function charger() {
  try {
    const d = JSON.parse(localStorage.getItem(CLE) || 'null');
    if (!d || d.v !== 1) return false;
    reglages = Object.assign(clone(REGLAGES_DEPART), d.reglages);
    // anciens réglages : « son » coupé devient « Aucun » ; l’habit revient à celui choisi par Maxime
    if (d.reglages && d.reglages.son === false && !d.reglages.sons) reglages.sons = 'aucun';
    delete reglages.son;
    if (!SonsPendule.jeux.includes(reglages.sons)) reglages.sons = reglages.sons === 'aucun' ? 'aucun' : 'bois';
    if (![1, 2, 3].includes(reglages.volume)) reglages.volume = 2;
    reglages.habit = 2;
    partie = d.partie;
    // En marche au départ de la page (ou mise en pause par son départ) : pause, et on le dit.
    if (partie && (partie.statut === 'marche' || (partie.statut === 'pause' && partie.pauseAuto))) {
      partie.statut = 'pause';
      partie.pauseAuto = false;
      partie.rienPerdu = true; // la plaque le dit : « En pause · rien n’est perdu »
      return 'recharge';
    }
    return true;
  } catch (_) { return false; }
}

/* ───────────── L’affichage ───────────── */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => r.querySelectorAll(s);
const racine = $('#pendule');
const moities = [$('#moitie-0'), $('#moitie-1')];
const dernier = [{}, {}];
const paysage = matchMedia('(orientation: landscape) and (max-height: 520px)'); // le même seuil que pendule.css

/* iPhone, pendule ouverte depuis l’écran d’accueil : certaines versions d’iOS donnent à la page une hauteur
   plus courte que l’écran, et laissent un vide en bas. Dans ce cas seulement, la pendule prend la hauteur
   de l’écran lui-même (la zone sûre de la barre d’accueil reste respectée par le padding). */
function recalerHauteur() {
  if (navigator.standalone !== true) return;
  const paysageEcran = matchMedia('(orientation: landscape)').matches;
  const ecran = paysageEcran ? Math.min(screen.width, screen.height) : Math.max(screen.width, screen.height);
  const vue = Math.max(window.innerHeight, document.documentElement.clientHeight);
  const court = ecran > vue + 1;
  racine.style.height = court ? `${ecran}px` : '';
  racine.style.bottom = court ? 'auto' : '';
  if (partie) placerFonds();
}

function place(i) {
  if (paysage.matches) return i === 1 ? TEXTES.aGauche : TEXTES.aDroite;
  return i === 1 ? TEXTES.enHaut : TEXTES.enBas;
}

function formater(ms) {
  ms = Math.max(0, ms);
  if (ms < 10 * SEC) {
    const d = Math.floor(ms / 100);
    return { principal: `${Math.floor(d / 10)}`, dixiemes: `,${d % 10}` }; // « 7,9 », sans « 0: » inutile
  }
  const tot = Math.floor(ms / 1000);
  const h = Math.floor(tot / 3600);
  const m = Math.floor((tot % 3600) / 60);
  const s = tot % 60;
  const ss = String(s).padStart(2, '0');
  return { principal: h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`, dixiemes: '' };
}

function afficherTemps(t) {
  const r = restants(t);
  const plusGrand = Math.max(r[0], r[1], partie.cadence.joueurs[0].temps, partie.cadence.joueurs[1].temps);
  const taille = plusGrand >= 3600 * SEC ? 'long' : plusGrand >= 600 * SEC ? 'moyen' : 'court';
  if (racine.dataset.taille !== taille) { racine.dataset.taille = taille; ajusterChiffres(); }
  for (const i of [0, 1]) {
    const f = formater(r[i]);
    const faible = partie.statut !== 'pret' && r[i] < 10 * SEC;
    const d = dernier[i];
    if (d.principal !== f.principal) { $('[data-role=principal]', moities[i]).innerHTML = enCases(f.principal); d.principal = f.principal; }
    if (d.dixiemes !== f.dixiemes) { $('[data-role=dixiemes]', moities[i]).innerHTML = enCases(f.dixiemes); d.dixiemes = f.dixiemes; }
    if (d.faible !== faible) {
      const avant = d.faible;
      moities[i].classList.toggle('faible', faible);
      d.faible = faible;
      if (avant !== null && avant !== undefined) placerFonds();
    }
    // temps faible (le seuil choisi) : un signe qui reste à l’écran, en plus du son
    const alerte = partie.statut === 'marche' && partie.actif === i && reglages.alerte > 0
      && r[i] <= reglages.alerte * SEC && r[i] >= 10 * SEC;
    if (d.alerte !== alerte) {
      d.alerte = alerte;
      moities[i].classList.toggle('basse', alerte);
      const mo = $('[data-role=mode]', moities[i]);
      mo.textContent = alerte ? TEXTES.tempsFaible : (mo.dataset.texte || '');
    }
    // le temps qui se voit : la part qui reste, de 1 (plein) à 0 (vide)
    const part = Math.max(0, Math.min(1, r[i] / Math.max(1, partie.cadence.joueurs[i].temps)));
    const arrondie = Math.round(part * 2000) / 2000;
    if (d.part !== arrondie) {
      d.part = arrondie;
      const anneau = $('[data-role=anneau]', moities[i]);
      anneau.style.strokeDashoffset = String(TOUR_ANNEAU * (1 - arrondie));
      poserTour(i, arrondie);
      const n = arrondie * 8;
      $$('.case', moities[i]).forEach((c, k) => {
        c.style.opacity = k < Math.floor(n) ? '1' : k === Math.floor(n) ? String(0.16 + 0.84 * (n - k)) : '0.16';
      });
    }
  }
}

/* Chaque signe dans sa case de largeur fixe : les chiffres ne bougent jamais, quelle que soit la police. */
function enCases(s) {
  return [...s].map((c) => `<span class="ch${c === ':' ? ' dp' : c === ',' ? ' vg' : ''}">${c}</span>`).join('');
}

/* Le roi Éperon (le tracé du jeu de pièces de l’appli, frontend/src/design/pieces/eperonPieces.ts), en petit. */
const ROI_CORPS = 'M50,90L76,90Q80,90 80,86.4Q80,83 76.2,82.4C70.5,81.4 67.5,79.2 67,75.5C64,70.5 61.2,63 60.6,57L62,56.2Q63,56.2 63,55.2L63,55.2Q63,54.2 62,54.2L61.7,54.2L61.7,53.2Q61.7,52.2 60.7,52.2L60.2,52.2C62.5,45.5 66.5,40.5 69.6,37Q70.8,35.4 69,35.4L66.2,35.4L66.2,33C65.4,27.5 59,24.4 50,24.2C41,24.4 34.6,27.5 33.8,33L33.8,35.4L31,35.4Q29.2,35.4 30.4,37C33.5,40.5 37.5,45.5 39.8,52.2L39.3,52.2Q38.3,52.2 38.3,53.2L38.3,54.2L38,54.2Q37,54.2 37,55.2L37,55.2Q37,56.2 38,56.2L39.4,57C38.8,63 36,70.5 33,75.5C32.5,79.2 29.5,81.4 23.8,82.4Q20,83 20,86.4Q20,90 24,90L50,90Z';
const ROI_CROIX = 'M47.3,6 Q47.3,4 49.3,4 L50.7,4 Q52.7,4 52.7,6 L52.7,9 L56.6,9 Q58.6,9 58.6,11 L58.6,12.4 Q58.6,14.4 56.6,14.4 L52.7,14.4 L52.7,26 L47.3,26 L47.3,14.4 L43.4,14.4 Q41.4,14.4 41.4,12.4 L41.4,11 Q41.4,9 43.4,9 L47.3,9 Z';
function roiSvg(blanc, cle) {
  const c = blanc
    ? { fill: '#F7F1E4', stroke: '#18202E', light: '#FFFFFF', shade: '#B2A386' }
    : { fill: '#0B111C', stroke: '#C9D1DD', light: '#6B7A99', shade: '#05070C' }; // plein d’encre, fin contour clair : lisible sur le bleu nuit
  const id = `roi${blanc ? 'b' : 'n'}${cle}`;
  const corps = `<path d='${ROI_CORPS}'/><path d='${ROI_CROIX}'/><rect x='30.6' y='72.7' width='38.8' height='5.6' rx='2.8'/>`;
  return `<svg class="roi ${blanc ? 'roi-blanc' : 'roi-noir'}" viewBox="0 3 100 88" aria-hidden="true"><defs>` +
    `<linearGradient id='${id}' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${c.light}'/><stop offset='0.42' stop-color='${c.fill}'/><stop offset='1' stop-color='${c.shade}'/></linearGradient></defs>` +
    `<g fill='${c.stroke}' stroke='${c.stroke}' stroke-width='${blanc ? 5.2 : 5}' stroke-linejoin='round'>${corps}</g>` +
    `<g fill='${c.fill}' stroke='none'>${corps}</g>` +
    `<rect x='30.6' y='72.7' width='38.8' height='5.6' rx='2.8' fill='url(#${id})'/>` +
    `<path d='M32.2,78.1L67.8,78.1' stroke='${c.stroke}' stroke-opacity='0.55' stroke-width='1'/></svg>`;
}

const TOUR_ANNEAU = 2 * Math.PI * 45;
function construireMoitie(m) {
  $('.moitie-dedans', m).innerHTML = `
    <svg class="tour" aria-hidden="true" data-role="tour">
      <path class="tour-piste"/>
      <path class="tour-reste" pathLength="1000" stroke-dasharray="1000 1000"/>
      <path class="tour-depart"/>
      <circle class="tour-repere" r="6.5"/>
    </svg>
    <span class="moitie-haut">
      <span class="etiquette" data-role="couleur"></span>
      <span class="etiquette etiquette-droite" data-role="mode"></span>
    </span>
    <span class="milieu">
      <span class="anneau" aria-hidden="true"><svg viewBox="0 0 100 100">
        <circle class="anneau-graduations" cx="50" cy="50" r="48.6"/>
        <circle class="anneau-piste" cx="50" cy="50" r="45"/>
        <circle class="anneau-reste" data-role="anneau" cx="50" cy="50" r="45" transform="rotate(-90 50 50)" stroke-dasharray="${TOUR_ANNEAU}"/>
      </svg></span>
      <span class="temps" data-role="temps"><span class="principal" data-role="principal"></span><span class="dixiemes" data-role="dixiemes"></span></span>
      <span class="annonce" data-role="annonce"></span>
      <span class="rang" aria-hidden="true">${'<span class="case"></span>'.repeat(8)}</span>
    </span>
    <span class="moitie-bas">
      <span class="indice" data-role="indice"></span>
      <span class="coups" data-role="coups"></span>
    </span>`;
}

/* Le tour de plaque : un trait qui suit le bord arrondi de la moitié, parti du haut au milieu
   (midi, vu du joueur), dans le sens des aiguilles d’une montre. */
const longueurTour = [0, 0];
function dessinerTour(i) {
  const m = moities[i];
  const svg = $('[data-role=tour]', m);
  const w = m.offsetWidth;
  const h = m.offsetHeight;
  if (!w || !h) return;
  const st = getComputedStyle(racine);
  const e = parseFloat(st.getPropertyValue('--tour-ecart')) || 10;
  const R = parseFloat(st.getPropertyValue('--r-moitie')) || 28;
  const r = Math.max(4, R - e);
  const x0 = e, y0 = e, x1 = w - e, y1 = h - e;
  const d = `M${w / 2},${y0} L${x1 - r},${y0} A${r},${r} 0 0 1 ${x1},${y0 + r} L${x1},${y1 - r} A${r},${r} 0 0 1 ${x1 - r},${y1}` +
    ` L${x0 + r},${y1} A${r},${r} 0 0 1 ${x0},${y1 - r} L${x0},${y0 + r} A${r},${r} 0 0 1 ${x0 + r},${y0} Z`;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.querySelectorAll('.tour-piste, .tour-reste').forEach((p) => p.setAttribute('d', d));
  // le départ (midi) : un petit trait en travers, pour lire d’un coup d’œil d’où part le temps
  $('.tour-depart', svg).setAttribute('d', `M${w / 2},${y0 - 6} L${w / 2},${y0 + 6}`);
  longueurTour[i] = $('.tour-piste', svg).getTotalLength();
  dernier[i].part = null;
}
function poserTour(i, part) {
  const svg = $('[data-role=tour]', moities[i]);
  $('.tour-reste', svg).style.strokeDashoffset = String(1000 * (1 - part));
  const L = longueurTour[i];
  if (!L) return;
  const pt = $('.tour-piste', svg).getPointAtLength(Math.max(0.01, part) * L);
  const rep = $('.tour-repere', svg);
  rep.setAttribute('cx', pt.x.toFixed(1));
  rep.setAttribute('cy', pt.y.toFixed(1));
}

/* Les plaques suivent les moitiés ; le curseur glisse vers la moitié qui a la main. */
function placerFonds() {
  for (const i of [0, 1]) {
    const m = moities[i];
    const cle = `${m.offsetWidth}x${m.offsetHeight}x${racine.dataset.habit}`;
    if (m.dataset.taillePosee !== cle) { m.dataset.taillePosee = cle; dessinerTour(i); }
  }
  for (const i of [0, 1]) {
    const m = moities[i];
    const pl = $(`#plaque-${i}`);
    pl.style.left = `${m.offsetLeft}px`;
    pl.style.top = `${m.offsetTop}px`;
    pl.style.width = `${m.offsetWidth}px`;
    pl.style.height = `${m.offsetHeight}px`;
    pl.style.setProperty('--case', `${m.offsetWidth / 8}px`);
  }
  ajusterChiffres();
  const cu = $('#curseur');
  const a = partie.actif === null ? 0 : partie.actif;
  const m = moities[a];
  cu.style.width = `${m.offsetWidth}px`;
  cu.style.height = `${m.offsetHeight}px`;
  cu.style.setProperty('--case', `${m.offsetWidth / 8}px`);
  cu.style.transform = `translate(${m.offsetLeft}px, ${m.offsetTop}px)`;
  const p = partie;
  cu.dataset.etat = p.statut === 'pret' ? 'cache'
    : p.statut === 'drapeau' ? 'drapeau'
    : p.statut === 'pause' ? 'pause'
    : moities[a].classList.contains('faible') ? 'faible' : 'marche';
}

/* La taille des chiffres se calcule sur la place réelle de chaque plaque (largeur ET hauteur, texte le plus
   long de la cadence compris), la même pour les deux joueurs. Si la hauteur manque, les petits textes du haut
   et du bas de la plaque se retirent d’eux-mêmes pour laisser la place aux chiffres. */
const REFERENCES = { court: '0:00', moyen: '00:00', long: '0:00:00' };
let sonde = null;
function largeurParEm() {
  if (!sonde) {
    sonde = document.createElement('span');
    sonde.className = 'temps sonde';
    sonde.setAttribute('aria-hidden', 'true');
    $('.milieu', moities[0]).appendChild(sonde);
  }
  const ref = REFERENCES[racine.dataset.taille] || REFERENCES.court;
  if (sonde.dataset.ref !== ref) { sonde.innerHTML = enCases(ref); sonde.dataset.ref = ref; }
  return sonde.getBoundingClientRect().width / 100;
}
function placeDansPlaque(m, sansPetits) {
  const dd = $('.moitie-dedans', m);
  const st = getComputedStyle(dd);
  const l = dd.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight);
  let h = dd.clientHeight - parseFloat(st.paddingTop) - parseFloat(st.paddingBottom);
  if (!sansPetits) h -= $('.moitie-haut', m).offsetHeight + $('.moitie-bas', m).offsetHeight;
  const an = $('[data-role=annonce]', m);
  if (an.textContent) h -= an.offsetHeight + parseFloat(getComputedStyle(an).marginTop);
  return [l, h, m.offsetHeight];
}
function ajusterChiffres() {
  if (racine.dataset.habit !== '2' || !moities[0].offsetWidth) { racine.classList.remove('mesuree', 'serre'); return; }
  const parEm = largeurParEm();
  if (!parEm) return;
  const calcul = (sansPetits) => {
    let fl = Infinity; let fh = Infinity; let ph = Infinity;
    for (const m of moities) {
      const [l, h, hp] = placeDansPlaque(m, sansPetits);
      fl = Math.min(fl, (l * 0.96) / parEm);
      fh = Math.min(fh, h * 0.98);
      ph = Math.min(ph, hp);
    }
    return { fl, fh, ph };
  };
  racine.classList.remove('serre');
  let c = calcul(false);
  // la hauteur manque (chiffres plus petits que ce que la largeur permet, et sous 28 % de la plaque) :
  // les petits textes se retirent
  // ou bien la largeur manque pour les petits textes (plaques étroites, en paysage) : ils se retirent aussi
  const tropLarge = moities.some((m) => {
    const dd = $('.moitie-dedans', m);
    const st = getComputedStyle(dd);
    const l = dd.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight);
    return ['.moitie-haut', '.moitie-bas'].some((sel) => {
      const r = $(sel, m);
      const largeur = [...r.children].reduce((t, x) => t + x.scrollWidth, 0) + 12;
      return largeur > l + 1;
    });
  });
  const serre = tropLarge || c.fh < Math.min(c.fl, 0.3 * c.ph);
  if (serre) { racine.classList.add('serre'); c = calcul(true); }
  const taille = Math.max(12, Math.floor(Math.min(c.fl, c.fh)));
  racine.style.setProperty('--taille-chiffres', `${taille}px`);
  racine.classList.add('mesuree');
}

function appliquerHabit() {
  const h = String(reglages.habit || 2);
  racine.dataset.habit = h;
  document.documentElement.dataset.habit = h;
}

const ICONE_DRAPEAU = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4"/><path d="M5 4.5h11.5l-2.2 4 2.2 4H5"/></svg>';

function rafraichir() {
  const p = partie;
  const statut = p.statut === 'marche' ? 'marche' : p.statut === 'pause' ? 'pause' : p.statut === 'drapeau' ? 'drapeau' : 'pret';
  racine.dataset.statut = statut;
  const c = p.cadence;
  for (const i of [0, 1]) {
    const m = moities[i];
    const perdant = p.statut === 'drapeau' && p.drapeau === i;
    const gagnant = p.statut === 'drapeau' && p.drapeau === 1 - i;
    m.classList.toggle('active', p.statut === 'marche' && p.actif === i);
    m.classList.toggle('a-la-main', p.actif === i);
    m.classList.toggle('drapeau', perdant);
    m.classList.toggle('gagnant', gagnant);
    const couleur = $('[data-role=couleur]', m);
    if (perdant) {
      couleur.innerHTML = `<span class="drapeau-mot">${ICONE_DRAPEAU}${TEXTES.tempsEcoule}</span>`;
    } else if (p.blancs !== null) {
      const blanc = p.blancs === i;
      couleur.innerHTML = `${roiSvg(blanc, i)}${blanc ? TEXTES.blancs : TEXTES.noirs}`;
    } else couleur.textContent = '';
    const s = Math.round(c.joueurs[i].ajout / SEC);
    const fm = TEXTES.modeCourt[c.mode];
    const mo = $('[data-role=mode]', m);
    mo.dataset.texte = typeof fm === 'function' ? fm(s) : '';
    mo.textContent = mo.dataset.texte;
    const prochaine = c.periodes.map((x) => x.apresCoups).filter((n) => n > p.coups[i]).sort((a, b) => a - b)[0];
    $('[data-role=coups]', m).textContent = p.statut === 'pret' ? '' : prochaine ? TEXTES.coupsSur(p.coups[i], prochaine) : TEXTES.coups(p.coups[i]);
    // une seule phrase par plaque, au centre, sous les chiffres
    let annonce = '';
    if (p.statut === 'pret') annonce = TEXTES.invitation;
    else if (gagnant) annonce = TEXTES.gagneAuTemps(p.blancs === i ? TEXTES.blancs : TEXTES.noirs);
    else if (p.statut === 'pause' && p.actif === i) annonce = p.rienPerdu ? TEXTES.enPauseRienPerdu : TEXTES.enPause;
    $('[data-role=annonce]', m).textContent = annonce;
    $('[data-role=indice]', m).textContent = '';
    m.setAttribute('aria-label', `${place(i)} : ${formater(restants(performance.now())[i]).principal}${annonce ? `. ${annonce}` : ''}`);
  }
  const bp = $('#btn-pause');
  const enPause = p.statut === 'pause';
  bp.classList.toggle('reprendre', enPause);
  bp.disabled = p.statut === 'pret';
  bp.hidden = p.statut === 'drapeau';
  $('#btn-nouvelle').hidden = p.statut !== 'drapeau'; // la partie est finie : un seul geste, évident
  bp.setAttribute('aria-label', enPause ? TEXTES.reprendre : TEXTES.pause);
  bp.title = bp.getAttribute('aria-label');
  $('#btn-zero').disabled = p.statut === 'pret';
  for (const d of dernier) { d.principal = null; d.dixiemes = null; d.faible = null; d.part = null; d.alerte = null; }
  const astuce = astuceAMontrer();
  $('#astuce').hidden = !astuce;
  $('#astuce-texte').textContent = astuce;
  appliquerHabit();
  afficherTemps(performance.now());
  placerFonds();
  if (feuilleOuverte) dessinerFeuille();
}

function boucle() {
  const t = performance.now();
  if (partie.statut === 'marche') {
    if (!verifierDrapeau(t)) verifierAlerte(t);
  }
  afficherTemps(t);
  requestAnimationFrame(boucle);
}

/* ───────────── Les avis de la feuille de réglages ─────────────
   Posés en haut de la feuille, dans son déroulé : ils ne couvrent jamais un bouton. */
let minuterieAvis = 0;
function montrerAvis(texte, { action, siAction, duree = 5000 } = {}) {
  $('#avis-texte').textContent = texte;
  const ba = $('#avis-action');
  ba.hidden = !action;
  ba.textContent = action || '';
  ba.onclick = action ? () => { cacherAvis(); siAction(); } : null;
  $('#avis').hidden = false;
  clearTimeout(minuterieAvis);
  if (duree) minuterieAvis = setTimeout(cacherAvis, duree);
}
function cacherAvis() { $('#avis').hidden = true; }

/* ───────────── La feuille de réglages ─────────────
   Niveau 1 : ce qu’on fait tous les jours (les cadences, vos cadences, les préférences).
   Niveau 2 : « Cadence personnalisée » (départ, ajout, mode, temps par joueur, deuxième période). */
const ICONE_COCHE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const ICONE_PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const ICONE_CROIX = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>';
const ICONE_CHEVRON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

let pageFeuille = 1;
const brouillon = [null, null]; // ce qui est tapé dans « Départ » quand ce n’est pas valable (temps nul)
let enMarcheAvantQuestion = false;

function hms(ms) {
  const tot = Math.round(ms / 1000);
  return [Math.floor(tot / 3600), Math.floor((tot % 3600) / 60), tot % 60];
}
function texteDuree(ms) { const [h, m, s] = hms(ms); return TEXTES.duree(h, m, s); }

function resumeCadence(c) {
  const un = (j) => {
    const fm = TEXTES.resumeMode[c.mode];
    const extra = typeof fm === 'function' ? fm(Math.round(j.ajout / SEC)) : '';
    return [texteDuree(j.temps), extra].filter(Boolean).join(' ');
  };
  let t = c.meme ? un(c.joueurs[0]) : TEXTES.contre(un(c.joueurs[1]), un(c.joueurs[0]));
  for (const p of c.periodes) t += ` · ${TEXTES.resumePeriode(p.apresCoups, texteDuree(p.ajout))}`;
  return t;
}
function nomCadence(c) { return c.prete ? c.prete.replace('+', ' + ') : resumeCadence(c); }
function stripPrete(c) { return { ...c, prete: null }; }
function partieEnCours() { return partie.statut === 'marche' || partie.statut === 'pause'; }
function choixEnAttente() { return partieEnCours() && !memes(stripPrete(reglages.cadence), stripPrete(partie.cadence)); }
function estToutePrete(c) {
  return CADENCES.some(([min, aj]) => memes(stripPrete(cadenceToutePrete(min, aj)), stripPrete(c)));
}

function champ(nom, valeur, unite, max, erreur = false) {
  return `<label class="champ${erreur ? ' en-erreur' : ''}"><input type="number" inputmode="numeric" min="0" max="${max}" value="${valeur}" data-champ="${nom}" aria-label="${unite}"${erreur ? ' aria-invalid="true"' : ''}><span>${unite}</span></label>`;
}

function lignesTemps(i, titre) {
  const c = reglages.cadence;
  const j = c.joueurs[i];
  const [h, m, s] = brouillon[i] ? [brouillon[i].h, brouillon[i].m, brouillon[i].s] : hms(j.temps);
  const err = !!brouillon[i];
  let html = titre ? `<div class="ligne-sous-titre">${titre}</div>` : '';
  html += `<div class="ligne ligne-champs"><span class="ligne-texte"><span class="ligne-titre">${TEXTES.tempsDepart}</span>
      ${err ? `<span class="ligne-erreur" role="alert">${TEXTES.tempsNul}</span>` : ''}</span>
    <span class="champs">${champ(`temps-h-${i}`, h, TEXTES.heures, 9, err)}${champ(`temps-m-${i}`, m, TEXTES.minutes, 59, err)}${champ(`temps-s-${i}`, s, TEXTES.secondes, 59, err)}</span></div>`;
  if (c.mode === 'fischer' || c.mode === 'delai' || c.mode === 'bronstein') {
    const libelle = c.mode === 'fischer' ? TEXTES.ajoutParCoup : TEXTES.delai;
    html += `<div class="ligne ligne-champs"><span class="ligne-texte"><span class="ligne-titre">${libelle}</span></span>
      <span class="champs">${champ(`ajout-${i}`, Math.round(j.ajout / SEC), TEXTES.secondes, 600)}</span></div>`;
  }
  return html;
}

function interrupteur(nom, actif, titre, sous, inactif = false) {
  return `<div class="ligne ligne-interrupteur${inactif ? ' inactive' : ''}" data-action="bascule" data-nom="${nom}">
    <span class="ligne-texte"><span class="ligne-titre">${titre}</span>${sous ? `<span class="ligne-sous">${sous}</span>` : ''}</span>
    <button type="button" class="interrupteur" role="switch" aria-checked="${actif}" aria-label="${titre}" data-action="bascule" data-nom="${nom}"${inactif ? ' disabled' : ''}></button></div>`;
}

function segments(titre, action, choix, actuel) {
  let h = `<div class="ligne ligne-colonne"><span class="ligne-titre">${titre}</span><span class="segments segments-large" role="group" aria-label="${titre}">`;
  for (const [v, mot] of choix) h += `<button type="button" data-action="${action}" data-v="${v}" aria-pressed="${actuel === v}">${mot}</button>`;
  return `${h}</span></div>`;
}

/* La question, en haut, dès qu’on choisit une autre cadence pendant une partie. */
function carteQuestion() {
  if (!choixEnAttente()) return '';
  return `<div class="section question" id="question">
    <p class="question-titre">${TEXTES.questionTitre}</p>
    <button type="button" class="gros-bouton" data-action="nouvelle">${TEXTES.nouvellePartieEn(nomCadence(reglages.cadence))}</button>
    <button type="button" class="bouton-second" data-action="garder">${TEXTES.garderPartie}</button>
  </div>`;
}

function pageUn() {
  const c = reglages.cadence;
  let h = carteQuestion();

  // Partie commencée : corriger le temps, en tête
  if (partie.statut !== 'pret') {
    const r = restants(performance.now());
    h += `<div class="section"><h3 class="section-titre">${TEXTES.sCorriger}</h3><div class="carte">`;
    for (const i of [1, 0]) {
      const couleur = partie.blancs === i ? TEXTES.blancs : TEXTES.noirs;
      const f = formater(r[i]);
      h += `<div class="ligne"><span class="ligne-texte"><span class="ligne-titre">${place(i)} · ${couleur}</span></span>
        <span class="ligne-valeur">${f.principal}${f.dixiemes}</span></div>
        <div class="corriger">
          <button type="button" class="pastille-bouton" data-action="corriger" data-i="${i}" data-d="-60">−1 min</button>
          <button type="button" class="pastille-bouton" data-action="corriger" data-i="${i}" data-d="-10">−10 s</button>
          <button type="button" class="pastille-bouton" data-action="corriger" data-i="${i}" data-d="10">+10 s</button>
          <button type="button" class="pastille-bouton" data-action="corriger" data-i="${i}" data-d="60">+1 min</button>
        </div>`;
    }
    h += `</div></div>`;
  }

  // Les cadences toutes prêtes, rangées par famille ; puis la cadence personnalisée
  h += `<div class="section"><h3 class="section-titre">${TEXTES.sCadence}</h3><div class="carte">`;
  for (const cat of ['bullet', 'blitz', 'rapide', 'classique']) {
    h += `<div class="rangee"><span class="rangee-nom">${TEXTES.categories[cat]}</span><span class="rangee-puces">`;
    for (const [min, aj, k] of CADENCES) {
      if (k !== cat) continue;
      const id = `${min}+${aj}`;
      h += `<button type="button" class="cadence${c.prete === id ? ' choisie' : ''}" data-action="prete" data-min="${min}" data-aj="${aj}" aria-pressed="${c.prete === id}">${min} + ${aj}</button>`;
    }
    h += `</span></div>`;
  }
  const perso = !c.prete && !reglages.mesCadences.some((mc) => memes(stripPrete(mc.cadence), stripPrete(c)));
  h += `<button type="button" class="ligne ligne-lien" data-action="page2">
      <span class="ligne-texte"><span class="ligne-titre">${TEXTES.cadencePerso}</span>${perso ? `<span class="ligne-sous">${resumeCadence(c)}</span>` : ''}</span>
      <span class="chevron">${ICONE_CHEVRON}</span></button>`;
  h += `</div></div>`;

  // Vos cadences (sans doublon d’une cadence toute prête ou déjà gardée)
  const dejaGardee = reglages.mesCadences.some((mc) => memes(stripPrete(mc.cadence), stripPrete(c)));
  const peutGarder = !dejaGardee && !estToutePrete(c);
  if (reglages.mesCadences.length || peutGarder) {
    h += `<div class="section"><h3 class="section-titre">${TEXTES.sVosCadences}</h3><div class="carte">`;
    for (const mc of reglages.mesCadences) {
      const choisie = memes(stripPrete(mc.cadence), stripPrete(c));
      h += `<div class="ligne${choisie ? ' choisie' : ''}">
        <span class="coche">${ICONE_COCHE}</span>
        <button type="button" class="ligne-texte ligne-bouton" data-action="ma-cadence" data-id="${mc.id}"><span class="ligne-titre">${mc.nom}</span></button>
        <button type="button" class="retirer" data-action="retirer-cadence" data-id="${mc.id}" aria-label="${TEXTES.retirerCadence}">${ICONE_CROIX}</button></div>`;
    }
    if (peutGarder) h += `<button type="button" class="ligne ligne-action" data-action="enregistrer"><span class="action">${ICONE_PLUS}</span><span class="ligne-titre">${TEXTES.enregistrer}</span></button>`;
    h += `</div></div>`;
  }

  // Préférences
  h += `<div class="section"><h3 class="section-titre">${TEXTES.sPreferences}</h3><div class="carte">`;
  h += ligneLien('sons', TEXTES.son, TEXTES.jeuxSons[reglages.sons][0]);
  // la vibration n’existe pas pour une page sur iPhone : la ligne n’apparaît que là où elle agit
  if ('vibrate' in navigator) h += interrupteur('vibration', reglages.vibration, TEXTES.vibration);
  h += segments(TEXTES.alerteFaible, 'alerte', [[0, TEXTES.non], [10, '10 s'], [30, '30 s'], [60, '1 min']], reglages.alerte);
  if (!enAppli && surIos) h += ligneLien('plein', TEXTES.pleinEcran, '');
  else if (pleinEcranPossible()) h += interrupteur('plein', !!(document.fullscreenElement || document.webkitFullscreenElement), TEXTES.pleinEcran);
  if (!enAppli && invitationInstall) {
    h += `<button type="button" class="ligne ligne-action" data-action="installer"><span class="action">${ICONE_PLUS}</span>
      <span class="ligne-texte"><span class="ligne-titre">${TEXTES.installer}</span><span class="ligne-sous">${TEXTES.installerSous}</span></span></button>`;
  }
  h += `</div></div>`;

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    h += `<p class="raccourcis">${pleinEcranPossible() ? TEXTES.raccourcisPlein : TEXTES.raccourcis}</p>`;
  }
  h += `<a class="signature" href="${TEXTES.lienEperon}" target="_blank" rel="noopener"><img src="eperon-logo.png" alt="Éperon" width="72" height="28"><span>${TEXTES.signature}</span></a>`;
  return h;
}

function pageDeux() {
  const c = reglages.cadence;
  let h = carteQuestion();
  h += `<div class="section"><h3 class="section-titre">${TEXTES.sTemps}</h3><div class="carte">`;
  if (c.meme) h += lignesTemps(0);
  else h += lignesTemps(1, TEXTES.joueur(place(1))) + lignesTemps(0, TEXTES.joueur(place(0)));
  h += interrupteur('different', !c.meme, TEXTES.tempsDifferent);
  h += `</div></div>`;

  h += `<div class="section"><h3 class="section-titre">${TEXTES.sMode}</h3><div class="carte">`;
  for (const mode of ['aucun', 'fischer', 'delai', 'bronstein', 'sablier']) {
    const [titre, sous] = TEXTES.modes[mode];
    h += `<button type="button" class="ligne ligne-choix${c.mode === mode ? ' choisie' : ''}" data-action="mode" data-mode="${mode}" aria-pressed="${c.mode === mode}">
      <span class="ligne-texte"><span class="ligne-titre">${titre}</span><span class="ligne-sous">${sous}</span></span><span class="coche">${ICONE_COCHE}</span></button>`;
  }
  h += `</div></div>`;

  h += `<div class="section"><h3 class="section-titre">${TEXTES.sPeriodes}</h3><div class="carte">`;
  c.periodes.forEach((p, k) => {
    h += `<div class="ligne ligne-champs"><span class="ligne-texte"><span class="ligne-titre">${TEXTES.apres}</span></span>
      <span class="champs">${champ(`periode-coups-${k}`, p.apresCoups, TEXTES.coupsMot, 200)}
      <span class="champ-lien">${TEXTES.ajouter}</span>${champ(`periode-min-${k}`, Math.round(p.ajout / MIN), TEXTES.minutes, 600)}</span>
      <button type="button" class="retirer" data-action="retirer-periode" data-k="${k}" aria-label="${TEXTES.retirerPeriode}">${ICONE_CROIX}</button></div>`;
  });
  if (c.periodes.length < 3) h += `<button type="button" class="ligne ligne-action" data-action="ajouter-periode"><span class="action">${ICONE_PLUS}</span><span class="ligne-titre">${TEXTES.ajouterPeriode}</span></button>`;
  h += `</div></div>`;
  return h;
}

function ligneLien(page, titre, valeur) {
  return `<button type="button" class="ligne ligne-lien" data-action="page" data-page="${page}">
    <span class="ligne-texte"><span class="ligne-titre">${titre}</span></span>
    ${valeur ? `<span class="ligne-valeur">${valeur}</span>` : ''}<span class="chevron">${ICONE_CHEVRON}</span></button>`;
}

function pageSons() {
  let h = `<div class="section"><h3 class="section-titre">${TEXTES.son}</h3><div class="carte">`;
  for (const jeu of [...SonsPendule.jeux, 'aucun']) {
    const [titre, sous] = TEXTES.jeuxSons[jeu];
    const choisi = reglages.sons === jeu;
    h += `<button type="button" class="ligne ligne-choix${choisi ? ' choisie' : ''}" data-action="jeu-sons" data-v="${jeu}" aria-pressed="${choisi}">
      <span class="ligne-texte"><span class="ligne-titre">${titre}</span><span class="ligne-sous">${sous}</span></span><span class="coche">${ICONE_COCHE}</span></button>`;
  }
  h += `</div>`;
  if (surIos) h += `<p class="section-note">${TEXTES.noteIphoneSon}</p>`;
  h += `</div>`;
  if (reglages.sons !== 'aucun') {
    h += `<div class="section"><h3 class="section-titre">${TEXTES.sEcouter}</h3><div class="carte">`;
    h += `<div class="ligne ligne-colonne"><span class="segments segments-large segments-simples" role="group" aria-label="${TEXTES.sEcouter}">
      <button type="button" data-action="ecouter" data-g="coup">${TEXTES.ecouterCoup}</button>
      <button type="button" data-action="ecouter" data-g="alerte">${TEXTES.ecouterAlerte}</button>
      <button type="button" data-action="ecouter" data-g="drapeau">${TEXTES.ecouterDrapeau}</button></span></div>`;
    h += segments(TEXTES.sVolume, 'volume', TEXTES.volumes.map((n, k) => [k + 1, n]), reglages.volume);
    h += `</div></div>`;
  }
  return h;
}

const ICONE_PARTAGER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5v11"/><path d="M8 7l4-3.6L16 7"/><path d="M8.5 10.5H7a1.8 1.8 0 0 0-1.8 1.8v6.4A1.8 1.8 0 0 0 7 20.5h10a1.8 1.8 0 0 0 1.8-1.8v-6.4a1.8 1.8 0 0 0-1.8-1.8h-1.5"/></svg>';
const ICONE_AJOUTER = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/></svg>';
function pagePlein() {
  const pas = [[ICONE_PARTAGER, TEXTES.pas1], [ICONE_AJOUTER, TEXTES.pas2], ['<img src="icone-180.png" alt="" width="34" height="34">', TEXTES.pas3]];
  let h = `<p class="plein-intro">${TEXTES.pleinIntro}</p><ol class="pas">`;
  pas.forEach(([icone, [titre, sous]], k) => {
    h += `<li class="pas-un"><span class="pas-numero">${k + 1}</span><span class="pas-icone">${icone}</span>
      <span class="ligne-texte"><span class="ligne-titre">${titre}</span><span class="ligne-sous">${sous}</span></span></li>`;
  });
  return `${h}</ol>`;
}

const TITRES_PAGES = () => ({ 1: TEXTES.reglages, 2: TEXTES.cadencePerso, sons: TEXTES.son, plein: TEXTES.pleinEcran });
function dessinerFeuille() {
  const corps = $('#feuille-corps');
  const defilement = corps.scrollTop;
  $('#feuille-titre').textContent = TITRES_PAGES()[pageFeuille];
  $('#btn-retour').hidden = pageFeuille === 1;
  $('#feuille').dataset.page = String(pageFeuille);
  corps.innerHTML = pageFeuille === 1 ? pageUn() : pageFeuille === 2 ? pageDeux() : pageFeuille === 'sons' ? pageSons() : pagePlein();
  corps.scrollTop = defilement;
}

function cadenceChangee() {
  const c = reglages.cadence;
  if (c.meme) c.joueurs[1] = clone(c.joueurs[0]);
  const avant = choixEnAttente();
  if (!partieEnCours()) partie = nouvellePartie(c); // prête ou finie : la nouvelle cadence s’applique tout de suite
  rafraichir();
  sauver();
  // la question vient d’apparaître : on la montre, en haut, sans avoir à défiler
  if (choixEnAttente() && feuilleOuverte) { $('#feuille-corps').scrollTop = 0; }
  return avant;
}

function ouvrirFeuille() {
  if (partie.statut === 'marche') mettreEnPause();
  feuilleOuverte = true;
  pageFeuille = 1;
  brouillon[0] = brouillon[1] = null; // une saisie refusée ne survit pas à la fermeture : les cases reprennent la vraie cadence
  $('#voile').hidden = false;
  $('#feuille').hidden = false;
  dessinerFeuille();
  $('#feuille-corps').scrollTop = 0;
  $('#btn-ok').focus({ preventScroll: true });
}
function allerPage(n) {
  pageFeuille = n;
  dessinerFeuille();
  $('#feuille-corps').scrollTop = 0;
}
function fermerFeuille() {
  const actif = document.activeElement;
  if (actif && actif.matches('input')) actif.blur(); // la valeur tapée est gardée avant de fermer
  feuilleOuverte = false;
  cacherAvis();
  $('#voile').hidden = true;
  $('#feuille').hidden = true;
  $('#btn-reglages').focus({ preventScroll: true });
}

/* Un champ : vide = 0 ; lettres et valeurs absurdes bornées ; un départ nul est refusé, avec un mot à côté. */
function nombre(valeur, min, max) {
  const n = Math.floor(Number(String(valeur).replace(',', '.')));
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
}
function lireChamp(nom, valeur) {
  const c = reglages.cadence;
  let m;
  if ((m = nom.match(/^temps-([hms])-(\d)$/))) {
    const i = Number(m[2]);
    const base = brouillon[i] || (() => { const [h, mi, s] = hms(c.joueurs[i].temps); return { h, m: mi, s }; })();
    const v = { ...base };
    v[m[1]] = nombre(valeur, 0, m[1] === 'h' ? 9 : 59);
    const total = (v.h * 3600 + v.m * 60 + v.s) * SEC;
    if (total <= 0) {
      brouillon[i] = v; // la partie garde son temps ; le champ montre 0 et dit pourquoi
      dessinerFeuille();
      return;
    }
    brouillon[i] = null;
    c.joueurs[i].temps = total;
  } else if ((m = nom.match(/^ajout-(\d)$/))) {
    c.joueurs[Number(m[1])].ajout = nombre(valeur, 0, 600) * SEC;
  } else if ((m = nom.match(/^periode-coups-(\d)$/))) {
    c.periodes[Number(m[1])].apresCoups = nombre(valeur, 1, 200);
  } else if ((m = nom.match(/^periode-min-(\d)$/))) {
    c.periodes[Number(m[1])].ajout = nombre(valeur, 1, 600) * MIN;
  }
  c.prete = null;
  cadenceChangee();
}

function actionFeuille(el) {
  const a = el.dataset.action;
  const c = reglages.cadence;
  if (a === 'prete') {
    reglages.cadence = cadenceToutePrete(Number(el.dataset.min), Number(el.dataset.aj));
    brouillon[0] = brouillon[1] = null;
    cadenceChangee();
  } else if (a === 'page2') {
    brouillon[0] = brouillon[1] = null;
    allerPage(2);
  } else if (a === 'mode') {
    c.mode = el.dataset.mode;
    c.prete = null;
    if ((c.mode === 'delai' || c.mode === 'bronstein' || c.mode === 'fischer') && c.joueurs.every((j) => !j.ajout)) {
      c.joueurs.forEach((j) => { j.ajout = (c.mode === 'fischer' ? 2 : 5) * SEC; });
    }
    cadenceChangee();
  } else if (a === 'bascule') {
    const nom = el.dataset.nom;
    if (nom === 'different') { c.meme = !c.meme; c.prete = null; cadenceChangee(); return; }
    if (nom === 'plein') { basculerPleinEcran(); return; }
    if (nom === 'vibration' && !('vibrate' in navigator)) return;
    reglages[nom] = !reglages[nom];
    if (nom === 'vibration' && reglages.vibration) navigator.vibrate(20);
    rafraichir();
    sauver();
  } else if (a === 'page') {
    allerPage(el.dataset.page);
  } else if (a === 'jeu-sons') {
    reglages.sons = el.dataset.v;
    jouerSon(reglages.sons, 'coup'); // on l’entend tout de suite
    rafraichir();
    sauver();
  } else if (a === 'ecouter') {
    jouerSon(reglages.sons, el.dataset.g);
  } else if (a === 'volume') {
    reglages.volume = Number(el.dataset.v);
    jouerSon(reglages.sons, 'coup');
    rafraichir();
    sauver();
  } else if (a === 'installer') {
    proposerInstallation();
  } else if (a === 'alerte') {
    reglages.alerte = Number(el.dataset.v);
    partie.alerteFaite = [false, false];
    rafraichir();
    sauver();
  } else if (a === 'ajouter-periode') {
    const derniere = c.periodes[c.periodes.length - 1];
    c.periodes.push(derniere ? { apresCoups: derniere.apresCoups + 20, ajout: 15 * MIN } : { apresCoups: 40, ajout: 30 * MIN });
    c.prete = null;
    cadenceChangee();
  } else if (a === 'retirer-periode') {
    c.periodes.splice(Number(el.dataset.k), 1);
    c.prete = null;
    cadenceChangee();
  } else if (a === 'enregistrer') {
    reglages.mesCadences.push({ id: String(Date.now()), nom: resumeCadence(c), cadence: clone(c) });
    rafraichir();
    sauver();
    montrerAvis(TEXTES.avisCadenceGardee, { duree: 2500 });
  } else if (a === 'ma-cadence') {
    const mc = reglages.mesCadences.find((x) => x.id === el.dataset.id);
    if (mc) { reglages.cadence = clone(mc.cadence); cadenceChangee(); }
  } else if (a === 'retirer-cadence') {
    const k = reglages.mesCadences.findIndex((x) => x.id === el.dataset.id);
    if (k < 0) return;
    const [retiree] = reglages.mesCadences.splice(k, 1);
    rafraichir();
    sauver();
    montrerAvis(TEXTES.avisCadenceRetiree, {
      action: TEXTES.annuler,
      siAction: () => { reglages.mesCadences.splice(k, 0, retiree); rafraichir(); sauver(); },
    });
  } else if (a === 'corriger') {
    corriger(Number(el.dataset.i), Number(el.dataset.d) * SEC);
  } else if (a === 'nouvelle') {
    remettreAZero();
    fermerFeuille();
  } else if (a === 'garder') {
    reglages.cadence = clone(partie.cadence); // on revient à la cadence de la partie : plus rien ne dit autre chose
    brouillon[0] = brouillon[1] = null;
    rafraichir();
    sauver();
  }
}

/* ───────────── Les écouteurs ───────────── */
function demanderRemiseAZero() {
  if (partie.statut === 'pret') return;
  if (partie.statut === 'drapeau') { remettreAZero(); return; } // la partie est finie : pas de question
  enMarcheAvantQuestion = partie.statut === 'marche';
  if (enMarcheAvantQuestion) mettreEnPause();
  $('#alerte').hidden = false;
  $('#alerte-non').focus();
}
function fermerAlerte() { $('#alerte').hidden = true; }

function brancher() {
  document.title = TEXTES.titrePage;
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = TEXTES[el.dataset.t];
  for (const el of document.querySelectorAll('[data-t-label]')) {
    el.setAttribute('aria-label', TEXTES[el.dataset.tLabel]);
    el.title = TEXTES[el.dataset.tLabel];
  }

  for (const m of moities) {
    const i = Number(m.dataset.joueur);
    m.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      const autreDoigt = [...doigts.values()].includes(1 - i);
      doigts.set(e.pointerId, i);
      appuyer(i, { autreDoigt });
    });
    m.addEventListener('click', (e) => { if (e.detail === 0) appuyer(i); }); // Entrée au clavier
    m.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  for (const type of ['pointerup', 'pointercancel']) {
    document.addEventListener(type, (e) => doigts.delete(e.pointerId), true);
  }
  // pendant la partie, un doigt qui glisse ne fait ni défiler, ni recharger la page
  racine.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });

  $('#btn-pause').addEventListener('click', () => (partie.statut === 'pause' ? reprendre() : mettreEnPause()));
  $('#btn-pause').addEventListener('animationend', (e) => e.currentTarget.classList.remove('appel'));
  $('#curseur').addEventListener('animationend', (e) => e.currentTarget.classList.remove('eclair'));
  $('#btn-zero').addEventListener('click', demanderRemiseAZero);
  $('#btn-nouvelle').addEventListener('click', remettreAZero);
  $('#btn-reglages').addEventListener('click', ouvrirFeuille);
  document.addEventListener('fullscreenchange', rafraichir);
  document.addEventListener('webkitfullscreenchange', rafraichir);

  $('#alerte-non').addEventListener('click', () => {
    fermerAlerte();
    if (enMarcheAvantQuestion) reprendre(); // « Annuler » rend la partie telle qu’elle était
    enMarcheAvantQuestion = false;
  });
  $('#alerte-oui').addEventListener('click', () => { fermerAlerte(); enMarcheAvantQuestion = false; remettreAZero(); });

  $('#astuce-fermer').addEventListener('click', fermerAstuce);
  $('#astuce-ouvrir').addEventListener('click', () => {
    if (surIos) { ouvrirFeuille(); allerPage('plein'); reglages.astuceFermee = true; sauver(); } else proposerInstallation();
  });
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); // pas la bannière du navigateur : on le propose nous-mêmes, une fois
    invitationInstall = e;
    rafraichir();
  });
  window.addEventListener('appinstalled', () => { invitationInstall = null; reglages.astuceFermee = true; rafraichir(); sauver(); });
  $('#btn-ok').addEventListener('click', fermerFeuille);
  $('#btn-retour').addEventListener('click', () => allerPage(1));
  $('#voile').addEventListener('click', fermerFeuille);
  const corps = $('#feuille-corps');
  corps.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el || !corps.contains(el)) return;
    if (el.classList.contains('ligne-interrupteur') && e.target.closest('.interrupteur')) return; // le bouton le fera
    if (el.disabled || el.classList.contains('inactive')) return;
    actionFeuille(el);
  });
  corps.addEventListener('change', (e) => { if (e.target.dataset.champ) lireChamp(e.target.dataset.champ, e.target.value); });
  corps.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.dataset.champ) e.target.blur(); });
  corps.addEventListener('focusin', (e) => { if (e.target.select && e.target.dataset.champ) e.target.select(); });
  corps.addEventListener('scroll', () => $('.feuille-tete').classList.toggle('ombre', corps.scrollTop > 2), { passive: true });

  document.addEventListener('keydown', (e) => {
    if (!$('#alerte').hidden) {
      if (e.key === 'Escape') $('#alerte-non').click();
      return;
    }
    if (feuilleOuverte) {
      if (e.key === 'Escape') fermerFeuille();
      return;
    }
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === 'Space') {
      e.preventDefault();
      if (partie.statut === 'pret') appuyer(0);
      else if (partie.statut === 'marche') appuyer(partie.actif);
      else if (partie.statut === 'pause') reprendre();
    } else if (e.code === 'ShiftLeft') appuyer(1);
    else if (e.code === 'ShiftRight') appuyer(0);
    else if (e.key === 'p' || e.key === 'P') { partie.statut === 'pause' ? reprendre() : mettreEnPause(); }
    else if (e.key === 'f' || e.key === 'F') { if (pleinEcranPossible()) basculerPleinEcran(); }
  });

  // Page cachée ou fermée : pause propre, et on garde tout ; au retour, la plaque le dit.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      if (partie.statut === 'marche') { partie.pauseAuto = true; mettreEnPause(); pauseArrierePlan = true; }
      sauver();
    } else {
      if (pauseArrierePlan) {
        pauseArrierePlan = false;
        partie.pauseAuto = false;
        partie.rienPerdu = true;
        rafraichir();
        sauver();
      }
      if (partie.statut === 'marche') garderEcran();
    }
  });
  window.addEventListener('pagehide', sauver);
  paysage.addEventListener('change', rafraichir);
  setInterval(() => { if (partie.statut === 'marche') sauver(); }, 500);
}

/* ───────────── Le départ ───────────── */
charger();
if (!partie) partie = nouvellePartie(reglages.cadence);
{
  // ?habit=1|2|3 dans l’adresse choisit l’habit (et le garde)
  const h = Number(new URLSearchParams(location.search).get('habit'));
  if ([1, 2, 3].includes(h)) reglages.habit = h; // pour comparer seulement : jamais gardé (sauver remet 2)
}
moities.forEach(construireMoitie);
brancher();
rafraichir();
// pas de glissement au premier dessin : le curseur se pose, puis il glissera
requestAnimationFrame(() => racine.classList.add('anime'));
new ResizeObserver(placerFonds).observe(racine);
recalerHauteur();
for (const ev of ['resize', 'orientationchange', 'pageshow']) window.addEventListener(ev, () => recalerHauteur());
if (window.visualViewport) visualViewport.addEventListener('resize', () => recalerHauteur());
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') recalerHauteur(); });
setTimeout(recalerHauteur, 400); // sécurité : si la hauteur change après coup, la page se recale
setTimeout(recalerHauteur, 1500);
requestAnimationFrame(boucle);

// Sans Internet : la page se garde pour la prochaine ouverture (seulement en https ou en local).
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

// Pour les essais automatiques : lire l’état sans rien changer.
window.__pendule = {
  etat: () => clone(partie),
  restants: () => restants(performance.now()),
  reglages: () => clone(reglages),
};
