# 8WEB101 : Projet libre
## Auteurs
- Laure GOLAZ
- Tom MAETIE
## Technologies
  - Java 17 Springboot ([spring.io](https://spring.io/))
  - Three.js ([threejs.org](https://threejs.org))
  - GSap ([gsap.com](https://gsap.com))
  - Tailwind ([tailwindcss.com](https://tailwindcss.com))
## Description
>  Le site web se présentera sous la forme d’un aquarium dans lequel les utilisateurs pourront ajouter des poissons qui nagent dedans. Pour se faire, les visiteurs du site pourront dessiner les motifs du poisson dans une zone prévue à cet effet et les poissons s’ajouteront.

## Architecture

Le dépôt est composé de deux applications indépendantes :

| Dossier     | Rôle                                                        | Port par défaut |
| ----------- | ----------------------------------------------------------- | --------------- |
| `backend/`  | API REST Spring Boot (authentification JWT, gestion des poissons) | 8080      |
| `frontend/` | Interface web (Three.js, GSAP), servie par Vite             | 5173            |

Le frontend appelle l'API à l'adresse `http://localhost:8080`, et le backend n'autorise que l'origine `http://localhost:5173` (CORS). Ces deux ports doivent donc être conservés pour un fonctionnement en local.

## Prérequis

Les outils suivants doivent être installés sur la machine :

| Outil   | Version minimale | Vérification        |
| ------- | ---------------- | ------------------- |
| Git     | toute version récente | `git --version` |
| JDK     | 17               | `java -version`     |
| MySQL   | 8.0              | `mysql --version`   |
| Node.js | 18 (LTS recommandée) | `node -v`       |
| npm     | fourni avec Node.js | `npm -v`         |

Il n'est pas nécessaire d'installer Maven : le projet embarque le Maven Wrapper (`mvnw`), qui télécharge automatiquement la version requise lors du premier lancement.

## Installation

### 1. Récupérer le projet

```bash
git clone https://github.com/Slayziiy/UQAC-2.git
cd UQAC-2
```

### 2. Préparer la base de données

Le backend se connecte à une base MySQL nommée `aquarium`, accessible sur `localhost:3306`. Les tables sont créées automatiquement au premier démarrage (`spring.jpa.hibernate.ddl-auto=update`), mais la base elle-même doit exister au préalable.

Démarrer le serveur MySQL, puis exécuter dans un client SQL (`mysql -u root -p`) :

```sql
CREATE DATABASE aquarium CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Il est recommandé de créer un utilisateur dédié plutôt que d'utiliser `root` :

```sql
CREATE USER 'aquarium_user'@'localhost' IDENTIFIED BY 'mot_de_passe_a_choisir';
GRANT ALL PRIVILEGES ON aquarium.* TO 'aquarium_user'@'localhost';
FLUSH PRIVILEGES;
```

### 3. Configurer les variables d'environnement

Le fichier `backend/src/main/resources/application.properties` lit trois variables d'environnement. Aucune valeur par défaut n'est prévue : l'application ne démarre pas si l'une d'elles est absente.

| Variable       | Description                                                                 |
| -------------- | --------------------------------------------------------------------------- |
| `BDD_USERNAME` | Nom de l'utilisateur MySQL                                                  |
| `BDD_PASSWORD` | Mot de passe de l'utilisateur MySQL                                         |
| `JWT_SECRET`   | Clé secrète utilisée pour signer les jetons JWT (HS256). Elle doit contenir au minimum 32 caractères. |

Exemple de génération d'une clé aléatoire adaptée :

```bash
openssl rand -base64 48
```

Définition des variables pour la session de terminal courante :

**Linux / macOS (bash, zsh)**

```bash
export BDD_USERNAME=aquarium_user
export BDD_PASSWORD=mot_de_passe_a_choisir
export JWT_SECRET=une_cle_secrete_d_au_moins_32_caracteres
```

**Windows (PowerShell)**

```powershell
$env:BDD_USERNAME = "aquarium_user"
$env:BDD_PASSWORD = "mot_de_passe_a_choisir"
$env:JWT_SECRET   = "une_cle_secrete_d_au_moins_32_caracteres"
```

**Windows (Invite de commandes)**

```bat
set BDD_USERNAME=aquarium_user
set BDD_PASSWORD=mot_de_passe_a_choisir
set JWT_SECRET=une_cle_secrete_d_au_moins_32_caracteres
```

Ces variables ne sont valables que pour la fenêtre de terminal dans laquelle elles ont été définies. Le backend doit être lancé depuis cette même fenêtre. Avec IntelliJ IDEA ou VS Code, elles peuvent être déclarées dans la configuration d'exécution de l'application.

## Lancement

Deux terminaux sont nécessaires : un pour le backend, un pour le frontend.

### Backend

Depuis la racine du dépôt :

```bash
cd backend
```

**Linux / macOS**

```bash
chmod +x mvnw
./mvnw spring-boot:run
```

**Windows**

```bat
mvnw.cmd spring-boot:run
```

Le premier démarrage télécharge Maven et les dépendances, ce qui peut prendre quelques minutes. Le backend est prêt lorsque la console affiche un message du type `Started AquariumApplication`. L'API est alors disponible sur `http://localhost:8080`.

### Frontend

Depuis la racine du dépôt, dans un second terminal :

```bash
cd frontend
npm install
npx vite
```

Le serveur de développement démarre sur `http://localhost:5173`. Vite est nécessaire car le code source utilise des imports de modules (`three`, `gsap`) qui ne peuvent pas être résolus par un simple serveur de fichiers statiques. Si le port 5173 est déjà utilisé, Vite en choisit un autre : il faut alors libérer le port 5173 ou adapter l'origine autorisée dans `backend/src/main/java/ca/uqac/aquarium/config/SecurityConfig.java`.

### Accès à l'application

Ouvrir `http://localhost:5173` dans un navigateur. Les pages disponibles sont :

| Page            | URL                                         |
| --------------- | ------------------------------------------- |
| Accueil         | `http://localhost:5173/`                    |
| Inscription     | `http://localhost:5173/pages/inscription.html` |
| Connexion       | `http://localhost:5173/pages/connexion.html`   |
| Aquarium        | `http://localhost:5173/pages/aquarium.html`    |

Parcours conseillé pour une première utilisation : créer un compte depuis la page d'inscription, puis dessiner et ajouter son poisson depuis la page de l'aquarium. Un navigateur récent avec WebGL activé est requis pour l'affichage 3D.

## API

Toutes les routes sont préfixées par `/api`.

| Méthode | Route             | Authentification | Description                              |
| :------ | ----------------- | :--------------: | ---------------------------------------- |
| POST    | `/auth/register`  | Non              | Création d'un compte, retourne un jeton JWT |
| POST    | `/auth/login`     | Non              | Connexion, retourne un jeton JWT         |
| GET     | `/fishes`         | Non              | Liste de tous les poissons               |
| GET     | `/fishes/{id}`    | Non              | Détail d'un poisson                      |
| GET     | `/fishes/me`      | Oui              | Poisson de l'utilisateur connecté        |
| POST    | `/fishes`         | Oui              | Création du poisson de l'utilisateur     |
| PUT     | `/fishes/me`      | Oui              | Modification du poisson de l'utilisateur |
| DELETE  | `/fishes/me`      | Oui              | Suppression du poisson de l'utilisateur  |

Les routes protégées attendent l'en-tête `Authorization: Bearer <jeton>`. Les jetons expirent après une heure. Chaque utilisateur ne peut posséder qu'un seul poisson. Les routes d'authentification sont soumises à une limitation de débit, configurable dans `application.properties` (`app.rate.limit` et `app.rate.durationinms`).

## Dépannage

| Symptôme | Cause probable | Solution |
| -------- | -------------- | -------- |
| `Could not resolve placeholder 'JWT_SECRET'` (ou `BDD_USERNAME`, `BDD_PASSWORD`) au démarrage | Variable d'environnement non définie dans le terminal courant | Redéfinir les variables (étape 3) puis relancer depuis le même terminal |
| `Unknown database 'aquarium'` | La base n'a pas été créée | Exécuter la commande `CREATE DATABASE` de l'étape 2 |
| `Access denied for user` | Identifiants MySQL incorrects | Vérifier `BDD_USERNAME` et `BDD_PASSWORD` ainsi que les droits de l'utilisateur |
| `Communications link failure` ou `Connection refused` | Le serveur MySQL n'est pas démarré, ou n'écoute pas sur le port 3306 | Démarrer le service MySQL et vérifier le port |
| `Permission denied` sur `./mvnw` | Le script n'est pas exécutable (Linux / macOS) | `chmod +x mvnw`, ou lancer `sh mvnw spring-boot:run` |
| `Port 8080 was already in use` | Un autre programme utilise le port | Arrêter ce programme, ou ajouter `server.port=<port>` dans `application.properties` et adapter les URL dans `frontend/src/` |
| Erreur CORS dans la console du navigateur | Le frontend n'est pas servi sur `http://localhost:5173` | Servir le frontend sur le port 5173, ou modifier l'origine autorisée dans `SecurityConfig.java` |
| Erreur réseau lors de l'inscription ou de la connexion | Le backend n'est pas démarré | Vérifier que le backend tourne sur le port 8080 |
| `Unsupported class file major version` ou erreur de compilation Java | JDK inférieur à 17 | Installer un JDK 17 ou supérieur et vérifier `JAVA_HOME` |
