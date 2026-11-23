# Vamo · Plan de lancement

*Version du 22 novembre 2026. Ordres de grandeur à recalibrer après la bêta.*

Vamo est un concept d'application de sorties personnalisées pour les habitants des grandes villes, lancé d'abord à Paris. Une maquette cliquable de 9 écrans existe. Le plan prévoit 5 phases jusqu'à un lancement public à la rentrée 2027, pour un budget d'environ 2 500 à 4 000 € en version économe, puis 150 à 350 € par mois.

## 1. Feuille de route

| Phase | Période | Contenu | Critère pour passer à la suite |
| --- | --- | --- | --- |
| 0 · Valider | déc. 2026 – janv. 2027 | Recherche de marque, 20 entretiens habitants, 10 entretiens organisateurs, page vitrine et liste d'attente, test publicitaire | 500 inscrits, 10 lettres d'intention de partenaires, marque déposée ou nom de secours |
| 1 · Structurer | janv. – févr. 2027 | Création de la SAS, CGU et CGV par un avocat, analyse d'impact RGPD, périmètre du MVP, ouverture des comptes | Société créée, CGU et analyse d'impact validées |
| 2 · Construire | févr. – mai 2027 | MVP iOS et Android en 12 semaines, portail partenaires v1, 300 activités réelles | Parcours complet fonctionnel, revue de sécurité sans faille |
| 3 · Bêta fermée | mai – juin 2027 | 250 testeurs, 30 partenaires pilotes, 2 ou 3 arrondissements | 25 % des testeurs actifs à 4 semaines, 30 % réservent chaque mois, satisfaction ≥ 8/10 |
| 4 · Lancement | juill. – sept. 2027 | Publication sur les stores, 100 partenaires, campagne de rentrée | 5 000 inscrits et 1 000 réservations en 8 semaines |
| 5 · Grandir | oct. 2027 – 2028 | Ensemble, Bons plans sponsorisés, Vamo Pro, Île-de-France puis une deuxième ville | |

## 2. Périmètre du lancement

| Fonction | Au lancement | Ensuite |
| --- | --- | --- |
| Inscription, swipe, Pour toi, Découverte, Météo | Oui | |
| Fiche, avis avec photos, réservation gratuite et affiliation | Oui | |
| Paiement dans l'app et QR | Oui, 20 à 30 partenaires pilotes | Généralisé |
| Autour (1, 3, 5 km) | Oui | Balades curées par quartier |
| Points et défis hebdomadaires (points crédités seulement au scan du QR à l'entrée) | Oui | |
| Bons plans sponsorisés | Non | Dès 3 000 utilisateurs actifs |
| Ensemble | Non | V1.1, une fois la modération rodée |
| Assistant Lou | FAQ simple | IA complète |
| Story à partager | Oui | |

Ensemble arrive après le lancement : c'est la fonction la plus exposée (sécurité des personnes, modération) et elle n'a de valeur qu'avec une masse d'utilisateurs.

## 3. Architecture et API

| Brique | Usage dans l'app | Solution |
| --- | --- | --- |
| App mobile | Tous les écrans | Expo (React Native), une base pour iOS et Android |
| Base de données, comptes, photos | Inscription, profil, avis | Supabase hébergé en Europe |
| Paiement et reversements | Réservation payante | Stripe Connect, Apple Pay, Google Pay |
| Vérification d'identité | Accès à Ensemble | Stripe Identity |
| Adresse et distance | Inscription, Autour | API Adresse de l'État, calcul de distance en base |
| Carte | Autour | Mapbox |
| Météo | Onglet Météo | API publique Météo-France |
| Catalogue de départ | Sorties | Données ouvertes de la Ville de Paris, OpenAgenda, partenaires |
| Billets | QR et scan | Jeton signé à usage unique |
| Notifications | Rappels, « ton week-end » | Expo Push, Firebase Cloud Messaging |
| Chat de groupe | Ensemble | Supabase Realtime, ouverture 48 h avant, fermeture 24 h après |
| Assistant | Support | API Claude, nourrie de la FAQ et des CGU |
| Modération des photos | Avis, souvenirs | Détection automatique et floutage des visages |
| E-mails, mesure, plantages | Transverse | Brevo, PostHog (Europe), Sentry |

La première version du moteur de recommandation se passe d'IA : un score par catégorie tiré du swipe (-1, +1, +3), corrigé par les réservations et les avis.

## 4. Sécurité et données personnelles

| Donnée | Traitement |
| --- | --- |
| Adresse de résidence | Coordonnées arrondies pour les distances, adresse exacte chiffrée et jamais affichée |
| Date de naissance | Seuls l'année et le statut « majeur » sont conservés |
| Genre | Facultatif, chiffré, jamais utilisé pour la publicité |
| Préférence LGBTQIA+ | Absente de l'inscription ; proposée seulement dans Ensemble, facultative, jamais visible sur le profil |
| Pièce d'identité | Traitée par Stripe Identity, Vamo ne garde que le résultat |
| Carte bancaire | Jamais sur les serveurs de Vamo |
| Photos d'avis | Floutage des visages au choix, modération avant publication |
| Messages Ensemble | Supprimés 30 jours après la fermeture du groupe |

Mesures techniques : règles d'accès ligne par ligne dans la base, aucune clé secrète dans l'app, double authentification sur les comptes d'administration, limitation des requêtes, billets signés à usage unique, sauvegardes quotidiennes, revue de code indépendante puis test d'intrusion avant le lancement.

Obligations : registre des traitements, analyse d'impact, contrats de sous-traitance, hébergement dans l'Union européenne, export et suppression du compte depuis l'app, consentement aux traceurs, dispositif de signalement conforme au règlement européen sur les services numériques.

## 5. Paiement

Le paiement passe par Stripe Connect : Vamo ne détient jamais les fonds, Stripe reverse au partenaire sa part deux jours après l'activité. Les sorties étant consommées hors de l'app, Apple et Google imposent un paiement hors de leur système d'achat intégré, donc sans leur commission (règle 3.1.3(e) d'Apple).

| Parcours | Revenu Vamo |
| --- | --- |
| Gratuit, avec QR | Aucun, sert l'engagement |
| Billetterie partenaire | Commission d'affiliation |
| Paiement dans l'app | 10 % de commission |

Exemple : atelier à 20 € payé par carte européenne standard. Frais Stripe 0,55 €, commission 2,00 €, le partenaire reçoit 18,00 €, Vamo garde 1,45 € hors TVA.

Les points n'ont aucune valeur monétaire, ne s'achètent pas et ne s'échangent pas contre de l'argent. Les réductions des Bons plans sont financées par les sponsors.

## 6. Portail partenaires Vamo Pro

Un site web distinct de l'app, sur le même back-end. Jusqu'à la bêta, les activités des premiers partenaires sont saisies à la main pour rester au contact de chacun.

| Fonction | Version |
| --- | --- |
| Inscription, SIRET, compte Stripe | v1 |
| Création d'activité avec les champs des fiches | v1 |
| Créneaux et nombre de places | v1 |
| Réservations et scan du QR depuis un téléphone | v1 |
| Virements, factures, remboursements | v1 |
| Réponse aux avis | v1 |
| Statistiques de vues et de conversion | v1.1 |
| Import d'agenda et OpenAgenda | v1.1 |
| Mise en avant payante, campagnes Bons plans | v2 |

## 7. Budget

Version économe, pensée pour un projet parallèle : environ 2 500 à 4 000 € jusqu'au lancement, puis 150 à 350 € par mois de frais fixes. Montants indicatifs, hors TVA.

| Poste jusqu'au lancement | Coût |
| --- | --- |
| Marque INPI (1 à 4 classes) | 190 à 310 € |
| Nom de domaine | 15 €/an |
| Statut : micro-entreprise d'abord, SASU ensuite | 0 à 300 € |
| Relecture des CGU par un avocat, au forfait | 500 à 800 € |
| Comptes Apple et Google | environ 115 € |
| Outils d'IA pour coder, 6 mois | 150 à 250 € |
| Revue de sécurité, 1 journée de freelance | 500 à 800 € |
| Test publicitaire et lancement | 800 à 1 500 € |
| **Total** | **environ 2 500 à 4 000 €** |

Reportés jusqu'à ce que les jalons le justifient : campagne marketing (3 à 8 k€), test d'intrusion (2 à 5 k€), revue de code complète (2 à 4 k€), rédaction complète des contrats par un avocat (1,5 à 3 k€).

| Frais fixes après le lancement | Par mois |
| --- | --- |
| Hébergement et base de données | environ 25 € |
| Comptable (inutile en micro-entreprise) | 80 à 150 € |
| Assurance responsabilité civile pro | 40 à 70 € |
| IA (assistant, catalogue) | 10 à 50 € |
| E-mails, notifications, carte, météo, suivi des bugs | 0 à 30 € |
| Outils d'IA pour coder | 20 à 40 € |
| Banque, domaine, comptes développeur | environ 20 € |
| **Total** | **environ 150 à 350 €** |

Coûts variables : frais Stripe (1,5 % + 0,25 € par paiement, couverts par la commission) et vérification d'identité (1,50 $ par personne, à l'ouverture d'Ensemble).

## 8. Modèle économique

| Année | Périmètre | Inscrits | Réservations payées par mois | Revenu |
| --- | --- | --- | --- | --- |
| 1 (2027-28) | Paris | 15 000 | 1 200 | 42 k€ |
| 2 (2028-29) | Île-de-France | 60 000 | 5 000 | 187 k€ |
| 3 (2029-30) | + Lyon et Bordeaux | 150 000 | 14 000 | 552 k€ |

Hypothèses : panier moyen de 18 €, commission de 10 %, affiliation, sponsors, et à partir de l'année 2 un abonnement Vamo Pro à 39 € par mois.

## 9. Risques principaux

| Risque | Parade |
| --- | --- |
| App vide au lancement | 300 activités issues des données ouvertes, 100 partenaires signés, lancement sur quelques arrondissements |
| Usage trop rare | Notification « ton week-end », onglet Météo, défis hebdomadaires, stories |
| Concurrence (Fever, Sortiraparis, Timeleft, Meetup) | Personnalisation, niche et sorties à plusieurs |
| Incident lors d'une sortie Ensemble | Lancement différé, identité vérifiée, lieux publics, signalement sous 24 h |
| Non-conformité RGPD | Minimisation des données, analyse d'impact, avocat |
| Refus par l'App Store | Paiement conforme à la règle 3.1.3(e), signalement et suppression de compte dans l'app |
| Faille dans le code | Revue indépendante, test d'intrusion |
| Marque indisponible | Recherche d'antériorité avant tout investissement, nom de secours |
