# Gestion de Rendez-vous Médicaux

Application fullstack de gestion de patients et rendez-vous médicaux.

## Stack technique
- **Backend**: Node.js, Express, Mongoose, dotenv
- **Frontend**: Angular 17 (standalone components)
- **Base de données**: MongoDB

## Structure du projet
```
gestion-rdv/
├── backend/
│   ├── src/
│   │   ├── models/        Patient.js, Medecin.js, Rendezvous.js
│   │   ├── controllers/   patient, medecin, rendezvous
│   │   ├── routes/        patient, medecin, rendezvous
│   │   ├── middleware/    errorHandler.js
│   │   ├── server.js
│   │   └── seed.js        (données de démonstration)
│   └── .env
└── frontend/
    └── src/app/
        ├── pages/         dashboard, patients, rendezvous, medecins
        ├── services/      patient, medecin, rendezvous
        ├── models/        interfaces TypeScript
        └── components/    navbar
```

## Installation et démarrage

### Prérequis
- Node.js v18+
- MongoDB (local ou Atlas)

### Backend
```bash
cd backend
npm install
# Configurer .env (MONGODB_URI, PORT)
npm run dev          # Démarrer en mode développement
npm run seed         # Charger les données de démonstration
```

### Frontend
```bash
cd frontend
npm install
ng serve             # http://localhost:4200
```

## API REST

### Patients
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /api/patients | Liste (pagination + recherche) |
| GET | /api/patients/:id | Détail |
| POST | /api/patients | Créer |
| PUT | /api/patients/:id | Modifier |
| DELETE | /api/patients/:id | Supprimer |

**Paramètres GET /api/patients**: `?search=nom&page=1&limit=10`

### Médecins
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /api/medecins | Liste |
| GET | /api/medecins/:id | Détail |
| POST | /api/medecins | Créer |
| PUT | /api/medecins/:id | Modifier |
| DELETE | /api/medecins/:id | Supprimer |

### Rendez-vous
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /api/rendezvous | Liste (filtres date/médecin/statut) |
| GET | /api/rendezvous/:id | Détail (avec populate) |
| GET | /api/rendezvous/patient/:id | RDV d'un patient |
| POST | /api/rendezvous | Créer |
| PUT | /api/rendezvous/:id | Modifier |
| DELETE | /api/rendezvous/:id | Supprimer |

**Filtres GET /api/rendezvous**: `?dateDebut=2024-01-01&dateFin=2024-12-31&medecinId=xxx&statut=confirmé`

## Tests API (exemples curl)

```bash
# Créer un patient
curl -X POST http://localhost:3000/api/patients \
  -H "Content-Type: application/json" \
  -d '{"nom":"Dupont","prenom":"Marie","dateNaissance":"1990-05-20","telephone":"22000001"}'

# Lister les patients avec recherche
curl http://localhost:3000/api/patients?search=dupont

# Créer un rendez-vous
curl -X POST http://localhost:3000/api/rendezvous \
  -H "Content-Type: application/json" \
  -d '{"patient":"<id>","medecin":"<id>","date":"2025-05-15","heure":"10:00","motif":"Consultation"}'

# Filtrer les RDV par date
curl "http://localhost:3000/api/rendezvous?dateDebut=2025-05-01&dateFin=2025-05-31"
```

## Fonctionnalités
- CRUD complet Patients, Médecins, Rendez-vous
- Numéro de dossier auto-généré (PAT-0001)
- Recherche patients (nom, prénom, dossier, téléphone)
- Filtrage rendez-vous par date, médecin, statut
- Vue détail patient avec historique de ses rendez-vous
- Formulaire de prise de rendez-vous avec validation
- Populate patient/médecin dans les rendez-vous
- Pagination des patients
- Interface Bootstrap 5 + Bootstrap Icons
