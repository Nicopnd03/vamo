# Flano · 04 · Document du back-office, écran par écran

Dec 16, 2026 · @Nico

## Historique des changements

| Date | Sections | Ce qui change pour le code |
| --- | --- | --- |
| 17 déc. 2026 | Bêta sur invitation | Interrupteur beta\_invite\_only, onglet Invitations (codes, liste d’attente, suivi) |
| 16 déc. 2026 (soir) | Renvois au socle | Paramètres, événements, notifications, obligations légales et modes dégradés regroupés dans le socle ; la page d’état affiche les modes dégradés |
| 16 déc. 2026 | Gagner du temps, Décisions | Mode rafale, annulation 10 s, actions groupées, Ctrl K, fil unifié, modèles de réponse, récap 9 h ; 16 décisions tranchées |
| 16 déc. 2026 | Tout le document | Première version (numéroté 04) |

## Mode d’emploi

Le back-office est l’outil interne de l’équipe Flano. Il a trois missions : **garder la porte** (rien n’est publié sans relecture), **protéger** (membres, lieux et argent) et **piloter** (voir si la place de marché fonctionne). Personne d’extérieur n’y a accès.

- **Pour Claude Code :** copié dans le dépôt sous `docs/04-back-office.md`. Il s’appuie sur le socle (rôles `flano_admin`, `flano_moderator`, `flano_support`, états, règles d’argent) et sur les documents 02 et 03, qui décrivent ce que le back-office valide ou corrige.
- **Code :** dans `apps/web`, sous `/admin`, sur un sous-domaine à part (`admin.flano.app`), jamais lié depuis les autres sites. Mêmes fonctions serveur que l’espace partenaire, avec des fonctions `admin*` en plus, chacune limitée par rôle et inscrite au journal.
- **La maquette** du back-office montre la version finale. Ce document décrit la V1 : ce qui est marqué **Après la V1** n’est pas codé.
- **Support :** ordinateur uniquement (1 280 px et plus). La file de travail et les signalements urgents restent lisibles sur téléphone, pour les astreintes du soir.
- **Statut :** document vivant, amélioré au fil de l’eau. Chaque décision prise est reportée dans la dernière section.

Maquette : [Flano — Maquette du back-office](https://claude.ai/artifact/DC1dVjd7piP2rvdR3Zn6Rt), 12 écrans cliquables (file de travail, relecture, fiche partenaire, signalement Ensemble, contestation bancaire, pilotage, fiche membre et support, recherche Ctrl K, récap du matin, catalogue et bons plans du jour, finances de la plateforme, réglages et journal), données de démonstration.

## Comment les parties se parlent

*Diagram: Quatre interfaces, un seul serveur qui écrit (architecture · 4 interfaces, 1 serveur, 3 briques)*

Quatre interfaces, une seule vérité. L’app, l’espace partenaire, le site Pro et le back-office ne se parlent jamais directement : chacun appelle le serveur, qui vérifie le rôle, change l’état d’un objet et publie un **événement** (`activity.submitted`, `booking.confirmed`, `report.created`…). Ces événements alimentent trois choses : les notifications et e-mails, la file de travail du back-office, les statistiques. C’est ce qui relie les parties entre elles.

### Le parcours complet, de l’inscription d’un lieu au virement

| Étape | Qui agit | Où | Ce que voit le back-office |
| --- | --- | --- | --- |
| 1. Le pro découvre Flano et s’inscrit | Le pro | Site Pro → espace partenaire | Nouvelle structure « en attente » dans la file, délai 48 h |
| 2. L’équipe vérifie SIRET, justificatifs, Stripe | Modérateur | Back-office, Relecture | Valider, demander une correction ou refuser ; le pro est prévenu |
| 3. Le lieu crée sa fiche et une activité | Le pro | Espace partenaire | Lieu et activité « en relecture » dans la file |
| 4. L’équipe relit et publie | Modérateur | Back-office, Relecture | L’activité passe en ligne et entre dans la recommandation |
| 5. Un membre la voit et réserve | Le membre | App | Rien, sauf anomalie (paiement en attente plus de 15 min) |
| 6. Stripe confirme le paiement | Stripe → serveur | Webhook signé | Réservation visible dans Réservations et paiements |
| 7. Le jour J, l’accueil scanne | Accueil du lieu | App (accès pro) ou mode Accueil | Rien ; un double scan crée une alerte |
| 8. Points crédités, avis demandé le lendemain | Serveur | App | Avis ou photo signalés par Sightengine ou par le lieu → file de modération |
| 9. Versement au lieu 2 jours après | Serveur → Stripe | Espace partenaire, Finances | Versement en échec ou compte Stripe bloqué → file, urgent |
| 10. Facture de commission le 1er du mois | Serveur | Espace partenaire | Finances de la plateforme : TVA collectée, factures émises |

**En cas de problème**, tout remonte au même endroit : un signalement Ensemble (délai 1 h), une contestation bancaire (délai Stripe), un avis signalé (72 h), une demande de rappel d’un pro, une perte de double authentification. Le back-office est l’endroit unique où l’équipe voit ce qui attend une décision humaine.

## Principes de conception

Ce qui rend un back-office de place de marché rapide et sûr. Chaque écran les applique.

1. **Une seule file de travail.** Tout ce qui attend une décision humaine arrive au même endroit, trié par urgence et par délai restant. On ne cherche jamais « ce qu’il y a à faire ».
2. **Des délais visibles.** Chaque type de tâche a son délai (signalement Ensemble 1 h, structure 48 h, avis signalé 72 h, contestation selon Stripe). Le temps restant s’affiche en vert, orange, puis rouge.
3. **Une décision en un écran.** Pour décider, tout est sous les yeux : la demande, ce qui a changé depuis la dernière version, les contrôles automatiques déjà faits, l’historique de la structure. Trois boutons : Valider, Demander une correction, Refuser.
4. **Des motifs pré-écrits.** Les corrections et refus se choisissent dans une liste, avec un texte modifiable. Le pro reçoit un message clair et toujours le même ton.
5. **Le clavier d’abord.** J et K pour passer d’une tâche à l’autre, V valider, C correction, R refuser, Ctrl K pour tout chercher (structure, membre, réservation, code de billet).
6. **Quatre yeux sur l’argent.** Un remboursement exceptionnel ou un ajustement au-delà d’un seuil est préparé par une personne et validé par une autre.
7. **Données masquées par défaut.** E-mail, téléphone et adresse d’un membre sont masqués ; les afficher demande un motif, inscrit au journal.
8. **Pas de connexion à la place de quelqu’un.** L’équipe voit l’espace d’un lieu en lecture seule, jamais en se faisant passer pour lui.
9. **Tout est tracé.** Chaque action de l’équipe est inscrite au journal (qui, quoi, quand, pourquoi), visible sur la fiche concernée.
10. **Les automates font le tri, l’humain décide.** SIRET vérifié au registre, photos analysées par Sightengine, doublons détectés : le résultat s’affiche, la décision reste humaine.

## Gagner du temps au quotidien

Validé le 16 décembre. Ce qui rend le back-office rapide quand une seule personne le fait tourner.

| Fonction | Ce qu’elle fait | Où | V1 |
| --- | --- | --- | --- |
| Mode rafale | Après une décision, la relecture suivante s’ouvre toute seule, sans repasser par la file. Activé par défaut, interrupteur en tête de la relecture | Relecture, modération | Oui |
| Annuler pendant 10 secondes | Toute décision (valider, corriger, refuser, exclure, rembourser) attend 10 s avant de partir, avec un bouton « Annuler » et un compte à rebours. Rien n’est envoyé au pro ou au membre pendant ce temps | Partout | Oui |
| Actions groupées | Cocher plusieurs tâches et les valider d’un coup. Seules les tâches sans alerte automatique peuvent être validées en lot ; une tâche avec alerte reste à traiter seule | File de travail | Oui |
| Recherche qui agit | Ctrl K trouve une réservation, un membre, une structure ou une tâche, et propose les actions directement : ouvrir, renvoyer le billet, rembourser, ouvrir dans Stripe, copier le lien. Les actions d’argent redemandent la double authentification | Partout | Oui |
| Fil unique | Sur chaque fiche (membre, structure, réservation), tout ce qui s’est passé dans l’ordre : réservations, paiements, scans, messages, décisions, notes. Filtrable par type | Fiches | Oui |
| Réponses pré-écrites | Les 10 questions les plus fréquentes (billet perdu, horaire changé, remboursement, lieu fermé, points manquants…) avec prénom, réservation, date et montant déjà remplis, modifiables avant envoi | Fiche membre, fiche partenaire | Oui |
| Priorité aux membres qui attendent | À délai égal, une relecture dont l’activité a déjà des membres en liste d’attente ou en favori passe devant ; la raison s’affiche (« 3 membres attendent ») | File de travail | Oui |
| Récap du matin | À 9 h, e-mail et notification : tâches qui dépasseront leur délai aujourd’hui, ce qui s’est passé la nuit, état des tâches automatiques, trois chiffres de la veille. Réglable dans Réglages | E-mail, bandeau de la file | Oui |
| Lien par tâche | Chaque tâche, fiche ou décision a une adresse stable, « Copier le lien » en un clic | Partout | Oui |
| Contrôles qui apprennent | Une structure fiable (3 activités validées sans correction, aucun signalement) passe en relecture allégée | Relecture | Après la V1 |
| Suggestion de décision | Pour les cas simples, l’IA prépare une décision et son motif ; un humain valide toujours | Relecture, support | Après la V1 |
| Version téléphone d’astreinte | File urgente et signalements, gros boutons, mode sombre | Téléphone | Pas pour le moment |

## Rôles de l’équipe Flano

Les trois rôles du socle, précisés écran par écran. Au lancement, Nicolas a les trois ; les rôles servent dès qu’une deuxième personne arrive. Double authentification obligatoire pour tous, clé de sécurité physique recommandée pour Administrateur.

| Écran ou action | Administrateur | Modérateur | Support |
| --- | --- | --- | --- |
| File de travail | Tout | Relectures, modération, signalements | Demandes des membres et des pros |
| Relecture (structures, lieux, activités, bons plans) | Oui | Oui | Lecture |
| Fiche structure | Oui, y compris suspendre | Lecture, notes, suspendre une activité | Lecture, notes |
| Fiche membre, coordonnées masquées | Afficher avec motif | Afficher avec motif | Afficher avec motif |
| Exclure d’Ensemble, bloquer un compte | Oui | Oui | Non |
| Ajuster des points | Oui | Non | Proposer (validé par un Administrateur) |
| Remboursement exceptionnel | Oui, quatre yeux au-delà de 100 € | Non | Proposer |
| Contestations bancaires | Oui | Non | Préparer le dossier |
| Bons plans du jour, catalogue | Oui | Oui | Non |
| Finances de la plateforme, exports | Oui | Non | Non |
| Réglages, listes fermées, équipe Flano | Oui | Non | Non |
| Journal d’activité | Tout | Ses actions | Ses actions |

Tant que Nicolas est seul, le « quatre yeux » se fait avec un délai : l’action préparée attend 1 h et une confirmation par e-mail avant de partir.

## File de travail

La page d’arrivée. Une ligne par tâche, triée par urgence puis par temps restant. Chaque ligne : type, objet (nom de la structure, de l’activité, du membre en prénom et initiale), résumé en une phrase, contrôles automatiques (pastilles vert, orange, rouge), temps restant, personne assignée.

| Type de tâche | Déclencheur (événement) | Délai | Urgence |
| --- | --- | --- | --- |
| Signalement Ensemble | `report.created` sur un message, un profil ou une sortie Ensemble | 1 h (de 9 h à 2 h) | Critique |
| « Bien rentré ? » sans réponse, contact prévenu | `safety.alert_sent` | Immédiat | Critique |
| Versement en échec, compte Stripe bloqué | Webhook Stripe | 24 h | Haute |
| Contestation bancaire | `charge.dispute.created` | Date limite de Stripe moins 2 jours | Haute |
| Paiement en attente plus de 15 min | Tâche automatique | 2 h | Haute |
| Structure à vérifier | `organization.submitted` | 48 h ouvrées | Normale |
| Lieu, activité, bon plan à relire | `*.submitted` | 48 h ouvrées | Normale |
| Photo ou avis signalé | Sightengine ou signalement d’un lieu | 72 h | Normale |
| Demande de rappel d’un pro | Formulaire d’inscription | 1 jour ouvré | Normale |
| Perte de double authentification d’un Propriétaire | Demande au support | 72 h (délai de sécurité) | Normale |
| Assurance expirée, document à relire | `organization_document.uploaded` | 5 jours | Basse |

- **Vues enregistrées** : « Tout », « À moi », « Urgent », « Relectures », « Argent », « Sécurité », avec leur compteur.
- **Prendre une tâche** (« Je m’en occupe ») l’assigne et la verrouille 30 minutes pour éviter que deux personnes la traitent. Une tâche se réassigne ou se met en attente avec une raison (« en attente du pro »), ce qui suspend son délai.
- **Alertes** : une tâche critique déclenche une notification push et un SMS à la personne d’astreinte ; une tâche qui dépasse son délai passe en rouge et alerte l’Administrateur.
- **En tête de page** : nombre de tâches ouvertes, en retard, traitées aujourd’hui, et délai médian de traitement de la semaine.
- **Données** : table `admin_task` (type, objet, événement d’origine, urgence, délai, état `open` → `in_progress` → `waiting` → `done`, assignée à, décision). Une tâche est créée par le serveur à partir d’un événement, jamais à la main, et se ferme toute seule quand l’objet change d’état.

## Relecture

Un écran unique pour les quatre objets relus : structure, lieu, activité, bon plan. Trois colonnes.

- **Gauche, la demande** : la fiche telle que le membre la verra (aperçu app), puis tous les champs. Pour une modification, seuls les champs changés sont surlignés, avec l’ancienne valeur barrée.
- **Centre, les contrôles** : automatiques d’abord, puis une liste à cocher pour l’humain.
- **Droite, le contexte** : la structure (ancienneté, nombre d’activités, part de recommandation, signalements passés, notes internes), et l’historique des relectures de cet objet.

### Contrôles par objet

| Objet | Automatiques | À vérifier par l’humain |
| --- | --- | --- |
| Structure | SIRET ou RNA actif au registre, nom concordant ; compte Stripe vérifié ; antivirus des documents ; doublon (même SIRET, même IBAN, même téléphone) | Justificatif du lieu lisible et au bon nom ; assurance de l’année ; site ou réseau social qui montre un accueil du public |
| Lieu | Adresse trouvée par l’API Adresse, dans la zone ouverte ; 3 photos analysées | Photos réelles du lieu ; accessibilité déclarée crédible ; pas de coordonnées dans les textes |
| Activité | Photos analysées ; mots interdits et coordonnées dans les textes ; prix dans la fourchette de la catégorie ; taux de TVA cohérent avec la catégorie | Titre clair, catégorie juste, description honnête ; public et âge cohérents ; badge éco mérité (si demandé) |
| Bon plan | Réduction entre 10 et 50 % ; coût en points dans les 4 paliers ; validité entre 7 et 90 jours | Offre réelle et compréhensible ; pas de piège (conditions cachées) |

### Décisions

- **Valider** : l’objet passe à l’état suivant, le pro est prévenu (e-mail et notification). Pour une activité, elle entre dans la recommandation dans les 5 minutes.
- **Demander une correction** : motifs pré-écrits (« Photo floue ou avec du texte », « Catégorie à revoir », « Coordonnées dans la description », « Justificatif illisible »…), plusieurs possibles, texte libre en plus. L’objet repasse en `draft` (ou `changes_requested` pour une structure), le délai s’arrête.
- **Refuser** : motif obligatoire et définitif (« Activité non autorisée », « Fausse structure »…). Un refus de structure nécessite un Administrateur.
- **Relecture allégée** : une structure avec 3 activités validées sans correction et aucun signalement voit ses modifications mineures (photos, horaires, texte) publiées tout de suite et relues après coup, dans les 48 h. **Après la V1** : à activer quand le volume l’exige.
- Raccourcis : V, C, R ; J et K pour passer à la relecture suivante sans revenir à la file.

## Partenaires

- **Liste** : toutes les structures, filtrables par état (en attente, vérifiée, suspendue, fermée), fondateur, catégorie, arrondissement, compte Stripe (actif, restreint), santé (voir plus bas). Colonnes : nom, lieux, activités en ligne, ventes du mois, remplissage, part de recommandation, signalements, santé.
- **Score de santé** (calculé, jamais saisi) : vert, orange ou rouge selon le remplissage, les annulations par le lieu, les avis « ne recommande pas », les signalements, les contestations et l’état Stripe. Il sert à repérer un lieu à aider ou à surveiller, pas à sanctionner.

### Fiche structure (vue à 360°)

- **En-tête** : nom, état, fondateur et dates de l’avantage, taux de commission, score de santé, compte Stripe (actif, restreint avec la raison donnée par Stripe), boutons d’action.
- **Onglets** :
  - **Résumé** : chiffres clés du mois, dernières étapes (inscription, validation, première réservation), notes internes épinglées.
  - **Identité et documents** : données légales, statut TVA, documents avec dates d’expiration, acceptations de conditions (version, date).
  - **Lieux et activités** : avec leur état et un lien vers leur relecture.
  - **Équipe** : membres, rôles, double authentification activée ou non (aucun mot de passe ni code visible).
  - **Argent** : ventes, commissions, versements, soldes négatifs, factures, contestations.
  - **Signalements et avis** : ce qui a été signalé et décidé.
  - **Journal** : toutes les actions de la structure et de l’équipe Flano sur elle.
- **Actions** :
  - « Voir l’espace en lecture » : ouvre l’espace partenaire tel que le Propriétaire le voit, en lecture seule, bandeau rouge, inscrit au journal.
  - « Ajouter une note » : interne, jamais visible du pro.
  - « Suspendre une activité » (Modérateur) ou « Suspendre la structure » (Administrateur) : motif obligatoire ; tout disparaît de l’app ; les réservations à venir sont honorées ou remboursées selon le choix fait au moment de la suspension.
  - « Changer le taux de commission » (Administrateur) : avec une date d’effet, jamais rétroactif.
  - « Contacter » : e-mail depuis le back-office, gardé dans l’historique.

## Membres et support

- **Recherche** par prénom et initiale, pseudo, numéro de réservation, code de billet ou de coupon. Jamais par numéro de téléphone complet affiché en clair : la recherche par e-mail ou téléphone exact est possible, le résultat reste masqué.
- **Fiche membre** : prénom, initiale, pseudo, inscription, statut (actif, vérifié pour Ensemble, exclu d’Ensemble, bloqué, en suppression), niveau et points, profil en un mot. Coordonnées masquées (`a•••@g•••.com`) ; « Afficher » demande un motif, inscrit au journal.
- **Onglets** : réservations et billets ; points (mouvements un par un, avec leur motif) ; coupons ; avis ; Ensemble (sorties, signalements reçus et faits) ; notifications envoyées ; journal.
- **Actions** :
  - **Renvoyer le billet** ou l’e-mail de confirmation.
  - **Ajuster des points** : motif dans une liste (geste commercial, erreur de scan, triche), montant plafonné à 500 ; proposé par le Support, validé par un Administrateur.
  - **Remboursement exceptionnel** (hors règle du lieu, payé par Flano) : Administrateur, quatre yeux au-delà de 100 €.
  - **Exclure d’Ensemble** ou **bloquer le compte** : motif obligatoire, durée (7 jours, 30 jours, définitif), message au membre avec la raison et la possibilité de contester (règlement européen sur les services numériques).
  - **Export de ses données** ou **suppression du compte** à sa demande : mêmes règles que dans l’app (socle, Conservation).
- **Répondre à un membre ou à un pro** : en V1, un formulaire « Contacter Flano » dans l’app et dans l’espace partenaire rattache la demande au compte et à la réservation concernée, et crée une tâche « Demande au support » dans la file (délai 1 jour ouvré) ; l’adresse support@ reste en secours et ses e-mails sont rattachés au compte par l’adresse d’envoi. La réponse part par e-mail, avec les réponses pré-écrites ; la fiche affiche les échanges. **Après la V1** : messagerie de support intégrée.

## Réservations, paiements et litiges

- **Recherche** : numéro de réservation, code de billet, identifiant Stripe, structure, date. Résultat : réservation, membre (prénom et initiale), créneau, montants (payé, commission, frais Stripe, versé au lieu), état, historique complet des états, lien direct vers le paiement dans Stripe.
- **Anomalies** (vue dédiée, alimente aussi la file) : paiement en attente depuis plus de 15 minutes, double paiement remboursé automatiquement, webhook Stripe en échec, billet scanné sur deux appareils, écart entre Stripe et la base (contrôle chaque nuit).
- **Contestations bancaires** :
  - Liste avec montant, motif donné par la banque, date limite de réponse, état (`disputed`, `dispute_won`, `dispute_lost`).
  - **Dossier de preuves préparé automatiquement** : réservation, conditions acceptées (version et date), règle d’annulation affichée, billet, scan (heure, appareil), messages envoyés. L’équipe relit, ajoute un mot, envoie à Stripe en un clic.
  - Règle du socle : contestation perdue à la charge du lieu si l’activité n’a pas eu lieu, sinon à la charge de Flano. Le back-office applique la règle et l’affiche avant validation.
- **Rembourser** : intégral ou partiel, motif obligatoire, quatre yeux au-delà de 100 € quand Flano paie. Avoir créé automatiquement. Un remboursement après versement au lieu crée un solde négatif, affiché au lieu (socle).
- **Liste d’attente et places** : vue d’un créneau avec places, réservations, liste d’attente et proposition en cours (qui, jusqu’à quand).

## Modération et sécurité

### Signalements Ensemble (urgents)

- Ouverts en plein écran depuis la file : motif choisi par le membre, message ou profil signalé avec **10 messages de contexte** avant et après, sortie concernée, historique des deux personnes (signalements reçus, exclusions passées).
- **Décisions** : classer sans suite ; avertir ; retirer le message ; exclure d’Ensemble (7 jours, 30 jours, définitif) ; bloquer le compte ; annuler la sortie Ensemble. Chaque décision envoie un message motivé aux personnes concernées, avec voie de contestation. Contestation : réexaminée par une autre personne de l’équipe, ou, tant que Nicolas est seul, par lui au plus tôt 48 h après la décision ; réponse motivée sous 7 jours. Astreinte : de 9 h à 2 h, alerte push et SMS ; sans prise en charge dans les 30 minutes, le compte signalé est mis en pause automatiquement (plus de messages ni de nouvelles sorties Ensemble) jusqu’à la décision.
- **Danger immédiat** (menace, violence) : bouton « Situation grave » qui bloque tout de suite le compte, préserve les messages (ils ne seront pas supprimés à 30 jours) et affiche la marche à suivre (17, plateforme PHAROS). Flano ne contacte jamais la police à la place du membre sans procédure validée par l’avocat.
- **Alerte « Bien rentré ? »** : quand le contact a été prévenu, la tâche reste ouverte jusqu’à la réponse du membre ou de son contact.

### Avis et photos

- **Photos** : celles que Sightengine marque (nudité, violence, texte, visage d’enfant) n’apparaissent pas avant décision ; les autres sont publiées et peuvent être retirées après coup.
- **Avis signalés par un lieu** : le texte, la réservation et le scan sont montrés côte à côte. On retire seulement ce qui enfreint les règles (insultes, données personnelles, hors sujet) ; un avis négatif honnête reste en ligne. Décision motivée envoyée au lieu et au membre.
- **Messages d’information des lieux** : relus après coup par échantillon, et systématiquement s’ils sont signalés.

### Rapport de transparence

Chaque décision de modération est classée par motif. Un tableau annuel (nombre de signalements, décisions, délais) sort en un clic pour l’obligation de transparence du règlement européen sur les services numériques.

## Catalogue et bons plans du jour

### Bons plans du jour

- Chaque jour, 10 bons plans sont montrés dans l’app (socle). Le serveur propose une sélection la veille à 18 h : diversité de catégories et d’arrondissements, stock disponible, pas deux fois le même lieu, rotation sur 7 jours.
- L’écran montre les 10 proposés et une réserve ; l’équipe peut échanger, épingler ou retirer un bon plan, puis « Valider la sélection ». Sans validation à minuit, la proposition part telle quelle.
- Bons plans sponsorisés : créés ici par l’équipe, étiquette « Sponsorisé », financeur et budget renseignés.

### Catalogue de départ

- **Import OpenAgenda et « Que faire à Paris »** : les événements importés arrivent dans une liste à trier (garder, ignorer, fusionner avec un doublon). Un événement gardé est publié sans réservation Flano (lien vers la source), avec la licence de la source affichée.
- **Balades** : créées et modifiées ici (parcours, étapes, durée), sans points (socle).
- **Listes fermées** (catégories, étiquettes, accessibilité) : consultées ici, modifiées seulement par migration (socle).

**Après la V1** : mise en avant payante et campagnes événement (calendrier des emplacements, newsletter du jeudi).

## Finances de la plateforme

Administrateur seulement. Tous les montants viennent de la base, rapprochés chaque nuit avec Stripe.

- **Chiffres du mois** : volume d’affaires (montants payés par les membres), commissions HT et TVA collectée, taux de commission moyen réel, remboursements, contestations (nombre, montant, perdues), frais Stripe payés par Flano, versements aux lieux.
- **Versements** : à venir, envoyés, en échec (avec la raison Stripe et un bouton « Relancer » après correction).
- **Soldes négatifs** : lieux concernés, montant, ancienneté ; au-delà de 60 jours, tâche dans la file pour décider (relance, compensation, abandon).
- **Factures** : factures de commission émises (série FLANO), avoirs, factures des membres émises au nom des lieux ; contrôle automatique qu’aucun numéro ne manque dans une série.
- **Exports** : grand livre (FEC), TVA collectée par mois pour la déclaration, liste des versements. Chaque export est inscrit au journal.
- **Rapprochement** : chaque nuit, chaque paiement, remboursement et versement Stripe est comparé à la base ; un écart crée une tâche « Argent » dans la file.

## Pilotage et page d’état

### Pilotage : la santé de la place de marché

Une page, les chiffres qui disent si Flano marche, chacun avec sa courbe sur 12 semaines.

| Bloc | Indicateurs |
| --- | --- |
| Demande (membres) | Inscrits, actifs dans la semaine, part qui réserve au moins une fois, réservations par membre actif |
| Offre (lieux) | Structures vérifiées, lieux en ligne, activités en ligne, créneaux ouverts la semaine prochaine, part des lieux sans réservation depuis 30 jours |
| Rencontre (liquidité) | Remplissage moyen, part des recherches sans résultat proche, délai entre publication et première réservation |
| Argent | Volume d’affaires, commissions, taux de commission réel, panier moyen |
| Confiance | Part qui recommandent, annulations par les lieux, absents, signalements pour 1 000 réservations, contestations |
| Opérations | Tâches ouvertes et en retard, délai médian par type, part traitée dans le délai |

Filtres : période, arrondissement, catégorie. Les chiffres viennent des vues calculées chaque nuit, et de PostHog pour l’usage de l’app.

### Page d’état (socle)

Dernière sauvegarde et dernier test de restauration, dernier webhook Stripe reçu, tâches automatiques (expiration des places, absents, versements, sélection des bons plans) avec leur dernière exécution, taux d’erreurs de l’heure (Sentry), envois d’e-mails et de SMS (Brevo). Une ligne rouge envoie une alerte à Nicolas.

## Bêta sur invitation

Pendant la bêta fermée (document 06), Réglages porte l’interrupteur `beta_invite_only`. Un onglet **Invitations** (rôle Administrateur) permet de : créer des codes à la main (pour les personnes interviewées, la presse), voir et désactiver les codes des membres et des lieux, consulter la liste d’attente des personnes sans code et leur envoyer un code par lots, suivre qui a invité qui (pour repérer les abus). Toutes ces actions vont au journal. L’interrupteur et l’envoi groupé à la liste d’attente demandent la double authentification.

## Réglages, configuration et journal

- **Paramètres métier** (Administrateur) : commission standard et fondateur, délais (blocage du paiement, liste d’attente, avis), barème des points et bonus, nombre de bons plans par jour, seuils (remboursement, quatre yeux), poids de la recommandation. Le socle dit que ces valeurs sont modifiables sans toucher au code : elles vivent ici.
  - Chaque changement crée une **nouvelle version** avec date d’effet, auteur et motif ; l’ancienne reste consultable ; retour arrière en un clic.
  - Un changement d’argent (commission, seuils) demande une confirmation par double authentification et prend effet au plus tôt le lendemain, jamais rétroactivement.
- **Modèles de messages** : motifs de correction et de refus, e-mails aux pros et aux membres, avec aperçu. Les textes restent dans les fichiers de traduction ; le back-office modifie seulement les motifs.
- **Équipe Flano** : inviter, rôle, double authentification, clé de sécurité, désactiver ; adresses IP autorisées (facultatif).
- **Astreinte** : qui reçoit les alertes critiques, et quand.
- **Journal** : toutes les actions de l’équipe Flano, en ajout seul, gardé 12 mois (socle), filtrable par personne, objet, action. Afficher des coordonnées, exporter, rembourser, exclure, changer un paramètre y figurent toujours.

## Carte technique, critères et services

### Écrans, adresses et fonctions

| Écran | Adresse | Fonctions serveur |
| --- | --- | --- |
| File de travail | `/admin` | `listAdminTasks`, `claimTask`, `releaseTask`, `setTaskWaiting` |
| Relecture | `/admin/relecture/[type]/[id]` | `getReview`, `approve`, `requestChanges`, `reject` |
| Partenaires | `/admin/partenaires`, `/admin/partenaires/[id]` | `listOrganizations`, `getOrganization360`, `addInternalNote`, `suspendActivity`, `suspendOrganization`, `setCommissionRate`, `viewAsOwner` |
| Membres | `/admin/membres/[id]` | `searchMembers`, `revealContact`, `proposePointsAdjustment`, `approvePointsAdjustment`, `excludeFromEnsemble`, `blockAccount` |
| Réservations et litiges | `/admin/reservations`, `/admin/litiges` | `searchBookings`, `adminRefund`, `buildDisputeEvidence`, `submitDisputeEvidence` |
| Modération | `/admin/moderation` | `getReport`, `decideReport`, `markSevere`, `decideReview`, `decidePhoto` |
| Catalogue | `/admin/catalogue`, `/admin/bons-plans-du-jour` | `proposeDailyDeals`, `validateDailyDeals`, `triageImport`, `saveWalk`, `createSponsoredDeal` |
| Finances | `/admin/finances` | `getPlatformFinances`, `retryPayout`, `exportLedger` |
| Pilotage, état | `/admin/pilotage`, `/admin/etat` | `getMarketplaceKpis`, `getSystemStatus` |
| Réglages, journal | `/admin/reglages`, `/admin/journal` | `getConfig`, `proposeConfigChange`, `applyConfigChange`, `rollbackConfig`, `listAuditLog` |
| Gagner du temps | Partout | bulkApprove, scheduleDecision, cancelScheduledDecision, globalSearch, runSearchAction, getTimeline, renderSupportTemplate, sendSupportReply, sendMorningRecap, getPermalink |

**Nouvelles tables** : `admin_task`, `admin_note`, `config_version` (paramètres versionnés), `pending_action` (actions en quatre yeux : préparée par, validée par, expiration), `moderation_decision` (objet, motif, décision, durée, contestation), `contact_reveal` (qui, quel membre, motif, quand), `daily_deal_selection`.

**Tables pour gagner du temps** : `scheduled_decision` (décision en attente 10 s : auteur, action, objet, part à, annulée), `support_template` (titre, texte avec variables), `timeline_event` (vue qui rassemble événements, paiements, scans, messages et décisions d’un objet).

### Sécurité propre au back-office

- Sous-domaine séparé, cookies à part, aucun lien depuis les sites publics, pas d’indexation.
- Comptes de l’équipe Flano séparés des comptes membres et pro ; double authentification obligatoire, clé de sécurité pour Administrateur ; session de 8 h, double authentification redemandée pour toute action d’argent ou d’exclusion.
- Les fonctions `admin*` vérifient le rôle Flano côté serveur et n’utilisent jamais la clé de service de la base dans le navigateur.
- Aucune action ne modifie l’argent directement : elles passent par les mêmes fonctions que l’espace partenaire et Stripe, avec les mêmes contrôles.

### Critères de validation

1. Un événement `activity.submitted` crée une seule tâche, qui se ferme d’elle-même quand l’activité est validée, même depuis un autre écran.
2. Deux personnes ne peuvent pas traiter la même tâche en même temps (verrou de 30 min).
3. Un Support ne peut ni rembourser, ni ajuster des points sans validation, ni voir les finances ; le serveur refuse, même en appelant la fonction directement.
4. Afficher les coordonnées d’un membre sans motif est impossible, et chaque affichage apparaît au journal.
5. Un remboursement exceptionnel de 150 € reste « en attente » tant qu’une seconde personne (ou, seul, la confirmation après 1 h) ne l’a pas validé.
6. Un changement de commission ne s’applique qu’aux réservations créées après sa date d’effet.
7. Le dossier de contestation contient toujours la version des conditions acceptée par le membre et l’heure du scan.
8. Une décision annulée dans les 10 secondes ne laisse aucune trace côté pro ou membre (ni e-mail, ni changement d’état), seulement une ligne au journal.
9. Une validation groupée refuse toute tâche qui porte une alerte automatique, et le dit.
10. Une action de la recherche Ctrl K applique exactement les mêmes contrôles (rôle, double authentification, quatre yeux) que le même bouton sur la fiche.

### Services à prévoir

| Service | Sert à | À faire |
| --- | --- | --- |
| Stripe (tableau de bord, API litiges) | Contestations, versements en échec | Déjà prévu ; activer les webhooks de litiges |
| Brevo (SMS) | Alertes d’astreinte | Crédits SMS déjà dans la to-do |
| Sightengine | Tri des photos | Déjà prévu |
| OpenAgenda | Import du catalogue | Clé d’API gratuite à créer |
| Boîte e-mail de support | Contact membres et pros | Créer support@ avec le nom de domaine |
| Clé de sécurité physique (YubiKey ou équivalent) | Connexion Administrateur | Environ 50 €, à acheter avant la bêta |

### Décisions

| Sujet | Décision |
| --- | --- |
| Fonctions pour gagner du temps (16 déc.) | Mode rafale, annulation pendant 10 s, actions groupées, recherche qui agit, fil unique, réponses pré-écrites, priorité aux membres qui attendent, récap du matin, lien par tâche : en V1. Contrôles qui apprennent et suggestion de décision : après la V1 |
| Version téléphone d’astreinte | Pas pour le moment |
| Numérotation | Ce document devient le 04 ; 05 site Flano Pro ; 06 ordre de construction de la V1, écrit en dernier |
| Délai de relecture affiché aux pros | 48 h ouvrées |
| Quatre yeux tant que Nicolas est seul | Attente d’1 h puis confirmation par un lien reçu par e-mail ; seuil de 100 € pour un remboursement payé par Flano |
| Astreinte des signalements Ensemble | De 9 h à 2 h ; compte signalé mis en pause automatiquement sans prise en charge en 30 min |
| Coordonnées d’un membre | Masquées ; affichage possible avec un motif, inscrit au journal |
| Contact du support | Formulaire dans l’app et l’espace partenaire, plus support@ en secours |
| Bons plans du jour | La sélection proposée part toute seule à minuit si personne ne l’a modifiée |
| Import OpenAgenda et « Que faire à Paris » | Oui, chaque événement trié à la main |
| Score de santé d’un lieu | Interne, jamais montré au lieu |
| Suspension d’une structure | Choix au moment de suspendre : réservations honorées par défaut, remboursées en cas de fraude ou de danger |
| Contestation d’une décision de modération | Réexamen par une autre personne, ou par Nicolas au plus tôt 48 h après ; réponse sous 7 jours |
| Connexion au back-office | Clé de sécurité physique pour l’Administrateur, application d’authentification pour les autres ; session de 8 h |
| Situation grave | Bloquer le compte, conserver les messages, donner à la victime les numéros utiles (17, 3919, PHAROS) ; Flano répond aux réquisitions de la police ; procédure relue par l’avocat |
