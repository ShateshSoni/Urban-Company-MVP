const refAsset=name=>`assets/reference/${name}.png`;
const homeMain=document.querySelector('main');
const pageRoot=document.createElement('div');pageRoot.id='service-page';pageRoot.hidden=true;homeMain.after(pageRoot);
let activePage='',activeTier='',pageCards=[],pageSections=[],pageObserver;
const baseShow=show;
show=function(html){$('#modal').className='';baseShow(html);$('#modal').scrollTop=0};
chooseCategory=function(i){
 currentCategory=i;
 const config=referenceGroups[i];
 if(!config){show(`<h2>${categories[i][0]}</h2><div class="option-grid">${categories[i][1].map(s=>`<button class="option" data-service="${s}"><img src="${asset(i)}" alt="">${s}</button>`).join('')}</div>`);return}
 show(`<div class="picker-content"><h2>${config.title}</h2>${config.groups.map(([heading,items])=>`<section class="picker-group">${heading?`<h3>${heading}</h3>`:''}<div class="picker-grid ${config.wide?'wide-tiles':''}">${items.map(([name,img])=>`<button class="picker-tile" data-service="${name}"><img src="${refAsset(img)}" alt=""><span>${name}</span></button>`).join('')}</div></section>`).join('')}</div>`);
 $('#modal').className='category-picker';
};
function closeModal(){if($('#modal').open)$('#modal').close()}
function routeState(serviceName='',tier=''){history.pushState({service:serviceName,tier},'',serviceName?'#service='+encodeURIComponent(serviceName)+(tier?'&tier='+encodeURIComponent(tier):''):location.pathname)}
function showHome(push=true){closeModal();pageObserver?.disconnect();activePage='';activeTier='';homeMain.hidden=false;pageRoot.hidden=true;document.body.classList.remove('service-mode','preference-mode');$('#search').placeholder='Search for a service';$('#search').setAttribute('aria-label','Search for a service');document.title='Urban Company | Home services at your doorstep';$('#search').value='';if(push)routeState();window.scrollTo(0,0);updateCart()}
function preparePage(name,tier,push){closeModal();pageObserver?.disconnect();activePage=name;activeTier=tier;currentService=name;currentCategory=categories.findIndex(c=>c[1].includes(name));homeMain.hidden=true;pageRoot.hidden=false;document.body.classList.add('service-mode');document.body.classList.remove('preference-mode');$('#search').placeholder='Search in '+(servicePages[name]?.title||name);$('#search').setAttribute('aria-label',$('#search').placeholder);document.title=name+' | Urban Company';$('#search').value='';$('#search-results').hidden=true;if(push)routeState(name,tier);window.scrollTo(0,0)}
service=function(name,tier='',push=true){
 name=name.split('::reference')[0];
 if(!catalog[name]&&!servicePages[name]){showHome(false);return} if(tier&&!tierPages[name]?.[tier])tier='';
 preparePage(name,tier,push);
 if(preferencePages[name]&&!tier){renderPreference(name);return}
 renderServicePage(name,tier);
};
function renderPreference(name){
 document.body.classList.add('preference-mode');let config=preferencePages[name];
 pageRoot.innerHTML=`<div class="preference-page"><div class="preference-toolbar"><button data-return-category aria-label="Back to categories">←</button></div>${config.banner?`<img class="preference-banner" src="${refAsset(config.banner)}" alt="20% off. Wedding-ready packages. Extra 25% off for first-time users.">`:`<h1>${config.title}</h1>`}<div class="preference-rows">${config.rows.map(([label,img,price,description,brands])=>`<button class="preference-row" data-tier="${label}"><img class="preference-person" src="${refAsset(img)}" alt="${label}"><span class="preference-copy"><strong>${label}</strong>${brands?`<img class="brand-strip" src="${refAsset(brands)}" alt="${label==='Luxe'?'Forest Essentials | Cirépil':'Derma Facial | O₃+ | RICA'}">`:''}${brands?`${description?`<span>${description}</span>`:''}<span>${price}</span>`:`<span>${price}</span><span>${description}</span>`}</span><span class="chevron">›</span></button>`).join('')}</div></div>`;
}
function genericPage(name,tier){let items=catalog[name]||[];let image=serviceImages[name];let groups=[[tier||'Services',image,items.map(([n,p,d])=>card(n,p,d,image))]];return {groups,title:tier?name+' · '+tier:name}}
function getPage(name,tier){return tierPages[name]?.[tier]||servicePages[name]||genericPage(name,tier)}
function renderServicePage(name,tier){
 let config=getPage(name,tier);pageSections=config.groups;pageCards=[];
 let key=name+'::reference'+(tier?':'+tier:'');catalog[key]=[];
 const sections=config.groups.map(([heading,img,items],sectionIndex)=>`<section class="catalog-section" id="service-section-${sectionIndex}"><h2>${heading}</h2>${items.map(c=>{let index=pageCards.length;pageCards.push(c);catalog[key].push([c.title+(tier?' · '+tier:''),c.price,c.description.replaceAll('|','. ')]);return renderCard(c,key,index)}).join('')}</section>`).join('');
 pageRoot.innerHTML=`<div class="service-shell"><aside class="service-left"><button class="page-back" data-return-category>‹ ${categories[currentCategory]?.[0]||'All services'}</button>${config.compact?`<div class="compact-intro"><h1>${name}</h1><p>★ ${config.rating||'4.8'}</p><button class="warranty" data-warranty>♧　Up to 30 days warranty <span>›</span></button><button class="primary" data-jump="0">View Services</button></div>`:`<div class="service-menu"><p>Select a service <span></span></p><div class="service-menu-grid">${config.groups.map(([label,img],i)=>`<button data-jump="${i}">${img?`<img src="${refAsset(img)}" alt="">`:`<img src="${asset(Math.max(0,currentCategory))}" alt="">`}<span>${label}</span></button>`).join('')}</div></div>`}</aside><div class="catalog-list">${sections}<p id="service-no-results" hidden>No matching services. Try another search.</p><p class="catalog-demo">Demo prices and availability. No real service is booked.</p></div><aside class="service-right">${config.offer?'<div class="offer-card"><span>％</span><div><b>Get 10% off</b><p>On orders above ₹300</p></div><small>1/2</small></div>':''}<div class="promise-card"><img src="${refAsset('quality')}" alt="Quality assured"><h2>UC Promise</h2><p>✓　Verified Professionals</p><p>✓　Hassle Free Booking</p><p>✓　Transparent Pricing</p></div><div id="page-cart"></div></aside></div>`;
 renderPageCart();
 pageObserver=new IntersectionObserver(entries=>{let visible=entries.filter(x=>x.isIntersecting);if(visible.length){let id=visible[0].target.id.replace('service-section-','');document.querySelectorAll('[data-jump]').forEach(b=>b.classList.toggle('selected',b.dataset.jump===id))}},{rootMargin:'-100px 0px -65% 0px'});document.querySelectorAll('.catalog-section').forEach(s=>pageObserver.observe(s));
}
function renderCard(c,key,index){return `<article class="catalog-card" data-card-title="${escapeHTML(c.title.toLowerCase())}"><div class="catalog-copy"><h3>${c.title}</h3>${c.rating?`<p class="review-line"><span>★</span> <u>${c.rating} (${c.reviews} reviews)</u></p>`:''}<div class="catalog-price"><b>${c.options||!c.duration?'Starts at ':''}${money(c.price)}</b>${c.old?`<s>${money(c.old)}</s>`:''}${c.duration?`<span>• ${c.duration}</span>`:''}</div>${c.offer?`<p class="card-offer">◆ ${c.offer}</p>`:''}${c.description?`<ul>${c.description.split('|').map(d=>`<li>${d}</li>`).join('')}</ul>`:''}<button class="detail" data-card-detail="${index}">View details</button></div><div class="catalog-image">${c.image?`<img src="${refAsset(c.image)}" alt="${c.title}">`:`<img src="${asset(Math.max(0,currentCategory))}" alt="${c.title}">`}<div class="catalog-add" data-quantity="${key}|${index}">${quantity(`${key}|${index}`)}</div>${c.options?`<p>${c.options} options</p>`:''}</div></article>`}
function renderPageCart(){let root=$('#page-cart');if(!root)return;let items=Object.entries(cart);root.className='page-cart';root.innerHTML=items.length?`<h2>Cart</h2>${items.map(([key,x])=>`<div class="page-cart-row"><span>${escapeHTML(x.name)}</span><div>${quantity(key)}<b>${money(x.price*x.qty)}</b></div></div>`).join('')}<div class="summary-row total"><span>Total</span><span>${money(total())}</span></div><button class="primary" data-cart>View cart</button>`:`<img src="${refAsset('empty-cart')}" alt=""><p>No items in your cart</p>`}
const simpleQuantity=quantity;
quantity=function(key){
 const options=optionSets[key];if(!options)return simpleQuantity(key);
 const count=options.choices.reduce((sum,c)=>sum+(cart[c.key]?.qty||0),0);
 return `<button class="add" data-options="${key}">${count?count+' added':'Add'}</button>`;
};
function showServiceOptions(key){
 const options=optionSets[key];if(!options)return;
 show(`<h2>${options.title}</h2><p class="muted">Choose an option</p>${options.choices.map(c=>`<div class="service-row"><div><h3>${c.label}</h3><p>${money(c.price)}</p></div><div data-quantity="${c.key}">${quantity(c.key)}</div></div>`).join('')}<button class="primary" data-options-done>Done</button><p class="muted">Demo prices. Parts and materials are quoted separately.</p>`);
 $('#modal-body').querySelector('[data-options-done]').onclick=closeModal;
}
for(const name of Object.keys(catalog).filter(n=>!n.includes('::'))){
 const tiers=preferencePages[name]?preferencePages[name].rows.map(r=>r[0]):[''];
 for(const tier of tiers){let config=getPage(name,tier);catalog[name+'::reference'+(tier?':'+tier:'')]=config.groups.flatMap(g=>g[2].map(c=>[c.title+(tier?' · '+tier:''),c.price,c.description.replaceAll('|','. ')]))}
}
const originalUpdateCart=updateCart;updateCart=function(){originalUpdateCart();renderPageCart()};
function showReferenceDetails(index){let c=pageCards[index];if(!c)return;show(`<div class="reference-detail">${c.image?`<img class="detail-image" src="${refAsset(c.image)}" alt="${c.title}">`:''}<h2>${c.title}</h2>${c.rating?`<p class="review-line"><span>★</span> ${c.rating} (${c.reviews} reviews)</p>`:''}<h3>${money(c.price)}</h3><h3>What's included</h3>${(c.description||'Professional assessment before work begins|Clean-up after the service').split('|').map(s=>`<p>✓ ${s}</p>`).join('')}<h3>Please note</h3><p class="muted">Additional parts and materials are quoted separately, where applicable.</p><div data-quantity="${activePage}::reference${activeTier?':'+activeTier:''}|${index}">${quantity(`${activePage}::reference${activeTier?':'+activeTier:''}|${index}`)}</div></div>`)}
document.addEventListener('click',e=>{let t=e.target.closest('button');if(!t)return;
 if(t.dataset.tier)service(activePage,t.dataset.tier);
 if(t.hasAttribute('data-return-category')){let i=currentCategory;showHome();chooseCategory(Math.max(0,i))}
 if(t.dataset.jump!==undefined){document.querySelector('#service-section-'+t.dataset.jump)?.scrollIntoView({behavior:'smooth',block:'start'})}
 if(t.dataset.cardDetail!==undefined)showReferenceDetails(+t.dataset.cardDetail);
 if(t.hasAttribute('data-warranty'))show('<h2>UC cover</h2><h3>Up to 30 days warranty</h3><p>Professional service with support for covered repair work.</p><p class="muted">Warranty terms vary by service. This is an interactive demonstration.</p>');
 if(t.dataset.nav==='0')showHome();
 if(t.dataset.nav==='3'){show(`<h2>Native Smart Products</h2><div class="option-grid">${[8,9,10].map(i=>`<button class="option" data-category="${i}"><img src="${asset(i)}" alt="">${categories[i][0]}</button>`).join('')}</div>`)}
 if(t.dataset.options)showServiceOptions(t.dataset.options);
});
$('.logo').onclick=()=>showHome();
$('#search').addEventListener('input',e=>{if(!activePage||document.body.classList.contains('preference-mode'))return;$('#search-results').hidden=true;let q=e.target.value.trim().toLowerCase();document.querySelectorAll('.catalog-card').forEach(el=>{el.hidden=!el.dataset.cardTitle.includes(q)});document.querySelectorAll('.catalog-section').forEach(el=>{el.hidden=![...el.querySelectorAll('.catalog-card')].some(c=>!c.hidden)});$('#service-no-results').hidden=[...document.querySelectorAll('.catalog-card')].some(c=>!c.hidden)});
window.addEventListener('popstate',()=>{let params=new URLSearchParams(location.hash.slice(1)),s=params.get('service');if(s)service(s,params.get('tier')||'',false);else showHome(false)});
let initialRoute=new URLSearchParams(location.hash.slice(1));if(initialRoute.get('service'))service(initialRoute.get('service'),initialRoute.get('tier')||'',false);

// Home recommendations use the same item keys and prices as service pages.
$('#popular').innerHTML=[['Bathroom Cleaning',1],['Salon for Men',0],['AC Service & Repair',0],['Living & Bedroom Cleaning',0]].map(([name,index])=>{
 const c=getPage(name,'').groups.flatMap(g=>g[2])[index],key=name+'::reference|'+index;
 return `<article class="popular-card"><button data-service="${name}" style="padding:0;width:100%"><img src="${refAsset(c.image)}" alt="${name}"></button><h3>${c.title}</h3><p class="muted">${c.rating?'★ '+c.rating+' · ':''}Professional service</p><div class="card-bottom"><span class="price">${money(c.price)}</span><div data-quantity="${key}">${quantity(key)}</div></div></article>`;
}).join('');
