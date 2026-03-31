document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('hustleForm');
  const resultsEl = document.getElementById('results');

  if (!form || !resultsEl) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const payload = {
      skills: formData.get('skills') || '',
      location: formData.get('location') || '',
      budget: formData.get('budget') || '',
      availability: formData.get('availability') || ''
    };

    resultsEl.innerHTML = '<p>Thinking of ideas for you...</p>';

    try {
      const res = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      renderResults(data.hustles || []);
    } catch (err) {
      console.error(err);
      resultsEl.innerHTML = '<p>Something went wrong. Please try again.</p>';
    }
  });

  function renderResults(hustles) {
    if (!hustles.length) {
      resultsEl.innerHTML = `
        <p class="placeholder">
          No strong matches yet. Try adding more detail about your skills or time.
        </p>
      `;
      return;
    }

    resultsEl.innerHTML = hustles.map(h => `
      <article class="hustle">
        <h3>${h.title}</h3>
        <p>${h.description}</p>
        ${h.gettingStarted ? `<p class="getting-started"><strong>First step:</strong> ${h.gettingStarted}</p>` : ''}
      </article>
    `).join('');
  }
});