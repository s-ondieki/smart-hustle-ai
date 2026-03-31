// ...existing code...
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend from ../public
app.use(express.static(path.join(__dirname, '..', 'public')));

// --- Simple Rule-based Recommendation Engine (MVP) ---
function recommendHustles({ skills = '', location = '', budget = 0, availability = 0 }) {
  const normalized = (skills || '').toLowerCase();

  let hustles = [];

  if (normalized.includes('code') || normalized.includes('programming') || normalized.includes('developer')) {
    hustles.push({
      name: 'Web Development',
      estimatedIncomeRange: '$300 - $1500 / month',
      description: 'Build websites for local businesses, portfolios, and small e‑commerce stores.'
    });
    hustles.push({
      name: 'Freelance Programming',
      estimatedIncomeRange: '$500 - $2000 / month',
      description: 'Take on small freelance coding tasks (bug fixes, scripts, automation).'
    });
  } else if (normalized.includes('write') || normalized.includes('content') || normalized.includes('copy')) {
    hustles.push({
      name: 'Blogging',
      estimatedIncomeRange: '$100 - $800 / month',
      description: 'Create niche blogs and monetize via ads, affiliate links, and sponsorships.'
    });
    hustles.push({
      name: 'Copywriting',
      estimatedIncomeRange: '$300 - $1200 / month',
      description: 'Write sales pages, emails, and ads for small businesses and creators.'
    });
  } else if (normalized.includes('design') || normalized.includes('graphics')) {
    hustles.push({
      name: 'Graphic Design Services',
      estimatedIncomeRange: '$200 - $1200 / month',
      description: 'Design logos, banners, and social media graphics for clients.'
    });
    hustles.push({
      name: 'Social Media Branding Packages',
      estimatedIncomeRange: '$150 - $900 / month',
      description: 'Create full branding kits (cover images, templates, highlight icons).'
    });
  } else {
    hustles.push({
      name: 'General Online Gigs',
      estimatedIncomeRange: '$100 - $500 / month',
      description: 'Micro-tasks, surveys, transcription, and basic virtual assistance.'
    });
  }

  // Basic “income tuning” based on availability/budget (very simplified)
  const availabilityNum = Number(availability) || 0;
  const budgetNum = Number(budget) || 0;

  hustles = hustles.map(h => {
    let note = '';
    if (availabilityNum >= 20) {
      note += 'High time availability: prioritize longer projects and recurring clients. ';
    } else if (availabilityNum > 0) {
      note += 'Low time availability: start with small, quick tasks. ';
    }

    if (budgetNum === 0) {
      note += 'Zero budget: focus on free tools and platforms.';
    } else if (budgetNum > 0 && budgetNum <= 100) {
      note += 'Small budget: invest in basic tools or learning resources.';
    } else if (budgetNum > 100) {
      note += 'Larger budget: consider paid ads, premium tools, or advanced courses.';
    }

    return { ...h, strategyNote: note.trim() };
  });

  return hustles;
}

// --- API Endpoint ---
app.post('/api/recommend', (req, res) => {
  const { skills, location, budget, availability } = req.body || {};
  try {
    const hustles = recommendHustles({ skills, location, budget, availability });
    res.json({ hustles });
  } catch (err) {
    console.error('Recommend error:', err);
    res.status(500).json({ error: 'Failed to generate recommendations' });
  }
});

// Fallback to index.html for any unknown route (supports direct linking)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Smart Hustle AI server running at http://localhost:${PORT}`);
});
// ...existing code...