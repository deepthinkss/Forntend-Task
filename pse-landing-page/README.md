# Premier Schools Exhibition Landing Page

A responsive and accessible landing page for the Premier Schools Exhibition. The project showcases participating schools, exhibition highlights, and an enquiry form in a modern one-page experience built with semantic HTML, CSS, and vanilla JavaScript.

## Features

- Responsive layout for desktop, tablet, and mobile
- Accessible UI with keyboard navigation and ARIA support
- Interactive hero slider and carousel sections
- Participating schools marquee animation
- Enquiry form with validation
- No build tools or external dependencies required

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript

## Project Structure

```text
pse-landing-page/
├── index.html
├── assets/
│   ├── css/
│   ├── js/
│   └── images/
├── README.md
├── PROJECT-SUMMARY.md
└── DELIVERABLES.md
```

## Getting Started

1. Clone or download this project.
2. Open the folder in your browser.
3. For the best experience, run a simple local server:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Customization

- Update page content directly in index.html.
- Adjust colors and spacing in assets/css/variables.css.
- Replace images in assets/images/ as needed.

## Notes

This project is designed as a static landing page, so it can be hosted on any simple web server or deployed to GitHub Pages, Netlify, or Vercel.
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
