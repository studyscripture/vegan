# Portfolio Website

A sleek, SpaceX-inspired dark portfolio website built with React, TypeScript, and Tailwind CSS.

![Portfolio Preview](./public/hero-bg.jpg)

## Features

- 🚀 SpaceX-inspired dark theme with bold typography
- ✨ Smooth scroll animations powered by GSAP
- 📱 Fully responsive design
- 🎨 Modern React + TypeScript + Vite stack
- ⚡ Fast performance with optimized assets

## Sections

- **Hero** — Full-screen introduction with cinematic background
- **About** — Biography with animated stats and profile image
- **Journey** — Interactive timeline showcasing career milestones
- **Expertise** — Skills grid with floating card animations
- **Contact** — Sleek contact form with terminal-style inputs

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

## Deploy to GitHub Pages

### Option 1: Automatic Deployment (Recommended)

This repository includes a GitHub Actions workflow for automatic deployment.

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click **Settings** → **Pages**
   - Under **Source**, select **GitHub Actions**
   - The workflow will automatically deploy your site

3. **Your site will be live at:**
   ```
   https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
   ```

### Option 2: Manual Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. The `dist` folder contains the static files ready for deployment

3. Upload the contents of the `dist` folder to your GitHub Pages branch

## Customization

### Update Personal Information

Edit these files to customize the content:

- `src/sections/Hero.tsx` — Name, tagline, and hero image
- `src/sections/About.tsx` — Bio text, stats, and profile image
- `src/sections/Journey.tsx` — Timeline milestones
- `src/sections/Expertise.tsx` — Skills and descriptions
- `src/sections/Contact.tsx` — Contact information

### Update Images

Replace images in the `public` folder:
- `hero-bg.jpg` — Hero background image
- `profile.jpg` — Profile photo

### Custom Domain (Optional)

1. Add a `CNAME` file in the `public` folder with your domain:
   ```
   www.yourdomain.com
   ```

2. Configure DNS settings with your domain provider

3. Update `vite.config.ts`:
   ```ts
   base: './',
   ```

## Project Structure

```
├── public/              # Static assets
│   ├── hero-bg.jpg
│   └── profile.jpg
├── src/
│   ├── components/      # Reusable components
│   │   └── Navigation.tsx
│   ├── sections/        # Page sections
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Journey.tsx
│   │   ├── Expertise.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .github/workflows/   # GitHub Actions
│   └── deploy.yml
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Technologies

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [GSAP](https://greensock.com/gsap/)
- [Lucide Icons](https://lucide.dev/)

## License

MIT License — feel free to use this template for your own portfolio!
