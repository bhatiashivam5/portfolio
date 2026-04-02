# Shivam Bhatia - Portfolio Website

A modern, responsive portfolio website built with Next.js 15, TypeScript, and Tailwind CSS. Features smooth animations, dark mode support, and a clean, professional design.

## 🚀 Features

- **Modern Design**: Clean and professional UI with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Dark Mode**: Built-in dark/light theme toggle with system preference detection
- **Performance**: Optimized for speed with Next.js 15 App Router
- **TypeScript**: Full type safety throughout the application
- **Animations**: Smooth animations powered by Framer Motion
- **SEO Optimized**: Proper meta tags and structured data for better search visibility
- **Accessible**: Built with accessibility best practices in mind

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: Radix UI primitives with custom styling
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/shivam-bhatia/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the portfolio.

## 🎨 Customization

### Personal Information
Update the personal information in the following files:
- `src/components/sections/hero-section.tsx` - Name, title, description
- `src/components/sections/about-section.tsx` - About me content
- `src/components/sections/contact-section.tsx` - Contact information
- `src/app/layout.tsx` - Meta tags and SEO information

### Skills & Technologies
Modify your skills and technologies in:
- `src/components/sections/skills-section.tsx`

### Projects
Update your projects in:
- `src/components/sections/projects-section.tsx`

### Experience
Add your work experience in:
- `src/components/sections/experience-section.tsx`

### Colors & Theming
Customize the color scheme in:
- `src/app/globals.css` - CSS custom properties for colors
- `tailwind.config.js` - Tailwind color configuration

### Resume
Replace the placeholder resume file:
- Add your resume PDF to the `public` folder as `Shivam_Bhatia_Resume.pdf`

## 📁 Project Structure

```
src/
├── app/                    # Next.js 15 App Router
│   ├── globals.css        # Global styles and CSS variables
│   ├── layout.tsx         # Root layout component
│   └── page.tsx          # Home page
├── components/
│   ├── sections/          # Page sections
│   │   ├── hero-section.tsx
│   │   ├── about-section.tsx
│   │   ├── skills-section.tsx
│   │   ├── projects-section.tsx
│   │   ├── experience-section.tsx
│   │   └── contact-section.tsx
│   ├── ui/               # Reusable UI components
│   │   ├── avatar.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── switch.tsx
│   │   └── textarea.tsx
│   ├── footer.tsx        # Footer component
│   └── navbar.tsx        # Navigation component
├── hooks/
│   └── use-theme.tsx     # Theme management hook
└── lib/
    └── utils.ts          # Utility functions
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with one click

### Netlify
1. Build the project: `npm run build`
2. Upload the `out` folder to [Netlify](https://netlify.com)

### Other Platforms
The portfolio can be deployed to any platform that supports static sites or Node.js applications.

## 📱 Responsive Design

The portfolio is fully responsive and tested on:
- **Mobile**: 375px and up
- **Tablet**: 768px and up
- **Desktop**: 1024px and up
- **Large Desktop**: 1440px and up

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Color contrast compliance
- Screen reader friendly

## 🔧 Performance Optimizations

- Next.js 15 App Router for optimal performance
- Image optimization with Next.js Image component
- Font optimization with next/font
- Efficient bundle splitting
- CSS optimization with Tailwind CSS

## 📊 SEO Features

- Structured data markup
- Open Graph tags
- Twitter Card tags
- Sitemap generation
- Meta tags optimization

## 🤝 Contributing

If you find any bugs or have suggestions for improvements, feel free to open an issue or submit a pull request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

- **Email**: shivam.bhatia@example.com
- **LinkedIn**: [linkedin.com/in/shivam-bhatia](https://linkedin.com/in/shivam-bhatia)
- **GitHub**: [github.com/shivam-bhatia](https://github.com/shivam-bhatia)

---

Built with ❤️ by Shivam Bhatia# portfolio
