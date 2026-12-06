# Havenly - Real Estate Landing Page

A responsive real estate landing page built with React, TypeScript, Vite, and Bootstrap 5.3.

Repository: https://github.com/Perfectfavour/real-estate-landing-page

## Tech Stack

- React 19 & TypeScript
- Vite 8
- Bootstrap 5.3 & Bootstrap Icons
- Inter (Google Fonts)

## Implemented Sections & Features

- **Navigation Bar (`NavBar.tsx`)**: Floating frosted-glass pill navigation with active section state, mobile collapse toggle, search icon that scrolls to and focuses the property search input, and a **Contact Our Agent** CTA button.
- **Hero & Property Search (`Hero.tsx`, `PropertySearchBar.tsx`)**: Full-width architectural hero banner with a 4-field property search bar (`Looking For`, `Price`, `Location`, `Property Type`).
- **Commitment Section (`CommitmentSection.tsx`)**: Company stats (`10+`, `4,3K+`, `100+`), interactive 3-thumbnail photo switcher, and overview cards.
- **Partner Logos (`PartnerLogos.tsx`)**: Full-width continuous scrolling brand marquee featuring PayPal, Atlassian, Shopify, Amazon, Vodafone, Mailchimp, Gumroad, Allianz, FedEx, Mercedes-Benz, Google, and Bank of America.
- **Expert Solutions (`SolutionsSlider.tsx`)**: Full-width concrete backdrop with overhanging horizontal solution cards and prev/next navigation arrows.
- **Signature Developments (`SignatureDevelopments.tsx`)**: 6-card responsive property grid with square-footage badges, unit availability indicator, property metadata, pricing, and **Book a Call** buttons scrolling to `#contact`.
- **Home Projects (`HomeProjects.tsx`)**: Asymmetric two-column showcase for Skyline Luxury Condominiums, Tech Hub Office Space, and Green Valley Eco Homes.
- **Client Testimonials (`TestimonialsCarousel.tsx`)**: Fixed-height testimonial carousel with indicator tabs and prev/next controls.
- **Blog (`BlogSection.tsx`)**: 3-column article grid with publication dates and detail links.
- **Contact & Footer (`ContactSection.tsx`, `Footer.tsx`, `BackToTop.tsx`)**: Full-width interior backdrop with inquiry form, dark footer with dynamic year and developer link, and a floating return-to-top button.

## Project Structure

```text
public/
  favicon.svg
  images/
src/
  components/
    BackToTop.tsx
    BlogSection.tsx
    Button.tsx
    CommitmentSection.tsx
    ContactSection.tsx
    Footer.tsx
    Hero.tsx
    HomeProjects.tsx
    NavBar.tsx
    PartnerLogos.tsx
    PropertySearchBar.tsx
    SignatureDevelopments.tsx
    SolutionsSlider.tsx
    TestimonialsCarousel.tsx
  App.tsx
  index.css
  main.tsx
```

## Getting Started

```bash
npm install
npm run dev
```

### Scripts

- `npm run dev` - Start the local Vite development server
- `npm run build` - Type-check and build for production
- `npm run lint` - Run ESLint across the project
- `npm run preview` - Preview the production build locally

## Author

Developed by [Perfect Favour](https://github.com/Perfectfavour/real-estate-landing-page).
