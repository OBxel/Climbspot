# Climbspot

Application web qui répertorie des spots d'escalade en France. On peut chercher un spot, le situer sur une carte et partager son avis en commentaire.

Projet commencé en équipe pendant ma formation en 2020. Je l'ai ensuite fait évoluer seul en 2022 et 2023, puis sécurisé en 2026.

## Fonctionnalités

- Recherche de spots par nom et affichage sur Google Maps
- Fiche détaillée de chaque spot : description, coordonnées, commentaires
- Inscription et connexion par email et mot de passe
- Commentaires réservés aux utilisateurs connectés
- Création, modification et suppression des spots réservées aux administrateurs
- Articles de blog
- API de lecture : `GET /api/spots` et `GET /api/spots/:id`

## Technologies

Node.js 16, Express, MongoDB avec Mongoose, Handlebars, express-session, bcrypt, Google Maps JavaScript API

## Sécurité

- Mots de passe hachés avec bcrypt
- Sessions enregistrées dans MongoDB
- Droits vérifiés côté serveur par les middlewares `requireAuth` et `requireAdmin`
- Rôle `user` attribué à l'inscription, sans possibilité de le choisir
- Clés et mots de passe lus depuis les variables d'environnement

## Installation

Prérequis : Node.js 16 et une base MongoDB.

```bash
git clone https://github.com/OBxel/Climbspot.git
cd Climbspot
npm install
```

Créer un fichier `.env` à la racine :

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/climbspot
SESSION_SECRET=une-longue-phrase-aleatoire
GOOGLE_MAPS_KEY=votre-cle
```

Ajouter les données d'exemple, puis lancer l'application :

```bash
node bin/seeds.js
npm start
```

L'application est disponible sur http://localhost:3000.

Pour obtenir un compte administrateur, créer un compte, passer son champ `role` à `admin` dans la collection `users`, puis se reconnecter.

## Limites connues

- La page de modification du profil n'est pas fonctionnelle
- Les dépendances datent en partie de 2020 et doivent être mises à jour
- Les requêtes ont été vérifiées avec Postman, il n'y a pas encore de tests automatisés

## Équipe

- **Version initiale (2020) :** Olivier Brulé ([OBxel](https://github.com/OBxel)) et les autres contributeurs visibles dans l'historique du dépôt.
- **Évolutions (2022-2023) :** Olivier Brulé, seul : mise en page, connexion à la base, dépendances et configuration.
