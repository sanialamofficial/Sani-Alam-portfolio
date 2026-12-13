const crypto = require('crypto');
const PortfolioModel = require('../models/PortfolioModel');
const mailService = require('../services/mailService');

const COOKIE_NAME = 'sani_owner_session';

function signToken(payload) {
  const secret = process.env.SESSION_SECRET || 'dev_portfolio_secret_change_me';
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyToken(token) {
  if (!token || !token.includes('.')) return null;
  const secret = process.env.SESSION_SECRET || 'dev_portfolio_secret_change_me';
  const [data, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', secret).update(data).digest('base64url');
  if (sig !== expected) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf-8'));
    if (parsed.exp && Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

exports.requireOwner = (req, res, next) => {
  const token = req.cookies && req.cookies[COOKIE_NAME];
  const session = verifyToken(token);
  if (!session || !session.owner) {
    return res.status(401).json({ ok: false, error: 'Unauthorized owner session.' });
  }
  next();
};

exports.login = async (req, res) => {
  try {
    const { passcode } = req.body || {};
    const valid = await PortfolioModel.verifyPasscode(passcode);
    if (!valid) {
      return res.status(401).json({ ok: false, error: 'Incorrect passcode.' });
    }
    const token = signToken({ owner: true, exp: Date.now() + 12 * 60 * 60 * 1000 });
    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 12 * 60 * 60 * 1000,
    });
    const quotes = await PortfolioModel.getQuotes();
    res.json({ ok: true, quotes });
  } catch (err) {
    console.error('[AdminController.login]', err);
    res.status(500).json({ ok: false, error: 'Login failed.' });
  }
};

exports.logout = (req, res) => {
  res.clearCookie(COOKIE_NAME);
  res.json({ ok: true });
};

exports.saveState = async (req, res) => {
  try {
    const incoming = req.body && req.body.state;
    if (!incoming) return res.status(400).json({ ok: false, error: 'Missing state payload.' });
    const current = await PortfolioModel.getFullState();
    const nextState = {
      passcodeHash: current.passcodeHash,
      home: incoming.home || current.home,
      about: incoming.about || current.about,
      skills: Array.isArray(incoming.skills) ? incoming.skills : current.skills,
      projects: Array.isArray(incoming.projects) ? incoming.projects : current.projects,
      contacts: Array.isArray(incoming.contacts) ? incoming.contacts : current.contacts,
      certifications: Array.isArray(incoming.certifications) ? incoming.certifications : (current.certifications || []),
    };
    await PortfolioModel.saveFullState(nextState);
    res.json({ ok: true });
  } catch (err) {
    console.error('[AdminController.saveState]', err);
    res.status(500).json({ ok: false, error: 'Failed to save portfolio state.' });
  }
};

exports.resetDefaults = async (req, res) => {
  try {
    const current = await PortfolioModel.getFullState();
    const fresh = PortfolioModel.buildDefaultState();
    fresh.passcodeHash = current.passcodeHash;
    await PortfolioModel.saveFullState(fresh);
    const { passcodeHash, ...publicData } = fresh;
    res.json({ ok: true, state: publicData });
  } catch (err) {
    console.error('[AdminController.resetDefaults]', err);
    res.status(500).json({ ok: false, error: 'Failed to reset defaults.' });
  }
};

exports.requestOtp = async (req, res) => {
  try {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    await PortfolioModel.createOtpToken(code);
    const mailResult = await mailService.sendOtpEmail(code);
    res.json({
      ok: true,
      emailed: mailResult.sent,
      message: mailResult.sent
        ? '6-digit verification code sent to your owner Gmail.'
        : 'SMTP not configured in .env yet — check server console logs for the 6-digit OTP code.'
    });
  } catch (err) {
    console.error('[AdminController.requestOtp]', err);
    res.status(500).json({ ok: false, error: 'Could not generate OTP.' });
  }
};

exports.verifyOtpAndUpdatePasscode = async (req, res) => {
  try {
    const { otp, newPasscode } = req.body || {};
    if (!otp || !newPasscode || String(newPasscode).trim().length < 4) {
      return res.status(400).json({ ok: false, error: 'Valid OTP and a new passcode (min 4 characters) are required.' });
    }
    const ok = await PortfolioModel.consumeOtpToken(String(otp).trim());
    if (!ok) {
      return res.status(400).json({ ok: false, error: 'Invalid or expired OTP code.' });
    }
    await PortfolioModel.updatePasscode(String(newPasscode).trim());
    res.json({ ok: true, message: 'Owner passcode updated successfully.' });
  } catch (err) {
    console.error('[AdminController.verifyOtpAndUpdatePasscode]', err);
    res.status(500).json({ ok: false, error: 'Failed to update passcode.' });
  }
};
