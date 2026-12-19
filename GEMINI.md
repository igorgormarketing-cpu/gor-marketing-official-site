# GOR MARKETING Official Site — Project Rules

- **Live URL:** https://www.gormarketing.com
- **Sub-projects in repo:** `yanai/` (https://www.gormarketing.com/yanai/), `legomatica/`, `articles/`
- **Language & Tone:** Natural, warm, direct Israeli Hebrew (active voice, zero corporate clichés).

## Engineering & SEO Invariants
1. **PageSpeed 95–100:** Keep critical CSS minimal (`critical.min.css`), defer non-critical scripts (`script.min.js`), use `.webp` with explicit `width`/`height`, and preload the LCP hero asset.
2. **Semantic SEO & Accessibility:** Every page must have one `<h1>`, unique `<title>`, `<meta name="description">`, canonical URL, OpenGraph tags, and `alt` attributes on all meaningful images (Israeli Standard 1918).
3. **Sitemap & Navigation Sync:** Any new or renamed `.html` page must be added to `sitemap.xml`, `sitemap.html`, and `llms.txt`.
4. **Verification Before Delivery:** Run link/HTML checks and verify HTTP 200 on all modified routes before reporting completion.

## Hostinger Production Deployment (SSH/SCP)
- **SSH Alias:** `hostinger-gor` (`82.25.96.214:65002`, user `u865668451`, key `~/.ssh/hostinger_gor`)
- **Live Domains on Server:**
  - `gormarketing.com`: `/home/u865668451/domains/gormarketing.com/public_html`
  - `twinproject.gormarketing.com`: `/home/u865668451/domains/twinproject.gormarketing.com/public_html`
- **Nameservers (for new domains like `yanai-ins.co.il`):** `ns1.dns-parking.com`, `ns2.dns-parking.com` (Server IP: `82.25.96.214`)

