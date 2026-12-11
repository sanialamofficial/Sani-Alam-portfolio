const nodemailer = require('nodemailer');

function createTransporter() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
    auth: { user, pass },
  });
}

async function sendQuoteEmail(quote) {
  const transporter = createTransporter();
  const to = process.env.OWNER_EMAIL || 'sanialamofficial@gmail.com';
  if (!transporter) {
    console.log('[Mail] SMTP not configured. Quote saved to DB:', quote.subject);
    return { sent: false, reason: 'smtp_not_configured' };
  }

  await transporter.sendMail({
    from: `"Portfolio Quote" <${process.env.SMTP_USER}>`,
    to,
    replyTo: quote.email,
    subject: `[Portfolio Quote] ${quote.subject} — ${quote.name}`,
    html: `
      <div style="font-family:Inter,Arial,sans-serif;padding:20px;background:#030816;color:#e2e8f0;border-radius:12px;">
        <h2 style="color:#38bdf8;margin-top:0;">New Project Quote Request</h2>
        <p><strong>Name:</strong> ${quote.name}</p>
        <p><strong>Email:</strong> ${quote.email}</p>
        <p><strong>Project Type:</strong> ${quote.subject}</p>
        <p><strong>Budget:</strong> ${quote.budget || 'Not specified'}</p>
        <hr style="border-color:#1e293b;" />
        <p style="white-space:pre-line;">${quote.message}</p>
      </div>
    `,
  });
  return { sent: true };
}

async function sendOtpEmail(otpCode) {
  const transporter = createTransporter();
  const to = process.env.OWNER_EMAIL || 'sanialamofficial@gmail.com';
  if (!transporter) {
    console.log(`[Mail] SMTP not configured. Owner OTP code: ${otpCode}`);
    return { sent: false, reason: 'smtp_not_configured' };
  }

  await transporter.sendMail({
    from: `"Portfolio Security" <${process.env.SMTP_USER}>`,
    to,
    subject: 'Your Portfolio Owner Passcode Reset OTP',
    html: `
      <div style="font-family:Inter,Arial,sans-serif;padding:20px;background:#030816;color:#e2e8f0;border-radius:12px;">
        <h2 style="color:#38bdf8;margin-top:0;">Owner Passcode Reset</h2>
        <p>Use the 6-digit verification code below to update your Owner CMS passcode. It expires in 10 minutes.</p>
        <div style="font-size:28px;font-weight:800;letter-spacing:6px;color:#38bdf8;padding:14px 20px;background:#07132c;border-radius:10px;display:inline-block;">
          ${otpCode}
        </div>
      </div>
    `,
  });
  return { sent: true };
}

module.exports = { sendQuoteEmail, sendOtpEmail };
