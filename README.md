# 🚀 Paluvadi Surya - Portfolio

A modern, interactive portfolio website showcasing my journey from Chemical Engineering to Data Science, built with cutting-edge web technologies.

## ✨ Features

### 🎨 Design & UX
- **Dynamic Theme Switching** - Light/Dark mode with smooth transitions
- **Interactive Animations** - Powered by Framer Motion for fluid, engaging experiences
- **Responsive Design** - Optimized for all devices from mobile to desktop
- **Confetti Celebrations** - Interactive heart button with custom confetti particles
- **Dynamic Backgrounds** - Randomized science-themed backgrounds (Neural Networks, DNA, Orbital paths, etc.)

### 📱 Sections

#### Hero Section
- Animated introduction with profile image
- Company badge with hover effects
- Interactive heart button with confetti burst
- Build stack showcase (Cursor, Claude, Linear, Vercel)
- Smooth scroll indicators

#### Backstory
- Quick stats cards with hover animations
- Two-column narrative layout
- Featured work showcase (Aira - SQL Generation Framework)
- Tool integration highlights

#### Journey Timeline
- Interactive timeline with alternating layout
- Company logos and role progression
- Expandable cards with descriptions and insights
- Visual indicators for promotions and current role
- CV download link

#### Shipping Section
- Product showcase with status badges (Live, Building, Coming Soon)
- Category filtering
- Hover effects and animations
- Direct links to live projects

#### Blog Section
- Featured and regular posts
- Category-based organization
- Coming soon indicators
- Reading time estimates

#### Footer
- Social media links (LinkedIn, GitHub, Twitter, Substack)
- Email contact
- Smooth scroll-to-top functionality

## 🛠️ Tech Stack

### Core
- **[Next.js 16](https://nextjs.org/)** - React framework with App Router
- **[React 19](https://react.dev/)** - Latest React with concurrent features
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe development

### Styling
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Framer Motion](https://www.framer.com/motion/)** - Production-ready animation library
- **Custom Design System** - Consistent spacing, typography, and color tokens

### UI Components
- **[Lucide React](https://lucide.dev/)** - Beautiful, consistent icons
- **[next-themes](https://github.com/pacocoursey/next-themes)** - Perfect dark mode implementation
- **Custom Components** - Reusable, animated UI elements

### Typography
- **[Outfit](https://fonts.google.com/specimen/Outfit)** - Modern, geometric sans-serif font

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/paluvadisurya/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Run development server**
   ```bash
   pnpm dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
# Create optimized production build
pnpm build

# Start production server
pnpm start
```

## 📁 Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with theme provider
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles and CSS variables
├── components/            # React components
│   ├── hero.tsx          # Hero section with animations
│   ├── backstory.tsx     # About/backstory section
│   ├── chapters.tsx      # Timeline/journey section
│   ├── shipping.tsx      # Products showcase
│   ├── blog.tsx          # Blog posts section
│   ├── footer.tsx        # Footer with social links
│   ├── navbar.tsx        # Navigation bar
│   ├── theme-provider.tsx # Theme context provider
│   └── back-to-top.tsx   # Scroll to top button
├── lib/                   # Utilities and data
│   └── data.ts           # Portfolio content data
├── public/                # Static assets
│   ├── profile.png       # Profile image
│   └── *.svg             # Company logos
└── package.json          # Dependencies and scripts
```

## 🎨 Customization

### Update Content
Edit `lib/data.ts` to customize:
- Timeline/work experience
- Projects and builds
- Blog posts
- Social links

### Modify Theme
Update `app/globals.css` for:
- Color schemes
- Typography scales
- Spacing system
- Animation timings

### Add Components
Create new components in `components/` following the existing patterns:
- Use Framer Motion for animations
- Implement responsive design
- Support dark/light themes
- Add TypeScript types

## 🌐 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms
The project works on any platform supporting Next.js:
- Netlify
- Cloudflare Pages
- AWS Amplify
- Self-hosted

## 📊 Performance

- **Lighthouse Score**: 95+ across all metrics
- **First Contentful Paint**: < 1s
- **Time to Interactive**: < 2s
- **Optimized Images**: Next.js Image component
- **Code Splitting**: Automatic route-based splitting

## 🤝 Contributing

This is a personal portfolio, but feel free to:
- Report bugs
- Suggest improvements
- Fork for your own use
- Star if you find it useful!

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 📧 Contact

- **Email**: paluvadisurya@gmail.com
- **LinkedIn**: [linkedin.com/in/paluvadisurya](https://linkedin.com/in/paluvadisurya)
- **GitHub**: [github.com/paluvadisurya](https://github.com/paluvadisurya)
- **Twitter**: [twitter.com/paluvadisurya](https://twitter.com/paluvadisurya)
- **Substack**: [paluvadisurya.substack.com](https://paluvadisurya.substack.com)

---

**Built with ❤️ using AI tools (Cursor + Claude) and modern web technologies**
