# KINETIX: Gym Management System

A full-stack gym management web application built as a **Final Year Project**. KINETIX gives gym owners an admin dashboard to manage members, trainers, schedules and sales, and gives visitors a modern public website to explore classes, trainers and membership plans.

> **Project status:** Frontend in active development. Backend (Node.js + MySQL) is planned.

---

## Features

### Public website
- Home page with intro animation
- About, Our Story, Team and Trainer detail pages
- Classes, class details and schedule
- Membership plans
- Services (personal training, nutrition, smoothie bar, locker rooms and more)
- Gallery, FAQ and Contact pages
- Login and Signup pages

### Admin dashboard
- Dashboard overview
- Members and trainer management
- Batch schedule
- Workout plans and diet plans
- Exercise library and exercise details
- Locker management
- Point of Sale (POS)
- Reports and settings

### Planned
- Trainer dashboard and Member dashboard
- JWT authentication with role-based access (Admin, Trainer, Member)
- REST API with MySQL database
- Site-wide theme (Appearance settings)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js (Vite), React Router v6, Global CSS |
| State management | Redux Toolkit (planned) |
| Forms | React Hook Form + Zod (planned) |
| Icons | Lucide React |
| Backend | Node.js (planned) |
| Database | MySQL (planned) |
| Authentication | JWT + bcrypt (planned) |

---

## Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS version)
- [Git](https://git-scm.com/)

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/imanakbar933-cyber/kinetix-gym-management.git
cd kinetix-gym-management

# 2. Switch to the develop branch
git checkout develop

# 3. Install frontend dependencies
cd frontend
npm install

# 4. Start the development server
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

---

## Folder Structure

```
kinetix-gym-management/
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── common/        shared small components
│       │   ├── layout/        Navbar, Footer, dashboard sidebar and navbar
│       │   ├── auth/          login form
│       │   ├── public/        public website components (by page)
│       │   └── admin/         admin dashboard components
│       ├── pages/
│       │   ├── public/        public website pages
│       │   ├── auth/          Login and SignUp
│       │   └── admin/         admin dashboard pages
│       ├── data/              mock data (until the backend is ready)
│       └── styles/            global CSS
├── backend/                   (planned)
└── README.md
```

---

## Screenshots

*Screenshots will be added here as pages are completed.*

---

## Team

| Name | Role |
|---|---|
| Iman Akbar | Team Leader |
| Rahima Shuja | Developer |
| Muneeba Imran | Developer |

---

## Contributing

We follow a branch and pull request workflow. See [CONTRIBUTING.md](CONTRIBUTING.md) for the full rules.

In short:
1. Create a branch from `develop`: `feature/your-feature-name`
2. Commit using [Conventional Commits](https://www.conventionalcommits.org/), for example `feat(pos): add cart component`
3. Open a Pull Request into `develop`
4. Another team member reviews and approves
5. Merge, then pull the latest `develop`

`main` contains release-ready code only.

---

## License

This project was created for academic purposes as a Final Year Project. All rights reserved by the authors.