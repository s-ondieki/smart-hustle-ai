const hustlesData = require('./data/hustles.json');

function normalize(str) {
  return (str || '').toLowerCase();
}

function recommendHustles({ skills, location, budget, availability }) {
  const skillText = normalize(skills);
  const locText = normalize(location);
  const budgetText = normalize(budget);
  const timeText = normalize(availability);

  // score each hustle
  const scored = hustlesData.map(h => {
    let score = 0;

    // skills match
    if (h.keywords) {
      h.keywords.forEach(k => {
        if (skillText.includes(k)) score += 3;
      });
    }

    // location
    if (h.location === 'remote') {
      score += 1; // always a bit flexible
    }
    if (locText && h.preferredLocations?.some(l => locText.includes(l))) {
      score += 2;
    }

    // budget
    if (budgetText.includes('low') && h.costLevel === 'low') score += 2;
    if (budgetText.includes('medium') && h.costLevel === 'medium') score += 2;
    if (budgetText.includes('high') && h.costLevel === 'high') score += 2;

    // time
    if (timeText.includes('5') && h.timePerWeek === 'low') score += 2;
    if (timeText.includes('10') && h.timePerWeek === 'medium') score += 2;
    if (timeText.includes('20') && h.timePerWeek === 'high') score += 2;

    return { ...h, score };
  });

  // filter + sort
  return scored
    .filter(h => h.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5); // top 5
}

module.exports = recommendHustles;