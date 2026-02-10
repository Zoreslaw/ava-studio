# AVA Studio

A modern, interactive landing page for AVA Studio — an AI-first development agency specializing in intelligent digital products.

![AVA Studio](https://img.shields.io/badge/AVA-Studio-f97316?style=for-the-badge)

## ✨ Features

- **Modern Design** — Clean, professional aesthetic with smooth animations
- **3D Elements** — Interactive Three.js spheres and particles in hero section
- **Framer Motion** — Smooth page transitions and scroll animations
- **Responsive** — Fully optimized for all devices
- **Dark Theme** — Sophisticated dark color scheme with accent colors
- **Interactive UI** — Hover effects, magnetic buttons, cursor glow

## 🛠 Tech Stack

- **React 18** — UI library
- **TypeScript** — Type safety
- **Vite** — Build tool and dev server
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Animations
- **Three.js + React Three Fiber** — 3D graphics
- **React Three Drei** — Three.js helpers

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/ava-studio.git

# Navigate to project directory
cd ava-studio

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
ava-studio/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── images/          # Team photos
│   ├── components/
│   │   ├── Navbar.tsx       # Navigation with scroll progress
│   │   ├── Hero.tsx         # Hero section with 3D scene
│   │   ├── Services.tsx     # Services grid
│   │   ├── Projects.tsx     # Project showcase
│   │   ├── Team.tsx         # Team members
│   │   ├── Contact.tsx      # Contact form
│   │   └── Footer.tsx       # Footer with links
│   ├── hooks/
│   │   └── useAnimations.ts # Custom animation hooks
│   ├── styles/
│   │   └── globals.css      # Global styles + Tailwind
│   ├── App.tsx              # Main app component
│   └── main.tsx             # Entry point
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to modify the color scheme:

```js
colors: {
  'ava': {
    500: '#f97316',  // Primary accent
    // ...
  },
  'dark': {
    900: '#0f172a',  // Background
    // ...
  }
}
```

### Team Members

Edit the `team` array in `src/components/Team.tsx` to update team info.

### Projects

Edit the `projects` array in `src/components/Projects.tsx` to add/modify projects.

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## ⚡ Performance

- Lazy loading for images
- Optimized animations with `will-change`
- Code splitting by route
- Intersection Observer for scroll animations

## 📄 License

MIT License — feel free to use for your own projects!

---

Built with ❤️ by [AVA Studio](https://ava.studio)
