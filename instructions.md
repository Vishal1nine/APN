# APN Events & Promotions: Website Instructions & Change Log

This file explains how the website works and records every change made to it, so anyone can take over the project. **Add a new entry to the Change Log (at the bottom) every time something changes.**

> Never write passwords, tokens or API keys in this file. Keep them in `.env.local` (not uploaded to GitHub) or in your hosting dashboard.

---

## 1. Project at a glance

| Item | Details |
| --- | --- |
| Client | APN Events & Promotions (tagline: Events \| Activations \| Promotions) |
| Purpose | Portfolio / showcase website with photo and video gallery and an enquiry form |
| Repository | https://github.com/Vishal1nine/APN |
| Local folder (developer's Mac) | `~/Desktop/Event Folder/apn-events` |
| Live site | _Not published yet. Add the link here after hosting_ |
| Domain | _Not set up yet_ |

## 2. Technology

| Part | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 16 (App Router) with TypeScript | One project for pages and the small backend |
| Styling | Tailwind CSS 4 | Fast, consistent styling |
| Animation | Framer Motion | Smooth scroll reveals and gallery effects |
| Fonts | Cormorant Garamond (headings), Outfit (body), installed from npm (`@fontsource`) | Matches the serif logo wordmark; served from the site itself |
| Backend | Next.js API route (`src/app/api/contact/route.ts`) | Receives the enquiry form |
| Media (planned) | Cloudinary for web-ready photos/videos; Google Drive (5 TB) as the master archive of originals | Auto-resizes and streams media quickly |
| Email | Gmail (SMTP via nodemailer) | Sends enquiries to the company inbox |
| Hosting (planned) | Vercel (connected to the GitHub repo) | Publishes automatically on every push |

## 3. Brand design (taken from the logo)

- Background: black `#000000`
- Brand gradient: lime `#a3d65c` → teal `#3cc7a0` → sky blue `#19b5ee`
- Logo files: `public/logo.jpg` (original), `public/lotus.png` (transparent lotus mark used on the site)
- Colours are defined at the top of `src/app/globals.css`. Change them there to restyle the whole site.

## 4. Running the site on a computer

1. Install Node.js **LTS** (v20 or higher) from nodejs.org.
2. In Terminal, go to the project folder: `cd "$HOME/Desktop/Event Folder/apn-events"`
3. `npm install` (first time only)
4. `npm run dev`, then open http://localhost:3000
5. Stop with Ctrl+C.

Check a production build before publishing: `npm run build`.

## 5. Where to change things

| To change | Edit this file |
| --- | --- |
| Contact people (name and phone; call and WhatsApp links are created from these), address, business email | `src/lib/data.ts` → `contacts` and `company` (`email` turns the Gmail icon on) |
| Floating Call and WhatsApp buttons (hidden at the top; pop in after the Services section; each opens a list of the people) | `src/components/FloatingContact.tsx`; the people come from `contacts` in `src/lib/data.ts` |
| Browser-tab icon (favicon) and phone home-screen icon | replace `src/app/icon.png` (512 x 512), `src/app/favicon.ico` and `src/app/apple-icon.png` (180 x 180). Currently the lotus on a black rounded square |
| Link-preview image (shown when the site is shared on WhatsApp / social media) | replace `src/app/opengraph-image.png` and `src/app/twitter-image.png` (1200 x 630 px). Set `NEXT_PUBLIC_SITE_URL` once the domain exists (see `.env.example`) |
| Instagram, Facebook, LinkedIn, Google Maps icons and links | `src/lib/data.ts` → `socials` |
| Full address (Contact section), short city name (About text), Google Maps link | `src/lib/data.ts` → `company.address`, `company.city`, `company.mapsUrl` |
| Services | `src/lib/data.ts` → `services` |
| Gallery photos and videos | `src/lib/data.ts` → `gallery`. For a photo: save it in `public/gallery/<category-folder>/` (JPEG, about 2000px on the long side) and add a line with `src: "/gallery/<category-folder>/<file>.jpg"`, `width`, `height` (the saved file's size in pixels), and `focus` if a tall photo needs a different part shown in the tile. For a video: set `video` to a short clip URL or a YouTube/Vimeo embed URL |
| Stats (events delivered, years...) | `src/lib/data.ts` → `stats` |
| Testimonials | `src/lib/data.ts` → `testimonials` |
| Headline and hero text | `src/components/Hero.tsx` |
| Hero background slideshow photos | `src/lib/data.ts` → `heroSlides` (set `src` to any photo file in `public/`, such as one already in `public/gallery/`, or to a Cloudinary URL). Add or remove slides freely; they change every 5.5 seconds |
| International Events section text | `src/lib/data.ts` → `international` |
| International Events photos | `src/lib/data.ts` → `internationalPhotos` (save files in `public/international/`; the photo grid shows once there is at least one) |
| Brands ribbon (scrolling client names or logos) | `src/lib/data.ts` → `brands`. Add `logo: "/brands/name.png"` (file in `public/brands/`) to show a logo instead of the name |
| Top bar links | `src/components/Navbar.tsx` → `links` |
| About text | `src/components/About.tsx` |
| Enquiry form fields | `src/components/Contact.tsx` and `src/app/api/contact/route.ts` |
| Page title / search description | `src/app/layout.tsx` |
| Colours and fonts | `src/app/globals.css` |

## 6. Project structure

```
apn-events/
├── public/                  logo.jpg, lotus.png
├── src/
│   ├── app/
│   │   ├── layout.tsx       fonts, page title, SEO
│   │   ├── page.tsx         page order (sections)
│   │   ├── globals.css      colours, theme
│   │   └── api/contact/route.ts   enquiry form backend
│   ├── components/          Navbar, Hero, Services, Gallery, About,
│   │                        HeroSlideshow, Testimonials, Contact,
│   │                        International, Footer, Reveal, icons
│   └── lib/data.ts          all editable content
├── .env.example             list of settings needed for email
├── next.config.ts           Cloudinary images allowed, Tailwind setup
└── instructions.md          this file
```

## 7. Enquiry emails (Gmail) and environment settings

Every enquiry from the "Send enquiry" form is emailed to `company.email` in `src/lib/data.ts` (currently prashant.apnevents@gmail.com, temporary until the company domain is bought). The email is sent through that same Gmail account, so replying goes straight to the customer when they gave an email address.

**One-time setup (about 5 minutes)**
1. Sign in to the company Gmail account and open myaccount.google.com → Security.
2. Turn on **2-Step Verification** if it is not on already (Google requires it for app passwords).
3. Search for **App passwords** in the account page, create one named "APN website", and copy the 16-letter code. (This is not the Gmail password. If anyone leaks it, delete it there and make a new one.)
4. Add it as `GMAIL_APP_PASSWORD`:
   - Testing on a computer: copy `.env.example` to `.env.local` and paste the code after `GMAIL_APP_PASSWORD=`. Restart `npm run dev`.
   - Live site: Vercel → Project → Settings → Environment Variables → add `GMAIL_APP_PASSWORD`, then redeploy.
5. Send a test enquiry from the site. Check the inbox and the Spam folder the first time. The email appears as sent from the account to itself.

| Name | Purpose |
| --- | --- |
| `GMAIL_APP_PASSWORD` | Required. Without it, enquiries are NOT delivered and the visitor sees an error message asking them to call or WhatsApp |
| `GMAIL_USER` | Optional. Gmail account used to send (default: `company.email`) |
| `CONTACT_TO_EMAIL` | Optional. Inbox that receives enquiries (default: `company.email`) |

**Limits:** a normal Gmail account can send about 500 emails a day, which is plenty for enquiries.

**When the company domain is bought:** change `company.email` to the new address. If it is a Google Workspace or other mailbox, create its app password or SMTP login the same way. A dedicated sending service such as Resend (resend.com) is also an option later.

**Local testing:** the app password must belong to the Gmail account in `company.email` (that account sends the email), or set `GMAIL_USER` to the account the password belongs to. A missing password is reported as an error on the form, never as success, and the Terminal running `npm run dev` shows the exact reason.

## 8. Working with GitHub

- Daily routine inside the project folder:
  ```
  git add .
  git commit -m "describe the change"
  git push
  ```
- Pushes use a GitHub personal access token (stored in the Mac's Keychain, not in the project).
- On another computer: `git clone https://github.com/Vishal1nine/APN.git`, then `npm install` and `npm run dev`.

## 9. Going live (to do)

1. Create a Vercel account and import the GitHub repo.
2. Add the environment setting from section 7 (`GMAIL_APP_PASSWORD`).
3. Deploy, then test the form, gallery and mobile view on the live link.
4. Connect the company domain (buy one, then add it in Vercel's Domains settings).
5. Record the live link and domain in section 1.

## 10. Handover checklist

- [ ] Replace all placeholder content (stats, testimonials, "Photo coming soon" tiles)
- [ ] Add the business email address in `company.email` (data.ts) so the Gmail icon works
- [x] Hero slideshow now uses real gallery photos (can be swapped any time in `heroSlides`)
- [ ] Confirm the International Events text with the client
- [ ] Cloudinary account created in the client's name; login given to the client
- [ ] Enquiry email tested end to end on the live site; app password created under the client's own Gmail or mailbox (section 7)
- [ ] Replace the temporary Gmail address in `company.email` with the company domain email
- [ ] Vercel project and domain registered in the client's name or transferred to them
- [ ] GitHub repo access given to the client (Settings → Collaborators) or ownership transferred (Settings → Danger Zone → Transfer)
- [ ] Environment settings handed over securely (not by chat or email in plain text)
- [ ] Short walkthrough: how to add a new event to the gallery
- [ ] Final checks: mobile view, page speed, contact form, social links

## 11. Decisions made

| Date | Decision | Reason |
| --- | --- | --- |
| 2026-12-21 | Next.js + TypeScript + Tailwind | Lightweight, one codebase, good for image-heavy sites |
| 2026-12-21 | Cloudinary for site media; Google Drive only as the archive of originals | Drive links are unreliable for public websites (rate limits, no resizing, weak video streaming) |
| 2026-12-21 | Design follows the logo (black, lime-teal-blue gradient, serif headings) | Brand consistency |
| 2026-12-21 | Fonts installed from npm instead of Google Fonts | The build environment could not reach Google Fonts; this also loads faster |
| 2026-12-22 | Code hosted on GitHub under `Vishal1nine/APN`, using a classic personal access token | Easy version history and later deployment |

---

## 12. Change Log

Newest entries at the bottom. Use this format:

```
### YYYY-MM-DD: short title
- What changed
- Files touched
- Why (if not obvious)
```

### 2026-12-21: Project created
- Created the Next.js (TypeScript, App Router) project with Tailwind CSS 4 and Framer Motion.
- Added brand theme from the logo in `src/app/globals.css` (colours, gradient styles).
- Built sections: Navbar, Hero, Services, Gallery (category filter and photo/video viewer), About with stats, Testimonials, Contact form, Footer.
- Added enquiry API route `src/app/api/contact/route.ts` (validation, spam trap, optional email through Resend).
- Created `public/lotus.png` (transparent lotus cut from the logo) for the hero and navbar.
- Added `src/lib/data.ts` holding all editable content (placeholder text, phone, email and gallery tiles).
- Checked a production build and the layout on desktop and mobile.

### 2026-12-22: Uploaded to GitHub
- Created the repo `Vishal1nine/APN` and pushed the project (branch `main`).
- Fixed a 403 push error by clearing the old saved login and using a classic token with the `repo` permission.

### 2026-12-22: Rewrote the four service cards
- Replaced the generic service text with professional descriptions based on what the company actually does:
  1. Corporate & Medical Events
  2. Activations & Promotions
  3. Branch & Space Branding
  4. Exhibition Stalls
- File touched: `src/lib/data.ts` (`services`).
- Note: other parts of the site (hero text, gallery categories, enquiry form options, About text) still mention weddings and need aligning with these services.

### 2026-12-22: Weddings removed, service names, hero slideshow, International Events
- Card names set as requested by the owner: **Events**, **Activations & Promotions**, **Branding**, **Exhibitions** (this rename was missed in the first pull request and is included here).
- Removed every mention of weddings: hero text, gallery categories and sample tiles, enquiry form options, About text and a testimonial label. Gallery filters now match the four services.
- Hero headline now ends with a full stop: "We create moments people remember."
- Replaced the lotus logo in the hero with a full-screen **photo slideshow** (new `HeroSlideshow.tsx`). Photos are listed in `heroSlides` in `src/lib/data.ts`. Placeholder colour slides show until real photos are added. The logo stays in the top bar.
- Added a new **International Events** section at the end of the page (new `International.tsx`) and an "International Events" link in the top bar. Enquiry form has a new "International event" option. The wording is placeholder text and needs confirming with the client.
- Top bar switches to the menu button below 1024px wide so the extra link fits on tablets (changed to 1280px on 2026-12-22, see below).
- Files touched: `src/lib/data.ts`, `src/components/Hero.tsx`, `HeroSlideshow.tsx` (new), `International.tsx` (new), `Navbar.tsx`, `Contact.tsx`, `About.tsx`, `src/app/page.tsx`, `instructions.md`.

### 2026-12-22: Contact section: call, WhatsApp and social links
- Added the two real phone numbers: +91 79803 64691 and +91 70032 09939.
- Tapping a number or its call button opens the phone's dialer ready to call (`tel:` links). On a computer without calling, the browser asks which app to use.
- Each number also has a WhatsApp button that opens a chat with a ready message ("Hi APN Events, I would like to discuss an event.").
- Added icon-only links under "Follow us": Instagram (instagram.com/apn_events), Facebook (iDoEventsEntertainment page) and a Google icon. The Google Business link is not set yet, so the icon is shown dimmed and does nothing until a link is added in `socials`.
- Removed the placeholder email address from the contact card (it was a made-up address). Enquiry emails still depend on the settings in section 7.
- Files touched: `src/lib/data.ts`, `src/components/Contact.tsx`, `src/components/icons.tsx` (new), `instructions.md`.

### 2026-12-22: Contact cards show owner names; Gmail icon added
- Phone numbers are no longer shown on the page. Each card now shows only the owner's name (no job title) instead: **Prashant Mishra** (+91 79803 64691) and **Nawab Ali** (+91 70032 09939). The call and WhatsApp buttons work as before.
- Added a Gmail icon in the icon row (renamed "Connect with us"). It opens the visitor's email app with a new message to the company address ready to send (`mailto:`). Until `company.email` is filled in `src/lib/data.ts` the icon is dimmed and does nothing.
- Files touched: `src/lib/data.ts`, `src/components/Contact.tsx`, `src/components/icons.tsx`, `instructions.md`.

### 2026-12-22: Full company name in the top bar; contact label
- Top bar now shows the full name "APN Events & Promotions" next to the logo (slightly smaller text on phones so it stays on one line).
- Because the name is longer, the menu button now appears below 1280px wide (was 1024px). Wider screens show the full link bar.
- Contact card label changed from "Call or WhatsApp us" to "Talk to our team".
- Files touched: `src/components/Navbar.tsx`, `src/components/Contact.tsx`, `instructions.md`.

### 2026-12-22: Google Maps link and icon
- Added the Google Maps listing of APN Events & Promotions (stored as `company.mapsUrl` in `src/lib/data.ts`).
- Contact section: the dimmed Google "G" placeholder icon is replaced by a **map pin icon** that opens the Google Maps listing in a new tab, and a "View on Google Maps" link now sits under the address.
- The address text is still the short "Kolkata, West Bengal". The full street address could not be read from the Maps link automatically, so it needs to be copied from the listing into `company.address` (it also feeds the About text).
- Files touched: `src/lib/data.ts`, `src/components/Contact.tsx`, `src/components/icons.tsx`, `instructions.md`.

### 2026-12-22: Full address added; Maps link only on the icon
- Contact section now shows the full address: F/H-16, Swamiji Pally, Somenath Apartment, P.O, P.S, Jyangra, Baguiati, Kolkata, West Bengal 700159 (label changed from "Based in" to "Our address").
- Removed the "View on Google Maps" text link. The Google Maps link is now only on the map pin icon in the "Connect with us" row.
- The About text keeps the short form "Kolkata, West Bengal" (new `company.city` field).
- Files touched: `src/lib/data.ts`, `src/components/Contact.tsx`, `src/components/About.tsx`, `instructions.md`.

### 2026-12-22: Enquiries are emailed to the company
- `company.email` set to prashant.apnevents@gmail.com (temporary until the company domain is bought). The Gmail icon in the Contact section now opens a new email to this address.
- The enquiry form now emails every enquiry (name, phone, email, event type, date, message) to this address, sent through the same Gmail account (SMTP, using the `nodemailer` package). Replying goes to the customer when they gave an email.
- No third-party sending service is used for now. A Google App password must be added as `GMAIL_APP_PASSWORD` (setup steps in section 7).
- If email delivery is not set up, the live site no longer shows a false "Thank you": the visitor sees an error asking them to call or WhatsApp. (Before, the enquiry was only written to a log.)
- Added `.env.example` to the repository (it was previously ignored) and noted in `.gitignore`.
- Files touched: `src/app/api/contact/route.ts`, `src/lib/data.ts`, `src/components/Contact.tsx`, `package.json`, `package-lock.json`, `.env.example`, `.gitignore`, `instructions.md`.

### 2026-12-22: Clearer errors while testing the enquiry form
- While testing locally, a missing `GMAIL_APP_PASSWORD` now shows the error on the form (before, local runs showed "Thank you" without sending anything). The Terminal running `npm run dev` prints the reason.
- The enquiry email address stays prashant.apnevents@gmail.com. A test address was tried and reverted before release.
- Files touched: `src/app/api/contact/route.ts`, `instructions.md`.

### 2026-12-22: New phone number for Prashant Mishra
- Prashant Mishra's number is now +91 76870 85255 (was +91 79803 64691). The call button and the WhatsApp chat link both use the new number. Nawab Ali's number is unchanged.
- File touched: `src/lib/data.ts` (`contacts`).

### 2026-12-23: First real photos in the gallery (Activations & Promotions)
- Added 5 photos to the gallery under **Activations & Promotions**: Tata Yodha mobile promotion van, Samsung Galaxy A roadshow truck, Airtel Women's Day stage décor, La Soirée "Arabian Opulence" evening, Airtel Durga Puja backdrop. Files are in `public/gallery/activations-promotions/` (resized to at most 2000px and compressed to about 130-330 KB each; the hidden location data (EXIF) was removed).
- Removed the two placeholder tiles that were in this category ("Mall Roadshow" and "Brand Sampling Drive"). Placeholders remain for Events, Branding and Exhibitions until real photos arrive.
- Gallery tiles now follow each photo's real shape (wide, tall or square) instead of one fixed shape, the full-size viewer fits tall photos on screen, and captions have a stronger dark gradient so they stay readable on bright photos. Items can now carry `width`, `height` and `focus` (see section 5).
- The photos supplied were already reduced by the phone's sharing app (up to 2576px wide), which is enough for the website.
- Files touched: `src/lib/data.ts`, `src/components/Gallery.tsx`, `public/gallery/activations-promotions/*`, `instructions.md`.

### 2026-12-23: Ten photos added to Branding
- Added 10 photos to the gallery under **Branding**, saved in `public/gallery/branding/` (resized to at most 2000px, compressed to about 60-420 KB each, hidden location data removed): City Union Bank branch signage (Salt Lake), SBFC Gold Loan signboard, JCB illuminated pylon sign, JCB showroom wall branding, IDFC FIRST Bank branch wall panels, Decathlon football court banner, Epson channel partner store branding, IDEE & IRUS eyewear backlit displays, Too Yumm in-store display, Guru IT Solution illuminated signage.
- Removed the two placeholder tiles that were in the Branding category. Placeholders remain for Events and Exhibitions until real photos arrive.
- Very wide photos (such as the Guru IT Solution sign and the bank panels) now show in a wider tile instead of being cropped at the sides.
- Known quality note: the Guru IT Solution image is small (993px wide) and has a blue arrow mark in its corner; replace it with the original photo when available.
- Files touched: `src/lib/data.ts`, `src/components/Gallery.tsx`, `public/gallery/branding/*`, `instructions.md`.

### 2026-12-23: Six photos added to Exhibitions
- Added 6 photos to the gallery under **Exhibitions**, saved in `public/gallery/exhibitions/` (resized to at most 2000px, compressed to about 310-360 KB each, hidden location data removed): Indchemie Health Specialities, Macleods Osteva, La Renon corner stall, Mankind / Drogyna / Dydroboon, USV, SMB Silvee.
- Removed the two placeholder tiles in this category ("Auto Expo Stall" and "Fashion Expo Stall"). Only **Events** still shows placeholders, until real photos arrive.
- Titles were written from the signage visible in each photo; edit them in `src/lib/data.ts` if the company wants different wording.
- Note: a few photos show unfinished set-up (plastic sheeting on floors or screens, boxes, a person seated at the La Renon stall). Better "finished stall" photos can replace them later.
- Files touched: `src/lib/data.ts`, `public/gallery/exhibitions/*`, `instructions.md`.

### 2026-12-23: Thirteen photos added to Events (now twelve, see 2026-12-24)
- Added 13 photos to the gallery under **Events**, saved in `public/gallery/events/` (resized to at most 2000px, compressed to about 170-440 KB each, hidden location data removed): Dr. Reddy's Adaalat Meet, PRISM prostate cancer symposium, Gurucool Business Building Seminar, Autodesk Tech Studio, Vertigo ISP, Dr. Reddy's Nephrology forum, two Vivanta hotel seminar halls, Dr. Reddy's Neurocare Power Play meet, the Power Play: Play to Win sales meet, plus two hall set-ups without branding.
- Removed the three placeholder tiles in this category ("Corporate Conference", "Product Launch Night", "Medical Symposium"). No placeholders remain in the gallery now; the gallery lists Events photos last, after Branding and Exhibitions.
- The camera-brand strip at the bottom of one photo was cropped off.
- Titles were written from the signage visible in each photo; edit them in `src/lib/data.ts` if wanted.
- Files touched: `src/lib/data.ts`, `public/gallery/events/*`, `instructions.md`.

### 2026-12-24: Category names removed from photo captions
- The small category label (for example "BRANDING" or "ACTIVATIONS & PROMOTIONS") no longer appears on gallery photos or in the full-size viewer. Each photo now shows only its title. Visitors still find a category through the filter buttons above the gallery.
- File touched: `src/components/Gallery.tsx`.

### 2026-12-24: Hero slideshow now uses real photos
- The slideshow behind the main headline now cycles through 10 photos from the gallery, mixing all four services: PRISM symposium, Airtel Women's Day stage, USV stall, IDEE & IRUS eyewear displays, Dr. Reddy's Nephrology forum, Airtel Durga Puja backdrop, La Renon stall, JCB showroom, Autodesk Tech Studio, Vertigo ISP.
- The slideshow reuses the gallery files, so no new images were added. To change it, edit `heroSlides` in `src/lib/data.ts` (see section 5): add, remove or reorder lines, each pointing to a photo file.
- File touched: `src/lib/data.ts`.

### 2026-12-24: Fairy-themed celebration photo removed
- Removed the fairy-themed celebration photo from the gallery (it looked like a children's party, which is not a service the company is promoting) and deleted its file from `public/gallery/events/`. Events now has 12 photos.
- Files touched: `src/lib/data.ts`, `public/gallery/events/fairy-themed-celebration-decor.jpg` (deleted), `instructions.md`.

### 2026-12-24: Homepage layout update
- **Hero:** the slideshow is now the main focus. The dark overlay is much lighter, the description paragraph is deleted, and the headline (smaller, with a soft shadow), the "See our work" and "Get a quote" buttons and the "Events | Activations | Promotions" line sit low on the screen. "Plan your event" stays in the top bar.
- **Section order is now:** Services, Our Work, International Events, About, Clients (reviews), Brands ribbon, Contact. The top bar links follow the same order. Section backgrounds alternate dark and slightly lighter.
- **Services cards:** numbers removed; headings are bigger and the four cards are now in two columns, so each has room for more text.
- **International Events:** moved up before About. A photo grid is ready: add photos to `internationalPhotos` in `src/lib/data.ts`.
- **Stats:** now "300+ Events delivered" and "100+ Happy clients" (years of experience and 24/7 support unchanged).
- **Brands ribbon:** new slowly scrolling strip under the client reviews (pauses on hover, still for visitors with reduced motion). For now it shows brand names taken from the photos in the gallery (Airtel, Samsung, Tata Motors, JCB, IDFC FIRST Bank, City Union Bank, SBFC Finance, Decathlon, Epson, Too Yumm, Dr. Reddy's, Autodesk, Abbott, Macleods, Mankind Pharma, USV, Indchemie, La Renon, Drogyna, SMB, Gurucool, IDEE, IRUS). Replace with real logo images when available, and confirm the company may show each brand.
- Files touched: `src/app/page.tsx`, `src/app/globals.css`, `src/components/Hero.tsx`, `HeroSlideshow.tsx`, `Services.tsx`, `International.tsx`, `About.tsx`, `Testimonials.tsx`, `Navbar.tsx`, new `Brands.tsx`, `src/lib/data.ts`, `instructions.md`.

### 2026-12-24: Contact tidy-up, LinkedIn, number style
- **Contact section:** the contact details box and the enquiry form are now the same height on desktop (the contact box spreads its content to match).
- **LinkedIn:** added the LinkedIn icon to "Connect with us" (after Facebook), linking to https://www.linkedin.com/company/apn-events-promotions/. The link lives in `socials` in `src/lib/data.ts`.
- **Fonts for the numbers:** the About numbers (300+, 10+, 100+, 24/7) now use the clean sans-serif font instead of the decorative serif, whose old-style digits looked uneven. Any other digits in serif text now use full-height (lining) figures.
- **International Events cards:** numbers removed; each card has a short accent line above a larger heading, like the Services cards.
- Files touched: `src/components/Contact.tsx`, `icons.tsx`, `About.tsx`, `International.tsx`, `src/app/globals.css`, `src/lib/data.ts`, `instructions.md`.

### 2026-12-24: Gallery paging, WhatsApp button, link preview, footer
- **Gallery:** the "All" view now shows 12 photos at first, mixing the four services (one from each in turn), with a "View more" button (12 more each press, with a "Showing X of Y" count). Choosing a category still shows all of its photos. This keeps the page short, especially on phones.
- **Floating WhatsApp button:** a green button fixed in the bottom-right corner of every screen. It opens a WhatsApp chat with the first contact (Prashant Mishra).
- **Link-preview image:** added `opengraph-image.png` and `twitter-image.png` (logo on black). WhatsApp, Facebook, LinkedIn and others show it when the site link is shared. It needs the public web address: set `NEXT_PUBLIC_SITE_URL` (or it uses the Vercel project address) once the site is live.
- **Footer:** now has the address, quick links, call and WhatsApp buttons for both contacts, and the social icons (Instagram, Facebook, LinkedIn, Maps, Gmail).
- Not changed: the three client reviews are still placeholders ("Client name") and must be replaced with real ones before launch.
- Files touched: `src/components/Gallery.tsx`, `WhatsAppButton.tsx` (new), `Footer.tsx`, `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/opengraph-image.png` (new), `src/app/twitter-image.png` (new), `.env.example`, `instructions.md`.

### 2026-12-24: Centered contact form, Call and WhatsApp pop-up buttons
- **Contact section:** the contact details card is gone. The enquiry form is now a single centered card, so there is no empty space or uneven height. The team's call and WhatsApp buttons, the address and the social icons are all in the footer (and the floating buttons). A line under the form, "Prefer to talk? Call us or message us on WhatsApp", opens the same pop-up lists as the floating buttons.
- **Event date:** the date field now has the visible label "Event date (optional)".
- **Floating buttons:** the single WhatsApp button is replaced by two buttons in the bottom-right corner: **Call** (gradient) and **WhatsApp** (green). Tapping either opens a small list with Prashant Mishra and Nawab Ali; choosing a name starts the call or opens that person's WhatsApp chat. The list closes with Escape, a tap outside, or by tapping the button again. Add or remove people in `contacts` in `src/lib/data.ts` and the lists update.
- The form's error message now says "Please use the Call or WhatsApp buttons instead".
- Files touched: `src/components/Contact.tsx`, `FloatingContact.tsx` (new, replaces `WhatsAppButton.tsx`), `Footer.tsx` (more bottom space on phones), `src/app/page.tsx`, `instructions.md`.

### 2026-12-24: Social icons added under the contact form
- The row of icons (Instagram, Facebook, LinkedIn, Google Maps pin, Gmail) now also appears in the Contact section, centered under the "Prefer to talk?" line, so visitors see them (and the Maps pin) without scrolling to the footer. The footer keeps its own row. The address stays only in the footer.
- Links still come from `socials` and `company.email` in `src/lib/data.ts`. The row is a new reusable component, `src/components/SocialLinks.tsx`.
- Files touched: `src/components/Contact.tsx`, `SocialLinks.tsx` (new), `instructions.md`.

### 2026-12-24: Floating buttons appear after Services, 12 Events photos, hero uses Events and Activations only
- **Floating Call and WhatsApp buttons:** now hidden while the visitor is on the slideshow and the Services section. They pop in with a quick bounce as soon as the end of Services scrolls past the top bar, and the first time they appear a soft ring pulses three times (then stops). If the visitor scrolls back to the top, the buttons tuck away again. With "reduce motion" turned on in the visitor's device they simply appear, with no animation. The trigger is in `src/components/FloatingContact.tsx`.
- **Events photos:** added 12 photos to the gallery under **Events** (files in `public/gallery/events/`, resized to at most 2000px, location data removed): Tata Steel I Secure photo booth, two Zydus "Rise of the Zydans" meeting photos, five Celagenex Achievers Award photos (photo wall, two backdrops, two stages), a Celagenex dance performance, Dassault Systèmes Mining Thought Leadership Forum, and two StudyGroup education fair photos. Events now has 24 photos. Titles were written from the signage in each photo.
- **Hero slideshow:** now uses only photos from **Events** and **Activations & Promotions** (alternating): PRISM, Airtel Women's Day, Celagenex main stage, Airtel Durga Puja, Dr. Reddy's Nephrology, Tata Yodha van, Celagenex stage, Autodesk, Vertigo ISP, Celagenex dance performance. Change it in `heroSlides` in `src/lib/data.ts`.
- Files touched: `src/components/FloatingContact.tsx`, `src/lib/data.ts`, `public/gallery/events/*`, `instructions.md`.

### 2026-12-24: Hero uses Events and Exhibitions only; company icon in the browser tab
- **Hero slideshow:** corrected so it uses only photos from **Events** and **Exhibitions** (alternating): PRISM, USV stall, Celagenex main stage, La Renon stall, Dr. Reddy's Nephrology, Macleods Osteva stall, Celagenex stage, Mankind / Drogyna / Dydroboon stall, Autodesk, Vertigo ISP. No Activations & Promotions or Branding photos. Change it in `heroSlides` in `src/lib/data.ts`.
- **Browser-tab icon:** the default Next.js icon is replaced with the company's lotus mark on a black rounded square: `src/app/favicon.ico` (tab), `src/app/icon.png` and `src/app/apple-icon.png` (phone home screen and bookmarks). Browsers can keep the old icon cached for a while; a hard refresh or a new tab shows the new one.
- **The "N" badge:** the round "N" in the bottom-left corner is Next.js's developer tool and only appears on the developer's own computer while running `npm run dev`. Visitors to the live site never see it, and it cannot be replaced with a logo. It is now hidden (`devIndicators: false` in `next.config.ts`; remove that line to bring it back).
- Files touched: `src/lib/data.ts`, `next.config.ts`, `src/app/favicon.ico`, `src/app/icon.png`, `src/app/apple-icon.png`, `instructions.md`.

### 2026-12-24: search-friendly title, Google business details, small polish
- **Page title and description:** now say "Event Management Company in Kolkata" and name the four services, so Google can match searches like "event management company Kolkata". Edit them in `src/app/layout.tsx` (`metadata`).
- **Google business details (invisible to visitors):** `src/app/layout.tsx` adds structured data (name, address, phones, email, map link, social pages) taken from `src/lib/data.ts`, so changes there flow through automatically.
- **`robots.txt` and `sitemap.xml`:** new files `src/app/robots.ts` and `src/app/sitemap.ts`. They use the address set in `NEXT_PUBLIC_SITE_URL`, so set that once the domain exists.
- **Contact form:** removed the empty gap under the "Send enquiry" button (the message line only takes space when a message shows).
- **Hero:** the small "Events | Activations | Promotions" line is slightly bolder with a soft shadow so it stays readable on bright photos.
- Files touched: `src/app/layout.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/components/Contact.tsx`, `src/components/Hero.tsx`, `instructions.md`.

### 2026-12-24: tighter spacing between sections
- Reduced the empty space below the gallery's "View more" button (before International Events) and below the social icons in Contact (before the footer). Spacing is set by the `py-`/`pt-`/`pb-` classes on each section's top tag: `Gallery.tsx`, `International.tsx`, `Contact.tsx`.
- Files touched: `src/components/Gallery.tsx`, `src/components/International.tsx`, `src/components/Contact.tsx`, `instructions.md`.

### 2026-12-28: fix for the Hostinger build failure
- **Problem:** Hostinger's server is too old (glibc) for Next.js 16's default Turbopack builder, so `next build` failed there. The code itself was fine.
- **Fix:** the build now uses the Webpack builder (`"build": "next build --webpack"` in `package.json`). Tailwind CSS was moved from its Turbopack plug-in to the standard PostCSS plug-in (`postcss.config.mjs`, package `@tailwindcss/postcss`), because the Turbopack-only plug-in does not run under Webpack and would have left the site without styling. The `turbopack` block was removed from `next.config.ts`. The look of the site is unchanged.
- `npm run dev` and `npm run build` work as before. After pulling, run `npm install` once (packages changed).
- If a Hostinger build fails again, copy the last lines of the build log; the settings there should stay at Default.
- Files touched: `package.json`, `package-lock.json`, `postcss.config.mjs`, `next.config.ts`, `instructions.md`.

### 2026-12-28: company email on the website
- `company.email` in `src/lib/data.ts` is now **prashant.mishra@apnevents.com** (was the temporary Gmail address). It is used by the email icon in Contact and the footer, as the default address that receives enquiries, and in the Google business details.
- Enquiries are still sent over SMTP. By default this is Google (`smtp.gmail.com`, port 465), which suits a Google Workspace mailbox. New optional settings `SMTP_HOST` and `SMTP_PORT` allow another provider.
- **Secrets stay out of the repo.** On the hosting site, set the environment variables `GMAIL_USER` (the sending mailbox), `GMAIL_APP_PASSWORD` (an app password, not the normal mailbox password), `CONTACT_TO_EMAIL` (where enquiries should arrive) and `NEXT_PUBLIC_SITE_URL` (`https://apnevents.com`). Redeploy after changing them.
- Files touched: `src/lib/data.ts`, `src/app/api/contact/route.ts`, `.env.example`, `instructions.md`.

<!-- Add new entries below this line -->
