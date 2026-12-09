const store=window.BrickBrainInventory;
const $=id=>document.getElementById(id);
function renderInventory(){
 const items=store.load(), totals=store.byCategory(items);
 $('totalPieces').textContent=store.total(items).toLocaleString();$('uniquePieces').textContent=items.length;$('categoryCount').textContent=Object.values(totals).filter(n=>n>0).length;
 const query=$('searchPieces').value.trim().toLowerCase(),category=$('filterCategory').value;
 const filtered=items.map((item,index)=>({...item,index})).filter(p=>(!category||p.category===category)&&p.name.toLowerCase().includes(query));
 const root=$('inventoryList');root.replaceChildren();
 if(!filtered.length){const empty=document.createElement('p');empty.className='inventory-empty';empty.textContent=items.length?'No matching pieces found.':'No pieces added yet. Add your first LEGO piece!';root.append(empty);return;}
 for(const piece of filtered){const row=document.createElement('div');row.className='inventory-row';const details=document.createElement('div');const name=document.createElement('strong');name.textContent=piece.name;const categoryLabel=document.createElement('small');categoryLabel.textContent=piece.category;details.append(name,categoryLabel);
 const actions=document.createElement('div');actions.className='inventory-row-actions';const qty=document.createElement('span');qty.textContent='Qty: '+piece.quantity;
 const edit=document.createElement('button');edit.textContent='Edit';edit.addEventListener('click',()=>{const value=prompt('New quantity for '+piece.name+':',piece.quantity);if(value===null)return;const n=Number(value);if(!Number.isSafeInteger(n)||n<1||n>100000){alert('Enter a whole number from 1 to 100000.');return;}const latest=store.load();latest[piece.index].quantity=n;store.save(latest);renderInventory();});
 const remove=document.createElement('button');remove.textContent='Remove';remove.className='remove';remove.addEventListener('click',()=>{if(!confirm('Remove '+piece.name+'?'))return;const latest=store.load();latest.splice(piece.index,1);store.save(latest);renderInventory();});actions.append(qty,edit,remove);row.append(details,actions);root.append(row);}
}
$('pieceForm').addEventListener('submit',e=>{e.preventDefault();const name=$('pieceName').value.trim(),category=$('pieceCategory').value,quantity=Number($('pieceQuantity').value);if(!name||!store.categories.includes(category)||!Number.isSafeInteger(quantity)||quantity<1||quantity>100000){$('formMessage').textContent='Enter a valid name and quantity from 1 to 100000.';return;}
 const items=store.load();const match=items.find(p=>p.name.toLowerCase()===name.toLowerCase()&&p.category===category);if(match){if(match.quantity+quantity>100000){$('formMessage').textContent='Maximum quantity per entry is 100000.';return;}match.quantity+=quantity;}else items.push({name,category,quantity});store.save(items);$('pieceForm').reset();$('formMessage').textContent='Piece saved!';renderInventory();});
$('searchPieces').addEventListener('input',renderInventory);$('filterCategory').addEventListener('change',renderInventory);renderInventory();
