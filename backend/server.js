const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const path = require('path');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Admin = require('./models/Admin');
const Project = require('./models/Project');
const Skill = require('./models/Skill');
const Certificate = require('./models/Certificate');

dotenv.config();

const app = express();
const PORT = (process.env.PORT && Number(process.env.PORT) !== 8080) ? Number(process.env.PORT) : 3000;

app.set('trust proxy', 1);
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
  crossOriginOpenerPolicy: false,
  crossOriginResourcePolicy: false,
  frameguard: false,
}));
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || !process.env.CLIENT_URL || process.env.CLIENT_URL === 'http://localhost:3000') {
      return callback(null, true);
    }
    return callback(null, origin === process.env.CLIENT_URL);
  },
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', limiter);

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(express.static(path.join(__dirname, '..')));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use('/api/contact', require('./routes/contactRoutes'));
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/skills', require('./routes/skillRoutes'));
app.use('/api/experience', require('./routes/experienceRoutes'));
app.use('/api/education', require('./routes/educationRoutes'));
app.use('/api/certificates', require('./routes/certificateRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/resume', require('./routes/resumeRoutes'));

app.get('/admin', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'admin.html'));
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

app.use((err, req, res, next) => {
  if (err.name === 'MongooseError' || err.name === 'MongoNetworkError' || (err.message && err.message.includes('buffering timed out'))) {
    console.warn('[AI Studio] Database offline — returning mock empty response');
    if (req.method === 'GET') {
      return res.json({ success: true, data: [] });
    }
    return res.status(503).json({ success: false, message: 'Service temporarily unavailable (database offline)' });
  }
  next(err);
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    errors: err.errors || undefined,
  });
});

async function seedDefaultPortfolio() {
  const existingProjects = await Project.find({});
  if (!existingProjects.length) {
    const baseTime = Date.now();
    const defaultProjects = [
      {
        title: 'SyncFlow Automation Hub',
        description: 'An integration platform connecting client CRM entries with automated email sequences and secure user databases via serverless background tasks.',
        category: 'saas',
        tags: ['REST APIs', 'Webhooks'],
        link: '#',
        icon: 'fa-solid fa-circle-nodes',
        graphicClass: 'p-webhook-hub',
        featured: true,
        createdAt: new Date(baseTime - 3000),
      },
      {
        title: 'Nova UI Design System',
        description: 'A modern, highly accessible component library optimized for fast SaaS landing pages. Includes glassmorphism widgets, micro-animations, and variable layout templates.',
        category: 'ui-ux',
        tags: ['CSS Variables', 'Figma UI'],
        link: '#',
        icon: 'fa-solid fa-compass-drafting',
        graphicClass: 'p-design-system',
        featured: true,
        createdAt: new Date(baseTime - 2000),
      },
      {
        title: 'AuraPay SaaS Platform',
        description: 'A modern billing analytics and subscription platform featuring live Stripe webhook feeds, automatic license distribution, and dynamic SVG data visualizations.',
        category: 'saas',
        tags: ['Stripe API', 'Chart.js'],
        link: '#',
        icon: 'fa-solid fa-credit-card',
        graphicClass: 'p-saas-billing',
        featured: true,
        createdAt: new Date(baseTime - 1000),
      },
      {
        title: 'PathFinder — AI Career Guidance',
        description: 'An AI-assisted career guidance and job recommendation SaaS dashboard featuring personalized skill-path matching, live role insights, and adaptive dark/light UI.',
        category: 'saas',
        tags: ['AI / SaaS', 'Dashboard UI'],
        link: 'https://airesolver-97og.vercel.app/dashboard',
        icon: 'fa-solid fa-brain',
        graphicClass: 'p-ai-dashboard',
        featured: true,
        createdAt: new Date(baseTime),
      },
    ];
    for (const project of defaultProjects) {
      await Project.create(project);
    }
  }

  const existingSkills = await Skill.find({});
  if (!existingSkills.length) {
    const baseTime = Date.now();
    const defaultSkills = [
      {
        name: 'Modern SaaS Integration',
        description: 'Connecting payment gateways, authentication providers, webhooks, and cloud databases to automate operational tasks.',
        tags: ['Stripe API', 'Firebase', 'Supabase', 'RESTful APIs', 'Auth0 / Clerk', 'Webhooks'],
        category: 'saas',
        icon: 'fa-solid fa-network-wired',
        createdAt: new Date(baseTime - 1000),
      },
      {
        name: 'UI/UX Development & Aesthetics',
        description: 'Designing interactive elements, creating flexible grid systems, structuring clean visual grids, and crafting smooth user paths.',
        tags: ['Figma', 'Grid / Flexbox', 'Typography', 'Responsive UI', 'Keyframe Animation'],
        category: 'ui-ux',
        icon: 'fa-solid fa-compass-drafting',
        createdAt: new Date(baseTime),
      },
    ];
    for (const skill of defaultSkills) {
      await Skill.create(skill);
    }
  }

  const existingCertificates = await Certificate.find({});
  if (!existingCertificates.length) {
    const baseTime = Date.now();
    const defaultCertificates = [
      {
        title: 'Advanced CSS Grid & Interactive JS',
        issuer: 'FreeCodeCamp Developer Program',
        date: 'Jul 2025',
        description: 'Validation of advanced vanilla design capabilities, custom scroll behaviors, viewport adaptability, and semantic HTML structure.',
        icon: 'fa-solid fa-laptop-code',
        status: 'Verified',
        createdAt: new Date(baseTime - 4000),
      },
      {
        title: 'Google UX Design Professional',
        issuer: 'Google & Coursera',
        date: 'Oct 2025',
        description: 'In-depth certification spanning user research, Figma prototyping, responsive design practices, and accessibility testing protocols.',
        icon: 'fa-solid fa-award',
        status: 'Verified',
        createdAt: new Date(baseTime - 3000),
      },
      {
        title: 'SaaS API Integration Architect',
        issuer: 'TechAcademy International',
        date: 'Feb 2026',
        description: 'Specialized training focusing on secure token handshakes, Stripe billing automation, webhook error-retry queues, and database mapping.',
        icon: 'fa-solid fa-shield-halved',
        status: 'Verified',
        createdAt: new Date(baseTime - 2000),
      },
      {
        title: 'Full-Stack (MERN) App/Web Development',
        issuer: 'MAIYYAM Pvt. Ltd.',
        date: '08 Jul 2026',
        description: 'Industrial traineeship & internship report covering MongoDB, Express.js, React.js, Node.js, JWT authentication, and cloud SaaS integration.',
        credentialId: 'MYMFSM3588',
        pdfUrl: '/assets/aistudio/full-stack-internship_v1__5cf5a90a.pdf',
        icon: 'fa-solid fa-layer-group',
        status: 'Verified',
        createdAt: new Date(baseTime - 1000),
      },
      {
        title: 'Artificial Intelligence Traineeship',
        issuer: 'MAIYYAM Pvt. Ltd.',
        date: '04 Aug 2026',
        description: 'Certificate of Traineeship in Artificial Intelligence (MSME, ISO 9001:2015 & DPIIT #startupindia recognized), covering applied AI systems and workflows.',
        credentialId: 'MYMAIT1770',
        pdfUrl: '/assets/aistudio/Artificial_Intelligence_Traineeship_Yuvaraj_N_ba078c45.pdf',
        icon: 'fa-solid fa-robot',
        status: 'Verified',
        createdAt: new Date(baseTime),
      },
    ];
    for (const cert of defaultCertificates) {
      await Certificate.create(cert);
    }
  }
}

async function initDatabaseAndSeed() {
  try {
    await connectDB();
    const existingAdmin = await Admin.findOne({});
    if (!existingAdmin) {
      const defaultUsername = process.env.ADMIN_USERNAME || 'admin';
      const defaultPassword = process.env.ADMIN_PASSWORD || 'admin1234';
      await Admin.create({
        username: defaultUsername,
        password: defaultPassword,
        email: process.env.ADMIN_EMAIL || 'admin@example.com',
      });
      console.log('Default admin created');
    }
    await seedDefaultPortfolio();
  } catch (err) {
    console.warn('[AI Studio] Database/seed warning:', err.message);
  }
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
  initDatabaseAndSeed();
});
