require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Basic validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: 'Invalid email address.' });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"${name}" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #6c63ff;">New Message from Portfolio</h2>
          <hr style="border-color: #6c63ff;" />
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p style="background: #f4f4f4; padding: 15px; border-radius: 8px;">${message}</p>
          <hr style="border-color: #6c63ff;" />
          <p style="color: #999; font-size: 12px;">Sent via Bivek's Portfolio Website</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({ success: false, message: 'Failed to send message. Please try again.' });
  }
});

// Portfolio data API
app.get('/api/portfolio', (req, res) => {
  const portfolioData = {
    name: 'Bivek Chaudhary',
    title: 'Designer & Data Analyst',
    city: 'Kathmandu',
    phone: '9812522861',
    email: 'bivekchaudhary377@gmail.com',
    bio: '21-year-old energetic individual currently studying BSc.IT at Techspire College. Aspiring designer and data analyst with a strong passion for video editing, cinematography, and graphic design.',
    skills: {
      technical: ['Figma', 'Java', 'Python', 'HTML/CSS', 'Data Analysis', 'UI/UX Design'],
      soft: ['Videography', 'Time Management', 'Active Listener', 'Team Collaboration'],
    },
    education: [
      {
        degree: 'BSc (Hons) Information Technology',
        institution: 'Techspire College, New Baneshwor',
        affiliation: 'Asia Pacific University, Malaysia',
        duration: '2024 – Present',
        location: 'Kathmandu',
      },
      {
        degree: '+2 High School',
        institution: 'United Education Academy',
        duration: '2021 – 2023',
        location: 'Kathmandu',
      },
      {
        degree: 'Secondary School (SEE)',
        institution: "Little Angels' Secondary School",
        duration: '2021',
        location: 'Kathmandu',
      },
    ],
    projects: [
      {
        title: 'Bluetooth Control Car',
        tech: 'Arduino',
        description: 'Built a remote-controlled car using Arduino and Bluetooth module, programmed to receive and execute directional commands wirelessly.',
        icon: 'fa-car',
      },
      {
        title: 'Cultural Website',
        tech: 'HTML / CSS / JavaScript',
        description: 'Designed and developed a cultural showcase website with interactive galleries, smooth animations, and responsive layout.',
        icon: 'fa-globe',
      },
      {
        title: 'Hall Booking System',
        tech: 'Java',
        description: 'Created a full-featured hall booking management system in Java with user authentication, booking calendar, and admin panel.',
        icon: 'fa-calendar-check',
      },
    ],
    certifications: [
      { name: 'Figma – Intermediate Training', icon: 'fa-pen-nib' },
      { name: 'Java – Intermediate Training', icon: 'fa-coffee' },
      { name: 'Python – Intermediate Training', icon: 'fa-python' },
    ],
    activities: [
      { name: 'Music Club', icon: 'fa-music' },
      { name: 'Hiking Club', icon: 'fa-mountain' },
    ],
  };

  res.json(portfolioData);
});

// Catch-all: serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Portfolio server running at http://localhost:${PORT}`);
});
