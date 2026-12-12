let favourites=[...new Set(read('uc-favourites',[]))].filter(id=>ProSystem.roster.some(p=>p.id===id)).slice(0,5);
let accountTab='bookings',professionalFilter='all',checkoutDraft={},profileContext=null,toastTimer;
const professionalById=id=>ProSystem.roster.find(p=>p.id===id);
const friendlyDate=date=>new Date(date+'T12:00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});
const daysAgo=days=>friendlyDate(ProSystem.addDays(-days));
const sampleNote='Fictional demo profiles, reviews and records. Photos are sample portraits.';

function notifyCustomer(message){clearTimeout(toastTimer);let el=$('#toast');if($('#modal').open){el=$('#modal-toast');if(!el){el=document.createElement('div');el.id='modal-toast';el.setAttribute('role','status');$('#modal-body').prepend(el);}}el.textContent=message;el.classList.add('visible');toastTimer=setTimeout(()=>{el.classList.remove('visible');if(el.id==='modal-toast')el.remove();},4200);}
function favouriteButton(p){const saved=favourites.includes(p.id);return `<button class="favourite-button ${saved?'saved':''}" data-favourite="${p.id}" aria-pressed="${saved}" aria-label="${saved?'Remove':'Save'} ${p.name} ${saved?'from':'to'} favourites"><span aria-hidden="true">${saved?'♥':'♡'}</span> <span data-favourite-label>${saved?'Saved':'Save'}</span></button>`;}
function badgeChips(p){return `<div class="professional-badges">${ProSystem.badges(p).map(b=>`<button class="professional-badge badge-${b.id}" data-badge="${b.id}" data-professional="${p.id}" title="${b.description}"><span aria-hidden="true">${b.symbol}</span> ${b.label}</button>`).join('')}</div>`;}
function cancellationSummary(p){return `<div class="cancellation-summary ${p.cancellations?'has-cancellations':''}"><span aria-hidden="true">${p.cancellations?'◷':'✓'}</span><span><b>${p.cancellations} professional cancellation${p.cancellations===1?'':'s'}</b> in the last 90 days <small>Across ${p.recentJobs} bookings · ${p.onTime}% on-time arrival</small></span></div>`;}
function professionalCard(p,context=''){
  const r=p.reviews[0];
  return `<article class="professional-card" data-professional-card="${p.id}"><div class="professional-heading"><img class="professional-photo" src="${p.photo}" alt="${p.name}, sample portrait"><div class="professional-identity"><p class="eyebrow">${context||p.skills.map(s=>ProSystem.groups[s]).join(' · ')}</p><h3>${p.name}</h3><p><span class="rating-star">★</span> <b>${p.rating.toFixed(2)}</b> <button class="text-button" data-professional="${p.id}">${p.reviewCount} reviews</button></p><p class="muted">${p.experience} years’ experience · ${p.completed.toLocaleString('en-IN')} services</p></div>${favouriteButton(p)}</div>${badgeChips(p)}${cancellationSummary(p)}<blockquote class="review-preview"><span class="rating-star">★★★★★</span><p>“${r.text}”</p><cite>${r.name} · ${daysAgo(r.days)}</cite></blockquote><button class="professional-link" data-professional="${p.id}">View profile, reviews & available slots <span>›</span></button></article>`;
}
function refreshFavourites(){
  localStorage.setItem('uc-favourites',JSON.stringify(favourites));
  document.querySelectorAll('[data-favourite]').forEach(b=>{const saved=favourites.includes(b.dataset.favourite),p=professionalById(b.dataset.favourite);b.classList.toggle('saved',saved);b.setAttribute('aria-pressed',String(saved));b.setAttribute('aria-label',`${saved?'Remove':'Save'} ${p.name} ${saved?'from':'to'} favourites`);b.innerHTML=`<span aria-hidden="true">${saved?'♥':'♡'}</span> <span data-favourite-label>${saved?'Saved':'Save'}</span>`;});
  document.querySelectorAll('[data-favourites-count]').forEach(el=>el.textContent=favourites.length+'/5');
}
function toggleSavedProfessional(id){const result=ProSystem.toggleFavourite(favourites,id);if(result.error){notifyCustomer(result.error);return}favourites=result.list;refreshFavourites();notifyCustomer(favourites.includes(id)?'Professional saved to your favourites.':'Professional removed from favourites.');if(document.body.classList.contains('account-mode')&&accountTab==='favourites')renderAccountContent();}

function showProfessional(id,badgeId=''){
  const p=professionalById(id);if(!p)return;
  const badge=ProSystem.badges(p).find(b=>b.id===badgeId);
  profileContext={id,badgeId:badge?.id||'',date:ProSystem.addDays(1)};
  show(`<div class="professional-profile"><button class="text-button profile-return" data-profile-return>‹ Back</button><div class="professional-heading"><img class="professional-photo large" src="${p.photo}" alt="${p.name}, sample portrait"><div class="professional-identity"><p class="eyebrow">${p.skills.map(s=>ProSystem.groups[s]).join(' · ')}</p><h2>${p.name}</h2><p><span class="rating-star">★</span> <b>${p.rating.toFixed(2)}</b> · ${p.reviewCount} reviews</p><p class="muted">${p.experience} years’ experience · ${p.languages}</p></div>${favouriteButton(p)}</div><div class="professional-stats"><div><b>${p.completed.toLocaleString('en-IN')}</b><span>Services completed</span></div><div><b>${p.onTime}%</b><span>On-time arrival</span></div><div><b>${p.repeat}%</b><span>Repeat customers</span></div></div><section class="profile-section"><h3>Recognition for great service</h3><p class="muted">Select a badge to see why it was earned and related reviews.</p>${badgeChips(p)}<div id="badge-explanation">${badge?`<b>${badge.label}</b><p>${badge.description}</p>`:'Badges reflect the sample service record shown on this profile.'}</div></section><section class="profile-section"><h3>Recent cancellation record</h3>${cancellationSummary(p)}${p.cancellationHistory.length?`<div class="cancellation-records">${p.cancellationHistory.map(c=>`<div><b>${daysAgo(c.days)}</b><span>${c.reason}<small>Professional cancelled · ${c.notice}</small></span></div>`).join('')}</div>`:'<p class="record-good">No professional-initiated cancellations in this period.</p>'}<p class="fine-print">Rolling 90-day record. Customer cancellations do not affect this badge.</p></section><section class="profile-section"><div class="section-title"><h3>Available slots</h3><span class="availability-label">Next 30 days</span></div><label class="field">Choose a date<input type="date" id="professional-date" min="${ProSystem.dateKey()}" max="${ProSystem.addDays(30)}" value="${profileContext.date}"></label><div id="professional-slots"></div><p class="fine-print">${Object.keys(cart).length?'Slots account for the services in your cart.':'Select a slot, then choose a service to continue.'}</p></section><section class="profile-section"><div class="section-title"><h3>Customer reviews</h3><span class="muted">Recent sample reviews</span></div><div class="review-filters"><button data-review-filter="" class="${!badge?'selected':''}">All reviews</button><button data-review-filter="quality" class="${badge?.filter==='quality'?'selected':''}">Work quality</button><button data-review-filter="reliability" class="${badge?.filter==='reliability'?'selected':''}">Reliability</button><button data-review-filter="repeat" class="${badge?.filter==='repeat'?'selected':''}">Repeat visits</button></div><div id="professional-reviews"></div></section><p class="demo-disclosure">${sampleNote}</p></div>`);
  $('#modal').className='professional-dialog';renderProfessionalSlots();renderProfessionalReviews(badge?.filter||'');
}
function renderProfessionalReviews(filter=''){
  const p=professionalById(profileContext?.id);if(!p)return;
  $('#professional-reviews').innerHTML=p.reviews.filter(r=>!filter||r.tag===filter).map(r=>`<article class="customer-review"><div><span class="review-avatar">${r.name[0]}</span><b>${r.name}</b><time>${daysAgo(r.days)}</time><span class="rating-pill">★ ${r.stars}</span></div><p>${r.text}</p><small>${ProSystem.groups[p.skills[0]]} · Sample service review</small></article>`).join('');
  document.querySelectorAll('[data-review-filter]').forEach(b=>b.classList.toggle('selected',b.dataset.reviewFilter===filter));
}
function renderProfessionalSlots(){
  const p=professionalById(profileContext?.id);if(!p)return;
  const matching=ProSystem.requirements(cart).filter(r=>p.skills.includes(r.group));
  const duration=matching.reduce((a,r)=>a+r.minutes,0)||120;
  const available=matching.some(r=>p.skillLevel<(r.level||1))?[]:ProSystem.times.filter(t=>ProSystem.isAvailable(p,profileContext.date,t,bookings,duration));
  $('#professional-slots').innerHTML=available.length?`<div class="slot-grid">${available.map(t=>`<button class="slot" data-pro-slot="${t}" data-pro-id="${p.id}">${t}</button>`).join('')}</div>`:'<div class="availability-empty">No slots available on this date. Please choose another day.</div>';
}

function openAccount(tab='bookings',push=true){
  accountTab=tab;closeModal();pageObserver?.disconnect();activePage='';activeTier='';homeMain.hidden=true;pageRoot.hidden=false;
  $('#modal').removeAttribute('data-booking-id');
  document.body.classList.remove('service-mode','preference-mode');document.body.classList.add('account-mode');
  $('#search').placeholder='Search for a service';$('#search').setAttribute('aria-label','Search for a service');$('#search').value='';$('#search-results').hidden=true;
  document.title=(tab==='bookings'?'Your bookings':tab==='favourites'?'Favourite professionals':'Our professionals')+' | Urban Company';
  if(push)history.pushState({account:tab},'','#'+tab);
  pageRoot.innerHTML=`<div class="account-shell"><button class="page-back" data-account-home>‹ Back to home</button><div class="account-heading"><div><p class="eyebrow">YOUR URBAN COMPANY</p><h1>Good service. Familiar faces.</h1><p class="muted">Your bookings and the professionals you trust, together.</p></div><span class="demo-tag">Interactive prototype</span></div><nav class="account-tabs" aria-label="Your account"><button data-account-tab="bookings" class="${tab==='bookings'?'selected':''}">My bookings</button><button data-account-tab="favourites" class="${tab==='favourites'?'selected':''}">Favourites <span data-favourites-count>${favourites.length}/5</span></button><button data-account-tab="professionals" class="${tab==='professionals'?'selected':''}">Find professionals</button></nav><div id="account-content"></div><p class="demo-disclosure">${sampleNote} Bookings and favourites are saved on this device.</p></div>`;
  renderAccountContent();window.scrollTo(0,0);updateCart();
}
showBookings=function(){openAccount('bookings');};
function renderAccountContent(){
  const root=$('#account-content');if(!root)return;
  if(accountTab==='bookings'){
    root.innerHTML=bookings.length?`<div class="bookings-list">${bookings.map(bookingCard).join('')}</div>`:`<div class="account-empty"><div class="empty-icon">▢</div><h2>Your next great service starts here</h2><p>Once you book, meet your assigned professional and see their reviews here.</p><button class="primary" data-account-home>Explore services</button></div>`;return;
  }
  const list=accountTab==='favourites'?ProSystem.roster.filter(p=>favourites.includes(p.id)):ProSystem.roster.filter(p=>professionalFilter==='all'||p.skills.includes(professionalFilter));
  root.innerHTML=`<div class="section-title directory-title"><div><h2>${accountTab==='favourites'?'Your trusted favourites':'Meet your next professional'}</h2><p class="muted">${accountTab==='favourites'?'Save up to five. Check their reviews and choose an available slot.':'Explore service specialists, their work and reliability.'}</p></div>${accountTab==='professionals'?`<label class="directory-filter">Service category<select id="professional-filter"><option value="all">All services</option>${Object.entries(ProSystem.groups).map(([k,v])=>`<option value="${k}" ${professionalFilter===k?'selected':''}>${v}</option>`).join('')}</select></label>`:''}</div>${list.length?`<div class="professionals-grid">${list.map(p=>professionalCard(p)).join('')}</div>`:`<div class="account-empty"><div class="empty-icon">♡</div><h2>A little trust goes a long way</h2><p>Save a professional after a booking or find someone you’d love to book.</p><button class="primary" data-account-tab="professionals">Find professionals</button></div>`}`;
}
function bookingCard(b){
  return `<article class="booking-card" data-booking="${escapeHTML(b.id)}"><div class="booking-card-head"><div><span class="booking-status ${b.cancelled?'cancelled':''}">${b.cancelled?'Cancelled':'Booking confirmed'}</span><h2>${friendlyDate(b.date)} · ${escapeHTML(b.slot)}</h2><p class="muted">${escapeHTML(b.id)} · ${b.items.reduce((n,x)=>n+x.qty,0)} service${b.items.reduce((n,x)=>n+x.qty,0)===1?'':'s'}</p></div><b>${money(b.total)}</b></div><p class="booking-services">${escapeHTML(b.items.map(x=>x.qty+' × '+x.name).join(' · '))}</p><div class="assigned-heading"><h3>${b.cancelled?'Professional previously assigned':b.assignments?.length>1?'Your professionals are assigned':'Your professional is assigned'}</h3><span class="demo-tag">Demo</span></div>${(b.assignments||[]).map(a=>professionalById(a.professionalId)?professionalCard(professionalById(a.professionalId),ProSystem.groups[a.group]):'').join('')}${!b.assignments?.length?'<p class="muted">This earlier demo booking has no assigned professional. New bookings include automatic assignment.</p>':''}<div class="booking-actions"><span>${escapeHTML(b.payment||'Payment not selected')}</span><button class="secondary" data-booking-details="${escapeHTML(b.id)}">View booking details</button></div></article>`;
}
function showBookingDetails(id,assigned=false){
  const b=bookings.find(x=>x.id===id);if(!b)return;
  show(`<div class="assignment-window">${assigned?`<div class="assignment-success"><div class="success-icon">✓</div><span class="eyebrow">BOOKING CONFIRMED</span><h2>${b.assignments.length>1?'Your professionals are assigned':'Your professional is assigned'}</h2><p>Meet the ${b.assignments.length>1?'specialists':'professional'} taking care of your home.</p></div>`:`<h2>Booking details</h2><span class="booking-status ${b.cancelled?'cancelled':''}">${b.cancelled?'Cancelled':'Confirmed'}</span>`}<div class="appointment-summary"><div><span>Date & time</span><b>${friendlyDate(b.date)} · ${escapeHTML(b.slot)}</b></div><div><span>Address</span><b>${escapeHTML(b.address)}</b></div><div><span>Payment selected</span><b>${escapeHTML(b.payment||'Not selected')} · ${money(b.total)}</b></div><div><span>Booking ID</span><b>${escapeHTML(b.id)}</b></div></div>${(b.assignments||[]).map(a=>professionalCard(professionalById(a.professionalId),ProSystem.groups[a.group])).join('')}<details class="booking-items"><summary>Service summary (${b.items.length})</summary>${b.items.map(x=>`<div class="summary-row"><span>${x.qty} × ${escapeHTML(x.name)}</span><b>${money(x.price*x.qty)}</b></div>`).join('')}</details><p class="demo-disclosure">${sampleNote} No payment was collected or professional dispatched.</p><button class="primary" data-account-tab="bookings">View my bookings</button>${!b.cancelled?`<button class="cancel-booking" data-request-cancel="${escapeHTML(b.id)}">Cancel demo booking</button>`:''}</div>`);
  $('#modal').className='assignment-dialog';$('#modal').dataset.bookingId=b.id;
}

function captureCheckout(){const form=$('#booking-form');if(!form)return;const data=new FormData(form);checkoutDraft={...checkoutDraft,name:data.get('name')||'',address:data.get('address')||'',date:data.get('date')||'',payment:data.get('payment')||'',preferred:data.get('preferred')||'',slot};}
checkout=function(){
  if(!Object.keys(cart).length){showCart();return;}
  const requirements=ProSystem.requirements(cart),matching=ProSystem.roster.filter(p=>requirements.some(r=>p.skills.includes(r.group)&&p.skillLevel>=(r.level||1)));
  const validPreferred=matching.some(p=>p.id===checkoutDraft.preferred)?checkoutDraft.preferred:'';
  checkoutDraft={...checkoutDraft,preferred:validPreferred,date:checkoutDraft.date>=ProSystem.dateKey()&&checkoutDraft.date<=ProSystem.addDays(30)?checkoutDraft.date:ProSystem.addDays(1)};
  slot=checkoutDraft.slot||'';
  const choices=matching.filter(p=>favourites.includes(p.id)||p.id===validPreferred);
  show(`<div class="checkout-heading"><p class="eyebrow">JUST ONE MORE STEP</p><h2>Confirm your service</h2><p class="muted">Choose a time and payment method. We’ll assign your professional instantly.</p></div><form id="booking-form"><div class="checkout-step"><span>1</span><h3>Address & schedule</h3></div><label class="field">Your name<input name="name" required maxlength="60" autocomplete="name" value="${escapeHTML(checkoutDraft.name||'')}" placeholder="Enter your name"></label><label class="field">Service address<textarea name="address" required minlength="8" maxlength="300">${escapeHTML(checkoutDraft.address||address.title+', '+address.line)}</textarea></label><label class="field">Choose a date<input name="date" type="date" min="${ProSystem.dateKey()}" max="${ProSystem.addDays(30)}" value="${checkoutDraft.date}" required></label><label class="field">Professional preference<select name="preferred"><option value="">Automatically match a professional</option>${choices.map(p=>`<option value="${p.id}" ${p.id===validPreferred?'selected':''}>${p.name}${favourites.includes(p.id)?' · Favourite':''}</option>`).join('')}</select></label><p class="fine-print">${requirements.length>1?'We’ll assign a specialist for each service category.':'Available favourites are prioritised when we match your service.'}</p><p class="field">Choose a time</p><div id="checkout-slots"></div><p id="slot-error" class="form-error" role="alert"></p><div class="checkout-step"><span>2</span><h3>Select payment method</h3></div><div class="payment-methods">${[['UPI','↗','Google Pay, PhonePe or any UPI app'],['Card','▤','Credit or debit card'],['Pay after service','₹','Pay once your service is complete']].map(([name,icon,desc])=>`<label class="payment-method"><input type="radio" name="payment" value="${name}" required ${checkoutDraft.payment===name?'checked':''}><span class="payment-symbol" aria-hidden="true">${icon}</span><span><b>${name}</b><small>${desc}</small></span></label>`).join('')}</div><p class="fine-print">Demo payment selection only. No bank details or payment are collected.</p><div class="summary-row total"><span>Total to pay</span><b>${money(total())}</b></div><button type="submit" class="primary">Confirm booking</button><p class="demo-disclosure">This prototype saves the booking on this device.</p></form>`);
  $('#modal').className='checkout-dialog';$('#modal').removeAttribute('data-booking-id');renderCheckoutSlots();
};
function renderCheckoutSlots(){
  const form=$('#booking-form');if(!form)return;const data=new FormData(form),requirements=ProSystem.requirements(cart);
  const available=ProSystem.times.filter(t=>ProSystem.assign(requirements,data.get('date'),t,bookings,favourites,data.get('preferred')));
  if(!available.includes(slot))slot='';
  $('#checkout-slots').innerHTML=available.length?`<div class="slot-grid">${ProSystem.times.map(t=>`<button type="button" class="slot ${t===slot?'selected':''}" data-slot="${t}" ${available.includes(t)?'':'disabled'}>${t}</button>`).join('')}</div>`:'<div class="availability-empty">No qualified professionals are available for this scope and time. Try another date or automatic matching. For work over 12 hours, reduce the quantity or split it into separate bookings.</div>';
}
function completeBooking(e){
  e.preventDefault();captureCheckout();const d=checkoutDraft,error=$('#slot-error');
  if(!slot){error.textContent='Please choose an available time slot.';return;}
  if(!d.payment){error.textContent='Please select a payment method.';return;}
  if(!d.name.trim()||d.address.trim().length<8){error.textContent='Please enter your name and complete address.';return;}
  if(!Object.keys(cart).length){showCart();return;}
  bookings=read('uc-bookings',bookings);
  const assignments=ProSystem.assign(ProSystem.requirements(cart),d.date,slot,bookings,favourites,d.preferred);
  if(!assignments){renderCheckoutSlots();error.textContent='That slot is no longer available. Please select another time.';return;}
  const b={id:'UC-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,5).toUpperCase(),name:d.name.trim(),address:d.address.trim(),date:d.date,slot,payment:d.payment,paymentStatus:'Demo — not charged',total:total(),items:Object.entries(cart).map(([key,x])=>({...x,key})),assignments,createdAt:new Date().toISOString()};
  b.care=BookingCare.snapshot(b.items,b.date,checkoutDraft.premiumEnabled!==false);
  bookings.unshift(b);localStorage.setItem('uc-bookings',JSON.stringify(bookings));cart={};save();checkoutDraft={};showBookingDetails(b.id,true);
  if(document.body.classList.contains('account-mode')&&accountTab==='bookings')renderAccountContent();
}

// Keep the original service/home layouts, with account access from the profile icon.
const homeWithoutAccount=showHome;showHome=function(push=true){document.body.classList.remove('account-mode');homeWithoutAccount(push);};
const serviceWithoutAccount=service;service=function(...args){document.body.classList.remove('account-mode');serviceWithoutAccount(...args);};
$('#profile').onclick=()=>openAccount('bookings');
const accountShortcut=document.createElement('div');accountShortcut.className='account-shortcut';accountShortcut.innerHTML='<span>Meet the people behind great service</span><button data-account-tab="professionals">Explore professionals <span aria-hidden="true">→</span></button><button data-account-tab="favourites">♡ Favourites <span data-favourites-count>'+favourites.length+'/5</span></button>';
homeMain.querySelector('.more').before(accountShortcut);

document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;
  if(t.dataset.favourite){toggleSavedProfessional(t.dataset.favourite);return;}
  if(t.dataset.professional){captureCheckout();const parent=t.closest('[data-booking]');if(parent)$('#modal').dataset.bookingId=parent.dataset.booking;showProfessional(t.dataset.professional,t.dataset.badge||'');return;}
  if(t.hasAttribute('data-review-filter')){renderProfessionalReviews(t.dataset.reviewFilter);return;}
  if(t.dataset.accountTab){openAccount(t.dataset.accountTab);return;}
  if(t.hasAttribute('data-account-home')){showHome();return;}
  if(t.dataset.bookingDetails){showBookingDetails(t.dataset.bookingDetails);return;}
  if(t.dataset.requestCancel){const b=bookings.find(b=>b.id===t.dataset.requestCancel);show(`<h2>Cancel this demo booking?</h2><p>Your appointment on ${friendlyDate(b.date)} at ${escapeHTML(b.slot)} will be cancelled. The professional’s slot will become available again.</p><button class="primary" data-keep-booking="${b.id}">Keep booking</button><button class="cancel-booking" data-confirm-cancel="${b.id}">Yes, cancel booking</button>`);return;}
  if(t.dataset.keepBooking){showBookingDetails(t.dataset.keepBooking);return;}
  if(t.dataset.confirmCancel){const b=bookings.find(b=>b.id===t.dataset.confirmCancel);if(b){b.cancelled=true;b.cancelledBy='customer';localStorage.setItem('uc-bookings',JSON.stringify(bookings));openAccount('bookings');notifyCustomer('Booking cancelled. No payment was charged.');}return;}
  if(t.hasAttribute('data-profile-return')){const id=$('#modal').dataset.bookingId;if(id&&bookings.some(b=>b.id===id))showBookingDetails(id);else closeModal();return;}
  if(t.dataset.proSlot){
    const p=professionalById(t.dataset.proId);checkoutDraft={...checkoutDraft,date:profileContext.date,slot:t.dataset.proSlot,preferred:p.id};
    const reqs=ProSystem.requirements(cart);
    if(reqs.length&&reqs.some(r=>p.skills.includes(r.group))){checkout();return;}
    const services=[...new Set(categories.flatMap(c=>c[1]))].filter(s=>p.skills.includes(ProSystem.groupForService(s)));
    show(`<h2>Book ${p.name}</h2><p class="muted">${friendlyDate(checkoutDraft.date)} · ${checkoutDraft.slot}</p><p>Choose a service, add it to your cart, then confirm your booking.</p><div class="professional-service-list">${services.map(s=>`<button data-service="${s}">${s}<span>›</span></button>`).join('')}</div>`);$('#modal').className='professional-dialog';
  }
});
document.addEventListener('change',e=>{
  if(e.target.id==='professional-date'){profileContext.date=e.target.value;renderProfessionalSlots();}
  if(e.target.id==='professional-filter'){professionalFilter=e.target.value;renderAccountContent();}
  if(e.target.closest('#booking-form')){captureCheckout();if(['date','preferred'].includes(e.target.name))renderCheckoutSlots();}
});
window.addEventListener('popstate',()=>{const tab=location.hash.slice(1);if(['bookings','favourites','professionals'].includes(tab))openAccount(tab,false);});
if(['bookings','favourites','professionals'].includes(location.hash.slice(1)))openAccount(location.hash.slice(1),false);
