# Mood & Activity Generator

Une application web qui suggère des activités personnalisées selon ton humeur, avec la possibilité d'ajouter, modifier et supprimer des activités.

---

## Stack utilisée

- **Backend** : Node.js / Express
- **Frontend** : HTML, CSS, JavaScript (Vanilla)
- **Stockage** : JSON (data.json)

---

## Structure du projet

```
projet/
├── public/
│   ├── index.html      # Interface utilisateur
│   ├── script.js       # Logique frontend (fetch, DOM)
│   └── style.css       # Styles et animations
├── server.js           # Serveur Express + routes API
├── data.json           # Base de données JSON
├── package.json
└── README.md
```

---

## Installation et lancement

### 1. Cloner le projet

```bash
git clone https://github.com/ton-username/mood-activity-generator.git
cd mood-activity-generator
```

### 2. Installer les dépendances

```bash
npm install express cors
```

### 3. Lancer le serveur

```bash
node server.js
```

### 4. Ouvrir dans le navigateur

```
http://localhost:3000
```

---

## Routes API

| Méthode | Route | Description |
|--------|-------|-------------|
| `GET` | `/api/activity?mood=happy` | Retourne une activité aléatoire selon le mood |
| `GET` | `/api/activities?mood=happy` | Retourne toutes les activités d'un mood |
| `POST` | `/api/activity` | Ajoute une nouvelle activité |
| `PUT` | `/api/activity` | Modifie une activité existante (par index) |
| `DELETE` | `/api/activity` | Supprime une activité (par index) |

---

## Exemples de requêtes

### POST – Ajouter une activité
```json
{
  "mood": "happy",
  "activity": "Faire du vélo ",
  "color": "#FFD700"
}
```

### PUT – Modifier une activité
```json
{
  "mood": "happy",
  "index": 0,
  "activity": "Lire un livre ",
  "color": "#90EE90"
}
```

### DELETE – Supprimer une activité
```json
{
  "mood": "happy",
  "index": 0
}
```

---

##  Fonctionnalités

-  Génération aléatoire d'activité selon l'humeur
-  Changement de couleur de fond dynamique
-  Animation d'emojis flottants selon le mood
-  Ajout d'une activité personnalisée
-  Modification d'une activité existante
-  Suppression d'une activité
-  Persistance des données dans `data.json`

---

## Auteur

Projet réalisé dans le cadre d'un mini-projet Node.js / Express.