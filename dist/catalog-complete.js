// Demo offerings for categories whose detailed pages were not supplied.
// Reference-screen prices and copy remain in reference-data.js.
const demoCard=(title,price,description,image)=>({...card(title,price,description,image),rating:null,reviews:null});
const group=(title,image,items)=>[title,image,items.map(([name,price,description])=>demoCard(name,price,description,image))];
const addPage=(name,groups)=>{servicePages[name]={groups,demoPricing:true}};
addPage('Hair Studio for Women',[
 group('Haircut & styling','hair',[['Haircut & blow-dry',699,'Consultation, haircut and blow-dry for your preferred style.'],['Hair styling',499,'Blow-dry and styling for one person.']]),
 group('Hair care','salon-women',[['Hair spa',999,'Cleansing, conditioning and a relaxing scalp massage.'],['Root touch-up',899,'Root colour application. Shade and product confirmed before service.']])]);
addPage('Makeup, Saree & Styling',[
 group('Makeup','makeup',[['Party makeup',1999,'Makeup and basic hairstyling for one person.'],['Occasion makeup',2999,'A personalised makeup look for your occasion.']]),
 group('Saree & hair styling','hair',[['Saree draping',499,'Draping and pinning of one saree.'],['Occasion hairstyling',799,'Hairstyling with your preferred finish.']])]);
addPage('Salon for Men',[
 group('Haircut & grooming','salon-men',[['Haircut for men',259,'Consultation, haircut and styling.'],['Haircut & beard styling',399,'Haircut with beard trimming and shaping.'],['Beard styling',199,'Beard trimming and shaping.']]),
 group('Face & hair care','salon-men',[['Face clean-up',599,'Cleansing, exfoliation and a face pack.'],['Head massage',199,'A relaxing head massage.']])]);
addPage('Massage for Men',[
 group('Full body massage','massage-men',[['Swedish massage',1299,'60-minute full body relaxation massage.'],['Deep tissue massage',1499,'60-minute massage with focused pressure.']]),
 group('Targeted massage','massage-men',[['Back, neck & shoulder massage',699,'30-minute targeted relaxation session.'],['Foot massage',599,'30-minute foot and lower-leg massage.']])]);
addPage('Living & Bedroom Cleaning',[
 group('Sofa & upholstery','living',[['Fabric sofa cleaning',399,'Vacuuming, shampooing and extraction for a single seat.'],['Mattress cleaning',699,'Vacuuming and surface cleaning of one mattress.']]),
 group('Room cleaning','full-home',[['Bedroom deep cleaning',999,'Cleaning of accessible floors, furniture and surfaces.'],['Living room cleaning',1199,'Cleaning of accessible living-room surfaces and flooring.']]),
 group('Mini services','fan',[['Ceiling fan cleaning',99,'Dust removal and cleaning of one ceiling fan.'],['Window cleaning',299,'Cleaning of one accessible window and frame.']])]);
addPage('Full Home/ By Room Cleaning',[
 group('Furnished apartment','full-home',[['Furnished apartment deep cleaning',3899,'Cleaning of accessible rooms, kitchen and bathrooms.'],['Furnished 3 BHK deep cleaning',5499,'Deep cleaning of a furnished three-bedroom apartment.']]),
 group('Unfurnished apartment','painting',[['Unfurnished apartment deep cleaning',3599,'Cleaning of an empty apartment before move-in.'],['Unfurnished 3 BHK deep cleaning',4999,'Deep cleaning of an empty three-bedroom apartment.']]),
 group('By room','living',[['Single room deep cleaning',999,'Cleaning of one room and accessible surfaces.']])]);
addPage('Shoe Spa',[group('Shoe cleaning','shoe',[['Sneaker cleaning',499,'Cleaning of one pair of fabric or synthetic sneakers.'],['Leather shoe care',599,'Cleaning and conditioning of one pair of leather shoes.'],['Suede shoe cleaning',699,'Material-appropriate care for one pair of suede shoes.']])]);
addPage('Marble Polishing',[group('Floor restoration','marble',[['Marble polishing consultation',99,'Floor inspection, area measurement and a final quote.'],['Marble floor polishing',2499,'Demo starting package; area and condition determine the final quote.']])]);
addPage('Cockroach Control',[group('Cockroach treatment','cockroach',[['Kitchen & bathroom pest control',1399,'Inspection and treatment of kitchen and bathroom pest hotspots.'],['Full home cockroach control',1899,'Inspection and targeted treatment across the home.']])]);
addPage('Termite Control',[group('Termite treatment','termite',[['Termite inspection',199,'Assessment of affected areas and a treatment quote.'],['Termite treatment',3999,'Demo starting package, subject to inspection and area.']])]);
addPage('Ants & Bed Bugs Control',[group('Pest treatment','bedbugs',[['Bed bug treatment',1999,'Inspection and targeted treatment of one room.'],['Ant control',999,'Assessment and treatment of affected indoor areas.']])]);
addPage('Leak & Gap Sealing',[group('Sealing','sealing',[['Bathroom gap sealing',799,'Sealing accessible fixture gaps after inspection.'],['Kitchen gap sealing',799,'Sealing accessible countertop and sink gaps.']])]);
addPage('Wood & furniture shine',[group('Furniture restoration','wood-shine',[['Furniture shine consultation',99,'Material assessment and a restoration quote.'],['Wooden furniture polishing',999,'Demo starting package for one furniture item.']])]);
addPage('Wood Polish',[group('Wood polish','wood-polish',[['Wood polishing consultation',99,'Assessment of the surface, finish and required work.'],['Door polishing',1499,'Polishing of one wooden door. Final quote after inspection.'],['Furniture polishing',999,'Surface preparation and polish for one furniture item.']])]);
addPage('Tile Grouting & Sealant',[group('Grouting & sealant','grouting',[['Tile grouting consultation',99,'Inspection of tile joints and measurement of the area.'],['Bathroom tile grouting',1499,'Demo starting package for accessible bathroom tile joints.'],['Sink & basin sealant',499,'Removal of old accessible sealant and reapplication.']])]);
addPage('Full home painting',[
 group('Unfurnished full home painting','painting',[['Unfurnished 1 BHK painting',12000,'Wall preparation and paint application. Final quote after inspection.'],['Unfurnished 2 BHK painting',18000,'Full home painting with a quote confirmed after measurement.'],['Unfurnished 3 BHK painting',25000,'Full home painting with a quote confirmed after measurement.']]),
 group('Furnished full home painting','full-home',[['Furnished home consultation',99,'Home inspection, protection planning and an itemised quote.']])]);
addPage('Walls & Rooms Painting',[
 group('Few walls painting','walls',[['1 wall painting',1499,'Surface preparation and painting of one wall.'],['Accent wall consultation',99,'Colour and finish consultation with measurements.']]),
 group('Room painting','painting',[['One room painting',4999,'Surface preparation and painting of one room.']])]);
addPage('AC Service & Repair',[
 group('AC service','ac',[['Foam-jet AC service',599,'Filter and coil cleaning for one split AC.'],['Window AC service',499,'Cleaning of filters and accessible coils.']]),
 group('Repair','ac',[['AC repair inspection',299,'Diagnosis and repair quote before work begins.']]),
 group('Installation & uninstallation','ac',[['Split AC installation',1499,'Standard installation; extra materials quoted separately.'],['AC uninstallation',699,'Removal of one AC unit with safe handling.']])]);
const repairPages=[
 ['Washing Machine Repair','washing','Washing machine',299,499],['Refrigerator Repair','fridge','Refrigerator',299,599],
 ['Television Repair','tv','Television',299,499],['Chimney Repair','chimney','Chimney',299,599],
 ['Microwave Repair','microwave','Microwave',299,399],['Stove Service & Repair','stove','Stove',199,499],
 ['Laptop Repair','laptop','Laptop',299,599],['Air Cooler Service & Repair','cooler','Air cooler',249,499]
];
for(const [name,img,item,inspection,servicing] of repairPages)addPage(name,[group('Repair & service',img,[[item+' repair inspection',inspection,'Diagnosis and a repair quote before work begins. Parts charged separately.'],[item+' servicing',servicing,'Inspection and cleaning of accessible components.']])]);
addPage('Air Purifier Service',[group('Service & filters','air-purifier',[['Air purifier service',499,'Cleaning of accessible components and filter inspection.'],['Filter replacement visit',299,'Filter installation; replacement filter charged separately.']])]);
addPage('Water Purifier Service & Installation',[
 group('Service & repair','purifier',[['Water purifier service',599,'Cleaning and inspection. Filters and parts charged separately.'],['Water purifier repair inspection',299,'Diagnosis and an upfront repair quote.']]),
 group('Installation','purifier',[['Water purifier installation',499,'Installation on an existing suitable connection.'],['Water purifier uninstallation',299,'Removal of the purifier from its existing connection.']])]);
addPage('Plumbers',[
 group('Tap & mixer','plumber',[['Tap repair',99,'Repair of a leaking tap. Parts quoted separately.'],['Tap replacement',149,'Replacement of one tap on an existing connection.']]),
 group('Basin & sink','basin',[['Wash basin repair',199,'Inspection and repair of a basin leak or drain issue.'],['Sink blockage removal',299,'Clearing an accessible sink drain blockage.']]),
 group('Bath & shower','bathroom',[['Shower installation',149,'Installation on an existing connection.'],['Toilet flush repair',249,'Inspection and repair of the flush mechanism.']]),
 group('Water connections','plumber',[['Washing machine connection',199,'Connection to an existing inlet and drainage point.']])]);
addPage('Festival Lights Installation',[group('Light installation','lights',[['Balcony lights installation',499,'Installation of customer-provided decorative lights on an accessible balcony.'],['Indoor decorative lights',299,'Installation of customer-provided lights in one room.']])]);
addPage('Furniture Assembly',[group('Furniture assembly','furniture',[['Bed assembly',699,'Assembly of one bed using the supplied hardware.'],['Table assembly',399,'Assembly of one table.'],['Wardrobe assembly',999,'Assembly of a flat-pack wardrobe.']])]);
addPage('IKEA Furniture Assembly',[group('IKEA furniture','ikea',[['IKEA bed assembly',799,'Assembly using the supplied instructions and hardware.'],['IKEA wardrobe assembly',1299,'Assembly of a flat-pack wardrobe.'],['IKEA shelf assembly',499,'Assembly of one shelf unit.']])]);
addPage('Fan Installation',[group('Fan installation','fan',[['Ceiling fan installation',199,'Installation at an existing suitable ceiling point.'],['Exhaust fan installation',249,'Installation in an existing suitable opening.']])]);
for(const name of ['Gold','Standard'])addPage(name,[group('InstaHelp by UC','instahelp',[[`InstaHelp ${name} · 60 minutes`,name==='Gold'?149:99,'Dishes, light cleaning and everyday household help.'],[`InstaHelp ${name} · 120 minutes`,name==='Gold'?299:199,'A longer session for everyday household tasks.']])]);
addPage('Wall makeover',[group('Wall makeover','wall-panels',[['Wall panels consultation',99,'At-home measurements, design selection and an itemised quote.'],['Statement wall consultation',99,'Design consultation for a feature wall.']])]);
addPage('Wall panels only',[group('Wall panels','wall-panels',[['Wall panel installation',9999,'Demo starting package; final quote depends on measurements and selection.']])]);
for(const name of ['Native M1','Native M2','Native Smart Lock Pro','Native AC 1.5 Ton']){
 const img=name.includes('Lock')?'native-lock':name.includes('AC')?'native-ac':'native-purifier';
 addPage(name,[group('Native Smart Products',img,catalog[name])]);
}
// Tier-specific selections retain their own identities in the cart and booking.
const tierPages={};
tierPages['Salon for Women']={
 Luxe:{demoPricing:true,groups:[group('Luxe facials','salon-luxe',[['Luxe facial',799,'Personalised facial care at home.'],['Premium facial',1499,'Cleansing, exfoliation, massage and mask.']]),group('Waxing & grooming','salon-women',[['Full arms, legs & underarms waxing',999,'Professional waxing session.'],['Threading',99,'Eyebrow threading.']])]},
 Prime:{demoPricing:true,groups:[group('Facials & clean-up','salon-prime',[['Derma facial',599,'Cleansing, exfoliation and a face mask.'],['Clean-up',799,'Cleansing and exfoliation at home.']]),group('Waxing & grooming','salon-women',[['Full arms, legs & underarms waxing',699,'Professional waxing session.'],['Threading',49,'Eyebrow threading.']])]}
};
tierPages['Spa for Women']={
 Luxe:{demoPricing:true,groups:[group('Luxe therapies','spa-luxe',[['Relaxation massage',898,'45-minute relaxation therapy.'],['Deep tissue massage',1469,'60-minute targeted massage.']])]},
 Prime:{demoPricing:true,groups:[group('Relax & unwind','spa-prime',[['Back, neck & shoulder massage',699,'30-minute targeted massage.'],['Stress relief Swedish massage',1319,'60-minute full body relaxation massage.']])]},
 Ayurveda:{demoPricing:true,groups:[group('Ayurvedic therapies','spa-ayurveda',[['Head & shoulder massage',699,'30-minute traditional oil massage.'],['Full body oil massage',1499,'60-minute traditional massage session.']])]}
};
// Ensure every visible menu has complete searchable items and reference aliases stay valid.
for(const [name,page] of Object.entries(servicePages)){
 catalog[name]=page.groups.flatMap(g=>g[2].map(c=>[c.title,c.price,c.description]));
}
for(const [canonical,alias] of Object.entries(referenceAliases)){if(servicePages[canonical])servicePages[alias]=servicePages[canonical]}
const serviceOptionChoices={
 'Deep chimney & stove service':[['2-burner stove',1498],['3-burner stove',1598],['4-burner stove',1698]],
 'Deep chimney service':[['Wall-mounted chimney',999],['Island chimney',1199],['Built-in chimney',1299]],
 'Fridge cleaning':[['Single door',399],['Double door',599],['Side-by-side',799]],
 'Door repair':[['Door adjustment',99],['Door stopper repair',99],['Door hinge adjustment',149],['Door closer repair',199],['Sliding door repair',249],['Door handle repair',149],['Door alignment',199]],
 'Door locks & latches repair':[['Latch repair',99],['Handle repair',149],['Mortise lock repair',199],['Rim lock repair',149],['Door chain repair',99]],
 'Door lock replace/install':[['Latch installation',129],['Handle installation',149],['Mortise lock installation',299],['Rim lock installation',199],['Door chain installation',129],['Door stopper installation',129]],
 'Switch replace/install':[['Regular switch replacement',79],['Regular switch installation',99],['Power switch replacement',149]],
 'Geyser repair':[['Not heating',249],['Water leakage',249],['Power issue',249],['Temperature issue',249],['Unusual noise',249],['Low water flow',249],['Other issue',249]],
 'Geyser service':[['Up to 10 litres',599],['15–25 litres',699],['Above 25 litres',799]]
};
const optionSets={};
for(const [name,page] of Object.entries(servicePages)){
 page.groups.flatMap(g=>g[2]).forEach((c,index)=>{
  if(!c.options)return;
  const choices=serviceOptionChoices[c.title];
  if(!choices){c.options=0;return}
  c.options=choices.length;
  const key=name+'::reference|'+index,variantCatalog=name+'::option:'+index;
  optionSets[key]={title:c.title,choices:choices.map(([label,price],i)=>({label,price,key:variantCatalog+'|'+i}))};
  catalog[variantCatalog]=choices.map(([label,price])=>[c.title+' · '+label,price,c.description]);
 });
}
