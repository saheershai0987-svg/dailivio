# 🚀 Quick Start Guide - Dailivio Website

## ⚡ Get Started in 3 Steps

### Step 1: Open the Website
Simply double-click `index.html` or open it in your web browser. The website is ready to view immediately!

### Step 2: Customize Basic Information
Edit these sections in `config.js`:

```javascript
// Brand Information
brand: {
    name: 'dailivio',
    tagline: 'Premium Frozen Grated Coconut'
}

// Contact Information
contact: {
    email: 'hello@dailivio.com',
    phone: '+91 9876 543 210',
    address: '123 Coconut Lane, Tropical City, TC 56789, India'
}
```

### Step 3: Add Your Product Images
1. Place your images in the `assets/images/` folder
2. Update the image placeholders in `index.html`

---

## 📝 Essential Customizations

### 1. Update Contact Email & Phone
**File**: `index.html` (search for "Contact Information")

```html
<p><a href="mailto:hello@dailivio.com">hello@dailivio.com</a></p>
<p><a href="tel:+919876543210">+91 9876 543 210</a></p>
```

### 2. Add Company Logo
Place your logo in `assets/images/logo.png` and it will display in the header.

### 3. Change Brand Colors
**File**: `styles.css` (top of file)

```css
:root {
    --color-primary: #2D5A3D;        /* Your brand green */
    --color-secondary: #8B6F47;      /* Your brand brown */
    --color-accent: #D4A574;         /* Your accent color */
    --color-light: #F5F1E8;          /* Background cream */
}
```

### 4. Update Product Information
**File**: `index.html` - Search for "Dailivio Grated Coconut – 500g"

Replace content in:
- Product title
- Bullet points
- Size options
- Product image placeholder

### 5. Customize Form
**File**: `index.html` - Contact Form section

To enable actual form submission:
1. Use a service like Formspree, EmailJS, or create your own backend
2. Update `config.js`:
   ```javascript
   form: {
       submitEndpoint: 'https://your-endpoint.com/submit'
   }
   ```

---

## 📱 Testing Checklist

- [ ] Open on desktop browser (check layout)
- [ ] Open on tablet (check responsiveness)
- [ ] Open on mobile phone (check mobile menu)
- [ ] Test all navigation links
- [ ] Test form submission
- [ ] Check button colors (verify brand alignment)
- [ ] Test smooth scrolling
- [ ] Test mobile menu toggle
- [ ] Verify all text is readable

---

## 🎨 Color Reference

| Purpose | Color | Code |
|---------|-------|------|
| Primary (Buttons, Headings) | Green | #2D5A3D |
| Secondary (Accents) | Brown | #8B6F47 |
| Accent (Highlights) | Tan | #D4A574 |
| Background | Cream | #F5F1E8 |
| Text | Dark Gray | #3C3C3C |

---

## 📂 File Guide

| File | Purpose |
|------|---------|
| `index.html` | Main website content and structure |
| `styles.css` | All styling and responsive design |
| `script.js` | Interactive features (menu, form, etc.) |
| `config.js` | Easy customization of brand info |
| `assets/images/` | Folder for your product images |
| `README.md` | Full documentation |

---

## 🔧 Common Customizations

### Change Footer Copyright Year
**File**: `index.html` - Search for "2024"
```html
<p>&copy; 2024 Dailivio. All rights reserved.</p>
```

### Add Social Media Links
**File**: `index.html` - Search for "Follow Us"
```html
<a href="https://facebook.com/yourbrand">f</a>
<a href="https://instagram.com/yourbrand">📷</a>
<a href="https://twitter.com/yourbrand">𝕏</a>
```

### Update Section Headings
Look for these in `index.html`:
- "Why Dailivio?"
- "Who We Are"
- "How to Use"
- "Bulk Orders / B2B Supply"

### Modify Product Sizes
**File**: `index.html` - Search for "Size Options"
```html
<button class="size-btn" data-size="200g">200g</button>
<button class="size-btn active" data-size="500g">500g</button>
<button class="size-btn" data-size="1kg">1kg</button>
```

---

## 🌐 Deployment Options

### Option 1: GitHub Pages (Free)
1. Create GitHub repository
2. Upload project files
3. Enable GitHub Pages in settings
4. Your site will be live at `username.github.io/dailivio`

### Option 2: Netlify (Free with custom domain option)
1. Sign up at netlify.com
2. Drag and drop your folder
3. Site goes live instantly

### Option 3: Traditional Hosting
1. Upload files via FTP to your hosting provider
2. Point your domain to the server
3. Files should be in public_html folder

### Option 4: Local Development Server
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (with http-server)
npx http-server
```

---

## ❓ FAQ

**Q: Can I use this template for other products?**
A: Yes! Replace "Coconut" references with your product and update the content accordingly.

**Q: How do I make the form send emails?**
A: Use a service like Formspree (formspree.io) - it's free and easy to set up.

**Q: Can I add more sections?**
A: Absolutely! Copy an existing section, modify content, and add CSS for styling.

**Q: How do I optimize images for web?**
A: Use tools like:
- TinyPNG (for PNG/JPG compression)
- ImageOptim (Mac)
- PNGQuant (for PNG)

**Q: Is this SEO optimized?**
A: Partially. To fully optimize:
1. Add keywords to page titles
2. Write meta descriptions
3. Add Open Graph tags
4. Create sitemap.xml
5. Submit to Google Search Console

**Q: Can I add a shopping cart?**
A: Yes, you'd need to integrate with:
- Shopify
- WooCommerce
- Stripe
- Square
- PayPal

---

## 🆘 Troubleshooting

### Mobile Menu Not Working
- Clear browser cache (Ctrl+Shift+Delete)
- Check that `script.js` is loaded
- Verify browser console for errors (F12)

### Images Not Showing
- Check file path in `src` attribute
- Verify image file exists in `assets/images/`
- Check file permissions
- Try absolute paths

### Styling Not Applying
- Hard refresh browser (Ctrl+F5)
- Check `styles.css` is linked in HTML `<head>`
- Verify CSS file path is correct
- Check for CSS syntax errors

### Form Not Submitting
- Currently shows success message only
- Set up backend or use Formspree
- Check browser console for JavaScript errors
- Verify all required fields are filled

---

## 📞 Support

For questions or issues:
- Email: hello@dailivio.com
- Check README.md for detailed documentation
- Review config.js for configuration options

---

## ✨ Next Steps

1. **Immediate**: Update contact information and colors
2. **Short-term**: Add product images and set up form submission
3. **Medium-term**: Set up analytics and SEO optimization
4. **Long-term**: Add e-commerce functionality or blog section

---

**You're all set! Happy customizing! 🎉**
