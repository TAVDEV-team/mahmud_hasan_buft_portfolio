# Mahmud Hasan BUFT Portfolio

A professional portfolio website for **Md Mahmud Hasan Bhuiyan**, an Apparel Merchandising & Management student at BGMEA University of Fashion & Technology (BUFT).

The site presents his education, factory fieldwork, leadership experience, entrepreneurial ventures, academic work, technical skills, and contact information in a responsive portfolio.

**Live site:** https://www.mahmud-hasan-bhuiyan.com

## Features

- Responsive single-page portfolio homepage
- Sticky desktop and mobile navigation
- Professional introduction and career focus
- Factory and industrial fieldwork overview
- Leadership, awards, and campus involvement
- Entrepreneurial journey
- Featured academic product-development project
- Dedicated works overview and project case-study pages
- Dedicated entrepreneurial case-study pages
- Skills and education section
- Email, WhatsApp, and LinkedIn contact links
- SEO metadata and XML sitemap
- Dark visual theme with red accent colors

## Tech Stack

- [Next.js 15](https://nextjs.org/) with the App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- Next.js Image Optimization
- Google Fonts: Cormorant Garamond and Plus Jakarta Sans

## Pages

| Route | Description |
| --- | --- |
| `/` | Main portfolio homepage |
| `/works` | Portfolio works overview |
| `/works/untamed-roots` | Detailed Untamed Roots product-development case study |
| `/entrepreneurship/offshore-clothing` | Offshore Clothing venture case study |
| `/entrepreneurship/mobile-devices-parts` | Mobile devices and replacement-parts venture case study |
| `/entrepreneurship/manporl-fc` | Custom football jersey production case study |
| `/robots.txt` | Crawling rules and sitemap discovery |
| `/sitemap.xml` | Automatically generated XML sitemap |

## Homepage Sections

- **Navbar** - Site navigation and mobile menu
- **Hero** - Professional introduction and primary actions
- **About** - Profile summary and education
- **Industrial Fieldwork** - Factory visits and merchandising observations
- **Leadership** - Awards and campus roles
- **Entrepreneurial Journey** - Fashion, mobile, and apparel ventures
- **Works** - Featured Untamed Roots project
- **Capabilities** - Merchandising, soft skills, education, and tools
- **Contact** - Email, WhatsApp, and LinkedIn
- **Footer** - Copyright and developer attribution

## Featured Project: Untamed Roots

Untamed Roots is a 24-page high-fashion cosplay collection developed for BUFT course **AMM02123203**.

The case study covers:

- Rainforest-inspired trend and theme research
- Pantone color direction
- Target customer analysis
- Digital croquis and design development
- Flat sketching
- Fabric and garment specifications
- Measurements and technical details
- Final photoshoot presentation

## Project Structure

```text
app/
  layout.tsx                 # Root layout, fonts, metadata, global styles
  page.tsx                   # Portfolio homepage
  globals.css                # Tailwind imports and global theme
  sitemap.ts                 # Sitemap configuration
  works/
    page.tsx                 # Works overview
    untamed-roots/
      page.tsx               # Untamed Roots case study

components/
  About.tsx
  Contact.tsx
  Entrepreneurship.tsx
  Fieldwork.tsx
  Footer.tsx
  Hero.tsx
  Leadership.tsx
  Navbar.tsx
  Skills.tsx
  Works.tsx
  data.ts                    # Portfolio content and contact details
  ui.tsx                     # Shared layout and presentation helpers

public/
  img/                       # Profile, award, factory, and portfolio images
  projects/
    untamed_roots/           # Untamed Roots screenshots
```

## Getting Started

### Prerequisites

- Node.js 18.18 or newer
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open http://localhost:3000 in a browser.

If port 3000 is already in use, Next.js will select another available local port.

### Production Build

```bash
npm run build
npm run start
```

The production build creates and serves the optimized application.

## Content Updates

Most portfolio information is stored in [components/data.ts](components/data.ts), including:

- Email address
- Phone and WhatsApp link
- LinkedIn profile
- Navigation labels
- Factory fieldwork entries
- Awards and leadership roles
- Skills and education

Homepage section composition is managed in [app/page.tsx](app/page.tsx).

## Contact

- **Email:** mahmud35999@gmail.com
- **Phone / WhatsApp:** +880 1619-080590
- **LinkedIn:** https://www.linkedin.com/in/mahmud-hasan-746901454/

## Deployment

The project is configured for deployment on Vercel:

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. Use the standard Next.js build settings.
4. Build command: `npm run build`
5. Deploy the main branch.
