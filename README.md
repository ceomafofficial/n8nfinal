# n8nera — #1 n8n Automation & AI Agency

n8nera is a premium automation agency specializing in high-performance n8n workflow architecture, AI voice agents, and business process optimization. This repository contains the source code for our programmatic SEO-optimized website, serving 8,500+ dynamic local and service-based pages.

## 🚀 Technical Highlights

- **Next.js 15+ (App Router)**: Optimized for Speed & SEO.
- **Programmatic SEO (PSEO)**: Scales across 8,500+ pages with dynamic metadata and schema.
- **AEO/AI Ready**: Speakable schemas, `llms.txt`, and FAQ JSON-LD on every page.
- **Grade-A Security**: Robust CSP, HSTS, and XSS protection via `vercel.json`.
- **IndexNow Integration**: Automated search engine submission post-build.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Data**: CSV-driven dynamic content processing
- **Deployment**: Vercel

## 📦 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build (Static Export)

The project is configured for a static export to ensure maximum performance and SEO indexing compatibility.

```bash
npm run build
```

The output will be generated in the `/out` directory, which can be served by any static hosting provider (preferably Vercel).

## 📈 SEO & Indexing

To maintain our 100/100 SEO score, the following scripts run automatically during the build process:

- **Sitemap Generation**: `scripts/generate_sitemap.mjs`
- **IndexNow Submission**: `scripts/indexnow.mjs`

## 🔒 Security

We follow enterprise security standards. Security headers are configured in `vercel.json` and `firebase.json` to ensure a consistent security posture across environments.

## 📄 License

Proprietary — All Rights Reserved.
