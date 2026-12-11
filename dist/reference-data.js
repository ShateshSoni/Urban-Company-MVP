// Labels, imagery and grouping transcribed from the supplied screenshots and recording.
const referenceGroups={
1:{title:'Salon & Spa',groups:[['',[['Salon for Women','salon-women'],['Spa for Women','spa-women'],['Hair Studio for Women','hair'],['Makeup, Saree & Styling','makeup']]]]},
2:{title:'Men Salon & Massage',wide:true,groups:[['',[['Salon for Men','salon-men'],['Massage for Men','massage-men']]]]},
3:{title:'Cleaning & Pest Control',groups:[['Cleaning',[['Bathroom Cleaning','bathroom'],['Kitchen Cleaning','kitchen'],['Living & Bedroom Cleaning','living'],['Full Home/ By Room Cleaning','full-home'],['Shoe Spa','shoe'],['Marble Polishing','marble']]],['Pest Control',[['Cockroach Control','cockroach'],['Termite Control','termite'],['Ants & Bed Bugs Control','bedbugs'],['Leak & Gap Sealing','sealing']]],['Deep Restore',[['Wood & furniture shine','wood-shine'],['Tile Grouting & Sealant','grouting']]]]},
5:{title:'Painting & Upgrade',groups:[['Painting & waterproofing',[['Full home painting','painting'],['Walls & Rooms Painting','walls']]],['Quick fix',[['Wood Polish','wood-polish'],['Tile Grouting & Sealant','grouting']]]]},
6:{title:'AC & Appliance Repair',groups:[['Large appliances',[['AC Service & Repair','ac'],['Washing Machine Repair','washing'],['Refrigerator Repair','fridge'],['Television Repair','tv'],['Air Purifier Service','air-purifier']]],['Other appliances',[['Chimney Repair','chimney'],['Microwave Repair','microwave'],['Stove Service & Repair','stove'],['Laptop Repair','laptop'],['Water Purifier Service & Installation','purifier'],['Geyser Service & Repair','geyser'],['Air Cooler Service & Repair','cooler']]]]},
7:{title:'Electrician, Plumber & Carpenter',groups:[['Home repairs',[['Plumbers','plumber'],['Carpenter','carpenter'],['Wood Polish','wood-polish'],['Electrician','electrician']]],['Home Installations',[['Festival Lights Installation','lights'],['Furniture Assembly','furniture'],['Geyser Service & Repair','geyser'],['IKEA Furniture Assembly','ikea'],['Tile Grouting & Sealant','grouting'],['Fan Installation','fan']]]]}
};
const referenceAliases={'Makeup, Saree & Styling':'Makeup & Styling','Full Home/ By Room Cleaning':'Full Home Cleaning','Ants & Bed Bugs Control':'Anti Bed Bugs Treatment','Full home painting':'Full Home painting','Walls & Rooms Painting':'Few rooms & walls painting','Plumbers':'Plumber','Geyser Service & Repair':'Geyser Repair','Water Purifier Service & Installation':'Water Purifier Service'};
const serviceImages={};
Object.entries(referenceGroups).forEach(([i,g])=>{categories[i][1]=g.groups.flatMap(x=>x[1].map(([s,img])=>{serviceImages[s]=img;if(!catalog[s])catalog[s]=catalog[referenceAliases[s]]||[[s,299,'Professional inspection and a quote before work begins.']];return s}))});
// Card shape: title, price, description, image, rating, reviews, duration, old price, offer, options.
const card=(title,price,description,image,rating='4.80',reviews='18K',duration='',old=0,offer='',options=0)=>({title,price,description,image,rating,reviews,duration,old,offer,options});
const servicePages={
'Bathroom Cleaning':{title:'Deep Bathroom Cleaning',groups:[
['Subscription plans: Best value','subscription',[card('Weekly bathroom cleaning subscription',215,'Best for regular bathroom upkeep|Italian marble floor and commercial bathrooms not covered','subscription','4.77','1.2M','30 mins',550)]],
['Value deals','combo',[card('Intense cleaning (2 bathroom)',958,'Floor & tile cleaning with a scrub machine|Italian marble floor and commercial bathrooms not covered','bath-two','4.81','8.5M','2 hrs',1098,'₹479 per bathroom'),card('Intense cleaning (3 bathroom)',1377,'Floor & tile cleaning with a scrub machine|Italian marble floor and commercial bathrooms not covered','bath-three','4.81','8.5M','3 hrs',1647,'₹459 per bathroom')]],
['One time service','bath-mini',[card('Intense bathroom cleaning',549,'Floor & tile cleaning with a scrub machine|Deep cleaning of toilet, basin and fittings','bath-two','4.81','8.5M','60 mins'),card('Classic bathroom cleaning',449,'Cleaning of floors, toilet, washbasin and fixtures','bathroom','4.79','1.2M','45 mins')]],
['Bathroom grout care','grout-care',[card('Bathroom tile grout cleaning',799,'Deep cleaning of tile joints and grout lines','grout-care')]],
['Mini services','basin',[card('Washbasin cleaning',99,'Cleaning of the basin and tap','basin','4.80','18K','15 mins')]]]},
'Kitchen Cleaning':{groups:[
['Value packs','k-combo',[card('Regular chimney & stove cleaning',548,'Stovetops, burners, mesh & filter cleaning with steam|Excludes motor cleaning, repair & automatic chimney cleaning','k-regular','4.82','17K','1 hr 25 mins'),card('Deep chimney & stove service',1498,'Dismantling for internal servicing of motor, blowers & filters.|Interior & exterior surface degreasing','k-deep','4.71','3K','',0,'',3),card('Kitchen fan & window cleaning',499,'Deep cleaning of kitchen ceiling fan, exhaust fan & windows|Stain removal using professional chemicals','k-fan-window','4.79','8K','60 mins',577)]],
['Chimney cleaning','k-chimney',[card('Regular chimney cleaning',399,'Mesh, filter & exterior cleaning with steam|Excludes motor cleaning and repair','k-chimney','4.82','17K','60 mins'),card('Deep chimney service',999,'Internal servicing of motor, blowers and filters','k-deep','4.71','3K','',0,'',3)]],
['Complete kitchen cleaning','k-complete',[card('Complete kitchen cleaning',1199,'Deep cleaning of accessible kitchen surfaces|Cleaning of slab, sink, tiles and exterior cabinets','k-complete','4.81','115K','2 hrs')]],
['Appliance cleaning','k-appliance',[card('Fridge cleaning',399,'Deep cleaning of fridge exterior with steam machine|Wet wiping of interior to remove food spills, stains & odour','fridge-clean','4.84','213K','',0,'',3),card('Microwave cleaning',199,'Deep cleaning of microwave exterior to remove grease & oil|Wet wiping of interior to remove burnt stains & odour','micro-clean','4.82','55K','15 mins'),card('Gas stove cleaning',99,'Stovetops, burners & knobs cleaning with steam','stove','4.80','72K')]],
['Cabinets & tiles','k-cabinets',[card('Cabinets, tiles & sink cleaning',899,'Degreasing of kitchen cabinets, wall tiles and sink','k-cabinets','4.79','18K','90 mins')]],
['Mini services','k-mini',[card('Exhaust fan cleaning',199,'Cleaning of exhaust fan blades and cover','k-mini','4.82','55K','30 mins'),card('Sink & under the sink',299,'Deep cleaning of sink and accessible areas below','basin','4.80','12K','30 mins'),card('Kitchen window cleaning',299,'Cleaning of window glass, frame and tracks','k-fan-window','4.79','8K','30 mins')]]]},
'Carpenter':{offer:true,groups:[
['Wooden door','c-door',[card('Door repair',99,'','door-repair','4.78','180K','',0,'',7),card('Door locks & latches repair',99,'','door-latch','4.80','33K','',0,'',5),card('Door lock replace/install',129,'','door-lock','4.81','18K','',0,'',6)]],
['Cupboard & drawer','c-cupboard',[card('Cupboard hinge repair',149,'Hinge alignment and adjustment','c-cupboard'),card('Drawer channel repair',149,'Drawer inspection and channel adjustment','c-cupboard')]],
['Décor & mirror','c-decor',[card('Mirror installation',149,'Secure installation on a suitable wall','c-decor'),card('Door installation (Wood)',499,'','door-repair')]],
['Shelf & cabinet','c-shelf',[card('Bathroom mirror cabinet installation',499,'','c-shelf')]],
['Lock & Hinge','c-lock',[card('Combo for door locks',299,'Repair and adjustment of door locks','c-lock','4.80','18K','',0,'10% OFF'),card('Combo for hinges & channels',299,'Hinge and channel adjustments','c-lock','4.80','18K','',0,'10% OFF')]],
['Curtain & window','c-curtain',[card('Curtain rod installation',149,'Installation of one curtain rod','c-curtain')]],
['Furniture repair','c-furniture',[card('Bed repair',199,'Repair and adjustment after inspection','c-furniture')]],
['Furniture assembly','c-assembly',[card('Furniture assembly',499,'Assembly of one furniture item','c-assembly')]]]},
'Electrician':{offer:true,groups:[
['Switch & socket','e-switch',[card('Switch replace/install',79,'','electrician','4.81','288K','',0,'',3),card('Socket replace/install',99,'','e-switch','4.81','188K'),card('Fan regulator replace/install',99,'','e-switch'),card('Plug replacement',99,'','e-switch')]],
['Fan','e-fan',[card('Ceiling fan installation',199,'','fan'),card('Exhaust fan replace/install',199,'','k-mini'),card('Fan repair',149,'','fan')]],
['Light','e-light',[card('Light installation',149,'','e-light'),card('Tube light replace/install',99,'','e-light')]],
['Wiring','e-wiring',[card('External with clips (per 5m)',129,'','wire-clips','4.74','18K','30 mins'),card('External with casing (per 5m)',249,'','wire-casing','4.75','17K','30 mins'),card('Internal (per 5m)',269,'','wire-internal','4.73','21K','15 mins')]],
['MCB, Fuse & Inverter','e-mcb',[card('MCB replace/install',149,'','e-mcb')]],
['Doorbell & security','e-bell',[card('Doorbell installation',149,'','e-bell')]],
['TV & Speaker','e-tv',[card('TV installation',499,'','e-tv')]],
['Appliance repair','e-appliance',[card('Appliance inspection',199,'Diagnosis before repair','e-appliance')]]]},
'Geyser Service & Repair':{compact:true,rating:'4.76 (1.6 M bookings)',groups:[
['Repair & service','geyser',[card('Geyser repair',249,'Expert diagnosis & repair for all geyser issues','geyser-repair','4.73','180K','',0,'',7),card('Geyser service',599,'Exterior & interior cleaning with descaling of the geyser|We do not service gas geysers','geyser-service','4.76','119K','',0,'',3)]],
['Installation & uninstallation','geyser',[card('Geyser installation',499,'Installation of an electric geyser','geyser-service'),card('Geyser uninstallation',199,'Safe removal of your existing geyser','geyser-repair')]]]}
};
const preferencePages={
'Salon for Women':{banner:'salon-banner',rows:[['Luxe','salon-luxe','Starting at ₹799','','luxe-brands'],['Prime','salon-prime','Starting at ₹599','Explore new Derma facials','prime-brands']]},
'Spa for Women':{title:'Select your preference',rows:[['Luxe','spa-luxe','Starts at ₹898','Curated therapies with only Highly-rated therapists & oils'],['Prime','spa-prime','Starts at ₹699','Regular oil massages with standard techniques & therapist'],['Ayurveda','spa-ayurveda','Starts at ₹699','Therapist trained in traditional massage techniques & oils']]}
};
