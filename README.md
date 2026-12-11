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
