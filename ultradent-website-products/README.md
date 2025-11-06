# Ultradent Solutions — Website (static)

Generated project: `ultradent-website/`

## Struktur folder
- index.html, produk.html, tentang.html, kontak.html
- brochure.pdf, sitemap.xml, robots.txt
- css/style.css, css/style.min.css
- js/main.js, js/main.min.js
- images/ (all product and UI images)

## How to run locally (VS Code + Live Server)
1. Open the `ultradent-website` folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` → **Open with Live Server**.
4. For production preview, use the minified assets (already referenced in HTML).

## Deploy guides

### Netlify (drag & drop)
1. Compress the project folder to `ultradent-website.zip`.
2. Login to Netlify, Sites → "Add new site" → Drag & drop the ZIP file onto the UI.
3. Set the site to use your custom domain: `https://ultradentsolutions.id` in Site settings → Domain management. Add DNS records at your domain registrar (CNAME or A record).

### Vercel (recommended for static sites)
1. Create a Git repository (GitHub/GitLab/Bitbucket) and push the project.
2. Import the repository in Vercel dashboard.
3. Deploy — Vercel will detect a static site and deploy automatically.
4. Set custom domain `https://ultradentsolutions.id` in Project → Domains. Configure DNS accordingly.

### cPanel (upload ZIP)
1. Login to cPanel → File Manager → public_html (or subfolder).
2. Upload `ultradent-website.zip` → select it → Extract.
3. Ensure `index.html` sits at the document root or in a subfolder you want to serve.
4. Update DNS for your domain to point to the hosting server IP.

### GitHub Pages (for simple hosting)
1. Push the project to a GitHub repository.
2. In repository settings → Pages, select the branch (`main` or `gh-pages`) and root folder `/`.
3. Set custom domain `ultradentsolutions.id` under Pages settings and verify DNS.

## Notes
- HTML files reference `css/style.min.css` and `js/main.min.js` for optimized loading.
- Replace placeholder images or update `images/` with high-resolution product photos if available.
- Update `sitemap.xml` if additional pages are added.