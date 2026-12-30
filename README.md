# BizNanban — upgraded static website

Responsive one-page website for a Tamil Nadu digital services business. Built with HTML, CSS and vanilla JavaScript. No backend, database, build tool or paid hosting is required.

## Included features

- Responsive navigation, a header WhatsApp link on phones, and a floating WhatsApp shortcut on larger screens
- English / Tamil switch for the main page sections
- Clickable business categories that preselect the enquiry form
- Six service cards with enquiry shortcuts
- Three packages: Starter ₹999, Business ₹1,999 and Premium ₹3,999
- Individual service starting-price indicators
- Six sample poster and catalogue images, labelled as sample designs
- How-it-works section and FAQ accordion
- Enquiry form that prepares a WhatsApp message
- Basic page metadata and security headers

## IMPORTANT — set your real WhatsApp number

Open `script.js` and replace:

```js
const BIZNANBAN_WHATSAPP = "919876543210";
```

with your actual WhatsApp number in international format, digits only. For India use `91` followed by your 10-digit mobile number. Do not include `+`, spaces or hyphens.

The number is used by the enquiry form and floating/direct WhatsApp links.

Private note: the live page still uses the placeholder number `919876543210`. Replace it before sharing the site with customers. Do not put this reminder on the public page.

## Pricing review before accepting orders

The requested reference prices are displayed:
- Starter ₹999
- Business ₹1,999
- Premium ₹3,999
- Some individual services starting from ₹150

The package deliverables are suggested starter scope, not a binding quotation. Confirm your actual capacity, deliverables, revision count, timelines, taxes and exclusions before accepting payment. Website development, domain registration, paid ads, printing and third-party subscriptions are excluded unless agreed separately.

## Language note

The switcher translates the main page sections into Tamil, including navigation, services, packages, sample designs, FAQ, and the enquiry form. Review the Tamil wording before promoting the site to Tamil-first customers.

## Sample images

The files in `images/` are sample designs. They are labelled as samples on the page and are not presented as finished client work.

## Test locally

Extract the ZIP and open `index.html` in a browser, or use VS Code Live Server. Test the mobile navigation, language switch, category selection, package/service enquiry buttons, FAQ accordions and WhatsApp form.

## Deploy on Cloudflare Pages

1. Create a GitHub repository named `biznanban-website`.
2. Open a terminal in this folder and run:

```bash
git init
git add .
git commit -m "Launch BizNanban website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/biznanban-website.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

3. In Cloudflare Dashboard, go to Workers & Pages → Create → Pages → Connect to Git.
4. Select the GitHub repository.
5. Set production branch `main`, framework preset `None`, build command blank (or `exit 0` if required), and build output directory `/`.
6. Deploy. Cloudflare provides a `*.pages.dev` address.

## Connect biznanban.in

1. Register `biznanban.in` with a domain registrar if not already purchased. Domain registration has an annual cost.
2. Add the domain as a website/zone in Cloudflare.
3. Copy the two nameservers Cloudflare assigns to this domain and enter those exact values at your registrar.
4. Wait for Cloudflare to activate the zone.
5. In your Pages project, open Custom domains and add `biznanban.in` and `www.biznanban.in`.
6. Follow the prompts. Do not guess or manually enter A/CNAME records.
7. After certificate activation, test both HTTPS URLs.

Cloudflare Pages hosting is available on a free tier, subject to Cloudflare's current plan limits. DNS and certificate changes may take time to propagate.

## Updating the website

After editing, run:

```bash
git add .
git commit -m "Update BizNanban website"
git push origin main
```

Cloudflare Pages will deploy the latest commit automatically.

## Limitations

- The enquiry form opens WhatsApp; it does not save submissions to a database or send email itself.
- The site uses Google Fonts, so those fonts need internet access.
- There is no payment gateway, customer login, analytics or CMS.
