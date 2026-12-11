const PortfolioModel = require('../models/PortfolioModel');
const mailService = require('../services/mailService');

exports.renderHome = async (req, res) => {
  try {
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
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ ok: false, error: 'Name, email, project type, and details are required.' });
    }
    const saved = await PortfolioModel.addQuote({
      name: String(name).trim(),
      email: String(email).trim(),
      subject: String(subject).trim(),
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
