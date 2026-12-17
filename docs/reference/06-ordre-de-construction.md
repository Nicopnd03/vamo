# Flano · 06 · Ordre de construction de la V1

Dec 17, 2026 · @Nico

## Historique des changements

| Date | Sections | Ce qui change pour le code |
| --- | --- | --- |
| 17 déc. 2026 (relecture) | Travailler avec Claude Code, Étapes 0 bis, 10 et 11, Bêta, Décisions | Deux contrôles indépendants (audit avant l’argent réel, test d’intrusion avant Ensemble et le lancement) ; site Pro v0 sans back-office ; codes d’invitation ; Ensemble en semaine 5 ; seuils de bêta validés |
| 17 déc. 2026 | Tout le document | Première version, 12 décisions prises |

## Mode d’emploi

Ce document dit **dans quel ordre construire la V1** décrite par les documents 01 à 05. Il ne redécrit pas les fonctions : chaque étape renvoie aux sections des autres documents.

- **Pas de dates.** Le temps disponible varie (travail, limites d’usage de Claude). Le plan est découpé en **étapes**, elles-mêmes découpées en **tâches de 1 à 2 heures**, chacune finie, testée et sauvegardée en une session.
- **Claude Code lit ce document au début de chaque session**, avec le fichier `PROGRESS.md` du dépôt qui dit où on en est. Il prend la prochaine tâche non faite de l’étape en cours, jamais une tâche d’une étape suivante.
- **Une étape est terminée** quand son critère de fin est vérifié (tests automatiques au vert et checklist à la main par Nicolas). On ne commence pas l’étape suivante avant.
- La to-do Google Sheet suit les étapes, pas les tâches : une ligne par étape.

## Principes de construction

1. **Une boucle complète d’abord.** Très tôt, un parcours entier marche de bout en bout : un lieu créé au back-office, une activité, une réservation gratuite dans l’app, un billet scanné. Ensuite, chaque étape épaissit cette boucle. Il y a toujours quelque chose qui marche et qu’on peut montrer.
2. **Les fondations avant les fonctions.** Règles d’accès, schéma, journal d’audit, tests et surveillance sont en place avant la première fonction, parce qu’ils coûtent cher à ajouter après.
3. **L’argent en mode test jusqu’à l’audit.** Stripe reste en mode test tant que l’audit de sécurité externe n’est pas passé.
4. **Le plus risqué en dernier, quand le reste est stable** : Ensemble (sécurité des personnes) est construit à la fin et ouvert après 1 mois de bêta.
5. **Le prototype est figé.** La maquette et le site GitHub restent la version finale visée et servent aux entretiens. Le code de la V1 part d’un dépôt neuf, `flano-app`, sans reprendre le code du prototype.
6. **Le téléphone dès le début.** L’app est testée sur le téléphone de Nicolas (Expo Go, puis versions de test TestFlight et Google Play interne).

## Avant la première ligne de code

| Prérequis | Pour quoi | Bloque |
| --- | --- | --- |
| Fichier `CLAUDE.md` écrit | Règles que Claude Code suit à chaque session | Tout |
| Gestionnaire de mots de passe | Ranger clés et accès, jamais dans le code ni le chat | Tout |
| GitHub : dépôt privé `flano-app`, double authentification, connecteur GitHub dans Claude | Le code et son historique | Étape 0 |
| Supabase : 2 projets région Paris (pré-production, production), serveur MCP en lecture sur la pré-production seulement | Base, comptes, fichiers | Étape 0 |
| Vercel (région Paris), Expo (EAS), Sentry | Hébergement web, construction de l’app, suivi des plantages | Étape 0 |
| Nom de domaine `flano.app` + Brevo authentifié (SPF, DKIM, DMARC) | E-mails et sites | Étape 0 bis |
| Stripe : compte, Connect en mode test, serveur MCP en mode test | Paiements | Étape 2 |
| Société créée, compte bancaire pro, numéro D-U-N-S | Stripe réel, comptes Apple et Google au nom de la société | Étape 8 |
| Décision « on continue » après les 20 entretiens | Ne pas construire la mauvaise chose | Étape 1 et suivantes |

Les étapes 0 et 0 bis peuvent commencer **avant** la décision des entretiens : elles servent quoi qu’il arrive (et le site Pro aide justement à recruter des lieux pour les entretiens).

## Les étapes et leurs jalons

*Diagram: Une boucle qui marche dès l’étape 1, puis on l’épaissit (les 13 étapes et leurs 4 conditions de passage)*

Les étapes se suivent dans l’ordre. Deux exceptions : le site Pro v0 (0 bis) avance en parallèle de l’étape 0 et des entretiens, et Ensemble (10) se construit pendant la bêta. Quatre conditions de passage ne se négocient pas : le feu vert des entretiens avant l’étape 1, l’audit de sécurité avant tout paiement réel, l’astreinte organisée avant d’ouvrir Ensemble, et toutes les lignes de « Conformité légale » du socle validées avant le lancement public.

## Détail de chaque étape

Chaque étape donne : ce qu’on construit, où c’est décrit, les services à brancher et le **critère de fin**. Les tâches de 1 à 2 heures sont découpées par Claude Code au début de l’étape et inscrites dans `PROGRESS.md`.

### Étape 0 · Fondations

- **Construit** : dépôt unique (app Expo, application web Next.js pour l’espace, le back-office et les sites, code partagé), trois environnements (local, pré-production, production), intégration continue (tests, vérification des types, scanners de sécurité et de secrets), schéma de la base avec ses règles d’accès par rôle, journal d’audit, table d’événements, référentiel des paramètres, données de démo `seed:demo`, thème et composants de base, comptes et connexion (e-mail, Apple, Google pour les membres), surveillance (Sentry, page d’état), sauvegardes.
- **Documents** : socle en entier (schéma des données, référentiel commun, sécurité, qualité et pannes).
- **Services** : GitHub, Supabase, Vercel, Expo, Sentry.
- **Fin** : un compte se crée sur le téléphone ; les tests des règles d’accès prouvent qu’un rôle ne voit pas les données d’un autre ; une fusion dans le dépôt déploie la pré-production toute seule.

### Étape 0 bis · Site Pro v0 (en parallèle)

- **Construit** : accueil, tarifs, conditions fondateurs, lettre d’intention et contact traités par le serveur Flano, pages légales provisoires, mesure d’audience sans cookie, sur `pro.flano.app`. Inscription fermée (`signup_open` faux).
- **Documents** : 05 (pages, avant l’ouverture).
- **Services** : domaine, Brevo authentifié, Cloudflare Turnstile, Cal.com, PostHog.
- **Fin** : une lettre d’intention envoyée est enregistrée en base, arrive par e-mail à Nicolas et apparaît sur une page privée minimale, avec un accusé de réception pour l’expéditeur (elle bascule dans la file du back-office à l’étape 5) ; l’ancien site GitHub Pages redirige vers le nouveau.

### Étape 1 · Boucle minimale

- **Construit** : back-office minimal (créer une structure, un lieu, une activité, des créneaux) ; dans l’app, une liste simple des activités, la fiche, la réservation gratuite, le billet QR signé (aussi hors ligne) ; l’accès pro dans l’app avec le scan et le planning du jour.
- **Documents** : 02 (fiche, réservation, billets), 03 (scan), 04 (catalogue), socle (états d’une réservation, billets).
- **Fin** : sur deux téléphones, un membre réserve une place gratuite et l’accueil scanne son billet ; un second scan est refusé ; plus de places que la capacité est impossible, même à 10 réservations simultanées.

### Étape 2 · Paiement en mode test

- **Construit** : paiement Stripe (paiement direct au lieu, commission Flano), blocage de la place 10 min, annulation par le membre et par le lieu, remboursements, versements 2 jours après le créneau, factures et avoirs, litiges, webhooks rejoués.
- **Documents** : socle (paiement, dates, argent et factures, TVA), 03 (Finances), 04 (litiges).
- **Services** : Stripe Connect en mode test.
- **Fin** : tous les scénarios de paiement du socle passent en mode test, dont le remboursement partiel, le litige et la panne de Stripe ; les montants reçus (27,48 € pour 30 €) sont justes au centime.

### Étape 3 · Espace partenaire

- **Construit** : inscription en 4 étapes, vérification (API Recherche d’entreprises), compte Stripe du lieu, fiches lieux et activités avec relecture, agenda et créneaux récurrents, équipe et rôles, réservations, finances, message aux inscrits, statistiques de base ; côté back-office la relecture et la validation des structures.
- **Documents** : 03 en entier, 04 (relecture, partenaires).
- **Services** : API Recherche d’entreprises, Brevo (SMS d’invitation).
- **Fin** : les 9 tests du document 03 passent ; un vrai lieu ami crée son espace seul, sans aide, en moins de 15 minutes.

### Étape 4 · Découverte membre

- **Construit** : swipe et 4 questions, profil en un mot, onglet Sorties avec filtres, Maintenant, Découverte, carte, favoris, recommandation V1 (règles du socle), partage de liens.
- **Documents** : 02, socle (recommandation V1).
- **Services** : Mapbox, notifications (Expo Push, Firebase).
- **Fin** : 10 testeurs font le swipe et trouvent une sortie qui leur plaît en moins de 2 minutes ; la page s’affiche en moins de 2 s en 4G.

### Étape 5 · Confiance et suivi

- **Construit** : avis après scan avec tags, photos modérées, réponse du lieu, signalements, toutes les notifications et e-mails, back-office complet (file de travail, modération, membres et support, finances, pilotage, réglages, récap du matin), « Contacter Flano ».
- **Documents** : 02 (avis, aide), 04 en entier, socle (notifications, modération).
- **Services** : Sightengine.
- **Fin** : les critères du document 04 passent ; une journée type de travail au back-office prend moins de 30 minutes avec les données de démo.

### Étape 6 · Points et promotions

- **Construit** : points et niveaux, bons plans et coupons, sélection quotidienne, dernière minute et prix barré (prix de référence sur 30 jours), alertes « créneau peu rempli ».
- **Documents** : socle (points, bons plans, promotions), 02, 03 (Promotions), 04 (Catalogue).
- **Fin** : un parcours complet réservation → scan → points → bon plan → coupon appliqué à la réservation suivante fonctionne ; aucun moyen de gagner des points sans sortie réelle.

### Étape 7 · Sites publics

- **Construit** : site Pro complet (inscription ouverte, 8 pages par type de lieu, aide, démo en lecture seule, calcul « Ce que vous recevez »), page membres `flano.app`, liens partagés qui ouvrent l’app.
- **Documents** : 05 en entier, 02 (page flano.app).
- **Fin** : les 12 tests du document 05 passent.

### Étape 8 · Préparation de la bêta

- **Construit** : import du catalogue de départ (OpenAgenda, « Que faire à Paris ») trié à la main, corrections de l’audit, textes légaux validés, fiches des stores, versions de test sur TestFlight et Google Play.
- **À faire hors code** : audit de sécurité externe, relecture de l’avocat et de l’expert-comptable, société et comptes Apple et Google, Stripe en réel.
- **Fin** : zéro faille grave ouverte après l’audit ; toutes les lignes « Conformité légale » nécessaires à la bêta validées ; un paiement réel de 1 € remboursé de bout en bout.

### Étape 9 · Bêta fermée

Voir « Bêta et lancement ».

### Étape 10 · Ensemble

- **Construit pendant la bêta** : identité vérifiée, groupes de 6, conversation limitée dans le temps, signalement en 1 h, blocage, « Bien rentré ? », astreinte et procédure « Situation grave ».
- **Documents** : 02 (Ensemble), 04 (sécurité), socle (sécurité des personnes).
- **Services** : Stripe Identity, SMS Brevo.
- **Fin** : tous les scénarios de sécurité testés, astreinte de 9 h à 2 h organisée, procédure relue par l’avocat ; test d’intrusion passé ; ouvert en semaine 5 de la bêta aux membres qui ont déjà 2 sorties scannées.

### Étape 11 · Lancement public

Inscription ouverte à tout Paris, campagne vers les lieux fondateurs restants. Condition : test d’intrusion passé, toutes les lignes « Conformité légale » validées et les critères de sortie de bêta atteints.

## Travailler avec Claude Code

### Une session type (1 à 2 heures)

1. Claude Code lit `CLAUDE.md`, ce document et `PROGRESS.md`, et annonce la tâche qu’il va faire.
2. Il crée une branche `etape-N/nom-de-la-tache` et écrit d’abord les tests de la tâche, puis le code.
3. Il lance tous les tests en local ; il ne propose rien tant qu’un test échoue.
4. Il ouvre une demande de fusion avec un résumé simple : ce qui change, comment le tester à la main, les services à brancher s’il y en a.
5. Il met à jour `PROGRESS.md` : tâche faite, prochaine tâche, points en suspens. **Si la session s’arrête avant la fin** (limite d’usage, temps), il écrit où il en est et sauvegarde la branche : la session suivante reprend exactement là.

### Trois niveaux de vérification

| Qui | Quand | Quoi |
| --- | --- | --- |
| Tests automatiques | À chaque envoi de code | Tests unitaires, tests des règles d’accès, tests de parcours web (Playwright) et mobile (Maestro), scanners de sécurité et de secrets, seuils de qualité du socle |
| Une 2e session Claude | À chaque demande de fusion | Relecture centrée sécurité et cohérence avec les documents, dans une session neuve qui n’a pas écrit le code |
| Nicolas | Avant chaque fusion, puis à la fin de l’étape | La checklist « comment tester » de la demande de fusion sur la pré-production et le téléphone ; le critère de fin de l’étape |

En plus, **deux contrôles par un spécialiste indépendant** (budget indicatif total : 2 000 à 4 000 €) :

- **Audit de sécurité à l’étape 8**, avant tout paiement réel : règles d’accès, paiements, comptes, données personnelles.
- **Test d’intrusion avant d’ouvrir Ensemble et avant le lancement public** : l’app entière, Ensemble compris (identité, conversations, signalements).

Entre les deux, la revue par une 2e session Claude à chaque fusion fait le travail courant.

### Déploiements

- **Pré-production** : automatique à chaque fusion.
- **Production** : une mise en production groupée par semaine, le mardi, après validation en pré-production ; un correctif urgent peut partir à tout moment.
- **App mobile** : les changements sans code natif partent par mise à jour Expo, sans attendre les stores ; les autres passent par une nouvelle version sur les stores.
- Chaque migration de la base est réversible et testée sur une copie avant la production.

### Règles qui ne bougent pas

- Jamais de clé ni de mot de passe dans le code, le chat ou `PROGRESS.md` : coffre de secrets de l’hébergeur et gestionnaire de mots de passe.
- Les serveurs MCP de Claude Code n’ont accès qu’à la pré-production et à Stripe en mode test. Jamais à la production.
- Quand un document et le code ne sont pas d’accord, Claude Code s’arrête et pose la question ; la réponse est reportée dans le document (historique des changements).
- À chaque étape, Claude Code signale les comptes, clés ou services que Nicolas doit créer.

## Bêta et lancement

**Bêta fermée, 6 à 8 semaines.**

- **15 lieux fondateurs** choisis dans 2 ou 3 arrondissements voisins (pour que les membres aient du choix près de chez eux), parmi les signataires de la lettre d’intention et les lieux rencontrés en entretien.
- **200 membres sur invitation** : proches, réseaux des lieux, personnes interviewées. Code d’invitation à l’inscription tant que la bêta est fermée (réglage \`beta\_invite\_only\` du back-office) ; 5 codes par membre dans Profil, des codes par lieu pour leurs clients (documents 02 et 04).
- **Catalogue** : les activités des 15 lieux plus le catalogue importé (OpenAgenda, « Que faire à Paris ») trié à la main, pour que l’app ne soit pas vide.
- **Paiements réels** dès le début de la bêta (l’audit est passé à l’étape 8).
- **Suivi** : un point par semaine avec 3 lieux, un questionnaire aux membres à 2 et 6 semaines, le pilotage du back-office chaque matin.

**Ensemble en semaine 5** : ouvert aux membres de la bêta qui ont déjà 2 sorties scannées, une fois le test d’intrusion passé et l’astreinte organisée, pour le tester 3 à 4 semaines avant le lancement public. Les seuils de sortie ci-dessous sont revus avec Nicolas après 3 semaines de bêta, au vu des premières données.

**Critères de sortie de bêta** (tous nécessaires pour le lancement public) :

| Mesure | Seuil |
| --- | --- |
| Membres actifs qui ont réservé au moins une fois | 40 % |
| Lieux qui ont eu au moins 5 réservations par mois | 10 sur 15 |
| Taux de présence (billets scannés / réservations) | 80 % |
| Plantages de l’app | moins de 1 session sur 200 |
| Incident de paiement non résolu, faille grave ouverte | zéro |
| Lieux qui recommandent Flano à un confrère | 7 sur 10 |

Si un seuil n’est pas atteint, on prolonge la bêta et on corrige avant d’ouvrir.

## Risques et parades

| Risque | Parade |
| --- | --- |
| Temps et limites d’usage de Claude variables | Tâches de 1 à 2 h, `PROGRESS.md` à jour à chaque arrêt, aucune étape à moitié fusionnée |
| Code généré non relu, faille de sécurité | Tests des règles d’accès dès l’étape 0, revue par une 2e session, audit externe avant l’argent réel |
| Construire ce que personne ne veut | Feu vert des 20 entretiens avant l’étape 1 ; boucle minimale montrée aux lieux dès qu’elle marche |
| App vide au lancement | Catalogue importé avant la bêta, bêta concentrée sur 2 ou 3 arrondissements |
| Trop de périmètre | Ce qui n’est pas dans les documents 01 à 05 va dans la liste « après la V1 », pas dans la V1 |
| Dépendance à un service (Stripe, Supabase, Brevo) | Modes dégradés du socle, adaptateurs pour pouvoir changer de prestataire |
| Incident en bêta pendant une absence de Nicolas | Mise en production le mardi seulement, retour arrière en un clic, alertes sur le téléphone |
| Stores qui refusent l’app | Fiches préparées tôt (étape 8), règles Apple sur les paiements vérifiées (sorties réelles = paiement hors Apple autorisé) |

## Décisions

| Sujet | Décision |
| --- | --- |
| Principe | Une boucle complète d’abord (lieu → activité → réservation → scan), puis on l’épaissit |
| Site Pro | Version simple mise en ligne tout de suite (0 bis), site complet à l’étape 7 |
| Ensemble | Construit en dernier, ouvert après 1 mois de bêta |
| Temps | Pas de dates ; tâches de 1 à 2 h reprenables, suivies dans `PROGRESS.md` |
| Vérification | Tests automatiques + revue par une 2e session Claude + checklist de Nicolas + audit externe avant l’argent réel |
| Test mobile | Sur le téléphone de Nicolas dès le début |
| Feu vert | Les étapes 0 et 0 bis avant la décision des entretiens, le reste après |
| Bêta | Fermée, 15 lieux et 200 membres, 6 à 8 semaines, paiements réels |
| Catalogue de départ | Importé juste avant la bêta |
| Déploiement | Pré-production à chaque fusion, production le mardi |
| Prototype | Figé comme référence ; dépôt neuf `flano-app` |
| Sortie de bêta | 6 critères chiffrés, tous nécessaires |
| Contrôles indépendants | Audit avant les paiements réels + test d’intrusion avant Ensemble et le lancement (2 000 à 4 000 €) |
| Entrée en bêta | Code d’invitation ; 5 codes par membre, des codes par lieu |
| Ensemble en bêta | Semaine 5, membres ayant 2 sorties scannées |
| Site Pro v0 | Envois enregistrés en base + e-mail + page privée minimale, puis file du back-office |
| Seuils de bêta | Validés, revus après 3 semaines |
