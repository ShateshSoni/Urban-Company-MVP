# Urban Company MVP

A responsive, buildless front-end based on the supplied desktop screenshot and mobile PDF. Includes service categories, search, service details, quantity controls, persistent cart, address editing, date/time scheduling, booking confirmation, history and cancellation.

## Run

From this directory, run `python -m http.server 5173 --directory dist`, then open http://localhost:5173. No npm install or build is required.

Bookings and addresses are stored in browser localStorage. This prototype does not connect to Urban Company, process payments, authenticate users, or dispatch professionals. Prices are illustrative. Reference imagery was extracted from the supplied screenshot.


## Reference update

The subsection update follows the supplied ten screenshots and 48-second recording:

- Grouped category pop-ups with extracted service-specific imagery and an external close button.
- Salon Luxe/Prime and spa Luxe/Prime/Ayurveda preference pages.
- Three-column service pages with sticky category navigation, service cards, UC Promise and a persistent cart.
- Detailed bathroom, kitchen, carpenter, electrician and geyser sections from the references.
- Search within service pages, service details, browser back navigation and responsive layouts.

Browser validation covered category menus, preference navigation, service section scrolling, details, cart totals, persisted cart changes across pages, image loading and mobile width. JavaScript syntax checks passed. Content beyond the supplied reference screens remains illustrative demo content.


## Completed MVP

All 48 services in the visible category menus have populated service pages (178 service cards across the available tiers). Cards advertising multiple options now open an option picker; the selected option, quantity and price survive page changes and reloads. Native navigation includes all three product families. Home recommendations share their catalogue item keys and prices with service pages.

Run `node tests/catalog.test.cjs` to check route coverage, option-to-cart mappings, reference prices and image files. Run `node --check dist/app.js`, `node --check dist/reference-data.js`, `node --check dist/catalog-complete.js` and `node --check dist/subsections.js` for syntax validation.

Final browser checks passed for service search, empty search results, option selection, cart persistence after reload, checkout slot validation, booking confirmation, history, cancellation, Native navigation and mobile layout. No browser errors were reported.

Service details not shown in the supplied references use illustrative catalogue entries and demo prices. This remains a front-end MVP with device-local bookings; there is no production account, payment or service-dispatch backend.

## Professional assignment prototype

- Checkout requires a date, available time and payment method (UPI, card or pay after service). Confirmation immediately assigns a suitable specialist and opens their profile summary, reviews and cancellation record.
- Bookings now have a dedicated page and detail window with the same assigned professionals. Mixed-category carts receive multiple specialists.
- Sixteen fictional profiles include photos, recent sample reviews, experience, completed service counts, on-time rates and a rolling 90-day cancellation record.
- Five badge types have explicit eligibility rules: Zero Cancellation, Highest Satisfaction, Always On Time, Service Expert and Customer Favourite. Selecting a badge explains its criteria and filters related reviews.
- Customers can save up to five favourites, inspect their slots for the next 30 days and start a booking from a selected slot. Available favourites are prioritised; an explicitly requested professional is never silently substituted.
- Scheduling uses conservative demo visit durations and prevents overlapping assignments. Customer cancellation releases the reserved slot without changing the professional’s cancellation record. Earlier bookings remain visible, and retain their original data.

Run `node tests/professionals.test.cjs` for assignment, overlapping-slot, cancellation, date validation, favourite-limit and badge-rule checks. `node tests/catalog.test.cjs` validates the existing catalogue. Browser checks covered payment selection, assignment confirmation, profile/badge reviews, favourite persistence and limit, favourite-slot booking, cancellation and mobile layouts.

Names, ratings, reviews, cancellation histories and availability are fictional demonstration data, explicitly identified in the interface. Portraits are locally bundled sample UI photos from [Random User Generator](https://randomuser.me/documentation), whose documentation describes their UI Faces source. The portrait IDs, in profile order, are men/32, men/11, women/44, women/68, women/65, women/49, men/46, men/75, men/52, men/60, men/22, men/57, men/34, men/64, men/81 and women/47. These pictures do not identify real Urban Company workers. No real financial details are requested and no payments or dispatches occur.

## Detailed scopes, customization and qualifications

All 178 service cards across 48 categories now have detailed included-task lists, exclusions, preparation instructions, scope units and estimated duration. Complete kitchen cleaning explicitly includes the sink bowl, rim, drainboard, taps, splash area and accessible empty area below the sink. Appliance-only services remain limited to the selected appliance. Consultation and inspection bookings clearly exclude execution work.

Every cart item has a Customize button, including variant selections. Customers can choose relevant predefined extra tasks or describe work to the task assistant. The assistant matches supported phrases to the predefined task catalogue, identifies tasks already included, and declines to price unsupported requests. It is explicitly a **rules-based prototype estimator, not a connected AI model**. There is no external API call or secret in the browser. A production LLM integration would require a server, model credentials, approved pricing rules and validation against the supported task catalogue.

Add-ons use minutes × skill-level hourly rate + listed materials, with labour rounded up to ₹5. Demo hourly rates are ₹240 (trained), ₹360 (skilled) and ₹480 (expert). The UI shows the calculation, incremental price, updated total and added time before applying changes. Selected tasks apply per service unit; quantity adjustments, reloads and bookings preserve the breakdown. Included tasks cannot be charged again. The task list and approved add-ons are snapshotted into the booking.

Professional profiles now show fictional practical-training qualifications and skill levels. A gold Top-rated Expert ribbon appears above profiles with Level 3 skills, a rating of at least 4.9 and 100+ reviews. Complex bookings exclude underqualified professionals, even saved favourites. Internal chimney work routes to appliance specialists. Add-on time extends the reserved appointment window.

Validation: `node tests/customization.test.cjs`, `node tests/catalog.test.cjs`, `node tests/professionals.test.cjs` and JavaScript syntax checks. Browser checks covered sink inclusion, cabinet pricing, quantity changes, reload persistence, saved booking scope, an advanced chimney booking assigned to a Level 3 appliance expert, qualification display and mobile overflow. Browser console reported no errors in the final pass.


## Transparent pricing and premium care

Every service card and detailed scope includes the requested general policy: separate parts/products and labour quotes after inspection, explicit approval before any extra work or charge, and free correction of workmanship errors. Checkout asks the customer to approve the displayed task list and itemised total. There is no real inspection, charging or payment backend.

Cart items, checkout, booking cards and booking details now show labour separately from parts/products/consumables. Existing catalogue totals are unchanged. Base allocations are illustrative: cosmetics generally 25% (10% for simple haircuts/grooming), painting supplies 40%, Native goods 90%, pest materials 20%, and routine cleaning consumables 10%. Repair/inspection prices are labour only, with replacement parts excluded and subject to a separate approved quote. Add-ons preserve their explicit effort/material calculations. Earlier bookings receive a labelled illustrative allocation without changing their original total.

Eligible salon, spa, repair and painting lines offer **Use my own product**. This removes the bundled product allowance, preserves labour, and removes cosmetic consumables from eligible personal-care add-ons. Standard tools and safety consumables remain included. Repair customers can indicate that they will supply compatible parts even when no parts have yet been quoted. Preferences and price components are saved in new bookings; reloads do not reapply discounts.

**Premium free revisit:** confirmed totals strictly above ₹5,000 qualify for optional cover at ₹0, selected by default. It covers one revisit for missed agreed tasks or poor work, not new tasks, extra products, replacement parts or product defects. The fixed deadline is 11:59 pm IST seven calendar days after the scheduled service date, prominently shown before payment and recalculated when the date changes. The request form opens after the scheduled visit, rejects expired/cancelled/duplicate claims, and stores a local demo request. All bookings retain free workmanship-error correction independently of premium eligibility.

A cart from ₹4,500 through ₹5,000 opens an optional upgrade offer when adding a service. The ₹599-per-unit premium quality check adds 30 minutes per unit, requires a Level 3 expert, and takes that cart above the eligibility threshold. It is never added automatically. The upgraded scope and cost are saved; removing it or switching to customer products recalculates eligibility. This is a quality-check service charge, not a fee for the revisit.

Validation: `node tests/care.test.cjs` covers price reconciliation, savings/restoration/reload, repair approval, threshold boundaries, upgrades/removal and IST claim deadlines across a year boundary. Browser checks passed for the upgrade popup, product savings, customized salon pricing, pre-payment deadline updates, expert assignment, saved booking pricing, and the mobile cart with no horizontal overflow. No browser console errors were observed. All care policies, prices and claims are prototype terms, not official Urban Company guarantees.
