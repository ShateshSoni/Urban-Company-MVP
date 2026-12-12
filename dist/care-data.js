/* Transparent, illustrative prototype pricing and service-care policy. */
const BookingCare = (() => {
  const policy = 'After inspection, your professional will quote parts/products and labour separately. Any extra work or charge requires your approval before work starts. Workmanship errors will be corrected at no cost to you.';
  const upgradePrice=599, upgradeMinutes=30;
  function baseSplit(service,title,amount){
    const s=service.toLowerCase(),t=title.toLowerCase(),price=Math.max(0,Number(amount)||0);
    const inspection=/consultation|inspection|diagnosis|visit charge/.test(t);
    const beauty=/salon|spa|massage|hair studio|makeup/.test(s);
    const repair=/air purifier service|water purifier service|repair|electrician|plumber|carpenter|fan installation|furniture assembly|festival lights/.test(s);
    const supplied=/native|wall panels/.test(s)&&!/repair|service/.test(t);
    const painting=/painting|polish|grouting|sealing/.test(s);
    let rate=inspection||repair?0:supplied?.9:beauty?(/haircut|trim|thread|shav/.test(t)?.1:.25):painting?.4:/pest|cockroach|termite|ants/.test(s)?.2:.1;
    const products=Math.min(price,Math.round(price*rate));
    const ownAllowed=!supplied&&(repair||(!inspection&&(beauty||painting)));
    return {labour:price-products,products,ownAllowed,kind:repair?'parts':beauty?'cosmetics':'products',afterInspection:repair||inspection};
  }
  function priceItem(scope,item,quote){
    const listBasePrice=item.listBasePrice??item.basePrice??item.price;
    const split=baseSplit(scope.service,scope.title,listBasePrice),ownProducts=split.ownAllowed&&!!item.ownProducts;
    // Customer products replace personal cosmetics, not tools, safety supplies or cleaning chemicals.
    const personal=['head','mask','styling','massage'];
    const lines=quote.lines.map(t=>{const saving=ownProducts&&personal.includes(t.id)?t.materials:0;return {...t,listedMaterials:t.materials,materials:t.materials-saving,unitPrice:t.unitPrice-saving,total:t.total-saving*t.qty,customerSupplied:saving>0};});
    const upgrade=!!item.qualityUpgrade,upgradeAmount=upgrade?upgradePrice:0;
    const baseProducts=ownProducts?0:split.products,basePrice=split.labour+baseProducts;
    const addLabour=lines.reduce((n,t)=>n+t.labour*t.qty,0),addProducts=lines.reduce((n,t)=>n+t.materials*t.qty,0);
    const labour=split.labour+addLabour+upgradeAmount,products=baseProducts+addProducts;
    const savings=(ownProducts?split.products:0)+lines.reduce((n,t)=>n+(t.listedMaterials-t.materials)*t.qty,0);
    return {...item,listBasePrice,basePrice,ownProducts,qualityUpgrade:upgrade,price:labour+products,serviceMinutes:scope.minutes,skillLevel:Math.max(quote.level,upgrade?3:1),customization:{selections:item.customization?.selections||{},lines,extra:addLabour+addProducts,minutes:quote.minutes+(upgrade?upgradeMinutes:0)},pricing:{version:1,labour,products,baseLabour:split.labour,baseProducts,addLabour,addProducts,upgrade:upgradeAmount,savings,ownAllowed:split.ownAllowed,kind:split.kind,afterInspection:split.afterInspection}};
  }
  const entries=items=>Array.isArray(items)?items:Object.values(items);
  function totals(items){return entries(items).reduce((a,x)=>{const p=x.pricing; a.labour+=(p?.labour??x.price)*x.qty;a.products+=(p?.products||0)*x.qty;a.savings+=(p?.savings||0)*x.qty;a.upgrade+=(p?.upgrade||0)*x.qty;a.total+=x.price*x.qty;return a;},{labour:0,products:0,savings:0,upgrade:0,total:0});}
  const eligible=amount=>Number(amount)>5000;
  const near=amount=>Number(amount)>=4500&&Number(amount)<=5000;
  function deadline(date){const d=new Date(date+'T00:00:00Z');if(Number.isNaN(d.getTime()))return '';d.setUTCDate(d.getUTCDate()+7);d.setUTCHours(18,29,59,999);return d.toISOString();}
  function snapshot(items,date,enabled=true){const pricing=totals(items);return {version:1,pricing,policy,premium:{eligible:eligible(pricing.total),enabled:eligible(pricing.total)&&enabled,deadline:deadline(date),days:7,fee:0,terms:'One free revisit to complete missed tasks or correct poor work in your agreed scope. No new tasks, replacement parts, extra products or product defects are covered. Workmanship corrections remain free on all bookings.'}};}
  function claimState(booking,now=new Date()){
    if(booking.cancelled)return {allowed:false,label:'Unavailable for cancelled bookings'};
    if(booking.revisitClaim)return {allowed:false,label:'Free revisit requested'};
    if(!booking.care?.premium?.enabled)return {allowed:false,label:'Premium revisit not included'};
    const end=new Date(booking.care.premium.deadline),start=new Date(booking.date+'T00:00:00+05:30');
    const time=(booking.slot||'').match(/(\d+):(\d+)\s*(AM|PM)/i);
    if(time){const minutes=(Number(time[1])%12+(time[3].toUpperCase()==='PM'?12:0))*60+Number(time[2]);start.setTime(start.getTime()+(minutes+Math.max(60,...(booking.assignments||[]).map(a=>a.minutes||60)))*60000);}
    if(booking.care.premium.availableAfter)start.setTime(+new Date(booking.care.premium.availableAfter));
    if(!Number.isFinite(+end)||!Number.isFinite(+start))return {allowed:false,label:'Claim details unavailable'};
    if(now<start)return {allowed:false,label:'Claims open after the scheduled visit'};
    if(now>end)return {allowed:false,label:'Claim deadline passed'};
    return {allowed:true,label:'Request free revisit'};
  }
  return {policy,upgradePrice,upgradeMinutes,baseSplit,priceItem,totals,eligible,near,deadline,snapshot,claimState};
})();
