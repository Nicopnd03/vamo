# Vamo · l'app des sorties qui te ressemblent

**Sors de ta routine, pas de ta ville.** Vamo est un concept d'application qui propose à chaque habitant les sorties qui lui correspondent, près de chez lui, selon ses passions, la météo, son budget et les personnes avec qui il sort. Elle donne aussi de la visibilité aux activités de niche. Paris d'abord (lancement visé à la rentrée 2027), puis d'autres grandes villes de France et d'Europe : tout repose sur la géolocalisation.

- **Présentation :** https://nicopnd03.github.io/vamo/
- **Prototype :** https://nicopnd03.github.io/vamo/app/Bienvenue.html
- **Démo guidée (pas à pas) :** https://nicopnd03.github.io/vamo/app/Bienvenue.html?demo=1
- **Vamo Pro, site partenaires :** https://nicopnd03.github.io/vamo/pro/ (lettre d'intention, simulateur de revenus, calculateur de prix des campagnes événement)
- **Espace partenaire (maquette : multi-lieux, notifications, rôles, statistiques, calculateur de campagne, mode Accueil, recherche globale) :** https://nicopnd03.github.io/vamo/pro/espace/
- **Plan de lancement (3 hypothèses financières, financements, stratégie habitants et partenaires, rétroplanning sur 3 ans) :** [version web](https://nicopnd03.github.io/vamo/docs/plan-de-lancement.html) · [Markdown](docs/plan-de-lancement.md)

<p>
<img src="captures/swipe.jpg" width="180" alt="Swipe">
<img src="captures/sorties.jpg" width="180" alt="Sorties">
<img src="captures/ensemble.jpg" width="180" alt="Ensemble">
<img src="captures/profil.jpg" width="180" alt="Profil">
</p>

## Les écrans

Sur ordinateur, le prototype affiche le menu des écrans à gauche, le téléphone au centre et une bulle à droite qui explique chaque écran et ce qu'on peut y essayer. Sur téléphone, il s'ouvre en plein écran comme une vraie application. Le mode sombre s'active dans Profil › Réglages et s'applique à tous les écrans.

| Écran | Ce qu'on peut tester |
| --- | --- |
| Bienvenue | La promesse en une phrase et ce que fait l'app, animation de moins de 2 s, bouton de démo guidée (maquette uniquement) |
| Connexion | E-mail et mot de passe avec clavier simulé, Face ID et Touch ID à côté de « Se connecter », Apple et Google |
| Inscription | Pseudo, e-mail, mot de passe en 30 secondes avec clavier simulé, prénom privé, pas de genre demandé |
| Swipe | 18 cartes tirées parmi 60 activités expliquées simplement, trois gestes, « C'est quoi ? », 4 questions à choix multiples, profil de sortie en un mot |
| Sorties | Les activités en priorité, triées selon la météo sans le signaler ; recherche, filtres (type, pour qui, budget, distance, accessibilité), « En couple » et « Gratuit » en accès direct ; fiche détaillée, avis, réservation |
| Maintenant | Dernière minute : ce qui commence dans l'heure à quelques minutes à pied, prix cassés, balades sans points |
| Ensemble | Trouver des partenaires pour ne pas sortir seul : identité vérifiée, page organisateur, page participant (adresse après validation, agenda, itinéraire), profil public, signalement, blocage, option « Sortie entre femmes » |
| Bons plans | Points échangés contre des coupons (10 par jour), fenêtre qui explique comment en profiter, points « Boosté par le lieu » |
| Profil | ADN de sortie, progression, mes coupons, souvenirs ; réglages avec contact à prévenir et mode sombre |
| Story | Visuel à partager sur ses réseaux après une sortie |
| Vérification e-mail | Code par e-mail, localisation et notifications |
| Notifications | Places libérées, demandes Ensemble, rappels |
| Compte | Connexion et sécurité, engagements sécurité, aide et questions fréquentes, utilisateurs bloqués, paiement, données, lien Vamo Pro |
| Le jour J | Billet QR, scan, points crédités |
| États | Chargement, hors connexion, erreurs |
| Messages | Une conversation par sortie, ouverte 48 h avant et fermée 24 h après, « Je suis bien rentré » épinglé |
| Vidéo souvenirs | Rewind du mois ou photos d'une sortie, en vidéo ou carrousel, à partager (évolution prévue après la V1) |

Les activités, prix, lieux et personnes sont fictifs.

## Ce qui est dans la V1

La maquette montre la vision complète. La V1 lancée à Paris garde le swipe, Sorties, Maintenant, Ensemble, les points et bons plans, la Story et la sécurité. La vidéo souvenirs, le mode escapade dans une autre ville et le QR code dynamique viendront ensuite. Le détail est dans le plan de lancement.

## Charte graphique

- **Couleurs :** l'orange (#FF5B2E) pour les boutons et les infos importantes, le rouge pour l'urgence (minuteurs, dernières places, départ imminent), le noir pour l'information.
- **Icônes :** des icônes au trait pour les commandes et l'accueil, des emojis réservés au contenu ludique (catégories, choix) ; pas d'emoji dans les filtres.
- **Titres :** trois tailles seulement, en Bricolage Grotesque : 30 px pour la page, 22 px pour les sections et les cartes, le texte courant en Inter.
- **Mode sombre :** dans la maquette, il inverse les couleurs pour la démo ; la vraie app aura sa propre palette sombre, avec le même orange.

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
pro/index.html             site partenaires Vamo Pro et lettre d'intention
pro/devis.html             calculateur du prix d'une campagne événement
pro/espace/                maquette du back-office partenaire
pro/config.js              réglages : adresse Formspree, lien de rendez-vous
pro/*.html (légal)         mentions légales, CGV partenaires, confidentialité (modèles à compléter)
manifest.webmanifest, sw.js  installation sur l'écran d'accueil et mode hors ligne
fonts/, icons/             polices et icônes
```

## Recevoir les formulaires

Crée un formulaire gratuit sur formspree.io, puis colle son adresse dans `pro/config.js` (`FORM_ENDPOINT`). La lettre d'intention arrive alors dans ta boîte mail, avec l'e-mail du partenaire en adresse de réponse. Pour le bouton de rendez-vous, colle ton lien Calendly ou Cal.com dans `RDV_URL`.

## Mettre à jour le site

GitHub accepte 100 fichiers par envoi : envoie d'abord le dossier `app`, puis le reste. Le site se met à jour en une à deux minutes (onglet Actions, coche verte). Les retours des testeurs se déposent dans les [Issues](https://github.com/Nicopnd03/vamo/issues) du dépôt.

## Méthode

Projet conçu par Nicolas Pinaud en pilotant Claude, l'assistant IA d'Anthropic : business plan, plan de lancement, maquette de 17 écrans, démo guidée, site et espace partenaires, prototype. L'IA a produit la recherche, les maquettes et le code ; Nicolas a fixé la vision, tranché les choix produit et dirigé les itérations.

## Crédits

Photos : Unsplash (licence Unsplash). Polices Bricolage Grotesque et Inter, sous licence SIL Open Font License (fichiers dans `fonts/`).
