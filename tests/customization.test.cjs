const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),c=vm.createContext({Date});
vm.runInContext(fs.readFileSync(path.join(root,'dist/app.js'),'utf8').split('function read(')[0],c);
for(const f of ['reference-data.js','catalog-complete.js','scope-data.js','professionals-data.js'])vm.runInContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),c);
const {TaskScope:T,ProSystem:P,categories,servicePages,tierPages,optionSets}=vm.runInContext('({TaskScope,ProSystem,categories,servicePages,tierPages,optionSets})',c);
let count=0;
for(const name of new Set(categories.flatMap(x=>x[1]))){
  for(const page of Object.values(tierPages[name]||{base:servicePages[name]})){
    for(const card of page.groups.flatMap(g=>g[2])){
      const scope=T.scope(name,card.title,card.description,card.duration);
      assert(scope.includes.length>=6,`Insufficient checklist: ${name} / ${card.title}`);
      assert(scope.excludes.length&&scope.prepare.length&&scope.addons.length,`Incomplete scope: ${card.title}`);
      assert(scope.minutes>0&&[1,2,3].includes(scope.level));
      assert(scope.addons.every(t=>!scope.includedTaskIds.includes(t.id)),`Double charge: ${card.title}`);
      assert(P.roster.some(p=>p.skills.includes(P.groupForService(name))&&p.skillLevel>=scope.level),`No qualified professional: ${card.title}`);
      for(const t of scope.addons){const price=T.priceTask(t,1);assert(price.unitPrice>=0&&price.extraMinutes>0&&Number.isFinite(price.total));}
      count++;
    }
  }
}
const kitchen=T.scope('Kitchen Cleaning','Complete kitchen cleaning');
assert(kitchen.includes.some(x=>/drainboard/.test(x))&&kitchen.includes.some(x=>/below the sink/.test(x)));
assert(!kitchen.addons.some(t=>t.id==='sink'));
const answer=T.suggest(kitchen,'Clean the sink and inside cabinets');
assert(answer.included.some(t=>t.id==='sink'));assert(answer.matches.some(t=>t.id==='cabinets'));
assert(T.suggest(kitchen,'Please fix a gas leak').unsupported);
assert(T.suggest(kitchen,'Please bring a ladder tomorrow').unmatched);
const chimney=T.scope('Kitchen Cleaning','Regular chimney cleaning');
assert(chimney.excludes.some(x=>/sink/.test(x)));assert(chimney.addons.some(x=>x.id==='sink'));
const quote=T.quote(kitchen,{cabinets:1,fridge:2,sink:4,invalid:999});
assert.equal(quote.lines.length,2,'Unlisted and included tasks never incur fees');
assert.equal(quote.lines.find(t=>t.id==='cabinets').unitPrice,180,'40 minutes at 240/hour + 20 materials');
assert.equal(quote.extra,520,'180 + two fridge tasks at 170 each');
assert.equal(quote.minutes,110);
assert.equal(T.quote(kitchen,{}).extra,0,'Reset removes all extras');
assert.equal(T.priceTask(T.tasks.cabinets,-1).total,0);
assert.equal(T.priceTask(T.tasks.cabinets,999).qty,4,'Quantity ceiling enforced');
const full=T.scope('Full home painting','Unfurnished 1 BHK painting');assert.equal(full.minutes,480);
const repair=T.scope('AC Service & Repair','AC repair inspection');assert(repair.excludes.some(t=>/Actual repair/.test(t)));
const expert=T.scope('Kitchen Cleaning','Deep chimney & stove service');assert.equal(expert.level,3);
assert.equal(expert.specialty,'tech','Internal chimney work needs an appliance specialist');
const now=new Date('2026-12-12T08:00:00'),date='2026-12-13';
const cart={'Kitchen Cleaning::reference|1':{qty:1,serviceMinutes:120,skillLevel:3,customization:{minutes:30}}};
const req=P.requirements(cart);assert.equal(req[0].minutes,150);assert.equal(req[0].level,3);
assert.equal(P.assign(req,date,'11:00 AM',[],['p2'],'p2',now),null,'A less-qualified favourite cannot get a complex job');
assert(P.assign(req,date,'11:00 AM',[],['p2'],'',now).every(a=>P.roster.find(p=>p.id===a.professionalId).skillLevel===3));
const assigned=P.assign(req,date,'09:00 AM',[],[],'',now),pro=P.roster.find(p=>p.id===assigned[0].professionalId);
assert.equal(P.isAvailable(pro,date,'11:00 AM',[{date,slot:'09:00 AM',assignments:assigned}],120,now),false,'Add-on effort extends the reserved window');
P.roster.forEach(p=>assert(p.qualifications.length>=3&&[2,3].includes(p.skillLevel)));
console.log(`PASS: ${count} detailed service scopes, included-task protection, transparent effort pricing, add-on quantities, qualifications and expert-only matching.`);
