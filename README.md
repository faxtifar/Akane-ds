# 🎌 Akane Discord Server Landing Page

Welcome to the official landing page for the **Akane Discord Server** — where anime lovers find their tribe.

## 🌟 Features

- **Modern Anime Aesthetic**: Sleek dark design with neon pink and cyan accents inspired by contemporary anime aesthetics
- **Glassmorphism UI**: Frosted glass effects with backdrop blur for a sophisticated, layered interface
- **Fully Responsive**: Beautiful, adaptive design that works seamlessly on desktop, tablet, and mobile devices
- **High Performance**: Built with React 19, Tailwind CSS 4, and optimized for fast loading
- **Smooth Animations**: Subtle, purposeful animations that enhance user experience without distraction
- **Community Focused**: Showcases the vibrant 1160+ member community with engaging sections

## 🎨 Design Philosophy

The site embodies a **Modern Anime Aesthetic with Glassmorphism** approach:

- **Dark Foundation**: Deep charcoal background for a mysterious, sophisticated feel
- **Neon Accents**: Vibrant magenta and cyan for visual pop and energy
- **Asymmetric Layouts**: Dynamic, offset compositions that avoid generic centered grids
- **Typography**: Space Grotesk for bold headlines, Inter for readable body text, JetBrains Mono for technical elements
- **Interactive Details**: Hover effects, glowing borders, and smooth transitions that reward user interaction

## 📱 Responsive Design

The site is optimized for all screen sizes with a mobile-first approach that ensures beautiful layouts from 320px to 4K displays.

## 🚀 Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Styling**: Tailwind CSS 4 with custom glassmorphism and glow effects
- **UI Components**: shadcn/ui with Radix UI primitives
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Routing**: Wouter (lightweight client-side routing)
- **Animations**: CSS keyframes with smooth easing

## 📂 Project Structure

```
akane-website/
├── client/
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── Header.tsx      # Navigation header with mobile menu
│   │   │   ├── Hero.tsx        # Hero section with character showcase
│   │   │   ├── Features.tsx    # Community features grid
│   │   │   ├── Community.tsx   # Community information section
│   │   │   ├── Roles.tsx       # Server roles display
│   │   │   └── Footer.tsx      # Footer with links and social
│   │   ├── pages/
│   │   │   ├── Home.tsx        # Main landing page
│   │   │   └── NotFound.tsx    # 404 page
│   │   ├── App.tsx             # Root component and routing
│   │   ├── index.css           # Global styles and theme
│   │   └── main.tsx            # React entry point
│   ├── public/                 # Static assets (favicon, etc.)
│   └── index.html              # HTML template
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## 🎯 Key Sections

1. **Header**: Fixed navigation with logo, menu links, and "Join Discord" CTA
2. **Hero**: Eye-catching welcome section with character artwork and community stats
3. **Features**: Six key benefits of joining the community
4. **Community**: Information about the server culture and what members get
5. **Roles**: Overview of different server roles and their purposes
6. **Footer**: Links, social media, and copyright information

## 🔧 Development

### Prerequisites

- Node.js 22+
- pnpm 10+

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

### Customization

#### Colors

Edit CSS variables in `client/src/index.css`:

```css
--primary: oklch(0.65 0.28 320);        /* Neon magenta */
--cyan: oklch(0.65 0.20 200);           /* Cyan accent */
--background: oklch(0.08 0.01 280);     /* Dark background */
```

#### Typography

Google Fonts are loaded in `client/index.html`:

- **Space Grotesk**: Headlines and bold text
- **Inter**: Body text and UI
- **JetBrains Mono**: Code and technical elements

#### Content

Update text content in component files:

- `Hero.tsx`: Main headline and description
- `Features.tsx`: Feature cards
- `Community.tsx`: Community information
- `Roles.tsx`: Server roles

## 📊 Performance

- Optimized images with WebP compression
- Lazy loading for off-screen content
- CSS-only animations (GPU-accelerated)
- Minimal JavaScript bundle
- Accessibility features (WCAG 2.1 AA)

## 🌐 Deployment

The site is built as a static frontend and can be deployed to any hosting service:

- **Manus Hosting** (built-in)
- **Vercel**
- **Netlify**
- **GitHub Pages**
- **Any static hosting service**

### Build Output

```bash
pnpm build
# Output: dist/ directory with static files
```

## 🎮 Interactive Elements

- **Navigation Links**: Smooth scroll to sections
- **Join Discord Button**: Opens Discord server invite
- **Hover Effects**: Cards lift and glow on hover
- **Mobile Menu**: Responsive hamburger menu
- **Animations**: Fade-in entrance, floating character, bouncing scroll indicator

## 🔐 Privacy & Security

- No tracking or analytics (except optional Umami)
- No data collection from users
- No external API calls
- Static site with no backend
- HTTPS by default on modern hosting

## 📝 License

This project is part of the Akane Discord Server community project.

## 🤝 Contributing

To contribute improvements to this landing page:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 💬 Community

Join the Akane Discord Server: [discord.gg/akane](https://discord.gg/akane)

---

**Made with ❤️ for the Akane anime community**
