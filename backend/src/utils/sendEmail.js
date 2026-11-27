const nodemailer = require('nodemailer');

// Custom transport so nodemailer stays in use while sending over Brevo's HTTPS API
const brevoApiTransport = {
  name: 'brevo-api',
  version: '1.0.0',
  send(mail, callback) {
    const { from, to, subject, html } = mail.data;

    fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': process.env.BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender: {
          name: 'Password Reset',
          email: process.env.EMAIL_FROM || from,
        },
        to: [{ email: to }],
        subject,
        htmlContent: html,
      }),
    })
      .then(async (response) => {
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Brevo API error (${response.status}): ${errorText}`);
        }
        return response.json();
      })
      .then((result) => callback(null, result))
      .catch((err) => callback(err));
  },
};

const mailer = nodemailer.createTransport(brevoApiTransport);

async function sendEmail(to, subject, html) {
  await mailer.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject,
    html,
  });
}

module.exports = sendEmail;