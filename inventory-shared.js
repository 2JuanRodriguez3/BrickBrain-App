/* Shared inventory data used across BrickBrain pages. */
window.BrickBrainInventory = {
 key: 'brickbrainInventory',
 categories: ['Bricks','Plates','Wheels','Technic','Other'],
 load() {
  try { const value=JSON.parse(localStorage.getItem(this.key)||'[]');
   return Array.isArray(value)?value.filter(p=>p && typeof p.name==='string' && this.categories.includes(p.category) && Number.isSafeInteger(p.quantity) && p.quantity>0):[];
  } catch { return []; }
 },
 save(items) { localStorage.setItem(this.key,JSON.stringify(items)); },
 total(items=this.load()) { return items.reduce((n,p)=>n+p.quantity,0); },
 byCategory(items=this.load()) { return Object.fromEntries(this.categories.map(c=>[c,items.filter(p=>p.category===c).reduce((n,p)=>n+p.quantity,0)])); }
};
