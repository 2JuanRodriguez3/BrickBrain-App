document.addEventListener('DOMContentLoaded',()=>{
 const inv=window.BrickBrainInventory;if(!inv)return;
 const pieces=inv.load(),counts=inv.byCategory();
 const stat=document.querySelector('.stat-card.purple h3');if(stat)stat.textContent=inv.total(pieces).toLocaleString();
 const circle=document.querySelector('.chart-circle strong');if(circle)circle.textContent=inv.total(pieces).toLocaleString();
 document.querySelectorAll('.inventory-list > div').forEach(row=>{const label=row.querySelector('span')?.textContent.trim();const value=row.querySelector('strong');if(value&&label in counts)value.textContent=counts[label].toLocaleString();});
 let creations = [];
 try { creations = JSON.parse(localStorage.getItem('brickbrainCreations') || '[]'); } catch {}
 const builds = document.querySelector('.stat-card.gold h3');
 if (builds) builds.textContent = Array.isArray(creations) ? creations.length : 0;
 const saved=JSON.parse(localStorage.getItem('brickbrainChallengeData')||'{}');const complete=document.querySelector('.stat-card.blue h3');if(complete)complete.textContent=saved.completed||0;
 document.querySelector('.challenge-panel .primary-button')?.addEventListener('click',()=>location.href='challenges.html');
 document.querySelector('.inventory-panel .outline-button')?.addEventListener('click',()=>location.href='inventory.html');
});
