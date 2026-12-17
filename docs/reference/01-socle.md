# Flano · Socle technique et fonctionnel

Dec 16, 2026 · @Nico

## Historique des changements

Une ligne par mise à jour, la plus récente en haut. Quand une ligne est ajoutée, Claude Code relit les sections citées et adapte le code.

| Date | Sections | Ce qui change pour le code |
| --- | --- | --- |
| 17 déc. 2026 | Hors V1, Données sensibles, Pile technique, Événements, Qualité et pannes | Deux contrôles indépendants ; statistiques détaillées offertes au lancement ; outils de test Vitest, Playwright, Maestro ; e-mails authentifiés ; événements et tables du site Pro |
| 16 déc. 2026 (soir) | Schéma des données, Référentiel, Notifications, Conformité, Qualité et pannes | Nouveau schéma ; paramètres, événements et notifications regroupés ici ; seuils de qualité et modes dégradés ; Météo-France après la V1 |
| 16 déc. 2026 | Rôles, Paiement, Points et bons plans, Partenaires, TVA | Précisions des documents 03 et 04 : remboursement par Propriétaire et Admin, bons plans à deux types, TVA par activité, prix barré légal, Flano Pro après la V1 |
| 16 déc. 2026 | Tout le document | Projet renommé Flano (ex-Vamo) |

## Mode d'emploi

Ce socle fixe une seule fois les règles communes à l'app, à l'espace partenaire et au site Flano Pro : vocabulaire, rôles, données, règles métier, sécurité, charte et choix techniques. Les documents par produit s'appuient dessus et ne répètent rien.

- **Pour Claude Code :** ce document sera copié dans le dépôt GitHub (`docs/socle.md`) et référencé par le fichier `CLAUDE.md` à la racine, que Claude Code lit à chaque session. Une règle écrite ici fait foi sur la maquette.
- **La maquette** montre les écrans ; ce socle dit ce qui se passe derrière. La maquette montre la version finale de Flano telle que Nicolas la voit ; elle ne sera pas modifiée pour suivre les documents. Ces documents décrivent la V1 à mettre en production : ce que la maquette montre et qu’ils ne décrivent pas vient après la V1 ; quand les deux diffèrent sur un même point, la V1 suit le document.
- **Statuts :** chaque règle est **Validée** (décidée par Nicolas, ou reprise du plan de lancement) ou **À trancher** (une question ouverte, listée en fin de document avec sa recommandation).
- **Langue :** le produit est en français ; le code, les noms de tables et de champs sont en anglais, avec les termes du glossaire (colonne « Nom technique »).

## Périmètre

Trois produits partagent un seul back-end, une seule base de données et les mêmes comptes. Lancement visé : Paris et petite couronne, rentrée 2027.

| Produit | Pour qui | Support | Rôle |
| --- | --- | --- | --- |
| App Flano | Habitants (18 ans et plus) ; équipe des lieux via l'accès pro | iOS et Android | Découvrir, réserver, sortir ensemble, gagner des points ; scanner les billets côté lieu |
| Espace partenaire | Structures, lieux et leurs équipes | Web (ordinateur d'abord, utilisable sur téléphone) | Publier, gérer les créneaux et réservations, encaisser, piloter |
| Site Flano Pro | Professionnels qui ne sont pas encore partenaires | Web public | Convaincre, afficher les tarifs, inscrire |
| Back-office Flano | Équipe Flano | Web interne | Valider les lieux et activités, modérer, rembourser, traiter les signalements |

**Dans la V1** (statut Validé, plan de lancement) : swipe de 18 cartes et profil en un mot, Sorties avec filtres, Maintenant (moins de 2 h, moins de 15 min à pied), Ensemble avec identité vérifiée et messages limités dans le temps, points au scan et 10 bons plans par jour, Story à partager, balades sans points, paiement dans l'app, espace partenaire v1.

**Hors V1 :** recommandations par IA, vidéo Reel, trophées et défis, organisateurs certifiés, abonnement Flano Pro (ouvert après la V1 ; les statistiques détaillées et les conseils du lundi sont en V1, offerts pendant le lancement puis inclus dans Flano Pro à son ouverture ; les fondateurs les gardent 6 mois de plus, voir documents 03 et 05), import d'agenda (v1.1), campagnes événement et mise en avant payante (v2), assistante Lou (remplacée en bêta par une FAQ et un formulaire de contact), intégrations de la page Outils connectés autres que les agendas et l'export comptable, autres villes.

## Glossaire

Un mot, un sens, partout : dans l'interface, la base de données et le code.

| Terme | Nom technique | Définition |
| --- | --- | --- |
| Structure | `organization` | L'entreprise ou l'association partenaire (SIRET ou RNA). Elle a un titulaire et un ou plusieurs lieux. |
| Lieu | `venue` | Une adresse physique d'une structure, avec sa fiche, son agenda et son équipe. |
| Activité | `activity` | Ce qui est proposé de façon récurrente (un atelier, un cours). Elle a des créneaux et peut être rattachée à plusieurs lieux. |
| Événement | `event` | Une sortie à date unique (concert, marché, portes ouvertes). Techniquement, une activité à un seul créneau, marquée `kind = event`. |
| Créneau | `slot` | Une date, une heure, un lieu et un nombre de places pour une activité. |
| Sortie | `outing` | Ce que voit l'utilisateur : une activité ou un événement, avec ses créneaux. Mot d'interface, pas de table. |
| Balade | `walk` | Un parcours à pied gratuit depuis chez soi, sans réservation ni points. |
| Réservation | `booking` | L'engagement d'un utilisateur sur un créneau, pour une ou plusieurs places, gratuite ou payée. |
| Billet | `ticket` | Une place d'une réservation, avec son QR code signé et à usage unique. |
| Scan | `check_in` | La validation d'un billet à l'entrée. Elle déclenche les points et la demande d'avis. |
| Sortie Ensemble | `group_outing` | Une sortie proposée par un utilisateur, que d'autres membres vérifiés rejoignent. |
| Points | `points` | Gagnés à chaque sortie scannée, sans valeur monétaire. |
| Bon plan | `deal` | Une offre réservée aux membres, échangée contre des points, financée par un lieu ou un sponsor. |
| Coupon | `coupon` | Le code obtenu en échangeant un bon plan (ex. FLANO-T327), vérifié par l'accueil du lieu. |
| Promo | `promotion` | Une réduction décidée par le lieu sur un ou plusieurs créneaux, montrée à un public ciblé. |
| Campagne | `campaign` | Une mise en avant payante d'un événement, au prix affiché (v2). |
| Avis | `review` | Une note « je recommande » et un texte, laissés seulement après un scan. |
| Profil de sortie | `taste_profile` | Les scores par catégorie issus du swipe et des sorties, et le profil en un mot. |
| Flano Pro | `subscription` | L'abonnement à 39 € HT par mois et par lieu. |

## Acteurs, rôles et droits

Chaque personne a son propre compte ; personne ne partage de mot de passe. Les droits sont vérifiés côté serveur, jamais seulement dans l'interface.

**Côté habitants (app)**

| Rôle | Nom technique | Peut |
| --- | --- | --- |
| Visiteur | `anonymous` | Voir Bienvenue, l'inscription et la connexion. Rien d'autre. |
| Membre | `member` | Swiper, voir et réserver des sorties, gagner et dépenser des points, laisser des avis, partager. E-mail et téléphone vérifiés, 18 ans et plus déclarés à l'inscription (l'âge réel n'est contrôlé qu'avec la pièce d'identité d'Ensemble). |
| Membre vérifié | `member` + `identity_verified` | Tout ce que fait un membre, plus Ensemble (proposer et rejoindre). Pièce d'identité et selfie contrôlés une fois. |

**Côté partenaires (espace partenaire et accès pro de l'app).** Six rôles, chacun limitable à certains lieux. Aucun ne voit l'e-mail ni le téléphone des clients : seulement le prénom et l'initiale.

| Action | Propriétaire | Admin | Gestion | Finance | Consultation | Accueil |
| --- | --- | --- | --- | --- | --- | --- |
| Scanner les billets, chercher un client, vérifier un coupon | Oui | Oui | Oui | Non | Non | Oui (ses lieux, le jour même) |
| Voir l'agenda et les réservations | Oui | Oui | Oui | Oui | Oui | Jour et semaine |
| Créer et modifier activités, créneaux, promos | Oui | Oui | Oui | Non | Non | Non |
| Répondre aux avis | Oui | Oui | Oui | Non | Non | Non |
| Voir ventes, virements, factures | Oui | Oui | Non | Oui | Non | Non |
| Voir le pilotage (chiffres clés) | Oui | Oui | Oui | Oui | Oui | Non |
| Gérer l'équipe et les lieux | Oui | Oui | Non | Non | Non | Non |
| Coordonnées bancaires, abonnement, fermeture du compte | Oui (seul) | Non | Non | Non | Non | Non |

Dans l'accès pro de l'app, le profil « Responsable » correspond aux rôles Propriétaire, Admin et Gestion (onglet Pilotage) ; le profil « Accueil » au rôle Accueil. Précisions du document 03 : Admin gère l’équipe sauf les rôles Propriétaire et Admin ; Finance voit les 4 derniers chiffres des comptes mais ne rembourse pas ; Gestion peut annuler un créneau de ses lieux.

**Côté Flano (back-office)**

| Rôle | Nom technique | Peut |
| --- | --- | --- |
| Administrateur | `flano_admin` | Tout, y compris remboursements exceptionnels et réglages. Double authentification obligatoire. |
| Modérateur | `flano_moderator` | Valider structures et activités, modérer avis et photos, traiter les signalements, exclure d'Ensemble. |
| Support | `flano_support` | Lire comptes et réservations pour aider, sans modifier l'argent ni les identités. |

Toute action du back-office est journalisée (qui, quoi, quand), conservée 12 mois.

## Modèle de données

Une base PostgreSQL unique ; chaque table a un identifiant UUID, `created_at`, `updated_at`, et les montants sont stockés en centimes (entiers), jamais en décimales. Toutes les données sont rattachées à une ville (`city_id`) pour ouvrir d'autres villes sans redévelopper.

| Entité | Champs clés | Relations |
| --- | --- | --- |
| `city` | nom, fuseau horaire, langue, devise, statut (ouverte, bientôt) | a des quartiers, lieux, bons plans |
| `profile` | prénom, initiale, pseudo, photo, année de naissance, statut majeur, coordonnées arrondies (\~200 m), adresse chiffrée, `identity_verified_at`, points, niveau, langue | 1 compte d'authentification ; a des réservations, avis, sorties Ensemble |
| `taste_profile` | score par catégorie (-1, +1, +3), réponses aux 4 questions, profil en un mot | 1 par profil |
| `organization` | raison sociale, SIRET ou RNA, statut de vérification, compte Stripe Connect, offre (Essentiel, Pro), partenaire fondateur | a des lieux, des membres d'équipe |
| `venue` | nom, adresse, coordonnées, accessibilité, photos, horaires, compte de virement (commun ou propre) | 1 structure ; a des créneaux |
| `team_member` | rôle, lieux autorisés, statut d'invitation | relie un profil pro à une structure |
| `activity` | type (activité, événement), titre, accroche, description, programme, inclus, bon à savoir, catégorie, prix, statut (brouillon, en relecture, en ligne, archivée), règle d'annulation | 1 structure ; plusieurs lieux ; a des créneaux |
| `slot` | début, fin, lieu, places totales, places réservées, prix appliqué | 1 activité, 1 lieu ; a des réservations |
| `booking` | statut (en attente de paiement, confirmée, annulée, remboursée, terminée), nombre de places, montant payé, commission, frais Stripe, origine (app, billetterie partenaire) | 1 profil, 1 créneau ; a des billets ; 1 paiement |
| `ticket` | jeton signé, statut (valide, scanné, annulé), scanné le, scanné par | 1 réservation |
| `payment` / `payout` / `invoice` | identifiants Stripe, montants, statut, date de virement | réservation, structure |
| `promotion` | réduction, créneaux visés, public, début, fin | 1 structure |
| `deal` / `coupon` | coût en points, stock du jour, financeur ; code, statut (actif, utilisé, expiré), date limite | bon plan d'une structure ou d'un sponsor ; coupon d'un profil |
| `points_ledger` | mouvement (+ ou -), motif, référence (scan, coupon, dédommagement) | 1 profil ; le solde = somme des mouvements |
| `review` | recommande (oui ou non), tags, texte, photos (visages floutés), réponse du lieu, statut de modération | 1 billet scanné |
| `group_outing` | sortie liée, organisateur, places, option « entre femmes », statut | a des participants, une conversation |
| `conversation` / `message` | ouverture (48 h avant), fermeture (24 h après), suppression (30 jours après) | 1 sortie Ensemble |
| `report` / `block` | motif, statut d'instruction, décision ; qui bloque qui | profils, messages, avis |
| `notification` | type, canal (push, e-mail, SMS), lu le | 1 profil |
| `audit_log` | acteur, action, cible, date | toutes les actions sensibles |

Le solde de points et les places réservées se recalculent toujours depuis les mouvements et les réservations : on ne modifie jamais un compteur à la main.

### Schéma des données

*Diagram: Tout passe par la réservation : un membre, un créneau, un paiement (schéma des données · 12 tables principales)*

Le cœur du modèle : une structure a des lieux et des activités ; un créneau relie une activité à un lieu ; une réservation relie un profil à un créneau et porte ses billets et son paiement. Ce schéma est relu par Nicolas avant que Claude Code écrive la première migration.

**Tables ajoutées par les documents 03 et 04** (détail dans chacun) : `organization_document`, `terms_acceptance`, `activity_price_history`, `team_invitation`, `venue_message`, `review_reply`, `notification_pref`, `draft` ; côté back-office `admin_task`, `admin_note`, `config_version`, `pending_action`, `scheduled_decision`, `moderation_decision`, `contact_reveal`, `daily_deal_selection`, `support_template`, `support_request` ; côté site Pro (document 05) notify\_me, letter\_of\_intent ; pour la bêta (documents 02, 03, 04 et 06) invite\_code et le réglage beta\_invite\_only ; plus organization.founder\_since et signup\_source ; et la vue `timeline_event`.

## Règles métier

Toutes ces règles s'exécutent côté serveur. Les valeurs chiffrées (commission, délais, points) sont des paramètres modifiables par l'équipe Flano, pas des constantes dans le code.

### Réservation

- Trois parcours : **gratuit** (« J'y vais », billet immédiat), **paiement dans l'app** (carte, Apple Pay, Google Pay), **billetterie partenaire** (redirection avec lien d'affiliation, pas de billet Flano). Validé.
- La place est bloquée pendant le paiement, puis libérée si le paiement n'aboutit pas. Durée de blocage : **10 minutes. Validé**.
- Jamais de surréservation : la vérification des places et la création de la réservation se font dans une seule transaction en base.
- Nombre de places par réservation : **6 au plus, 1 seule en Ensemble. Validé**.
- L'adresse exacte d'une activité s'affiche après la réservation ; celle d'une sortie Ensemble après validation par l'organisateur. Validé.

### Paiement et argent

- Stripe Connect : l'utilisateur paie, Stripe garde les fonds en transit et reverse au lieu ; Flano ne détient jamais l'argent. Validé.
- Commission Flano : **10 %** du prix payé, **7 %** pour les partenaires fondateurs (100 places). Validé.
- Virement au lieu : **2 jours après l'activité**, sur le compte commun de la structure ou le compte du lieu. Validé.
- Flano Pro : **39 € HT par mois et par lieu en ligne** ; un lieu en préparation n'est pas facturé ; résiliable en un clic, effet à la fin du mois. Ouvert seulement quand ses avantages existent (après la V1) ; en V1 tout le monde est en Essentiel et les 6 mois offerts aux fondateurs démarrent à son ouverture. Validé.
- Campagne événement (v2) : dès 17 € HT, prix calculé par zone, durée et options, ou 1,50 € par réservation plafonné au forfait. Validé sur le principe, tarifs à confirmer en bêta.
- Flano facture chaque mois sa commission (TVA 20 %) ; Stripe émet les reçus aux clients. Validé.
- Le lieu fixe toujours ses prix. Validé.

### Annulation et absence

- **Par l'utilisateur :** gratuite jusqu'à 48 h avant, puis selon la règle choisie par le lieu et affichée sur la fiche. **Trois règles au choix du lieu : Souple (gratuite jusqu'à 24 h avant), Standard (48 h, par défaut), Stricte (7 jours) ; après le délai, pas de remboursement. Validé**.
- **Par le lieu :** remboursement automatique et intégral, **sans points en dédommagement. Validé**.
- **Absence sans annuler :** la place reste payée et reversée au lieu ; aucun point. Validé.
- **Place libérée :** proposée à la liste d'attente du créneau ; la première personne a 15 minutes pour réserver (5 si la sortie commence dans moins de 2 h), puis la place passe à la suivante. Validé.

### Scan et billets

- Un billet = un QR code signé par le serveur, à usage unique, lié à un créneau. Un second scan affiche « déjà scanné » avec l'heure du premier. Validé.
- Le scan fonctionne sans réseau et se synchronise dès le retour de la connexion. **Scan accepté de 1 h avant le début à 1 h après la fin du créneau. Validé**.
- Client sans téléphone : l'accueil le retrouve par prénom et initiale dans la liste du jour. Validé.

**Scan hors ligne**

- Le QR contient un jeton signé (Ed25519) : numéro de billet, créneau, heures de validité. Aucune donnée personnelle.
- Avant le service, le téléphone du lieu télécharge la clé publique, la liste des billets du jour et les annulations. Il les rafraîchit dès que le réseau revient.
- Sans réseau, il vérifie la signature, la fenêtre de scan et que le billet n'a pas déjà été scanné sur ce téléphone.
- Les scans sont envoyés au serveur dès le retour du réseau. Si un billet a été scanné sur deux téléphones, le premier scan compte et une alerte remonte au lieu.
- La clé privée ne quitte jamais le serveur.

### Points, niveaux et bons plans

- Points crédités au scan : sortie payante **40 à 150 pts**, sortie gratuite **20 pts au plus**, balade **0 pt**. Formule **: 2 points par euro payé, entre 40 et 150 (20 € = 40 pts, 50 € = 100 pts, 75 € et plus = 150 pts). Validé**.
- Bonus en plus du scan : avis +30, photo publiée +10, sortie éco-responsable +20, sortie de l'onglet Découverte ×1,5, organiser une sortie Ensemble +80, y participer +50, parrainage +100 pour chacun au premier scan du filleul. Montants en configuration. 10 niveaux calculés sur les sorties scannées, les catégories et les quartiers administratifs, avec des points au passage de chaque niveau (+50 à +600) ; détail dans le document de l'app. Validé.
- Les points n'ont aucune valeur monétaire, ne s'achètent pas et ne s'échangent pas contre de l'argent (CGU). Validé.
- 10 bons plans par jour ; un bon plan échangé devient un coupon avec un code et une date limite ; l'accueil le vérifie par son code, le client n'a rien à justifier. Deux types : réduction sur une activité payée dans Flano (coupon appliqué au paiement dans l’app) ou offre sur place (coupon validé à l'accueil). Coût : 150, 300, 600 ou 1 000 points. Créé par le lieu, relu par Flano, qui choisit les 10 du jour. Validé.
- Anti-triche Ensemble : points d'organisateur pour une sortie par semaine au plus, seulement si au moins 2 participants vérifiés scannent sur place ; points divisés par deux au-delà de 2 sorties par mois entre les mêmes personnes ; plafond mensuel ; points des comptes de moins de 30 jours validés après leur 2e sortie. Validé.

### Avis

- Seul un client dont le billet a été scanné peut laisser un avis, une fois par réservation ; demande envoyée le lendemain. Validé.
- Photos modérées automatiquement avant publication, visages floutés sur option. Le lieu peut répondre, pas supprimer. Validé.

### Ensemble

- Réservé aux membres vérifiés ; sortie du catalogue ou lieu public choisi sur la carte, jamais une adresse privée ; 6 personnes au plus, organisateur compris ; conversation ouverte 48 h avant, fermée 24 h après, messages supprimés 30 jours après la fermeture ; aucun message privé hors d'une sortie. Validé.
- Filtres avant envoi : numéros, adresses, comptes de réseaux sociaux, insultes. Signalement en 2 gestes, blocage immédiat, réponse en moins d'1 h (9 h – 2 h). Validé.
- « Je suis bien rentré » et contact à prévenir facultatif. Option « sortie entre femmes » réservée par l'organisatrice. Validé.

### Partenaires

- Structure vérifiée sous 48 h (SIRET ou RNA, justificatifs, Stripe) avant toute publication. Chaque activité est relue par l'équipe Flano avant sa mise en ligne. Validé.
- Un responsable de lieu ne voit que ses lieux. États de la structure : draft, submitted, verified, changes\_requested, rejected ; un lieu suit les états d’une activité. Promotions V1 : dernière minute et prix barré ; le prix de référence d’un prix barré est le prix le plus bas des 30 jours précédents, calculé par le serveur (Code de la consommation). Le lieu peut envoyer un message d’information sans réponse aux inscrits d’un créneau (table venue\_message), 3 par créneau au plus. Validé.

### Échecs de paiement et litiges

- **Carte refusée** pendant le blocage de 10 min : la place reste bloquée, le membre peut réessayer ou changer de carte jusqu'à la fin des 10 min. Ensuite la réservation passe à « expirée ».
- **Double paiement** : empêché par conception, avec une clé d'unicité par réservation envoyée à Stripe. S'il arrive malgré tout, le second paiement est remboursé automatiquement et l'équipe Flano est alertée.
- **Annulation dans les délais** : remboursement intégral. Les frais bancaires sont absorbés par Flano.
- **Remboursement partiel** : fait par le lieu depuis son espace (Propriétaire et Admin ; double authentification redemandée au-delà de 200 € cumulés sur une réservation), plafonné au montant encore remboursable, motif obligatoire, membre prévenu par e-mail. Les points ne changent pas.
- **Contestation bancaire** : Flano répond avec les preuves (billet, scan, conditions acceptées). Si elle est perdue, le montant et les frais sont à la charge du lieu quand l'activité n'a pas eu lieu (pas de scan ou annulation par le lieu), et à la charge de Flano sinon. Les points de la réservation sont retirés.
- **Remboursement après virement au lieu** : déduit du virement suivant. Un solde négatif est possible ; il est affiché au lieu et jamais prélevé sans prévenir.

### Dates, argent et factures

- **Dates** stockées en heure universelle (`timestamptz`), affichées à l'heure de Paris. Un créneau est saisi en heure de Paris, ce qui gère le changement d'heure.
- **Montants** en centimes entiers, jamais en nombres à virgule. La commission est calculée par réservation et arrondie au centime le plus proche.
- **Prix** affichés TTC aux membres.
- **TVA** : Flano est soumise à la TVA dès le départ. Commission de 10 % HT plus 20 % de TVA, facturée chaque mois au lieu.
- **Facture du membre** : émise par Flano au nom du lieu, grâce au mandat de facturation accepté à l'inscription du lieu. Numérotation continue par lieu et par année (code du lieu-2027-00001), sans trou ni réutilisation. Un remboursement produit un avoir, jamais une modification.
- **Factures de commission** : série propre à Flano (FLANO-2027-000001).
- **Lieux non soumis à la TVA** (associations, micro-entreprises) : acceptés en V1. Prix sans TVA et mention légale adaptée, choisie à l'inscription. Le statut TVA est un champ obligatoire de la structure. Chaque activité d’une structure assujettie porte son taux de TVA (20 %, 10 %, 5,5 % ou 2,1 %), choisi par le lieu et repris sur la facture du client. La commission reste soumise à la TVA.
- Une facture émise ne change plus jamais. Les PDF sont conservés 10 ans.

### Recommandation « Pour toi » (v1)

- **Score** = goûts 40 % + distance 25 % + moment 20 % + budget 15 %, chaque critère ramené entre 0 et 1.
- **Goûts** : par catégorie, « non » vaut −1, « oui » +1, « coup de cœur » +3, puis ramené entre 0 et 1.
- **Distance** : 1 à moins de 500 m, 0 au-delà du rayon choisi, entre les deux une baisse régulière.
- **Moment** : 1 si le créneau tombe dans le moment choisi, 0,5 s'il est juste à côté, 0 sinon.
- **Budget** : 1 dans le budget, 0 au-delà d'une fois et demie le budget.
- Les poids sont rangés dans la configuration : on les règle sans toucher au code.
- **Jamais d'écran vide** : s'il y a moins de 3 résultats, l'app élargit dans l'ordre la distance, puis l'horaire, puis le budget, avec « Rien pile dans tes critères, voici le plus proche ». L'accessibilité n'est jamais assouplie.

### Listes fermées

- Catégories, tags, critères d'accessibilité et moments sont définis une seule fois dans `packages/shared` et utilisés partout : app, espace partenaire, back-office.
- Seul `flano_admin` peut en ajouter, par une migration. Les listes exactes sont fixées dans le document de l'app.

## États et transitions

Chaque objet a peu d'états, et une seule porte d'entrée pour les changer.

- **Réservation** : `pending_payment` (10 min) → `confirmed` → `checked_in`, ou `cancelled_by_member`, `cancelled_by_venue`, `no_show`, `expired`. Une réservation gratuite passe directement à `confirmed`.
- **Paiement** : `requires_payment` → `succeeded` ou `failed`. Un paiement réussi peut devenir `refunded`, `partially_refunded` ou `disputed`, puis `dispute_won` ou `dispute_lost`.
- **Activité** : `draft` → `in_review` → `published` ↔ `paused` → `archived`. Un refus renvoie à `draft` avec un motif.
- **Créneau** : `open` ou `cancelled`. « Complet » et « passé » sont calculés, jamais stockés.
- **Coupon** : `issued` → `used`, `expired` ou `cancelled`. Chaque coupon a une date de péremption (`expires_at`), affichée sur le coupon. Le lieu la choisit dans son bon plan : 30 jours par défaut, entre 7 et 90 jours. Un rappel part 3 jours avant ; à la date, le coupon passe seul à `expired` et n'est plus accepté au scan.

**Règles**

1. Seul le serveur change un état, avec une fonction par transition. Aucune écriture directe depuis l'app ou l'espace.
2. La base refuse toute transition qui n'est pas dans cette liste.
3. Chaque changement est enregistré dans un historique : qui, quand, ancien état, nouvel état, motif.
4. Pour l'argent, Stripe fait foi. Ses notifications sont vérifiées par signature et traitées une seule fois, même si elles arrivent deux fois.
5. Les tâches automatiques (expiration des 10 min, absents après le créneau) sont rejouables sans effet double.

## Notifications et e-mails

Chaque message a un déclencheur, un canal et un réglage pour le couper, sauf les messages obligatoires (reçu, annulation, sécurité). Heures calmes par défaut de 22 h à 8 h, sauf urgence.

| Message | Destinataire | Déclencheur | Canal | Coupable |
| --- | --- | --- | --- | --- |
| Confirmation et billet | Client | Réservation confirmée | Push + e-mail | Non |
| Rappel | Client | Veille de la sortie, 18 h | Push | Oui |
| Annulation et remboursement | Client | Annulation par le lieu ou le client | Push + e-mail | Non |
| Place libérée | Client en liste d'attente | Une place se libère | Push | Oui |
| Demande d'avis | Client | Lendemain du scan, 11 h | Push | Oui |
| Ouverture et rappels Ensemble | Participants | 48 h avant, puis 2 h avant | Push | Oui |
| « Bien rentré ? » | Participant Ensemble | 2 h après la fin | Push ; alerte au contact **1 h sans réponse** | Non |
| Nouvelle réservation | Équipe du lieu | Chaque réservation | Espace, e-mail ou SMS | Oui, par personne et par lieu |
| Annulation client | Équipe du lieu | Annulation | Espace + e-mail | Oui |
| Nouvel avis | Équipe du lieu | Avis publié | Espace + e-mail | Oui |
| Virement envoyé, facture | Propriétaire, Finance | Virement, début de mois | E-mail | Non |
| Activité validée ou refusée | Structure | Décision de l'équipe Flano | Espace + e-mail | Non |
| Connexion depuis un nouvel appareil | Tous | Nouvel appareil | E-mail | Non |
| Message d’information du lieu | Inscrits d’un créneau | Le lieu l’envoie (3 par créneau) | Push + e-mail, encart sur le billet | Non |
| Coupon bientôt expiré | Client | 3 jours avant la date limite | Push | Oui |
| Réponse du support | Membre ou pro | Réponse de l’équipe Flano | E-mail | Non |
| Compte Stripe à compléter ou restreint | Propriétaire | Webhook Stripe, 7 jours avant l’échéance | Espace + e-mail | Non |
| Créneau peu rempli | Équipe du lieu | 48 h avant, moins de 50 % | Espace + e-mail | Oui |
| Signalement urgent | Astreinte Flano | report.created (Ensemble), de 9 h à 2 h | Push + SMS | Non |
| Récap du matin | Équipe Flano | Chaque jour à 9 h | E-mail + notification | Oui |

Les textes suivent le ton Flano (tu pour les habitants, vous pour les pros) et sont stockés dans des fichiers de traduction, jamais écrits en dur dans le code.

## Sécurité, données personnelles et RGPD

Règle de base : ne stocker que le strict nécessaire, et ne jamais faire confiance au téléphone. Ces règles sont des exigences pour Claude Code, vérifiées à chaque revue.

### Règles de code non négociables

1. **Accès ligne par ligne activé sur toutes les tables dès leur création** (Row Level Security), avec une règle écrite par rôle. Une table sans règle est refusée en revue.
2. **Aucune clé secrète dans l'app ni dans le site** : seulement la clé publique. Les clés secrètes (Stripe, Supabase service, Brevo, Claude) vivent côté serveur, dans des variables d'environnement.
3. **Tout ce qui touche l'argent, les points, les places et les droits s'exécute côté serveur** (fonctions sécurisées), jamais dans l'app.
4. **Toute entrée est validée côté serveur** (types, longueurs, formats) avec un schéma partagé.
5. **Webhooks Stripe vérifiés par signature**, traités une seule fois (clé d'idempotence).
6. **Limitation du nombre de requêtes** par utilisateur et par adresse IP sur la connexion, la réservation, les messages et la recherche.
7. **Billets QR signés** (signature serveur, expiration, usage unique).
8. **Journal des actions sensibles** (`audit_log`) : connexions pro, changements de rôle, remboursements, exclusions.
9. **Dépendances vérifiées** automatiquement sur GitHub (secrets, failles connues, analyse du code) ; aucune fusion si une alerte critique est ouverte.
10. **Double authentification obligatoire** pour l'équipe Flano et tous les comptes d'administration (Stripe, Supabase, Apple, Google, GitHub).

### Données sensibles

| Donnée | Traitement |
| --- | --- |
| Adresse de domicile | Coordonnées arrondies (\~200 m) pour les distances ; adresse exacte chiffrée, jamais montrée |
| Date de naissance | Seulement l'année et le statut majeur après contrôle |
| Préférence LGBTQIA+ (Ensemble) | Facultative, consentement séparé, chiffrée, jamais visible ni utilisée pour la publicité |
| Pièce d'identité et selfie | Traités par le prestataire ; Flano garde seulement « vérifié » et la date |
| Carte bancaire | Jamais sur les serveurs Flano : saisie dans le module Stripe |
| Coordonnées des clients | Jamais visibles des lieux : prénom et initiale seulement |
| Messages Ensemble | Supprimés 30 jours après la fermeture, sauf signalement en cours |

### Obligations

Hébergement dans l'Union européenne (Supabase région Paris au départ) ; analyse d'impact (AIPD) avant la bêta ; contrats de sous-traitance signés avec chaque prestataire ; page « Tes données » avec export et suppression du compte dans l'app ; consentement aux traceurs ; bouton de signalement et motif de chaque retrait (règlement européen sur les services numériques) ; aucune vente de données personnelles, écrit dans les CGU. Deux contrôles par un spécialiste indépendant : audit de sécurité avant tout paiement réel, puis test d'intrusion avant d’ouvrir Ensemble et avant le lancement public (document 06) ; entre les deux, revue de chaque fusion par une 2e session Claude.

### Conservation et suppression de compte

- **Réservations à venir** : avant de supprimer son compte, le membre les voit. Il les annule (règles normales) ou attend qu'elles passent ; la suppression n'est possible qu'ensuite.
- **Effacement** : profil et données personnelles effacés à la confirmation ; les sauvegardes sont purgées sous 30 jours.
- **Avis** : gardés, signés « Membre Flano », sans photo de profil.
- **Pièces comptables** (paiements, factures, avoirs) : conservées 10 ans, rattachées à un identifiant anonyme.
- **Comptes inactifs** : supprimés après 3 ans sans connexion, avec un e-mail d'avertissement un mois avant.
- **Messages Ensemble** : supprimés 30 jours après la sortie ; gardés 1 an seulement s'ils ont été signalés.
- **Vérification d'identité** : Flano garde seulement le résultat et sa date ; les documents restent chez Stripe.
- **Journaux techniques** : 12 mois.
- **Lieu qui quitte Flano** : activités archivées, factures conservées 10 ans, accès de l'équipe retirés.

## Référentiel commun

La seule liste des valeurs et des événements. Les documents 02 à 04 y renvoient ; en cas d’écart, ce tableau fait foi. Les paramètres vivent en configuration versionnée (back-office, Réglages), jamais en dur dans le code.

### Paramètres

| Domaine | Paramètre | Valeur V1 |
| --- | --- | --- |
| Argent | Commission | 10 % HT, 7 % HT pour les fondateurs, plus 20 % de TVA |
| Argent | Versement au lieu | 2 jours après la fin du créneau |
| Argent | Flano Pro | 39 € HT par mois et par lieu, ouvert après la V1 |
| Argent | Double authentification pour un remboursement du lieu | au-delà de 200 € cumulés sur une réservation |
| Argent | Quatre yeux pour un remboursement payé par Flano | au-delà de 100 € ; tant que Nicolas est seul : attente 1 h et confirmation par e-mail |
| Réservation | Blocage d’une place pendant le paiement | 10 minutes |
| Réservation | Places par réservation | 6, 1 en Ensemble |
| Réservation | Liste d’attente | 15 minutes, 5 si le créneau commence dans moins de 2 h |
| Réservation | Fenêtre de scan | 1 h avant le début à 1 h après la fin |
| Réservation | Règles d’annulation | Souple 24 h, Standard 48 h (défaut), Stricte 7 jours |
| Points | Sortie payante | 2 par euro, entre 40 et 150 ; gratuite 20 au plus ; balade 0 |
| Points | Bonus | avis +30, photo +10, éco +20, Découverte ×1,5, organiser Ensemble +80, participer +50, parrainage +100 |
| Bons plans | Nombre par jour, coûts, validité | 10 ; 150, 300, 600 ou 1 000 points ; 30 jours par défaut, de 7 à 90 |
| Promotions | Types, réductions | Dernière minute et prix barré ; −10, −20 ou −30 % ; prix de référence = plus bas des 30 jours |
| Lieux | Limites | 20 lieux, 50 membres d’équipe, 200 activités, 3 promos et 5 bons plans par lieu (document 03) |
| Lieux | Relecture | 48 h ouvrées affichées |
| Ensemble | Taille, conversation | 6 personnes ; ouverte 48 h avant, fermée 24 h après, messages supprimés 30 jours après |
| Sécurité | Signalement Ensemble | 1 h de 9 h à 2 h ; pause automatique du compte sans prise en charge en 30 min |
| Sécurité | « Bien rentré ? » | 2 h après la fin ; contact prévenu après 1 h sans réponse |
| Notifications | Heures calmes | 22 h – 8 h, sauf urgence |

### Événements

Chaque changement d’état publie un événement (table d’événements, traitée une seule fois par chaque abonné). Ils déclenchent les notifications, les tâches du back-office et les statistiques.

| Événement | Émis quand | Abonnés |
| --- | --- | --- |
| `organization.submitted`, `.verified`, `.rejected` | Structure envoyée, décidée | File du back-office, e-mail au pro |
| `venue.submitted`, `activity.submitted`, `deal.submitted` | Envoi en relecture | File du back-office |
| `activity.published`, `.changes_requested`, `.rejected` | Décision de relecture | Recommandation, e-mail au pro |
| `booking.confirmed`, `.cancelled_by_member`, `.cancelled_by_venue` | Réservation | Billet, e-mails, notifications du lieu, statistiques, liste d’attente |
| `booking.checked_in`, `booking.no_show` | Scan, fin du créneau + 1 h | Points, demande d’avis, statistiques |
| `payment.succeeded`, `.failed`, `.refunded` | Webhook Stripe | Réservation, facture ou avoir |
| `dispute.created`, `.closed` | Webhook Stripe | File du back-office (Argent) |
| `payout.paid`, `.failed` ; `account.restricted` | Webhook Stripe | Espace partenaire, file du back-office |
| `review.created`, `photo.flagged`, `report.created` | Avis, Sightengine, signalement | Lieu, file de modération, astreinte |
| `safety.alert_sent` | « Bien rentré ? » sans réponse | Contact, file du back-office (critique) |
| `support.requested` | Formulaire « Contacter Flano » | File du back-office |
| `slot.low_fill` | 48 h avant, moins de 50 % | Alerte promo au lieu |
| `loi.signed, pro.signed_up` | Lettre d’intention, inscription sur le site Pro | File du back-office, statistiques du parcours (document 05) |

## Conformité légale : suivi

| Obligation | Où dans le produit | Validé par |
| --- | --- | --- |
| RGPD : registre, analyse d’impact, contrats de sous-traitance | Socle, Données sensibles ; page « Tes données » | Avocat : non |
| RGPD : minimisation, coordonnées masquées aux lieux | Socle ; documents 03 et 04 | Avocat : non |
| Services numériques : signalement, motif de chaque retrait, contestation, rapport annuel | Documents 02 et 04 (modération) | Avocat : non |
| Procédure « Situation grave » | Document 04 | Avocat : non |
| Prix barré : plus bas des 30 jours | Documents 02 et 03 | Avocat : non |
| Mandat de facturation au nom des lieux, numérotation continue, avoirs | Socle, Dates, argent et factures ; document 03 | Expert-comptable : non |
| TVA de Flano, taux par activité, mentions sans TVA | Socle ; document 03 | Expert-comptable : non |
| CGU, CGV partenaires, confidentialité, mentions légales | Site Pro, app | Avocat : non |
| Consentement aux traceurs | App, sites | Avocat : non |
| Majorité (18 ans) et contrôle d’identité pour Ensemble | Document 02 | Avocat : non |

La colonne « Validé par » passe à « oui, date » après chaque relecture. Aucun lancement public tant qu’une ligne reste à « non ».

## Qualité et pannes

### Seuils vérifiés automatiquement

| Mesure | Seuil |
| --- | --- |
| Affichage d’un écran (app et web) | moins de 2 s en 4G |
| Réponse du serveur | moins de 0,5 s dans 95 % des cas |
| Score d’accessibilité (Lighthouse, pages web clés) | 90 au moins |
| Failles graves ou critiques, secrets dans le code | zéro |
| Erreurs serveur | moins de 1 % sur une heure (alerte à 5 %) |

Une demande de fusion qui fait passer un seuil au rouge n’est pas fusionnée.

### Modes dégradés

| Service en panne | Ce que fait le produit |
| --- | --- |
| Stripe | Réservations gratuites et billetterie continuent ; le paiement affiche « Momentanément indisponible, réessaie dans quelques minutes » ; aucune place n’est bloquée. Les webhooks manqués sont rejoués au retour |
| Brevo (e-mails, SMS) | Envois mis en file et rejoués ; les billets restent dans l’app |
| Mapbox | Liste seule, sans carte ; distances toujours calculées |
| Sightengine | Photos en attente de modération, publiées après analyse |
| Notifications push | E-mail de secours pour les messages obligatoires |
| API Adresse ou registre des entreprises | Saisie acceptée, vérification refaite plus tard et signalée au back-office |

Un bandeau sobre informe l’utilisateur quand une fonction est touchée ; la page d’état du back-office l’affiche en rouge.

### E-mails qui arrivent

Tous les e-mails de Flano (app, espace, site Pro, back-office) partent de `flano.app` via Brevo, avec un domaine authentifié : **SPF**, **DKIM** (clé fournie par Brevo) et **DMARC** (d’abord en observation `p=none` avec rapports, puis `p=quarantine` après 30 jours sans anomalie). Deux adresses d’envoi : `bonjour@flano.app` pour les e-mails de service, `nouveautes@flano.app` pour les envois marketing (séparés pour qu’un souci sur l’un ne bloque pas l’autre). Réglage à faire une fois, dès l’achat du domaine. Test : chaque modèle d’e-mail obtient au moins 9/10 sur un outil de test de délivrabilité avant la bêta.

## Charte, composants et ton d'écriture

La référence visuelle est le guide d'identité sur le Drive et la maquette ; ces valeurs deviennent des variables de thème (design tokens), jamais des couleurs écrites en dur dans les écrans.

| Token | Clair | Sombre | Usage |
| --- | --- | --- | --- |
| `bg` | #F6F5F1 | #121215 | Fond des écrans |
| `surface` | #FFFFFF | #1D1D23 | Cartes, feuilles |
| `ink` | #16161A | #F2F1EC | Texte principal |
| `ink-muted` | #5E5E66 | #A3A3AD | Texte secondaire |
| `line` | #E4E2DB | #33333B | Bordures, séparateurs |
| `accent` | #FF5B2E | #FF5B2E | Boutons principaux, points, éléments forts |
| `accent-text` | #C23A14 | #FF8F66 | Petits textes orange (contraste suffisant) |
| `accent-soft` | #FFD9CC | #3D261E | Onglet actif, fonds doux |
| `success` | #3FB58A | #3FB58A | Validation, places disponibles |

- **Polices :** Bricolage Grotesque (titres et logo, graisse 800) ; Figtree (texte, 400 à 800). Fichiers hébergés avec l'app, pas de chargement externe.
- **Formes :** cartes arrondies 20 à 28 px, boutons 18 px, champs 14 px ; zones tactiles de 44 px minimum.
- **Signature :** le ticket à deux encoches rondes, sur les coupons et les billets seulement ; les cartes de sortie restent lisses. Écrans vides illustrés autour du ticket.
- **Barre d'onglets :** icône active remplie de pêche (`accent-soft`), trait et texte `ink` en gras ; inactives en `ink-muted`.
- **Photos :** réelles et lumineuses, sans filtre.
- **Mode sombre :** sur tous les écrans sauf Bienvenue, toujours clair.
- **Accessibilité :** contraste AA minimum, tailles de texte réglables, lecteur d'écran (libellés sur chaque bouton icône), animations réduites si le téléphone le demande.
- **Ton :** tu pour les habitants, vous pour les pros ; phrases courtes, verbes d'action ; des chiffres plutôt que des adjectifs ; au plus un clin d'œil par écran, jamais sur le paiement ni la sécurité.

## Architecture technique et règles de code

Un seul dépôt, un seul langage (TypeScript), un seul back-end : c'est ce qui rend Claude Code le plus fiable et le code le plus facile à faire relire.

| Brique | Choix | Statut |
| --- | --- | --- |
| Organisation du code | Un dépôt unique (monorepo) : `apps/mobile`, `apps/web` (espace partenaire, site Flano Pro, back-office), `packages/shared` (types, schémas de validation, règles métier, textes, design tokens) | Validé |
| App mobile | Expo (React Native), TypeScript | Validé |
| Web | Next.js, TypeScript | Validé |
| Base, comptes, fichiers, temps réel | Supabase, région Paris : PostgreSQL + PostGIS, Auth (e-mail, Apple, Google), Storage, Realtime, Edge Functions | Validé |
| Paiement | Stripe Connect (comptes Express), Apple Pay, Google Pay | Validé |
| Hébergement du web | Vercel, région Paris | Validé |

**Tests** : Vitest pour la logique et les règles d’accès (avec une base Supabase locale), **Playwright** pour les parcours web (espace partenaire, back-office, sites), **Maestro** pour les parcours de l’app mobile. Tous lancés par l’intégration continue à chaque envoi de code ; aucune fusion avec un test rouge (document 06).

### Règles pour Claude Code

1. **TypeScript strict** partout ; aucun `any` sans commentaire qui le justifie.
2. **Schémas de validation partagés** (Zod) : une seule définition par objet, utilisée par l'app, le web et le serveur.
3. **Base de données par migrations SQL versionnées** dans le dépôt ; jamais de modification à la main en production. Chaque migration inclut ses règles d'accès.
4. **Règles métier dans `packages/shared`**, testées une par une (points, commission, annulation, places) ; l'interface ne fait que les appeler.
5. **Tests :** tests unitaires sur chaque règle métier, tests des règles d'accès par rôle, et un parcours de bout en bout pour réserver, payer, scanner. Un changement qui casse un test n'est pas fusionné.
6. **Trois environnements :** local, pré-production, production, avec des clés séparées ; Stripe en mode test hors production.
7. **Petites modifications :** une fonctionnalité par branche et par demande de fusion, décrite en français, relue avant fusion.
8. **Textes dans des fichiers de traduction** (français d'abord), dates et montants formatés selon la ville.
9. **Pas de nouvelle dépendance sans raison écrite** dans la demande de fusion.
10. **Le prototype actuel ne sert que de référence visuelle** : son code n'est pas réutilisé.

### Debrief pédagogique après chaque tâche

Nicolas apprend en même temps que le code avance. À la fin de chaque tâche, Claude Code écrit un debrief en français simple, dans la conversation et ajouté au fichier `docs/journal.md` (le plus récent en haut) :

1. **Ce qui a été fait**, en 3 à 5 phrases, sans jargon.
2. **Pourquoi ce choix**, et l'alternative écartée.
3. **Fichiers touchés**, avec une ligne sur le rôle de chacun.
4. **Comment le vérifier soi-même** : l'écran à ouvrir ou la commande à lancer, et ce qu'on doit voir.
5. **La notion à retenir** : un concept expliqué en quelques lignes avec un exemple tiré de Flano (une migration, une règle d'accès, un webhook…).
6. **Points de vigilance** : ce qui reste fragile, à tester ou à faire relire.
7. **Services à brancher** pour la suite, s'il y en a.

Avant une tâche importante (base de données, paiement, droits d'accès), Claude Code présente d'abord son plan et attend la validation de Nicolas avant d'écrire le code.

### Définition de « terminé »

Une tâche n'est terminée que si tout ceci est vrai :

1. Un test par règle métier et par règle d'accès touchée, et les parcours réserver, payer, scanner, annuler passent de bout en bout.
2. Toute nouvelle table a ses règles d'accès par rôle, écrites et testées.
3. Les scanners de sécurité ne signalent aucune faille grave ou critique ni aucun secret. Sinon, la fusion est bloquée.
4. Le debrief est écrit dans `docs/journal.md`.
5. Nicolas a lu le debrief et approuvé la demande de fusion sur GitHub. Aucune fusion automatique.
6. Le socle est mis à jour si une règle a changé.

**Mise en production** : déclenchée par Nicolas, après vérification en pré-production.

**Données de test** : fausses données générées par Claude Code pour les tests automatiques, jamais de vraies personnes. Nicolas teste lui-même à la main en pré-production ; on ajuste au fil de l'eau.

### Services externes : un adaptateur par service

- Chaque service tiers (Brevo, Mapbox, Stripe Identity, Expo Push, PostHog, Sentry, OpenAgenda) est appelé uniquement à travers une interface définie dans `packages/shared` : envoyer un e-mail, afficher une carte, vérifier une identité…
- Chaque interface a deux versions : la vraie, et une version factice qui écrit dans les journaux sans rien envoyer. La version factice sert en local, dans les tests, et tant que le service n'est pas branché.
- Le choix se fait par variable d'environnement. Brancher un service = ajouter ses clés et changer la variable, sans toucher au reste du code.
- Pour démarrer, seuls GitHub, Supabase et Stripe en mode test sont réels.
- Aucun appel à un service tiers depuis l'app : tout passe par le serveur, qui seul détient les clés.

### Surveillance et sauvegardes

- **Plantages et erreurs** : remontés dans Sentry (version factice tant qu'il n'est pas branché), sans donnée personnelle dans les messages.
- **Alertes à Nicolas** par e-mail : une notification Stripe rejetée ou en échec, un paiement resté en attente plus de 15 minutes, un virement aux lieux en échec, plus de 5 % d'erreurs sur une heure.
- **Sauvegardes** : quotidiennes, gardées 30 jours, dans la région de Paris. Objectif : perdre au plus 24 h de données et tout remettre en route en moins de 4 h.
- **Test de restauration** : un avant la bêta, puis un par trimestre, consigné dans `docs/journal.md`.
- **Page d'état** du back-office : dernière sauvegarde, dernière notification Stripe reçue, tâches automatiques en retard.

### Images

- Stockées dans Supabase Storage. Photos d'activité et de lieu publiques ; photos d'avis publiques seulement après modération ; documents des lieux privés.
- À l'envoi : formats acceptés JPEG, PNG, HEIC et WebP, 10 Mo au plus. Le serveur vérifie le vrai type du fichier, pas seulement son nom.
- Le serveur supprime les métadonnées (position GPS, appareil) et convertit en WebP.
- Trois tailles produites : 320 px (vignette), 800 px (carte), 1 600 px (plein écran). L'original n'est pas conservé.
- Limites : 10 photos par activité, 3 par avis.
- Une photo supprimée disparaît aussi de toutes ses tailles.

## Services externes, connecteurs et API à prévoir

Ce que Nicolas doit créer ou brancher en parallèle, dans l'ordre où Claude Code en aura besoin. Chaque compte est au nom de la société dès qu'elle existe, avec double authentification. Les clés ne sont jamais collées dans une conversation : elles vont dans les variables d'environnement.

**Pour démarrer avec Claude Code (avant la phase 2, février 2027)**

| Service | Sert à | À faire | Coût de départ |
| --- | --- | --- | --- |
| GitHub | Le dépôt du code, les revues, les scanners de sécurité | Créer un dépôt privé `flano-app` (distinct du site de présentation) ; brancher le connecteur GitHub dans Claude | Gratuit |
| Supabase | Base, comptes, fichiers, temps réel | Créer deux projets région Paris (pré-production, production) ; brancher le serveur MCP Supabase dans Claude Code, en lecture seule sur la production | Gratuit, puis \~25 $/mois |
| Stripe | Paiement et reversements | Créer le compte, activer Connect en mode test ; serveur MCP Stripe en mode test seulement | Par transaction |
| Expo (EAS) | Construire et publier l'app | Créer le compte | Gratuit au début |
| Apple Developer, Google Play Console | Publier l'app | Comptes d'entreprise (nécessitent le numéro D-U-N-S chez Apple) | \~99 $/an et \~25 $ une fois |

**Avant la bêta (mai 2027)**

| Service | Sert à | Choix |
| --- | --- | --- |
| Vérification d'identité | Accès à Ensemble | Stripe Identity (validé) |
| Brevo | E-mails et SMS transactionnels | Validé |
| Expo Push + Firebase Cloud Messaging | Notifications | Validé |
| Mapbox | Cartes | Validé |
| API Adresse (État) | Adresses et géocodage | Validé, gratuit, sans compte |
| Météo-France (après la V1) | Météo | Validé |
| OpenAgenda et « Que faire à Paris » | Catalogue de départ | Validé |
| PostHog (Europe) | Mesure d'audience | Validé |
| Sentry | Suivi des plantages, avec serveur MCP pour que Claude Code lise les erreurs | Validé |

**Ajouts du 16 décembre** (document de l'app) : Sightengine pour la modération automatique des photos ; API Adresse de l'État pour le géocodage (gratuite, sans compte) ; Mapbox limité à l'affichage des cartes ; App Attest et Play Integrity contre les robots. Météo et billets Wallet après la V1.

**Plus tard :** API Claude (Anthropic) pour l'assistante Lou, après la bêta ; Google Agenda, Microsoft Graph (Outlook) et iCal pour la synchronisation d'agenda ; export comptable (Pennylane) ; puis les intégrations de la page Outils connectés selon les votes des pros.

## Questions ouvertes et décisions

Les onze points ouverts sont tranchés (16 décembre 2026) ; chaque décision est reportée dans sa section.

| N° | Question | Recommandation | Décision |
| --- | --- | --- | --- |
| Q1 | Formule des points d'une sortie payante | 2 points par euro payé, entre 40 et 150 (20 € = 40 pts, 50 € = 100 pts, 75 € et plus = 150 pts) | Validée |
| Q2 | Contrôle de l'âge (18 ans et plus) | Déclaration à l'inscription ; vérification réelle seulement pour Ensemble, avec la pièce d'identité | Validée |
| Q3 | Durée de blocage d'une place pendant le paiement | 10 minutes | Validée |
| Q4 | Places par réservation | 6 au plus ; 1 seule en Ensemble | Validée |
| Q5 | Règles d'annulation au choix du lieu | Trois règles : Souple (gratuite jusqu'à 24 h avant), Standard (48 h, par défaut), Stricte (7 jours) ; après le délai, pas de remboursement | Validée |
| Q6 | Points offerts quand le lieu annule | 50 points | Aucun point : seulement le remboursement intégral |
| Q7 | Fenêtre de scan acceptée | De 1 h avant le début à 1 h après la fin du créneau | Validée |
| Q8 | Délai avant d'alerter le contact (« Bien rentré ? ») | 1 h sans réponse après la question | Validée |
| Q9 | Un seul dépôt pour l'app et le web | Oui : un seul dépôt avec un dossier partagé | Validée |
| Q10 | Hébergement du web | Vercel, région Paris, pour la simplicité (les données restent chez Supabase) ; Scaleway si l'on veut tout chez un hébergeur français | Validée |
| Q11 | Prestataire de vérification d'identité | Stripe Identity : même fournisseur que le paiement, un contrat de moins | Validée |
