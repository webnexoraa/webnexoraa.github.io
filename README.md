# Nexoraa — website

A fast, responsive, no-build static site for a web-design + online-form-filling service.

**Brand name: Nexoraa.** It's applied across the title tags, header, footer, form message and
structured data. To rename later, follow step 1 below.

## Files

```
website/
├─ index.html            Home — hero, services, why us, process, pricing, reviews, FAQ, contact
├─ services.html         Detailed services + add-ons
├─ contact.html          Enquiry form, contact details, hours
├─ style.css             All styling, light + dark theme
├─ main.js               Theme, mobile menu, reveals, counters, FAQ, form → WhatsApp
├─ robots.txt
└─ README.md
```

All files sit flat in one folder on purpose, so they can be uploaded to GitHub Pages
without creating any subfolders. The HTML links them as `style.css` and `main.js` — keep
those names lowercase and don't move them into folders unless you update the three HTML
files too. Open `index.html` in any browser to preview; no server or build step is needed.

## Change the business details (5 minutes)

1. **Brand name** — currently **Nexoraa**. If you change it, replace `Nexoraa` with the new
   name in all three HTML files (title tags, header, footer, body copy) and set
   `CONFIG.brand` in `assets/js/main.js`. Optional: replace the star logo in `.brand-mark`
   and the favicon with your own logo.
2. **WhatsApp / phone** — already set to **+977 9804481505**. If it changes, update
   `CONFIG.whatsapp` in `assets/js/main.js` (digits only, e.g. `"9779804481505"`) and the
   display number in all three HTML files.
3. **Email** — `hello@nexoraa.com` is a placeholder. Replace it everywhere (HTML +
   `CONFIG.email` in the JS) once your domain email exists — see *Domain & email* below.
4. **Prices** — edit the pricing cards in `index.html` and `services.html` (currently NPR).
5. **Social links** — the Instagram/Facebook `href="#"` in each footer.
6. **Legal pages** — the Privacy/Terms/Refunds links in the footer point to `#`.
   Either create those pages or remove the links.

## How the enquiry form works

There is no backend. On submit, the form validates the fields and opens WhatsApp with a
pre-filled message to your number. That means:

- It works on any static host with zero cost or setup.
- The visitor just presses send in WhatsApp.
- `?plan=Business%20Website` links from the pricing cards pre-select the service and
  mention the package in the message.

If you'd rather receive emails, swap the `window.open(url, ...)` block in
`assets/js/main.js` for a service like Formspree, or use a `mailto:` link.

## Editing the look

All colours, fonts, spacing and radii are CSS variables at the top of
`assets/css/style.css` (under `:root` and `[data-theme="dark"]`). Change `--brand` and
`--brand-2` to re-skin the whole site. Dark mode is automatic (system preference) and
remembered once the visitor uses the toggle.

## Domain &amp; email (free options in Nepal)

- **Free domain:** `.com.np` is genuinely free — no registration or renewal fee — from
  **register.com.np** (Mercantile Communications). You need proof of Nepali citizenship
  (or business registration), a short cover letter, and working nameservers. Approval is
  manual and usually takes a few days.
- **Free mailbox:** the cleanest free option is **Zoho Mail's free plan** — one domain,
  up to 5 users, 5 GB each, webmail only — giving you `hello@yourdomain.com.np`.
- **Receive-only (free):** **Cloudflare Email Routing** forwards `hello@yourdomain.com.np`
  to your Gmail for free, but it does not send mail. Sending "as" your domain from Gmail
  is unreliable now, so use Zoho if you need proper replies.
- **Paid, if you want speed/trust:** a `.com` costs roughly NPR 1,500/year; Zoho Mail Lite
  is about $1/user/month. You can start on the free `.com.np` and move later.

Steps: register the domain → add it to Cloudflare (free DNS) → create the Zoho mailbox
(or Email Routing forward) → add the domain to your website host. The same domain serves
both your site and your email.

## Publishing (free options)

- **Netlify / Vercel** — drag the `website` folder onto their dashboard.
- **GitHub Pages** — push the folder to a repo, then enable Pages on the main branch.
- **Traditional hosting** — upload the contents of `website/` to `public_html` via FTP.

After publishing, add your domain in the host's dashboard and enable HTTPS.

## Before going live — quick checklist

- [ ] Real brand name in all 3 pages + `main.js`
- [ ] Real WhatsApp number (everywhere) and email
- [ ] Real prices and turnaround times
- [ ] Real reviews (replace the sample testimonials)
- [ ] Real service descriptions and photos if you have them
- [ ] Privacy / Terms / Refunds pages, or remove those links
- [ ] Test the form on a phone: submit → WhatsApp opens → message is correct
- [ ] Test dark mode and the mobile menu
