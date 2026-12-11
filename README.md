# Sani Alam — Full-Stack & AI/ML Portfolio (MVC Architecture)

A production-ready, responsive 5-section personal portfolio built with **Node.js + Express + EJS + PostgreSQL (with automatic local JSON fallback)** following a strict **Model-View-Controller (MVC)** architecture.

---

## Key Features
- **Midnight-Blue & Obsidian-Black Theme** with a 100% transparent centered navbar, hidden side scrollbar, scroll-reactive aurora & neural constellation backdrop, and staggered directional scroll-reveal animations across all 5 sections.
- **Interactive 4K HiDPI 4D Rotating Tesseract** on the right side of the Home section alongside a centered blended silhouette background (`public/images/home-bg.jpg`).
- **Auto-Icon-Mapped Skills Grid** with 8 distinct per-skill animations and category filters (`All`, `Languages`, `Frameworks`, `Databases`, `Tools`).
- **Strict 100vh Section Boundaries** so editing or adding items via the Owner CMS never overflows into neighboring sections.
- **Hidden Owner Admin CMS** (`Ctrl+Shift+A` or footer **Owner** button):
  - Edit Home badge, name, and multi-line summary.
  - Upload or delete the About Me hero image (`public/images/about-hero.jpg`), edit bio, Education (B.Sc. CSE, HSC, SSC), Achievements, Interests (with Lucide icons), and Hobbies.
  - Add/delete Skills, Projects (with individual Live Site & Git Repo visibility toggles), and Contact links.
  - View submitted project quotes and update your Owner Passcode via **6-digit Gmail OTP verification**.
- **Gmail SMTP Integration**: Project quote submissions and 6-digit Owner OTP passcode resets are emailed directly to `sanialamofficial@gmail.com` via Nodemailer.

---

## MVC Project Structure

```text
sani-alam-portfolio-mvc/
├── config/
│   └── db.js                  # PostgreSQL pool (Neon / Render) + local JSON fallback
├── controllers/
│   ├── AdminController.js     # Owner auth (HttpOnly HMAC cookie), CMS state save, OTP reset
│   └── PortfolioController.js # SSR Home view & quote submission + Gmail SMTP dispatch
├── models/
│   └── PortfolioModel.js      # Schema-backed CRUD for state, quotes, bcrypt passcode & OTPs
├── routes/
│   ├── adminRoutes.js         # /api/admin/* endpoints
│   └── portfolioRoutes.js     # /, /api/state, /api/quotes
├── services/
│   └── mailService.js         # Nodemailer Gmail SMTP transporter (Quotes + OTP emails)
├── views/
│   └── index.ejs              # Main 5-section EJS template + Owner CMS modal
├── public/
│   ├── css/style.css          # Theme styles, 100vh boundaries, animations, scrollbar rules
│   ├── js/app.js              # 4D Tesseract engine, constellation canvas, CMS & scroll observer
│   └── images/
│       ├── home-bg.jpg        # Centered Home silhouette background
│       └── about-hero.jpg     # About Me hero portrait
├── data/                      # Auto-created local JSON store when DATABASE_URL is empty
├── schema.sql                 # PostgreSQL table definitions (portfolio_state, quotes, otp_tokens)
├── render.yaml                # Render Blueprint for one-click Web Service + PostgreSQL setup
├── .env.example               # Environment variable template
├── package.json
└── server.js                  # Express application entry point
```

---

## Featured Projects Included

1. **MedCore Clinic Management System**
   - **Stack:** `Laravel 12`, `Vue.js 3`, `Bootstrap 5`, `PostgreSQL`
   - **Details:** 7-role clinical & appointment management platform featuring role-based access control, doctor/patient scheduling, and clinical workflows.
   - **Links:** Live Demo (`https://sites.google.com/view/medcore-demo`) | GitHub (`https://github.com/sanialamofficial`)

2. **SkyFlow AI CRM**
   - **Stack:** `MongoDB`, `Express.js`, `React 19`, `Node.js`, `Tailwind CSS`
   - **Details:** B2B sales CRM with drag-and-drop Kanban deal pipelines, JWT authentication, analytics dashboards, and Google Gemini AI structured insights.
   - **Links:** Live Demo (`https://skyflow-crm-demo.onrender.com`) | GitHub (`https://github.com/sanialamofficial/skyflow-ai-crm-mern`)

3. **Dispensa Pharmacy POS**
   - **Stack:** `PHP 8 MVC`, `SQLite`, `HTML5`, `CSS3`, `JavaScript`
   - **Details:** Custom PHP 8 MVC pharmacy inventory, billing, and point-of-sale platform backed by SQLite and vanilla JavaScript.
   - **Links:** Live Demo (`https://dispensa-pos-demo.onrender.com`) | GitHub (`https://github.com/sanialamofficial/Pharmacy-management-System`)

4. **Multi-Disease XAI Medical Diagnosis**
   - **Stack:** `R`, `XGBoost`, `Random Forest`, `SHAP`, `LIME`
   - **Details:** Explainable AI pipeline evaluated across 5 clinical datasets (Dengue, Diabetes, Heart, Kidney, Chest X-Ray) with SHAP & LIME interpretability.
   - **Links:** GitHub (`https://github.com/sanialamofficial/XAI-Medical-Data-Diagnosis`)

5. **Otoscopic Image Classification**
   - **Stack:** `Python`, `PyTorch`, `CNN`, `Computer Vision`
   - **Details:** Deep learning transfer-learning classifier in PyTorch for automated ear condition detection from otoscopic medical images.
   - **Links:** GitHub (`https://github.com/sanialamofficial`)

6. **2D Solar System Simulation**
   - **Stack:** `C++`, `OpenGL`, `FreeGLUT`
   - **Details:** Interactive orbital mechanics and planetary rendering simulation built from scratch in C++ with OpenGL and FreeGLUT.
   - **Links:** GitHub (`https://github.com/sanialamofficial`)

---

## Local Development Setup

```bash
npm install
cp .env.example .env
# Edit .env and set your OWNER_PASSCODE and Gmail App Password
npm start
```
Open `http://localhost:3000`. Locally, if `DATABASE_URL` is left empty, data automatically persists to `data/portfolio.db.json`.

---

## Best Free Hosting & Database Recommendation

- **Web Hosting:** **Render** (Free Web Service for Node.js) — supports full Express/EJS MVC apps, custom domains, HTTPS, and environment variables.
- **Database:** **Neon** (Free Serverless PostgreSQL — never expires, unlike Render's 30-day free DB limit) *or* **Render PostgreSQL**. Adding `DATABASE_URL` automatically runs `schema.sql` on first boot and seeds your portfolio.
- **Email Delivery:** **Gmail SMTP** with a 16-character Google App Password (free, reliable delivery for Contact Quotes and Owner OTP codes).

---

## Step-by-Step Guide to Make It Live

### Step 1: Create a Free Neon PostgreSQL Database
1. Sign in to [https://neon.tech](https://neon.tech) and create a new project (e.g., `sani-portfolio`).
2. Copy the **Connection String** (looks like `postgresql://user:pass@ep-xxx.neon.tech/neondb?sslmode=require`).

### Step 2: Generate a Gmail App Password
1. Go to your Google Account -> **Security** -> enable **2-Step Verification**.
2. Search **App Passwords**, create one named `Portfolio Server`, and copy the 16-character password.

### Step 3: Push Code to GitHub
```bash
git init
git add .
git commit -m "Initial MVC portfolio"
git branch -M main
git remote add origin https://github.com/sanialamofficial/sani-portfolio-mvc.git
git push -u origin main
```

### Step 4: Deploy Free on Render
1. Sign in to [https://render.com](https://render.com) -> **New +** -> **Web Service**.
2. Connect your `sani-portfolio-mvc` GitHub repository.
3. Set:
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`
4. Under **Environment Variables**, add:
   - `NODE_ENV` = `production`
   - `DATABASE_URL` = *(your Neon PostgreSQL connection string)*
   - `OWNER_EMAIL` = `sanialamofficial@gmail.com`
   - `OWNER_PASSCODE` = *(your chosen private owner passcode)*
   - `SESSION_SECRET` = *(any long random string)*
   - `SMTP_HOST` = `smtp.gmail.com`
   - `SMTP_PORT` = `465`
   - `SMTP_USER` = `sanialamofficial@gmail.com`
   - `SMTP_PASS` = *(your 16-character Gmail App Password)*
5. Click **Deploy Web Service**. Render will install dependencies, initialize `schema.sql` in PostgreSQL, and serve your live portfolio at `https://<your-service>.onrender.com`.

*(Tip: Free Render services sleep after 15 minutes of inactivity. You can optionally set up a free UptimeRobot ping every 10 minutes to keep it warm.)*
