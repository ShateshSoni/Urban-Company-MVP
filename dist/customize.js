const scopeCatalog=new Map();
for(const serviceName of [...new Set(categories.flatMap(c=>c[1]))]){
  const variants=tierPages[serviceName]?Object.entries(tierPages[serviceName]):[['',servicePages[serviceName]]];
  for(const [tier,page] of variants){
    page.groups.flatMap(g=>g[2]).forEach((c,index)=>{
      const value={...TaskScope.scope(serviceName,c.title,c.description,c.duration),image:c.image};
      scopeCatalog.set(serviceName+'::reference'+(tier?':'+tier:'')+'|'+index,value);
      if(!tier)scopeCatalog.set(serviceName+'|'+index,value);
      const options=optionSets[serviceName+'::reference|'+index];
      options?.choices.forEach(choice=>scopeCatalog.set(choice.key,{...value,title:c.title+' · '+choice.label,unit:value.unit+' · '+choice.label}));
    });
  }
}
function scopeForKey(key,item=cart[key]){
  return scopeCatalog.get(item?.catalogKey||key)||TaskScope.scope(key.split('::')[0].split('|')[0],item?.name||catalog[key.split('|')[0]]?.[key.split('|')[1]]?.[0]||'Selected service');
}
function upgradeCartItem(key,item){
  const scope=scopeForKey(key,item),basePrice=item.listBasePrice??item.basePrice??item.price;
  const selections=item.customization?.selections||{},quote=TaskScope.quote(scope,selections);
  return {...BookingCare.priceItem(scope,{...item,basePrice,customization:{selections}},quote),serviceGroup:scope.specialty||ProSystem.groupForService(scope.service),scopeSnapshot:{title:scope.title,unit:scope.unit,includes:item.qualityUpgrade?[...scope.includes,'Premium quality check: 30 extra minutes per unit with a Level 3 expert to verify every agreed task and make finishing adjustments']:scope.includes,excludes:scope.excludes,minutes:scope.minutes,level:scope.level}};
}
for(const [key,item] of Object.entries(cart))cart[key]=upgradeCartItem(key,item);
function customButton(key,item=cart[key]){return `<button class="customize-button" data-customize="${escapeHTML(key)}">✧ Customize${item?.customization?.lines?.length?' · '+item.customization.lines.length+' add-on'+(item.customization.lines.length===1?'':'s'):''}</button>`;}
function cartExtras(item){return item.customization?.lines?.length?`<ul class="cart-extra-list">${item.customization.lines.map(t=>`<li><span>+ ${t.qty} × ${escapeHTML(t.label)}</span><b>${money(t.total*item.qty)}</b></li>`).join('')}</ul><small class="extra-time">+${item.customization.minutes*item.qty} min · ${['','Trained','Skilled','Expert'][item.skillLevel]} professional</small>`:'';}
adjust=function(key,delta){
  const [s,i]=key.split('|'),entry=catalog[s]?.[i];if(!entry&&!cart[key])return;
  const previous=cart[key],qty=(previous?.qty||0)+delta;
  if(qty<=0)delete cart[key];else cart[key]=upgradeCartItem(key,{...previous,name:previous?.name||entry[0],price:previous?.price??entry[1],qty});
  save();refreshCustomizeButtons();if($('#modal-body').dataset.cart==='true')showCart();
};
function refreshCustomizeButtons(){
  document.querySelectorAll('[data-inline-customize]').forEach(el=>{const key=el.dataset.inlineCustomize;el.innerHTML=cart[key]?customButton(key):'';});
}
const renderCardBeforeScope=renderCard;
renderCard=function(c,key,index){
  const html=renderCardBeforeScope(c,key,index),scope=scopeForKey(key+'|'+index),k=key+'|'+index;
  const summary=`<details class="inline-scope"><summary>What’s included <span>${scope.includes.length} tasks</span></summary><p class="scope-unit">${escapeHTML(scope.unit)}</p><ul>${scope.includes.map(t=>`<li>${escapeHTML(t)}</li>`).join('')}</ul><p class="scope-exclusion"><b>Not included:</b> ${escapeHTML(scope.excludes.join('; '))}.</p></details>`;
  return html.replace('<button class="detail"',summary+`<p class="service-care-note">${BookingCare.policy}</p>`+'<button class="detail"').replace('</article>',`<div class="inline-customize" data-inline-customize="${escapeHTML(k)}">${cart[k]?customButton(k):''}</div></article>`);
};
function scopeContent(scope){return `<div class="scope-intro"><span>YOUR AGREED TASK LIST</span><h3>${escapeHTML(scope.unit)}</h3><p>${scope.minutes} min estimated · Level ${scope.level} ${['','Trained','Skilled','Expert'][scope.level]} professional</p></div><h3>What’s included</h3><ul class="scope-checklist">${scope.includes.map(t=>`<li><span aria-hidden="true">✓</span>${escapeHTML(t)}</li>`).join('')}</ul><h3>What’s not included</h3><ul class="scope-exclusions">${scope.excludes.map(t=>`<li>${escapeHTML(t)}</li>`).join('')}</ul><h3>Before the visit</h3><ul class="scope-exclusions">${scope.prepare.map(t=>`<li>${escapeHTML(t)}</li>`).join('')}</ul><p class="scope-tools">${escapeHTML(scope.tools)}</p><p class="scope-promise">${BookingCare.policy}</p>`;}
showReferenceDetails=function(index){
  const c=pageCards[index];if(!c)return;const key=activePage+'::reference'+(activeTier?':'+activeTier:'')+'|'+index,scope=scopeForKey(key);
  show(`<div class="scope-details"><p class="eyebrow">CLEAR SCOPE. CLEAR PRICE.</p><h2>${escapeHTML(c.title)}</h2><div class="scope-price">${money(c.price)} <span>base service</span></div>${scopeContent(scope)}<div class="scope-footer"><div data-quantity="${escapeHTML(key)}">${quantity(key)}</div>${cart[key]?customButton(key):''}</div><p class="demo-disclosure">Illustrative service scope for this prototype. Actual provider terms may differ.</p></div>`);$('#modal').className='scope-dialog';
};
showCart=function(){
  $('#modal-body').dataset.cart='true';
  show(`<div class="custom-cart"><h2>Your cart</h2><p class="muted">Your service, your task list. Review every extra before you book.</p>${Object.keys(cart).length?`${Object.entries(cart).map(([k,x])=>`<article class="custom-cart-item"><div class="cart-main-row"><div><h3>${escapeHTML(x.name)}</h3><p class="cart-base">Base ${money(x.basePrice??x.price)} × ${x.qty}</p></div><div>${quantity(k)}<b>${money(x.price*x.qty)}</b></div></div>${cartExtras(x)}<div class="cart-task-actions">${customButton(k,x)}<button class="text-button" data-cart-scope="${escapeHTML(k)}">Included task list</button></div></article>`).join('')}<div class="cart-price-breakdown"><div><span>Base services</span><b>${money(Object.values(cart).reduce((n,x)=>n+(x.basePrice??x.price)*x.qty,0))}</b></div><div><span>Selected add-ons</span><b>${money(Object.values(cart).reduce((n,x)=>n+(x.customization?.extra||0)*x.qty,0))}</b></div><div class="total"><span>Total</span><b>${money(total())}</b></div></div><p class="scope-promise">No unselected add-ons. Your confirmed task list is saved with the booking.</p><button class="primary" id="checkout">Choose date & time</button><p class="fine-print">Demo prices. No payment is collected.</p>`:'<div class="empty"><h3>Your cart is empty</h3><p class="muted">Choose a service to get started.</p><button class="primary" data-category="3">Explore services</button></div>'}</div>`);$('#modal').className='custom-cart-dialog';
};
renderPageCart=function(){
  const root=$('#page-cart');if(!root)return;const items=Object.entries(cart);root.className='page-cart';
  root.innerHTML=items.length?`<h2>Cart</h2>${items.map(([key,x])=>`<div class="page-cart-item"><div class="page-cart-row"><span>${escapeHTML(x.name)}</span><div>${quantity(key)}<b>${money(x.price*x.qty)}</b></div></div>${cartExtras(x)}${customButton(key,x)}</div>`).join('')}<div class="summary-row total"><span>Total</span><span>${money(total())}</span></div><button class="primary" data-cart>View cart</button>`:`<img src="${refAsset('empty-cart')}" alt=""><p>No items in your cart</p>`;
};
let customizationDraft=null;
function openCustomization(key){
  if(!cart[key])return;
  customizationDraft={key,selections:{...cart[key].customization?.selections},suggested:[],request:''};
  renderCustomization();
}
function renderCustomization(){
  const {key,selections}=customizationDraft,item=cart[key],scope=scopeForKey(key);
  show(`<div class="customization-window"><button class="text-button" data-custom-back>‹ Back to cart</button><p class="eyebrow">MAKE IT YOURS</p><h2>Customize your service</h2><p class="custom-service-name">${escapeHTML(item.name)}</p><div class="included-reminder"><span>✓</span><div><b>Your base service already covers ${scope.includes.length} tasks</b><button class="text-button" data-toggle-included>See what’s included</button></div></div><div id="custom-included" hidden>${scopeContent(scope)}</div><section class="task-assistant"><div class="assistant-heading"><span class="assistant-spark">✧</span><div><h3>Tell us what else you need</h3><p>Task assistant · demo effort-based estimates</p></div></div><label for="task-request" class="sr-only">Describe the extra work</label><textarea id="task-request" maxlength="500" placeholder="For example: ${scope.addons[0]?.description||'Tell us about your extra task'}"></textarea><button class="secondary" data-estimate-request>Find matching tasks</button><div id="assistant-response" aria-live="polite"></div></section><div class="section-title"><h3>Choose your add-ons</h3><span class="fine-print">Priced per service unit</span></div><p class="fine-print">For ${item.qty} booked unit${item.qty===1?'':'s'}, each selected add-on applies to all ${item.qty===1?'one':item.qty}. Edit the service quantity in your cart.</p><div class="addon-list">${scope.addons.map(t=>{const raw=TaskScope.priceTask(t,1),priced=BookingCare.priceItem(scope,item,{lines:[raw],level:scope.level,minutes:0}).customization.lines[0];return `<article class="addon-card"><div><h4>${escapeHTML(t.label)}</h4><p>${escapeHTML(t.description)}</p><div class="addon-meta">${t.minutes} min · ${['','Trained','Skilled','Expert'][t.level]}${t.level===3?' <span class="expert-required">Expert required</span>':''}</div><details class="addon-math"><summary>${money(priced.unitPrice)} / unit · See calculation</summary><p>${t.minutes} min × ${money(priced.rate)}/hour = ${money(priced.labour)} labour<br>Materials: ${money(priced.materials)}${priced.customerSupplied?' · your product':''}<br>Total: ${money(priced.unitPrice)}</p></details></div><div class="addon-quantity"><button data-addon-minus="${t.id}" aria-label="Remove ${escapeHTML(t.label)}">−</button><output id="addon-count-${t.id}">${selections[t.id]||0}</output><button data-addon-plus="${t.id}" aria-label="Add ${escapeHTML(t.label)}">+</button></div></article>`;}).join('')}</div><div class="custom-quote" id="custom-quote" aria-live="polite"></div><p class="fine-print">Quotes use extra time × skill rate + listed consumables, rounded to ₹5. No live AI model is used in this demo. Unknown requests are never silently priced or added.</p><div class="custom-actions"><button class="text-button" data-reset-addons>Reset add-ons</button><button class="primary" data-save-customization>Apply customization</button></div></div>`);
  $('#modal').className='customization-dialog';renderCustomQuote();
}
function renderCustomQuote(){
  const {key,selections}=customizationDraft,item=cart[key],scope=scopeForKey(key),updated=upgradeCartItem(key,{...item,customization:{selections}}),quote=updated.customization;
  for(const t of scope.addons){const node=$('#addon-count-'+t.id);if(node)node.textContent=selections[t.id]||0;}
  $('#custom-quote').innerHTML=`<h3>Your updated estimate</h3><div><span>Base service × ${item.qty}</span><b>${money(item.basePrice*item.qty)}</b></div><div><span>Selected add-ons × ${item.qty}</span><b>+ ${money(quote.extra*item.qty)}</b></div>${item.qualityUpgrade?`<div><span>Premium quality check × ${item.qty}</span><b>+ ${money(BookingCare.upgradePrice*item.qty)}</b></div>`:''}${quote.lines.map(t=>`<p>${t.qty} × ${escapeHTML(t.label)}${item.qty>1?' × '+item.qty+' services':''} <span>${money(t.total*item.qty)}</span></p>`).join('')}<div class="quote-total"><span>Updated service total</span><b>${money(updated.price*item.qty)}</b></div><div class="quote-difference"><span>Change from current cart</span><b>${quote.extra-item.customization.extra>=0?'+ ': '− '}${money(Math.abs(quote.extra-item.customization.extra)*item.qty)}</b></div><small>${(scope.minutes+quote.minutes)*item.qty} min estimated total · Level ${updated.skillLevel} ${['','Trained','Skilled','Expert'][updated.skillLevel]} professional${updated.skillLevel===3?' · Matched to an advanced specialist':''}</small>`;
}
function estimateRequest(){
  const text=$('#task-request').value.trim(),scope=scopeForKey(customizationDraft.key),root=$('#assistant-response');
  if(!text){root.innerHTML='<p>Please describe an extra task, or choose an add-on below.</p>';return;}
  const result=TaskScope.suggest(scope,text);customizationDraft.suggested=result.matches.map(t=>t.id);
  root.innerHTML=`<div class="assistant-answer">${result.included.map(t=>`<p class="already-included">✓ ${escapeHTML(t.label)} is already included. No extra charge.</p>`).join('')}${result.unsupported?'<p>This request needs a separate specialist assessment. It cannot be priced or added here.</p>':result.matches.length?`<p>These listed tasks match your request. Review their scope before adding them:</p>${result.matches.map(t=>`<div class="assistant-match"><b>${escapeHTML(t.label)}</b><span>+ ${money(BookingCare.priceItem(scope,cart[customizationDraft.key],{lines:[TaskScope.priceTask(t,1)],level:scope.level,minutes:0}).customization.lines[0].unitPrice)} · ${t.minutes} min</span></div>`).join('')}<button class="secondary" data-use-suggestions>Select these tasks</button>`:result.included.length?'':'<p>I couldn’t match that request to a priced task. Choose one of the defined add-ons below. No extra work or cost has been added.</p>'}<small>Only the named tasks are covered; the rest of your message is not added to the booking.</small></div>`;
}
function bookingTaskSummary(b){return `<section class="agreed-tasks"><h3>Your agreed task list</h3><p class="fine-print">This scope and price were saved when you confirmed. Additional work requires a new agreed quote.</p>${b.items.map(x=>`<details><summary>${x.qty} × ${escapeHTML(x.name)} <b>${money(x.price*x.qty)}</b></summary>${x.scopeSnapshot?`<p class="scope-unit">${escapeHTML(x.scopeSnapshot.unit)}</p><ul class="scope-checklist">${x.scopeSnapshot.includes.map(t=>`<li><span>✓</span>${escapeHTML(t)}</li>`).join('')}</ul>`:'<p class="fine-print">This earlier booking did not save a detailed task list.</p>'}${x.customization?.lines?.length?`<h4>Approved add-ons</h4>${cartExtras(x)}`:''}${x.scopeSnapshot?`<p class="fine-print"><b>Outside the base scope (covered only if selected as an add-on above):</b> ${escapeHTML(x.scopeSnapshot.excludes.join('; '))}</p>`:''}</details>`).join('')}</section>`;}
const detailsBeforeTasks=showBookingDetails;
showBookingDetails=function(id,assigned=false){detailsBeforeTasks(id,assigned);const b=bookings.find(x=>x.id===id);if(b)$('#modal .booking-items')?.insertAdjacentHTML('beforebegin',bookingTaskSummary(b));};
const checkoutBeforeTasks=checkout;
checkout=function(){checkoutBeforeTasks();const form=$('#booking-form');if(!form)return;const expert=ProSystem.requirements(cart).some(r=>r.level>=3);const div=document.createElement('div');div.className='checkout-scope-summary';div.innerHTML=`<h3>Your agreed scope</h3>${Object.values(cart).map(x=>`<div><b>${x.qty} × ${escapeHTML(x.name)}</b><span>${x.customization?.lines?.length?x.customization.lines.map(t=>t.label).map(escapeHTML).join(' · '):'Base task list included'}${x.qualityUpgrade?' · Premium quality check':''}${x.ownProducts?' · Customer-supplied products':''}</span></div>`).join('')}<p>${expert?'★ This booking requires a qualified Level 3 expert.':'Your professional is matched to the skills required for your task list.'}</p><button type="button" class="text-button" data-review-cart>Review tasks & price</button>`;form.querySelector('.summary-row.total').before(div);};

function topExpert(p){return p.skillLevel>=3&&p.rating>=4.9&&p.reviewCount>=100;}
function expertRibbon(p){return topExpert(p)?`<button class="top-expert-ribbon" data-expert-profile="${p.id}"><span>✦</span><b>TOP-RATED EXPERT</b><span>★ ${p.rating.toFixed(2)}</span></button>`:'';}
const cardBeforeQualifications=professionalCard;
professionalCard=function(p,context=''){const html=cardBeforeQualifications(p,context);return html.replace('<div class="professional-heading">',expertRibbon(p)+'<div class="professional-heading">').replace('<div class="professional-badges">',`<p class="qualification-line">${p.skillLevel===3?'✦':'✓'} Level ${p.skillLevel} · ${p.skillLevel===3?'Advanced specialist':'Skilled professional'} · Practical assessment passed</p><div class="professional-badges">`);};
const profileBeforeQualifications=showProfessional;
showProfessional=function(id,badge=''){profileBeforeQualifications(id,badge);const p=professionalById(id);if(!p)return;const profile=$('#modal .professional-profile');profile.querySelector('.professional-heading').insertAdjacentHTML('beforebegin',expertRibbon(p));profile.querySelector('.professional-stats').insertAdjacentHTML('afterend',`<section class="profile-section qualification-section"><p class="eyebrow">SKILL & QUALIFICATIONS</p><h3>Level ${p.skillLevel} · ${p.skillLevel===3?'Advanced specialist':'Skilled professional'}</h3><p>${p.skillLevel===3?'Qualified in this demo for complex work within the specialties below.':'Qualified in this demo for routine service and installation within the specialties below.'}</p><div class="training-list">${p.qualifications.map(q=>`<div><span>✓</span><div><b>${escapeHTML(q)}</b><small>Practical assessment passed · Sample training record</small></div></div>`).join('')}</div><p class="fine-print">${topExpert(p)?'Top-rated Expert: Level 3, a rating of at least 4.9 and 100+ reviews. ':''}These are fictional training records for the prototype, not real credentials.</p></section>`);};

document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;
  if(t.dataset.customize){openCustomization(t.dataset.customize);return;}
  if(t.dataset.cartScope){const scope=scopeForKey(t.dataset.cartScope);show(`<button class="text-button" data-custom-back>‹ Back to cart</button><h2>${escapeHTML(scope.title)}</h2>${scopeContent(scope)}`);$('#modal').className='scope-dialog';return;}
  if(t.hasAttribute('data-custom-back')){customizationDraft=null;showCart();return;}
  if(t.hasAttribute('data-toggle-included')){$('#custom-included').hidden=!$('#custom-included').hidden;return;}
  if(t.dataset.addonPlus||t.dataset.addonMinus){const id=t.dataset.addonPlus||t.dataset.addonMinus;customizationDraft.selections[id]=Math.max(0,Math.min(4,(customizationDraft.selections[id]||0)+(t.dataset.addonPlus?1:-1)));renderCustomQuote();return;}
  if(t.hasAttribute('data-estimate-request')){estimateRequest();return;}
  if(t.hasAttribute('data-use-suggestions')){customizationDraft.suggested.forEach(id=>customizationDraft.selections[id]=Math.max(1,customizationDraft.selections[id]||0));renderCustomQuote();$('#assistant-response').insertAdjacentHTML('beforeend','<p class="already-included">Selected for review. Apply customization to update your cart.</p>');return;}
  if(t.hasAttribute('data-reset-addons')){customizationDraft.selections={};renderCustomQuote();return;}
  if(t.hasAttribute('data-save-customization')){const {key,selections}=customizationDraft;if(!cart[key]){showCart();return;}cart[key]=upgradeCartItem(key,{...cart[key],customization:{selections:{...selections}}});save();refreshCustomizeButtons();customizationDraft=null;showCart();notifyCustomer('Task list and price updated.');return;}
  if(t.hasAttribute('data-review-cart')){captureCheckout();showCart();return;}
  if(t.dataset.expertProfile){showProfessional(t.dataset.expertProfile);return;}
});
// Render the current route after the scope and profile extensions are available.
if(activePage&&!document.body.classList.contains('preference-mode'))renderServicePage(activePage,activeTier);
if(document.body.classList.contains('account-mode'))renderAccountContent();
save();
