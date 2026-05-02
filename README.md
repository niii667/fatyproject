# CinemaBooking - Application de Réservation de Cinéma

Une application web complète de réservation de billets de cinéma construite avec HTML5, CSS3 et JavaScript.

## Fonctionnalités

- **Page d'accueil** : Présentation des films disponibles avec possibilité de réservation
- **Authentification** : Système d'inscription et de connexion utilisateur
- **Dashboard** : Gestion des réservations et visualisation des billets
- **Base de données locale** : Stockage des données utilisateurs, films et réservations avec localStorage
- **Design responsive** : Interface adaptée aux mobiles et ordinateurs
- **Thème cinéma** : Palette de couleurs marron, beige et dorée

## Structure des fichiers

- `index.html` - Page d'accueil avec grille des films
- `login.html` - Page de connexion
- `signup.html` - Page d'inscription
- `dashboard.html` - Dashboard utilisateur
- `reset.html` - Page de réinitialisation du mot de passe

## Technologies utilisées

- **HTML5** : Structure des pages
- **CSS3** : Styles avec variables CSS personnalisées
- **JavaScript ES6+** : Logique applicative et interactions
- **localStorage** : Base de données côté client
- **Google Fonts** : Polices Playfair Display et DM Sans

## Installation et utilisation

1. **Démarrer le serveur local** :
   ```bash
   python3 -m http.server 8080
   ```

2. **Accéder à l'application** :
   Ouvrez votre navigateur et allez à `http://localhost:8080`

3. **Premiers pas** :
   - Créez un compte via la page d'inscription
   - Connectez-vous avec vos identifiants
   - Explorez les films disponibles sur la page d'accueil
   - Réservez des billets pour vos films préférés
   - Consultez vos réservations dans le dashboard

## Fonctionnalités de la base de données

L'application utilise localStorage pour stocker :

- **Utilisateurs** : Informations des comptes utilisateur
- **Films** : Catalogue des films avec horaires et prix
- **Réservations** : Historique des réservations par utilisateur

### Données initiales

L'application se charge automatiquement avec 3 films d'exemple :
- Avengers: Endgame (Action, 12€)
- Le Grand Bain (Comédie, 10€)
- Parasite (Drame, 11€)

## Architecture

- **Frontend uniquement** : Pas de backend requis
- **Stockage local** : Toutes les données persistent dans le navigateur
- **Authentification simple** : Vérification email/mot de passe
- **Navigation fluide** : Liens entre les pages maintenus

## Développement

Pour modifier l'application :
- Éditez les fichiers HTML directement
- Les styles sont intégrés dans chaque page
- La logique JavaScript est dans des balises `<script>`
- Testez les changements en rechargeant la page

## Support

L'application fonctionne dans tous les navigateurs modernes supportant :
- localStorage
- ES6+ JavaScript
- CSS Variables
- Flexbox/Grid layouts