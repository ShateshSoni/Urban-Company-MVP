# Urban Company MVP — Trust, Transparency & Service Bundles

A graduation-project prototype inspired by Urban Company's website and mobile service catalogue. It preserves the supplied category layout and booking experience, then explores improvements to professional trust, task clarity, pricing, repeat visits and customer support.

**48 service routes · 178 service cards · 16 sample professionals · Netlify-ready · No dependencies**

[Open the hosted prototype](https://urban-company-mvp-sonis.dotingepoch16.chatgpt.site/) · [Netlify deployment guide](docs/NETLIFY.md) · [Original proposal table](docs/proposal-reference.png)

> This is an independent educational prototype, not an official Urban Company product. Bookings, payments, refunds, professionals and support handoffs are demonstrations. The hosted preview may require its owner's access; deploy your own copy on Netlify for an independent URL.

## What this project changes

The reference interface is retained for the homepage, service categories, Salon & Spa preference screens and service listings. The added experiences focus on the problems identified in the project proposal: unclear scope, unexpected charges, unreliable assignment and support without ownership.

The table below maps the **user-supplied proposal** to what is actually implemented. It is not a claim that the current official Urban Company product lacks these features, or a verified comparison of competitors' policies. The original image repeats S5 and S8; suffixes below distinguish those rows.

| Proposal ID | User-identified problem | What this prototype adds | Status |
| --- | --- | --- | --- |
| S1 | Last-minute professional cancellation | Profiles show cancellation records; demo customer cancellation releases all reserved slots. Provider-triggered rescheduling and a real refund within 4–5 working days are not implemented. | Future provider-cancellation/refund workflow |
| S2 | No timely replacement after cancellation | The proposed two-hour replacement guarantee is documented as a future experiment; no operational guarantee is claimed. | Planned |
| S3 | Difficulty trusting or choosing a professional | Assigned professional cards, recent reviews, 90-day cancellation history, five favourites, available slots and multiple earned badges. | Interactive demo |
| S4 | Disputes over what work is included or extra | Detailed inclusions, exclusions and preparation under every service; Customize on every cart line; task assistant and explicit effort-based add-ons. | Interactive demo |
| S5a | Difficulty reporting misconduct | Report misconduct directly from a booking; create a linked ticket and send it to the human-review queue. | Interactive demo |
| S5b | Complex work assigned without visible qualifications | Training records, skill levels, a Top-rated Expert ribbon, and specialist matching that excludes underqualified professionals. | Interactive demo |
| S6 | Missed tasks or poor work after an expensive booking | Optional ₹0 premium revisit cover above ₹5,000; deadline before payment; ₹599 quality-check upgrade near the threshold; local revisit request. | Interactive demo |
| S7 | Unexpected parts/labour costs or extra-work charges | Separate labour and product amounts, a saved task/price approval, inspection-quote notes and free-workmanship-correction policy on every service. | Interactive demo; no real charging |
| S8a | Expensive products, cosmetics or replacement parts | Use my own product for eligible services; product allowance removed while labour stays unchanged; product choice saved in the booking. | Interactive demo |
| S8b | Multiple booking, visit and convenience charges | Combine services within one category or across categories, repeat tasks at different times, confirm one booking ID, and show ₹0 additional visiting/convenience fees. | Interactive demo |
| S9 | Unfair cancellation charges | Customer cancellation is recorded and releases appointments. Provider cancellation attribution, contact/arrival evidence and disputed-fee adjudication remain future work. | Partial / planned |
| S10 | Unhelpful bot and loss of complaint history | Unique ticket IDs, guided answers, automatic fallback to human support, same-ticket grievance escalation, full message history and reopen flow. | Interactive demo; no live agents |

![Project problem-to-solution proposal table](docs/proposal-reference.png)

## Explore the prototype

### Service catalogue and customization

- All 48 visible service routes have populated pages, including 178 cards across available tiers and 11 option pickers.
- Category windows, Salon/Spa tier selection and bathroom/kitchen catalogue layouts follow the supplied screenshots.
- Every service has an agreed task list, exclusions, preparation instructions and an estimated duration. Complete kitchen cleaning explicitly covers the sink, drainboard, taps, splash area and accessible empty area below the sink.
- Every cart line can be customized with predefined extra tasks. The task assistant matches supported phrases, recognises included tasks and declines to silently price unknown work.
- Add-on prices use extra minutes × skill rate + listed consumables; labour is rounded up to ₹5. Demo hourly rates are ₹240, ₹360 and ₹480 for trained, skilled and expert work.
- The assistant is **rules-based**, not connected to a live AI model. No API key is required.

### Service combinations and multiple visits

Select **Create a combination** from a service card or open **Dashboard → Build a service combination**. Choose tasks under the same category—such as Electrician, Plumbers and Carpenter—or mix categories.

In the cart, **Repeat at another time** creates a separate line for another visit. At checkout, choose **One shared time** or **Separate visit times**. Services with the same date/time are grouped into a visit; each assigned specialist's full task duration is reserved. Other scheduled bookings and the remaining visits are considered when checking availability.

The result is one booking ID, one address, a consolidated price and a visit-by-visit schedule. Electrical and plumbing/carpentry work receive appropriately matched specialists. Repeated tasks can retain separate dates and times. Cancelling the parent demo booking releases all its visit reservations.

Additional visiting fees and convenience fees are **₹0 in this prototype**, including separate visit times. This does not invent a saving against an official fee schedule. An explicitly selected inspection service remains a priced task; it is not silently removed or advertised as free.

### Professional trust

- Sixteen fictional professionals with locally bundled sample portraits, reviews, experience, qualifications and cancellation records.
- Badges: Zero Cancellation, Highest Satisfaction, Always On Time, Service Expert and Customer Favourite. Selecting a badge explains its criteria and filters related reviews.
- Save up to five favourites and inspect available slots for the next 30 days.
- A Top-rated Expert ribbon requires Level 3 skills, a rating of at least 4.9 and 100+ reviews.
- Confirmation assigns professionals and displays them in both the confirmation window and the booking page. Complex work requires a qualified expert. Availability avoids overlapping assignments and honours eligible explicit preferences.

### Price transparency and premium care

Cart, checkout, booking cards and booking details show labour separately from parts/products/consumables. Catalogue totals stay unchanged until the customer selects an add-on, an upgrade or their own products. Base allocations are illustrative prototype calculations, not official invoices.

**Use my own product** removes the relevant bundled product allowance and eligible personal-care add-on cosmetics without reducing labour. Repair customers can indicate that they will provide compatible parts; replacement parts that have not been quoted are not charged up front. Suitability is checked before use, and any new purchase requires approval.

Every service includes this policy:

> After inspection, your professional will quote parts/products and labour separately. Any extra work or charge requires your approval before work starts. Workmanship errors will be corrected at no cost to you.

Confirmed totals **strictly above ₹5,000** qualify for optional premium revisit cover at ₹0. A cart from ₹4,500 through ₹5,000 offers a **₹599-per-unit quality check**: 30 extra minutes with a Level 3 expert for the final task check and finishing adjustments. It is never added automatically. Removing the upgrade or supplying products recalculates eligibility.

Premium cover includes one revisit for missed agreed tasks or poor work. It excludes new work, extra products, replacement parts and product defects. The deadline is **11:59 pm IST seven calendar days after the scheduled service date**; for a multi-visit bundle it follows the **final scheduled visit** and requests open after that visit. The deadline is shown before payment and saved in the booking. All bookings retain free correction of workmanship errors independently of premium eligibility.

### Dashboard and accountable support

The profile icon opens **Dashboard, Bookings, Help & support and Favourite professionals**. The dashboard shows upcoming bookings, saved professionals and open support tickets.

Help allows direct ticket creation, or a complaint can start from a specific booking. Each ticket receives a random, collision-checked ID such as `UC-TKT-20261213-HW86` and retains its linked booking, topic, timestamps, conversation and status history.

The assistant gives defined guidance about price breakdowns and revisit policies. Unsupported or unresolved requests transfer to the human-support queue. Refund requests and professional-conduct reports go directly to human review. Customers can escalate the **same ticket** to a grievance officer, mark it resolved, or reply to reopen it. Reopening an escalated ticket preserves its officer queue.

Human-support and grievance names are fictional demo assignments. No real employee receives messages, and no refund is approved or paid by this prototype.

## Run locally

Install Node.js 22 or newer. No dependency installation or API credentials are required.

```sh
git clone https://github.com/ShateshSoni/Urban-Company-MVP.git
cd Urban-Company-MVP
npm start
```

Open `http://127.0.0.1:5174`.

```sh
npm test       # Syntax and behaviour checks
npm run build # Same validation; dist/ is already the deployable build
```

## Deploy on Netlify

Import this repository into Netlify. The included `netlify.toml` defines:

| Setting | Value |
| --- | --- |
| Branch | `main` |
| Base directory | Repository root |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node version | `22` |
| Secrets / environment variables | None required |

See the [step-by-step deployment guide](docs/NETLIFY.md). For manual deployment, validate the project and upload the `dist` folder. URL-fragment routing supports refresh without a custom rewrite.

## Project structure

```text
dist/
  index.html                  Website entry point
  app.js, subsections.js       Homepage, catalogue, service routes and cart
  reference-data.js            Screenshot-based catalogue and categories
  catalog-complete.js          Remaining catalogue, tiers and variants
  scope-data.js, customize.js  Task scopes, add-ons and qualifications
  professionals-data.js       Sample professionals and assignment rules
  professionals.js            Profiles, favourites and booking views
  care-data.js, care.js        Pricing, own products and premium revisit
  bundle-data.js, bundles.js   Service combinations and visit scheduling
  support-data.js, support.js  Dashboard, tickets, chat and escalation
  *.css                       Responsive UI styles
  assets/                     Bundled catalogue images and sample portraits
tests/                        Catalogue, pricing, scheduling and support checks
scripts/                      Dependency-free preview server and test runner
docs/                         Netlify guide and supplied proposal table
netlify.toml                  Netlify build and publish settings
package.json                  Local preview, test and build commands
```

## Validation

`npm test` runs JavaScript syntax checks and five behaviour suites covering:

- Catalogue routes, variants, reference prices and bundled asset files.
- Professional matching, skills, badges, favourite limits and appointment conflicts.
- Detailed scopes, included-task protection and customization pricing.
- Labour/product reconciliation, customer-product savings, premium thresholds, deadline boundaries and claim eligibility.
- Service combinations, separate/repeated visits, parent cancellation, unique tickets, bot fallback, human/grievance escalation and reopening.

Browser checks cover profile navigation, combination selection, three visits under one booking, repeated tasks, confirmation, linked ticket creation, human/grievance escalation with the same ID, refresh persistence and mobile layouts.

## Prototype limits and next steps

Data uses **localStorage on one browser and one domain**. There is no login, shared database, server-authoritative availability, live AI, payment gateway, refund engine, real support team or professional dispatch. Changing devices/domains or clearing browser data does not preserve records. The prototype is suitable for usability testing and a graduation presentation, not live service operations.

Production work would require authentication, durable customer/booking/ticket storage, server-side pricing and reservation validation, payment/refund integrations, real staff queues, notification delivery and audited cancellation evidence. The S1, S2 and remaining S9 proposals above are future work.

## Reference material and attribution

The interface and catalogue were recreated from the user-supplied Urban Company screenshots, mobile reference PDF and recordings. Urban Company names, logos and reference imagery belong to their respective owners; this project does not claim affiliation or rights to those assets. The proposal image is included as supplied for project documentation, and its competitor examples have not been independently validated here.

Sample portraits came from [Random User Generator](https://randomuser.me/documentation) for UI demonstration. Profile names, qualifications, ratings, reviews, cancellations and support staff are fictional, and these portraits do not identify actual Urban Company employees. The locally bundled portrait IDs are men/32, men/11, women/44, women/68, women/65, women/49, men/46, men/75, men/52, men/60, men/22, men/57, men/34, men/64, men/81 and women/47.
