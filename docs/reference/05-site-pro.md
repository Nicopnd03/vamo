# Flano · 05 · Document du site Flano Pro, page par page

Dec 17, 2026 · @Nico

## Historique des changements

| Date | Sections | Ce qui change pour le code |
| --- | --- | --- |
| 17 déc. 2026 (cohérence) | Accueil, Écarts | Statistiques détaillées présentées comme incluses au lancement ; météo retirée des textes V1 |
| 17 déc. 2026 (relecture) | Pages, Inscription, Contenu, Tests, Décisions | Exemple recalculé pour la V1, calcul « Ce que vous recevez », /tarifs redirige, vidéo du scan, pages de service (fondateurs, 404, maintenance, arrêter Flano), rédaction par Claude, SPF/DKIM/DMARC, page membres flano.app |
| 17 déc. 2026 | Tout le document | Première version, 15 décisions prises |

## Mode d’emploi

Ce document décrit la **V1 du site public Flano Pro** : les pages que voit une structure avant d’avoir un compte, et le passage vers l’espace partenaire. Il se lit avec :

- **01 · Socle** : règles communes, sécurité, référentiel des paramètres, conformité légale. En cas d’écart, le socle fait foi.
- **03 · Espace partenaire** : tout ce qui se passe après « Créer mon espace » (les 4 étapes d’inscription, la vérification, l’espace).
- **04 · Back-office** : où arrivent les demandes de contact et où Flano valide les structures.

**Référence visuelle** : le site Pro du prototype (dossier `site/pro` du dépôt GitHub). Il montre la version finale telle que Nicolas la voit et ne sera pas modifié pour suivre ce document. Quand les deux diffèrent sur un point, la V1 suit ce document. Les écarts sont listés dans « Les pages, une par une ».

**Ton** : français, vouvoiement (le site parle à des professionnels), phrases courtes, aucun jargon technique. Chaque chiffre affiché est soit réel, soit étiqueté comme exemple.

## Rôle du site et parcours d’un lieu

Le site Pro a un seul but : **qu’une structure parisienne comprenne Flano en 30 secondes et crée son espace**. Tout le reste (aide, tarifs, pages par type de lieu) sert ce but.

**Architecture.** Le site et l’espace partenaire sont **une seule application Next.js** sur `pro.flano.app` : les pages publiques sont générées à l’avance (rapides, bien référencées), l’espace est derrière la connexion. Une seule connexion, un seul déploiement, les mêmes composants que l’espace.

**Et `flano.app` ?** L’adresse sans « pro » est la page des membres : elle présente l’app aux habitants, donne les liens App Store et Google Play, les CGU et un lien « Vous êtes un lieu ? » vers `pro.flano.app`. Elle est décrite dans le document 02. Le site Pro renvoie vers elle par « Vous cherchez une sortie ? » dans le pied de page.

| Étape | Où | Ce qui se passe | Mesuré |
| --- | --- | --- | --- |
| 1. Découvre | Google, page par type de lieu, bouche-à-oreille, prospection | Arrive sur l’accueil ou une page « Ateliers créatifs » | Visite, source |
| 2. Comprend | Accueil : concept, exemple, outils, tarifs | Voit ce qu’il gagne, ce que ça coûte (0 € pour publier) | Lecture des tarifs |
| 3. Essaie | « Voir la démo » | Parcourt l’espace Terre & Fil en lecture seule | Ouverture de la démo |
| 4. Hésite | FAQ, Aide, formulaire de contact, rendez-vous de 20 min | Pose sa question ; la demande arrive dans la file du back-office | Contact envoyé |
| 5. S’inscrit | « Créer mon espace » | E-mail + mot de passe ou lien magique, puis les 4 étapes du document 03 | Inscription commencée, terminée |
| 6. Est vérifié | Back-office | Validation sous 48 h ouvrées ; rappels si l’inscription est abandonnée | Structure validée |
| 7. Publie | Espace partenaire | Fiche du lieu, première activité, premiers créneaux | Premier créneau publié |

L’indicateur principal du site : **la part des visiteurs qui publient un premier créneau sous 14 jours**. Le back-office (Pilotage) le montre avec les étapes ci-dessus, pour voir où les lieux décrochent.

## Les pages, une par une

| Adresse | Page | Rôle |
| --- | --- | --- |
| `/` | Accueil | Comprendre et s’inscrire |
| `/lieux/[type]` | 8 pages par type de lieu | Être trouvé sur Google |
| `/tarifs` | Tarifs | Ce que ça coûte (aussi une section de l’accueil) |
| `/aide`, `/aide/[article]` | Aide | Répondre avant et après l’inscription |
| `/contact` | Contact | Formulaire et rendez-vous |
| `/demo` | Démo | Espace Terre & Fil en lecture seule |
| `/inscription`, `/connexion` | Compte | Entrée de l’espace (document 03) |
| `/mentions-legales`, `/cgv`, `/confidentialite`, `/cookies` | Légal | Textes validés par l’avocat |

### Accueil `/`

Dans l’ordre, comme le prototype : en-tête (logo, Le concept, Exemple, Vos outils, Tarifs, Questions, Se connecter, bouton « Créer mon espace »), grand titre « Remplissez vos créneaux avec les Parisiens qui vous cherchent », aperçu de l’espace, concept en 3 étapes, types de lieux (chacun mène à sa page), exemple Terre & Fil, gages de confiance, inscription en 4 étapes, outils en 5 onglets, tarifs, FAQ, pied de page.

- **Bouton principal** : « Créer mon espace » (avant l’ouverture : « Signer la lettre d’intention »). Bouton secondaire : « Voir la démo ».
- **Compteur fondateurs** : « Encore N places de partenaires fondateurs », calculé par le serveur (100 moins les structures validées avec le statut fondateur), mis en cache 10 min. À 0, le bloc disparaît et l’offre fondateur est retirée des tarifs.
- **Exemple Terre & Fil** : gardé, **recalculé pour la V1** : offre Essentiel seule, sans abonnement, commission fondateur 7 % HT + TVA. Pour 910 € de ventes par mois : 63,70 € de commission HT + 12,74 € de TVA, soit **834 € reçus par mois**. Les autres chiffres (+26 places, +32 % de remplissage, 61 % de nouveaux clients) restent ceux du scénario. Bandeau visible au-dessus des chiffres « Exemple illustratif construit à partir de nos hypothèses, pas un résultat réel ». Remplacé par un vrai cas (avec l’accord écrit du lieu) après 3 mois de bêta. Les montants sont calculés par le code à partir du référentiel, pas écrits à la main.
- **Témoignages et logos** : bloc caché tant qu’il n’y a pas 3 témoignages réels. Chacun a un accord écrit, une date, le prénom, la structure et le quartier ; un logo n’est affiché qu’avec l’accord du lieu.
- **Onglets « Vos outils »** : ils décrivent d’abord ce qui existe en V1, puis ce qui vient, marqué « Bientôt ». Promotions : dernière minute, prix barré et bons plans en V1 ; offre de bienvenue et codes promo « Bientôt ». Statistiques détaillées et conseils du lundi : en V1, avec la mention « Offerts pendant le lancement, ensuite inclus dans Flano Pro » (les fondateurs les gardent 6 mois de plus). Mise en avant : « Avec Flano Pro, bientôt ».
- **Vidéo du scan** : 20 secondes, sans son, en boucle, dans la section « Ils réservent, vous accueillez » : un téléphone de l’accueil scanne un billet et affiche « Validé · Camille R. · 2 places ». Fichier léger (moins de 1,5 Mo), image fixe pour qui a désactivé les animations.

### Tarifs

- **Essentiel, 0 €** : détaillé, avec « Commission de 10 % HT sur les réservations payées dans l’app, plus TVA ; aucune commission sur les réservations gratuites ni sur votre billetterie ».
- **Flano Pro (39 € HT par mois et par lieu) et campagnes événement** : affichés « Bientôt » avec un bouton « M’avertir » (e-mail enregistré, un seul e-mail à l’ouverture). Le simulateur `/devis` reste dans le code mais n’est pas publié.
- **Partenaire fondateur** : commission réduite à 7 % HT pendant 12 mois dès la validation, badge permanent, accompagnement au lancement, et 6 mois de Flano Pro offerts à partir de son ouverture. Lien vers les conditions (CGV, article fondateurs).
- Tous les prix sont HT, avec la mention « plus TVA » ; les valeurs viennent du référentiel du socle.

**Pas de page `/tarifs` à part** : les tarifs sont une section de l’accueil (une seule source, pas de contenu en double pour Google). L’adresse `/tarifs` redirige vers `/#tarifs`, utile dans les e-mails de prospection.

**Calcul « Ce que vous recevez »**, sous les offres : un champ « Prix de votre billet » (30 € par défaut) et un interrupteur « Partenaire fondateur ». Résultat en direct : « Sur un billet de 30 €, vous recevez 27,48 € (commission 2,10 € HT + 0,42 € de TVA) » ; sans le statut fondateur : 26,40 €. Formule du socle (taux et TVA lus dans le référentiel), arrondi au centime, même fonction que l’espace partenaire. Mention dessous : « TVA récupérable si vous y êtes assujetti. Les réservations gratuites et votre billetterie ne sont pas commissionnées. » Calcul fait dans le navigateur, rien n’est envoyé.

### Pages par type de lieu `/lieux/[type]`

8 pages, une par catégorie de l’accueil : ateliers créatifs, clubs et salles de sport, petites salles de concert, lieux culturels, cours et initiations, balades guidées, associations, initiatives éco. Même modèle : titre (« Remplissez vos ateliers créatifs à Paris »), 3 avantages propres au type, un exemple d’activité et de fiche, les fonctions utiles (ex. tarif réduit pour les associations, créneaux récurrents pour les clubs), 4 questions de FAQ propres, bouton d’inscription. Textes uniques par page (pas de copier-coller).

### Aide `/aide`

Une quinzaine d’articles au lancement, regroupés en 5 thèmes : s’inscrire (justificatifs, SIRET ou RNA, délai), recevoir l’argent (Stripe, versement à 2 jours, compte restreint), accueillir (scan, hors ligne, absents), gérer (annuler un créneau, rembourser, équipe et rôles), comprendre (commission et TVA, factures, avis). Recherche simple dans les titres. L’espace partenaire ouvre ces mêmes articles (lien « Aide »). Chaque article finit par « Cet article vous a aidé ? Oui / Non » et un lien vers le contact.

La **FAQ de l’accueil** reprend 6 questions courtes (Combien ça coûte ? Quand suis-je payé ? Qui vérifie ? Faut-il un logiciel ? Puis-je garder ma billetterie ? Comment arrêter ?).

### Contact `/contact`

Formulaire : nom, structure, e-mail, téléphone facultatif, sujet (Je veux m’inscrire, Une question sur les tarifs, Un problème avec mon espace, Presse et partenariats, Autre), message de 1 000 caractères. Accusé de réception immédiat par e-mail, réponse sous 1 jour ouvré. À côté : « Préférez un appel ? Réservez 20 minutes » (lien Cal.com) et l’adresse partenaires@flano.app.

### Démo `/demo`

Le vrai espace partenaire, connecté à un compte de démonstration avec les données « Terre & Fil » (`seed:demo`). Bandeau permanent « Démonstration : rien n’est enregistré » et bouton « Créer mon espace ». Toutes les actions qui écrivent sont refusées par le serveur (rôle `demo` en lecture seule) et affichent un message aimable. Données remises à zéro chaque nuit. Aucune donnée réelle, aucun appel à Stripe.

La démo montre aussi la vidéo du scan (20 s) dans la page « Scanner », à la place de l’appareil photo, avec la phrase « Sur le téléphone de votre accueil, avec l’app Flano (accès pro) ».

### Pages de service

- **Conditions fondateurs** `/fondateurs` : une page claire et courte. Qui est fondateur (les 100 premières structures validées, ou signataires de la lettre d’intention), ce qu’il obtient (7 % HT pendant 12 mois à partir de la validation, badge permanent, accompagnement, 6 mois de Flano Pro offerts à son ouverture), ce qui se passe à la fin (passage à 10 % HT, prévenu par e-mail 30 jours avant), et quand le statut se perd (structure suspendue pour fraude). Reprend l’article des CGV en langage simple ; les CGV font foi.
- **Page introuvable (404) et erreur (500)** : message simple, liens vers l’accueil, l’aide et le contact ; l’erreur 500 donne un numéro de référence à citer au support (lié au journal des erreurs).
- **Maintenance** : affichée sur tout le site pendant une mise à jour qui l’exige (réglage `maintenance_mode` du back-office), avec l’heure de retour prévue et le lien vers la page d’état. L’espace et la démo affichent la même page.
- **Arrêter Flano et supprimer mon compte** (article d’aide) : comment dépublier ses activités, ce qui arrive aux réservations à venir (à honorer ou à annuler avec remboursement), au dernier virement, aux factures (gardées 10 ans, obligation comptable) et aux données (supprimées sauf obligations légales). La suppression se demande depuis l’espace, Réglages, par le Propriétaire (document 03).

### Pages légales

Mentions légales, CGV partenaires, confidentialité et gestion des traceurs. Les modèles du prototype servent de base ; aucune mise en ligne publique sans validation de l’avocat (socle, Conformité légale). Chaque texte porte sa version et sa date ; l’acceptation des CGV à l’inscription enregistre cette version (`terms_acceptance`, document 03).

### Écarts entre le prototype et la V1

| Dans le prototype | En V1 |
| --- | --- |
| Site statique sur GitHub Pages | Pages publiques de l’application Next.js sur `pro.flano.app` |
| Lettre d’intention et Formspree | Inscription directe ; contact traité par le serveur Flano |
| Simulateur de campagne publié | Caché jusqu’à l’ouverture des campagnes |
| Flano Pro présenté comme disponible | « Bientôt », avec « M’avertir » |
| « Flano Pro offert 6 mois » | 6 mois offerts à partir de l’ouverture de Flano Pro |
| Emplacements témoignages et logos vides | Cachés jusqu’à 3 témoignages réels |
| Démo = maquette | Vrai espace en lecture seule |
| Pas de pages par type, pas d’aide | 8 pages par type de lieu, 15 articles d’aide |
| « Selon la météo » dans le concept et les textes | Retiré : « À 1, 3 ou 5 km, selon leur budget et le jour » ; la météo revient quand elle existe |
| Exemple Terre & Fil avec abonnement et commission sans TVA | Recalculé : Essentiel, 7 % HT + TVA, 834 € reçus par mois |

## Inscription et vérification

Le site ne fait que la **création du compte** ; tout le reste (structure, justificatifs, Stripe, vérification) vit dans l’espace partenaire, document 03.

1. **« Créer mon espace »** ouvre `/inscription` : e-mail, puis mot de passe (12 caractères minimum, vérifié contre les mots de passe divulgués) ou lien magique. Case obligatoire d’acceptation des CGV partenaires et de la politique de confidentialité (version enregistrée). Case facultative « Recevoir les nouveautés Flano Pro », décochée.
2. **Confirmation de l’e-mail** par lien valable 24 h. Sans confirmation, l’espace s’ouvre mais rien ne peut être envoyé en relecture.
3. **Les 4 étapes du document 03** : structure (SIRET ou RNA vérifié par l’API Recherche d’entreprises), justificatifs, compte Stripe, vérification par Flano sous 48 h ouvrées.
4. **Rappels d’inscription abandonnée** : e-mail à 24 h puis à 7 jours si l’étape 3 n’est pas terminée (« Il vous reste 2 étapes, environ 5 minutes »), avec un lien direct vers l’étape en cours. Pas de troisième rappel. Désinscription en un clic.
5. **Statut fondateur** : attribué automatiquement à la validation tant que le compteur est au-dessus de 0, enregistré sur la structure avec sa date (`organization.founder_since`). La commission à 7 % court 12 mois à partir de cette date.

**Avant l’ouverture publique**, l’inscription est fermée : le bouton devient « Signer la lettre d’intention » et mène au formulaire existant (traité par le serveur Flano, plus par Formspree). Un réglage du back-office (`signup_open`) bascule d’un mode à l’autre. Les structures qui ont signé la lettre reçoivent à l’ouverture un e-mail avec un lien d’inscription qui les marque fondatrices en priorité.

**Connexion** `/connexion` : e-mail et mot de passe ou lien magique, « Mot de passe oublié », double authentification selon le rôle (socle). Après 5 échecs, attente progressive. Un membre de l’équipe invité passe par le lien d’invitation, pas par l’inscription.

Pas de « Continuer avec Google » en V1 : un seul compte par adresse e-mail, mot de passe ou lien magique. Les e-mails du site (confirmation, lien magique, rappels, accusés de réception) partent d’un domaine authentifié SPF, DKIM et DMARC (socle) ; sans cela, ils finissent en courrier indésirable.

## Contenu, référencement et performance

**Où vivent les textes.** Tous les textes du site (accueil, tarifs, FAQ, pages par type, articles d’aide, pages légales) sont des fichiers Markdown dans le dépôt, dossier `content/pro/`, modifiés avec Claude Code puis relus avant publication. Aucun texte en dur dans les composants, pour pouvoir traduire plus tard. Seules les valeurs vivantes viennent de la base : places fondateurs restantes, prix et taux (référentiel du socle), état de l’inscription (`signup_open`).

**Qui rédige.** Claude rédige les 8 pages par type de lieu et les articles d’aide à partir des documents 01 à 05 ; Nicolas relit et valide chaque texte avant publication. Les articles d’aide sont écrits une fois l’espace partenaire construit, pour décrire les vrais écrans (captures prises sur la démo).

**Langue.** Français seul en V1 (`lang="fr"`).

**Référencement.**

- Chaque page a un titre et une description uniques, une seule balise de titre principal, une adresse canonique et une image de partage.
- Plan du site et `robots.txt` générés automatiquement. La démo, l’espace, l’inscription et la connexion ne sont pas indexés.
- Données structurées : `Organization` sur l’accueil, `FAQPage` sur les FAQ, `BreadcrumbList` sur l’aide et les pages par type.
- Liens internes : chaque page par type renvoie vers 3 articles d’aide et vers l’accueil ; l’accueil vers les 8 pages.
- Domaine : `pro.flano.app` dès la première mise en ligne, pour ne pas perdre le référencement. L’ancienne adresse GitHub Pages redirige vers le nouveau domaine page par page.

**Performance et accessibilité.** Seuils du socle (Qualité et pannes) : page affichée en moins de 2 s en 4G, score d’accessibilité d’au moins 90. Pour le site public en plus : score de performance Lighthouse d’au moins 90 sur mobile, images en WebP ou AVIF avec dimensions fixées, polices hébergées par Flano, aucune bibliothèque lourde sur les pages publiques. Photos libres de droits (Unsplash) ou fournies par les lieux avec leur accord.

## Mesure d’audience et traceurs

- **Outil** : PostHog, hébergement européen (le même outil que l’app, socle), réglé sans cookie sur les pages publiques : pas de cookie publicitaire, adresses IP anonymisées, données non croisées avec d’autres. Donc **pas de bandeau de consentement**. Si l’avocat juge ce réglage non exempté, les pages publiques passent à Plausible (environ 9 € par mois), exempté par la CNIL (ligne « Consentement aux traceurs » du socle).
- **Ce qui est mesuré** : visites et pages vues, sources (Google, lien direct, réseaux), et 6 événements : `pro.pricing_viewed`, `pro.demo_opened`, `pro.contact_sent`, `pro.signup_started`, `pro.signup_completed`, `pro.notify_me` (« M’avertir »).
- **Liens de campagne** : les paramètres `utm_*` des liens de prospection sont conservés jusqu’à l’inscription et enregistrés sur la structure (`organization.signup_source`), pour savoir quel canal amène des lieux qui publient.
- **Page Cookies** : explique qu’aucun traceur ne demande de consentement et liste l’outil de mesure.
- Les étapes 5 à 7 du parcours (inscription terminée, validée, premier créneau) viennent de la base, pas de l’outil de mesure.

## Carte technique

### Routes

| Route | Rendu | Indexée |
| --- | --- | --- |
| `/`, `/tarifs`, `/lieux/[type]`, `/aide`, `/aide/[article]`, pages légales | Générées à l’avance, régénérées toutes les 10 min (compteur fondateurs) | Oui |
| `/contact` | Page générée, envoi par une fonction serveur | Oui |
| `/inscription`, `/connexion`, `/mot-de-passe` | Serveur | Non |
| `/demo/*` | Espace partenaire, compte `demo` | Non |
| `/espace/*` | Espace partenaire (document 03) | Non |
| `/devis` | Présente dans le code, désactivée (404) | Non |

### Fonctions serveur

| Fonction | Fait | Événement |
| --- | --- | --- |
| `submitProContact` | Valide, enregistre la demande, envoie l’accusé de réception | `support.requested` (source `pro_site`) |
| `subscribeNotifyMe` | Enregistre l’e-mail pour Flano Pro ou les campagnes (double confirmation) | aucun |
| `submitLetterOfIntent` | Avant l’ouverture : enregistre la lettre d’intention | `loi.signed` |
| `getFounderSeatsLeft` | Calcule les places fondateurs restantes | aucun |
| `signUpPro` | Crée le compte, enregistre l’acceptation des CGV et la source | `pro.signed_up` |
| Tâche planifiée `signupReminders` | Rappels à 24 h et 7 jours | aucun |
| Tâche planifiée `resetDemo` | Remet le compte de démo à zéro chaque nuit | aucun |

### Tables

| Table | Contenu |
| --- | --- |
| `support_request` (existe, document 04) | + champ `source` (`app`, `espace`, `pro_site`) |
| `notify_me` | e-mail, sujet (`flano_pro`, `campaigns`), confirmé le, envoyé le |
| `letter_of_intent` | structure, contact, fonction, e-mail, téléphone, type, quartier, remarques, signée le, utilisée le |
| `organization` (existe) | + `founder_since`, `signup_source` |
| `config_version` (existe) | + `signup_open`, `founder_seats_total` (100) |

Tous les nouveaux événements (`loi.signed`, `pro.signed_up`) sont ajoutés au catalogue du socle.

### Services

| Service | Usage | À prévoir de ton côté |
| --- | --- | --- |
| Nom de domaine `flano.app` | `pro.flano.app` | Vérifier qu’il est libre et l’acheter (environ 15 à 20 € par an) |
| Hébergeur de l’app (socle) | Pages publiques et espace | Rien de plus |
| Brevo (socle) | Accusés de réception, rappels, « M’avertir » | Rien de plus |
| Cal.com | Rendez-vous de 20 min | Créer un compte gratuit et un type de rendez-vous |
| PostHog (socle) | Mesure d’audience | Rien de plus ; Plausible (environ 9 € par mois) seulement si l’avocat le demande |
| Cloudflare Turnstile | Anti-robot sur contact, lettre et inscription | Compte gratuit |

## Sécurité

- **Formulaires publics** (contact, lettre, « M’avertir », inscription) : vérification Turnstile invisible, limite de 5 envois par heure et par adresse IP, champs validés côté serveur (longueurs, format e-mail), texte enregistré tel quel et affiché échappé dans le back-office.
- **Aucune fuite d’existence de compte** : « Mot de passe oublié » et inscription répondent pareil qu’un e-mail soit connu ou non.
- **En-têtes** : politique de contenu stricte (scripts du site et de l’outil de mesure seulement), HSTS, interdiction d’affichage dans un cadre extérieur, `Referrer-Policy` stricte.
- **Démo** : rôle `demo` refusé par le serveur sur toute écriture, aucune clé Stripe, aucune donnée réelle, base de démo séparée des structures réelles par les règles d’accès.
- **Données** : lettres d’intention et demandes de contact gardées 3 ans après le dernier échange puis supprimées ; « M’avertir » supprimé après l’envoi de l’annonce. Ces durées entrent dans le registre RGPD.
- Pas de cookie hors session de connexion (`HttpOnly`, `Secure`, `SameSite=Lax`).

## Critères de validation et tests

Le site est terminé quand ces 10 tests passent automatiquement :

1. Les 8 pages par type, l’accueil et les tarifs s’affichent en moins de 2 s en 4G simulée ; scores Lighthouse performance et accessibilité d’au moins 90 sur mobile.
2. Chaque page indexée a un titre et une description uniques et figure dans le plan du site ; `/demo`, `/espace`, `/inscription` n’y figurent pas.
3. Le compteur affiche 100 moins le nombre de structures fondatrices validées ; à 0, le bloc et l’offre fondateur disparaissent.
4. Avec `signup_open` à faux, « Créer mon espace » mène à la lettre d’intention ; à vrai, à l’inscription.
5. Un envoi du formulaire de contact crée une demande `pro_site` dans la file du back-office et un accusé de réception ; le 6e envoi de la même adresse IP dans l’heure est refusé.
6. Inscription : sans case CGV cochée, refus ; avec, la version des CGV et la source `utm` sont enregistrées.
7. Rappels : une inscription arrêtée à l’étape 2 reçoit un e-mail à 24 h et à 7 jours, puis plus rien ; une inscription terminée n’en reçoit aucun.
8. Démo : toute action qui écrit est refusée par le serveur ; après la remise à zéro, les données sont identiques à `seed:demo`.
9. Aucun cookie n’est posé sur les pages publiques pour un visiteur non connecté.
10. « Mot de passe oublié » affiche le même message pour un e-mail connu et inconnu.
11. Le calcul « Ce que vous recevez » donne 27,48 € pour 30 € en fondateur et 26,40 € sinon, les mêmes montants que l’espace partenaire ; /tarifs redirige vers /#tarifs.
12. Avec maintenance\_mode actif, toutes les pages du site, de l’espace et de la démo affichent la page de maintenance, sauf la page d’état.

## Décisions

| Sujet | Décision |
| --- | --- |
| Technique | Une seule application Next.js pour le site et l’espace, sur `pro.flano.app` |
| Lettre d’intention | Avant l’ouverture seulement ; ensuite inscription directe. Les 100 premières structures validées sont fondatrices (compteur automatique) |
| Tarifs au lancement | Essentiel détaillé ; Flano Pro et campagnes « Bientôt » avec « M’avertir » ; simulateur caché |
| Offre fondateur | 7 % HT pendant 12 mois dès la validation, badge permanent, accompagnement, 6 mois de Flano Pro offerts à son ouverture |
| Exemple Terre & Fil | Gardé, étiqueté « Exemple illustratif », remplacé par un vrai cas après 3 mois de bêta |
| Témoignages et logos | Cachés jusqu’à 3 témoignages réels avec accord écrit |
| Contact | Formulaire traité par le serveur Flano (file du back-office) + rendez-vous Cal.com de 20 min |
| Mesure | PostHog (outil du socle) sans cookie, sans bandeau ; Plausible si l’avocat le demande |
| Référencement | 8 pages par type de lieu dès la V1 |
| Aide | FAQ sur l’accueil + page Aide d’une quinzaine d’articles, partagée avec l’espace |
| Contenu | Fichiers Markdown dans le dépôt, modifiés avec Claude Code |
| Langue | Français seul, textes prêts à traduire |
| Domaine | `pro.flano.app` |
| Démo | Vrai espace en lecture seule, données Terre & Fil remises à zéro chaque nuit |
| Inscription | Directe vers l’espace ; rappels à 24 h et 7 jours |
| Exemple recalculé | Offre Essentiel, 7 % HT + TVA, sans abonnement : 834 € reçus par mois |
| Calcul sur les tarifs | Champ prix et interrupteur fondateur ; même formule que l’espace |
| Promotions | V1 d’abord (dernière minute, prix barré, bons plans), le reste « Bientôt » |
| Page tarifs | Section de l’accueil seule, /tarifs y redirige |
| flano.app | Page membres simple (document 02) |
| Connexion | Mot de passe ou lien magique, sans Google en V1 |
| E-mails | SPF, DKIM et DMARC réglés une fois pour tout Flano (socle) |
| Démo | + vidéo du scan de 20 s |
| Rédaction | Claude rédige, Nicolas valide ; aide écrite après la construction de l’espace |
| Nouveautés Flano Pro | Case gardée, décochée |
| Pages de service | Conditions fondateurs, 404 et erreur, maintenance, arrêter Flano |
