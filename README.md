# Nana Kwafo Ammonoh Isaiah — Portfolio

Personal portfolio for **Nana Kwafo Ammonoh Isaiah**, Software Developer & IT Professional in Accra, Ghana. It pairs practical software and IT experience with a cosmic visual system built on React, Vite, Three.js/GLSL, GSAP and Lenis.

The visual experience includes the raymarched black-hole hero, animated starfield, 3D orbit mode, smooth scroll transitions, interactive skills carousel, journey visualizer and accessible project case-study modals.

## Content and assets

Personal details, contact links, education, internship and featured project records are centralized in [`src/data/portfolio.js`](src/data/portfolio.js). Update that file to edit the portfolio content. The contact form recipient also lives in `CONTACT_EMAIL` for the server-side Worker; the Resend API key must remain a secret.

The reference profile photo is `public/profile.jpeg`. MinistryFlow and SENTINEL X dashboard screenshots are in `src/assets/`; their captions identify sample or simulated dashboard data. Add project-specific screenshots and verified links to the appropriate records before publishing them.

## Featured projects

- **StockPilot GH** — smart inventory and business management system; under development.
- **UPSA Connect** — academic collaboration and supervisor tracking project; completion status to confirm.
- **Kick N Wash Studios** — sneaker care and laundry services website; status to confirm.
- **ANE Foods** — corporate website and product catalogue; status to confirm.
- **Seasyn9 Bistro** — restaurant website with digital menu and ordering workflow; status to confirm.
- **MinistryFlow** — church and ministry management platform; completion status to confirm.
- **SENTINEL X** — functional development prototype for security operations.

Project screenshots and case-study details are shown in the project modal. No customer metrics or testimonials are used.

## Education and experience

- **University of Professional Studies, Accra (UPSA)** — BSc Information Technology Management; expected graduation 2027.
- **Manaz Technologies and Solutions** — IT Intern, 30 June–21 August 2026. Main project: `manaztech.com` redevelopment.

## Contact

- Email: [nanakwafoammonoh@gmail.com](mailto:nanakwafoammonoh@gmail.com)
- GitHub: [qwerhku999](https://github.com/qwerhku999)
- WhatsApp: [0241829149](https://wa.me/233241829149)
- LinkedIn: not configured in the source portfolio.

## Development

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

## Build and lint

```bash
npm run build
npm run lint
```

The project uses Vite with the Cloudflare integration. `npm run preview` runs the Worker locally and `npm run deploy` deploys it through Wrangler.

## Contact form configuration

Set these server-side values for email delivery:

- `CONTACT_EMAIL` — initialized to the contact address above; change it in `.env` locally and in Cloudflare Worker variables for production.
- `RESEND_API_KEY` — a Resend secret. Use `npm run secret:resend` to configure it in Cloudflare.

Copy `.env.example` to `.env` for local development. Never commit a real API key.

## License and attribution

The repository's existing [`LICENSE`](LICENSE) is retained. Keep applicable third-party license and attribution notices with redistributed code and assets.
