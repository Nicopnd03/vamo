# Vamo · Plan de lancement détaillé

Nicolas Pinaud · mis à jour le 29 novembre 2026

## Point de départ

Vamo a une maquette cliquable complète. Il reste 5 phases avant un lancement public à Paris visé en **septembre 2027**, pour un budget d'environ 2,5 à 4 k€ en version économe (au lieu de **12 à 24 k€** si tout est confié à des professionnels), hors salaire. Le plan suppose un rythme de projet parallèle, environ 10 h par semaine, et se cale sur la rentrée, pic des sorties.


| Écran de la maquette | État aujourd'hui | Ce qu'il faut pour le rendre réel |
| --- | --- | --- |
| Bienvenue + Inscription | Maquette finie | Comptes Apple/Google/e-mail, géocodage de l'adresse, règles RGPD sur le genre |
| Swipe (18 cartes tirées parmi 60) | Maquette finie, swipe réel | Stockage des votes, premier moteur de recommandation |
| Sorties (Pour toi, Découverte, filtre En couple, météo) | Maquette finie, 33 sorties et 60 activités fictives | Catalogue réel, API météo, filtres date, fiches partenaires |
| Fiche + réservation | Maquette finie (gratuit, affiliation, payant, QR) | Stripe Connect, billets QR signés, liens d'affiliation |
| Maintenant (dernière minute et balades) | Maquette finie | Calcul de distance réel, carte, balades curées |
| Ensemble | Maquette finie | Vérification d'identité, chat, modération, signalements |
| Bons plans | Maquette finie | Contrats sponsors, génération de codes, règles des points |
| Profil (ADN, progression), Compte, aide | Maquette finie | Réservations réelles, suppression de compte, assistant IA |
| Story à partager | Maquette finie | Export image vers Instagram |

**Marque :** « Vamo » est déjà utilisé par plusieurs applications, dont une app d'événements street food aux États-Unis, et « Vamoos » est une app de voyage disponible en France. Aucun blocage certain, mais une recherche d'antériorité s'impose avant de dépenser en branding (détail en fin de document).

## Feuille de route


On ne passe à la phase suivante que si son critère est atteint : c'est ce qui évite de dépenser le budget marketing sur une app que personne ne garde.

## Le détail de chaque phase

Chaque phase se termine par un critère de passage chiffré : s'il n'est pas atteint, on corrige avant de dépenser davantage.

### Phase 0 · Valider la demande (déc. 2026 – janv. 2027, 6 semaines)

1. Rechercher l'antériorité de la marque, puis déposer à l'INPI si elle est libre.
2. Réserver le nom de domaine et les comptes Instagram, TikTok et LinkedIn.
3. Mener 20 entretiens avec des habitants de 25 à 40 ans : comment ils choisissent une sortie, ce qu'ils paient, ce qui les bloque.
4. Mener 10 entretiens avec des organisateurs « de niche » : ateliers céramique, clubs d'escalade, petites salles de concert, associations éco.
5. Mettre en ligne une page vitrine avec liste d'attente, et y renvoyer la maquette testable.
6. Tester 200 à 300 € de publicité Instagram ciblée Paris pour mesurer le coût d'un inscrit.

**Critère de passage :** 500 inscrits sur la liste d'attente, 10 partenaires prêts à publier (lettre d'intention signée), marque déposée ou nom de secours choisi.

### Phase 1 · Structurer (janv. – févr. 2027, 4 semaines)

1. Créer la société. Une SAS ou SASU est le plus simple pour Stripe, les partenaires et une future levée.&#32;
2. Faire rédiger les CGU, CGV partenaires, politique de confidentialité et charte Ensemble par un avocat.
3. Réaliser l'analyse d'impact RGPD (adresse, identité, données facultatives sensibles).
4. Figer le périmètre du MVP : ce qui sort au lancement, ce qui attend (tableau ci-dessous).
5. Choisir la pile technique et ouvrir les comptes : Apple Developer, Google Play, Stripe, Supabase.

| Fonction de la maquette | Lancement (sept. 2027) | Après lancement |
| --- | --- | --- |
| Inscription, swipe, Pour toi, Découverte, filtres et météo | Oui |  |
| Fiche, avis avec photos, réservation gratuite et affiliation | Oui |  |
| Paiement dans l'app et QR | Oui, pour 20 à 30 partenaires pilotes | Généralisé |
| Maintenant (dernière minute) | Oui, sans balades depuis chez soi | Balades curées par quartier |
| Points (crédités au scan du QR à l'entrée) et 2 défis hebdo | Oui |  |
| Bons plans sponsorisés | Non | Dès 3 000 utilisateurs actifs |
| Ensemble | Oui, avec vérification d'identité et modération | Organisateurs certifiés, tarif groupe Vamo |
| Assistant Lou | FAQ simple | IA complète |
| Story à partager | Oui |  |

Ensemble passe après le lancement : c'est la fonction la plus risquée (sécurité des personnes, modération) et elle n'a de valeur qu'avec une masse d'utilisateurs.

### Phase 2 · Construire le MVP (févr. – mai 2027, 12 semaines)

1. Semaines 1 à 3 : comptes, inscription, profil, base de données des activités.
2. Semaines 4 à 6 : swipe, recommandation v1 (règles simples par catégorie), Sorties et filtres.
3. Semaines 7 à 9 : fiche, réservation, Stripe Connect, billets QR, portail partenaires v1.
4. Semaines 10 à 12 : Maintenant, Ensemble, points, notifications, back-office de modération, revue de sécurité par un développeur indépendant.
5. En parallèle : remplir le catalogue avec 300 activités réelles (données ouvertes de la Ville de Paris, OpenAgenda, partenaires signés).

**Critère de passage :** un parcours complet (inscription, swipe, réservation payée, scan du QR par le partenaire) fonctionne sur iPhone et Android, sans faille relevée par la revue de sécurité.

### Phase 3 · Bêta fermée (mai – juin 2027, 8 semaines)

1. Inviter 200 à 300 personnes de la liste d'attente, concentrées sur 2 ou 3 arrondissements voisins, via TestFlight et Google Play test interne.
2. Activer 20 à 30 partenaires pilotes dans ces arrondissements.
3. Mesurer chaque semaine et corriger : recommandation, onboarding, bugs de paiement.

**Critère de passage :** 25 % des testeurs encore actifs après 4 semaines, 30 % des actifs ont réservé au moins une sortie par mois, note moyenne de satisfaction au moins 8/10.

### Phase 4 · Lancement public Paris (juill. – sept. 2027)

1. Soumettre aux stores début juillet (compter 1 à 2 semaines de va-et-vient avec Apple).
2. Signer 80 à 100 partenaires actifs avant la rentrée.
3. Lancer fin août avec micro-influenceurs « que faire à Paris », soirée de lancement chez un partenaire et parrainage par points.

**Critère de passage :** 5 000 inscrits et 1 000 réservations dans les 8 semaines qui suivent.

### Phase 5 · Grandir (oct. 2027 – 2028)

Ensemble en V1.1, Bons plans sponsorisés, abonnement Vamo Pro pour les partenaires, puis Île-de-France et une deuxième ville (Lyon ou Bordeaux) en 2028.

## Architecture technique et API indispensables

Une seule base de code mobile (iOS et Android) et un seul back-end servent l'app, le portail partenaires et le back-office. C'est la pile la plus simple à vibecoder et à faire reprendre par un développeur plus tard.

| Brique | Sert à (écran de la maquette) | Solution recommandée | Coût de départ (approximatif) |
| --- | --- | --- | --- |
| App mobile | Tous les écrans | Expo (React Native), une base pour iOS et Android | Gratuit |
| Base de données, comptes, photos | Inscription, profil, avis, souvenirs | Supabase, hébergé en Europe (Postgres, Auth Apple/Google/e-mail, stockage) | Gratuit, puis environ 25 $/mois |
| Paiement et reversements | Réservation payante, QR, Réservations | Stripe Connect (comptes Express pour les partenaires), Apple Pay et Google Pay inclus | 1,5 % + 0,25 € par carte européenne standard ([Stripe](https://stripe.com/fr/pricing)) |
| Vérification d'identité | Accès à Ensemble | Stripe Identity (pièce + selfie) | 1,50 $ par vérification, 50 premières gratuites ([Stripe Identity](https://stripe.com/identity)) |
| Adresse et distance | Inscription, Sorties, Maintenant, distance sur les fiches | API Adresse de l'État (géocodage) + calcul de distance en base (PostGIS) | Gratuit |
| Carte | Maintenant (balades), Ensemble (lieu après validation) | Mapbox | Gratuit jusqu'à un volume élevé |
| Météo | Onglet Météo | API publique Météo-France | Gratuit |
| Catalogue de départ | Sorties, balades | Données ouvertes « Que faire à Paris » de la Ville, API OpenAgenda, saisie partenaires | Gratuit |
| Affiliation | Réservations « billetterie partenaire » | Programmes d'affiliation des billetteries, négociés un par un | Commission reçue |
| Billets QR | QR après réservation, scan partenaire | Jeton signé côté serveur, scanné depuis le portail partenaires | Gratuit |
| Notifications | Rappels, « ton week-end », chat ouvert | Expo Push + Firebase Cloud Messaging | Gratuit |
| Chat de groupe | Ensemble (ouvert 48 h avant, fermé 24 h après) | Supabase Realtime + tâche planifiée d'ouverture et de fermeture | Inclus |
| Assistant Lou | Support | API Claude avec la FAQ et les CGU comme base de réponses | Quelques euros par mois au début |
| Modération des photos | Avis avec photos, souvenirs | Détection automatique d'images inappropriées + floutage des visages | Quelques centimes par image |
| E-mails transactionnels | Confirmation, reçu, annulation | Brevo | Gratuit jusqu'à 300 e-mails/jour |
| Mesure d'audience | Tableaux de bord produit | PostHog, hébergement européen | Gratuit au début |
| Suivi des plantages | Qualité | Sentry | Gratuit au début |

Le moteur de recommandation v1 n'a pas besoin d'IA : un score par catégorie issu du swipe (-1, +1, +3), corrigé par les réservations et les avis, suffit pour la bêta. Un modèle plus fin vient quand il y a assez de données.

## Sécurité et protection des données

Vamo manipule des données plus sensibles qu'une app de sorties classique : adresse de domicile, identité vérifiée, et des champs facultatifs (genre, LGBTQIA+) qui relèvent des données sensibles du RGPD. La règle : ne stocker que le strict nécessaire, et le faire valider par un avocat avant la bêta.

### Données par écran et traitement

| Donnée | Où dans la maquette | Traitement recommandé |
| --- | --- | --- |
| Adresse de résidence | Inscription, Maintenant | Stocker les coordonnées arrondies (environ 200 m) pour les distances ; l'adresse exacte reste chiffrée et n'est jamais montrée à personne |
| Date de naissance | Inscription (18 ans et +) | Conserver seulement l'année et le statut « majeur » après contrôle |
| Genre ; préférence LGBTQIA+ | Genre à l'inscription ; LGBTQIA+ seulement dans Ensemble (filtre, proposition, réglage) | Facultatifs, consentement exprès séparé, chiffrés, jamais utilisés pour la publicité ni visibles par les autres |
| Pièce d'identité et selfie | Ensemble | Traités par Stripe Identity ; Vamo ne garde que le résultat « vérifié » et la date |
| Carte bancaire | Paiement | Jamais sur les serveurs de Vamo : saisie dans le module Stripe |
| Photos d'avis et souvenirs | Fiche, Profil | Option « visages floutés » (déjà dans la maquette), modération automatique avant publication |
| Messages du chat Ensemble | Ensemble | Supprimés automatiquement 30 jours après la fermeture, sauf signalement en cours |
| Signalements | Ensemble, avis | Conservés le temps de l'instruction, puis anonymisés |

### Obligations à cocher avant la bêta

- ☐ Registre des traitements et analyse d'impact (AIPD) : probablement obligatoire ici, à confirmer avec l'avocat
- ☐ Politique de confidentialité claire, accessible depuis Réglages
- ☐ Contrats de sous-traitance (DPA) signés avec Supabase, Stripe, Brevo, PostHog, Anthropic
- ☐ Hébergement des données dans l'Union européenne
- ☐ Export et suppression du compte depuis l'app (exigé aussi par Apple)
- ☐ Consentement aux traceurs et demande de suivi iOS si mesure publicitaire
- ☐ Mentions légales, et pour Ensemble et les avis : bouton de signalement, motif de chaque retrait, point de contact (règlement européen sur les services numériques)

### Sécurité technique

1. Activer les règles d'accès ligne par ligne dans Supabase sur toutes les tables, dès le premier jour.
2. Ne jamais mettre de clé secrète dans le code de l'app : c'est la faille la plus courante des apps vibecodées.
3. Double authentification sur tous les comptes d'administration (Stripe, Supabase, Apple, Google).
4. Limiter le nombre de requêtes par utilisateur pour freiner les robots et le scraping.
5. Billets QR signés et à usage unique, pour empêcher la copie.
6. Adresse des activités révélée seulement après « J'y vais », et adresse Ensemble seulement après validation par l'organisateur (déjà dans la maquette).
7. Sauvegardes quotidiennes et test de restauration une fois avant le lancement.
8. Revue du code par un développeur indépendant en fin de phase 2, puis test d'intrusion avant le lancement public.

### Sécurité des personnes (Ensemble)

Identité vérifiée obligatoire, lieux publics uniquement, adresse donnée après validation, signalement traité sous 24 h, bannissement définitif lié à l'identité vérifiée, et rappel du 112 dans le Support. Une option « partager ma sortie avec un proche » est à ajouter.

Pour les balades depuis chez soi, mieux vaut ne jamais qualifier un quartier de « pas sûr », ce qui serait stigmatisant et juridiquement risqué : on propose simplement des parcours curés là où il en existe.

## Paiement dans l'app

Le paiement passe par Stripe Connect : l'utilisateur paie Vamo, Stripe reverse la part du partenaire et garde l'argent en transit, si bien que Vamo ne détient jamais les fonds. Apple et Google ne prennent pas leur commission de 15 à 30 %, car leurs règles imposent un autre moyen de paiement pour les services consommés hors de l'app, comme une sortie ([règle 3.1.3(e) d'Apple](https://developer.apple.com/app-store/review/guidelines/#goods-and-services-outside-of-the-app)).

### Les trois parcours de la maquette

| Parcours | Ce que voit l'utilisateur | Ce qui se passe derrière | Revenu Vamo |
| --- | --- | --- | --- |
| Gratuit | « J'y vais », puis QR | Place réservée dans le stock du partenaire, QR signé | Aucun (sert l'engagement et les points) |
| Billetterie partenaire | Redirection vers le site de billetterie | Lien d'affiliation suivi | Commission versée par la billetterie, souvent 3 à 8 % |
| Paiement dans l'app | Formulaire carte, Apple Pay ou Google Pay, puis QR | Paiement Stripe, commission prélevée, reversement au partenaire après l'activité | Commission de 10 % (à tester entre 8 et 12 %) |

Exemple pour un atelier à 20 € payé avec une carte européenne standard : frais Stripe 0,55 €, commission Vamo 2,00 €, le partenaire reçoit 18,00 € et Vamo garde 1,45 € après frais, hors TVA.

### Règles à fixer avant la bêta

1. **Reversement** : le partenaire est payé 2 jours après l'activité. Les remboursements en cas d'annulation se font sans avancer d'argent.
2. **Annulation par l'utilisateur** : gratuite jusqu'à 48 h avant, puis selon la règle choisie par le partenaire et affichée sur la fiche.
3. **Annulation par le partenaire** : remboursement automatique et intégral, et points offerts en dédommagement.
4. **Authentification forte** : la double validation bancaire (3-D Secure) est gérée par Stripe.
5. **Factures** : Stripe émet les reçus. Vamo facture chaque mois sa commission aux partenaires, TVA à 20 % incluse.
6. **Points et Bons plans** : les points n'ont aucune valeur monétaire, ne s'achètent pas et ne s'échangent pas contre de l'argent (à écrire dans les CGU). Les réductions sont financées par les sponsors.
7. **Abonnement payant futur** (par exemple « Vamo+ ») : s'il donne accès à des fonctions de l'app, il devra passer par l'achat intégré d'Apple et Google, avec leur commission.

Stripe porte l'agrément d'établissement de paiement, ce qui dispense normalement Vamo d'en demander un : à confirmer avec l'avocat lors de la phase 1.

## Le portail partenaires « Vamo Pro »

Oui, il faut un site web pour les partenaires, en parallèle de l'app : c'est lui qui alimente le catalogue et encaisse l'argent. Mais il ne doit pas être construit avant d'en avoir besoin.

- **Phases 0 à 2** : pas de portail. Tu saisis toi-même les activités des premiers partenaires à partir d'un formulaire en ligne. Cela t'oblige à parler à chacun et à comprendre leurs besoins.
- **Fin de phase 2** : portail v1, sur le même back-end que l'app (site web Next.js, mêmes comptes Supabase et Stripe).
- **Après le lancement** : outils avancés et abonnement payant.

Ce qui existe déjà : une page vitrine publique (présentation, liste d'attente, maquette testable) suffit pour les phases 0 et 1. Elle deviendra le site vamo, avec des pages « que faire à Paris ce week-end » pour être trouvé sur Google.

| Fonction du portail | Pourquoi | Version |
| --- | --- | --- |
| Inscription, SIRET, ouverture du compte Stripe | Le partenaire peut être payé ; Stripe vérifie son identité | v1 |
| Création d'une activité avec les mêmes champs que les fiches (photo, description, prix, durée, dates, récurrence, places, promo, pictogramme éco) | Des fiches homogènes, comme dans la maquette | v1 |
| Gestion des créneaux et du nombre de places | Affiche « plus que 3 places » sans surréservation | v1 |
| Liste des réservations et scan du QR depuis un téléphone | Contrôle à l'entrée sans matériel | v1 |
| Virements, factures, remboursements | Suivi de l'argent | v1 |
| Réponse aux avis | Relation avec les clients | v1 |
| Statistiques : vues, clics, réservations, taux de conversion | Prouver la valeur de Vamo au partenaire | v1.1 |
| Import depuis un agenda, un fichier ou OpenAgenda | Gagner du temps pour les lieux à forte programmation | v1.1 |
| Mise en avant payante, campagnes Bons plans | Revenu Vamo Pro | v2 |

Le back-office de Vamo, réservé à toi, partage cette base : validation des activités, modération des avis et photos, traitement des signalements Ensemble, remboursements exceptionnels.

## Budget et investissements

Compter **environ 2 500 à 4 000 € jusqu'au lancement**, puis **150 à 350 € par mois** de frais fixes. C'est la version économe, pensée pour un projet parallèle : on ne paie un professionnel que là où un modèle ou le temps ne suffit pas. Montants indicatifs, hors TVA, à vérifier au moment de s'abonner.

### Jusqu'au lancement

| Poste | Coût |
| --- | --- |
| Marque INPI (1 à 4 classes) | 190 à 310 € |
| Nom de domaine | 15 €/an |
| Statut : micro-entreprise d'abord, SASU quand l'argent circule | 0 à 300 € |
| Relecture des CGU et de la politique de confidentialité par un avocat, au forfait | 500 à 800 € |
| Comptes Apple (99 $/an) et Google (25 $) | environ 115 € |
| Outils d'IA pour coder, pendant 6 mois | 150 à 250 € |
| Revue de sécurité, 1 journée de freelance | 500 à 800 € |
| Test publicitaire et lancement (bons offerts, micro-influenceurs) | 800 à 1 500 € |
| **Total** | **environ 2 500 à 4 000 €** |

### Ce qui est repoussé, et quand le payer

La première estimation (12 à 24 k€) supposait de tout confier à des professionnels dès le départ. Quatre postes sont reportés :

- **Campagne marketing (3 à 8 k€)** : seulement si le jalon 3 de la bêta est atteint. La newsletter et le bouche-à-oreille font le lancement.
- **Test d'intrusion (2 à 5 k€)** : quand le paiement dans l'app dépasse une vingtaine de partenaires.
- **Revue de code complète (2 à 4 k€)** : avant d'ouvrir Ensemble et la vérification d'identité.
- **Rédaction complète des contrats par un avocat (1,5 à 3 k€)** : au passage en SASU ou avant une levée.

### Chaque mois après le lancement

| Poste | Par mois |
| --- | --- |
| Hébergement et base de données (Supabase) | environ 25 € |
| Comptable (inutile en micro-entreprise) | 80 à 150 € |
| Assurance responsabilité civile pro | 40 à 70 € |
| IA : assistant Lou et mise à jour du catalogue | 10 à 50 € |
| E-mails, notifications, carte, météo, suivi des bugs | 0 à 30 € (offres gratuites) |
| Outils d'IA pour continuer à coder | 20 à 40 € |
| Banque pro, domaine et Apple répartis sur l'année | environ 20 € |
| **Total des frais fixes** | **environ 150 à 350 €** |

**Coûts variables, qui ne tombent que si Vamo encaisse :** Stripe prélève 1,5 % + 0,25 € par paiement (déjà compté dans la commission), et la vérification d'identité coûte 1,50 $ par personne, seulement à l'ouverture d'Ensemble. Le marketing reste un choix, de 0 à quelques centaines d'euros par mois. L'hébergement ne passe à quelques centaines d'euros par mois qu'au-delà de quelques dizaines de milliers d'utilisateurs.

**Financements à activer :** Prix Moovjee (jusqu'à 10 k€ et un mentor), Bourse French Tech de Bpifrance (jusqu'à 30 k€, pour une société de moins d'un an), prêt d'honneur de Réseau Entreprendre Paris après la bêta. Si tu crées la société en étant inscrit à France Travail, renseigne-toi sur l'ACRE et l'ARCE. Ces dispositifs évoluent : vérifie les conditions au moment de déposer.

## Modèle économique et projections

Vamo reste gratuit pour les habitants et gagne sa vie sur quatre sources : 10 % sur les paiements dans l'app, l'affiliation des billetteries, les Bons plans sponsorisés et, à partir de l'année 2, un abonnement Vamo Pro à 39 € par mois pour les partenaires qui veulent être mis en avant. Le revenu passe d'environ 42 k€ la première année à 550 k€ la troisième si l'app s'étend à d'autres villes.

| Année (sept. à août) | Périmètre | Inscrits | Réservations payées par mois | Volume payé dans l'app | Commission 10 % | Affiliation | Sponsors | Vamo Pro | Revenu total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 (2027-28) | Paris | 15 000 | 1 200 | 259 k€ | 26 k€ | 6 k€ | 10 k€ | 0 | 42 k€ |
| 2 (2028-29) | Île-de-France | 60 000 | 5 000 | 1,08 M€ | 108 k€ | 25 k€ | 40 k€ | 14 k€ (30 partenaires) | 187 k€ |
| 3 (2029-30) | + Lyon et Bordeaux | 150 000 | 14 000 | 3,0 M€ | 302 k€ | 60 k€ | 120 k€ | 70 k€ (150 partenaires) | 552 k€ |

Hypothèses : panier moyen de 18 €, environ 1 réservation payante par mois pour 3 à 4 utilisateurs actifs sur 10. Ces chiffres sont des ordres de grandeur à recalculer avec les vrais résultats de la bêta. L'année 1 ne couvre pas un salaire : soit Vamo reste un projet parallèle jusqu'à la fin de la bêta, soit une levée d'amorçage (150 à 300 k€) se prépare dès que les critères de la phase 3 sont atteints.

## Risques et parades

Le risque principal n'est pas technique : c'est d'ouvrir une app vide, sans assez d'activités ni d'utilisateurs. D'où un lancement concentré sur quelques arrondissements et un catalogue rempli avant l'ouverture.

| Risque | Probabilité | Parade |
| --- | --- | --- |
| App vide au lancement (ni offre, ni demande) | Forte | 300 activités issues des données ouvertes avant la bêta, 80 à 100 partenaires signés à la main, lancement sur 2 ou 3 arrondissements |
| Peu de retours dans l'app après le premier essai | Forte | Notification du jeudi « ton week-end », onglet Météo, défis hebdomadaires, stories qui ramènent des amis |
| Concurrence (Fever, Sortiraparis, Timeleft, Meetup, Oniva) | Moyenne | Se différencier sur la personnalisation, les activités de niche et Ensemble ; ne pas copier l'offre grand public de Fever |
| Incident grave lors d'une sortie Ensemble | Faible mais grave | Ensemble après le lancement, identité vérifiée, lieux publics, signalement sous 24 h, assurance adaptée |
| Non-conformité RGPD (adresse, données sensibles) | Moyenne | Minimisation, analyse d'impact, avocat en phase 1 |
| Refus par l'App Store (paiement, contenu des utilisateurs, suppression de compte) | Moyenne | Paiement hors achat intégré justifié par la règle 3.1.3(e), signalement et blocage dans l'app, suppression de compte dans Réglages |
| Faille dans le code vibecodé | Moyenne | Règles d'accès Supabase, revue par un développeur, test d'intrusion avant le lancement |
| Marque indisponible ou contestée | Moyenne | Recherche d'antériorité avant tout investissement, nom de secours prêt |
| Annulations, absents, contestations de paiement | Moyenne | Paiement à la réservation, règle d'annulation affichée, reversement après l'activité |
| Manque de temps à côté d'un emploi | Moyenne | Critères de passage par phase, périmètre réduit, associé technique dès la phase 2 si possible |

## La marque Vamo est-elle disponible ?

Pas de réponse certaine pour l'instant : je n'ai pas pu interroger directement les bases INPI et EUIPO. Le nom est déjà utilisé par plusieurs applications, dont deux proches du domaine de Vamo. Le risque est moyen, et il faut le lever avant d'investir dans le logo ou le marketing.

| Utilisation trouvée | Activité | Proximité avec Vamo |
| --- | --- | --- |
| [Vamo - Discover Street Food](https://apps.apple.com/us/app/-/id6737868193) (App Store, États-Unis) | Suivi des vendeurs de street food et de leurs événements éphémères | Forte : application, événements locaux |
| [Vamoos](https://apps.apple.com/fr/app/vamoos/id887836850?l=en-GB) (App Store France, société britannique) | App de voyage pour agences : itinéraires, activités, points d'intérêt | Moyenne : nom très proche, application, activités |
| [Vamo Drivers](https://apps.apple.com/us/app/vamo-drivers/id6479733194) (Brésil) | VTC et mobilité urbaine | Faible à moyenne : application urbaine |
| [Vamo](https://mwm.ai/apps/vamo/6759148631) (Sénégal) | Trajets longue distance | Faible |
| [Vamo](https://play.google.com/store/apps/details?id=de.vamo) (Allemagne) | Pilotage de pompes à chaleur | Faible |
| [VAMO TRADEMARKS](https://www.trademarkelite.com/europe/trademark/trademark-detail/017558842/VAMO-TRADEMARKS), marque de l'Union européenne enregistrée | Cabinet suédois de conseil en marques | Faible : autre secteur |

### Comment vérifier et déposer

1. **Recherche gratuite** sur [data.inpi.fr](https://data.inpi.fr) et sur TMview (tmdn.org), qui couvre la France, l'Union européenne et d'autres pays. Chercher « VAMO », « VAMOS » et « VAMOOS » dans les classes 9 (logiciel, application), 35 (publicité, mise en relation commerciale), 39 (voyages et réservations), 41 (divertissement, activités culturelles et sportives, réservation de places) et 42 (logiciel en ligne pour les partenaires).
2. **Avis d'un conseil en propriété industrielle** si une marque proche apparaît dans ces classes : il dira si le risque d'opposition est réel.
3. **Dépôt à l'INPI** si la voie est libre : 190 € pour une classe, puis 40 € par classe supplémentaire, soit 310 € pour 9, 35, 41 et 42, protégés 10 ans ([tarifs INPI](https://www.captaincontrat.com/protection-des-creations/depot-de-marque/cout-depot-marque-inpi)). Déposer « Vamo » avec son logo renforce la distinction avec les autres « Vamo ».
4. **Extension européenne** à l'EUIPO dans les 6 mois, avant la deuxième ville ou une levée. Compter environ 850 € pour une classe (tarif à vérifier sur le site de l'EUIPO).
5. **Nom de domaine** : vamo.fr et vamo.app sont probablement déjà pris. Prévoir une variante comme getvamo.app, vamo.paris ou govamo.fr, et les mêmes comptes sur les réseaux.

Si la recherche révèle un blocage, Lokal était l'alternative la plus cohérente parmi celles étudiées.

## Ce qui est dans la V1, et ce qui vient ensuite

La maquette montre la vision complète. L'application lancée à la rentrée 2027 en garde volontairement l'essentiel, pour être excellente sur peu de choses plutôt que moyenne sur tout.

|  | Dans la V1 (lancement Paris) | Évolutions prévues |
| --- | --- | --- |
| Découverte | Swipe de 18 cartes, profil en un mot, Sorties avec filtres (budget, distance, pour qui, accessibilité), filtre En couple | Recommandations affinées par l'IA à partir des avis |
| Dernière minute | Onglet Maintenant : ce qui commence dans moins de 2 h à moins de 15 min à pied | Alertes « place libérée » géolocalisées |
| Ensemble | Sorties de groupe, vérification d'identité, messages ouverts 48 h avant et fermés 24 h après, bouton « Je suis bien rentré » | Organisateurs certifiés, groupes récurrents |
| Récompenses | Points au scan du QR, niveaux, 10 bons plans par jour, points boostés signalés | Trophées, défis hebdomadaires, quartiers explorés |
| Partage | Story à partager | Vidéo souvenirs Reel et TikTok : levier majeur de notoriété une fois la base d'utilisateurs installée |
| Balades | Balades guidées depuis sa porte, sans points | Points sur les balades si une validation fiable existe (risque de triche par fausse position GPS) |
| Villes | Paris et petite couronne | Lyon, Bordeaux, Marseille, Lille, puis Europe (voir ci-dessous) |

## Une application pensée pour d'autres villes

Vamo ne contient aucune donnée « codée en dur » pour Paris. Tout part de la position de l'utilisateur : les sorties, les distances, la météo, les quartiers et les bons plans sont rattachés à une ville et à des coordonnées. Ouvrir une nouvelle ville revient donc à y recruter des partenaires et à charger son catalogue, sans redévelopper l'application.

Ce qui rend la duplication simple :

- un modèle de données par ville : partenaires, lieux, quartiers, zones de balade, fuseau horaire et langue ;
- une détection automatique de la ville par géolocalisation, avec un écran « Bientôt chez toi » pour s'inscrire sur liste d'attente ;
- des textes prêts pour la traduction dès la V1 (français, puis anglais, espagnol, portugais, allemand) ;
- un back-office Vamo Pro identique partout, seule la devise et la TVA changent hors zone euro.

**Pourquoi Paris seul au départ :** une ville sans offre locale solide affiche des pages vides et décourage. On n'ouvre une ville que lorsque ces critères sont réunis : au moins 150 partenaires actifs, 300 sorties proposées par semaine, un ambassadeur local et 1 000 personnes sur la liste d'attente.

**Modération locale :** chaque nouvelle ville nécessite aussi une modération qui parle la langue locale et connaît les codes du pays (recrutement ou prestataire), opérationnelle avant l'ouverture d'Ensemble dans cette ville.

| Étape | Villes | Horizon indicatif |
| --- | --- | --- |
| 1 | Paris et petite couronne | Rentrée 2027 |
| 2 | Lyon, Bordeaux, Marseille, Lille | 2028, une ville par trimestre |
| 3 | Bruxelles, Barcelone, Lisbonne, Berlin | À partir de fin 2028 |

L'application montre déjà cette ambition : la liste des villes, accessible depuis l'en-tête de Sorties, affiche Paris en service et les villes à venir avec un bouton « Préviens-moi ». Ces inscriptions mesurent la demande et indiquent quelle ville ouvrir en premier.

## Modération et sécurité des échanges

Dès qu'on fait sortir des inconnus ensemble, la modération n'est pas optionnelle : c'est elle qui protège les utilisateurs et la réputation de Vamo. Elle doit être budgétée dès la phase 2.

- **Messages limités dans le temps :** une conversation par sortie, ouverte 48 h avant, fermée 24 h après, aucun message privé en dehors d'une sortie.
- **Filtres automatiques :** détection des numéros, adresses, comptes de réseaux sociaux et insultes, avec un avertissement avant l'envoi.
- **Signalement en 2 taps, réponse en moins d'1 h** de 9 h à 2 h du matin, et blocage immédiat de la personne signalée en attendant l'examen.
- **Retour de sortie :** « Je suis bien rentré » épinglé dans chaque conversation, et un contact à prévenir, facultatif, enregistré une fois dans les réglages. Il reçoit le lieu et l'heure de la sortie, puis une alerte si le retour n'est pas confirmé.
- **Organisation :** au lancement, les fondateurs assurent les astreintes avec un outil de file de signalements ; au-delà d'environ 2 000 utilisateurs actifs dans Ensemble, prévoir un modérateur à mi-temps (environ 1 500 à 2 000 € par mois chargé) ou un prestataire spécialisé.

### Vérification d'identité : faut-il vraiment payer ?

Face ID, Touch ID et la double authentification protègent l'accès au compte : ils prouvent que c'est bien le propriétaire du téléphone qui se connecte, pas qui est cette personne. Ils ne suffisent donc pas pour sortir avec des inconnus.

Le bon compromis est une vérification à deux niveaux :

1. **Pour tout le monde :** e-mail et numéro de téléphone vérifiés, Face ID ou Touch ID pour se connecter. Coût quasi nul.
2. **Seulement pour Ensemble :** selfie avec détection du vivant et pièce d'identité, une seule fois. C'est une minorité des utilisateurs, ce qui limite la facture.

Ordre de grandeur : Veriff annonce de 0,80 à 1,89 $ par vérification avec un minimum mensuel de 49 à 209 $, et un concurrent comme Didit affiche 0,33 $ avec 500 vérifications gratuites par mois (chiffres publiés par Didit, à confirmer sur devis). Avec 300 à 500 nouveaux membres d'Ensemble par mois au début, le coût reste entre zéro et quelques centaines d'euros par mois.

**Décision retenue :** vraie vérification d'identité pour Ensemble. En plus, connexion par Face ID ou Touch ID pour tous, et double authentification facultative mais conseillée (code par SMS ou application d'authentification sur tout nouvel appareil), mise en avant dans l'écran Connexion et sécurité du compte.

### Ensemble : empêcher la triche aux points

Le risque : créer de fausses sorties entre amis pour accumuler des points. Les règles retenues :

- **Publication libre, points limités :** chacun peut proposer autant de sorties qu'il veut (au lancement, le vrai risque est le manque de propositions), mais les points d'organisateur ne sont crédités que pour une sortie par semaine.
- **Points de l'organisateur seulement si la sortie a lieu :** au moins 2 participants vérifiés, chacun scanne son QR sur place, à proximité du lieu (géolocalisation au moment du scan).
- **Pas de points pour une sortie annulée,** et une annulation à moins de 24 h apparaît sur le profil.
- **Groupes qui tournent en rond :** quand les mêmes personnes sortent ensemble plus de 2 fois dans le mois, les points suivants sont divisés par deux.
- **Plafond mensuel** de points gagnés via Ensemble, et points des comptes de moins de 30 jours validés seulement après leur deuxième sortie.
- **Détection automatique** des schémas suspects (même appareil, scans groupés à la même seconde) avec revue manuelle avant crédit.

### Ensemble : signalements, blocage et exclusion

- **Blocage** en un geste depuis le profil d'un membre ou une conversation : la personne n'est pas prévenue, les deux ne voient plus leurs sorties respectives. Liste gérée dans Compte et données.
- **Exclusion d'Ensemble** : au-delà d'un seuil de signalements confirmés par l'équipe (proportionnel au nombre de sorties), l'accès à Ensemble est retiré ; le reste de l'application reste accessible. Les cas graves entraînent la fermeture du compte. Le seuil exact n'est pas publié, pour éviter qu'il soit contourné.
- **Profil public minimal** : pseudo, photo, identité vérifiée, nombre de sorties, taux de présence, recommandations et points d'attention (annulations tardives, signalements confirmés). Ni nom, ni âge, ni quartier.

* **Option « Sortie entre femmes »** : pas de filtre de recherche par sexe. L'organisatrice peut réserver sa sortie aux participantes vérifiées ; c'est présenté comme une option de sécurité, plus défendable juridiquement et cohérent avec le positionnement « pas une appli de rencontre ».
* **Points d'attention encadrés** : uniquement des faits vérifiés par l'équipe, effacés au bout de 6 mois, contestables par la personne concernée.

### Charte graphique

Quatre règles pour une app cohérente, simple et rapide à construire :

- **Couleurs :** l'orange (#FF5B2E) pour les boutons et les infos importantes, le rouge pour l'urgence (minuteurs, dernières places, départ imminent), le noir pour l'information.
- **Icônes :** des emojis pour le contenu ludique (catégories, choix, promesses), des icônes au trait pour les commandes (menu, retour, réglages, actions).
- **Titres :** trois tailles seulement, 30 px pour la page, 22 px pour les sections et les cartes, le texte courant en Inter.
- **Mode sombre :** la maquette inverse les couleurs pour la démo. La V1 aura une palette sombre dédiée, avec le même orange, à prévoir dans le budget design de la phase 2.

La cible (jeune, attentive au budget, spontanée, soucieuse de sa sécurité) guide les choix : prix et distance visibles d'un coup d'œil, « Gratuit » en accès direct, sécurité présente mais calme, contrastes conformes aux normes d'accessibilité.

### Améliorations prévues après la V1

- **QR code dynamique** : le billet change toutes les 30 secondes pour qu'une capture d'écran ne serve à rien. Il renforce la lutte contre la triche aux points et les billets revendus.

### Ensemble : un modèle économique

Les lieux partenaires peuvent proposer un **« tarif groupe Vamo »** aux sorties Ensemble (par exemple −10 % à partir de 4 personnes), en option payante dans Vamo Pro. Le lieu remplit ses créneaux creux, les participants paient moins cher, et Vamo touche l'abonnement ou une commission sur les réservations de groupe. C'est aussi une réponse directe à la question « comment Ensemble rapporte-t-il de l'argent ? ».

## Les 4 prochaines semaines

Objectif d'ici le 20 décembre 2026 : savoir si la marque est libre, avoir parlé à 30 personnes et ouvert la liste d'attente.

**Semaine du 23 novembre**

- ☐ Rechercher VAMO, VAMOS et VAMOOS sur data.inpi.fr et TMview dans les classes 9, 35, 39, 41 et 42
- ☐ Réserver les comptes @vamo (ou variante) sur Instagram et TikTok, et un nom de domaine
- ☐ Publier la page vitrine et la maquette testable sur GitHub Pages

**Semaine du 30 novembre**

- ☐ Écrire le guide d'entretien habitants (10 questions) et mener les 10 premiers entretiens
- ☐ Ajouter un formulaire de liste d'attente à la page vitrine

**Semaine du 7 décembre**

- ☐ 10 entretiens habitants de plus
- ☐ 5 entretiens organisateurs de niche, avec proposition de lettre d'intention
- ☐ Premier test publicitaire Instagram de 100 € vers la liste d'attente

**Semaine du 14 décembre**

- ☐ 5 entretiens organisateurs de plus
- ☐ Décision sur la marque : dépôt INPI ou nom de secours
- ☐ Bilan : nombre d'inscrits, coût par inscrit, 3 enseignements des entretiens, ajustements de la maquette

## Sources

- [Tarifs Stripe France](https://stripe.com/fr/pricing) et [Stripe Identity](https://stripe.com/identity)
- [App Store Review Guidelines d'Apple](https://developer.apple.com/app-store/review/guidelines/), règle 3.1.3(e)
- [Coût d'un dépôt de marque à l'INPI](https://www.captaincontrat.com/protection-des-creations/depot-de-marque/cout-depot-marque-inpi)
- [Base des marques de l'INPI](https://www.inpi.fr/base-marques)
- [Comparatif des applications de sorties](https://onivapp.com/blog/applications-les-plus-utilisees-pour-sortir) (concurrents)
- Applications nommées Vamo : liens dans la section sur la marque
- [Didit : comparatif Didit et Veriff, prix par vérification](https://didit.me/fr/blog/didit-vs-veriff-differences-fr/)
- [Didit : coût réel de la vérification d'identité en 2026](https://didit.me/fr/blog/identity-verification-cost-comparison-fr/)
