const app = require('../server');
const { initDb } = require('../config/db');

let dbReady = false;

module.exports = async (req, res) => {
  if (!dbReady) {
    await initDb();
    dbReady = true;
  }
  return app(req, res);
};
