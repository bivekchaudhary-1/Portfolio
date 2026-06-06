const express = require('express');
const router = express.Router();

// GET /api/portfolio
router.get('/', (req, res) => {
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

module.exports = router;
