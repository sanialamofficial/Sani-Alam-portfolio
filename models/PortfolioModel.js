const fs = require('fs');
const bcrypt = require('bcryptjs');
const { pool, usePostgres, localDbPath } = require('../config/db');

function buildDefaultState() {
  const initialPass = process.env.OWNER_PASSCODE || 'sani2026';
  return {
    passcodeHash: bcrypt.hashSync(initialPass, 10),
    home: {
      name: 'Sani Alam',
      badge: 'Open for Full-Stack developer & AI/ML positions',
      summary: 'Final-year Computer Science & Engineering student at AIUB\nBuilding scalable full-stack web applications (PHP/Laravel, MERN, PostgreSQL) and explainable AI/ML systems.',
      bgImage: '/images/home-bg.jpg',
      cvUrl: '',
      cvFileName: 'Sani_Alam_CV.pdf'
    },
    about: {
      heroImage: '/images/about-hero.jpg',
      bio: 'Results-driven Final-Year Computer Science & Engineering student at American International University-Bangladesh (AIUB) specializing in Full-Stack Web Development (Laravel, React, Node.js, PostgreSQL, MongoDB) and Applied AI/ML. Experienced in building scalable multi-role platforms, RESTful APIs, explainable medical AI pipelines, and B2B SaaS automation systems.',
      educations: [
        { id: 'ed1', degree: 'B.Sc. in Computer Science & Engineering', institution: 'American International University-Bangladesh (AIUB)', groupDept: 'Information Systems (Minor: CVPR & SRE)', gpa: '', period: 'Final Year' },
        { id: 'ed2', degree: 'Higher Secondary Certificate (HSC)', institution: 'College', groupDept: 'Science', gpa: '', period: 'Completed' },
        { id: 'ed3', degree: 'Secondary School Certificate (SSC)', institution: 'High School', groupDept: 'Science', gpa: '', period: 'Completed' }
      ],
      achievements: [
        'Founder of GoOnline Agency — delivering B2B SaaS automation & GoHighLevel CRM setups',
        'Researching Riverside Erosion Forecasting with spatio-temporal ML models',
        'Designed & deployed multi-role clinical platforms and XAI diagnostic pipelines'
      ],
      interests: [
        { id: 'in1', name: 'Full-Stack Architecture', icon: 'layers' },
        { id: 'in2', name: 'Explainable AI (XAI)', icon: 'brain' },
        { id: 'in3', name: 'Computer Vision', icon: 'eye' },
        { id: 'in4', name: 'SaaS Automation', icon: 'bot' }
      ],
      hobbies: ['Open-Source Building', '3D WebGL Experiments', 'System Design', 'Tech Content']
    },
    skills: [
      { id: 'sk1', name: 'Laravel 12', category: 'Framework', techKey: 'laravel', anim: 'float' },
      { id: 'sk2', name: 'React 19', category: 'Framework', techKey: 'react', anim: 'spin' },
      { id: 'sk3', name: 'Node.js', category: 'Framework', techKey: 'nodejs', anim: 'pulse' },
      { id: 'sk4', name: 'Vue.js 3', category: 'Framework', techKey: 'vuejs', anim: 'bounce' },
      { id: 'sk5', name: 'PHP 8', category: 'Language', techKey: 'php', anim: 'tilt' },
      { id: 'sk6', name: 'JavaScript', category: 'Language', techKey: 'javascript', anim: 'wave' },
      { id: 'sk7', name: 'Python', category: 'Language', techKey: 'python', anim: 'zoom' },
      { id: 'sk8', name: 'C++', category: 'Language', techKey: 'cpp', anim: 'shimmer' },
      { id: 'sk9', name: 'R', category: 'Language', techKey: 'r', anim: 'float' },
      { id: 'sk10', name: 'PostgreSQL', category: 'Database', techKey: 'postgresql', anim: 'pulse' },
      { id: 'sk11', name: 'MongoDB', category: 'Database', techKey: 'mongodb', anim: 'bounce' },
      { id: 'sk12', name: 'SQLite', category: 'Database', techKey: 'sqlite', anim: 'tilt' },
      { id: 'sk13', name: 'PyTorch', category: 'Framework', techKey: 'pytorch', anim: 'zoom' },
      { id: 'sk14', name: 'Tailwind CSS', category: 'Framework', techKey: 'tailwind', anim: 'wave' },
      { id: 'sk15', name: 'Git & GitHub', category: 'Tool', techKey: 'git', anim: 'shimmer' }
    ],
    projects: [
      {
        id: 'pr1',
        title: 'MedCore Clinic Management System',
        description: '7-role clinical & appointment management platform with role-based access control, scheduling, and patient workflows.',
        stack: ['Laravel 12', 'Vue.js 3', 'Bootstrap 5', 'PostgreSQL'],
        liveUrl: 'https://sites.google.com/view/medcore-demo',
        gitUrl: 'https://github.com/sanialamofficial',
        showProject: true,
        showLive: true,
        showGit: true
      },
      {
        id: 'pr2',
        title: 'SkyFlow AI CRM',
        description: 'B2B sales CRM featuring Kanban deal pipelines, JWT auth, analytics charts, and Google Gemini AI structured insights.',
        stack: ['MongoDB', 'Express.js', 'React 19', 'Node.js', 'Tailwind'],
        liveUrl: 'https://skyflow-crm-demo.onrender.com',
        gitUrl: 'https://github.com/sanialamofficial/skyflow-ai-crm-mern',
        showProject: true,
        showLive: true,
        showGit: true
      },
      {
        id: 'pr3',
        title: 'Dispensa Pharmacy POS',
        description: 'Custom PHP 8 MVC pharmacy inventory, billing, and point-of-sale system built with SQLite and vanilla JS.',
        stack: ['PHP 8 MVC', 'SQLite', 'HTML5', 'CSS3', 'JavaScript'],
        liveUrl: 'https://dispensa-pos-demo.onrender.com',
        gitUrl: 'https://github.com/sanialamofficial/Pharmacy-management-System',
        showProject: true,
        showLive: true,
        showGit: true
      },
      {
        id: 'pr4',
        title: 'Multi-Disease XAI Medical Diagnosis',
        description: 'Explainable AI pipeline across 5 clinical datasets (Dengue, Diabetes, Heart, Kidney, Chest X-Ray) using SHAP & LIME.',
        stack: ['R', 'XGBoost', 'Random Forest', 'SHAP', 'LIME'],
        liveUrl: '',
        gitUrl: 'https://github.com/sanialamofficial/XAI-Medical-Data-Diagnosis',
        showProject: true,
        showLive: false,
        showGit: true
      },
      {
        id: 'pr5',
        title: 'Otoscopic Image Classification',
        description: 'Deep learning transfer-learning classifier in PyTorch for automated ear condition detection from otoscopic images.',
        stack: ['Python', 'PyTorch', 'CNN', 'Computer Vision'],
        liveUrl: '',
        gitUrl: 'https://github.com/sanialamofficial',
        showProject: true,
        showLive: false,
        showGit: true
      },
      {
        id: 'pr6',
        title: '2D Solar System Simulation',
        description: 'Interactive orbital mechanics and planetary rendering simulation engineered in C++ with OpenGL and FreeGLUT.',
        stack: ['C++', 'OpenGL', 'FreeGLUT'],
        liveUrl: '',
        gitUrl: 'https://github.com/sanialamofficial',
        showProject: true,
        showLive: false,
        showGit: true
      }
    ],
    contacts: [
      { id: 'ct1', platform: 'Gmail', label: 'sanialamofficial@gmail.com', url: 'mailto:sanialamofficial@gmail.com', icon: 'mail' },
      { id: 'ct2', platform: 'Phone', label: '+880 1XXX-XXXXXX', url: 'tel:+8801000000000', icon: 'phone' },
      { id: 'ct3', platform: 'GitHub', label: 'github.com/sanialamofficial', url: 'https://github.com/sanialamofficial', icon: 'github' },
      { id: 'ct4', platform: 'LinkedIn', label: 'linkedin.com/in/sanialamofficial', url: 'https://linkedin.com', icon: 'linkedin' },
      { id: 'ct5', platform: 'Facebook', label: 'facebook.com/sanialamofficial', url: 'https://facebook.com', icon: 'facebook' }
    ],
    certifications: []
  };
}

function readLocalStore() {
  if (!fs.existsSync(localDbPath)) {
    const seeded = { state: buildDefaultState(), quotes: [], otpTokens: [] };
    fs.writeFileSync(localDbPath, JSON.stringify(seeded, null, 2));
    return seeded;
  }
  return JSON.parse(fs.readFileSync(localDbPath, 'utf-8'));
}

function writeLocalStore(store) {
  fs.writeFileSync(localDbPath, JSON.stringify(store, null, 2));
}

async function getFullState() {
  if (usePostgres) {
    const res = await pool.query('SELECT data FROM portfolio_state WHERE id = 1');
    if (res.rows.length === 0) {
      const def = buildDefaultState();
      await pool.query('INSERT INTO portfolio_state (id, data) VALUES (1, $1)', [def]);
      return def;
    }
    const data = res.rows[0].data;
    if (!Array.isArray(data.certifications)) data.certifications = [];
    return data;
  }
  const local = readLocalStore().state;
  if (!Array.isArray(local.certifications)) local.certifications = [];
  return local;
}

async function getPublicState() {
  const full = await getFullState();
  const { passcodeHash, ...publicData } = full;
  return publicData;
}

async function saveFullState(nextState) {
  if (usePostgres) {
    await pool.query(
      'INSERT INTO portfolio_state (id, data, updated_at) VALUES (1, $1, NOW()) ON CONFLICT (id) DO UPDATE SET data = $1, updated_at = NOW()',
      [nextState]
    );
    return;
  }
  const store = readLocalStore();
  store.state = nextState;
  writeLocalStore(store);
}

async function verifyPasscode(plain) {
  const full = await getFullState();
  return bcrypt.compare(String(plain || ''), full.passcodeHash);
}

async function updatePasscode(newPlain) {
  const full = await getFullState();
  full.passcodeHash = bcrypt.hashSync(String(newPlain), 10);
  await saveFullState(full);
}

async function addQuote(quote) {
  if (usePostgres) {
    const res = await pool.query(
      'INSERT INTO quotes (name, email, subject, budget, message) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, subject, budget, message, created_at AS date',
      [quote.name, quote.email, quote.subject, quote.budget || '', quote.message]
    );
    return res.rows[0];
  }
  const store = readLocalStore();
  const item = { id: 'q_' + Date.now(), ...quote, date: new Date().toISOString() };
  store.quotes.unshift(item);
  writeLocalStore(store);
  return item;
}

async function getQuotes() {
  if (usePostgres) {
    const res = await pool.query('SELECT id, name, email, subject, budget, message, created_at AS date FROM quotes ORDER BY created_at DESC');
    return res.rows;
  }
  return readLocalStore().quotes;
}

async function createOtpToken(code) {
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();
  if (usePostgres) {
    await pool.query('INSERT INTO otp_tokens (code, expires_at) VALUES ($1, $2)', [code, expiresAt]);
    return;
  }
  const store = readLocalStore();
  store.otpTokens = [{ code, expiresAt, used: false }];
  writeLocalStore(store);
}

async function consumeOtpToken(code) {
  const now = new Date();
  if (usePostgres) {
    const res = await pool.query(
      'SELECT id, expires_at FROM otp_tokens WHERE code = $1 AND used = FALSE ORDER BY created_at DESC LIMIT 1',
      [code]
    );
    if (res.rows.length === 0 || new Date(res.rows[0].expires_at) < now) return false;
    await pool.query('UPDATE otp_tokens SET used = TRUE WHERE id = $1', [res.rows[0].id]);
    return true;
  }
  const store = readLocalStore();
  const match = (store.otpTokens || []).find(t => !t.used && t.code === code && new Date(t.expiresAt) >= now);
  if (!match) return false;
  match.used = true;
  writeLocalStore(store);
  return true;
}

module.exports = {
  buildDefaultState,
  getFullState,
  getPublicState,
  saveFullState,
  verifyPasscode,
  updatePasscode,
  addQuote,
  getQuotes,
  createOtpToken,
  consumeOtpToken,
};
