const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),c=vm.createContext({Date,Math});
for(const f of ['professionals-data.js','bundle-data.js','support-data.js','care-data.js'])vm.runInContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),c);
const {P,B,S,C}=vm.runInContext('({P:ProSystem,B:BundleSystem,S:SupportDesk,C:BookingCare})',c);
const now=new Date('2026-12-13T08:00:00'),date='2026-12-14';
const cart={
 'Electrician::reference|0':{name:'Switch repair',qty:1,price:199,serviceMinutes:60,skillLevel:2,visitSchedule:{date,slot:'09:00 AM'}},
 'Plumbers::reference|0':{name:'Tap repair',qty:1,price:199,serviceMinutes:60,skillLevel:2,visitSchedule:{date,slot:'11:00 AM'}},
 'Carpenter::reference|0':{name:'Hinge repair',qty:1,price:199,serviceMinutes:60,skillLevel:2,visitSchedule:{date:'2026-12-15',slot:'09:00 AM'}}
};
const together=B.plan(cart,date,'09:00 AM','together',[],[], '',now);assert(!together.error);assert.equal(together.visits.length,1);assert.equal(together.visits[0].assignments.reduce((n,a)=>n+a.minutes,0),180);assert.equal(together.visits[0].assignments.length,2,'Electrical and plumbing/carpentry specialists are assigned separately');
const separated=B.plan(cart,date,'','separate',[],[],'',now);assert(!separated.error);assert.equal(separated.visits.length,3);assert.equal(separated.visits[1].slot,'11:00 AM');
assert.equal(B.careDate(separated.visits),'2026-12-15');
const reserved=[{date,slot:'09:00 AM',visits:separated.visits}];const assigned=separated.visits[2].assignments[0];
assert(!P.isAvailable(P.roster.find(p=>p.id===assigned.professionalId),'2026-12-15','09:00 AM',reserved,60,now),'Later visits must block professional availability');
assert(P.isAvailable(P.roster.find(p=>p.id===assigned.professionalId),'2026-12-15','09:00 AM',[{...reserved[0],cancelled:true}],60,now),'Cancelling the parent releases all visits');
const repeated=B.repeatKey(cart,'Electrician::reference|0','test');assert.notEqual(repeated,'Electrician::reference|0');assert.notEqual(B.repeatKey({...cart,[repeated]:{}},'Electrician::reference|0','test'),repeated);
assert(B.plan({'Electrician::reference|0':{...cart['Electrician::reference|0'],visitSchedule:{date,slot:''}}},date,'','separate',[],[],'',now).error);
const tooLong=B.plan({'Electrician::reference|0':{name:'Long work',qty:1,serviceMinutes:800}},date,'09:00 AM','together',[],[],'',now);assert(tooLong.error);
assert.equal(B.fees.visiting+B.fees.convenience,0);
const premium=C.snapshot([{price:6000,qty:1}],B.careDate(separated.visits));premium.premium.availableAfter=B.completedAfter(separated.visits);
assert.equal(premium.premium.deadline,'2026-12-22T18:29:59.999Z');
assert(!C.claimState({date,slot:'09:00 AM',care:premium},new Date('2026-12-14T12:00:00')).allowed,'A bundled revisit opens after the final visit');
const input={topic:'Service quality / missed tasks',bookingId:'UC-DEMO',subject:'Missed sink area',description:'The sink area was not cleaned during my service.'};
const ticket=S.create([],input,now,()=>.25);assert.match(ticket.id,/^UC-TKT-/);assert.equal(ticket.stage,'bot');const id=ticket.id;
S.reply(ticket,'This did not resolve my issue; I need a person.',now);assert.equal(ticket.stage,'human');assert.equal(ticket.id,id);assert(ticket.messages.some(m=>m.text.includes('transferred')));
S.escalate(ticket,'grievance',now);assert.equal(ticket.stage,'grievance');assert.equal(ticket.id,id);assert.equal(ticket.bookingId,'UC-DEMO');
const count=ticket.timeline.length;S.escalate(ticket,'grievance',now);assert.equal(ticket.timeline.length,count,'Repeated escalation must be idempotent');
S.resolve(ticket,now);S.reply(ticket,'It is still unresolved',now);assert.equal(ticket.stage,'grievance','Reopen under the same officer queue');assert.equal(ticket.id,id);
const refund=S.create([ticket],{...input,topic:'Refund request'},now,()=>.25);assert.notEqual(refund.id,ticket.id);assert.equal(refund.stage,'human');assert(refund.messages.some(m=>m.text.includes('cannot approve a refund')));
const conduct=S.create([],{...input,topic:'Professional conduct'},now);assert.equal(conduct.stage,'human');
const unknown=S.create([],input,now);S.reply(unknown,'An unusual issue with no known answer',now);assert.equal(unknown.stage,'human');
console.log('PASS: same-category combinations, separate and repeated visits, conflict prevention, cancellation release, bundle fees and premium deadlines; unique tickets, bot fallback, human/grievance escalation, refund routing and reopen persistence.');
