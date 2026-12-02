# StayBooking — Prototype C

Version 0.1.0 · Map-first accommodation discovery for P2 (Frontend).

A standalone React + TypeScript + Vite prototype based on the supplied Stitch Concept C designs and Serene Stay System. It is an alternative to the existing list-first StayBooking application, not a replacement backend.

## Run locally

Install Node.js 24 LTS. From the repository root:

```sh
npm ci
npm start
```

Open http://localhost:5174. For a phone on the same trusted Wi-Fi, open `http://<computer-LAN-IP>:5174` and allow the port through the local firewall if necessary. No database, Docker, credentials or API keys are needed. Do not expose the development server publicly.

## Six views

Home / map search → map and list results → accommodation details → booking form → confirmation → my bookings. Search by Kyoto or district, select dates and guests, filter by maximum price, sort, select map price markers, inspect total price, confirm a simulated booking and cancel it. Bookings persist in browser localStorage; reset them from My bookings between test sessions. Hash navigation supports static hosting and browser back/forward. Search state resets on full reload.

## P2 test scenario

Use the same synthetic destination, dates, occupancy, accommodation prices and tasks in A and C. The initial C dataset uses Kyoto and USD to match the supplied visual reference; adapt `src/model.ts` and the illustrative map labels if A uses a different dataset. Start with two guests and five nights. Select a stay, identify its district and total price, complete the simulated booking, and locate it in My bookings. Use fictional guest details only; names and email addresses are not saved. Record real participant observations separately. Record the tested commit with `git rev-parse HEAD` and tag it, e.g. `p2-c-v0.1.0`.

## Checks

```sh
npm run lint
npm test
npm run build
```

GitHub Actions runs the same checks. Build output is `dist/`. To host on GitHub Pages, publish that output using a Pages deployment workflow or another static host; uploading source alone does not publish the site.

## Scope and limitations

- Four fictional listings, illustrative district map (not a navigation service), clickable price markers and basic zoom. No live map provider or availability service.
- Local simulated bookings, no authentication, real payment, email, host messaging or real personal data.
- Images are crops from the supplied Stitch mockups, not verified property photographs. UI uses the supplied palette with system font fallback. No external runtime image or font dependencies.
- Responsive layouts, labelled inputs, keyboard-operable controls and visible focus are implemented; formal accessibility and user testing remain to be performed.
- AI-assisted implementation must be disclosed and independently reviewed before submission. No user test results are included.
