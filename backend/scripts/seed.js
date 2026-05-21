import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import sequelize from '../config/db.js';
import { Project, Message, Admin } from '../models/models.js';

dotenv.config();

const initialProjects = [
  {
    title: "E-Commerce Cloud Platform",
    description: "A full-featured digital marketplace with secure Stripe payments, cart state management, product filtering, and a comprehensive seller administration panel.",
    techStack: "React, Node.js, Express, MongoDB, Redux, Stripe API",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/example/ecommerce-cloud",
    liveUrl: "https://example.com/ecommerce",
    category: "Fullstack",
  },
  {
    title: "Quantum Task Workspace",
    description: "Collaborative, real-time board system supporting drag-and-drop workflow adjustments, sub-task tracking, time-logging, and team notifications.",
    techStack: "React, TailwindCSS, Socket.io, Node.js, SQLite, Framer Motion",
    image: "https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/example/quantum-task",
    liveUrl: "https://example.com/tasks",
    category: "Fullstack",
  },
  {
    title: "Aura Weather Dashboard",
    description: "A sleek frontend dashboard presenting interactive charts of hourly/weekly atmospheric telemetry, geo-search, and automated location tracking.",
    techStack: "JavaScript, HTML5, CSS3, OpenWeather API, Chart.js",
    image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/example/aura-weather",
    liveUrl: "https://example.com/weather",
    category: "Frontend",
  },
  {
    title: "Sentinel Auth Gateway",
    description: "A production-grade, containerized auth microservice implementing multi-factor authentication, JWT rotation, rate limiting, and database audit logs.",
    techStack: "Node.js, Express, Redis, PostgreSQL, Docker, Jest",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/example/sentinel-auth",
    liveUrl: "",
    category: "Backend",
  }
];

const initialMessages = [
  {
    name: "Jane Doe",
    email: "jane.doe@example.com",
    subject: "Collaboration Inquiry",
    message: "Hello! I am impressed by your fullstack projects. I would love to discuss a potential contract opportunity with our agency. Let me know when you are available for a brief call."
  }
];

async function seed() {
  try {
    console.log("Connecting to the database...");
    await sequelize.authenticate();
    console.log("Database connection established.");

    // Sync database (force: true drops existing tables)
    console.log("Syncing database models (dropping existing)...");
    await sequelize.sync({ force: true });
    console.log("Database synced successfully.");

    // Seed Admin
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    console.log(`Hashing admin password: ${adminPassword}`);
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    
    await Admin.create({
      username: 'admin',
      password: hashedPassword
    });
    console.log("Admin account created successfully (username: 'admin').");

    // Seed Projects
    console.log("Seeding initial projects...");
    await Project.bulkCreate(initialProjects);
    console.log(`Successfully seeded ${initialProjects.length} projects.`);

    // Seed Messages
    console.log("Seeding initial messages...");
    await Message.bulkCreate(initialMessages);
    console.log(`Successfully seeded ${initialMessages.length} messages.`);

    console.log("Seeding process completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Failed to seed database:", error);
    process.exit(1);
  }
}

seed();
