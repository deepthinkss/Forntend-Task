# Premier Schools Exhibition (PSE) Landing Page

A production-ready, responsive landing page for Premier Schools Exhibition built with semantic HTML5, CSS3, and vanilla JavaScript.

## Features

- ✨ **Semantic HTML5** - Proper markup with ARIA labels and landmarks
- 🎨 **Modern CSS3** - BEM naming conventions, CSS variables, responsive design
- 🚀 **Vanilla JavaScript** - No dependencies, modular architecture
- ♿ **WCAG 2.2 AA Compliant** - Full accessibility support
- 📱 **Fully Responsive** - Desktop, tablet, and mobile optimized
- 🌐 **Cross-Browser Support** - Chrome, Firefox, Safari, Edge (latest 2 versions)
- 🎭 **Component-Based** - Modular, reusable components
- ⚡ **Performance Optimized** - Lazy loading, minimal JavaScript, optimized assets

## Components

### 1. Hero Section
- Dual-axis slider with auto-play
- Previous/Next navigation buttons
- Pagination dots
- Swipe support on touch devices
- Pause on hover/focus
- Fully keyboard accessible

### 2. Trust Section
- Four trust metrics with icons
- Hover effects and animations
- Responsive grid layout

### 3. Participating Schools Marquee
- Infinite continuous scrolling marquee
- Alternating row directions (left-to-right and right-to-left)
- Pause on hover and keyboard focus
- Smooth looping animation
- Respects prefers-reduced-motion

### 4. Choose the School
- Desktop: 4-column grid layout
- Mobile: Touch-enabled carousel
- Swipe gestures support
- Pagination dots
- Accessible controls

### 5. Exhibition Highlights
- Multi-item carousel
- 3 items per row (desktop), 2 (tablet), 1 (mobile)
- Auto-play with pause on hover
- Keyboard navigation
- Full ARIA support

### 6. Enquiry Form
- Real-time validation
- Accessible error messaging
- Touch-friendly inputs
- ARIA labels and descriptions

## Project Structure

```
pse-landing-page/
├── index.html
├── assets/
│   ├── css/
│   │   ├── reset.css              # Browser reset styles
│   │   ├── variables.css          # CSS custom properties
│   │   ├── typography.css         # Font and text styles
│   │   ├── layout.css             # Global layout and utilities
│   │   ├── hero.css               # Hero section styles
│   │   ├── trust-section.css      # Trust metrics styles
│   │   ├── schools-marquee.css    # Marquee carousel styles
│   │   ├── choose-school.css      # School cards styles
│   │   ├── highlights-carousel.css # Highlights carousel styles
│   │   ├── footer.css             # Footer styles
│   │   └── responsive.css         # Responsive design utilities
│   ├── js/
│   │   ├── utilities.js           # Utility functions
│   │   ├── form-validation.js     # Form validation module
│   │   ├── hero-slider.js         # Hero slider component
│   │   ├── marquee.js             # Marquee carousel component
│   │   ├── choose-school.js       # Choose school component
│   │   ├── highlights-carousel.js # Highlights carousel component
│   │   ├── accessibility.js       # Accessibility features
│   │   └── main.js                # Main initialization
│   └── images/
│       ├── pse-logo.svg
│       ├── hero-slide-*.jpg
│       ├── school-logo-*.png
│       ├── school-card-*.jpg
│       └── highlight-*.jpg
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Web server (for local development)
- No build tools or dependencies required!

### Installation

1. Clone or download the repository:
```bash
git clone https://github.com/your-repo/pse-landing-page.git
cd pse-landing-page
```

2. Start a local web server:

**Using Python 3:**
```bash
python -m http.server 8000
```

**Using Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Using Node.js (http-server):**
```bash
npx http-server
```

**Using PHP:**
```bash
php -S localhost:8000
```

3. Open your browser and navigate to:
```
http://localhost:8000
```

## Development

### File Organization

- **CSS**: Organized by component using BEM naming convention
- **JavaScript**: Modular scripts with IIFE pattern
- **Images**: Organized in `assets/images/` directory

### CSS Variables

All colors, spacing, and typography values are defined in `assets/css/variables.css`:

```css
:root {
    --color-primary: #1a0a3d;
    --color-secondary: #d4a574;
    --spacing-lg: 1.5rem;
    /* ... more variables ... */
}
```

### JavaScript Modules

Each component has its own module:

- `Utils` - Common utility functions
- `FormValidator` - Form validation logic
- `HeroSlider` - Hero section slider
- `Marquee` - Marquee carousel
- `ChooseSchool` - School cards (grid/carousel)
- `HighlightsCarousel` - Highlights carousel
- `Accessibility` - WCAG 2.2 AA features

## Accessibility Features

### WCAG 2.2 AA Compliance

- ✅ Semantic HTML landmarks (`<header>`, `<main>`, `<footer>`)
- ✅ Skip-to-content link
- ✅ Proper heading hierarchy
- ✅ Keyboard navigation for all interactive elements
- ✅ Screen reader support with ARIA labels
- ✅ Visible focus indicators
- ✅ Color contrast ratios meet standards
- ✅ Respects `prefers-reduced-motion`
- ✅ Live regions for dynamic content
- ✅ Form validation messages with ARIA

### Keyboard Navigation

- **Tab**: Navigate through interactive elements
- **Shift + Tab**: Navigate backwards
- **Enter/Space**: Activate buttons and links
- **Arrow Keys**: Navigate sliders and carousels
- **Escape**: Close modals (if any)

## Responsive Design

### Breakpoints

- **Mobile**: 0px - 639px
- **Tablet**: 640px - 1023px
- **Desktop**: 1024px+

### Testing Responsive Design

Use browser DevTools to test:
1. Open DevTools (F12)
2. Toggle Device Toolbar (Ctrl+Shift+M / Cmd+Shift+M)
3. Test different device sizes

## Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ iOS Safari 12+
- ✅ Android Chrome 90+

## Performance Optimization

### Implemented Optimizations

- **Lazy Loading**: Images load on demand
- **Minimal JavaScript**: No frameworks or heavy libraries
- **CSS Variables**: Reduced redundancy
- **Semantic HTML**: Better SEO and accessibility
- **No inline styles**: All CSS in external files
- **Debouncing/Throttling**: Event handlers optimized

### Performance Checklist

- [ ] Test with Google Lighthouse
- [ ] Check Core Web Vitals
- [ ] Verify image optimization
- [ ] Test network throttling
- [ ] Check bundle size

## Validation

### W3C HTML Validation

Validate at [W3C Markup Validation Service](https://validator.w3.org/):
1. Upload `index.html`
2. Fix any errors
3. Document results

### W3C CSS Validation

Validate at [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/):
1. Upload CSS files
2. Fix any errors
3. Document results

### Accessibility Testing

Use [axe DevTools](https://www.deque.com/axe/devtools/):
1. Open DevTools
2. Run axe scan
3. Fix any violations
4. Target WCAG 2.2 AA

## Form Submission

The enquiry form sends data to `/api/enquiry` endpoint. Update the endpoint in `assets/js/main.js`:

```javascript
fetch('/api/enquiry', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(formData)
})
```

## Image Requirements

Replace placeholder images in `assets/images/`:

### Hero Slider Images
- `hero-slide-1.jpg` - 1200x500px
- `hero-slide-2.jpg` - 1200x500px
- `hero-slide-3.jpg` - 1200x500px
- `hero-slide-4.jpg` - 1200x500px

### School Logos
- `school-logo-1.png` to `school-logo-12.png` - 180x80px (recommended)

### School Cards
- `school-card-1.jpg` to `school-card-8.jpg` - 600x450px

### Highlight Cards
- `highlight-1.jpg` to `highlight-6.jpg` - 800x450px

### Logo
- `pse-logo.svg` - SVG format recommended

## Customization

### Change Colors

Edit `assets/css/variables.css`:

```css
:root {
    --color-primary: #1a0a3d;      /* Dark blue */
    --color-secondary: #d4a574;    /* Beige */
    --color-accent: #6366f1;       /* Indigo */
}
```

### Change Fonts

Update in `assets/css/variables.css`:

```css
:root {
    --font-primary: 'Your Font', sans-serif;
    --font-secondary: 'Your Font', serif;
}
```

### Modify Spacing

All spacing is controlled by CSS variables:

```css
--spacing-xs: 0.25rem;
--spacing-sm: 0.5rem;
--spacing-md: 1rem;
--spacing-lg: 1.5rem;
/* ... etc ... */
```

## Troubleshooting

### Images Not Loading
- Ensure image files are in `assets/images/` directory
- Check image filenames match HTML src attributes
- Verify file permissions

### JavaScript Not Working
- Check browser console for errors (F12)
- Ensure scripts load in correct order
- Verify defer attribute on script tags

### Form Not Submitting
- Check endpoint URL in `assets/js/main.js`
- Verify CORS headers if using different domain
- Check browser console for errors

### Styling Issues
- Clear browser cache (Ctrl+Shift+Delete)
- Check CSS file paths
- Verify CSS variable definitions

## Deployment

### Deploy to Production

1. Optimize images:
```bash
# Using ImageOptim or similar tool
# Compress all images in assets/images/
```

2. Minify CSS and JavaScript (optional):
```bash
# Use tools like Terser, cssnano, etc.
```

3. Upload to web hosting:
```bash
# FTP, SFTP, or git push to hosting provider
```

4. Configure web server:
   - Enable gzip compression
   - Set proper cache headers
   - Configure HTTPS

5. Test on production:
   - Verify all functionality
   - Run Lighthouse audit
   - Test on real devices

## Performance Metrics Target

- **Lighthouse Score**: 90+
- **Largest Contentful Paint (LCP)**: < 2.5s
- **First Input Delay (FID)**: < 100ms
- **Cumulative Layout Shift (CLS)**: < 0.1

## License

MIT License - see LICENSE file for details

## Support

For issues, questions, or suggestions:
1. Check existing documentation
2. Review the code comments
3. Test with browser DevTools
4. Check browser console for errors

## Contributing

To contribute:
1. Follow existing code style
2. Test across all browsers
3. Ensure accessibility compliance
4. Update documentation

## Version History

### v1.0.0 (Initial Release)
- Complete landing page implementation
- All components functional
- WCAG 2.2 AA compliant
- Fully responsive design
- Cross-browser support

---

**Built with ❤️ using semantic HTML5, CSS3, and vanilla JavaScript**

For more information, visit the project repository or contact the development team.
