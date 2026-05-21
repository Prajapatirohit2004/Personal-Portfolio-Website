import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import sequelize from './config/db.js';
import { Project, Message, Admin } from './models/models.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_portfolio_jwt_key_987654321_token';

// Middleware
app.use(cors({
  origin: '*', // For local dev, allow any origin. In production, restrict to frontend URL.
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' })); // Support larger payloads (like base64 image strings)
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Auth Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// --- AUTH ROUTE ---
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    const admin = await Admin.findOne({ where: { username } });
    if (!admin) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const validPassword = await bcrypt.compare(password, admin.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const token = jwt.sign(
      { id: admin.id, username: admin.username },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({ token, username: admin.username });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error during login' });
  }
});

// --- PROJECT ROUTES ---

// Get all projects
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(projects);
  } catch (error) {
    console.error('Fetch projects error:', error);
    res.status(500).json({ error: 'Failed to retrieve projects' });
  }
});

// Create a project (Admin only)
app.post('/api/projects', authenticateToken, async (req, res) => {
  try {
    const { title, description, techStack, image, githubUrl, liveUrl, category } = req.body;
    
    if (!title || !description || !techStack) {
      return res.status(400).json({ error: 'Title, description, and tech stack are required' });
    }

    const project = await Project.create({
      title,
      description,
      techStack,
      image,
      githubUrl,
      liveUrl,
      category: category || 'Fullstack'
    });

    res.status(201).json(project);
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({ error: 'Failed to create project' });
  }
});

// Update a project (Admin only)
app.put('/api/projects/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, techStack, image, githubUrl, liveUrl, category } = req.body;

    const project = await Project.findByPk(id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    await project.update({
      title: title !== undefined ? title : project.title,
      description: description !== undefined ? description : project.description,
      techStack: techStack !== undefined ? techStack : project.techStack,
      image: image !== undefined ? image : project.image,
      githubUrl: githubUrl !== undefined ? githubUrl : project.githubUrl,
      liveUrl: liveUrl !== undefined ? liveUrl : project.liveUrl,
      category: category !== undefined ? category : project.category
    });

    res.json(project);
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({ error: 'Failed to update project' });
  }
});

// Delete a project (Admin only)
app.delete('/api/projects/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const project = await Project.findByPk(id);
    
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    await project.destroy();
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({ error: 'Failed to delete project' });
  }
});

// --- CONTACT MESSAGE ROUTES ---

// Submit a contact message (Public)
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }

    const newMessage = await Message.create({
      name,
      email,
      subject: subject || 'No Subject',
      message
    });

    res.status(201).json({ message: 'Message sent successfully', id: newMessage.id });
  } catch (error) {
    console.error('Submit contact message error:', error);
    res.status(500).json({ error: 'Failed to submit message' });
  }
});

// Get all contact messages (Admin only)
app.get('/api/messages', authenticateToken, async (req, res) => {
  try {
    const messages = await Message.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(messages);
  } catch (error) {
    console.error('Fetch messages error:', error);
    res.status(500).json({ error: 'Failed to retrieve messages' });
  }
});

// Delete a contact message (Admin only)
app.delete('/api/messages/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const message = await Message.findByPk(id);

    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }

    await message.destroy();
    res.json({ message: 'Message deleted successfully' });
  } catch (error) {
    console.error('Delete message error:', error);
    res.status(500).json({ error: 'Failed to delete message' });
  }
});

// Initialize database connection and start Express server
async function startServer() {
  try {
    console.log('Connecting to SQLite database...');
    await sequelize.authenticate();
    console.log('Database connection success.');

    // Sync schemas (does not drop unless force is set)
    await sequelize.sync();
    console.log('Database synced.');

    app.listen(PORT, () => {
      console.log(`========================================`);
      console.log(`Backend Server running on port ${PORT}`);
      console.log(`API URL: http://localhost:${PORT}/api`);
      console.log(`========================================`);
    });
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
}

startServer();
