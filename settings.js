const key = 'brickbrainPreferences';
const difficulty = document.getElementById('difficulty');
const buildType = document.getElementById('buildType');
const status = document.getElementById('status');
try { const p = JSON.parse(localStorage.getItem(key)||'{}') || {}; difficulty.value = p.difficulty || ''; buildType.value = p.buildType || ''; } catch {}
if(difficulty.selectedIndex < 0) difficulty.value='';
if(buildType.selectedIndex < 0) buildType.value='';
document.getElementById('preferences').addEventListener('submit', e => { e.preventDefault(); localStorage.setItem(key, JSON.stringify({difficulty:difficulty.value,buildType:buildType.value})); status.textContent='Preferences saved!'; });
document.getElementById('reset').addEventListener('click', () => { localStorage.removeItem(key); difficulty.value=''; buildType.value=''; status.textContent='Preferences reset!'; });
