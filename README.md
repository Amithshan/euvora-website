# EUVORA.LK Premium Website

## Project files
- `index.html` — website structure and page content
- `css/styles.css` — existing brand styling plus responsive premium development layer
- `js/main.js` — product catalogue, search/filter, product modal, QR and enquiry interactions
- `assets/images/product-placeholder.svg` — local fallback if an image fails

## Run locally
Open `index.html` in a modern browser. For best local testing, use the VS Code Live Server extension. No build step is required.

## Before publishing — mandatory checks
1. Confirm the WhatsApp number `94771234567` and phone number `+94771234567` in `js/main.js` and `index.html`. These were present in the supplied source and have not been independently verified.
2. Confirm the WhatsApp short link and Facebook page link.
3. Make all Google Drive images accessible to anyone with the link, then test in a private/incognito browser. Google Drive thumbnail links are used for initial integration; for a production launch, download and optimise the originals and host them on your website or a reliable image CDN.
4. Confirm all ten product names, descriptions, prices, categories and features. Prices are retained from the supplied source and may need updating.
5. Confirm delivery coverage, delivery times, tracking, packaging and any customisation claims before publishing.
6. The original testimonials and unverified client-count claims have been replaced with a factual ordering-process section. Add real customer reviews only after obtaining permission.
7. Add the real business email, address, social links, privacy policy, delivery policy, returns policy and terms before accepting orders. A privacy policy link has not been fabricated.
8. The corporate enquiry form opens WhatsApp and does not store submissions. It requires a valid, confirmed WhatsApp number.
9. This is a catalogue/enquiry website, not a checkout/payment system. No online payment or order database is included.
10. Configure your own domain, HTTPS, hosting, sitemap.xml and robots.txt before launch.

## External dependencies
Google Fonts, Font Awesome and QRCode.js are loaded from third-party CDNs. Internet access is required for those resources. Consider self-hosting assets for a fully controlled production deployment.
