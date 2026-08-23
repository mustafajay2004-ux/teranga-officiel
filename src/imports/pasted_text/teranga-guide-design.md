Agis en tant que Senior Lead Designer UI/UX, Product Designer et Développeur Frontend React spécialisé dans les marketplaces modernes et les applications mobiles/web de réservation.

Tu dois concevoir l'interface complète d'une plateforme appelée provisoirement "Teranga Guide", une marketplace permettant aux touristes de découvrir le Sénégal et de réserver facilement des guides touristiques locaux vérifiés.

L'application met en relation deux types d'utilisateurs :

1. TOURISTES
   Ils recherchent des destinations, découvrent les guides disponibles, consultent leurs profils, voient leurs disponibilités, réservent une visite et paient directement depuis la plateforme.

2. GUIDES
   Ils créent leur profil professionnel, indiquent leurs destinations, langues, tarifs et disponibilités, reçoivent des demandes de réservation, acceptent ou refusent les demandes et suivent leurs revenus.

L'expérience principale doit être extrêmement simple :

DESTINATION → GUIDES DISPONIBLES → PROFIL DU GUIDE → CRÉNEAU → RÉSERVATION → PAIEMENT → VISITE → AVIS

L'application doit donner immédiatement une impression de confiance, de tourisme premium, de modernité et d'authenticité sénégalaise.

---

1. CHARTE GRAPHIQUE & DESIGN SYSTEM

---

Créer une identité visuelle moderne inspirée du Sénégal sans tomber dans un design touristique cliché.

COULEUR PRINCIPALE :

* Vert profond : #0F766E

COULEUR SECONDAIRE :

* Or / sable : #D4A72C

COULEUR D'ACCENT :

* Bleu océan : #0284C7

ARRIÈRE-PLAN :

* #F8FAFC

CARTES :

* #FFFFFF

TEXTE PRINCIPAL :

* #111827

TEXTE SECONDAIRE :

* #64748B

BORDURES :

* #E2E8F0

ÉTAT DISPONIBLE :

* Vert : #16A34A

ÉTAT OCCUPÉ :

* Rouge : #DC2626

Utiliser des couleurs pastel très légères pour les badges et les informations secondaires.

ARRONDIS :

* rounded-2xl pour les cartes principales
* rounded-xl pour les boutons et champs
* rounded-full pour les badges et avatars

OMBRES :

* shadow-sm principalement
* shadow-md uniquement pour les éléments flottants ou importants

INTERDICTION TOTALE D'UTILISER DES ÉMOJIS SYSTÈME DANS L'INTERFACE.

RÈGLE DES ICÔNES :
Utiliser exclusivement la librairie "lucide-react".

Utiliser des icônes de 20px ou 24px.
Les icônes doivent être intégrées dans des conteneurs propres et modernes lorsque nécessaire.

---

2. STYLE VISUEL

---

L'application doit ressembler à une véritable startup touristique internationale.

Éviter :

* les interfaces génériques
* les designs ressemblant à un dashboard administratif
* les couleurs trop nombreuses
* les cartes surchargées
* les énormes boutons
* les gradients excessifs
* les émojis
* les illustrations enfantines

Privilégier :

* grandes photographies touristiques du Sénégal
* espaces blancs généreux
* typographie moderne
* hiérarchie visuelle forte
* cartes élégantes
* badges minimalistes
* boutons très lisibles
* micro-interactions
* animations subtiles
* informations importantes immédiatement visibles

Le design doit être parfaitement responsive sur desktop, tablette et mobile.

---

3. STRUCTURE GLOBALE

---

Créer deux expériences principales :

A. ESPACE TOURISTE
B. ESPACE GUIDE

Créer également une interface d'administration séparée pour les administrateurs de la plateforme.

---

4. PAGE D'ACCUEIL TOURISTE

---

Créer une landing page immersive.

Hero principal :

Grande photographie du Sénégal en arrière-plan.

Titre :

"Discover Senegal with a local guide."

Sous-titre :

"Explore Senegal's history, culture and hidden places with trusted local guides."

Barre de recherche centrale :

"Where do you want to go?"

Permettre de rechercher :

* Île de Gorée
* Lac Rose
* Dakar
* Saint-Louis
* Saly
* Casamance
* etc.

Ajouter un bouton principal :

"Find a guide"

Sous la recherche, afficher des destinations populaires sous forme de cartes photographiques.

Exemples :

* Gorée Island
* Dakar
* Lake Retba
* Saint-Louis
* Bandia Reserve

---

5. PAGE DESTINATION

---

Lorsqu'un utilisateur sélectionne une destination, afficher :

Grande image de la destination.

Nom :
"Île de Gorée"

Description courte.

Informations :

* durée moyenne
* nombre de guides disponibles
* langues disponibles
* prix à partir de

Afficher ensuite :

"Available guides"

Créer une grille de guides.

Chaque carte doit contenir :

* photo du guide
* prénom + nom
* badge "Verified Guide"
* note
* nombre de visites
* langues
* spécialité
* prix
* distance
* statut de disponibilité

Exemple :

Mamadou Diop
Verified Guide
4.9
128 tours
French · English · Wolof
History & Culture
25,000 FCFA
Available now

Ajouter un indicateur très visible :

● Available now

ou :

● Busy until 16:00

IMPORTANT :

Un guide qui est actuellement réservé ne doit PAS apparaître comme immédiatement disponible.

---

6. PAGE PROFIL DU GUIDE

---

Créer une page de profil premium.

Header :

Grande photo du guide.

Nom complet.

Badge :

"Verified Guide"

Note :
4.9 / 5

Nombre de visites :
128 tours completed

Afficher :

"About me"

Présentation du guide.

"Languages"

Badges :
French
English
Wolof
Spanish

"Specialties"

Exemples :
History
Culture
Architecture
Food
Nature

"Destinations"

Afficher les destinations couvertes par le guide.

"Reviews"

Afficher les avis des touristes.

Créer une section sticky de réservation sur desktop.

Afficher :

Price
Duration
Available dates

Bouton principal :

"Book this guide"

---

7. PAGE RÉSERVATION

---

Créer un processus de réservation extrêmement simple.

Étape 1 :

Choose date

Calendrier moderne.

Étape 2 :

Choose time

Afficher uniquement les créneaux réellement disponibles.

Étape 3 :

Number of people

Sélecteur :

* 1
* 2
* 3
* 4
* 5+

Étape 4 :

Summary

Afficher :

Guide
Destination
Date
Time
Duration
Number of people

Prix total.

Exemple :

Tour price : 30,000 FCFA

Platform fee : inclus

Total : 30,000 FCFA

Bouton :

"Continue to payment"

---

8. PAGE PAIEMENT

---

Créer une interface de paiement extrêmement rassurante.

Afficher le résumé de la réservation.

Méthodes de paiement :

* Mobile Money
* Carte bancaire
* autres moyens disponibles selon le marché

Afficher clairement :

"Secure payment"

Après paiement réussi :

Créer un écran de confirmation très propre.

"Your tour is confirmed."

Afficher :

* guide
* destination
* date
* heure
* lieu de rendez-vous

Bouton :

"View booking"

---

9. PAGE MES RÉSERVATIONS

---

Créer une page permettant au touriste de suivre toutes ses réservations.

Onglets :

Upcoming
Completed
Cancelled

Chaque réservation doit être présentée dans une carte.

Afficher :

Destination
Guide
Date
Time
Status
Price

Statuts :

Confirmed
In progress
Completed
Cancelled

Ajouter un bouton :

"View details"

---

10. PAGE DÉTAIL D'UNE RÉSERVATION

---

Afficher toutes les informations.

Guide.

Destination.

Date.

Heure.

Lieu de rendez-vous.

Prix.

Statut.

Créer également un espace permettant au touriste de contacter le guide uniquement lorsque cela est pertinent pour la réservation.

Ajouter :

"Message guide"

Afficher une carte avec le lieu de rendez-vous.

---

11. PAGE AVIS

---

Après une visite terminée, afficher une demande :

"How was your experience?"

Permettre de donner :

1 à 5 étoiles.

Puis :

"Tell us about your experience"

Champ texte.

Bouton :

"Submit review"

Une réservation ne doit pouvoir recevoir qu'un seul avis du touriste.

---

12. ESPACE GUIDE — DASHBOARD

---

Créer une interface totalement différente de l'espace touriste, mais utilisant le même design system.

Header :

"Good morning, Mamadou"

Afficher :

Today's tours
Upcoming bookings
Today's earnings
Rating

Créer une grande carte :

"Your availability"

Afficher clairement :

AVAILABLE

avec un toggle permettant au guide de se rendre disponible ou indisponible.

Créer une section :

"Today's schedule"

Timeline des visites.

Exemple :

10:00
Gorée Island Tour
2 guests
Confirmed

15:00
Gorée Island Tour
3 guests
Confirmed

---

13. ESPACE GUIDE — DEMANDES

---

Créer une page :

"Booking requests"

Chaque demande affiche :

Tourist
Destination
Date
Time
Number of people
Price

Deux boutons :

"Accept"

"Decline"

Lorsqu'un guide accepte une réservation, son créneau devient automatiquement indisponible.

Empêcher toute double réservation du même guide sur le même créneau.

---

14. ESPACE GUIDE — CALENDRIER

---

Créer un calendrier professionnel.

Afficher :

* réservations
* disponibilités
* périodes bloquées

Utiliser différentes couleurs pour distinguer :

Available
Booked
Blocked

Le guide doit pouvoir sélectionner une période pendant laquelle il est disponible.

---

15. ESPACE GUIDE — REVENUS

---

Créer un dashboard financier simple.

Afficher :

Today's earnings
This week
This month
Total earnings

Créer un graphique d'évolution des revenus.

Afficher également :

Completed tours
Pending payments
Platform commission
Net earnings

Exemple :

Tour price : 30,000 FCFA
Platform commission : 15%
Your earnings : 25,500 FCFA

Présenter ces informations de façon claire et transparente.

---

16. ESPACE GUIDE — PROFIL

---

Le guide peut modifier :

Photo
Nom
Bio
Langues
Spécialités
Destinations
Prix
Durée des visites

Afficher un badge de vérification.

Créer une section :

"Verification"

Afficher :

Identity verified
Phone verified
Professional information verified

Utiliser exclusivement des icônes Lucide.

---

17. ESPACE GUIDE — AVIS

---

Afficher :

Average rating
Total reviews

Puis une répartition :

5 stars
4 stars
3 stars
2 stars
1 star

Afficher les commentaires récents des touristes.

---

18. PAGE RECHERCHE

---

Créer une recherche avancée.

Filtres :

Destination
Date
Time
Price
Language
Rating
Specialty
Availability

Créer une interface très simple sur mobile.

Le filtre :

"Available now"

doit être particulièrement visible.

---

19. CARTE ET LOCALISATION

---

Prévoir une interface cartographique moderne.

Afficher les guides disponibles autour d'une destination.

Chaque guide peut être représenté par un marker.

Lorsqu'un utilisateur sélectionne un marker :

Afficher une petite carte :

Guide photo
Name
Rating
Price
Availability

Bouton :

"View guide"

La localisation doit être utilisée uniquement lorsque cela apporte une vraie valeur à la recherche.

---

20. NOTIFICATIONS

---

Créer une page de notifications.

Utiliser exclusivement des icônes Lucide :

Bell
Calendar
CheckCircle
MessageSquare
CreditCard
Star

Types de notifications :

Booking confirmed
Booking request
Booking cancelled
Payment successful
Upcoming tour
New review

Les notifications non lues doivent avoir un fond légèrement teinté.

---

21. ADMIN DASHBOARD

---

Créer une interface d'administration séparée.

Dashboard :

Total tourists
Total guides
Active guides
Bookings today
Revenue
Platform commission

Créer une section :

"Guide verification"

L'administrateur peut :

View guide
Review documents
Approve
Reject
Suspend

Créer également :

Bookings management
Users management
Destinations management
Payments
Reviews
Reports

---

22. RESPONSIVE DESIGN

---

Desktop :

Sidebar + contenu principal.

Tablet :

Navigation simplifiée.

Mobile :

Bottom navigation avec icônes Lucide.

Navigation mobile :

Home
Explore
Bookings
Messages
Profile

Les cartes doivent passer automatiquement en une colonne.

Les filtres doivent devenir un panneau modal ou bottom sheet.

Le bouton de réservation doit rester facilement accessible.

---

23. ÉTATS DE L'APPLICATION

---

Créer également les états suivants :

Loading
Empty
Error
Success

Exemples :

Aucun guide disponible :

"No guides are available for this time."

Erreur :

"Something went wrong. Please try again."

Réservation réussie :

"Your booking is confirmed."

Créer des skeleton loaders modernes plutôt que des écrans vides.

---

24. RÈGLES IMPORTANTES POUR L'UX

---

La réservation doit être réalisable en très peu d'étapes.

Le prix doit toujours être visible avant le paiement.

Le statut du guide doit être immédiatement compréhensible.

La vérification du guide doit être visible.

Les avis doivent être facilement accessibles.

Les informations importantes ne doivent jamais être cachées derrière plusieurs menus.

Ne jamais surcharger les pages.

Utiliser généreusement :

gap-6
space-y-6
p-6
p-8

Éviter les contenus collés aux bords.

Respecter systématiquement les safe areas sur mobile.

Aucun élément ne doit être caché sous le header ou la navigation.

---

25. ICÔNES

---

INTERDICTION ABSOLUE DES ÉMOJIS SYSTÈME.

Utiliser exclusivement lucide-react.

Exemples :

MapPin
Search
Calendar
Clock
Star
ShieldCheck
User
Users
MessageSquare
Bell
CreditCard
Wallet
Globe
Languages
Navigation
CheckCircle
XCircle
ChevronRight
Filter
Menu
Home
Compass
Heart
Settings
LogOut

Toutes les icônes doivent avoir une taille cohérente de 20px ou 24px.

---

26. OBJECTIF FINAL

---

Le produit final doit donner l'impression d'une véritable startup touristique internationale.

Il doit être :

Premium
Fiable
Simple
Rapide
Moderne
Accessible
Professionnel

L'utilisateur doit comprendre en quelques secondes :

"Je suis au Sénégal → je choisis ce que je veux visiter → je trouve un guide disponible → je réserve → je paie → je découvre le Sénégal."

NE PAS créer une simple application de tourisme statique.

Créer une véritable MARKETPLACE avec :

TOURISTES
↕
GUIDES
↕
DESTINATIONS
↕
RÉSERVATIONS
↕
PAIEMENTS
↕
AVIS

L'architecture visuelle doit être suffisamment propre et modulaire pour permettre ensuite une implémentation réelle en React, avec Supabase comme backend.

Créer des données réalistes de démonstration afin que les écrans semblent immédiatement fonctionnels.

Le résultat final doit être digne d'un produit pouvant être présenté à des investisseurs, des guides professionnels et des touristes internationaux.
