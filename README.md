# Vamo · l'app des sorties qui te ressemblent

**Sors de ta routine, pas de ta ville.** Vamo est un concept d'application qui propose à chaque habitant de Paris les sorties qui lui correspondent, près de chez lui, selon ses passions, la météo, son budget et les personnes avec qui il sort. Elle donne aussi de la visibilité aux activités de niche.

- **Présentation et prototype :** https://nicopnd03.github.io/vamo/
- **Tester directement l'app :** https://nicopnd03.github.io/vamo/app/Bienvenue.html
- **Vamo Pro, site partenaires :** https://nicopnd03.github.io/vamo/pro/ (lettre d'intention, simulateur de revenus, devis événementiel)
- **Espace partenaire (maquette) :** https://nicopnd03.github.io/vamo/pro/espace/
- **Plan de lancement :** [docs/plan-de-lancement.md](docs/plan-de-lancement.md)

<p>
<img src="captures/swipe.jpg" width="200" alt="Swipe">
<img src="captures/sorties.jpg" width="200" alt="Sorties">
<img src="captures/ensemble.jpg" width="200" alt="Ensemble">
<img src="captures/bons-plans.jpg" width="200" alt="Bons plans">
</p>

## Les écrans

| Écran | Ce qu'on peut tester |
| --- | --- |
| Bienvenue, Connexion, Inscription | Connexion avec parcours « mot de passe oublié », création de compte, adresse, date de naissance, genre facultatif |
| Swipe | 16 activités à faire glisser à la souris ou au doigt : pas intéressé, j'aime, passion |
| Sorties | Onglets Pour toi, Découverte (points x3) et Météo, filtres de date, fiches détaillées, avis, réservation jusqu'au QR code |
| Autour | Activités à 1, 3 ou 5 km de chez soi |
| Ensemble | Sorties à plusieurs entre personnes à l'identité vérifiée, filtre LGBTQIA+ friendly, règles, demande de participation |
| Bons plans | Points, défis de la semaine, réductions avec compte à rebours |
| Profil | Souvenirs, trophées, réservations, réglages, support et assistant Lou |
| Story | Visuel à partager sur Instagram après une sortie |

Les activités, prix, lieux et personnes sont fictifs.

## Structure du dépôt

```
index.html                 page de présentation
pro/index.html             site partenaires Vamo Pro et lettre d'intention
pro/devis.html             demande de devis One shot pour un événement
pro/espace/                maquette du back-office partenaire (12 écrans)
pro/config.js              réglages : adresse Formspree, lien de rendez-vous
pro/*.html (légal)         mentions légales, CGV partenaires, confidentialité (modèles à compléter)
app/                       prototype : un fichier HTML par écran
app/dc.js                  petit moteur qui affiche les écrans et gère les interactions
app/frame.css, frame.js    cadre de téléphone sur ordinateur, plein écran sur mobile
app/img/                   photos des activités
captures/                  captures d'écran
docs/                      plan de lancement (Markdown et version web)
fonts/                     polices Bricolage Grotesque et Inter
```

## Recevoir les formulaires

Crée un formulaire gratuit sur formspree.io, puis colle son adresse dans `pro/config.js` (`FORM_ENDPOINT`). La lettre d'intention et la demande de devis arrivent alors dans ta boîte mail, avec l'e-mail du partenaire en adresse de réponse. Pour le bouton de rendez-vous, colle ton lien Calendly ou Cal.com dans `RDV_URL`.

## Faire évoluer le prototype

Chaque écran est un fichier autonome dans `app/`. Pour modifier un texte, ouvre le fichier sur GitHub, clique sur le crayon, modifie et valide : le site se met à jour en une à deux minutes. Pour un changement plus profond, retravaille l'écran dans l'outil de conception puis remplace le fichier correspondant.

Les retours des testeurs se déposent dans les [Issues](https://github.com/Nicopnd03/vamo/issues) du dépôt.

## Méthode

Projet conçu par Nicolas Pinaud en pilotant Claude, l'assistant IA d'Anthropic : business plan, plan de lancement, maquette de 15 écrans, site et espace partenaires et prototype. L'IA a produit la recherche, les maquettes et le code ; Nicolas a fixé la vision, tranché les choix produit et dirigé les itérations.

## Crédits

Photos : Unsplash. Polices Bricolage Grotesque et Inter, sous licence SIL Open Font License (fichiers dans `fonts/`).
