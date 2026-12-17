# Flano · l'app des sorties qui te ressemblent

**Sors de ta routine, pas de ta ville.** Flano est un concept d'application qui propose à chaque habitant les sorties qui lui correspondent, près de chez lui, selon ses passions, la météo, son budget et les personnes avec qui il sort. Elle donne aussi de la visibilité aux activités de niche. Paris d'abord (lancement visé à la rentrée 2027), puis d'autres grandes villes de France et d'Europe : tout repose sur la géolocalisation.

## Les 6 liens

| | Lien |
| --- | --- |
| **Présentation du produit** | https://nicopnd03.github.io/vamo/ |
| **Prototype de l'application** | https://nicopnd03.github.io/vamo/app/Bienvenue.html |
| **Prototype du site Flano Pro** | https://nicopnd03.github.io/vamo/pro/ |
| **Prototype de la plateforme Flano Pro** | https://nicopnd03.github.io/vamo/pro/espace/ |
| **Plan de lancement** | https://nicopnd03.github.io/vamo/docs/plan-de-lancement.html |
| **Back-office (outil interne)** | https://nicopnd03.github.io/vamo/backoffice/ |

La démo guidée se lance depuis le prototype de l'application.

> Le projet s'appelait Vamo jusqu'au 16 décembre 2026 ; le nom étant déjà pris, il s'appelle désormais Flano. Le dépôt GitHub garde l'adresse `/vamo` pour que les liens existants continuent de fonctionner.

<p>
<img src="captures/swipe.jpg" width="180" alt="Swipe">
<img src="captures/sorties.jpg" width="180" alt="Sorties">
<img src="captures/ensemble.jpg" width="180" alt="Ensemble">
<img src="captures/profil.jpg" width="180" alt="Profil">
</p>

## Les écrans

Sur ordinateur, le prototype affiche le menu des écrans à gauche, le téléphone au centre et une bulle à droite qui explique chaque écran et ce qu'on peut y essayer. Sur téléphone, il s'ouvre en plein écran comme une vraie application. Identité « ami du quartier » : crème, orange vif et noir, titres en Bricolage Grotesque, texte en Figtree, coupons en forme de ticket (encoches), icônes maison au trait arrondi, écrans vides illustrés autour du ticket, photos réelles et lumineuses, sans filtre. L'onglet actif de la barre du bas est surligné, les transitions entre écrans sont douces. Le mode sombre (une vraie palette sombre, contrastée) s'active dans Profil › Réglages et s'applique à tous les écrans. Une sortie payante rapporte plus de points qu'une gratuite, les balades n'en rapportent pas.

| Écran | Ce qu'on peut tester |
| --- | --- |
| Bienvenue | La promesse en une phrase et ce que fait l'app, animation de moins de 2 s, bouton de démo guidée (maquette uniquement) |
| Connexion | E-mail et mot de passe avec clavier simulé, Face ID et Touch ID à côté de « Se connecter », Apple et Google |
| Inscription | Pseudo, e-mail, mot de passe en 30 secondes avec clavier simulé, prénom privé, pas de genre demandé |
| Vérification e-mail | Code par e-mail, localisation et notifications |
| Swipe | 18 cartes tirées parmi 60 activités expliquées simplement, trois gestes, « C'est quoi ? », 4 questions en cartes dans la continuité du swipe, profil de sortie en un mot |
| Sorties | Les activités en priorité, triées selon la météo sans le signaler ; page épurée : recherche et un seul bouton Filtres (quand, envie, pour qui, budget, distance, accessibilité) ; fiche détaillée, avis, réservation |
| Maintenant | Dernière minute : ce qui commence dans l'heure à quelques minutes à pied, prix cassés ; créneau et bouton Filtres sur une ligne ; balades avec leur page (carte, étapes, anecdotes, mode guidé) |
| Ensemble | Trouver des partenaires pour ne pas sortir seul, avec un seul bouton Filtres : identité vérifiée, page organisateur, page participant (adresse après validation, agenda, itinéraire), profil public, signalement, blocage, option « Sortie entre femmes » |
| Bons plans | Points échangés contre des coupons (10 par jour), fenêtre qui explique comment en profiter |
| Profil | Coupons en cours en haut, affichés en plein écran au comptoir, ADN de sortie, progression, souvenirs ; réglages avec contact à prévenir et mode sombre |
| Messages | Une conversation par sortie, ouverte 48 h avant et fermée 24 h après, « Je suis bien rentré » épinglé |
| Le jour J | Billet QR, scan, points crédités |
| Story | Visuel à partager sur ses réseaux après une sortie |
| Vidéo souvenirs | Rewind du mois ou photos d'une sortie, en vidéo ou carrousel, à partager (évolution prévue après la V1) |
| Notifications | Places libérées, demandes Ensemble, rappels |
| Compte | Connexion et sécurité, engagements sécurité, aide et questions fréquentes, utilisateurs bloqués, paiement, données, lien Flano Pro |
| États | Chargement, hors connexion, erreurs |
| Accueil pro | Deux profils : le responsable ouvre sur un onglet Pilotage (ventes, réservations, remplissage, avis, actions du jour, ses lieux) ; l'accueil ne voit pas les chiffres de vente. Pour le personnel d'un lieu partenaire, par un lien discret sur Bienvenue : scan des billets, recherche par nom, agenda de la semaine, vérification des coupons, assistante Lou pour les imprévus, réglages (lieu du jour, scan, alertes, compte), bouton « Devenir partenaire » ; mot de passe oublié, sans Face ID car les équipes tournent |

Les activités, prix, lieux et personnes sont fictifs.

## Ce qui est dans la V1

La maquette montre la vision complète. La V1 lancée à Paris garde le swipe, Sorties, Maintenant, Ensemble, les points et bons plans, la Story et la sécurité. La vidéo souvenirs, le mode escapade dans une autre ville et le QR code dynamique viendront ensuite. Le détail est dans le plan de lancement.

## Charte graphique

- **Couleurs :** l'orange (#FF5B2E) pour les boutons et les infos importantes, le rouge pour l'urgence (minuteurs, dernières places, départ imminent), le noir pour l'information.
- **Icônes :** des icônes au trait pour les commandes et l'accueil, des emojis réservés au contenu ludique (catégories, choix) ; pas d'emoji dans les filtres.
- **Titres :** trois tailles seulement, en Bricolage Grotesque : 30 px pour la page, 22 px pour les sections et les cartes, le texte courant en Inter.
- **Mode sombre :** palette sombre dédiée (fond #121215, même orange), activable dans les réglages du Profil, sur tous les écrans sauf l'accueil Bienvenue, qui reste toujours clair.
- **Outils connectés (espace partenaire) :** une page présente les intégrations voulues, par métier : agendas (Google, Outlook, Apple, iCal) et comptabilité au lancement ; billetterie (Weezevent, Billetweb, HelloAsso), réservation d'activités (Bookeo, Regiondo, elloha), sport et bien-être (Deciplus, bsport), caisse (SumUp, Zettle), Qonto, fiche Google et Instagram prévus en 2028 ; d'autres à l'étude. Les pros votent pour les outils qu'ils utilisent.
- **Guides :** dans la démo de l'app et la visite de l'espace partenaire, « Suivant » (ou la flèche droite) passe tout de suite à l'étape suivante.
- **Espace partenaire :** le lieu affiché se choisit en un clic dans la barre du haut (Tous les lieux, ou un lieu), sur toutes les pages, Activités et Événements compris ; chaque page se lit comme un entonnoir : quatre chiffres clés en haut, puis les actions, puis le détail ; sur grand écran, la page occupe toute la largeur avec plus de colonnes, sans grossir les blocs, et le menu reste visible en défilant.

## Structure du dépôt

```
index.html                 page de présentation
app/                       prototype : un fichier HTML par écran
app/dc.js                  petit moteur qui affiche les écrans et gère les interactions
app/frame.css, frame.js    menu, téléphone et bulle d'explication sur ordinateur, plein écran sur mobile
app/demo.js                démo guidée pas à pas (lancée avec ?demo=1)
app/img/                   photos des activités
captures/                  captures d'écran au format smartphone (390 × 844)
docs/                      plan de lancement (Markdown et version web)
docs/reference/            documents de référence pour le développement (socle, app, espace partenaire)
pro/index.html             site partenaires Flano Pro et lettre d'intention
pro/devis.html             calculateur du prix d'une campagne événement
pro/espace/                prototype de la plateforme partenaire
pro/config.js              réglages : adresse Formspree, lien de rendez-vous
pro/*.html (légal)         mentions légales, CGV partenaires, confidentialité (modèles à compléter)
manifest.webmanifest, sw.js  installation sur l'écran d'accueil et mode hors ligne
fonts/, icons/             polices et icônes
```

## Documents de référence pour le développement

Le dossier `docs/reference/` contient les documents qui préparent le vrai développement avec Claude Code :

- `01-socle.md` : socle technique et fonctionnel (rôles, données, règles métier, sécurité, référentiel des paramètres, conformité légale). En cas d'écart entre documents, c'est lui qui fait foi
- `02-app.md` : l'application, écran par écran, et la page flano.app
- `03-espace-partenaire.md` : l'espace partenaire, écran par écran
- `04-back-office.md` : l'outil interne de l'équipe Flano
- `05-site-pro.md` : le site Flano Pro, page par page
- `06-ordre-de-construction.md` : l'ordre de construction de la V1, étape par étape

Le code de la V1 sera écrit dans un dépôt séparé, `flano-app`, avec son propre fichier `CLAUDE.md` (les règles que suit Claude Code). Ce dépôt-ci reste le prototype de référence.

**Le prototype montre la version finale de Flano**, telle que je la vois. **Les documents de référence décrivent la V1**, la première version à mettre en production. Ce que le prototype montre et que les documents ne décrivent pas viendra après la V1 ; quand les deux diffèrent sur un même point, la V1 suit le document.

## Recevoir les formulaires

Crée un formulaire gratuit sur formspree.io, puis colle son adresse dans `pro/config.js` (`FORM_ENDPOINT`). La lettre d'intention arrive alors dans ta boîte mail, avec l'e-mail du partenaire en adresse de réponse. Pour le bouton de rendez-vous, colle ton lien Calendly ou Cal.com dans `RDV_URL`.

## Mettre à jour le site

GitHub accepte 100 fichiers par envoi : envoie d'abord le dossier `app`, puis le reste. Le site se met à jour en une à deux minutes (onglet Actions, coche verte). Les retours des testeurs se déposent dans les [Issues](https://github.com/Nicopnd03/vamo/issues) du dépôt.

## Méthode

Projet conçu par Nicolas Pinaud en pilotant Claude, l'assistant IA d'Anthropic : business plan, plan de lancement, maquette de 18 écrans, démo guidée, site et espace partenaires, prototype. L'IA a produit la recherche, les maquettes et le code ; Nicolas a fixé la vision, tranché les choix produit et dirigé les itérations.

## Crédits

Photos : Unsplash (licence Unsplash). Polices Bricolage Grotesque et Inter, sous licence SIL Open Font License (fichiers dans `fonts/`).
