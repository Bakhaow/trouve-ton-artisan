# Trouve ton Artisan (TTA)

Plateforme de mise en relation avec les artisans d'Auvergne-Rhône-Alpes.

## Architecture

### Frontend

- **React 18** avec Vite
- **MUI (Material-UI)** pour les composants UI
- **React Router** pour la navigation
- **Axios** pour les appels API

### Backend

- **Node.js** avec Express
- **MySQL** pour la base de données
- **Helmert** pour la sécurité HTTP
- **CORS** et **rate-limit** pour les restrictions

## Installation et Lancement

### Backend

```bash
cd backend
npm install
npm start
# Serveur API disponible sur http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm start
# Application disponible sur http://localhost:5173
```

## Structure du projet

```
end/
├── backend/
│   ├── routes/
│   │   ├── artisans.js
│   │   ├── categories.js
│   │   └── contact.js
│   ├── controllers/
│   │   └── artisanController.js
│   ├── models/
│   │   ├── artisan.js
│   │   ├── category.js
│   │   └── speciality.js
│   ├── server.js
│   └── schema.sql
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home/
│   │   │   ├── ArtisanList/
│   │   │   ├── ArtisanDetail/
│   │   │   └── NotFound/
│   │   ├── components/
│   │   │   ├── Header/
│   │   │   ├── Footer/
│   │   │   └── ArtisanCard/
│   │   ├── services/
│   │   │   └── api.js
│   │   └── styles/
│   │       └── index.css
│   ├── vite.config.js
│   └── package.json
├── README.md
└── package.json
```

## Fonctionnalités

- Recherche d'artisans par nom, catégorie ou spécialité
- Affichage des 3 artisans du mois
- Filtre par catégorie
- Formulaire de contact
- Affichage des détails d'un artisan

## Technologies utilisées

- **Frontend**: React, Vite, MUI, React Router
- **Backend**: Node.js, Express, MySQL
- **API**: RESTful avec validation des paramètres

## License

UNLICENSED