const app = require('../server');
const { initDb } = require('../config/db');

let dbReady = false;

const SOCIAL_BOT_RE = /LinkedInBot|facebookexternalhit|Facebot|Twitterbot|Slackbot|Discordbot|WhatsApp|TelegramBot/i;

module.exports = async (req, res) => {
  const ua = (req.headers && req.headers['user-agent']) || '';
  const isBotGetHome = req.method === 'GET' && (req.url === '/' || req.url.startsWith('/?')) && SOCIAL_BOT_RE.test(ua);

  if (!dbReady && !isBotGetHome) {
    await initDb();
    dbReady = true;
  }
  return app(req, res);
};
