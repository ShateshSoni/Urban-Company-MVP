let bundleRoof=7,bundleService='Electrician';
function combinationButton(key){return `<button class="combination-button" data-combination="${escapeHTML(key)}">⊞ Create a combination</button>`;}
const cardBeforeBundle=renderCard;
renderCard=function(c,key,index){return cardBeforeBundle(c,key,index).replace('</article>',combinationButton(key+'|'+index)+'</article>');};
const detailsBeforeBundle=showReferenceDetails;
showReferenceDetails=function(index){detailsBeforeBundle(index);const key=activePage+'::reference'+(activeTier?':'+activeTier:'')+'|'+index;$('#modal .scope-footer')?.insertAdjacentHTML('beforeend',combinationButton(key));};
function allBundleCards(name){
  const pages=tierPages[name]||{'':servicePages[name]};
  return Object.entries(pages).flatMap(([tier,page])=>page.groups.flatMap(g=>g[2]).flatMap((c,index)=>{const key=name+'::reference'+(tier?':'+tier:'')+'|'+index;const options=optionSets[key];return options?options.choices.map(choice=>({key:choice.key,name:catalog[choice.key.split('|')[0]][choice.key.split('|')[1]][0],price:catalog[choice.key.split('|')[0]][choice.key.split('|')[1]][1],image:c.image,tier})): [{key,name:c.title,price:c.price,image:c.image,tier}];}));
}
function openCombination(key=''){
  if(key){const scope=scopeForKey(key);bundleRoof=Math.max(0,categories.findIndex(c=>c[1].includes(scope.service)));bundleService=scope.service;
    if(!cart[key]&&!optionSets[key]){const [s,i]=key.split('|'),entry=catalog[s]?.[i];if(entry){cart[key]=upgradeCartItem(key,{name:entry[0],price:entry[1],qty:1});save();refreshCustomizeButtons();}}
  }
  if(!categories[bundleRoof][1].includes(bundleService))bundleService=categories[bundleRoof][1][0];renderCombination();
}
function renderCombination(){
  show(`<div class="combination-builder"><p class="eyebrow">ONE HOME. ONE BOOKING.</p><h2>Build your service combination</h2><p class="muted">Mix services under the same category or across categories. Choose one shared time or different visit times at checkout.</p><div class="bundle-fee-banner"><b>₹0 additional visiting fees · ₹0 convenience fee</b><span>Pay for your selected tasks. A separately selected inspection service keeps its listed price.</span></div><div class="bundle-filters"><label class="field">Service category<select id="bundle-roof">${categories.map((c,i)=>`<option value="${i}" ${bundleRoof===i?'selected':''}>${escapeHTML(c[0])}</option>`).join('')}</select></label><label class="field">Service<select id="bundle-service">${categories[bundleRoof][1].map(s=>`<option ${s===bundleService?'selected':''}>${escapeHTML(s)}</option>`).join('')}</select></label></div><div class="bundle-catalogue">${allBundleCards(bundleService).map(c=>`<article><img src="${refAsset(c.image)}" alt=""><div>${c.tier?`<small>${escapeHTML(c.tier)}</small>`:''}<h3>${escapeHTML(c.name)}</h3><b>${money(c.price)}</b></div><div data-quantity="${escapeHTML(c.key)}">${quantity(c.key)}</div></article>`).join('')}</div><div class="bundle-builder-summary"><div><b>${Object.values(cart).reduce((n,x)=>n+x.qty,0)} selected services</b><span>${money(total())}</span></div><button class="primary" data-cart>Review combination & choose times</button></div></div>`);$('#modal').className='combination-dialog';$('#modal-body').dataset.cart='false';
}
const adjustBeforeBundle=adjust;
adjust=function(key,delta){const builder=!!$('#modal .combination-builder');adjustBeforeBundle(key,delta);if(builder&&$('#modal').className!=='premium-offer-dialog')renderCombination();};
const cartBeforeBundle=showCart;
showCart=function(){cartBeforeBundle();const root=$('#modal .custom-cart');if(!root)return;const items=Object.entries(cart);if(!items.length)return;
  root.querySelector('h2').insertAdjacentHTML('afterend',`<div class="bundle-fee-banner"><b>${items.length>1?'Your service combination':'Add more, book together'}</b><span>One booking ID · One address · Shared or separate visit times</span><button class="text-button" data-build-combination>Add another service to this booking</button></div>`);
  root.querySelectorAll('.custom-cart-item').forEach((el,i)=>{const [key,item]=items[i];el.insertAdjacentHTML('beforeend',`<div class="bundle-item-actions"><button class="text-button" data-combination="${escapeHTML(key)}">Add a matching service</button><button class="text-button" data-repeat-visit="${escapeHTML(key)}">Repeat at another time</button></div>${item.catalogKey?'<p class="repeat-label">Separate visit · choose its own time at checkout</p>':''}`);});
  root.querySelector('.cart-price-breakdown .price-total')?.insertAdjacentHTML('beforebegin','<div class="price-row"><span>Additional visiting fees</span><b>₹0</b></div><div class="price-row"><span>Convenience fee</span><b>₹0</b></div>');
};
function bundleMode(){return checkoutDraft.scheduleMode||'together';}
function currentBundleDate(){return bundleMode()==='separate'?Object.values(cart).reduce((d,x)=>x.visitSchedule?.date>d?x.visitSchedule.date:d,checkoutDraft.date||ProSystem.addDays(1)):checkoutDraft.date||ProSystem.addDays(1);}
const premiumBeforeBundle=premiumPanel;
premiumPanel=function(amount,date,booking=null){
  const multi=booking?booking.visits?.length>1:bundleMode()==='separate'&&Object.keys(cart).length>1;
  const html=premiumBeforeBundle(amount,multi&&!booking?currentBundleDate():date,booking);
  return multi?html.replace('7 days after your scheduled service date','7 days after the final scheduled visit in this bundle').replace('Request after the scheduled visit','Request after the final scheduled visit'):html;
};
const checkoutBeforeBundle=checkout;
checkout=function(){checkoutBeforeBundle();const form=$('#booking-form');if(!form)return;form.querySelector('#checkout-slots').previousElementSibling.insertAdjacentHTML('beforebegin',`<fieldset class="bundle-schedule-choice"><legend>How would you like to schedule?</legend><label><input type="radio" name="bundleScheduleMode" value="together" ${bundleMode()==='together'?'checked':''}><span><b>One shared time</b><small>All services start in the same visit window.</small></span></label><label><input type="radio" name="bundleScheduleMode" value="separate" ${bundleMode()==='separate'?'checked':''}><span><b>Separate visit times</b><small>Choose a date and time for each service.</small></span></label></fieldset>`);
  form.querySelector('.checkout-pricing > .price-total')?.insertAdjacentHTML('beforebegin','<div class="price-row"><span>Additional visiting & convenience fees</span><b>₹0</b></div>');renderCheckoutSlots();
};
const captureBeforeBundle=captureCheckout;
captureCheckout=function(){captureBeforeBundle();const form=$('#booking-form');if(form){const choice=form.querySelector('[name="bundleScheduleMode"]:checked');if(choice)checkoutDraft.scheduleMode=choice.value;}};
const slotsBeforeBundle=renderCheckoutSlots;
renderCheckoutSlots=function(){
  if(bundleMode()!=='separate'){slotsBeforeBundle();return;}
  const root=$('#checkout-slots');if(!root)return;const date=checkoutDraft.date||ProSystem.addDays(1);
  root.innerHTML=`<div class="individual-visits">${Object.entries(cart).map(([key,item],index)=>{const selectedDate=item.visitSchedule?.date||date,selectedTime=item.visitSchedule?.slot||'';return `<section class="individual-visit"><h4>Visit for ${item.qty} × ${escapeHTML(item.name)}</h4><p>${(item.serviceMinutes+item.customization.minutes)*item.qty} minutes reserved · ${item.catalogKey?'Repeated service':'Selected service'}</p><div><label class="field" for="visit-date-${index}">Date<input id="visit-date-${index}" data-visit-date="${escapeHTML(key)}" type="date" value="${selectedDate}" min="${ProSystem.dateKey()}" max="${ProSystem.addDays(30)}" required></label><label class="field" for="visit-time-${index}">Time<select id="visit-time-${index}" data-visit-time="${escapeHTML(key)}" required><option value="">Choose time</option>${ProSystem.times.map(t=>{const test=Object.fromEntries(Object.entries(cart).filter(([k,x])=>k===key||x.visitSchedule?.slot).map(([k,x])=>[k,k===key?{...x,visitSchedule:{date:selectedDate,slot:t}}:x]));const possible=!BundleSystem.plan(test,date,'','separate',bookings,favourites,checkoutDraft.preferred||'').error;return `<option value="${t}" ${selectedTime===t?'selected':''} ${possible?'':'disabled'}>${t}${possible?'':' · Unavailable'}</option>`;}).join('')}</select></label></div></section>`;}).join('')}<p class="fine-print">Services with the same date and time are grouped into one visit. Each specialist’s full task duration is reserved; overlapping assignments are blocked.</p></div>`;
};
completeBooking=function(e){
  e.preventDefault();captureCheckout();const d=checkoutDraft,error=$('#slot-error');
  if(!d.payment||!d.name.trim()||d.address.trim().length<8){error.textContent='Complete your name, address and payment choice.';return;}
  if(!Object.keys(cart).length){showCart();return;}
  bookings=read('uc-bookings',bookings);
  const planned=BundleSystem.plan(cart,d.date,slot,bundleMode(),bookings,favourites,d.preferred);
  if(planned.error){error.textContent=planned.error;return;}
  const visits=planned.visits,first=visits[0],assignments=visits.flatMap(v=>v.assignments.map(a=>({...a,visitId:v.id,date:v.date,slot:v.slot})));
  const b={id:'UC-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,5).toUpperCase(),name:d.name.trim(),address:d.address.trim(),date:first.date,slot:first.slot,payment:d.payment,paymentStatus:'Demo — not charged',total:total(),items:Object.entries(cart).map(([key,x])=>({...x,key})),assignments,visits,scheduleMode:bundleMode(),fees:{...BundleSystem.fees},createdAt:new Date().toISOString()};
  b.care=BookingCare.snapshot(b.items,BundleSystem.careDate(visits),d.premiumEnabled!==false);b.care.premium.availableAfter=BundleSystem.completedAfter(visits);
  bookings.unshift(b);localStorage.setItem('uc-bookings',JSON.stringify(bookings));cart={};save();checkoutDraft={};slot='';showBookingDetails(b.id,true);if(document.body.classList.contains('account-mode'))renderAccountContent();
};
function visitSummary(b){return b.visits?`<section class="booked-combination"><h3>${b.visits.length>1?'Your visit schedule':'Your service combination'}</h3><p>One booking ID · One address · ₹0 additional visiting & convenience fees</p>${b.visits.map((v,i)=>`<div class="booked-visit"><b>Visit ${i+1} · ${friendlyDate(v.date)} · ${v.slot}</b><span>${escapeHTML(v.itemKeys.map(k=>{const x=b.items.find(x=>x.key===k);return x?x.qty+' × '+x.name:'';}).filter(Boolean).join(' · '))}</span><small>${v.assignments.map(a=>professionalById(a.professionalId)?.name+' · '+a.minutes+' min').map(escapeHTML).join(' / ')}</small></div>`).join('')}</section>`:'';}
const bookingDetailsBeforeBundle=showBookingDetails;
showBookingDetails=function(id,assigned=false){bookingDetailsBeforeBundle(id,assigned);const b=bookings.find(x=>x.id===id);if(b?.visits)$('#modal .appointment-summary').insertAdjacentHTML('afterend',visitSummary(b));};
const bookingCardBeforeBundle=bookingCard;
bookingCard=function(b){return bookingCardBeforeBundle(b).replace('<div class="assigned-heading">',visitSummary(b)+'<div class="assigned-heading">');};
document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;
  if(t.hasAttribute('data-combination'))openCombination(t.dataset.combination);
  if(t.hasAttribute('data-build-combination'))openCombination();
  if(t.dataset.repeatVisit){const key=t.dataset.repeatVisit,item=cart[key];if(!item)return;const repeated=BundleSystem.repeatKey(cart,key);cart[repeated]=upgradeCartItem(repeated,{...structuredClone(item),qty:1,catalogKey:item.catalogKey||key,visitSchedule:{date:ProSystem.addDays(2),slot:''}});checkoutDraft.scheduleMode='separate';save();showCart();notifyCustomer('Separate visit added. Choose its date and time at checkout.');}
});
document.addEventListener('change',e=>{
  if(e.target.id==='bundle-roof'){bundleRoof=Number(e.target.value);bundleService=categories[bundleRoof][1][0];renderCombination();}
  if(e.target.id==='bundle-service'){bundleService=e.target.value;renderCombination();}
  if(e.target.name==='bundleScheduleMode'){checkoutDraft.scheduleMode=e.target.value;renderCheckoutSlots();}
  const key=e.target.dataset.visitDate||e.target.dataset.visitTime;
  if(key&&cart[key]){const previous=cart[key].visitSchedule||{date:checkoutDraft.date,slot:''};cart[key].visitSchedule={...previous,...(e.target.dataset.visitDate?{date:e.target.value,slot:''}:{slot:e.target.value})};save();renderCheckoutSlots();}
  if(e.target.closest('#booking-form')&&(key||['date','bundleScheduleMode'].includes(e.target.name))){const care=$('#checkout-care');if(care)care.innerHTML=premiumPanel(total(),currentBundleDate());$('#slot-error').textContent='';}
});
if(activePage&&!document.body.classList.contains('preference-mode'))renderServicePage(activePage,activeTier);
if(document.body.classList.contains('account-mode'))renderAccountContent();
