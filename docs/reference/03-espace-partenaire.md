# Flano · 03 · Document de l’espace partenaire, écran par écran

Dec 16, 2026 · @Nico

## Historique des changements

| Date | Sections | Ce qui change pour le code |
| --- | --- | --- |
| 17 déc. 2026 | La V1 en une page, Pendant la bêta | Statistiques détaillées offertes au lancement ; code d’invitation du lieu pendant la bêta |
| 16 déc. 2026 (soir) | Renvois au socle | Paramètres, événements et notifications regroupés dans le socle (Référentiel commun), qui fait foi en cas d’écart |
| 16 déc. 2026 | TVA, Finances, Carte technique, Sécurité, Tests, Cas particuliers, Écarts maquette / V1 | TVA par activité, commission HT + TVA, remboursement partiel par Propriétaire et Admin, carte technique, 9 tests, données de démo |
| 16 déc. 2026 | Tout le document | Première version ; projet renommé Flano |

## Mode d’emploi

Ce document décrit l’espace partenaire écran par écran : ce que voit chaque rôle, ce qui se passe à chaque clic, les règles et les états. Il s’appuie sur le **socle** (vocabulaire, rôles, données, règles d’argent, sécurité), qu’il ne répète pas, et sur le **document de l’app** pour tout ce que voient les membres.

- **Pour Claude Code :** copié dans le dépôt sous `docs/03-espace-partenaire.md`, référencé par `CLAUDE.md`. Ordre de priorité en cas de contradiction : socle, puis ce document, puis la maquette.
- **La maquette** (artifact « Flano Pro · Espace partenaire ») montre l’interface et des données de démo (Terre & Fil, Marie D., 3 ateliers). Ce document dit ce qui est réellement construit en V1 et ce qui ne l’est pas : un écran de la maquette marqué **Hors V1** n’est pas codé, son entrée de menu est masquée.
- **Code :** l’espace vit dans `apps/web` (Next.js), sous `/pro`. Toute action passe par une fonction serveur qui vérifie le rôle et les lieux autorisés ; l’interface ne fait qu’afficher et appeler.
- **Support :** ordinateur d’abord (1 280 px et plus), utilisable sur téléphone (une colonne, menu replié). L’accueil du lieu scanne plutôt avec l’accès pro de l’app (document 02, écran 18) ; le mode Accueil web sert de secours sur tablette ou ordinateur.
- **Ton :** vous, phrases courtes, des chiffres plutôt que des adjectifs. Tous les textes dans les fichiers de traduction.

### La V1 en une page

| Partie | En V1 | Après la V1 |
| --- | --- | --- |
| Arriver | Connexion, inscription en 4 étapes, vérification sous 48 h, premiers pas | — |
| Piloter | Tableau de bord, statistiques complètes, conseils du lundi (règles écrites, sans IA) | Statistiques détaillées réservées à Flano Pro à son ouverture (offertes pendant le lancement, 6 mois de plus pour les fondateurs) |
| Publier | Lieux, activités, événements, créneaux, agenda, lien iCal | Synchronisation d’agenda dans les deux sens |
| Accueillir | Réservations, scan web, mode Accueil hors ligne, message aux inscrits | Messagerie à deux sens |
| Remplir | Promos dernière minute et prix barré, bons plans | Code promo, 1re visite, mise en avant, campagnes événement |
| Être payé | Finances, virements 2 jours après, factures, export CSV et FEC | Choix du rythme des virements, Pennylane |
| Régler | Paramètres (8 onglets), équipe et 6 rôles | Abonnement Flano Pro, page Outils connectés |

## Qui utilise l’espace

Une **structure** (`organization`) a un ou plusieurs **lieux** (`venue`) et une **équipe** (`team_member`). Chaque membre de l’équipe a son propre compte pro, un rôle et une liste de lieux autorisés. Un même compte peut appartenir à plusieurs structures (un sélecteur en haut du menu). Les comptes pro sont distincts des comptes membres de l’app.

### Les six rôles

Le tableau du socle fait foi ; il est précisé ici écran par écran. Aucun rôle ne voit l’e-mail ni le téléphone des clients : seulement le prénom et l’initiale.

| Écran ou action | Propriétaire | Admin | Gestion | Finance | Consultation | Accueil |
| --- | --- | --- | --- | --- | --- | --- |
| Tableau de bord, statistiques | Oui | Oui | Oui | Oui | Oui | Non |
| Lieux : voir | Tous | Tous | Ses lieux | Tous | Ses lieux | Non |
| Lieux : créer, modifier la fiche | Oui | Oui | Modifier ses lieux | Non | Non | Non |
| Activités, événements, créneaux | Oui | Oui | Ses lieux | Non | Lecture | Non |
| Réservations | Oui | Oui | Ses lieux | Lecture | Lecture | Du jour, son lieu |
| Scanner, vérifier un coupon | Oui | Oui | Oui | Non | Non | Oui (son lieu, le jour même) |
| Annuler un créneau, rembourser | Oui | Oui | Annuler un créneau (Propriétaire et Admin alertés) | Non | Non | Non |
| Promotions, bons plans | Oui | Oui | Ses lieux | Non | Non | Non |
| Avis : répondre | Oui | Oui | Ses lieux | Non | Non | Non |
| Message d’information aux inscrits | Oui | Oui | Ses lieux | Non | Non | Non |
| Finances, virements, factures | Oui | Oui | Non | Oui | Non | Non |
| Comptes bancaires | Ajouter, changer | 4 derniers chiffres | Non | 4 derniers chiffres | Non | Non |
| Équipe et rôles | Oui | Oui, sauf Propriétaire et Admin | Non | Non | Non | Non |
| Exporter (réservations, compta) | Oui | Oui | Non | Compta seulement | Non | Non |
| Abonnement, fermer ou transférer la structure | Oui (seul) | Non | Non | Non | Non | Non |

- **Un seul Propriétaire** par structure. Il peut transférer ce rôle à un Admin (confirmation par e-mail des deux côtés), jamais le supprimer.
- **« Ses lieux »** = les lieux cochés dans l’invitation. Un compte limité à un lieu ne voit ni les chiffres ni les clients des autres lieux, y compris dans les totaux et les exports.
- **Accueil** n’utilise que le scan et le mode Accueil : il n’a pas de menu. À la connexion, il arrive directement sur le mode Accueil de son lieu du jour.
- **« Voir l’espace comme »** (Propriétaire et Admin) : affiche l’interface d’un autre rôle, en lecture seule, avec un bandeau « Revenir à mon rôle ». Aucune action n’est possible dans ce mode.

### Connexion et sécurité des comptes

- E-mail professionnel et mot de passe (12 caractères au moins, vérifié contre les mots de passe déjà fuités), ou « Continuer avec Google ». Mot de passe oublié : lien valable 30 minutes.
- **Double authentification obligatoire** pour Propriétaire, Admin et Finance (application d’authentification, codes de secours à la première activation). Facultative pour les autres rôles, la structure peut l’imposer à tous.
- Déconnexion automatique après 30 minutes sans activité sur ordinateur ; 12 heures en mode Accueil.
- 5 essais ratés : 15 minutes d’attente et e-mail d’alerte. E-mail à chaque connexion depuis un nouvel appareil.
- Toute action qui touche l’argent, l’équipe ou une banque est inscrite dans le journal d’activité (qui, quoi, quand, quel lieu), gardé 12 mois et visible dans Paramètres.

## Navigation

### Le cadre de chaque page

- **Menu à gauche**, dans cet ordre : Tableau de bord, Agenda, Réservations, Activités, Événements, Lieux, Promotions, Avis, Statistiques, Finances, Paramètres. Chaque entrée n’apparaît que si le rôle y a accès. Sur téléphone, le menu se replie derrière une icône.
- **En haut du menu** : logo flano. PRO, nom de la structure, nombre de lieux et personne connectée ; sélecteur de structure si le compte en a plusieurs ; badge « Partenaire fondateur » avec ses dates.
- **Sélecteur de lieu** (« Tous les lieux », puis chaque lieu autorisé) : il filtre toutes les pages et reste choisi d’une page à l’autre. Un lieu en préparation est marqué comme tel. Un compte limité à un lieu n’a pas de sélecteur.
- **Bouton « Créer »** : une activité, un événement, un créneau, une promotion, un lieu, inviter un membre (selon le rôle).
- **Bouton « Scanner un QR code »** toujours visible pour les rôles qui scannent.
- **Cloche des notifications** : liste filtrée par Tout, Réservations, Paiements, Avis, Équipe et validations ; « Tout marquer comme lu » ; lien vers les réglages.
- **Bandeau de lieu en préparation** sous l’en-tête quand le lieu choisi n’est pas en ligne : ce qui manque et « Compléter la fiche ».
- **Aide** : un « ? » en tête de chaque page ouvre une phrase d’explication ; une visite guidée de 9 étapes s’affiche à la première connexion et se relance depuis Paramètres.
- **Raccourcis clavier** : Ctrl K rechercher (activité, client par prénom, réservation), C créer, S scanner, N notifications, G puis T, A, R ou F pour aller au tableau de bord, à l’agenda, aux réservations ou aux finances.

### Hors V1, masqué dans le menu

- **Mise en avant** (emplacements « Pour toi », « Découverte », newsletter) : arrive avec l’ouverture de Flano Pro.
- **Campagnes événement** (calculateur de prix et paiement) : v2. Dans Événements, le bouton « Booster » est masqué.
- **Outils connectés** : la page entière après la V1. En V1 restent seulement, dans Paramètres, le lien iCal de l’agenda et l’export comptable.

### Les parcours principaux

1. **Arriver** : site Flano Pro → inscription en 4 étapes → premiers pas (fiche du lieu, première activité, inviter l’accueil) → validation par l’équipe Flano sous 48 h → en ligne.
2. **Publier** : Activités → Nouvelle activité → envoyer en validation → relue sous 48 h → en ligne, avec ses créneaux dans l’Agenda.
3. **Accueillir** : le jour J, l’accueil scanne (app ou mode Accueil) → le client reçoit ses points → demande d’avis le lendemain.
4. **Remplir** : un créneau sous 50 % → alerte 48 h avant → promo en un clic.
5. **Être payé** : virement 2 jours après l’activité → facture de commission le 1er du mois → export comptable.

## Carte technique

Ce que Claude Code doit créer, avec des noms fixes. Chaque fonction serveur vérifie session, structure, rôle et lieu autorisé (voir Sécurité), valide ses entrées avec un schéma Zod partagé et écrit au journal d’activité quand elle touche l’argent, l’équipe ou une banque.

### Écrans, adresses et fonctions

| Écran | Adresse | Rôles | Fonctions serveur |
| --- | --- | --- | --- |
| Connexion, inscription | `/pro/connexion`, `/pro/inscription` | Tous | `signUpPro`, `createOrganization`, `verifySiret`, `uploadProof`, `startStripeOnboarding`, `acceptTerms`, `submitOrganization`, `acceptInvitation` |
| Premiers pas, tableau de bord | `/pro`, `/pro/premiers-pas` | Tous sauf Accueil | `getDashboard`, `getOnboardingChecklist` |
| Lieux | `/pro/lieux`, `/pro/lieux/[id]` | Propriétaire, Admin, Gestion (ses lieux) | `createVenue`, `updateVenue`, `submitVenue`, `pauseVenue`, `copyActivitiesFromVenue` |
| Activités, événements | `/pro/activites`, `/pro/activites/[id]`, `/pro/evenements` | Propriétaire, Admin, Gestion | `saveActivityDraft`, `submitActivity`, `pauseActivity`, `archiveActivity`, `uploadActivityPhoto` |
| Agenda | `/pro/agenda` | Tous sauf Accueil | `createSlot`, `updateSlotCapacity`, `duplicateSlots`, `closeDate`, `cancelSlot`, `sendVenueMessage` |
| Réservations | `/pro/reservations` | Tous sauf Accueil (lecture pour Finance, Consultation) | `listBookings`, `cancelBookingForMember`, `refundBookingPartially`, `markArrival`, `exportBookings` |
| Scan, mode Accueil | `/pro/scan`, `/pro/accueil` | Propriétaire, Admin, Gestion, Accueil | `getDayManifest`, `checkInTicket`, `syncOfflineScans`, `verifyCoupon`, `redeemCoupon` |
| Promotions, bons plans | `/pro/promotions` | Propriétaire, Admin, Gestion | `estimatePromotionReach`, `createPromotion`, `stopPromotion`, `saveDealDraft`, `submitDeal`, `pauseDeal` |
| Avis | `/pro/avis` | Propriétaire, Admin, Gestion | `replyToReview`, `reportReview` |
| Statistiques | `/pro/statistiques` | Tous sauf Accueil | `getStats`, `getVenueComparison`, `getMondayTips` |
| Finances | `/pro/finances` | Propriétaire, Admin, Finance | `getFinances`, `listPayouts`, `listInvoices`, `exportAccounting` |
| Paramètres | `/pro/parametres/[onglet]` | Selon l’onglet | `updateProfile`, `updateOrganization`, `inviteMember`, `changeMemberRole`, `removeMember`, `transferOwnership`, `updateNotificationPrefs`, `updateAutomations`, `addBankAccount`, `regenerateIcalLink`, `exportOrganizationData`, `closeOrganization` |

### États

| Objet | États | Qui les change |
| --- | --- | --- |
| Structure | `draft` → `submitted` → `verified`, ou `changes_requested`, `rejected` | Le lieu envoie ; le back-office décide |
| Lieu | `draft` → `in_review` → `published` ↔ `paused` → `archived` | Le lieu envoie, met en pause, archive ; le back-office publie |
| Activité, bon plan | `draft` → `in_review` → `published` ↔ `paused` → `archived` ; refus = retour à `draft` avec motif | Idem |
| Créneau | `open`, `cancelled` | Le lieu |
| Promotion | `scheduled` → `active` → `ended`, ou `stopped` | Automatique (dates), ou le lieu pour l’arrêter |
| Invitation | `pending` → `accepted`, `expired` ou `revoked` | La personne invitée, le temps, ou un Propriétaire ou Admin |

Réservations, paiements et coupons : états du socle.

### Données propres à l’espace

En plus du modèle du socle. Montants en centimes, dates en `timestamptz`, règles d’accès sur chaque table.

| Table | Champs à ajouter ou créer |
| --- | --- |
| `organization` | statut juridique, statut TVA, numéro de TVA, type d’activité, état de vérification et motif, partenaire fondateur et dates de l’avantage, e-mail du comptable, format d’export |
| `organization_document` | type (justificatif du lieu, assurance, accord d’un lieu d’accueil), fichier privé, date d’expiration, résultat antivirus, état de relecture |
| `terms_acceptance` | document (conditions partenaires, mandat de facturation, contrat de traitement), version, accepté par, date, adresse IP |
| `venue` | téléphone d’accueil, point de rendez-vous, transports, code d’entrée chiffré, consignes d’accueil, équipements, compte de virement, jeton iCal |
| `activity` | taux de TVA, prix réduit, mode de réservation et lien de billetterie, réservation possible jusqu’à, niveau, public, âge minimum, étiquettes, badge éco demandé ou accordé |
| `activity_price_history` | activité, prix, du, au (sert au prix de référence du prix barré) |
| `booking` | type de tarif (plein, réduit), avec qui (déclaré), première venue dans la structure |
| `team_invitation` | e-mail, rôle, lieux, jeton haché, expiration, état |
| `promotion` | type, activité ou créneau, réduction, public, début, fin, état, résultats |
| `deal` | type, réduction ou offre, coût en points, stock par jour, validité du coupon, période, état, financeur |
| `venue_message` | créneau, texte, auteur, date, nombre de destinataires |
| `review_reply` | avis, texte, auteur, date, modifiable jusqu’à |
| `notification_pref` | membre d’équipe, événement, canaux, lieux suivis, heures calmes, regroupement |
| `draft` | auteur, formulaire, contenu, mis à jour le (brouillons enregistrés sur le serveur) |

## Premiers pas

### Connexion

- Gauche : la promesse « Vos créneaux, vos clients, votre argent. Au même endroit. » et les 4 étapes (publier, Flano recommande, ils réservent, vous scannez et êtes payé). Mention « Paiements sécurisés par Stripe · données hébergées en Europe ».
- Droite : e-mail professionnel, mot de passe, « Mot de passe oublié ? », « Se connecter », « Continuer avec Google », puis le code de double authentification si le rôle l’exige. Lien « Pas encore partenaire ? Créer mon espace ».

### Inscription en 4 étapes (environ 10 minutes)

Avant l’étape 1, la personne crée son compte (e-mail vérifié par lien, mot de passe), puis choisit **« Créer ma structure »** ou **« Rejoindre une structure »** (un salarié ne crée pas de structure : il utilise le lien de l’invitation). Chaque étape est enregistrée dès qu’on passe à la suivante : on peut s’arrêter et reprendre. Encart « Une question ? Un membre de l’équipe vous rappelle » (demande de rappel, numéro et créneau).

1. **Votre structure** : liste de ce qu’il faut avoir sous la main ; nom de la structure ; statut (Entreprise, Auto-entrepreneur, Association) ; SIRET ou RNA ; **statut TVA** (assujettie ou non, obligatoire, voir socle) ; téléphone ; adresse du premier lieu ; type d’activité (Lieu ouvert toute l’année, Événements ponctuels, Les deux).
2. **Justificatifs** : le SIRET est vérifié tout de suite dans le registre officiel (raison sociale, activité, date de création, établissement actif) ; justificatif du lieu (Kbis, bail ou attestation du propriétaire) ; attestation d’assurance responsabilité civile pro de l’année ; site ou réseau social du lieu (facultatif). Documents en PDF ou photo, 10 Mo au plus, stockés en privé, visibles seulement de l’équipe Flano.
3. **Paiements** : ouverture du compte Stripe Connect (identité du responsable et IBAN, chez Stripe, environ 5 minutes) ; mode de réservation par défaut (Paiement dans Flano, Ma billetterie, Gratuit), modifiable activité par activité. Stripe n’est obligatoire que pour le paiement dans Flano.
4. **Acceptations** puis envoi : conditions partenaires, mandat de facturation (Flano émet les factures des clients au nom du lieu), contrat de traitement des données. Case par document, horodatée et enregistrée avec la version du texte.

**Fin** : « C’est envoyé ! », délai de 48 h, rappel que rien n’est visible des clients avant la validation, avantage fondateur si la structure en fait partie, bouton « Préparer mon espace ».

- **Pas de local ou lieu prêté** : type « Événements ponctuels » ; chaque événement demande alors l’accord écrit du lieu d’accueil, vérifié à la relecture.
- **Partenaire fondateur** : reconnu par l’adresse e-mail ou le SIRET de la lettre d’intention signée (liste tenue par l’équipe Flano, 100 places).

### Validation par l’équipe Flano

- États de la structure : `draft` → `submitted` → `verified`, ou `changes_requested` (ce qui manque, la structure corrige et renvoie) ou `rejected` (motif). Seul le back-office change cet état. Délai affiché : 48 h ouvrées.
- E-mail et notification à chaque décision. Une structure non vérifiée peut tout préparer, rien n’est publié.
- Un rappel part 30 jours avant l’expiration de l’assurance ; à expiration, les nouvelles publications sont bloquées jusqu’à la mise à jour (l’existant reste en ligne 15 jours).

### Premiers pas (après l’envoi)

« Bienvenue, \[prénom\] ! Trois étapes et c’est prêt. » Compteur « 0 sur 3 », puis trois cartes : **Compléter la fiche du lieu**, **Créer une première activité**, **Inviter la personne de l’accueil**. Chaque carte se coche toute seule quand l’action est faite. « Plus tard, voir tout l’espace » ; un rappel « Premiers pas · 1 sur 3, Continuer » reste en haut du tableau de bord jusqu’à 3 sur 3.

## Tableau de bord

La page d’arrivée de tous les rôles sauf Accueil. Elle répond à « qu’est-ce qui se passe et que dois-je faire ? ». Chaque carte mène à l’outil correspondant. Tout suit le sélecteur de lieu.

- **En-tête** : date du jour, nombre de créneaux aujourd’hui, lieu choisi ; « Bonjour \[prénom\], » puis une phrase calculée : « N personnes viennent cette semaine. », ou pour un lieu en préparation « \[Lieu\] ouvre le \[date\]. ». Boutons « Nouvelle activité » et « Scanner un QR code ».
- **À faire maintenant** (3 cartes au plus, par ordre d’urgence) : créneau à moins de 48 h et rempli à moins de 50 % (« Lancer une promo ») ; fiche de lieu incomplète ; activité refusée à corriger ; avis « ne recommande pas » sans réponse ; assurance qui expire dans moins de 30 jours ; solde négatif. Rien à faire : la carte disparaît.
- **4 chiffres clés** avec leur évolution : ventes du mois (vs mois précédent à la même date), réservations de la semaine (vs semaine passée), remplissage moyen (places réservées sur places ouvertes, créneaux passés des 30 derniers jours), part de clients qui recommandent (avec le nombre d’avis). Le rôle Consultation et Gestion voient les ventes seulement s’ils y ont droit ; sinon la carte est remplacée par les places vendues.
- **Aujourd’hui** : les créneaux du jour, avec heure, activité, lieu, places vendues sur places totales, personnes déjà arrivées, et un état : Complet, 1 place, À remplir (moins de 50 %). Lien vers l’Agenda. Aucun créneau : « Aucun créneau aujourd’hui » et, si aucune activité n’existe, « Publier une première activité ».
- **Ce que voient vos clients** : aperçu en téléphone de la carte de l’activité la plus vue, telle qu’elle apparaît dans Sorties, avec le nombre de vues du mois.
- **Ce que Flano a fait pour vous cette semaine** : rappels envoyés la veille, demandes d’avis, places revendues par la liste d’attente, factures envoyées au comptable, et en v1.1 les conseils du lundi. Lien « Régler » vers Paramètres, Automatisations.
- **Comment Flano vous apporte des clients** : bloc pédagogique en 4 étapes (publier, recommandation, accueil, paiement), masquable une fois lu.

Données : calculées à la demande depuis `booking`, `slot`, `payment`, `review`, avec un cache de 5 minutes ; jamais de compteur stocké à la main.

## Lieux, activités, événements et agenda

### Lieux

- **Liste** : une carte par lieu avec état (En ligne, En préparation, En pause), adresse, responsable, réservations de la semaine, remplissage, part de recommandation, nombre d’activités, d’événements et de membres. Boutons « Piloter ce lieu » (choisit ce lieu dans le sélecteur) et « Fiche du lieu ». En tête : nombre de lieux, activités en ligne, réservations de la semaine, ventes du mois. La comparaison des lieux est décrite dans Statistiques.
- **États d’un lieu** : `draft` (en préparation) → `in_review` → `published` ↔ `paused` → `archived`. Un lieu passe en ligne quand la structure est vérifiée, la fiche relue et au moins une activité publiée. En pause : ses activités disparaissent de l’app, les réservations existantes restent valables.

**Fiche du lieu**, en 5 blocs, saisie une fois et reprise par toutes les activités du lieu :

1. **Le lieu** : nom affiché (l’app montre « Structure · Lieu »), adresse (géocodée par l’API Adresse ; les clients voient le quartier et la distance, l’adresse exacte après réservation), horaires d’ouverture, téléphone d’accueil (jamais montré aux clients), 3 photos au moins.
2. **Accès et accueil** : point de rendez-vous (envoyé avec le billet et dans le rappel de la veille), transports, code d’entrée (visible seulement de l’équipe, en mode Accueil), consignes pour l’accueil (affichées en mode Accueil), critères d’accessibilité de la liste fermée, équipements (vestiaire, toilettes, animaux acceptés, Wi-Fi).
3. **Équipe du lieu** : responsable, membres avec accès au lieu, invitation d’une nouvelle personne.
4. **Argent** : virements vers le compte principal ou un compte propre au lieu (Propriétaire seulement). Les factures Flano suivent le même choix.
5. **Démarrer vite** (création seulement) : copier les activités d’un autre lieu, en brouillon, sans créneaux.

Boutons « Annuler » et « Envoyer en validation » ; indicateur « Fiche complète à N % ». Changer l’adresse d’un lieu en ligne repasse par la relecture.

### Activités

- **Liste** : une carte par activité avec état (Brouillon, En relecture, En ligne, En pause, Refusée avec motif, Archivée), lieux, prix, durée, places, rythme, remplissage, vues du mois, promo active, prochain créneau, « Modifier ». Filtres par état. Lieu sans activité : « Créer une activité » ou « Copier depuis un lieu ».
- **Nouvelle activité**, 6 blocs dans l’ordre où les clients lisent, avec l’aperçu de la fiche dans l’app à droite qui suit la saisie, et « Fiche complète à N % » (une fiche complète est mieux classée) :
  1. **L’essentiel** : type (Activité régulière, Événement), titre (60 caractères), catégorie (les 11 de la liste fermée du document 02), niveau (Tous niveaux, Débutant, Intermédiaire, Confirmé), public (Adultes, Tout public, En famille avec âge minimum des enfants), intérieur ou extérieur.
  2. **Photos** : 1 à 10, la première en couverture (ordre par glisser-déposer), conseils de prise de vue. Modérées automatiquement (Sightengine) à l’envoi.
  3. **Description** : accroche (140 caractères, affichée sur la carte), description complète (2 000 caractères), programme (une étape par ligne), inclus, à apporter, étiquettes « Bon à savoir » (Matériel fourni, Boisson offerte, Tous niveaux, Enfants bienvenus, Aussi en anglais).
  4. **Prix et places** : mode de réservation (Paiement dans Flano, Ma billetterie avec lien, Gratuite) ; prix par personne TTC ; tarif réduit facultatif (étudiants, demandeurs d’emploi, justificatif vérifié à l’accueil) ; taux de TVA de l’activité (20 %, 10 %, 5,5 % ou 2,1 %, choisi par le lieu sous sa responsabilité, masqué si la structure n’est pas assujettie) ; durée ; places par créneau. Ligne calculée : « Vous recevez X € par place » = prix payé moins la commission TVA comprise, avec le détail au survol (ex. 30 € − 2,10 € HT − 0,42 € de TVA = 27,48 €).
  5. **Dates et horaires** : rythme (Quelques dates, Chaque semaine) ; une ligne par créneau type (jour, début, fin, places, lieu) ; période (du, au) ; fermetures ; réservation possible jusqu’à (2 h avant, la veille à 18 h, le début) ; règle d’annulation (Souple 24 h, Standard 48 h par défaut, Stricte 7 jours, voir socle).
  6. **Où** : un ou plusieurs lieux de la structure, avec adresse, horaires, point de rendez-vous et équipements repris de la fiche du lieu ; options « Ouverte à Ensemble » et « Demander le badge Éco-responsable » (accordé par l’équipe Flano).
- Boutons : « Annuler », « Enregistrer le brouillon », « Envoyer en validation » (actif quand les champs obligatoires sont remplis et qu’il y a au moins une photo et un créneau).
- **Modifier une activité en ligne** : titre, catégorie, photos et textes repassent en relecture, l’ancienne version reste en ligne en attendant. Prix, places, créneaux et règle d’annulation s’appliquent tout de suite, jamais aux réservations déjà faites. On ne descend pas les places d’un créneau sous le nombre déjà réservé.
- **Créneaux récurrents** : générés 12 semaines à l’avance, puis chaque nuit pour la semaine suivante, en heure de Paris. Une fermeture supprime les créneaux sans réservation et signale ceux qui en ont.
- **Mettre en pause ou archiver** : l’activité disparaît de l’app ; les créneaux réservés restent à honorer ou à annuler un par un.

### Événements

Même formulaire avec le type Événement : une seule date, début et fin. La page liste les événements par état (En ligne, Brouillon avec ce qui manque, En préparation), avec date, prix, places, personnes intéressées (membres qui l’ont mis en favori) et vues. Publier est gratuit. Le bouton « Booster » et le calculateur de campagne sont hors V1 (v2).

### Agenda

- Vue semaine (semaine précédente, suivante), un créneau par bloc : noir complet, corail plus de la moitié, jaune moins de la moitié (avec la légende).
- **Clic sur un créneau** : panneau avec activité, lieu, places réservées et présents, liste des participants (prénom, initiale, places, état), et les actions : modifier les places, envoyer un message d’information, annuler le créneau.
- **Ajouter un créneau** : activité, lieu, date, début, fin, places. Actions en lot : dupliquer une semaine de créneaux sur la suivante ou sur une période ; fermer une date pour un ou tous les lieux (les créneaux réservés sont listés, jamais annulés sans confirmation).
- **Annuler un créneau** : motif obligatoire, aperçu « N personnes seront remboursées intégralement », confirmation. Les réservations passent en `cancelled_by_venue`, remboursements automatiques, message aux clients avec le motif, commission non facturée (socle). Le rôle Gestion peut annuler ; Propriétaire et Admin reçoivent aussitôt une alerte avec le motif et le nombre de personnes remboursées.
- **Lien iCal** (Paramètres) : abonnement en lecture seule à l’agenda d’un lieu, pour l’afficher dans Google Agenda, Outlook ou Apple. La synchronisation dans les deux sens vient après la V1.

## Réservations, scan et mode Accueil

### Réservations

- **En tête** : réservations de la semaine, personnes à accueillir aujourd’hui, remplissage moyen, annulations (avec « remboursées automatiquement »). Rappel : « Tout est payé à la réservation : rien à encaisser sur place. »
- **Onglets** : À venir, Passées, Annulées (avec leur nombre). Filtres : lieu, activité, date. Recherche par prénom. Pages de 50 lignes ; filtres et tri gardés en mémoire (comme sur toutes les listes de l’espace).
- **Colonnes** : participant (prénom, initiale, étiquette « Nouveau » pour une première venue dans la structure, ou « Groupe Ensemble »), activité, lieu, créneau, places, montant, état, « Détails ».
- **États affichés** (depuis le socle) : `confirmed` → « Payé · à scanner » (ou « Gratuit · à scanner », avec « promo » ou « tarif réduit » si c’est le cas) ; `checked_in` → « Arrivé » ; `cancelled_by_member` et `cancelled_by_venue` → « Annulée · remboursée » ou « Annulée · non remboursée » ; `no_show` → « Absent ». `pending_payment` et `expired` ne sont jamais montrés au lieu.
- **Détails** (panneau) : numéro de réservation, créneau, places et tarif, montant payé, commission, ce qui sera versé, historique des états (qui, quand), billets et leur état. Actions selon le rôle :
  - **Annuler pour le client** (Propriétaire, Admin, Gestion) : remboursement intégral, motif envoyé au client.
  - **Rembourser une partie** (Propriétaire, Admin) : montant plafonné à ce qui reste remboursable, motif obligatoire, client prévenu par e-mail, avoir créé (socle). Au-delà de 200 € (cumul sur la réservation), la double authentification est redemandée et le Propriétaire reçoit un e-mail.
  - **Valider l’arrivée à la main** (rôles qui scannent), le jour du créneau seulement : pour un client sans téléphone.
- **Absents** : une réservation non scannée passe seule à `no_show` 1 h après la fin du créneau (tâche automatique rejouable). La place reste payée et versée au lieu.
- **Exporter** (Propriétaire, Admin) : CSV des réservations de la période filtrée, avec prénom et initiale seulement.
- Note en bas de liste : « Vous voyez le prénom, l’initiale et le nombre de places. Pour prévenir d’un changement, envoyez un message d’information depuis le créneau : les coordonnées des clients restent protégées. »
- **Aucune réservation** : « Pas encore de réservation », avec la raison (lieu pas encore en ligne, aucune activité) et l’action.

### Message d’information aux inscrits

- Depuis un créneau (Agenda ou Réservations) : « Prévenir les inscrits ». 500 caractères, envoyé en push et e-mail à toutes les réservations confirmées du créneau, signé du nom du lieu.
- Sans réponse possible : le client qui veut répondre passe par « Contacter le support Flano ».
- Mêmes filtres que les messages Ensemble (numéros, adresses e-mail, liens hors domaine Flano, insultes) : envoi bloqué avec l’explication. Rendez-vous et consignes passent par la fiche du lieu.
- 3 messages par créneau au plus. Chaque message est gardé et visible dans le détail du créneau et dans le back-office.

### Scanner un QR code (page web)

- Rappel en 3 étapes : le client ouvre son billet (onglet Profil, luminosité au maximum), vous scannez, ses points sont crédités et il pourra laisser un avis le lendemain.
- Caméra de l’ordinateur ou de la tablette (lecture du QR dans le navigateur). Champ « Taper le code » (ex. FLANO-7F3K) quand le QR ne passe pas.
- **Résultat**, comme dans l’app (document 02, écran 18) : vert « Billet valide · prénom et initiale · N places » (plus « Tarif réduit : demandez le justificatif » si besoin) ; orange « Déjà scanné à 14:02 » ; rouge « Pas pour ce créneau », « Billet annulé » ou « Billet inconnu ». Compteur du créneau en cours (6 / 8 arrivés).
- **Coupon** : le même champ accepte un code de coupon ; résultat avec la réduction, le prénom, la date limite, puis « Valider l’utilisation ». Expiré ou déjà utilisé : refusé avec la raison.
- Fenêtre de scan et règles hors ligne : voir socle.

### Mode Accueil (web)

Pour la personne à l’entrée, sur tablette ou ordinateur, quand elle n’utilise pas l’app. Plein écran, sans menu.

- En-tête : lieu, date, personne connectée. Gros boutons « Scanner un billet » et « Taper le code du billet ».
- Créneaux du jour avec leur état (En cours, Ouvre à 17:45, Terminé) et le compteur d’arrivées ; sous chaque créneau, la liste des participants (prénom, initiale, places, Arrivé ou À scanner) avec « Valider l’arrivée ».
- Code d’entrée et consignes du lieu (fiche du lieu) en haut.
- **Hors ligne** : la page est installée comme une application web ; elle télécharge avant le service la clé publique, les billets et les annulations du jour, puis synchronise les scans au retour du réseau (socle, Scan hors ligne).
- « Quitter le mode Accueil » demande le mot de passe (ou ferme la session pour le rôle Accueil).

## Promotions et bons plans

Une seule page, deux outils : la **promo** remplit un créneau (le lieu baisse son prix), le **bon plan** fidélise (le membre l’échange contre ses points). Dans les deux cas la réduction est à la charge du lieu et la commission Flano se calcule sur le prix payé.

### Promotions (V1 : dernière minute et prix barré)

- **En tête** : promos en cours, places remplies grâce aux promos (3 mois), ventes générées, créneaux à remplir cette semaine (sous 50 %).
- **Créer une promo**, en 3 choix :
  1. **Type** : Dernière minute (un créneau précis, jusqu’à son début) ou Prix barré (une activité, tous ses créneaux sur une période de 30 jours au plus). Code promo et 1re visite : après la V1. Règle légale (Code de la consommation) : le prix barré affiché est le prix le plus bas pratiqué sur les 30 jours précédant la promo, calculé par le serveur à partir de l’historique des prix ; le lieu ne le saisit jamais. Une activité dont le prix a changé depuis moins de 30 jours affiche ce prix le plus bas.
  2. **Quoi** : l’activité et le créneau ; réduction −10 %, −20 % ou −30 %. Le prix réduit est arrondi à l’euro inférieur, 1 € au moins.
  3. **À qui et quand** (dernière minute) : profils de la catégorie à moins de 3 km, tous les profils à moins de 5 km, ou membres qui ont l’activité en favori ; début la veille à 18 h, 2 jours avant, ou le jour même. Le prix barré est montré à tous.
- **Estimation** avant de valider : « ≈ N personnes verront la promo · environ M places remplies » (N arrondi à la centaine, jamais affiché sous 100 pour garder l’anonymat).
- **Aperçu côté client** : la notification et la carte avec le prix barré et « Plus que N places ».
- **Règles** : une seule promo active par créneau ; pas de promo sur une activité gratuite ni sur la billetterie du lieu ; une promo ne change jamais une réservation déjà faite ; le lieu peut l’arrêter à tout moment. Un membre reçoit au plus une notification de promo par jour, toutes structures confondues (dans les heures calmes : aucune).
- **Alerte automatique** : 48 h avant un créneau rempli à moins de 50 %, notification au lieu avec une promo prête à lancer en un clic (réglable dans Automatisations).
- **Liste « En cours et passées »** : type, activité, résultat (réservations obtenues), état (Programmée, Active, Terminée, Arrêtée).

### Bons plans

- **Créés par le lieu**, relus par l’équipe Flano comme une activité (`draft` → `in_review` → `published` ↔ `paused` → `archived`). Chaque jour, Flano choisit les 10 bons plans montrés dans l’app parmi ceux en ligne.
- **Formulaire** : titre (60 caractères), photo, lieu ; **type** :
  - **Réduction sur une activité payée dans Flano** (−10 % à −50 %) : le coupon s’applique au paiement dans l’app, sur un créneau de cette activité, une place par coupon.
  - **Offre sur place** (boisson offerte, produit, réduction en caisse, décrite en 80 caractères) : le membre montre son coupon, l’accueil le valide (scan ou code).
- **Coût en points** : 150, 300, 600 ou 1 000 points. **Stock** par jour (1 à 50). **Validité du coupon** : 30 jours par défaut, entre 7 et 90 (socle). Période de publication (du, au).
- **Suivi** : coupons échangés, utilisés, expirés ; ventes liées. Arrêter un bon plan n’annule pas les coupons déjà échangés : ils restent valables jusqu’à leur date.
- **Étiquette « Sponsorisé »** : réservée aux bons plans financés par un sponsor, créés par l’équipe Flano dans le back-office.
- **Lieu sans activité** : « Rien à promouvoir pour l’instant », avec « Publier une activité ».

## Avis

- **Règles du socle** : seul un client dont le billet a été scanné note, une fois par réservation, à partir du lendemain. Deux valeurs seulement : **Recommande** ou **Ne recommande pas** (la mention « Mitigé » de la maquette est remplacée). Le lieu répond, il ne supprime jamais, et ne peut ni bloquer ni refuser un client à cause d’un avis (aucune fonction de blocage de client n’existe côté lieu).
- **Tags** choisis par le client, liste fermée : Accueil, Ambiance, Qualité-prix, Place, Contenu. Chacun est noté positif ou négatif.
- **En tête** : part de clients qui recommandent et nombre d’avis ; avis en attente de réponse ; ce qui plaît le plus et le point à améliorer (tags avec leur pourcentage, dès 10 avis).
- **Liste** : prénom et initiale, activité, ancienneté (« il y a 2 jours »), Recommande ou Ne recommande pas, texte, photos modérées. Les avis « Ne recommande pas » sans réponse en premier.
- **Répondre** : réponses prêtes selon le cas (Merci, Invitation à revenir, Excuses, Correctif annoncé), modifiables ; 500 caractères ; mêmes filtres que les messages ; une réponse par avis, modifiable pendant 24 h. Le client est notifié de la réponse.
- **Signaler un avis** (insultes, avis sans rapport, données personnelles) : envoyé à la modération Flano, qui décide sous 72 h. L’avis reste en ligne pendant l’examen.
- **Pas encore d’avis** : « Flano demande automatiquement leur avis aux clients le lendemain de leur venue. Rien à faire de votre côté. » et lien vers les automatisations.

## Statistiques

En V1, toutes les statistiques ci-dessous sont ouvertes à toutes les structures. Quand Flano Pro ouvrira, la **base** restera gratuite (chiffres clés, de la vue à la venue, réservations par semaine, fidélité, avis) et le **détail** passera dans Flano Pro (provenance des clients, âges, « ils aiment aussi », comparaison aux activités similaires, comparaison des lieux, conseils du lundi). Le code prévoit dès la V1 un drapeau par bloc (`free` ou `pro`), tous ouverts pour l’instant.

### Règles d’anonymat

- Rien ne s’affiche sous **10 participants** sur la période ; à la place : « Les statistiques arrivent avec les premiers clients » et les chiffres du réseau.
- **Activités similaires** = même catégorie, Paris et petite couronne, prix à ±30 %, 3 derniers mois ; affiché seulement si le groupe compte au moins 5 autres structures.
- Répartitions (quartiers, âges, avec qui) : une valeur sous 5 personnes rejoint « Autres ». Aucune donnée individuelle, aucune liste de clients.

### La page

- **Période** : 30 jours, 3 mois, depuis l’ouverture. Suit le sélecteur de lieu.
- **Chiffres clés** (avec la valeur des activités similaires) : clients différents et part de nouveaux ; clients revenus au moins 2 fois ; réservations avec une promo et part de nouveaux clients parmi elles ; panier moyen ; délai moyen entre réservation et séance ; absents (billets non scannés) ; remplissage moyen ; recommandent.
- **Réservations par semaine** : courbe sur 8 semaines et évolution.
- **De la vue à la venue** : ouvertures de fiche → consultations du bouton de réservation → réservations → venus, avec le taux à chaque étape.
- **Saisonnalité** : indice mois par mois des activités similaires (100 = mois moyen) et celui du lieu.
- **Quand ils réservent** : carte jour × tranche horaire des séances réservées ; meilleurs moments en clair.
- **Fidélité** : répartition des clients par nombre de venues (1, 2, 3 à 5, 6 et plus), délai moyen avant de revenir.
- **Promotions** : part des réservations avec promo, part de nouveaux clients, part revenus ensuite sans promo, ventes générées et montant des réductions, type le plus efficace.
- **Avec qui ils viennent** (déclaré à la réservation : Solo, En couple, Entre potes, En famille, plus Groupe Ensemble), **quartiers** d’où viennent les clients (arrondissement du code postal), **âges** (4 tranches, depuis l’année de naissance), **ils aiment aussi** (catégories les plus fortes des profils de sortie des clients).
- **Vous et les activités similaires** : tableau Indicateur, Vous, Similaires, Écart.
- **Comparer vos lieux** (structures à plusieurs lieux, page Lieux) : un indicateur à la fois en barres avec la moyenne des similaires ; tableau complet (ventes, évolution, réservations, remplissage, clients qui reviennent, panier moyen, part des promos, recommandent, absents, compte de virement) ; même activité dans deux lieux ; points forts, à travailler et un conseil par lieu.

### Conseils du lundi

- 3 à 5 conseils chaque lundi à 7 h, dans la page et par e-mail (réglable). Chacun : un titre d’action, la preuve chiffrée, un bouton qui ouvre l’outil (ajouter des créneaux, créer une séance, programmer une promo).
- **Pas d’IA en V1** : une bibliothèque de règles écrites dans `packages/shared` (seuil, texte, action), testées une par une. Exemples : créneaux du mois prochain remplis à moins de 40 % alors que la saisonnalité monte ; part des réservations après 18 h inférieure de 10 points aux similaires ; dépendance aux promos au-dessus de 25 %.
- Un conseil n’est montré que si ses chiffres passent les règles d’anonymat.

### Calcul

Vues matérialisées en base, recalculées chaque nuit (et chaque heure pour la semaine en cours). Les événements de l’app (ouverture de fiche, clic sur Réserver) viennent de la mesure d’audience côté serveur, sans identifiant personnel transmis au lieu.

## Finances

Propriétaire, Admin et Finance. Tous les montants viennent de Stripe et de la base (centimes), jamais d’un calcul dans le navigateur.

### La page

- **Prochain virement** : date, montant, calcul en clair (ventes − commission HT − TVA sur la commission = pour vous), comptes de destination (4 derniers chiffres), « via Stripe · 2 jours après l’activité ».
- **Ce que Flano vous coûte ce mois-ci** : commission HT (taux du lieu, frais bancaires inclus) et sa TVA à 20 %, récupérable par une structure assujettie, abonnement Flano Pro (« pas encore ouvert » en V1, puis offert ou facturé), campagnes (hors V1), total.
- **Ce que Flano vous rapporte** : ventes passées par Flano, dont nouveaux clients, créneaux remplis par une promo, places annulées revendues par la liste d’attente, et la phrase « N € de ventes pour 1 € versé à Flano ce mois-ci ». Le « temps gagné » de la maquette est retiré : il n’est pas mesurable.
- **Ventes du mois** (nombre de billets) et **déjà reçu** (nombre de virements).
- **Les coûts Flano, sans surprise** : tableau Coût, Montant, Quand, Ce que vous évitez. Lignes V1 : commission sur les billets vendus ; réservations gratuites ou sur votre billetterie (0 €) ; annulation par vous (0 € : client remboursé, commission non facturée).
- **Virements** : date, lieu, détail (créneaux concernés, ou remboursement), ventes, commission, reçu, état (Prévu, Envoyé, Reçu, Déduit, En échec). Un clic ouvre le détail réservation par réservation.
- **Factures Flano** : une par mois et par compte de virement, commission HT, TVA et TTC, PDF. Numérotation FLANO-2027-000001 (socle). Envoyées au comptable le 1er du mois si son e-mail est renseigné.
- **Factures des clients** : émises par Flano au nom du lieu (mandat), numérotées par lieu et par année, consultables et téléchargeables par mois (archive ZIP).
- **Export comptable** : CSV ou FEC, par mois, avec ventes, commissions, remboursements, avoirs et virements.
- **Solde négatif** (remboursement après virement) : bandeau rouge avec le montant et l’explication ; déduit des virements suivants, jamais prélevé sans prévenir (socle).
- **Aucune vente** : « Aucune vente pour l’instant » et, pour un lieu en préparation, le choix de son compte de virement.

### Comment l’argent circule (Stripe Connect)

- Un compte Stripe Connect Express par **entité qui reçoit l’argent** : la structure, et un compte de plus pour un lieu qui est une société distincte (le « compte propre à ce lieu »). Un simple second IBAN de la même société est un compte bancaire de plus sur le même compte Stripe.
- Paiement en « destination charge » : l’argent va directement sur le compte Stripe du lieu, la commission Flano TVA comprise est prélevée au passage (application fee). Flano ne détient jamais l’argent (socle). Les versements bancaires du compte du lieu sont en mode manuel : une tâche automatique quotidienne (rejouable, clé d’unicité par créneau et par compte) déclenche le versement 2 jours après la fin du créneau. À faire valider par Stripe et l’avocat avant la bêta.
- Un créneau annulé par le lieu n’est jamais transféré. Une contestation bancaire en cours bloque le montant concerné jusqu’à sa fin.
- Un virement en échec (IBAN fermé) alerte le Propriétaire et Nicolas ; l’argent reste chez Stripe jusqu’à la correction.

### Comptes bancaires (Paramètres)

- Liste : lieux servis, 4 derniers chiffres, titulaire, état de vérification, « Principal » ou « Compte du lieu ».
- Ajouter ou changer un compte : Propriétaire seul, double authentification redemandée, saisie chez Stripe (Flano ne voit jamais l’IBAN complet), e-mail de confirmation à tous les Propriétaires et Admin. Un changement de compte ne s’applique qu’aux transferts créés après 24 h (protection contre le vol de compte).

## Paramètres

Huit onglets. Chacun n’apparaît que si le rôle y a accès ; Mon compte et Notifications sont ouverts à tous.

1. **Mon compte** : prénom, nom, e-mail professionnel (changement confirmé par lien), téléphone, langue (français seulement en V1), fonction. Connexion : mot de passe, double authentification, connexion Google. Mes structures (rôle dans chacune), « Rejoindre une autre structure » (par invitation).
2. **Structure** (Propriétaire, Admin) : identité de l’entreprise pour les factures (raison sociale, nom affiché, forme juridique, SIRET, code APE, statut et numéro de TVA, représentant légal, siège, site, Instagram). Changer le SIRET ou la raison sociale repasse par la vérification Flano. Bloc **Vérification** : entreprise, identité du représentant (chez Stripe), comptes bancaires, assurance avec sa date d’expiration et « Mettre à jour ».
3. **Équipe et rôles** (Propriétaire, Admin) : membres avec rôle, lieux, état de la double authentification, invitations en attente (« Renvoyer », « Retirer »). « Voir l’espace comme » un autre rôle. **Inviter** : e-mail, rôle, lieux ; lien valable 7 jours, à usage unique, lié à cette adresse ; la personne crée son compte ou se connecte, active la double authentification si son rôle l’exige. Changer un rôle ou retirer un accès prend effet tout de suite (sessions en cours fermées) ; l’historique reste. Tableau « Ce que chaque rôle peut faire » (celui de ce document).
4. **Paiements et factures** (Propriétaire, Admin, Finance) : comptes de virement (voir Finances), rythme des virements affiché (2 jours après chaque activité, pas de choix en V1), e-mail du comptable, adresse de facturation, format de l’export (CSV ou FEC).
5. **Notifications** (réglage personnel) : tableau événement × canal (dans l’espace, e-mail, SMS) pour nouvelle réservation, annulation, virement et paiement, nouvel avis, avis « ne recommande pas », activité validée ou refusée, équipe, récap du lundi. Lieux suivis. Heures calmes (22 h – 8 h, sauf annulation). Regrouper les réservations (une notification toutes les 30 minutes). Le SMS est limité aux annulations le jour même (coût).
6. **Automatisations** (Propriétaire, Admin, Gestion) : avec les clients, envoyés par Flano au nom du lieu (rappel la veille, demande d’avis le lendemain si scanné, liste d’attente, message de bienvenue aux nouveaux clients) ; pour vous (factures au comptable le 1er du mois, conseils du lundi, alerte créneau peu rempli 48 h avant, rappel des documents 30 jours avant l’expiration). Rappel, demande d’avis et liste d’attente restent actifs : ils font partie du service, le lieu ne règle que le texte d’accueil.
7. **Sécurité et données** (Propriétaire, Admin) : règles de la structure (double authentification obligatoire pour Propriétaire, Admin, Finance, extensible à tous ; déconnexion après 30 minutes ; exports réservés) ; appareils connectés avec « Déconnecter » ; journal d’activité sur 12 mois, filtrable ; données personnelles (contrat de traitement accepté, PDF) ; exporter les données de la structure (activités, réservations anonymisées, factures, en ZIP par e-mail) ; **Fermer la structure** (Propriétaire seul : les réservations à venir doivent être honorées ou remboursées avant ; activités archivées, factures gardées 10 ans, accès retirés ; confirmation par mot de passe et double authentification).
8. **Formule et outils** (Propriétaire) : Essentiel (V1) et avantage fondateur (commission 7 % jusqu’à la date prévue, puis 10 %) ; Flano Pro « bientôt » avec ce qu’il apportera et les 6 mois offerts aux fondateurs à son ouverture ; lien iCal de l’agenda par lieu (régénérable si le lien a fuité) ; export comptable.

## États communs, sécurité et accessibilité

### États de chaque page

- **Vide** : une phrase qui dit pourquoi et un bouton qui fait avancer (la maquette les montre pour un lieu en préparation). Jamais de tableau vide.
- **Chargement** : squelettes gris à la place des cartes, pas de roue au milieu de l’écran.
- **Erreur** : « Impossible de charger \[quoi\]. Réessayer » ; le formulaire en cours n’est jamais perdu (brouillon enregistré sur le serveur toutes les 10 secondes, repris sur n’importe quel appareil).
- **Sans droit** : une entrée de menu interdite n’est pas affichée ; une adresse ouverte directement renvoie « Vous n’avez pas accès à cette page » (et le serveur refuse quand même).
- **Confirmation** : toute action irréversible ou qui touche l’argent (annuler un créneau, rembourser, retirer un membre, fermer) passe par une fenêtre qui dit les conséquences en chiffres. Les autres actions s’annulent pendant 5 secondes (« Annuler » dans le message de confirmation).
- **Messages** : un bandeau bref en bas à droite (« Promotion programmée »), jamais de fenêtre bloquante du navigateur.

### Sécurité propre à l’espace

- Chaque fonction serveur vérifie : session valide, structure, rôle, lieu autorisé. Les règles d’accès en base (RLS) filtrent par `organization_id` et par lieux autorisés du `team_member` : un test par rôle et par table.
- Protection contre les requêtes forgées (CSRF) sur toutes les actions ; cookies de session `HttpOnly`, `Secure`, `SameSite=Lax`.
- Documents justificatifs : stockage privé, liens signés de 5 minutes, visibles seulement du back-office.
- Exports et téléchargements inscrits au journal. Limite : 20 exports par jour et par structure.
- Les numéros affichés (réservations, factures) ne sont jamais des identifiants de base devinables.
- Aucune donnée de client au-delà du prénom, de l’initiale, du nombre de places et des statistiques anonymes, nulle part : écran, export, e-mail, API.

**Actions sensibles : double authentification redemandée** (code de moins de 5 minutes, même si la session est ouverte) pour : ajouter ou changer un compte bancaire, changer un rôle ou retirer un membre, transférer la propriété, exporter des données, rembourser au-delà de 200 €, fermer la structure. Chacune est inscrite au journal et notifiée au Propriétaire par e-mail.

**Données et fichiers**

- **Code d’entrée du lieu** : chiffré en base, déchiffré seulement pour l’affichage en mode Accueil, le jour d’un créneau du lieu, pour les comptes autorisés sur ce lieu. Jamais dans un export, un e-mail ou une notification.
- **Exports CSV** : toute cellule qui commence par `=`, `+`, `-`, `@`, une tabulation ou un retour à la ligne est préfixée d’une apostrophe, pour qu’un prénom piégé ne lance pas de formule dans Excel.
- **Justificatifs** : type réel du fichier vérifié, analyse antivirus avant toute ouverture par l’équipe Flano, PDF aplatis en images pour la consultation dans le back-office ; fichier refusé en cas de doute.
- **Invitations** : jeton aléatoire long, stocké seulement sous forme hachée, utilisable une fois, 7 jours, lié à l’adresse invitée ; 20 invitations par jour et par structure au plus.
- **Journal d’activité** : en ajout seul (aucune modification ni suppression possible, y compris par Flano), gardé 12 mois.

**Perte d’accès du Propriétaire** (téléphone et codes de secours perdus) : demande au support Flano, contrôle d’identité par Stripe Identity, délai de 72 h pendant lequel les Admin sont prévenus et peuvent s’opposer, puis réinitialisation de la double authentification. Aucune récupération par simple e-mail.

### Accessibilité et confort

- Contraste AA, navigation complète au clavier (ordre logique, focus visible), libellés sur les boutons icônes, tableaux avec en-têtes lisibles par un lecteur d’écran.
- Les couleurs d’état (agenda, remplissage) sont toujours doublées d’un mot ou d’une icône.
- Mode sombre suivant le réglage de l’ordinateur, avec les tokens du socle.
- Utilisable de 360 px à 1 920 px de large ; le mode Accueil est pensé pour une tablette tenue à la main.

## Listes fermées et règles détaillées

Les listes communes (catégories, accessibilité, pour qui, moments) sont celles du document 02. Celles-ci sont propres à l’espace, rangées dans `packages/shared` comme les autres.

| Liste | Valeurs |
| --- | --- |
| Statut de la structure | Entreprise ; Auto-entrepreneur ; Association |
| Type d’activité de la structure | Lieu ouvert toute l’année ; Événements ponctuels ; Les deux |
| Mode de réservation | Paiement dans Flano ; Ma billetterie ; Gratuite |
| Niveau | Tous niveaux ; Débutant ; Intermédiaire ; Confirmé |
| Public | Adultes ; Tout public ; En famille (âge minimum des enfants : 3, 6, 10 ou 14 ans) |
| Bon à savoir | Matériel fourni ; Boisson offerte ; Tous niveaux ; Enfants bienvenus ; Aussi en anglais |
| Équipements du lieu | Vestiaire ; Toilettes ; Animaux acceptés ; Wi-Fi (l’accessibilité suit la liste du document 02) |
| Rythme | Quelques dates ; Chaque semaine |
| Réservation jusqu’à | 2 h avant ; La veille à 18 h ; Le début |
| Règle d’annulation | Souple (24 h) ; Standard (48 h, par défaut) ; Stricte (7 jours) |
| Type de promo (V1) | Dernière minute ; Prix barré |
| Réduction de promo | −10 % ; −20 % ; −30 % |
| Public d’une promo | Profils de la catégorie à moins de 3 km ; Tous les profils à moins de 5 km ; Membres qui ont l’activité en favori |
| Début d’une promo | 2 jours avant ; La veille à 18 h ; Le jour même à 8 h |
| Type de bon plan | Réduction sur une activité payée dans Flano ; Offre sur place |
| Coût d’un bon plan | 150 ; 300 ; 600 ; 1 000 points |
| Tags d’avis | Accueil ; Ambiance ; Qualité-prix ; Place ; Contenu |
| Réponses prêtes aux avis | Merci ; Invitation à revenir ; Excuses ; Correctif annoncé |
| Rôles | Propriétaire ; Admin ; Gestion ; Finance ; Consultation ; Accueil |
| Motif d’annulation par le lieu | Intervenant indisponible ; Trop peu d’inscrits ; Problème dans le lieu ; Météo ; Autre (texte obligatoire) |

### Calculs à tester un par un

- **« Vous recevez X € par place »** = prix payé − commission TTC, où commission HT = taux du lieu × prix payé, plus 20 % de TVA (socle), arrondi au centime. Exemple fondateur : 30 € → 2,10 € HT + 0,42 € de TVA = 2,52 € → 27,48 €. La maquette affiche ce même calcul (corrigé le 16 décembre).
- **Remplissage** = places réservées (confirmées, arrivées, absents) / places ouvertes, sur les créneaux passés non annulés.
- **À remplir** = créneau à venir rempli à moins de 50 %. **Complet** = plus aucune place.
- **Client nouveau** = première réservation de ce membre dans la structure.
- **Absents** = réservations `no_show` / réservations dont le créneau est passé.
- **Ventes du mois** = montants payés des réservations dont le créneau tombe dans le mois, moins les remboursements.

## Cas particuliers et limites

### Compte Stripe d’un lieu bloqué

- Stripe peut restreindre un compte (pièce d’identité expirée, vérification demandée, activité suspecte). Le serveur l’apprend par le webhook `account.updated` et enregistre ce que Stripe demande et pour quand.
- **7 jours avant l’échéance** donnée par Stripe : bandeau orange dans l’espace (« Stripe demande \[document\] avant le \[date\] »), e-mail au Propriétaire, bouton « Compléter chez Stripe ».
- **Compte restreint** : bandeau rouge, e-mail au Propriétaire et tâche « Argent » dans la file du back-office. Les créneaux payants de ce compte ne se réservent plus (la fiche reste visible avec « Réservations momentanément fermées ») ; les réservations déjà faites restent valables ; les versements attendent chez Stripe. Les activités gratuites ou sur billetterie continuent.
- Tout repart automatiquement dès que Stripe lève la restriction. Au bout de 14 jours sans correction, le back-office décide (relance, pause du lieu).

### Mode « Ma billetterie »

- Le lien est vérifié à l’enregistrement puis chaque semaine : https obligatoire, pas de raccourcisseur de lien, la page répond. Un lien cassé affiche un bandeau au lieu et masque le bouton dans l’app jusqu’à correction.
- Le membre passe par une adresse de sortie Flano (`/go/[id]`), qui ajoute `utm_source=flano` et compte le clic. Le lieu voit les clics par activité dans Statistiques.
- Pas de billet Flano, pas de scan, pas de points, pas d’avis, pas de commission. Ces ventes n’apparaissent pas dans Finances : la page le dit (« Les ventes sur votre billetterie ne passent pas par Flano »).

### Cas de bord sur l’équipe et les lieux

- **Un lieu a toujours un responsable** : le Propriétaire et les Admin couvrent tous les lieux, donc retirer un compte Gestion ne laisse jamais un lieu sans personne.
- **Une personne dans deux structures** : un seul compte, un rôle par structure, sélecteur de structure ; les notifications, réglages et exports sont séparés par structure ; une session ne mélange jamais les données des deux.
- **Le Propriétaire veut supprimer son compte** : il doit d’abord transférer la propriété ou fermer la structure.
- **Lieu en pause avec des bons plans** : les bons plans passent en pause ; les coupons déjà échangés voient leur date limite prolongée de la durée de la pause, et le membre est prévenu.
- **Événement dans un lieu prêté** : l’accord écrit du lieu d’accueil est joint à chaque événement (`organization_document` de type accord, lié à l’événement) et vérifié à la relecture ; sans lui, pas de publication.

### Limites chiffrées

Modifiables dans les réglages du back-office (une structure peut demander plus).

| Élément | Limite |
| --- | --- |
| Lieux par structure | 20 |
| Membres d’équipe par structure | 50 |
| Activités en ligne par structure | 200 |
| Créneaux générés par activité | 12 semaines à l’avance, 500 au plus |
| Promotions actives par lieu | 3 |
| Bons plans en ligne par lieu | 5 |
| Photos | 10 par activité, 20 par lieu |
| Invitations | 20 par jour et par structure |
| Exports | 20 par jour et par structure |
| Messages d’information | 3 par créneau |

### Structures non assujetties à la TVA

- Statut choisi à l’inscription (franchise en base de la micro-entreprise, association exonérée), avec la mention légale correspondante ; texte exact à faire valider par l’expert-comptable.
- Le champ « Taux de TVA » des activités n’apparaît pas ; les prix sont sans TVA.
- Factures des clients : sans TVA, avec la mention légale de la structure.
- La commission Flano reste facturée avec 20 % de TVA. Finances l’indique : « TVA non récupérable pour votre structure » ; « Vous recevez » déduit donc la commission TVA comprise.
- L’export comptable n’a pas de colonnes de TVA sur les ventes.

## Critères de validation et tests

Une fonctionnalité n’est terminée que si ses critères passent en test automatique (définition de « terminé » du socle). Format : étant donné, quand, alors.

1. **Cloisonnement des lieux** : étant donné un compte Gestion limité à Bastille, quand il appelle n’importe quelle fonction ou adresse avec l’identifiant d’un créneau, d’une réservation ou d’un chiffre de Montmartre, alors il reçoit un refus et rien n’apparaît, ni dans les totaux ni dans les exports.
2. **Aucune coordonnée client** : quel que soit le rôle, aucune réponse du serveur ni aucun export ne contient l’e-mail, le téléphone ou le nom complet d’un membre.
3. **Annuler un créneau** : étant donné un créneau de 5 réservations payées, quand Gestion l’annule avec un motif, alors les 5 réservations passent en `cancelled_by_venue`, 5 remboursements intégraux partent une seule fois (même si la tâche est rejouée), les clients reçoivent le motif, aucune commission n’est facturée et le Propriétaire est alerté.
4. **Remboursement partiel** : étant donné une réservation de 70 €, quand l’Admin rembourse 30 € puis tente 50 €, alors le premier réussit avec un avoir et le second est refusé (40 € restants) ; un remboursement cumulé au-delà de 200 € redemande la double authentification ; Finance n’a pas le bouton et le serveur le refuse.
5. **Scan hors ligne** : étant donné un mode Accueil qui a chargé la liste du jour puis perdu le réseau, quand il scanne un billet valide, un billet déjà scanné sur cet appareil et un billet d’un autre créneau, alors il affiche vert, orange, rouge, puis synchronise au retour du réseau ; un même billet scanné sur deux appareils compte une fois et alerte le lieu.
6. **Invitation** : un lien d’invitation fonctionne une fois, pendant 7 jours, seulement pour l’adresse invitée ; un rôle retiré coupe les sessions en cours dans la minute.
7. **Prix barré** : étant donné une activité passée de 25 € à 30 € il y a 10 jours, quand le lieu crée un prix barré −20 %, alors le prix de référence affiché est 25 € et le prix réduit 20 €.
8. **Commission** : pour chaque taux (7 %, 10 %) et une série de prix, « Vous recevez », le virement et la facture donnent le même montant au centime près (30 € à 7 % → 27,48 €).
9. **Export CSV** : un prénom saisi « =1+1 » ressort « ‘=1+1 » dans le fichier.

### Données de démo en pré-production

Une structure fictive « Terre & Fil » reprend la maquette : 3 lieux (Bastille, Montmartre, Denfert en préparation), un compte par rôle, 4 activités, des créneaux sur 8 semaines, des réservations, avis, promos et virements générés. Elle est créée par un script rejouable (`seed:demo`), jamais en production, et permet à Nicolas de tester chaque rôle à la main.

## Pendant la bêta

Tant que la bêta est fermée (document 06), le tableau de bord affiche une carte **« Votre code d’invitation »** : un code réutilisable (50 inscriptions au plus) à donner aux clients, avec le nombre d’inscriptions obtenues et un bouton Copier. Les clients qui s’inscrivent avec ce code voient le lieu en premier dans leurs suggestions pendant 30 jours. La carte disparaît à l’ouverture publique.

## Décisions et services

Questions tranchées par Nicolas le 16 décembre 2026.

| Sujet | Décision |
| --- | --- |
| Périmètre V1 | Celui du socle, plus les statistiques détaillées et les conseils du lundi. Hors V1 : mise en avant, campagnes événement, page Outils connectés (sauf lien iCal et export comptable) |
| Flano Pro | Activé quand ses avantages existent (après la V1). En V1, tout le monde est en Essentiel ; les 6 mois offerts aux fondateurs démarrent à l’ouverture de Flano Pro |
| Statistiques et Flano Pro | Base gratuite pour tous ; provenance, âges, comparaisons et conseils passeront dans Flano Pro à son ouverture |
| Promotions V1 | Dernière minute et prix barré ; code promo et 1re visite après la V1 |
| Messages aux clients | Message d’information aux inscrits d’un créneau, sans réponse possible |
| Rôle Finance et banque | Voit les 4 derniers chiffres et le titulaire ; seul le Propriétaire ajoute ou change un compte |
| Rythme des virements | 2 jours après l’activité, sans choix en V1 |
| Tarifs spéciaux | Tarif réduit (justificatif vérifié à l’accueil) ; pas de tarif groupe Ensemble |
| Coupon d’un bon plan | Au paiement dans l’app pour une réduction sur une activité payée dans Flano ; à l’accueil pour une offre sur place |
| Création des bons plans | Par le lieu, relus par Flano ; Flano choisit les 10 du jour |
| Coût d’un bon plan | 150, 300, 600 ou 1 000 points |
| Remboursement partiel | Propriétaire et Admin seulement ; au-delà de 200 € cumulés sur une réservation, double authentification redemandée et e-mail au Propriétaire |
| Annulation d’un créneau par Gestion | Autorisée, Propriétaire et Admin alertés aussitôt avec le motif |
| Recommandations du 16 décembre | Toutes appliquées : carte technique, critères de validation, V1 en une page, sécurité renforcée, prix barré légal, actions en lot, brouillons sur le serveur, données de démo |

### Écarts entre la maquette et la V1 à construire

La maquette montre la version finale de Flano telle que Nicolas la voit ; elle ne sera pas modifiée. Ce document décrit la V1. Ce que la maquette montre et que ce document ne décrit pas vient après la V1 ; quand les deux diffèrent sur un même point, la V1 suit ce document. Les écarts à connaître :

- Catégories : les 11 du document 02 (au lieu de Créatif, Sport, Musique, Culture, Loisir, Visite, Balade, Food, Soirée).
- Règles d’annulation : Souple, Standard, Stricte (au lieu de 48 h, 24 h, non remboursable).
- Taux de TVA par activité : champ absent de la maquette, obligatoire en V1 pour les structures assujetties (il figure sur la facture du client).
- Avis : « Ne recommande pas » au lieu de « Mitigé » ; tag Contenu ajouté.
- Masquer Mise en avant, Outils connectés et « Booster » ; Formule : Flano Pro « bientôt ».
- Rythme des virements : affiché, sans choix. Tarif groupe Ensemble retiré. Promotions : seulement Dernière minute et Prix barré.
- Réservations : la note renvoie au message d’information, plus à une « messagerie ».
- Bons plans : formulaire dans Promotions (type, coût en points, stock, validité).
- Finances : retirer « Temps gagné ».

### À reporter dans le socle

- Tableau des rôles : Admin gère l’équipe sauf Propriétaire et Admin ; Finance voit les 4 derniers chiffres et ne rembourse pas ; Gestion annule un créneau (Propriétaire et Admin alertés). Reporté dans le socle le 16 décembre, avec le taux de TVA par activité et la règle du prix barré.
- Bon plan : deux types, coûts en 4 paliers, création par le lieu avec relecture.
- Promotions V1 et message d’information aux inscrits (nouvelle table `venue_message`).
- États de la structure et du lieu (`draft`, `submitted`, `verified`, `changes_requested`, `rejected` ; lieu comme une activité).
- Flano Pro activé après la V1 ; statistiques détaillées en V1.

### Services, connecteurs et API à prévoir

Tous via leur adaptateur (socle).

| Service | Sert à | Quand | À faire |
| --- | --- | --- | --- |
| Stripe Connect (Express) | Comptes des lieux, paiements, versements, factures | Déjà prévu | Activer les versements manuels et le réglage « destination charges » en mode test ; faire valider le montage par Stripe |
| API Recherche d’entreprises (État) | Vérifier le SIRET à l’inscription | Avant la bêta | Gratuite, sans compte |
| API RNA (associations) | Vérifier un numéro RNA | Avant la bêta | Gratuite, via le même service de l’État |
| Brevo | E-mails et SMS aux pros (invitations, décisions, factures, alertes) | Déjà prévu | Ajouter l’envoi de SMS (crédits prépayés) |
| Supabase Auth | Comptes pro, Google, double authentification (TOTP) | Déjà prévu | Activer la double authentification et le fournisseur Google |
| Sightengine | Modération des photos d’activité, de lieu et de bons plans | Déjà prévu | Rien de plus |
| API Adresse | Géocoder l’adresse des lieux | Déjà prévu | Rien de plus |
| Lecture de QR dans le navigateur | Scan web et mode Accueil | V1 | Bibliothèque libre (BarcodeDetector du navigateur, ou zxing en secours) |
| Génération de PDF | Factures et avoirs | V1 | Bibliothèque côté serveur, modèle relu par l’expert-comptable |
| Format FEC | Export comptable | V1 | Faire valider un fichier d’exemple par l’expert-comptable |
| Google Agenda, Outlook, Pennylane | Synchronisations | Après la V1 | Rien pour l’instant |
| Antivirus des justificatifs | Analyser les PDF et photos envoyés par les lieux | Avant la bêta | Choisir entre ClamAV (gratuit, sur un petit serveur) et un service d’analyse hébergé en Europe ; ne jamais envoyer les documents à un service qui les conserve |
| Stripe Identity | Contrôle d’identité si le Propriétaire perd sa double authentification | Déjà prévu (Ensemble) | Rien de plus |

### Ordre de construction conseillé (détail dans le document 06)

1. Comptes pro, structures, rôles, invitations, double authentification.
2. Inscription, justificatifs, vérification (avec le back-office).
3. Lieux, activités, créneaux, relecture.
4. Stripe Connect, réservations, scan web et mode Accueil.
5. Finances, factures, export comptable.
6. Promotions, bons plans, avis, message aux inscrits.
7. Tableau de bord, statistiques, conseils du lundi.
