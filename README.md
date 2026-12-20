# Igatpuri Lakeview Camping — static website

A multi-page HTML/CSS/JavaScript website prepared for Cloudflare Pages.

## Pages
- `/` — homepage
- `/camping-in-igatpuri/`
- `/water-sports/`
- `/adventure-activities/`
- `/packages/`
- `/corporate-camping/`
- `/gallery/`
- `/about/`
- `/contact/`
- `/things-to-carry/`
- `/terms/`

## Before production launch — required checks
1. Replace every illustrative Unsplash image with real, permission-cleared photos of the campsite, tents, activities, meals and guests. The gallery explicitly labels images as illustrative.
2. Confirm all package rates, old-price/discount display, child age bands, inclusions, taxes and cancellation terms. The prices in this draft are copied from the existing website and are not verified current prices.
3. Confirm the actual river rafting operator/location, river/route, season, grade, duration, age/health restrictions, safety equipment, insurance/permissions and price. The water-sports page currently says to enquire and does not invent these details.
4. Confirm contact names/numbers, email, address and map pin.
5. Confirm whether the business has permission/licensing/insurance required for each advertised activity and use only accurate safety claims.
6. Export the old WordPress sitemap and add exact 301 redirects for every valuable old URL in `_redirects`. Preserve blog pages that still attract search traffic or recreate them with useful original content.
7. Set up Google Search Console and submit `/sitemap.xml`.
8. Test mobile layout, WhatsApp links, phone links, forms, 404s and all internal links.

## Local preview
Open `index.html` in a browser. For a more realistic local server, run:
`python3 -m http.server 8000`
then visit `http://localhost:8000`.

## Cloudflare Pages deployment
1. Push the contents of this folder to a GitHub repository.
2. In Cloudflare Dashboard, go to Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository.
4. Framework preset: None.
5. Build command: leave blank.
6. Build output directory: `/` (or `.` if the UI requires a relative directory).
7. Deploy.
8. Add the custom domain in the Pages project.
9. Follow Cloudflare's domain onboarding instructions. If Cloudflare requires authoritative nameservers, update them at GoDaddy only after copying existing DNS records (especially MX, SPF, DKIM, DMARC and any verification records).
10. Verify HTTPS and both apex/www hostnames.

## Important domain/email warning
Changing nameservers can interrupt email if existing MX/TXT records are not recreated in the new DNS zone. Do not cancel Hostinger until the new site is live and you have verified whether Hostinger currently hosts your email, DNS, or any other service.

## Pricing and claims
The old homepage lists these offer prices: Standard ₹1,500/person (old ₹2,200); single ₹1,700/person (old ₹2,400); couple ₹3,200/couple (old ₹3,900); group ₹1,300/person (old ₹2,000); family ₹1,400/person (old ₹2,100); corporate one-day ₹1,200/person (old ₹1,900); corporate two-day ₹1,700/person (old ₹2,400); one-day ₹1,000/person (old ₹1,700); one-day watersports ₹700/person (old ₹1,300); two-day monsoon ₹1,500/person (old ₹2,100); one-day monsoon watersports ₹1,200/person (old ₹1,500); half-day monsoon watersports ₹700/couple (old ₹1,000). Verify these before launch.
