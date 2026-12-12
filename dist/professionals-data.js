/* Fictional prototype profiles. Portraits are sample UI images, not real UC workers. */
const ProSystem = (() => {
  const groups = {
    cleaning: 'Cleaning & househelp', beauty: 'Salon, hair & makeup', spa: 'Spa for women',
    men: 'Men’s grooming & massage', pest: 'Pest control', tech: 'Appliances & electrical',
    maintenance: 'Plumbing & carpentry', upgrade: 'Painting & home upgrades'
  };
  const seeds = [
    ['Aarav Sharma','cleaning',4.96,684,1482,0,99,78,6],
    ['Rakesh Kumar','cleaning,pest',4.88,412,1260,1,98,74,8],
    ['Nisha Kapoor','beauty',4.98,928,2124,0,99,84,9],
    ['Meera Joshi','beauty',4.91,523,1184,1,98,76,7],
    ['Ananya Rao','spa',4.97,610,1428,0,99,81,8],
    ['Kavya Nair','spa',4.89,318,902,1,98,73,5],
    ['Kabir Sethi','men',4.95,802,1840,0,99,80,7],
    ['Aman Verma','men',4.87,398,1116,2,98,71,6],
    ['Rohit Malhotra','tech',4.94,742,2038,0,99,75,10],
    ['Vikram Singh','tech',4.90,561,1652,1,98,72,9],
    ['Imran Khan','maintenance',4.93,647,1824,0,99,77,11],
    ['Suresh Yadav','maintenance',4.86,389,1286,2,98,73,8],
    ['Deepak Mishra','upgrade',4.96,482,1324,0,99,79,10],
    ['Ajay Patel','upgrade',4.90,367,1046,1,98,71,7],
    ['Sanjay Gupta','cleaning,pest',4.92,574,1532,0,99,76,8],
    ['Pooja Sharma','cleaning',4.95,463,1208,0,99,82,6]
  ];
  const serviceComments = {
    cleaning: ['The bathroom tiles and taps were spotless. Everything was put back neatly.', 'Careful around our furniture and very thorough with the corners.'],
    beauty: ['Listened to what I wanted and explained each product before starting.', 'A lovely salon experience at home. The finish was neat and comfortable.'],
    spa: ['Checked my comfort throughout the massage and adjusted the pressure.', 'The setup was hygienic and the session left me feeling relaxed.'],
    men: ['Understood the style I wanted. A neat finish and a clean workspace.', 'Patient, professional and attentive throughout the appointment.'],
    tech: ['Explained the fault clearly and tested everything before leaving.', 'Walked me through the repair and gave helpful maintenance advice.'],
    maintenance: ['Fixed the issue carefully and checked the fitting twice.', 'Arrived with the right tools and left the area clean.'],
    upgrade: ['Protected the furniture and paid attention to the final finish.', 'Discussed the scope clearly and kept the work area tidy.']
  };
  const training={
    cleaning:['Surface and fabric care','Machine cleaning and hygiene','Scope review and customer handover'],
    beauty:['Skin and hair consultation','Salon hygiene and product suitability','Precision grooming and occasion styling'],
    spa:['Massage technique and pressure control','Client comfort and suitability screening','Linen hygiene and aftercare'],
    men:['Haircut and beard finishing','Massage and grooming technique','Tool hygiene and consultation'],
    pest:['Pest identification and treatment planning','Product handling and site precautions','Customer aftercare and follow-up planning'],
    tech:['Appliance diagnosis and servicing','Electrical isolation and installation checks','Fault testing and customer handover'],
    maintenance:['Plumbing fixtures and leak checks','Carpentry alignment and assembly','Mounting, stability and finish checks'],
    upgrade:['Surface assessment and preparation','Painting, polishing and finish control','Minor surface repair and protection planning']
  };
  const roster = seeds.map((s, i) => ({
    id: 'p'+(i+1), name:s[0], skills:s[1].split(','), rating:s[2], reviewCount:s[3],
    completed:s[4], cancellations:s[5], onTime:s[6], repeat:s[7], experience:s[8],
    recentJobs:72+i*3, photo:'assets/professionals/p'+(i+1)+'.jpg',
    skillLevel:s[2]>=4.9?3:2,
    qualifications:[...new Set(s[1].split(',').flatMap(skill=>training[skill]))],
    languages:i%3===0?'Hindi, English':'Hindi',
    reviews:[
      {name:'Riya M.',stars:5,days:2,tag:'quality',text:serviceComments[s[1].split(',')[0]][0]},
      {name:'Aditya S.',stars:5,days:6,tag:'reliability',text:'Arrived at the agreed time and kept me informed. A very dependable experience.'},
      {name:'Neha B.',stars:5,days:12,tag:'quality',text:serviceComments[s[1].split(',')[0]][1]},
      {name:'Karan D.',stars:4,days:18,tag:'quality',text:'Good work overall. The service took a little longer than expected, but the result was worth it.'},
      {name:'Shalini A.',stars:5,days:25,tag:'repeat',text:'Booked again after a great first visit. The same care and attention this time too.'}
    ],
    cancellationHistory:Array.from({length:s[5]},(_,j)=>({days:14+j*29,reason:j?'Personal emergency':'Equipment unavailable',notice:j?'18 hours before the visit':'1 day before the visit'}))
  }));
  const badgeDefinitions = [
    {id:'zero',label:'Zero Cancellation',symbol:'✓',description:'No professional-initiated cancellations across at least 30 bookings in the last 90 days.',filter:'reliability',test:p=>p.cancellations===0&&p.recentJobs>=30},
    {id:'satisfaction',label:'Highest Satisfaction',symbol:'★',description:'A customer rating of 4.9 or higher from at least 100 reviews.',filter:'quality',test:p=>p.rating>=4.9&&p.reviewCount>=100},
    {id:'punctual',label:'Always On Time',symbol:'◷',description:'Arrived on time for at least 98% of visits in the last 90 days.',filter:'reliability',test:p=>p.onTime>=98},
    {id:'expert',label:'Service Expert',symbol:'✧',description:'Completed more than 1,000 services in their specialist categories.',filter:'quality',test:p=>p.completed>=1000},
    {id:'repeat',label:'Customer Favourite',symbol:'♡',description:'At least 70% of recent customers have booked this professional again.',filter:'repeat',test:p=>p.repeat>=70}
  ];
  function groupForService(name) {
    const n=name.toLowerCase();
    if(/cockroach|termite|bed bugs/.test(n))return 'pest';
    if(/spa for women/.test(n))return 'spa';
    if(/salon for men|massage for men/.test(n))return 'men';
    if(/salon for women|hair studio|makeup/.test(n))return 'beauty';
    if(/wall panel|wall makeover|painting|waterproofing|wood|grouting|marble|gap sealing/.test(n))return 'upgrade';
    if(/plumb|carpenter|furniture/.test(n))return 'maintenance';
    if(/repair|appliance|ac |purifier|geyser|cooler|electrician|festival|fan installation|native/.test(n))return 'tech';
    return 'cleaning';
  }
  function requirements(cart) {
    const result = new Map();
    for(const [key,item] of Object.entries(cart)) {
      const service=key.split('::')[0].split('|')[0];
      const group=item.serviceGroup||groupForService(service);
      if(!result.has(group))result.set(group,{group,services:[],minutes:0,level:1});
      const r=result.get(group);if(!r.services.includes(service))r.services.push(service);
      // Conservative demo appointment windows, reserved for each specialist.
      const duration=/full home|full home painting|wall panels/i.test(service)?360:/painting|living|kitchen/i.test(service)?180:120;
      r.minutes+=((item.serviceMinutes||duration)+(item.customization?.minutes||0))*item.qty;
      r.level=Math.max(r.level,item.skillLevel||1);
    }
    return [...result.values()];
  }
  const times=['09:00 AM','11:00 AM','01:00 PM','03:00 PM','05:00 PM','07:00 PM'];
  function dateKey(date=new Date()) { return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-'); }
  function addDays(days,base=new Date()){const d=new Date(base);d.setDate(d.getDate()+days);return dateKey(d);}
  function minutes(time){const [t,period]=time.split(' '),[h,m]=t.split(':').map(Number);return (h%12+(period==='PM'?12:0))*60+m;}
  function stamp(date,time){return new Date(date+'T'+String(Math.floor(minutes(time)/60)).padStart(2,'0')+':'+String(minutes(time)%60).padStart(2,'0'));}
  function isAvailable(p,date,time,bookings=[],duration=120,now=new Date()) {
    if(!p||!times.includes(time)||!/^\d{4}-\d{2}-\d{2}$/.test(date))return false;
    const appointment=stamp(date,time),start=minutes(time);
    if(!Number.isFinite(+appointment)||dateKey(appointment)!==date||appointment<=now||date>addDays(30,now)||start+duration>21*60)return false;
    // Some sample professionals have a shorter working day.
    if(Number(p.id.slice(1))%2===0&&start<11*60)return false;
    return !bookings.filter(b=>!b.cancelled).flatMap(b=>b.visits||[b]).some(b=>b.date===date&&(b.assignments||[]).some(a=>a.professionalId===p.id&&start<minutes(b.slot)+(a.minutes||120)&&start+duration>minutes(b.slot)));
  }
  function assign(requirements,date,time,bookings=[],favourites=[],preferred='',now=new Date()) {
    if(!requirements.length)return null;
    const options=requirements.map(r=>{
      const candidates=roster.filter(p=>p.skills.includes(r.group)&&p.skillLevel>=(r.level||1)&&isAvailable(p,date,time,bookings,r.minutes,now));
      candidates.sort((a,b)=>(Number(b.id===preferred)-Number(a.id===preferred))||(Number(favourites.includes(b.id))-Number(favourites.includes(a.id)))||(b.rating-a.rating));
      return {requirement:r,candidates};
    }).sort((a,b)=>a.candidates.length-b.candidates.length);
    function match(index,chosen){
      if(index===options.length)return !preferred||chosen.some(a=>a.professionalId===preferred)?chosen:null;
      const {requirement,candidates}=options[index];
      for(const p of candidates){
        if(chosen.some(a=>a.professionalId===p.id))continue;
        const result=match(index+1,[...chosen,{...requirement,professionalId:p.id}]);
        if(result)return result;
      }
      return null;
    }
    return match(0,[]);
  }
  function toggleFavourite(list,id) {
    const valid=[...new Set(list)].filter(x=>roster.some(p=>p.id===x)).slice(0,5);
    if(!roster.some(p=>p.id===id))return {list:valid,error:'Professional not found.'};
    if(valid.includes(id))return {list:valid.filter(x=>x!==id)};
    if(valid.length>=5)return {list:valid,error:'You can save up to 5 favourites. Remove one to save someone new.'};
    return {list:[...valid,id]};
  }
  return {roster,groups,badgeDefinitions,badges:p=>badgeDefinitions.filter(b=>b.test(p)),groupForService,requirements,times,dateKey,addDays,minutes,stamp,isAvailable,assign,toggleFavourite};
})();
