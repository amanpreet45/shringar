const nodemailer = require('nodemailer');

// Initialize transporter when file loads
let transporter = null;

function initializeTransporter() {
  if (transporter) return transporter;
  
  transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    },
    tls: {
      rejectUnauthorized: false
    }
  });
  
  return transporter;
}

async function _sendEmail(to, subject, htmlContent, textContent) {
  try {
    const mailTransporter = initializeTransporter();
    
    const mailOptions = {
      from: `${process.env.FROM_NAME || 'Simran\'s Vastra'} <${process.env.EMAIL_USER}>`,
      to: to.trim(),
      subject: subject,
      html: htmlContent,
      text: textContent
    };
    
    console.log(`📧 Sending email to ${to}...`);
    const info = await mailTransporter.sendMail(mailOptions);
    console.log(`✅ Email sent successfully!`, info.messageId);
    return info;
  } catch (error) {
    console.error(`❌ Email failed for ${to}:`, error.message);
    console.error('Full error:', error);
    throw error;
  }
}

async function notifyEmailVerification(email, verificationToken) {
  const verificationLink = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/verify-email?token=${verificationToken}`;
  
  const htmlContent = `
<!DOCTYPE html>
<html>
<body style="font-family: Arial, sans-serif;">
  <h2>Welcome to Simran's Vastra!</h2>
  <p>Please verify your email to confirm your account.</p>
  <a href="${verificationLink}" style="background-color: #007bff; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
    Verify Email
  </a>
  <p style="color: #999; font-size: 12px;">Link expires in 24 hours.</p>
  <p>Or copy: ${verificationLink}</p>
</body>
</html>
  `;
  
  const textContent = `Verify your email: ${verificationLink}`;
  
  return _sendEmail(email, 'Verify Your Simran\'s Vastra Account', htmlContent, textContent);
}

async function notifyPasswordReset(email, resetToken) {
  const resetLink = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password?token=${resetToken}`;
  
  const htmlContent = `
<!DOCTYPE html>
<html>
<body style="font-family: Arial, sans-serif;">
  <h2>Password Reset Request</h2>
  <p>Click the link below to reset your password.</p>
  <a href="${resetLink}" style="background-color: #007bff; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
    Reset Password
  </a>
  <p style="color: #999; font-size: 12px;">Link expires in 1 hour.</p>
  <p>Or copy: ${resetLink}</p>
</body>
</html>
  `;
  
  const textContent = `Reset your password: ${resetLink}`;
  
  return _sendEmail(email, 'Reset Your Password', htmlContent, textContent);
}

module.exports = {
  notifyEmailVerification,
  notifyPasswordReset,
  initializeTransporter
};