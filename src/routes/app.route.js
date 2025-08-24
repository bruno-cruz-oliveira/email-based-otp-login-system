const { Router } = require('express');
const nodemailer = require('nodemailer');

const appRouter = Router();

// Email transporter setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

//! Homepage route
appRouter.get('/', (req, res) => {
  res.render('index', { title: 'Home- OTO Auth System' });
});

//! How it works route
appRouter.get('/how-it-works', (req, res) => {
  res.render('how-it-works', { title: 'How it Works- OTO Auth System' });
});

//! Login route
appRouter.get('/login', (req, res) => {
  res.render('login', {
    title: 'Login - OTP Auth System',
    error: req.query.error || null,
  });
});

//! Send OTP login route
appRouter.post('/send-otp', async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000); // 6-digit OTP

  // Store OTP in session
  req.session.otp = otp;
  req.session.email = email;
  req.session.otpExpiry = Date.now() + 5 * 60 * 1000; // 5 minutes expiry

  // Send email
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Your OTP for Login',
      text: `Your OTP is: ${otp}. This OTP will expire in 5 minutes.`,
    });
    res.render('verify-otp', {
      title: 'Verify OTP - OTP Auth System',
      email: email,
      error: null,
    });
  } catch (error) {
    console.error('Error sending email:', error);
    res.render('login', {
      title: 'Login - OTP Auth System',
      error: 'Failed to send OTP. Please try again.',
    });
  }
});

//! Verify OTP
appRouter.post('/verify-otp', (req, res) => {
  const { otp } = req.body;

  if (!req.session.otp || !req.session.otpExpiry) {
    return res.render('verify-otp', {
      title: 'Verify OTP - OTP Auth System',
      email: req.session.email,
      error: 'OTP session expired. Please try again.',
    });
  }

  if (Date.now() > req.session.otpExpiry) {
    return res.render('verify-otp', {
      title: 'Verify OTP - OTP Auth System',
      email: req.session.email,
      error: 'OTP has expired. Please request a new one.',
    });
  }

  if (parseInt(otp) === req.session.otp) {
    req.session.isAuthenticated = true;
    res.render('dashboard', {
      title: 'Dashboard - OTP Auth System',
      email: req.session.email,
    });
  } else {
    res.render('verify-otp', {
      title: 'Verify OTP - OTP Auth System',
      email: req.session.email,
      error: 'Invalid OTP. Please try again.',
    });
  }
});

appRouter.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

module.exports = appRouter;
