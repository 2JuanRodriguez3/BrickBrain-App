function read(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
const progress = read('brickbrainChallengeData', {});
const creations = read('brickbrainCreations', []);
const values = { total: window.BrickBrainInventory.total(), completed: progress.completed || 0, saved: Array.isArray(creations) ? creations.length : 0, recommended: progress.recommendedDifficulty || 'Beginner', quick: progress.quickGenerated || 0, custom: progress.customGenerated || 0, tooEasy: progress.feedback?.tooEasy || 0, justRight: progress.feedback?.justRight || 0, tooHard: progress.feedback?.tooHard || 0 };
for (const [id,value] of Object.entries(values)) document.getElementById(id).textContent = value;
