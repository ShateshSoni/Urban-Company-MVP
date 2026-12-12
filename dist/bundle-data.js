const BundleSystem=(()=>{
  function visits(cart,date,time,mode='together'){
    const groups=new Map();
    for(const [key,item] of Object.entries(cart)){
      const d=mode==='separate'?(item.visitSchedule?.date||date):date,t=mode==='separate'?(item.visitSchedule?.slot||''):time;
      if(!d||!t)return {error:'Choose a date and time for every service.'};
      const id=d+'@'+t;if(!groups.has(id))groups.set(id,{id,date:d,slot:t,cart:{}});
      groups.get(id).cart[key]=item;
    }
    return {visits:[...groups.values()].sort((a,b)=>ProSystem.stamp(a.date,a.slot)-ProSystem.stamp(b.date,b.slot))};
  }
  function plan(cart,date,time,mode,bookings=[],favourites=[],preferred='',now=new Date()){
    const grouped=visits(cart,date,time,mode);if(grouped.error)return grouped;
    const reserved=bookings.filter(b=>!b.cancelled).flatMap(b=>b.visits||[b]),result=[];
    const preferredPro=ProSystem.roster.find(p=>p.id===preferred);
    for(const visit of grouped.visits){
      const req=ProSystem.requirements(visit.cart),want=preferredPro&&req.some(r=>preferredPro.skills.includes(r.group))?preferred:'';
      const assigned=ProSystem.assign(req,visit.date,visit.slot,reserved,favourites,want,now);
      if(!assigned)return {error:'No qualified professional is available for '+visit.date+' at '+visit.slot+'. Choose another time.',visitId:visit.id};
      const saved={id:'visit-'+(result.length+1),date:visit.date,slot:visit.slot,itemKeys:Object.keys(visit.cart),assignments:assigned};
      result.push(saved);reserved.push(saved);
    }
    return {visits:result};
  }
  function repeatKey(cart,key,seed=Date.now().toString(36)){let candidate=key.split('~visit:')[0]+'~visit:'+seed,i=1;while(cart[candidate])candidate=key.split('~visit:')[0]+'~visit:'+seed+'-'+i++;return candidate;}
  function careDate(visits){return visits.reduce((d,v)=>v.date>d?v.date:d,'');}
  function completedAfter(visits){return new Date(Math.max(...visits.map(v=>+ProSystem.stamp(v.date,v.slot)+Math.max(...v.assignments.map(a=>a.minutes))*60000))).toISOString();}
  return {visits,plan,repeatKey,careDate,completedAfter,fees:{visiting:0,convenience:0}};
})();
