# Flano · 02 · Document de l'app, écran par écran

Dec 16, 2026 · @Nico

## Historique des changements

| Date | Sections | Ce qui change pour le code |
| --- | --- | --- |
| 17 déc. 2026 | La page web flano.app, Bêta sur invitation | Page membres flano.app ; codes d’invitation pendant la bêta (table invite\_code) |
| 16 déc. 2026 (soir) | Ajouts pour la cohérence avec les documents 03 et 04 | « Avec qui » à la réservation, tarif réduit, coupon au paiement, prix barré, message d’un lieu, Contacter Flano, réservations fermées, billetterie du lieu, tags d’avis, modes dégradés |
| 16 déc. 2026 | Référence visuelle | La maquette montre la version finale ; ce document décrit la V1 |
| 16 déc. 2026 | Tout le document | Première version ; projet renommé Flano |

## Mode d'emploi

Ce document décrit l'app mobile des membres (`apps/mobile`, Expo), écran par écran. Il complète le **socle**, qui fait foi pour les règles métier, les rôles, les données et la sécurité : ici, on ne répète pas une règle, on la cite (« voir socle, Réservation »). En cas de contradiction, le socle gagne et on corrige ce document.

**Référence visuelle** : la maquette (18 écrans) et le prototype. Les numéros d'écran ci-dessous sont ceux de la maquette. Ce qui est marqué **Hors V1** existe dans la maquette mais ne doit pas être codé, ni affiché en V1. La maquette montre la version finale de Flano telle que Nicolas la voit et ne sera pas modifiée ; ce document décrit la V1. Quand les deux diffèrent sur un même point, la V1 suit ce document.

Chaque écran suit le même format :

- **But** : ce que l'écran permet, en une phrase.
- **Contenu** : ce qui s'affiche, dans l'ordre.
- **Actions** : ce que le membre peut faire, et où ça mène.
- **Règles** : les contraintes propres à l'écran.
- **États** : chargement, vide, erreur, hors ligne, s'ils diffèrent des états communs.
- **Données** : ce que l'écran lit ou écrit (tables du socle) et les services externes appelés, toujours via leur adaptateur.

Tous les textes de l'app sont en français, au tutoiement, dans le ton de la charte. Ils sont rangés dans un fichier de textes unique (`packages/shared/i18n/fr.json`), jamais écrits en dur dans les écrans.

## Navigation

*Diagram: Cinq écrans avant la première sortie, puis cinq onglets (parcours du premier lancement et barre d'onglets)*

- **Premier lancement** : Bienvenue → compte → vérification de l'e-mail et autorisations → swipe et 4 questions → profil en un mot → Sorties. Une fois terminé, l'app s'ouvre toujours sur Sorties.
- **Barre d'onglets** (5 onglets, icône et libellé, sans point orange) : Sorties, Maintenant, Ensemble, Bons plans, Profil.
- **En haut de chaque onglet** : la cloche des notifications (écran 15), le solde de points sur Sorties.
- **Écrans ouverts par-dessus un onglet** : fiche d'une sortie, paiement, billet (12), conversation (11), story (13), réglages et compte (16). Chacun a un bouton retour en haut à gauche ; le geste retour du téléphone fait la même chose.
- **Liens profonds** : `flano.app/s/<id>` ouvre la fiche d'une sortie dans l'app si elle est installée, sinon sur le web. Les notifications ouvrent directement l'écran concerné.
- **Session** : le membre reste connecté jusqu'à ce qu'il se déconnecte. Pas de déconnexion automatique.
- **Accès pro** : depuis Bienvenue, le lien « Accueil d'un lieu partenaire » ouvre l'espace d'accueil (écran 18), qui a sa propre connexion et sa propre navigation.

## Premiers pas

### 1 · Bienvenue

- **But** : dire ce qu'est Flano en 5 secondes et faire créer un compte.
- **Contenu** : logo, titre « Sors de ta routine, pas de ta ville. », phrase d'accroche, 3 promesses (Des sorties qui te ressemblent ; Ensemble ; Bons plans). En bas, un lien discret « Accueil d'un lieu partenaire ».
- **Actions** : « Créer mon compte » → 3 ; « J'ai déjà un compte » → 2 ; « Accueil d'un lieu partenaire » → 18.
- **Règles** : jamais en mode sombre. Le bouton « Démo guidée » de la maquette n'existe pas dans l'app.

### 2 · Connexion et mot de passe oublié

- **But** : se reconnecter.
- **Contenu** : e-mail, mot de passe (afficher / masquer), « Oublié ? », « Se connecter », puis Apple et Google, puis « Créer un compte ».
- **Mot de passe oublié** : saisie de l'e-mail → message identique que le compte existe ou non → lien valable 30 minutes, renvoi possible → nouveau mot de passe saisi deux fois → retour à la connexion avec « Mot de passe modifié ».
- **Règles** : Face ID et Touch ID proposés après une première connexion par mot de passe (\`expo-local-authentication\`), ils déverrouillent le jeton gardé dans le coffre sécurisé. Après 5 échecs, attente progressive (voir socle, Sécurité). Message d'erreur unique « E-mail ou mot de passe incorrect », sans dire lequel.
- **Données** : Supabase Auth (e-mail, Apple, Google). E-mails envoyés par l'adaptateur e-mail (Brevo).

### 3 · Création de compte

- **But** : un compte en moins de 2 minutes.
- **Contenu** : Apple et Google en un geste, ou le formulaire : pseudo (public, avec suggestions et contrôle de disponibilité), prénom (privé, jamais affiché), e-mail, mot de passe, code postal (obligatoire, sert aux distances), adresse exacte (facultative, demandée seulement pour les balades depuis chez soi ; jamais visible), date de naissance (18 ans et plus), case CGU et politique de confidentialité.
- **Actions** : « Continuer » → 4.
- **Règles** : aucun genre demandé. Moins de 18 ans : refus poli, aucune donnée gardée. La version des CGU acceptée est enregistrée avec la date. Pseudo : 3 à 20 caractères, lettres, chiffres, `_` et `.`, unique, liste de mots interdits.
- **Données** : `profiles` (pseudo, prénom, adresse géocodée, date de naissance), acceptation des documents légaux. Code postal et adresse convertis en coordonnées par l'API Adresse de l'État (adaptateur géocodage).

### 4 · Vérification de l'e-mail et autorisations

- **But** : confirmer l'e-mail, puis demander la position et les notifications en expliquant pourquoi.
- **Contenu** : code à 6 chiffres envoyé à l'adresse saisie, renvoi possible ; puis un écran pour la localisation, puis un écran pour les notifications, chacun avec un exemple concret.
- **Actions** : « Autoriser la localisation » ou « Plus tard, utiliser mon adresse » ; « Activer les notifications » ou « Pas maintenant ». Puis → 5.
- **Règles** : la demande système n'apparaît qu'après l'écran d'explication. Localisation seulement quand l'app est ouverte. Notifications : 3 par semaine au plus, hors rappels de réservation. Code valable 10 minutes, 5 essais.

### 5 · Swipe, 4 questions et profil en un mot

- **But** : connaître les goûts du membre en 2 minutes.
- **Swipe** : 18 cartes tirées parmi 60 activités types (une par catégorie au moins). Gauche « Pas pour moi », droite « J'aime », haut « Ma passion », avec les mêmes boutons sous la carte. « C'est quoi ? » retourne la carte et l'explique ; passer après l'avoir lue compte « à découvrir », pas « pas pour moi ». Compteur et bouton « Passer ».
- **4 questions**, une carte à la fois, avec barre de progression : Quand sors-tu ? (plusieurs choix : soirs de semaine, week-end journée, week-end soirée, vacances) ; Avec qui ? (solo, en couple, entre potes, en famille) ; Ton budget (un choix : gratuit, moins de 15 €, 15 à 30 €, peu importe ; passe tout seul à la suivante) ; Tu te déplaces… (à pied, à vélo, en transports, en voiture).
- **Profil** : un mot (ex. « Électrique »), une phrase, le mix d'envies, les coups de cœur. Actions : « Voir mes sorties » → 6 ; « Refaire un tirage de 18 cartes ».
- **Règles** : scores selon la formule du socle (non −1, oui +1, passion +3). Les réponses aux questions servent de filtres par défaut, modifiables ensuite. Le profil évolue avec les sorties scannées.
- **Données** : `taste_profile`. Les 60 cartes sont des données (table de référence), pas du code.

## Découvrir

### 6 · Sorties (onglet d'accueil)

- **But** : montrer les sorties choisies pour le membre, en grand, et le faire réserver.
- **Contenu** : ligne de lieu, titre « On fait quoi ? », solde de points ; recherche ; deux onglets « Pour toi » et « Découverte », le moment choisi à leur droite ; un seul bouton Filtres avec le nombre de filtres actifs ; la liste de cartes.
- **Carte d'une sortie** : photo, cœur des favoris, catégorie, badges (Éco, À deux, promo), titre, phrase courte, prix (et ancien prix barré en cas de promo), type · durée · distance, « Plus que N places » quand il en reste peu. Pas d'encoches de ticket sur ces cartes.
- **Filtres** : Quand ?, Envie de quoi ?, Pour qui ?, Budget, Distance, Type, Accessibilité et valeurs. Valeurs par défaut tirées des 4 questions.
- **Actions** : toucher une carte → fiche (section suivante) ; partager → feuille de partage avec le lien `flano.app/s/<id>`.
- **Règles** : ordre de « Pour toi » = formule du socle. « Découverte » montre des catégories peu explorées par le membre. Jamais d'écran vide (filet du socle). Le bouton « Ce week-end » a été retiré.
- **Hors V1** : le mode escapade (une autre ville) et le classement selon la météo.
- **Données** : activités publiées, créneaux, places restantes calculées ; favoris du membre.

### 7 · Maintenant

- **But** : la dernière minute à pied.
- **Contenu** : point de départ au choix (Chez moi, Au boulot, Ma position actuelle, ou un lieu enregistré) ; créneau « Dans 2 h » ou « Ce soir » ; bouton filtres à droite ; la liste : « Dans X min », titre, minutes à pied, places, prix (réduit s'il y a une promo). Puis « Pas de plan ? Une balade » : balades en boucle au départ de la porte, avec durée, distance et nombre d'étapes.
- **Actions** : « J'y fonce » → fiche et réservation ; une balade → sa page (carte, étapes, anecdotes, mode guidé).
- **Règles** : sorties qui commencent dans moins de 2 h et à moins de 15 min à pied. Pastille « Dans X min » foncée jusqu'à 45 min, claire au-delà. Balades : 0 point, proposées seulement si l'itinéraire est relu par l'équipe Flano (rues éclairées, passantes, sans zone signalée). État vide : « Rien dans ce créneau » avec « Essaie Ce soir ».
- **Données** : position (si autorisée) ou adresse ; temps à pied estimé (distance à vol d'oiseau × 1,3, à 4,5 km/h) ; balades = table de référence gérée dans le back-office.

## Fiche d'une sortie et réservation

### Fiche d'une sortie (ouverte depuis 6, 7, une notification ou un lien)

- **Contenu**, dans l'ordre : galerie de photos ; catégorie et titre ; description ; tableau Quand, Durée, Prix, De chez toi, Places, Points au scan ; adresse (quartier seulement avant réservation, adresse exacte et « Itinéraire » après) ; badges Accessible PMR et Éco-responsable avec leur explication ; promo en cours (appliquée automatiquement) ; prochaines dates et calendrier ; part de membres qui recommandent et avis ; règle d'annulation du lieu (Souple, Standard ou Stricte) en clair.
- **Bouton principal**, fixe en bas, selon le parcours : gratuit « J'y vais » ; payant « Réserver · prix » ; billetterie partenaire « Voir sur le site du lieu » (redirection avec lien d'affiliation, pas de billet Flano) ; complet « Rejoindre la liste d'attente ».
- **Actions secondaires** : cœur pour mettre en favori ; partager ; itinéraire, qui s'ouvre dans l'application de cartes choisie (Plans, Google Maps ou Citymapper) ; signaler un problème sur la fiche.

### Réservation

1. Choix du créneau (si plusieurs) et du nombre de places : 1 à 6, 1 seule en Ensemble.
2. **Gratuit** : réservation confirmée tout de suite → billet.
3. **Payant** : les places sont bloquées 10 minutes, avec un compte à rebours visible ; feuille de paiement Stripe (carte enregistrée, Apple Pay, Google Pay). Résumé : sortie, créneau, places, prix total TTC, règle d'annulation.
4. **Paiement refusé** : « Ta banque a refusé le paiement. Aucun montant n'a été prélevé. », avec « Utiliser une autre carte » ; les places restent bloquées jusqu'à la fin des 10 minutes.
5. **Succès** : écran de confirmation avec « Ajouter à mon agenda » (agenda du téléphone, en un geste, aussi sur le billet) → billet (écran 12) ; e-mail de confirmation avec facture.
6. **Temps écoulé** : la réservation expire, les places sont libérées, message « Le temps est écoulé, tes places ont été libérées » et bouton pour recommencer.

### Complet et liste d'attente

- « Toutes les places sont parties », rang sur la liste d'attente, « Quitter la liste », et 2 sorties proches dans le même esprit.
- Quand une place se libère, le premier de la liste reçoit une notification et a 15 minutes pour réserver (5 minutes si la sortie commence dans moins de 2 h) ; ensuite elle passe au suivant.

### Annuler une réservation

- Depuis le billet : « Annuler » affiche ce qui sera remboursé selon la règle du lieu et l'heure, puis demande confirmation. Remboursement intégral dans les délais (voir socle, Échecs de paiement).
- **Données** : `booking`, `payment`, `ticket`, liste d'attente. Toute la logique (places, blocage, états) est côté serveur ; l'app ne fait qu'afficher et appeler.

## Billets, points et bons plans

### 12 · Le jour J et après la sortie

- **Billet** : titre, date et heure, lieu, nombre de places, points à gagner, QR code avec son code lisible (ex. FLANO-7F3K), luminosité poussée au maximum à l'ouverture. « Montre ce code à l'entrée. »
- **Hors ligne** : les billets à venir sont enregistrés sur le téléphone et s'affichent sans réseau.
- **Après le scan** : « C'est validé, bonne sortie ! » et les points ajoutés, avec animation.
- **Le lendemain** : notification « Alors, cet atelier ? » → avis : recommandes-tu (Oui, fonce ! / Bof), ce qui t'a plu (étiquettes), un mot facultatif, photos. « Publier mon avis », puis « Partager en story » ou « Trouver ma prochaine sortie ».
- **Règles** : points au scan selon le socle (2 points par euro, entre 40 et 150 ; gratuit 20 au plus ; balade 0). Avis possible une fois par réservation scannée. Bonus V1, en plus du scan : avis +30, photo publiée +10, sortie éco-responsable +20, sortie de l'onglet Découverte ×1,5 (réglable), organiser une sortie Ensemble +80, y participer +50, parrainage +100 chacun, crédité au premier scan du filleul. Tous ces montants sont rangés dans la configuration, pas dans le code. Photos modérées avant publication ; elles rejoignent aussi les souvenirs du membre.

### 9 · Bons plans

- **But** : échanger ses points contre des coupons chez les partenaires.
- **Contenu** : solde et gain de la semaine ; « Coupons du jour » (le coupon vedette en grand, puis la liste) avec réduction, partenaire, titre, stock restant et minuteur ; « Mes coupons » ; « Gagner des points ».
- **Échange** : feuille de confirmation (coût, solde après, où retrouver le coupon, comment l'utiliser) → « Échanger N pts » → « C'est à toi ! » avec le code.
- **Règles** : 10 nouveaux bons plans chaque jour à midi, échangeables pendant 24 h, en quantité limitée, identiques pour tous. Le coupon obtenu a une date de péremption choisie par le lieu (30 jours par défaut, voir socle). Solde insuffisant : bouton grisé avec « Il te manque N pts ». Échange et débit des points dans une seule transaction côté serveur.

### Coupon en plein écran

- Ouvert depuis Profil › Mes coupons : grand code, partenaire, réduction, date limite, « Montre ce code avant de payer ». Le lieu le vérifie dans son app (écran 18). Encoches de ticket sur les coupons et les billets uniquement.

### 13 · Story à partager

- Après une sortie scannée : une image au format story (9:16) aux couleurs de Flano, plusieurs modèles. Contenu : date, quartier, catégorie, titre, durée, distance, part de recommandation, points gagnés, numéro de sortie, `flano.app`.
- **Règles** : affichée en plein écran. Aucun nom d'autre membre sans son accord. L'image est créée sur le téléphone puis transmise à la feuille de partage du système.
- **Hors V1** : 14 · Vidéo souvenirs (Reel, TikTok).

## Ensemble

### Vérification d'identité (une seule fois)

- **Quand** : au premier geste dans Ensemble (rejoindre ou proposer). Le reste de Flano reste accessible sans vérification.
- **Parcours** : écran d'explication (pourquoi, ce qui est vérifié, documents supprimés après contrôle) → étape 1, photo du recto de la pièce d'identité → étape 2, selfie vidéo de 3 secondes → « Vérification en cours » → validé, ou refus avec la raison en clair (« photo floue ou avec reflets ») et « Réessayer ».
- **Règles** : Stripe Identity via son adaptateur ; Flano garde seulement le résultat et la date (voir socle). L'âge réel (18 ans et plus) est contrôlé à ce moment.

### 8 · Ensemble

- **But** : ne plus sortir seul, en petit groupe, entre membres vérifiés, dans un lieu public.
- **Contenu** : titre et « + Proposer » ; « Comment ça marche » et « Les règles » ; « Tes sorties » (celles que j'organise, avec les demandes en attente ; celles où je participe) ; « Ils cherchent du monde » avec un seul bouton Filtres et le nombre de sorties ouvertes proches.
- **Rejoindre** : « Demander à rejoindre » → l'organisateur accepte ou refuse → si accepté : adresse exacte, ajout à l'agenda du téléphone, accès à la conversation quand elle s'ouvre.
- **Proposer** : formulaire (sortie du catalogue ou lieu public choisi sur la carte, jamais une adresse privée ; date et heure ; nombre de places, 6 personnes au plus organisateur compris, option « sortie entre femmes » réservée à une organisatrice) → publiée dans « Ils cherchent du monde ».
- **Profil d'un membre** : pseudo, niveau, badge Vérifié, goûts en commun ; « Signaler » et « Bloquer ».
- **Le jour J** : l'organisateur scanne le QR des participants dans son app. Points selon le socle (anti-triche Ensemble).

### 11 · Messages

- **But** : une conversation par sortie Ensemble, juste ce qu'il faut.
- **Contenu** : liste des conversations (ouvertes, à venir, fermées) ; dans une conversation, épinglé en haut « Je suis bien rentré » et « Prévenir un proche », puis les règles du groupe, puis les messages.
- **Règles** : ouverte 48 h avant, fermée 24 h après ; aucun message privé hors d'une sortie. Filtres avant envoi (numéros, adresses, réseaux sociaux, insultes) : l'envoi est bloqué, avec l'explication et une invitation à reformuler. Signaler possible encore 7 jours après la fermeture. Menu « Un souci ? » : signaler un message ou une personne, bloquer, quitter la sortie et la conversation, rappel du 112.
- **Données** : messages en temps réel (Supabase Realtime), règles d'accès : seuls les participants acceptés lisent et écrivent, et seulement pendant la fenêtre d'ouverture.

## Profil, compte et notifications

### 10 · Profil

- **Contenu**, dans l'ordre : pseudo, niveau et nom du niveau, ce qu'il manque pour le suivant ; **Mes coupons** en cours (toucher → plein écran) ; Mes favoris (alerte quand il reste 3 places ou moins) ; **ADN de sortie** (le mot, la phrase, « Partager mon ADN ») ; **mix du moment** et part « ouverture d'esprit » ; **progression** (nombre de sorties, quartiers explorés) ; **souvenirs** (sorties avec leurs photos) ; **mes avis**.
- **Actions** : roue dentée en haut → réglages et compte (16).
- **Hors V1** : défis de la semaine, trophées, bouton « Faire un Reel ».

### 16 · Compte, réglages et données

- **En-tête** : pseudo, membre depuis, niveau, badge Vérifié ; encart « Ta sécurité, notre priorité » avec le lien vers les engagements.
- **Infos personnelles** : prénom ; e-mail (un code est envoyé à la nouvelle adresse) ; adresse de résidence ; date de naissance (non modifiable une fois vérifiée).
- **Sécurité** : changer le mot de passe, appareils connectés, se déconnecter.
- **Paiement** : cartes enregistrées chez Stripe (4 derniers chiffres seulement), Apple Pay et Google Pay, ajouter une carte ; reçus et factures (téléchargeables en PDF).
- **Notifications** : un interrupteur par type, heures calmes (22:00 – 8:00 par défaut, modifiables), rappel « 3 par semaine au plus, hors rappels de réservation ».
- **Apparence** : mode sombre (clair, sombre, comme le téléphone).
- **Contact à prévenir** : nom et numéro, facultatif, utilisé seulement par « Prévenir un proche ».
- **Aide** : FAQ par thème, puis formulaire de contact (« une vraie personne te répond, en général en moins de 2 h »). Pas d'assistante Lou en V1.
- **Personnes bloquées** : liste et « Débloquer ». Elles ne sont pas prévenues.
- **Mes données** : télécharger mes données (fichier envoyé par e-mail sous 30 jours au plus, en pratique tout de suite) ; documents légaux ; supprimer mon compte (parcours du socle : réservations à venir montrées d'abord).
- **Bas de page** : encart Flano Pro « Tu as un lieu ou une activité ? » → site Flano Pro ; numéro de version.

### 15 · Notifications

- **Contenu** : « Tout marquer comme lu » ; accès aux conversations ouvertes ; les notifications groupées par jour, chacune avec icône, titre, heure, texte et un bouton d'action.
- **Types** : places libérées (liste d'attente), demandes et réponses Ensemble, rappels de sortie (la veille et 2 h avant), demande d'avis le lendemain, bons plans du jour, points crédités.
- **Règles** : la liste complète des messages et leurs textes est dans le socle (Notifications). Une notification ouvre directement l'écran concerné. État vide : « Rien de nouveau ici pour l'instant. »
- **Données** : notifications envoyées via l'adaptateur push (Expo Push, Firebase), heures calmes et plafond appliqués côté serveur.

## 18 · Accès pro dans l'app

Même application, espace séparé : ouvert par le lien « Accueil d'un lieu partenaire » de Bienvenue. Les comptes pro sont distincts des comptes membres.

- **Connexion** : e-mail professionnel et mot de passe ; mot de passe oublié (lien valable 30 minutes, ou réinitialisation par le responsable depuis l'espace partenaire). Pas d'inscription ici : le responsable invite son équipe depuis l'espace partenaire. Lien « Votre lieu n'est pas encore sur Flano ? » → site Flano Pro.
- **Deux profils**, selon le rôle du socle : **Accueil** (personne à l'entrée) et **Responsable** (en plus, l'onglet Pilotage). Le lieu du jour est choisi dans les réglages si le compte en a plusieurs.
- **Scanner** : gros bouton « Scanner un QR code » ; résultat en plein écran, vert « Validé · prénom et initiale · N places », orange « Déjà scanné à 14:02 », rouge « Pas pour ce créneau » ou « Billet annulé ». Fonctionne hors ligne (voir socle, Scan hors ligne).
- **Client sans téléphone** : recherche par nom dans la liste du jour (prénom et initiale seulement) → « Valider l'arrivée », avec le rappel de demander une pièce d'identité.
- **Agenda** : créneaux de la semaine, nombre d'inscrits et de présents. Lecture seule : les créneaux se modifient dans l'espace partenaire.
- **Coupon** : saisir le code montré par le client → « Vérifier » → réduction, prénom et initiale, date limite, usage unique → « Valider l'utilisation ». Coupon expiré ou déjà utilisé : refusé avec la raison.
- **Pilotage** (Responsable seulement) : ventes du mois, réservations, taux de remplissage, note des avis ; « À traiter aujourd'hui » (lancer une promo, répondre aux avis, voir le virement, voir le détail) ; les lieux de la semaine. Le détail complet est dans l'espace partenaire sur ordinateur.
- **Réglages** : lieu du jour, son et vibration du scan, alertes, compte, déconnexion.
- **Hors V1** : l'assistante (bulle en haut à gauche).
- **Règles** : un compte pro ne voit que son ou ses lieux, et seulement le prénom et l'initiale des clients. Chaque scan et chaque validation de coupon est enregistré (qui, quand, quel appareil).

## États communs (écran 17)

Un seul composant par état, réutilisé partout.

- **Chargement** : squelettes à la forme du contenu, jamais d'écran blanc ni de roue seule. Au-delà de 10 secondes : « Ça prend plus de temps que prévu » et « Réessayer ».
- **Aucun résultat** : illustration autour du ticket, la recherche rappelée en clair, puis des élargissements avec leur nombre de résultats (« Élargir à 5 km · 4 sorties »), et « M'alerter quand une sortie correspond ».
- **Liste vide** (pas encore de réservation, de coupon, de souvenir) : illustration, une phrase, et toujours une action pour repartir.
- **Hors connexion** : bandeau « Pas de connexion · affichage des dernières données » ; les billets restent visibles ; les actions qui écrivent (réserver, échanger, envoyer) sont désactivées avec une explication.
- **Erreur** : message en français simple, sans code technique, avec « Réessayer ». L'erreur détaillée part dans Sentry, sans donnée personnelle.
- **Paiement refusé, complet, liste d'attente** : voir Réservation.

### Mode sombre

- Trois choix : clair, sombre, comme le téléphone (par défaut). Toutes les couleurs viennent des jetons de la charte, en version claire et sombre ; aucune couleur écrite en dur dans un écran.
- Exception : Bienvenue reste toujours en clair.

### Accessibilité de l'app

- Contrastes AA au minimum, dans les deux modes ; petits textes orange en #C23A14 sur fond clair.
- Zones de toucher de 44 × 44 points au moins ; libellés pour les lecteurs d'écran sur chaque icône et bouton.
- Les tailles de texte suivent le réglage du téléphone ; les animations sont coupées si le téléphone demande de les réduire.

## Listes fermées

Définies une seule fois dans `packages/shared`, utilisées par l'app, l'espace partenaire et le back-office (voir socle). Chaque valeur a un code stable en anglais pour la base et un libellé français pour l'affichage. La maquette utilise aujourd'hui des catégories différentes selon les écrans ; c'est cette liste qui fait foi.

| Liste | Valeurs (proposition à valider) |
| --- | --- |
| Catégories | Culture (expos, musées, visites) ; Musique (concerts, jazz) ; Scène (théâtre, humour, danse en spectacle) ; Créatif (ateliers) ; Gourmand (cuisine, dégustation) ; Sport ; Danse (cours, initiations) ; Nature ; Jeux et loisirs (escape game, jeux, bowling) ; Balade ; Insolite (lieux et expériences inattendus). Liste ajustable par l'admin |
| Type | Activité régulière ; Événement ponctuel ; Balade |
| Pour qui | Solo ; En couple ; Entre potes ; En famille |
| Moment | Soirs de semaine ; Week-end journée ; Week-end soirée ; Vacances ; plus, pour Maintenant : Dans 2 h ; Ce soir |
| Budget | Gratuit ; Moins de 15 € ; 15 à 30 € ; Plus de 30 € |
| Distance | 1 km ; 3 km ; 5 km ; 10 km ; Tout Paris |
| Déplacement | À pied ; À vélo ; En transports ; En voiture |
| Abri | Intérieur ; Extérieur ; Les deux (affiché sur la fiche ; servira au classement selon la météo après la V1) |
| Accessibilité | Accessible en fauteuil (plain-pied ou ascenseur) ; Toilettes adaptées ; Boucle magnétique ; Adapté aux malvoyants ; Ambiance calme |
| Valeurs | Éco-responsable |

- Les critères d'accessibilité sont déclarés par le lieu et affichés « Infos vérifiées par le partenaire ». Un filtre d'accessibilité n'est jamais assoupli par le filet anti-écran vide.
- Le badge Éco-responsable est attribué par l'équipe Flano à la relecture, pas par le lieu seul.

## Règles détaillées

### Swipe : familles et cartes

- Le swipe et le profil en un mot utilisent **6 familles** : Sport, Créatif, Loisirs, Culture, Musique, Gourmand. Chaque carte est aussi rattachée à une des 11 catégories, qui sert aux recommandations.
- **Tirage** : 3 cartes par famille, soit 18, mélangées par tours (une carte de chaque famille, puis un deuxième tour, puis un troisième). « Refaire un tirage » prend 18 autres cartes.
- **Valeurs** (socle) : « Pas pour moi » −1, « J'aime » +1, « Ma passion » +3, « à découvrir » 0. Le score d'une famille est la somme de ses cartes, entre −3 et 9.
- **Ensuite** : chaque sortie scannée ajoute +1 à la famille de sa catégorie, plafonné à 12.

### Profil en un mot

Calculé sur les 6 scores de famille, dans cet ordre :

1. Somme des scores positifs ≤ 3 → **Esprit libre** : « Tu sais ce que tu veux : on ne te proposera que le meilleur. »
2. Somme des scores positifs ≥ 30 → **Enthousiaste** : « Tout te tente ! On va bien s'amuser. »
3. Écart entre la 1re et la 6e famille ≤ 2 → **Touche-à-tout** : « Un peu de tout, beaucoup d'envies : on varie les plaisirs. »
4. Sinon, le mot de la paire des 2 premières familles (égalité : ordre Sport, Créatif, Loisirs, Culture, Musique, Gourmand) :

| Paire | Mot | Phrase |
| --- | --- | --- |
| Sport + Créatif | Intrépide | Tu bouges, tu crées, tu oses. |
| Sport + Loisirs | Énergique | Toujours partant, jamais à plat. |
| Sport + Culture | Dynamique | Le corps en mouvement, la tête curieuse. |
| Sport + Musique | Électrique | Du rythme dans les jambes et dans les oreilles. |
| Sport + Gourmand | Solaire | Une bonne séance, puis une bonne table. |
| Créatif + Loisirs | Fantaisiste | Des idées plein la tête, toujours en mode jeu. |
| Créatif + Culture | Esthète | L'œil pour le beau, les mains pour le faire. |
| Créatif + Musique | Artiste | Tu vis en couleurs et en musique. |
| Créatif + Gourmand | Poétique | Tu mets de la créativité jusque dans l'assiette. |
| Loisirs + Culture | Éclectique | Un musée le matin, un escape game le soir. |
| Loisirs + Musique | Sociable | La fête, les potes, le son : ton combo parfait. |
| Loisirs + Gourmand | Hédoniste | Les bons moments et les bonnes tables. |
| Culture + Musique | Mélomane | Une âme d'artiste, l'oreille toujours tendue. |
| Culture + Gourmand | Insatiable | Tu dévores les expos comme les bons petits plats. |
| Musique + Gourmand | Magnétique | Un concert, un bon dîner : tu fais vibrer les soirées. |

- **Mix d'envies** : par famille, Passion (≥ 6), Fan (3 à 5), Curieux (1 à 2), Pas trop (≤ 0).
- **Ouverture d'esprit** : part des sorties scannées sur les 90 derniers jours venant de l'onglet Découverte ou d'une famille hors du top 2. Affichée à partir de 3 sorties.
- Le mot est recalculé après chaque sortie scannée ; quand il change, une notification l'annonce.

### Niveaux

Un **quartier** est un des 80 quartiers administratifs de Paris, déterminé par l'adresse du lieu. Les conditions sont cumulatives ; les points sont crédités une fois, au passage du niveau (montants en configuration).

| Niveau | Nom | Condition | Points |
| --- | --- | --- | --- |
| 1 | Recrue | Première sortie | Départ |
| 2 | Touriste du quartier | 3 sorties | +50 |
| 3 | Âme curieuse | 6 sorties dans 2 catégories | +80 |
| 4 | Oiseau de nuit | 10 sorties dans 3 catégories | +120 |
| 5 | Boussole humaine | 14 sorties, 3 catégories, 3 quartiers | +170 |
| 6 | Pépite du coin | 18 sorties, 4 catégories, 4 quartiers | +230 |
| 7 | Radar à bons plans | 22 sorties, 4 catégories, 5 quartiers, 2 Découverte | +300 |
| 8 | Star du quartier | 30 sorties, 5 catégories, 6 quartiers, 4 Découverte | +380 |
| 9 | Légende urbaine | 40 sorties, 6 catégories, 8 quartiers, 2 sorties Ensemble | +480 |
| 10 | Icône de Paris | 55 sorties, 6 catégories, 10 quartiers, 5 sorties Ensemble | +600 |

- Une sortie compte si son billet a été scanné. Les balades ne comptent pas.
- Le Profil montre le niveau, ce qu'il manque pour le suivant, et « Voir les 10 niveaux ».

### Ensemble : proposer une sortie

- **Champs** : titre (40 caractères) ; une sortie du catalogue ou un lieu public choisi sur la carte (musée, parc, café, bar, salle, jamais une adresse privée) ; date et heure, entre 24 h et 30 jours à l'avance ; durée estimée ; nombre de personnes, de 2 à 6, organisateur compris ; description (300 caractères, mêmes filtres que les messages) ; catégorie ; option « sortie entre femmes » réservée à une organisatrice.
- **Sortie payante du catalogue** : une fois accepté, chaque participant réserve et paie sa propre place (1 place) par le parcours normal.
- **Après publication** : modifiable tant que personne n'est accepté ; ensuite, annulation seulement, avec un message aux participants. Une annulation à moins de 24 h supprime les points d'organisateur du mois.
- **Limites** : une sortie organisée par semaine rapporte des points (socle) ; 3 sorties ouvertes au plus en même temps par organisateur.

### Les 60 cartes du swipe

| Famille | Carte | Catégorie | « C'est quoi ? » |
| --- | --- | --- | --- |
| Sport | Escalade | Sport | Grimper sur un mur ou une paroi, avec une corde ou sur des blocs bas |
| Sport | Basket | Sport | Sport collectif où l’on marque des paniers, en match ou en 3 contre 3 |
| Sport | Running | Sport | Courir à son rythme, seul ou en groupe |
| Sport | Piscine | Sport | Nager, faire des longueurs ou de l’aquagym |
| Sport | Padel | Sport | Sport de raquette à deux contre deux, entre tennis et squash |
| Sport | Vélo | Sport | Rouler pour le plaisir, en balade ou plus sportif |
| Sport | Trail | Nature | Course à pied en nature, sur des chemins et des sentiers |
| Sport | Yoga | Sport | Postures, respiration et détente du corps et de l’esprit |
| Sport | Boxe | Sport | Sport de combat avec des gants, très bon pour le cardio |
| Sport | Randonnée | Nature | Marcher longtemps en pleine nature |
| Créatif | Céramique | Créatif | Modeler l’argile à la main ou au tour pour créer bols et tasses |
| Créatif | Tricot | Créatif | Créer des vêtements ou accessoires avec de la laine et des aiguilles |
| Créatif | Sérigraphie | Créatif | Technique d’impression pour créer ses propres t-shirts ou affiches |
| Créatif | Upcycling | Créatif | Transformer de vieux vêtements ou objets pour leur donner une 2e vie |
| Créatif | Peinture fluide | Créatif | Peindre en faisant couler les couleurs sur la toile |
| Créatif | Maroquinerie | Créatif | Travailler le cuir pour fabriquer de petits objets |
| Créatif | Jardinage | Nature | Planter, semer et s’occuper des plantes |
| Créatif | Photo argentique | Créatif | Faire des photos avec un appareil à pellicule |
| Créatif | Bijoux | Créatif | Fabriquer ses propres bijoux : bagues, colliers, boucles d’oreilles |
| Créatif | Graffiti | Créatif | Art de rue à la bombe de peinture ou au pochoir |
| Loisirs | Jeux de société | Jeux et loisirs | Jouer à des jeux de plateau ou de cartes à plusieurs |
| Loisirs | Esport | Jeux et loisirs | Jeux vidéo en compétition, à regarder ou à jouer |
| Loisirs | Karaoké | Jeux et loisirs | Chanter ses chansons préférées sur la musique |
| Loisirs | Escape game | Jeux et loisirs | Résoudre des énigmes en équipe pour sortir d’une salle à temps |
| Loisirs | Bowling | Jeux et loisirs | Lancer une boule pour faire tomber les quilles |
| Loisirs | Soirée salsa | Danse | Danse latine à deux, rythmée et joyeuse |
| Loisirs | Ramassage solidaire | Nature | Nettoyer un lieu naturel en groupe, pour la planète |
| Loisirs | Quiz au bar | Jeux et loisirs | Jeu de questions de culture générale, en équipe |
| Loisirs | Billard | Jeux et loisirs | Jeu de précision où l’on envoie les boules dans les trous avec une queue |
| Loisirs | Balade en bateau | Insolite | Découvrir une ville ou un paysage depuis l’eau |
| Culture | Art contemporain | Culture | L’art d’aujourd’hui : expositions, installations, créations récentes |
| Culture | Théâtre | Scène | Des comédiens sur scène, du classique à l’improvisation |
| Culture | Cinéma | Culture | Voir un film sur grand écran |
| Culture | Visite insolite | Insolite | Découvrir des lieux cachés et des histoires méconnues |
| Culture | Sculpture | Culture | Créer ou admirer des œuvres en volume : pierre, bois, métal |
| Culture | Musées | Culture | Admirer des œuvres d’art et des objets d’histoire |
| Culture | Jardins et châteaux | Culture | Visiter de grands parcs et des monuments historiques |
| Culture | Stand-up | Scène | Spectacle d’humour où un humoriste parle seul face au public |
| Culture | Opéra | Scène | Spectacle où l’histoire est entièrement chantée, avec orchestre |
| Culture | Lectures | Culture | Écouter des auteurs lire et parler de leurs livres |
| Musique | Jazz | Musique | Musique improvisée, souvent en petit groupe et en live |
| Musique | Concerts live | Musique | Voir des artistes jouer leur musique sur scène |
| Musique | Hip-hop | Musique | Culture urbaine : rap, danse et battles |
| Musique | Électro | Musique | Musique électronique jouée par des DJ, pour danser |
| Musique | Scène ouverte | Musique | Soirée où chacun peut monter sur scène : chant, musique, poésie |
| Musique | Chorale | Musique | Chanter à plusieurs voix, en groupe |
| Musique | Classique | Musique | Musique d’orchestre ou de piano, de Mozart à aujourd’hui |
| Musique | Disquaires | Musique | Boutiques de vinyles où l’on fouille et écoute des disques |
| Musique | Guitare | Musique | Apprendre ou jouer de la guitare |
| Musique | Guinguette | Danse | Bal populaire en plein air, avec musique et danse |
| Gourmand | Atelier cuisine | Gourmand | Apprendre à cuisiner un plat, puis le déguster |
| Gourmand | Marchés | Gourmand | Flâner entre les étals de produits frais |
| Gourmand | Bières artisanales | Gourmand | Goûter des bières fabriquées par de petits brasseurs |
| Gourmand | Cuisine healthy | Gourmand | Cuisine saine et équilibrée, pleine de légumes |
| Gourmand | Cuisine du monde | Gourmand | Goûter les plats et saveurs d’autres pays |
| Gourmand | Dégustation de vin | Gourmand | Goûter et comparer des vins, guidé par un connaisseur |
| Gourmand | Pâtisserie | Gourmand | Préparer ou savourer des gâteaux et des desserts |
| Gourmand | Street food | Gourmand | Cuisine de rue, rapide et gourmande |
| Gourmand | Brunch | Gourmand | Repas tardif du matin, entre petit-déjeuner et déjeuner |
| Gourmand | Café de spécialité | Gourmand | Cafés de qualité, préparés avec soin |

## Photos des activités

- **Lieux partenaires** : 3 photos au moins pour publier une activité, les leurs.
- **Catalogue de départ** (OpenAgenda, « Que faire à Paris ») : photos reprises seulement si leur licence l'autorise, avec le crédit affiché sous la photo.
- **À défaut** : une illustration Flano par catégorie, dans l'esprit des tickets. Jamais de photo de banque d'images présentée comme le vrai lieu.
- **Toutes les photos** passent par la modération automatique (Sightengine, via son adaptateur) puis par les règles Images du socle.

## Sécurité dans l'app

- **Session** : jeton rangé dans le coffre sécurisé du téléphone (`expo-secure-store`), jamais en stockage simple ; billets hors ligne aussi.
- **Rien de sensible dans l'app** : ni clé secrète, ni calcul de prix, de points ou de places. Le serveur fait tout.
- **Limites de fréquence** côté serveur sur la connexion, les codes e-mail, la réservation, l'échange de coupons, les demandes Ensemble et les messages.
- **Vérification de l'appareil** : App Attest (iOS) et Play Integrity (Android) sur l'inscription, l'échange de coupons et les messages, pour refuser les robots.
- **Liens profonds** : chaque lien est vérifié avant d'ouvrir un écran ; un lien n'ouvre qu'une fiche, jamais une action.
- **Nouvel appareil** : e-mail à chaque connexion depuis un nouvel appareil, avec « Ce n'est pas moi » qui déconnecte tout et demande un nouveau mot de passe.
- **Changement d'e-mail** : code envoyé à la nouvelle adresse et alerte à l'ancienne.
- **Ensemble, première fois** : 3 conseils à lire et cocher une seule fois avant de rejoindre (lieu public, prévenir un proche, partir quand on veut).
- **Ensemble, demande** : l'organisateur voit pseudo, niveau, badge vérifié, goûts en commun et nombre de sorties ; jamais de photo de visage.
- **Retour** : « Je suis bien rentré » rappelé 1 h après la fin ; sans réponse 1 h plus tard, le contact à prévenir est alerté (socle).

## Ajouts pour la cohérence avec l’espace partenaire et le back-office

Ce que l’app montre au membre pour les règles décidées dans les documents 03 et 04. Valeurs : socle, Référentiel commun.

### Pendant la réservation

- **Avec qui** : une ligne de choix (Seul, En couple, Entre potes, En famille), facultative, pré-sélectionnée selon le nombre de places (1 → Seul, 2 → En couple), jamais bloquante. Sert aux statistiques des lieux, jamais montrée au lieu individuellement.
- **Tarif réduit** : quand l’activité en propose un, le membre choisit le tarif pour chaque place (Plein, Réduit). Avertissement : « Justificatif demandé à l’entrée (étudiant, demandeur d’emploi). Sans lui, le lieu peut demander la différence. » Rappel sur le billet.
- **Coupon** : si le membre a un coupon valable pour cette activité, l’app le propose au moment de payer (« Tu as un coupon −20 % pour cette activité. L’utiliser ? »), un seul par réservation, sur une place. Annulation dans les délais : le coupon est rendu s’il est encore valable.
- **Prix barré** : ancien prix barré et nouveau prix sur la carte et la fiche ; un toucher sur le prix ouvre « Prix le plus bas des 30 derniers jours : X € ». Dernière minute : badge « −20 % ce soir » et « Plus que N places ».
- **Réservations momentanément fermées** (compte Stripe du lieu restreint) : la fiche reste visible, le bouton est remplacé par ce message et « M’avertir quand c’est rouvert » (mise en favori).
- **Billetterie du lieu** : le bouton « Voir sur le site du lieu » ouvre d’abord une page de passage : « Tu vas sur le site de \[lieu\]. La réservation se fait chez eux : pas de billet Flano ni de points. » Boutons Continuer et Rester. La sortie passe par l’adresse Flano qui compte le clic.

### Après la réservation

- **Message d’un lieu** : notification et e-mail, puis un encart sur le billet concerné (« Message de \[lieu\] · il y a 2 h »). Pas de réponse possible ; un lien « Une question ? Contacter Flano ».
- **Contacter Flano** : sur chaque billet (la réservation est jointe automatiquement) et dans Profil, Aide. Formulaire : sujet dans une liste (billet, remboursement, lieu, compte, Ensemble, autre), message de 1 000 caractères, photo facultative. Accusé de réception immédiat, réponse par e-mail sous 1 jour ouvré.
- **Avis** : après le « Je recommande / Je ne recommande pas », des tags à toucher, positifs ou négatifs : Accueil, Ambiance, Qualité-prix, Place, Contenu. La réponse du lieu s’affiche sous l’avis et le membre en est prévenu.
- **Coupon bientôt expiré** : notification 3 jours avant la date limite.

### Quand un service est en panne

Modes dégradés du socle (Qualité et pannes) : paiement « momentanément indisponible » sans bloquer de place, sorties gratuites toujours possibles, liste sans carte si les cartes ne chargent pas, billets toujours disponibles hors ligne. Un bandeau sobre l’explique.

## La page web flano.app

Une seule page publique pour les habitants, sur `flano.app` (le site des lieux est `pro.flano.app`, document 05). Contenu : le principe en une phrase (« Les sorties qui te ressemblent, près de chez toi »), 3 captures de l’app, les boutons App Store et Google Play (sur téléphone, un seul bouton selon le système), un lien « Vous êtes un lieu ? » vers le site Pro, et en pied de page CGU, confidentialité, mentions légales et contact. Tutoiement, comme l’app. Les liens partagés `flano.app/s/…` ouvrent l’app si elle est installée, sinon cette page avec l’activité en aperçu. Mêmes règles de performance, de référencement et de mesure (sans cookie) que le site Pro.

## Bêta sur invitation

Tant que la bêta est fermée (réglage `beta_invite_only` du back-office, document 06) :

- **Inscription** : un champ « Code d’invitation » obligatoire avant le formulaire, avec « Pas de code ? Laisse ton e-mail, on te prévient à l’ouverture » (liste d’attente, un seul e-mail à l’ouverture). Un code invalide ou déjà utilisé affiche un message simple ; 5 essais par heure.
- **Profil, Inviter des amis** : 5 codes personnels à partager (lien `flano.app/i/CODE`), avec l’état de chacun (libre, utilisé par tel pseudo). Le parrainage (+100 points chacun au premier scan) s’applique.
- **Codes des lieux** : chaque lieu de la bêta a un code réutilisable (50 inscriptions au plus) à donner à ses clients, visible dans son espace.
- À l’ouverture publique, le champ disparaît ; les codes personnels deviennent de simples liens de parrainage.
- **Données** : table `invite_code` (code, propriétaire membre ou lieu, utilisations max, utilisées, créé le), le code utilisé est enregistré sur le profil.

## Décisions et services

Toutes les questions de ce document sont tranchées (16 décembre 2026).

| Sujet | Décision |
| --- | --- |
| Bonus de points | Tous gardés ; onglet Découverte à ×1,5 au lieu de ×3, à ajuster selon l'usage |
| Niveaux | 10 niveaux en V1, avec des points au passage de chaque niveau (voir Règles détaillées) |
| Lieu d'une sortie Ensemble | Sortie du catalogue ou lieu public choisi sur la carte, jamais une adresse privée |
| Numéro ou contact dans un message | Envoi bloqué, avec explication |
| Catégories | Les 10 proposées plus Insolite, ajustables |
| Adresse à l'inscription | Code postal obligatoire, adresse exacte facultative |
| Taille d'une sortie Ensemble | 6 personnes au plus, organisateur compris |
| Liste d'attente | 15 minutes pour réserver, 5 si la sortie commence dans moins de 2 h |

Deuxième tour, même jour :

- Météo : hors V1.
- Photos de départ : lieux partenaires, open data si licence, sinon illustration Flano.
- Modération des photos : Sightengine.
- Cartes et distances : API Adresse et distance estimée ; carte Mapbox ; itinéraire dans l'app de cartes du téléphone.
- Wallet : après la V1.
- Favoris : oui.
- Compte obligatoire avant de voir les sorties (comme la maquette).
- Agenda : proposé en un geste après réservation.
- Langue : français seulement en V1.
- E-mail à chaque nouvel appareil : oui.
- Anti-robots : limites de fréquence et vérification de l'appareil.
- Ensemble : 3 conseils à valider la première fois ; profil visible par l'organisateur, sans photo. Troisième tour : swipe sur 6 familles reliées aux 11 catégories ; points au passage des niveaux ; un quartier = un quartier administratif (80 à Paris) ; une sortie Ensemble se modifie tant que personne n'est accepté, ensuite elle s'annule seulement.

### Services utilisés par l'app

Tous via leur adaptateur (voir socle) : version factice tant qu'ils ne sont pas branchés.

- Déjà prévus : Supabase (Auth, base, Realtime, Storage), Stripe (paiement, Identity), Brevo (e-mails), Expo Push et Firebase (notifications), Mapbox (affichage des cartes seulement, offre gratuite), Sentry, PostHog.
- **Nouveau**x : API Adresse de l'État (géocodage, gratuite, sans compte) ; Sightengine (modération des photos, compte à créer, payant à l'usage) ; App Attest et Play Integrity (inclus dans les comptes Apple et Google). La météo et Wallet viendront après la V1.
- **À prévoir avant la publication** : les liens `flano.app/s/...` qui ouvrent l'app demandent le nom de domaine et sa configuration pour iOS et Android (Universal Links, App Links).
