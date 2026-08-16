# CRM Lead & Contact Management System

A full-stack CRM-style web application for managing customer leads, contacts, and deal pipelines — built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- Create, view, update, and delete **leads** with deal stage tracking (New → Contacted → Qualified → Proposal Sent → Negotiation → Won/Lost)
- Create, view, update, and delete **contacts**, optionally linked to a lead
- Search and filter leads by name, email, company, or deal stage
- Pipeline dashboard showing deal count and total value per stage (via MongoDB aggregation)
- RESTful API built with Express and Mongoose
- Responsive React front end with client-side routing

## Tech Stack

- **Frontend:** React, React Router, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose ODM)

## Project Structure

```
crm-lead-management/
├── backend/
│   ├── controllers/       # Business logic for leads & contacts
│   ├── models/            # Mongoose schemas
│   ├── routes/            # Express route definitions
│   ├── server.js          # App entry point
│   └── .env.example
└── frontend/
    ├── public/
    └── src/
        ├── api/            # Axios client
        ├── components/     # LeadList, LeadForm, ContactList, ContactForm, PipelineDashboard
        └── App.js
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB running locally or a MongoDB Atlas connection string

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env    # then edit MONGO_URI if needed
npm run dev              # starts on http://localhost:5000
```

### Frontend Setup
```bash
cd frontend
npm install
npm start                 # starts on http://localhost:3000
```

The frontend expects the API at `http://localhost:5000/api` by default. Override with a `REACT_APP_API_URL` environment variable if needed.

## API Endpoints

| Method | Endpoint                  | Description                     |
|--------|----------------------------|----------------------------------|
| GET    | /api/leads                | List leads (supports `?stage=` & `?search=`) |
| GET    | /api/leads/:id             | Get a single lead               |
| POST   | /api/leads                 | Create a lead                   |
| PUT    | /api/leads/:id              | Update a lead                   |
| DELETE | /api/leads/:id              | Delete a lead                   |
| GET    | /api/leads/stats/pipeline   | Pipeline stats grouped by stage |
| GET    | /api/contacts              | List contacts (supports `?search=`) |
| POST   | /api/contacts               | Create a contact                |
| PUT    | /api/contacts/:id            | Update a contact                |
| DELETE | /api/contacts/:id            | Delete a contact                |

## License
MIT
