// BrickBrain - My Creations
const creationsKey = 'brickbrainCreations';
const $ = id => document.getElementById(id);

function readSaved(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
}

function loadCreations() {
    const saved = readSaved(creationsKey, []);
    return Array.isArray(saved) ? saved : [];
}

function renderCreations() {
    const creations = loadCreations();
    const progress = readSaved('brickbrainChallengeData', {});
    $('totalCreations').textContent = creations.length;
    $('completedChallenges').textContent = progress.completed || 0;
    $('currentDifficulty').textContent = progress.recommendedDifficulty || 'Beginner';

    const query = $('searchCreations').value.trim().toLowerCase();
    const difficulty = $('filterDifficulty').value;
    const type = $('filterBuildType').value;
    const filtered = creations.map((creation, index) => ({creation, index})).filter(({creation: c}) =>
        String(c.challenge || '').toLowerCase().includes(query) &&
        (!difficulty || c.difficulty === difficulty) &&
        (!type || c.type === type));
    const root = $('creationsList');
    root.replaceChildren();

    if (!filtered.length) {
        const empty = document.createElement('div');
        empty.className = 'empty-state';
        const heading = document.createElement('h4');
        heading.textContent = creations.length ? 'No matching creations' : 'No creations yet';
        const message = document.createElement('p');
        message.textContent = creations.length ? 'Try changing your search or filters.' : 'Complete a challenge to start your collection.';
        empty.append(heading, message);
        if (!creations.length) {
            const link = document.createElement('a');
            link.href = 'challenges.html';
            link.className = 'primary-button';
            link.textContent = 'Create a Challenge';
            empty.append(link);
        }
        root.append(empty);
        return;
    }

    const labels = {tooEasy: 'Too Easy', justRight: 'Just Right', tooHard: 'Too Hard'};
    for (const {creation, index} of filtered) {
        const card = document.createElement('article');
        card.className = 'creation-card';
        const badge = document.createElement('span');
        badge.className = 'difficulty-badge';
        badge.textContent = creation.difficulty || 'Unknown difficulty';
        const title = document.createElement('h3');
        title.textContent = creation.challenge || 'Completed build';
        const meta = document.createElement('p');
        meta.className = 'creation-meta';
        meta.textContent = `${creation.type || 'Build'} • ${creation.date || 'Date unavailable'}`;
        const feedback = document.createElement('p');
        feedback.textContent = 'Feedback: ' + (labels[creation.feedback] || 'Not rated');
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'delete-creation';
        remove.textContent = 'Delete Creation';
        remove.addEventListener('click', () => {
            if (!confirm('Delete this saved creation?')) return;
            const latest = loadCreations();
            if (JSON.stringify(latest[index]) !== JSON.stringify(creation)) { renderCreations(); return; }
            latest.splice(index, 1);
            localStorage.setItem(creationsKey, JSON.stringify(latest));
            renderCreations();
        });
        card.append(badge, title, meta, feedback, remove);
        root.append(card);
    }
}

$('searchCreations').addEventListener('input', renderCreations);
$('filterDifficulty').addEventListener('change', renderCreations);
$('filterBuildType').addEventListener('change', renderCreations);
window.addEventListener('storage', renderCreations);
renderCreations();
