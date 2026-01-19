# Dailivio - Premium Frozen Grated Coconut Website

A modern, responsive marketing website for Dailivio, a premium frozen grated coconut product brand.

## 📋 Project Overview

This is a single-page website with multiple sections designed to showcase the Dailivio brand, products, and services. The website is built with vanilla HTML, CSS, and JavaScript with a focus on performance, accessibility, and user experience.

## 🎨 Design Features

### Color Palette
- **Primary Green**: #2D5A3D (Deep forest green)
- **Secondary Brown**: #8B6F47 (Golden brown)
- **Accent**: #D4A574 (Warm tan)
- **Light**: #F5F1E8 (Cream)
- **White**: #FFFFFF
- **Dark**: #2C2C2C

### Typography
- **Headings**: Playfair Display (Serif) - Premium, elegant feel
- **Body Text**: Lato (Sans-serif) - Clean, readable

### Design Elements
- Soft shadows and rounded corners
- Gradient backgrounds with organic feel
- Floating animations for product images
- Smooth transitions and hover effects
- Tropical leaf decorations

## 📂 Project Structure

```
dailivio/
├── index.html          # Main HTML file with all sections
├── styles.css          # Complete stylesheet with responsive design
├── script.js           # JavaScript functionality and interactivity
├── assets/
│   └── images/         # Directory for product images (add your images here)
└── README.md           # This file
```

## 🔧 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code recommended)
- Optional: A local server (for production testing)

### Installation

1. **Clone or download the project**
   ```bash
   cd dailivio
   ```

2. **Open in browser**
   - Simply double-click `index.html` to open in your default browser
   - Or right-click and select "Open with" > your preferred browser

3. **For development**
   - Open the folder in VS Code or your code editor
   - Use VS Code's Live Server extension for live reload:
     - Install "Live Server" extension
     - Right-click `index.html` → "Open with Live Server"

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🧩 Website Sections

### 1. Header / Navigation
- Sticky header that stays on top during scroll
- Logo and navigation menu
- Mobile hamburger menu for small screens
- Active link highlighting

### 2. Hero Section
- Main headline: "Naturally Fresh. Purely Coconut."
- Product description
- Call-to-action buttons (Shop Now, Contact Us)
- Product image placeholder
- Decorative leaf animation

### 3. Why Dailivio
- Three feature cards highlighting brand benefits:
  - No Preservatives
  - No Artificial Flavour
  - Hygienic Processing
- Hover animations on cards

### 4. Product Section
- Product details for Dailivio Grated Coconut – 500g
- Bullet points with key features
- Size selector (200g, 500g, 1kg)
- Product image placeholder
- Shop Now button

### 5. Who We Are
- Brand story and philosophy
- Emphasis on fresh sourcing and minimal processing
- Lifestyle imagery placeholder
- Brand highlights

### 6. How to Use
- Three-step guide:
  1. Thaw required quantity
  2. Use directly in cooking
  3. Reseal & refrigerate
- Quality assurance benefits
- Step icons for visual appeal

### 7. B2B Supply
- Bulk orders section for commercial clients
- Target customers (Hotels, Restaurants, Cloud Kitchens, Caterers)
- Benefits list (Consistent quality, Bulk packing, etc.)
- Call-to-action button

### 8. Contact Section
- Contact form with validation
- Contact information
- Social media links
- Professional styling

### 9. Footer
- Brand logo and description
- Quick links
- Contact details
- Social media links
- Copyright information

## ⚙️ JavaScript Features

### Mobile Menu
- Toggle mobile menu on small screens
- Close on link click or outside click
- Escape key to close

### Form Validation
- Real-time validation
- Email format checking
- Required field validation
- Success/error messages

### Smooth Scrolling
- Internal link navigation
- Smooth scroll to sections
- Adjusted offset for sticky header

### Header Sticky Behavior
- Sticky header on scroll
- Shadow effect on scroll
- Mobile menu support

### Animations
- Intersection Observer for element animations
- Floating animation for product images
- Smooth transitions throughout

### Keyboard Navigation
- Ctrl+H to jump to Home
- Ctrl+P to jump to Product
- Ctrl+A to jump to About
- Escape to close mobile menu

## 🎯 Customization Guide

### Changing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --color-primary: #2D5A3D;           /* Change primary color here */
    --color-secondary: #8B6F47;         /* Change secondary color here */
    /* ... other colors ... */
}
```

### Adding Product Images
1. Place images in `assets/images/` folder
2. Replace image placeholders in HTML:
   ```html
   <!-- Change this: -->
   <div class="image-placeholder product-hero-image">
       <span>Dailivio Product Pack Image</span>
   </div>

   <!-- To this: -->
   <img src="assets/images/product.jpg" alt="Dailivio Product Pack" class="product-image">
   ```

### Updating Contact Information
Edit the contact section in `index.html`:
```html
<a href="mailto:hello@dailivio.com">hello@dailivio.com</a>
<a href="tel:+919876543210">+91 9876 543 210</a>
<p>123 Coconut Lane, Tropical City, TC 56789, India</p>
```

### Adding Google Analytics
In `script.js`, uncomment and configure:
```javascript
if (window.gtag) {
    gtag('event', eventName, eventData);
}
```

## 🔐 Form Submission

Currently, the form shows a success message but doesn't submit data to a server. To enable form submission:

1. **Backend Option**: Create a backend endpoint and update form submission in `script.js`
2. **Third-party Service**: Use services like:
   - Formspree
   - EmailJS
   - Firebase Functions
   - Netlify Forms (if hosting on Netlify)

Example with Formspree:
```javascript
const formAction = 'https://formspree.io/f/YOUR_FORM_ID';
```

## 📊 SEO Optimization

The website includes:
- Semantic HTML structure
- Meta tags for description
- Proper heading hierarchy (H1, H2, H3)
- Image alt text placeholders
- Open Graph meta tags (ready to add)
- Schema markup (ready to add)

### To improve SEO further:
1. Add Open Graph meta tags
2. Add Schema.org structured data
3. Create XML sitemap
4. Add robots.txt
5. Optimize image alt text

## ♿ Accessibility Features

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast compliant
- Focus states on interactive elements
- Respects `prefers-reduced-motion` setting
- Form labels properly associated with inputs

## 📦 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Performance Optimization

- Minimal CSS and JavaScript
- CSS Grid and Flexbox for layout
- Lazy loading ready for images
- Optimized animations
- Reduced motion support

## 📝 Content Placeholders

The following placeholders should be replaced with actual content:

1. **Product Images**
   - Hero product image
   - Product detail image
   - About section lifestyle image
   - B2B section image

2. **Contact Information**
   - Email address
   - Phone number
   - Address
   - Social media links

3. **Brand Content**
   - Company description
   - Product benefits
   - Testimonials (if adding)

## 🔗 Additional Resources

### Fonts Used
- [Playfair Display](https://fonts.google.com/specimen/Playfair+Display)
- [Lato](https://fonts.google.com/specimen/Lato)

### Tools for Customization
- [Color Palette Generator](https://coolors.co)
- [Google Fonts](https://fonts.google.com)
- [SVG Icons](https://heroicons.com)
- [Gradient Generator](https://cssgradient.io)

## 💡 Future Enhancements

Potential features to add:
- Product shop with e-commerce functionality
- Blog section for recipes and tips
- Customer testimonials/reviews
- Newsletter signup
- Live chat support
- Localization for multiple languages
- PWA (Progressive Web App) features
- API integration for product inventory

## 📧 Support & Contact

For questions or support regarding this website:
- Email: hello@dailivio.com
- Phone: +91 9876 543 210
- Address: 123 Coconut Lane, Tropical City, TC 56789, India

## 📄 License

This website template is created for Dailivio. All content and design are proprietary.

## ✅ Checklist Before Launch

- [ ] Replace all image placeholders with actual product images
- [ ] Update contact information (email, phone, address)
- [ ] Configure form submission (backend or third-party service)
- [ ] Add company logo to assets
- [ ] Update social media links
- [ ] Test on multiple browsers
- [ ] Test on mobile devices
- [ ] Set up Google Analytics
- [ ] Add Open Graph meta tags for social sharing
- [ ] Configure custom domain
- [ ] Set up SSL certificate
- [ ] Create sitemap.xml
- [ ] Create robots.txt
- [ ] Test form submission
- [ ] Review accessibility (WCAG compliance)
- [ ] Optimize images for web
- [ ] Test page speed
- [ ] Set up redirects if migrating from old site

## 🎉 Version History

- **v1.0.0** (Initial Release)
  - Complete website with all sections
  - Fully responsive design
  - Mobile navigation
  - Form with validation
  - Smooth scrolling
  - Animations and transitions

---

**Created with ❤️ for Dailivio**

Premium Frozen Grated Coconut - Naturally Fresh. Purely Coconut.
