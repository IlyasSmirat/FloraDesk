# 🌿 FloraDesk

**FloraDesk** est une application web de gestion de pépinière développée avec HTML, CSS et JavaScript natif (Vanilla JavaScript).

Elle permet de gérer un inventaire de plantes, de suivre les niveaux de stock et de consulter les conditions météorologiques de différentes villes afin d'adapter l'arrosage des plantes.

## ✨ Fonctionnalités

### 📊 Tableau de bord
- Affichage du nombre total de plantes.
- Suivi des informations principales de l'inventaire.
- Visualisation des niveaux de stock.

### 🌱 Gestion des plantes (CRUD)
- Ajouter une nouvelle plante.
- Afficher la liste des plantes.
- Modifier les informations d'une plante.
- Supprimer une plante avec confirmation.
- Validation des formulaires en temps réel.

### 🔎 Recherche, filtrage et tri
- Rechercher une plante par son nom commun ou scientifique.
- Filtrer les plantes par catégorie.
- Trier les plantes selon :
  - Le nom (A-Z / Z-A).
  - Le prix (croissant / décroissant).
  - La quantité en stock (croissante / décroissante).

### ⚠️ Gestion du stock
- Détection des plantes ayant un stock critique.
- Affichage d'un indicateur pour les quantités faibles.

### 🌦️ Informations météorologiques
- Rechercher une ville.
- Afficher la température actuelle.
- Afficher la vitesse du vent.
- Afficher les précipitations.
- Proposer des conseils d'arrosage selon les conditions météorologiques.

### 📭 Gestion des états vides et des erreurs
- Affichage d'un message lorsque l'inventaire est vide.
- Affichage d'un message lorsqu'aucune plante ne correspond à la recherche.
- Gestion des erreurs liées à la récupération des données météorologiques.

### 📱 Interface responsive
- Interface adaptée aux différentes tailles d'écran.
- Navigation simple et intuitive.

## 🛠️ Technologies utilisées

- **HTML5** : structure de l'application.
- **CSS3** : mise en forme et design responsive.
- **JavaScript (ES6+)** : logique et fonctionnalités de l'application.
- **JSON** : stockage des données initiales des plantes.
- **Open-Meteo API** : récupération des informations météorologiques.
- **Git & GitHub** : gestion de versions et collaboration.

## 📁 Structure du projet

```text
FloraDesk/
│
├── assets/
│   └── images/
│
├── css/
│   └── styles.css
│
├── js/
│   ├── main.js
│   ├── data.js
│   ├── dashbord.js
│   ├── inventory.js
│   ├── validation.js
│   └── weather.js
│
├── index.html
├── plants.json
└── README.md
```

## 🚀 Installation et lancement

### 1. Cloner le projet

```bash
git clone https://github.com/IlyasSmirat/FloraDesk.git
```

### 2. Accéder au dossier du projet

```bash
cd FloraDesk
```

### 3. Lancer l'application

- Ouvrir le projet avec Visual Studio Code.
- Installer l'extension **Live Server** si elle n'est pas déjà installée.
- Faire un clic droit sur le fichier `index.html`.
- Sélectionner **Open with Live Server**.

**Remarque :** L'utilisation d'un serveur local est nécessaire pour charger correctement les données du fichier `plants.json` avec `fetch()`.

## 🌦️ API météorologique

FloraDesk utilise deux API gratuites d'Open-Meteo :

- **Geocoding API** : permet de convertir le nom d'une ville en coordonnées géographiques (latitude et longitude).
- **Weather Forecast API** : permet de récupérer les données météorologiques à partir de ces coordonnées.

Aucune clé API n'est nécessaire.

## 🎯 Objectifs pédagogiques

Ce projet permet de mettre en pratique plusieurs concepts du développement web front-end :

- Manipulation du DOM.
- Utilisation des modules JavaScript (`import` / `export`).
- Programmation asynchrone (`async` / `await`).
- Utilisation de l'API Fetch.
- Gestion des erreurs avec `try` / `catch`.
- Manipulation des tableaux (`map`, `filter`, `sort`, `reduce`).
- Validation des formulaires avec les expressions régulières (Regex).
- Gestion des événements.
- Consommation d'API externes.
- Création d'une interface responsive.

## 👨‍💻 Auteur

Projet réalisé dans le cadre d'un apprentissage du développement web front-end.

**Nom du projet :** FloraDesk  
**Type :** Application web de gestion de pépinière