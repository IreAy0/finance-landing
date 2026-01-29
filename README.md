# finance-landing

A modern Nuxt 4 + Vue 3 + Nuxt UI + TailwindCSS web application for startup and business landing pages.

## Features

- Nuxt 4 (Vue 3) framework
- Nuxt UI for modern UI components
- TailwindCSS for utility-first styling
- GSAP for advanced animations (optional, see below)
- Responsive, mobile-first design
- DM Sans font for clean typography
- Modular, reusable components

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```sh
   git clone <repo-url>
   cd finance-landing
   ```
2. Install dependencies:
   ```sh
   npm install
   # or
   yarn install
   ```

### Development

Start the local development server:

```sh
npm run dev
# or
yarn dev
```

Visit `http://localhost:3000` in your browser.

### Build for Production

To generate a production build:

```sh
npm run build
# or
yarn build
```

To preview the production build:

```sh
npm run preview
# or
yarn preview
```

## Project Structure

```
finance-landing/
├── app/
│   ├── components/         # Vue components (sections, UI, icons)
│   ├── pages/              # Nuxt pages (routing)
│   ├── assets/             # Static assets (css, images, icons, video)
│   └── app.vue             # Main app shell
├── public/                 # Public static files
├── nuxt.config.ts          # Nuxt configuration
├── package.json            # Project metadata and scripts
├── tsconfig.json           # TypeScript configuration
└── ...
```

## Customization

- **Styling:** Edit `app/assets/css/main.css` or use Tailwind utility classes.
- **Fonts:** DM Sans is imported by default. Change in `main.css` if needed.
- **Components:** Add or modify components in `app/components/`.
- **UI Library:** Nuxt UI is used for modern, accessible UI components. See the [Nuxt UI documentation](https://ui.nuxt.com/) for usage.
- **Animations:** GSAP is included for advanced animations. See `app/composables/useScrollUpAnimation.ts` for reusable animation logic (if used).

## Scripts

- `dev` – Start development server
- `build` – Build for production
- `preview` – Preview production build

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License

This project is licensed under the MIT License. See the LICENSE file for details.
