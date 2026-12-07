/* Les sons de la pendule Éperon — fabriqués par le code (Web Audio), aucun fichier à télécharger.
   Chaque jeu de sons a trois sons cohérents : le coup, l’alerte « temps faible », le drapeau.
   Règles : attaque d’au moins 1 ms et fin en douceur (aucun clic parasite), sons courts,
   pas d’aigu strident ; le niveau de crête de chaque jeu est réglé à la même hauteur.
   SonsPendule.jouer(contexte, sortie, jeu, genre, debut) marche aussi dans un OfflineAudioContext
   (c’est ainsi que les essais les rendent en fichier .wav pour les mesurer). */
(function () {
  const bruits = new WeakMap();
  function bruitBlanc(ctx) {
    let b = bruits.get(ctx);
    if (!b) {
      b = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.5), ctx.sampleRate);
      const d = b.getChannelData(0);
      let graine = 12345; // toujours le même bruit : le même son à chaque coup
      for (let k = 0; k < d.length; k++) { graine = (graine * 1103515245 + 12345) & 0x7fffffff; d[k] = (graine / 0x3fffffff) - 1; }
      bruits.set(ctx, b);
    }
    return b;
  }

  // L’enveloppe : montée linéaire courte, descente exponentielle, puis retour exact à zéro.
  function enveloppe(g, t, v, a, d) {
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + a);
    g.gain.exponentialRampToValueAtTime(Math.max(v * 0.001, 0.00001), t + a + d);
    g.gain.linearRampToValueAtTime(0, t + a + d + 0.006);
    return t + a + d + 0.01;
  }

  // Une note : sinus (ou triangle), avec glissé de hauteur possible.
  function ton(ctx, sortie, { f, vers, glisse = 0.04, t, v, a = 0.002, d, forme = 'sine', filtre }) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = forme;
    o.frequency.setValueAtTime(f, t);
    if (vers) o.frequency.exponentialRampToValueAtTime(vers, t + glisse);
    let chaine = o;
    if (filtre) {
      const bq = ctx.createBiquadFilter();
      bq.type = 'lowpass';
      bq.frequency.value = filtre;
      chaine = o.connect(bq);
    }
    chaine.connect(g).connect(sortie);
    const fin = enveloppe(g, t, v, a, d);
    o.start(t);
    o.stop(fin);
  }

  // Une note tenue (bip électronique) : montée, plateau, descente courte et douce.
  function bip(ctx, sortie, { f, t, v, duree }) {
    for (const [mult, part] of [[1, 1], [2, 0.12], [3, 0.05]]) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = f * mult;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(v * part, t + 0.004);
      g.gain.setValueAtTime(v * part, t + duree - 0.012);
      g.gain.linearRampToValueAtTime(0, t + duree);
      o.connect(g).connect(sortie);
      o.start(t);
      o.stop(t + duree + 0.01);
    }
  }

  // Un souffle filtré (le bois, le clic) : bruit passé dans un filtre, très court.
  function souffle(ctx, sortie, { t, v, a = 0.001, d, type = 'bandpass', f, Q = 1 }) {
    const s = ctx.createBufferSource();
    s.buffer = bruitBlanc(ctx);
    const bq = ctx.createBiquadFilter();
    bq.type = type;
    bq.frequency.value = f;
    bq.Q.value = Q;
    const g = ctx.createGain();
    s.connect(bq).connect(g).connect(sortie);
    const fin = enveloppe(g, t, v, a, d);
    s.start(t);
    s.stop(fin);
  }

  /* ── Les jeux ── */
  const toc = (ctx, s, t, haut = 1, fort = 1) => { // un toc de bois mat
    souffle(ctx, s, { t, v: 1.6 * fort, d: 0.035, f: 1600 * haut, Q: 7 });
    ton(ctx, s, { f: 1180 * haut, vers: 1040 * haut, glisse: 0.03, t, v: 0.32 * fort, d: 0.06 });
    ton(ctx, s, { f: 260 * haut, t, v: 0.22 * fort, a: 0.003, d: 0.05 });
  };
  const clic = (ctx, s, t, fort = 1) => {
    souffle(ctx, s, { t, v: 0.3 * fort, a: 0.0015, d: 0.012, type: 'bandpass', f: 3200, Q: 1.4 });
    ton(ctx, s, { f: 1900, t, v: 0.22 * fort, a: 0.0015, d: 0.014, forme: 'sine' });
    ton(ctx, s, { f: 950, t, v: 0.42 * fort, a: 0.0015, d: 0.028, forme: 'sine' });
  };
  const cloche = (ctx, s, t, f, d = 0.55, v = 0.3) => { // doux : peu de partiels, aigus très courts
    ton(ctx, s, { f, t, v, a: 0.003, d });
    ton(ctx, s, { f: f * 2.0, t, v: v * 0.18, a: 0.003, d: d * 0.45 });
    ton(ctx, s, { f: f * 2.76, t, v: v * 0.07, a: 0.003, d: d * 0.22 });
  };
  const goutte = (ctx, s, t, f, v = 0.5) => {
    ton(ctx, s, { f, vers: f * 2.4, glisse: 0.045, t, v, a: 0.002, d: 0.09 });
  };
  const feutre = (ctx, s, t, f, d = 0.13, v = 0.55) => {
    ton(ctx, s, { f, t, v, a: 0.005, d, filtre: 900 });
    ton(ctx, s, { f: f * 2, t, v: v * 0.2, a: 0.005, d: d * 0.6, filtre: 900 });
  };

  const JEUX = {
    bois: {
      coup: (c, s, t) => toc(c, s, t),
      alerte: (c, s, t) => { toc(c, s, t, 1.3); toc(c, s, t + 0.15, 1.3); toc(c, s, t + 0.5, 1.3); toc(c, s, t + 0.65, 1.3); },
      drapeau: (c, s, t) => { toc(c, s, t, 1.3); toc(c, s, t + 0.2, 1.15); toc(c, s, t + 0.4, 1); toc(c, s, t + 0.7, 0.7, 1.2); },
    },
    clic: {
      coup: (c, s, t) => clic(c, s, t),
      alerte: (c, s, t) => { for (const k of [0, 0.08, 0.36, 0.44]) clic(c, s, t + k); },
      drapeau: (c, s, t) => { for (let k = 0; k < 6; k++) clic(c, s, t + k * 0.1); },
    },
    cloche: {
      coup: (c, s, t) => cloche(c, s, t, 1318.5, 0.45),
      alerte: (c, s, t) => { cloche(c, s, t, 1046.5, 0.4); cloche(c, s, t + 0.22, 1318.5, 0.5); },
      drapeau: (c, s, t) => { cloche(c, s, t, 1318.5, 0.5); cloche(c, s, t + 0.3, 1046.5, 0.5); cloche(c, s, t + 0.6, 784, 1.1); },
    },
    goutte: {
      coup: (c, s, t) => goutte(c, s, t, 520),
      alerte: (c, s, t) => { goutte(c, s, t, 700); goutte(c, s, t + 0.17, 700); },
      drapeau: (c, s, t) => { goutte(c, s, t, 800); goutte(c, s, t + 0.22, 620); goutte(c, s, t + 0.44, 460, 0.6); },
    },
    numerique: {
      coup: (c, s, t) => bip(c, s, { f: 2093, t, v: 0.3, duree: 0.05 }),
      alerte: (c, s, t) => { bip(c, s, { f: 2093, t, v: 0.3, duree: 0.09 }); bip(c, s, { f: 2093, t: t + 0.16, v: 0.3, duree: 0.09 }); },
      drapeau: (c, s, t) => { for (const k of [0, 0.28, 0.56]) bip(c, s, { f: 2093, t: t + k, v: 0.3, duree: 0.18 }); },
    },
    feutre: {
      coup: (c, s, t) => feutre(c, s, t, 196),
      alerte: (c, s, t) => { feutre(c, s, t, 294, 0.16); feutre(c, s, t + 0.2, 294, 0.16); },
      drapeau: (c, s, t) => { feutre(c, s, t, 392, 0.3); feutre(c, s, t + 0.26, 330, 0.3); feutre(c, s, t + 0.52, 262, 0.6); },
    },
  };
  // même hauteur de crête pour tous (mesurée sur les rendus .wav, voir pendule-essais/essai-sons.js)
  const NIVEAU = { bois: 1.25, clic: 1.1, cloche: 1, goutte: 0.95, numerique: 1, feutre: 0.75 };

  function jouer(ctx, sortie, jeu, genre, debut) {
    const j = JEUX[jeu];
    if (!j || !j[genre]) return;
    const g = ctx.createGain();
    g.gain.value = NIVEAU[jeu];
    g.connect(sortie);
    j[genre](ctx, g, debut);
  }

  window.SonsPendule = { jeux: ['bois', 'clic', 'cloche', 'goutte', 'numerique', 'feutre'], jouer, NIVEAU };
})();
