const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/AdminController');

router.post('/login', AdminController.login);
router.post('/logout', AdminController.logout);
router.put('/state', AdminController.requireOwner, AdminController.saveState);
router.post('/reset', AdminController.requireOwner, AdminController.resetDefaults);
router.post('/otp/request', AdminController.requireOwner, AdminController.requestOtp);
router.post('/otp/verify', AdminController.requireOwner, AdminController.verifyOtpAndUpdatePasscode);

module.exports = router;
