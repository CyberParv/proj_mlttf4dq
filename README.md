# Aurevon

> Curated Elegance, Delivered Worldwide

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white) ![shadcn/ui](https://img.shields.io/badge/shadcn/ui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)

---

## About

Discover premium curated products for home, fashion, tech, and beauty. Free worldwide shipping on orders over $75. Shop the Aurevon collection today.

## Features

- Fully responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- SEO optimized with meta tags
- Hero section with call-to-action
- Customer testimonials

## Tech Stack

| Technology | Description |
|-----------|-------------|
| Next.js | React framework with App Router & SSR |
| React | UI component library |
| TypeScript | Type-safe JavaScript |
| Tailwind CSS | Utility-first CSS framework |
| shadcn/ui | Accessible UI components |

## Pages

- **Home** (`/`) — hero, category-grid, product-grid, features, product-carousel, testimonials, newsletter, social-feed
- **Shop** (`/shop`) — page-header, product-listing
- **Category** (`/category/[slug]`) — category-header, product-grid
- **Product Detail** (`/product/[slug]`) — product-detail, tabs, product-carousel
- **Shopping Cart** (`/cart`) — page-header, cart, product-carousel
- **About** (`/about`) — hero, content-split, features, stats
- **Contact** (`/contact`) — page-header, contact-split
- **FAQ** (`/faq`) — page-header, accordion

## Project Structure

```
├── .env.example
├── _build_errors/
│   └── parse-errors.txt
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components.json
├── components/
│   ├── ContactForm.tsx
│   ├── FooterMultiColumn.tsx
│   ├── HeroImage.tsx
│   ├── Navbar.tsx
│   └── ui/
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       └── textarea.tsx
├── lib/
│   ├── types.ts
│   └── utils.ts
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Primary | ![#1B2838](https://via.placeholder.com/15/1B2838/000000?text=+) | `#1B2838` |
| Secondary | ![#C5A572](https://via.placeholder.com/15/C5A572/000000?text=+) | `#C5A572` |
| Accent | ![#8FA98B](https://via.placeholder.com/15/8FA98B/000000?text=+) | `#8FA98B` |
| Background | ![#FAF9F6](https://via.placeholder.com/15/FAF9F6/000000?text=+) | `#FAF9F6` |

## Typography

- **Headings:** DM Serif Display
- **Body:** Nunito

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/CyberParv/proj_mlttf4dq.git

# Navigate to the project
cd proj_mlttf4dq

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Deployment

The easiest way to deploy is with [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/CyberParv/proj_mlttf4dq)

Alternatively, you can build for production:

```bash
npm run build
npm run start
```

## License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/CyberParv">Codex Studio</a>
</p>
