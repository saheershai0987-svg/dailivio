# 🌐 Deployment Guide - Dailivio Website

## Pre-Deployment Checklist

### Content & Branding
- [ ] Updated company name and contact information
- [ ] Added product images to `assets/images/`
- [ ] Updated brand colors in `styles.css` (if needed)
- [ ] Updated all placeholder content with real text
- [ ] Verified logo is in place
- [ ] Updated social media links

### Functionality
- [ ] Tested mobile menu on mobile device
- [ ] Tested form validation (invalid inputs)
- [ ] Tested form submission
- [ ] Tested all navigation links
- [ ] Tested size selector functionality
- [ ] Tested smooth scrolling on mobile and desktop
- [ ] Verified responsive design (desktop, tablet, mobile)

### Performance & Security
- [ ] Optimized all images for web
- [ ] Minified CSS and JavaScript (optional, for production)
- [ ] Removed development comments
- [ ] Tested page load speed
- [ ] Set up HTTPS certificate
- [ ] Tested on multiple browsers

### SEO
- [ ] Added meta description
- [ ] Verified page title
- [ ] Added Open Graph tags
- [ ] Created sitemap.xml
- [ ] Created robots.txt
- [ ] Verified all links are working

---

## Quick Deployment Methods

### Method 1: Netlify (Recommended - Easiest)

**Steps:**
1. Sign up at [netlify.com](https://netlify.com)
2. Drag and drop your `dailivio` folder
3. Your site goes live immediately!
4. Get a free URL or connect custom domain

**Advantages:**
- No configuration needed
- Free SSL certificate
- Automatic deployments from Git
- Amazing customer support

**Free Tier Includes:**
- Unlimited sites
- 300+ build minutes/month
- Free HTTPS
- Custom domain support

---

### Method 2: GitHub Pages (Free)

**Steps:**

1. **Create GitHub Repository**
   - Go to github.com
   - Click "New Repository"
   - Name it `dailivio`
   - Choose Public
   - Click "Create"

2. **Upload Files**
   - Click "Add files" → "Upload files"
   - Drag and drop your project files
   - Commit changes

3. **Enable GitHub Pages**
   - Go to Settings
   - Scroll to "GitHub Pages"
   - Select "main" branch
   - Save

4. **Access Your Site**
   - Visit `https://username.github.io/dailivio`

**Custom Domain:**
1. Buy domain (GoDaddy, Namecheap, etc.)
2. In GitHub repo settings → Pages
3. Enter custom domain
4. Update domain DNS settings to point to GitHub

---

### Method 3: Traditional Web Hosting (Bluehost, GoDaddy, etc.)

**General Steps:**

1. **Prepare Files**
   - Zip your `dailivio` folder
   - Ensure all file paths are correct

2. **Upload via File Manager**
   - Log into hosting control panel
   - Open File Manager
   - Navigate to `public_html` folder
   - Upload zipped file
   - Extract files

3. **Connect Domain**
   - In hosting control panel, point domain to your hosting
   - Wait for DNS propagation (24-48 hours)

4. **Verify**
   - Visit your domain to confirm site is live

**For FTP Upload:**
```
FTP Host: ftp.yourdomain.com
Username: Your FTP username
Password: Your FTP password
Path: public_html/ or www/
```

---

### Method 4: Vercel (Excellent for Static Sites)

**Steps:**

1. Push your code to GitHub
2. Sign up at [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Vercel auto-deploys on push
5. Get automatic SSL and CDN

**Features:**
- Blazing fast (CDN)
- Automatic previews
- Environment variables
- Custom domain support

---

## Advanced: Custom Domain Setup

### Connecting a Custom Domain

**For Netlify:**
1. In Netlify dashboard → Settings → Domain management
2. Add custom domain
3. Update DNS at your registrar

**DNS Records to Update:**
```
Type: CNAME or A Record
Host: www or @
Value: Provided by hosting service
TTL: 3600 or default
```

---

## SEO Setup for Deployment

### 1. Create `sitemap.xml`
Place in root directory:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>https://www.dailivio.com/</loc>
        <priority>1.0</priority>
        <changefreq>monthly</changefreq>
    </url>
    <url>
        <loc>https://www.dailivio.com/#product</loc>
        <priority>0.8</priority>
    </url>
    <url>
        <loc>https://www.dailivio.com/#b2b</loc>
        <priority>0.8</priority>
    </url>
</urlset>
```

### 2. Create `robots.txt`
Place in root directory:
```
User-agent: *
Allow: /

Sitemap: https://www.dailivio.com/sitemap.xml
```

### 3. Update Meta Tags in HTML
In `<head>`:
```html
<meta name="description" content="Dailivio - Premium Frozen Grated Coconut...">
<meta name="keywords" content="coconut, frozen, grated, premium, natural">

<!-- Open Graph for Social Sharing -->
<meta property="og:title" content="Dailivio - Premium Frozen Grated Coconut">
<meta property="og:description" content="...">
<meta property="og:image" content="https://dailivio.com/assets/images/og-image.jpg">
<meta property="og:url" content="https://dailivio.com">
```

### 4. Submit to Google Search Console
1. Go to [search.google.com/search-console](https://search.google.com/search-console)
2. Add your property (domain)
3. Verify ownership
4. Submit sitemap.xml
5. Monitor search performance

### 5. Submit to Bing Webmaster Tools
1. Go to [bing.com/webmasters](https://bing.com/webmasters)
2. Add site
3. Verify ownership
4. Submit sitemap

---

## Performance Optimization

### Image Optimization
Before uploading, compress images:
- Tools: TinyPNG, Compressor.io, ImageOptim
- Format: Use WebP for modern browsers, JPG/PNG fallback
- Size: Don't exceed 2MB per image
- Dimensions: Scale to actual display size

### Minification (Optional)
Use tools like:
- [CSS Minifier](https://cssminifier.com)
- [JS Minifier](https://jsminifier.com)
- PostCSS/Webpack (for advanced setup)

### Lazy Loading Images (Advanced)
```html
<img src="assets/images/product.jpg" loading="lazy" alt="Product">
```

### Enable Caching
For hosting providers:
- Set cache expiration for CSS/JS to 1 month
- Set cache for images to 3 months
- Static content: 1 year

---

## HTTPS & Security

### Automatic HTTPS
Most modern hosting platforms include free SSL:
- Netlify ✓
- GitHub Pages ✓
- Vercel ✓
- Let's Encrypt (free)

### Manual HTTPS Setup
1. Buy SSL certificate or use Let's Encrypt (free)
2. Install certificate on your server
3. Configure HTTPS redirect in hosting panel

### Security Headers (Advanced)
Add to server configuration:
```
Strict-Transport-Security: max-age=31536000
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
```

---

## Monitoring & Maintenance

### Setup Analytics
1. Create Google Analytics account
2. Get tracking ID
3. Add to `config.js`:
   ```javascript
   analytics: {
       googleAnalyticsId: 'G-XXXXXXXXXX',
       enableTracking: true
   }
   ```

### Monitor Performance
- Google PageSpeed Insights
- GTmetrix
- WebPageTest
- Lighthouse (in Chrome DevTools)

### Regular Maintenance
- Check for broken links monthly
- Update contact information as needed
- Monitor analytics for user behavior
- Update product information seasonally
- Backup website regularly

---

## Troubleshooting Deployment

### Site Not Loading
- Verify file paths are correct
- Check file permissions (644 for files, 755 for folders)
- Clear CDN cache
- Try different browser/incognito mode

### Images Not Showing
- Verify image paths in HTML
- Check image file names match exactly (case-sensitive)
- Ensure images are in `assets/images/` folder
- Test image URL directly

### Styling Broken
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+F5)
- Check CSS file path in HTML `<head>`
- Verify file encoding (UTF-8)

### Form Not Working
- Check browser console for errors (F12)
- Verify form action/endpoint
- Test with valid data
- Check server logs for errors

### Slow Load Times
- Optimize images
- Enable caching
- Use CDN
- Minify CSS/JS
- Check server resources

---

## Post-Deployment Checklist

- [ ] Site loads on all devices
- [ ] All links work correctly
- [ ] Form submission works
- [ ] Images display properly
- [ ] Responsive design verified
- [ ] Mobile menu functions
- [ ] Analytics tracking active
- [ ] HTTPS working
- [ ] Sitemap submitted to Google
- [ ] Site indexed by search engines
- [ ] Page speed acceptable (< 3 seconds)
- [ ] No console errors

---

## Deployment Summary

| Platform | Cost | Ease | Custom Domain | SSL |
|----------|------|------|---------------|-----|
| Netlify | Free | ⭐⭐⭐⭐⭐ | Yes | Yes |
| GitHub Pages | Free | ⭐⭐⭐⭐ | Yes | Yes |
| Vercel | Free | ⭐⭐⭐⭐⭐ | Yes | Yes |
| Bluehost | $3-8/mo | ⭐⭐⭐ | Yes | Yes |
| GoDaddy | $5-10/mo | ⭐⭐⭐ | Yes | Yes |
| AWS | Pay-as-you-go | ⭐⭐ | Yes | Yes |

---

## Recommended Stack

**For Beginners:**
- Hosting: Netlify or Vercel
- Domain: Namecheap or GoDaddy
- Email: Gmail or Outlook

**For Power Users:**
- Hosting: AWS S3 + CloudFront
- Domain: Route 53
- CI/CD: GitHub Actions
- CDN: CloudFlare

---

## Contact for Deployment Help

If you need assistance with deployment:
- Netlify Support: support.netlify.com
- GitHub Support: support.github.com
- Your Hosting Provider's Support

---

**Your website is ready for the world! 🚀**
