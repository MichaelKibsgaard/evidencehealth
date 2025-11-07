# Nourish Signup Flow

A Next.js application with TypeScript for the Nourish signup flow. This project features a beautiful, responsive landing page and multi-step question flow with a clean, modern design.

## Project Structure

```
├── app/
│   ├── 1/                     # Question page (/1 route)
│   │   └── page.tsx
│   ├── other-pages/           # Other pages folder
│   │   ├── meal-plan/         # Meal plan pages (to be added)
│   │   └── checkout/          # Checkout pages (to be added)
│   ├── globals.css            # Global styles with Tailwind
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Homepage (landing page)
├── components/                # Reusable UI components
│   ├── BackButton.tsx         # Navigation back button
│   ├── ContinueButton.tsx     # Primary action button
│   ├── NourishLogo.tsx        # Nourish brand logo
│   └── ProgressBar.tsx        # Progress indicator
├── public/
│   └── images/                # Static images
└── ...config files
```

## Features

- **Homepage**: Beautiful landing page with hero section and call-to-action
- **Question Flow**: Dynamic question pages starting with `/1`
- **Responsive Design**: Mobile-first responsive design using Tailwind CSS
- **TypeScript**: Full TypeScript support for type safety

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Pages

- `/` - Landing page with "Let's go" button
- `/1` - First question page (Birth sex selection)
- More question pages can be added as `/2`, `/3`, etc.

## Styling

The project uses Tailwind CSS with custom color schemes matching the Nourish brand:
- Orange: `#F26533` (primary)
- Custom neutral shades
- Custom font families (tobias and mediumbold)

## Adding More Questions

To add more question pages:
1. Create a new folder in `app/` with the question number (e.g., `app/2/`)
2. Add a `page.tsx` file following the pattern in `app/1/page.tsx`
3. Update the navigation in the previous question's submit handler

## Other Pages

- Meal plan pages go in `app/other-pages/meal-plan/`
- Checkout pages go in `app/other-pages/checkout/`

