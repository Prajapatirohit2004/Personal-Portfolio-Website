# Premium Personal Portfolio Website

A fully interactive, premium full-stack personal portfolio application designed to showcase projects, manage skills, and receive visitor inquiries in real time. It features a modern dark-mode glassmorphism aesthetic with Outfit/Inter typography, harmonious gradients, fluid animations, and a secure administration console.

---

## 🚀 Features

### Frontend (Visitor Experience)
*   **Hero Section**: Fluid typewriter effect displaying professional roles accompanied by an interactive SVG orbital visual effect.
*   **About Me**: Detailed bio, timeline of experiences, and categorized interactive progress bars for technical skills.
*   **Project Showcase**: Complete list of projects with dynamic search, category filtering (Frontend, Backend, Fullstack), and interactive detail modals.
*   **Contact Form**: Input form with real-time validation, status notifications, and direct connection to the backend database.

### Backend & Admin Dashboard
*   **JWT Protected Admin Panel**: Secure login for site management.
*   **Project Manager**: Full CRUD capabilities (Create, Read, Update, Delete) to manage showcased projects dynamically without re-deploying code.
*   **Inbox Manager**: View and delete contact form submissions sent by visitors.
*   **Database Seeding**: One-click initialization script loaded with sample projects and default admin credentials.

---

## 🛠️ Tech Stack

*   **Frontend**: React.js, Vite, Vanilla CSS (CSS variables, flexbox/grid layout, custom animations), Lucide React (Icons).
*   **Backend**: Node.js, Express.js.
*   **Database**: SQLite managed through Sequelize ORM (making it extremely easy to scale to PostgreSQL or MySQL by updating connection settings).
*   **Authentication**: JSON Web Token (JWT) + bcrypt encryption.

---

## 📂 Project Structure

```text
portfolio/
├── backend/                   # Node.js + Express API
│   ├── config/                # Database configuration
│   │   └── db.js              # Sequelize SQLite client
│   ├── models/                # Sequelize database models
│   │   └── models.js          # Admin, Project, and Message definitions
│   ├── scripts/               # Utility scripts
│   │   └── seed.js            # Initial seeding script for DB
│   ├── .env                   # Configuration variables (git ignored)
│   ├── database.sqlite        # SQLite local file database (git ignored)
│   ├── package.json           # Node script runners and dependencies
│   └── server.js              # Express app routing and startup logic
├── frontend/                  # React client
│   ├── public/                # Static public assets
│   ├── src/                   # React source files
│   │   ├── components/        # Layout & modular UI components
│   │   │   ├── About.jsx      # Skills & Timeline section
│   │   │   ├── AdminDashboard.jsx # Project & Message editor console
│   │   │   ├── AdminLogin.jsx # Login page for admin access
│   │   │   ├── Contact.jsx    # Contact submission box
│   │   │   ├── Hero.jsx       # Landing header & animation
│   │   │   ├── Navbar.jsx     # Navigation bar
│   │   │   └── Projects.jsx   # Grid list & popup details
│   │   ├── App.jsx            # Main view coordinator
│   │   ├── index.css          # Design variables, custom styling & animations
│   │   └── main.jsx           # Vite entrypoint script
│   ├── index.html             # Head SEO details & index mounting
│   ├── package.json           # Dev scripts & react packages
│   └── vite.config.js         # Build and dev proxy rules
└── README.md                  # Project documentation (this file)
```

---

## ⚙️ Local Development Setup

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v16.0.0 or higher is recommended).

### 1. Clone the repository
```bash
git clone https://github.com/Prajapatirohit2004/Personal-Portfolio-Website.git
cd Personal-Portfolio-Website
```

### 2. Configure Backend Setup
Open a terminal in the `backend/` directory:
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` and insert your configurations:
```env
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_here
ADMIN_PASSWORD=admin123
```
*Note: Make sure to change `ADMIN_PASSWORD` and `JWT_SECRET` in a production environment.*

### 3. Seed the Database
To populate the SQLite database with template projects and generate the admin user, run:
```bash
npm run seed
```
This script initializes a local database file `backend/database.sqlite` with default admin login credentials:
*   **Username**: `admin`
*   **Password**: `admin123`

### 4. Start Backend Server
Run the API service:
```bash
npm start
```
The server will boot up at `http://localhost:5000`.

### 5. Configure Frontend Setup
Open a separate terminal window in the `frontend/` directory:
```bash
cd frontend
npm install
```

Start the Vite development web server:
```bash
npm run dev
```
Open your browser at `http://localhost:5173/` to view the website.

---

## 🔒 API Endpoints

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/login` | Verify admin credentials and obtain JWT token | No |
| **GET** | `/api/projects` | Fetch all showcased projects | No |
| **POST** | `/api/projects` | Create a new project card | **Yes (JWT)** |
| **PUT** | `/api/projects/:id` | Update an existing project's fields | **Yes (JWT)** |
| **DELETE** | `/api/projects/:id` | Remove a project from display | **Yes (JWT)** |
| **POST** | `/api/contact` | Submit a message from the Contact Form | No |
| **GET** | `/api/messages` | Retrieve all visitor messages | **Yes (JWT)** |
| **DELETE** | `/api/messages/:id` | Delete a visitor message | **Yes (JWT)** |

---

## 📝 License
Distributed under the MIT License. See `LICENSE` for more information (if applicable).
