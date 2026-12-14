const PortfolioModel = require('../models/PortfolioModel');
const mailService = require('../services/mailService');

const SOCIAL_BOT_RE = /LinkedInBot|facebookexternalhit|Facebot|Twitterbot|Slackbot|Discordbot|WhatsApp|TelegramBot/i;

const BOT_PREVIEW_HTML = `<!DOCTYPE html>
<html lang="en" prefix="og: https://ogp.me/ns#">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sani Alam — Software Engineer &amp; AI/ML Portfolio</title>
  <meta name="description" content="Final-Year Computer Science &amp; Engineering student at AIUB specializing in Full-Stack Web Development (Laravel, React, Node.js, PostgreSQL) and Applied AI/ML." />
  <meta name="author" content="Sani Alam" />
  <link rel="canonical" href="https://sani-alam-portfolio.vercel.app/" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sani Alam — Portfolio" />
  <meta property="og:url" content="https://sani-alam-portfolio.vercel.app/" />
  <meta property="og:title" content="Sani Alam — Software Engineer &amp; AI/ML Portfolio" />
  <meta property="og:description" content="Explore Sani Alam's full-stack web applications, AI/ML projects, technical skills, education, and verified certifications." />
  <meta property="og:image" content="https://sani-alam-portfolio.vercel.app/images/about-hero.jpg" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="864" />
  <meta property="og:image:height" content="1024" />
  <meta property="og:image:alt" content="Sani Alam — Software Engineer &amp; AI/ML Portfolio" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Sani Alam — Software Engineer &amp; AI/ML Portfolio" />
  <meta name="twitter:description" content="Explore Sani Alam's full-stack web applications, AI/ML projects, technical skills, education, and verified certifications." />
  <meta name="twitter:image" content="https://sani-alam-portfolio.vercel.app/images/about-hero.jpg" />
</head>
<body>
  <main>
    <h1>Sani Alam — Software Engineer &amp; AI/ML Portfolio</h1>
    <p>Final-Year Computer Science &amp; Engineering student at AIUB specializing in Full-Stack Web Development (Laravel, React, Node.js, PostgreSQL) and Applied AI/ML.</p>
  </main>
</body>
</html>`;

exports.renderHome = async (req, res) => {
  try {
    const ua = req.get('user-agent') || '';
    if (SOCIAL_BOT_RE.test(ua)) {
      res.set('Cache-Control', 'public, max-age=300');
      return res.status(200).send(BOT_PREVIEW_HTML);
    }
    const state = await PortfolioModel.getPublicState();
    res.render('index', { initialState: state });
  } catch (err) {
    console.error('[PortfolioController.renderHome]', err);
    res.status(500).send('Failed to load portfolio.');
  }
};

exports.getPublicState = async (req, res) => {
  try {
    const state = await PortfolioModel.getPublicState();
    res.json({ ok: true, state });
  } catch (err) {
    console.error('[PortfolioController.getPublicState]', err);
    res.status(500).json({ ok: false, error: 'Database read failed.' });
  }
};

exports.submitQuote = async (req, res) => {
  try {
    const { name, email, subject, budget, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, error: 'Name, email, and message are required.' });
    }
    const saved = await PortfolioModel.addQuote({
      name: String(name).trim(),
      email: String(email).trim(),
      subject: String(subject || 'Portfolio Inquiry').trim(),
      budget: String(budget || '').trim(),
      message: String(message).trim(),
    });
    const mailResult = await mailService.sendQuoteEmail(saved);
    res.status(201).json({ ok: true, quote: saved, emailed: mailResult.sent });
  } catch (err) {
    console.error('[PortfolioController.submitQuote]', err);
    res.status(500).json({ ok: false, error: 'Could not submit quote.' });
  }
};
