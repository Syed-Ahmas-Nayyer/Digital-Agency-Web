# NexRank Website

Premium digital agency website built with Next.js, TypeScript, and Tailwind CSS.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Setup

Copy `.env.example` to `.env.local` and add values:

- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
- `NEXT_PUBLIC_CALENDLY_URL` (Calendly embed URL)
- `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` (Google Maps embed URL)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` (country code + number, no plus sign)

## Quality Checks

```bash
npm run lint
npm run build
```

## Deployment

Deploy on Vercel. After deploy, re-check:

- Contact form (EmailJS)
- Calendly embed
- Google map embed
- Metadata previews (OpenGraph/Twitter)
