## Agentic AI Caller

AI-native calling agents that qualify leads, negotiate pricing, and capture payments for any industry. This Next.js application ships a marketing and sales enablement experience tailored for agencies and operators who resell voice automation solutions.

### ✨ Highlights

- Rich hero sequence with live call demo and differentiated value props
- Industry-specific playbooks, testimonial cards, and integration showcase
- Interactive ROI simulator with adjustable volume, conversion, and payment inputs
- Reseller-focused pricing table with billing cadence toggle
- Lead capture form wired to a serverless API endpoint with validation via Zod
- Dynamic Open Graph image generation for social sharing

### 🛠️ Tech Stack

- [Next.js App Router](https://nextjs.org/docs/app)
- [TypeScript](https://www.typescriptlang.org/) & [Tailwind CSS](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) iconography
- Edge runtime API route for partner inquiries

### 🚀 Local Development

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to explore the experience. Edits to components under `src/app` and `src/components` will hot reload automatically.

### 📦 Production Build

```bash
npm run lint
npm run build
npm start
```

The production server runs on port 3000 by default. These commands are used by the deployment pipeline before pushing to Vercel.

### 📬 Contact Endpoint

Partner inquiries post to `/api/contact`, validating payloads with Zod and simulating downstream enrichment. Replace the mocked integration in `src/app/api/contact/route.ts` with your CRM or ticketing workflow.

### 🖼️ Open Graph Image

The branded Open Graph card is generated via `src/app/opengraph-image.tsx`. Update the component to reflect your latest messaging or visual identity without shipping static assets.

### 📄 License

This project is distributed under the MIT license. You are free to modify, extend, and deploy it for your own clients and business units.
