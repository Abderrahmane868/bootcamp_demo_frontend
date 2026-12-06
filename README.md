# Notes App — Frontend

A web application for managing personal notes, providing a simple interface for authentication and note management. Built as the frontend of a full-stack application powered by a custom FastAPI backend.

## 🚀 Live Application

- **Website:** [Visit the application](https://notes-app-demo55.vercel.app/)
- **Backend API:** [API URL](https://bootcamp-demo-backend-72aw.onrender.com/)
- **API Documentation:** [Swagger UI](https://bootcamp-demo-backend-72aw.onrender.com//docs)

## ✨ Features

### Landing Page
- Introduction to the application.
- Overview of its main features.
- Navigation to authentication pages.

### Authentication
- User registration.
- User login.
- Secure cookie-based authentication.
- Logout functionality.

### Dashboard
- View personal notes.
- Create new notes.
- Edit existing notes.
- Delete notes.
- Filter notes.

### Profile
- View user information.
- Manage account-related information.

## 🛠️  Tech Stack

- **Frontend Framework:** [Next.js]
- **Styling:** [Tailwind CSS]
- **API Integration:** [Axios]
- **Backend:** FastAPI
- **Database:** PostgreSQL (Neon)

## 📁 Project Structure

```text
frontend/
├── public/
├── src/
│   ├── components/
│   ├── app/
│   └── lib/
├── package.json
└── README.md
```


## ⚙️  Getting Started

### Prerequisites

- Node.js
- npm

### 1. Clone the repository

```bash
git clone https://github.com/Abderrahmane868/bootcamp_demo_frontend
cd bootcamp_demo_frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root based on the provided example.

### 4. Run the development server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:3000
```

## 🔗 Application Architecture

The frontend communicates with the FastAPI backend through HTTP requests.

```text
                User
                 |
                 v
          Frontend (Vercel)
                 |
                 | API Requests
                 v
          Backend (Render)
                 |
                 | SQLAlchemy
                 v
           Neon PostgreSQL
```

## 🔐 Authentication

The application uses cookie-based authentication.

Authentication is handled by the backend, which issues JWT tokens through HTTP-only cookies. The frontend communicates with protected endpoints using credentialed requests.

## ☁️  Deployment

The frontend is deployed on **Vercel**.

The production infrastructure consists of:

- **Vercel:** Frontend hosting.
- **Render:** Backend hosting.
- **Neon:** PostgreSQL database hosting.

Make sure the backend CORS configuration allows the deployed frontend origin and supports credentials.

---

Part of a full-stack Notes application developed as a practical backend workshop project.
