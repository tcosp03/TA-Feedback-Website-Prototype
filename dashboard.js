const names = ['Tayleigh Woolley', 'Mackenzie Fasteson', 'Sage Mumford', 'Millie Reid', 'Ben Roche'];
const metrics = [
  ['knowledge', 'Knowledge of the material'],
  ['gradingTimeline', 'Grading timeline'],
  ['communicationQuality', 'Communication quality'],
  ['communicationSpeed', 'Communication timeline'],
  ['satisfaction', 'Overall satisfaction']
];

const legacyNames = ['Alex Johnson', 'Jordan Lee', 'Morgan Smith'];
const storedResponses = JSON.parse(localStorage.getItem('ta-feedback-responses') || '[]');
const all = storedResponses.filter(response => !legacyNames.includes(response.ta));
if (all.length !== storedResponses.length) localStorage.setItem('ta-feedback-responses', JSON.stringify(all));
const root = document.querySelector('#dashboard-content');
const filter = document.querySelector('#human-filter');

const averageValue = (rows, key) => rows.length
  ? rows.reduce((sum, row) => sum + row[key], 0) / rows.length
  : null;

const average = (rows, key) => {
  const value = averageValue(rows, key);
  return value === null ? '—' : value.toFixed(1);
};

const stars = value => {
  const filled = value === null ? 0 : Math.round(value);
  return `<span class="stars" aria-label="${value === null ? 'No rating' : `${value.toFixed(1)} out of 5`}">${'★'.repeat(filled)}${'☆'.repeat(5 - filled)}</span>`;
};

function renderDashboard() {
  const selected = filter.value;

  if (!selected) {
    root.innerHTML = '<div class="dashboard-empty">Select a Human to view feedback.</div>';
    return;
  }

  const selectedNames = selected === 'Bro Pa' ? names : [selected];

  root.innerHTML = selectedNames.map(name => {
    const rows = all.filter(row => row.ta === name);
    const satisfaction = averageValue(rows, 'satisfaction');

    return `<section class="dash-card">
      <div class="card-head">
        <div><h2>${name}</h2><p>${rows.length} response${rows.length === 1 ? '' : 's'} · Anonymous</p></div>
        <strong>${stars(satisfaction)}</strong>
      </div>
      <div class="metric-grid">
        ${metrics.map(([key, label]) => {
          const metricValue = averageValue(rows, key);
          const width = metricValue === null ? 0 : metricValue / 5 * 100;
          return `<div><span>${label}</span><div class="bar"><i style="width:${width}%"><b>${average(rows, key)}</b></i></div></div>`;
        }).join('')}
      </div>
      <details><summary>Written responses (${rows.length})</summary>${rows.length
        ? rows.map(row => `<article><b>Loved:</b> ${escapeHtml(row.loved || 'No response')}<br><b>Suggestion:</b> ${escapeHtml(row.change || 'No response')}</article>`).join('')
        : '<p>No responses yet.</p>'}</details>
    </section>`;
  }).join('');
}

filter.addEventListener('change', renderDashboard);
renderDashboard();

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[character]));
}
