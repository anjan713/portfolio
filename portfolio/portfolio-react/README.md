# Portfolio Website - Anjan Phani Raj Narla

A modern, animated portfolio website built with React, Vite, Radix UI, Framer Motion, and Tailwind CSS.

## Features

- 🎨 **Dual Theme Support** - Dark and Light themes with smooth transitions
- ✨ **Smooth Animations** - Framer Motion powered animations and transitions
- 📱 **Fully Responsive** - Works seamlessly on all devices
- 🎯 **Modern UI Components** - Built with Radix UI primitives
- ⚡ **Fast & Optimized** - Built with Vite for optimal performance
- 🚀 **GitHub Pages Ready** - Easy deployment to GitHub Pages

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: Radix UI
- **Icons**: Lucide React

## Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## Deploy to GitHub Pages

### Method 1: Manual Deployment

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Create a new repository** on GitHub (e.g., `your-username.github.io`)

3. **Navigate to dist folder and initialize git**:
   ```bash
   cd dist
   git init
   git add .
   git commit -m "Deploy portfolio"
   ```

4. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/your-username/your-username.github.io.git
   git branch -M main
   git push -u origin main
   ```

5. **Enable GitHub Pages**:
   - Go to repository settings
   - Navigate to "Pages"
   - Select "main" branch as source
   - Your site will be live at `https://your-username.github.io`

### Method 2: Using gh-pages Package

1. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add deploy scripts to package.json**:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Update vite.config.js** (already configured with `base: './'`)

4. **Deploy**:
   ```bash
   npm run deploy
   ```

## Project Structure

```
portfolio-react/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Customization

### Update Content

Edit the component files in `src/components/` to update:
- Personal information
- Work experience
- Projects
- Skills
- Education
- Contact details

### Change Colors

Edit `tailwind.config.js` to change the accent colors:
```javascript
colors: {
  accent: {
    primary: '#7c3aed',    // Change this
    secondary: '#9333ea',  // Change this
    hover: '#6d28d9',      // Change this
  },
}
```

### Modify Animations

Edit animation settings in component files using Framer Motion props:
- `initial` - Starting state
- `animate` - End state
- `transition` - Animation timing
- `whileHover` - Hover effects

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance

- Fast initial load with code splitting
- Optimized images and assets
- Lazy loading for animations
- Minimal bundle size

## License

Free to use for your own portfolio!

## Contact

- **Email**: anjan.us2023@gmail.com
- **LinkedIn**: [linkedin.com/in/anjan-narla](https://linkedin.com/in/anjan-narla)
- **GitHub**: [github.com/anjan713](https://github.com/anjan713)