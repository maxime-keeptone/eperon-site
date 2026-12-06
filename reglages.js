// LES RÉGLAGES DE LA PAGE D'ACCUEIL — ce qu'il reste à brancher.
// Tant qu'une ligne est vide (''), la page le dit honnêtement (« bientôt ») au lieu de montrer un lien mort.
window.REGLAGES = {
  // Le nom du produit.
  // Il change partout d'un coup.
  nom: 'Éperon',

  // Adresse de la page de téléchargement (les boutons « Télécharger gratuitement » de l'accueil). Vide = « bientôt ».
  adresseCode: '/telecharger/',

  // Adresse où les joueurs donnent leur avis (la boîte à idées du dépôt GitHub, gratuite). Vide = « bientôt ».
  adresseAvis: '',

  // Adresse du salon de discussion (l'invitation Discord). Vide = « Le salon de discussion ouvre bientôt ».
  // Lien sans date de fin, créé par Maxime le 25 novembre 2026 (vérifié chez Discord).
  adresseDiscussion: 'https://discord.gg/Xv5nVZFZyy',

  // LA LISTE D'ATTENTE — pas encore ouverte.
  // Le lien de partage du formulaire d'inscription. La page montre alors un bouton « Laisser mon adresse » qui y mène.
  // Vide = la page dit que la liste n'est pas encore ouverte.
  adresseFormulaire: '',

  // Le champ de la page : une adresse qui reçoit {email, langue} en JSON.
  // Aujourd'hui : le service gratuit Web3Forms (250 inscriptions par mois), qui les envoie dans la boîte de Maxime :
  // 'https://api.web3forms.com/submit/' suivi de la clé d'accès. Vide = pas de champ sur la page.
  // Si l'adresse change de service, changer aussi « connect-src » en tête de index.html.
  adresseListe: '',

  // Adresse de l'appli en ligne, le jour où elle existe. Vide = la page parle de « plus tard ».
  adresseAppli: '',
};
