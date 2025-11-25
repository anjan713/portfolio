# Portfolio Website - Anjan Phani Raj Narla

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. Features both dark and light themes.

## Features

- 🎨 Dual theme support (Dark & Light)
- 📱 Fully responsive design
- 🚀 Smooth scrolling and animations
- 💼 Professional sections: About, Experience, Projects, Skills, Education, Contact
- 🎯 Icon-based design using Lucide Icons
- ⚡ Fast loading with no framework dependencies
- 🌐 Ready for GitHub Pages deployment

## Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables for theming
- **JavaScript (Vanilla)** - No framework dependencies
- **Lucide Icons** - Beautiful icon library (loaded via CDN)

## Deployment to GitHub Pages

1. Create a new repository on GitHub (e.g., `your-username.github.io`)

2. Clone the repository:
   ```bash
   git clone https://github.com/your-username/your-username.github.io.git
   cd your-username.github.io
   ```

3. Copy all portfolio files to the repository:
   ```bash
   cp -r /path/to/portfolio/* .
   ```

4. Commit and push:
   ```bash
   git add .
   git commit -m "Initial portfolio commit"
   git push origin main
   ```

5. Enable GitHub Pages:
   - Go to your repository settings
   - Navigate to "Pages" section
   - Select "main" branch as source
   - Click "Save"

6. Your site will be live at: `https://your-username.github.io`

## Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --accent-primary: #7c3aed;  /* Change primary accent color */
    --accent-secondary: #9333ea; /* Change secondary accent color */
    /* ... other variables */
}
```

### Content
Edit `index.html` to update:
- Personal information
- Work experience
- Projects
- Skills
- Education
- Contact details

### Theme
The default theme is set to dark. To change the default, edit `script.js`:
```javascript
const currentTheme = localStorage.getItem('theme') || 'light'; // Change 'dark' to 'light'
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance

- No external dependencies except Lucide Icons CDN
- Optimized CSS with minimal animations
- Lazy loading for animations using Intersection Observer
- Small file sizes for fast loading

## License

Feel free to use this template for your own portfolio!

## Contact

For questions or suggestions, reach out to:
- Email: anjan.us2023@gmail.com
- LinkedIn: [linkedin.com/in/anjan-narla](https://linkedin.com/in/anjan-narla)
- GitHub: [github.com/anjan713](https://github.com/anjan713)