# Instructions for AI tools: the Saltline Pool Care website template

You are helping the owner of a real business turn this demo into their own website. They may know no code, so you do the code and speak to them in plain words.

Saltline Pool Care does not exist. Its people, prices, reviews, rating, routes, jobs, promises, insurance and office hours are all invented. The HTML, the styles, the scripts and the SEO are real, and they are the part worth keeping.

## 1. Four rules that come before everything else

1. **Never invent a fact.** No review, rating, number of reviews, price, year, name, job, distance, time, opening hour, qualification, membership, guarantee, insurance figure or award may go on the site unless the owner gave it to you. Not as an example, not "for now", not to fill a gap.
2. **No demo fact may stay.** For each claim on a page, ask: did the owner tell me this is true of them? If yes, write theirs. If no, delete the whole sentence, row, card or section, along with its heading, and note what you took out. Never leave a placeholder such as "[your price]" on a page.
3. **Keep the SEO.** Section 7 lists what must survive every edit.
4. **Edit, do not rebuild.** Change the words, facts, photos and links inside the HTML that is there. Keep the class names, `data-` attributes, `id`s and file structure. Do not move the site to a framework or redesign it unless the owner asks.

Reviews matter most. Publishing reviews that no customer wrote is against consumer law in the UK, and against a federal rule in the US. Take the same care with guarantees, insurance and qualifications: customers rely on them.

**What you may write yourself:** headings, wording, the order of things, and general advice you are sure is true for any business in this trade. **What you may not:** anything that says what this business is, has, did, charges or promises. Small words count: "free quote", "no contracts", "chemicals included", "same technician every week", "insured" and "back free within 48 hours" are promises, and the demo has them in buttons, headings, the moving strip and the phone bar.

The demo says "we", because fourteen technicians work there. If the owner works alone, "I" may be truer. Ask, and keep to one of them.

## 2. What is in this repository

```
pool-cleaning-website-template/
  AGENTS.md       this file
  SEO-NOTES.md    why each part of each page is there
  README.md       for the owner
  index.html                             home page
  weekly-pool-service.html               service page
  pool-cleaning-saguaro-heights.html     local area page
  about.html                             about page
  contact.html                           contact page
  how-much-does-pool-cleaning-cost.html  cost guide
  assets/css/about.css                   about page only
  assets/css/area.css                    area page only
  assets/css/contact.css                 contact page only
  assets/css/guide.css                   cost guide only
  assets/css/home.css                    home page only
  assets/css/service.css                 service page only
  assets/css/site.css                    shared styles, with the settings at the top
  assets/js/guide.js                     cost guide only: the price calculator
  assets/js/site.js                      menu, video, moving strip, plan prices, ZIP check, phone bar
  assets/fonts/                          the fonts, their stylesheet fonts.css and their licences
  assets/img/                            the photos
  assets/video/                          the video on the home page
```

There is no build step and nothing to install. Each page is one complete HTML file. `.nojekyll`, `.vercelignore` and `.assetsignore` tell hosts what is not part of the website: leave them. Every page loads `assets/css/site.css` first, then one small stylesheet of its own. The colours, fonts and spacing are settings at the top of `site.css`, under "1. Settings".

There are no shared templates. The header, menu, footer, phone bar and business details are written out in full in every page. **When you change one of them, change it in every page**, and put any new style for it in `site.css`, not in the stylesheet of one page.

## 3. How to do the job

**Is there a `facts.md` next to this file? Then the job has started.** Read it first, ask only about what is new or missing, and carry on with the pages that are left. This file describes the demo as it came, so some names and pages will have changed.

1. **Read** this file to the end, then the pages. `SEO-NOTES.md` explains why each part is there.
2. **Ask the owner everything in one message**, using section 4. Do not change a page until they answer. If they give you the address of their website or Google Business Profile and you can open it, collect the facts from it and show them what you found, so they can confirm it.
3. **Write a fact sheet** from their answers: one line for each fact. Save it as `facts.md` next to this file. Others may be able to read it, so leave out anything private, such as a home address. In a chat, show it in your reply. Every claim you put on the site must be on it. Add two short lists at the end: what is not known, and so not on the site, and general advice you wrote, for the owner to check.
4. **Say what you are about to do**, in a few plain lines: the pages you will finish, the sections that will go because there is no true fact for them, and the pages the menu links to that do not exist yet. Then carry on. Wait for an answer only if you would otherwise have to guess.
5. **Change the shared details in every page** with the list in section 5.
6. **Go page by page**, home page first, with section 6 and section 7 open. Read the whole page, not only the matches of a search. Change the words people see and the code in the same pass: title, description, structured data, `alt` text, map labels and `data-` values.
7. **Deal with the links** to pages that are not in the pack (section 8), then the photos, forms and fonts (section 10).
8. **Run the checks** in section 11. Fix what they find and run them again until they are clean.
9. **Report back** as section 12 says.

### If you finish only some of the pages

The owner may want two pages now and the rest later, or have nothing true to put on one. A page that still shows Saltline Pool Care must never go online. Some hosts publish everything in the repository, so delete each unfinished page, with the stylesheet and script that only it uses. Nothing is lost: it stays in the original at https://github.com/OmniFound/pool-cleaning-website-template. Then treat it like any other missing page: no links to it, and not in the sitemap. Tell the owner which pages are left to do.

### Where to work

Work in the owner's own copy, made with "Use this template", never in https://github.com/OmniFound/pool-cleaning-website-template itself. Make small commits that say plainly what changed. If you open a pull request, tell the owner what to press.

### If you can only read the files

A file's address is https://raw.githubusercontent.com/OmniFound/pool-cleaning-website-template/main/ and its name. Work on one page at a time, and ask for any file you cannot open.

- Give back every finished file whole, from the first line to the last, under its own file name, ready to save over the old one. Offer it as a download if you can. Never write "the rest stays the same".
- If a page is too long for one reply, say so and send it in numbered parts that join up exactly.
- Keep the fact sheet in view and use the same header, menu, footer and business details on every page.
- Say which checks you could not run because you could not see a file.

## 4. What to ask the owner

Send these as one message. Say that short answers are fine, that they can skip any they like, and that whatever they skip is left off the site, not guessed.

1. What is the business called, and what do you do? Are you a sole owner, an LLC or another kind of company? Should the site say "I" or "we"?
2. What phone number should customers call, can they text it, and what email address should they use?
3. What is your address, and can customers come to it? If you work from home, which town should the site say you are based in?
4. What are your office hours, on which days do you work, and how quickly do you reply to a message?
5. What web address will the site use, and where will it be hosted, if you know?
6. Do you have a website or a Google Business Profile now? Send me the link.
7. What plans do you sell, and what does each cost a month? What does a visit include, are the chemicals included, and what changes the price, such as pool size?
8. What one-off jobs do you do, such as green pools, filters, repairs or acid washes, and what does each cost?
9. Which towns and ZIP codes do you really cover, how far is each from you, and on which days? Which one would you like a full page for, and what jobs have you done there?
10. Who runs the business? Names, roles, and when each started. How many technicians are there, are they employees, and how are they trained?
11. When did the business start, and how? About how many pools do you look after each week?
12. Is there a contract? What do you promise if the water is not clear, or if you miss a visit?
13. What insurance do you hold? Do you have a state license or a certificate? Please give the numbers.
14. Please paste three or more real reviews, word for word, with the name shown, the date and where each was posted. What is your rating there today, from how many reviews?
15. Which finished jobs can I show? For each: the town, the month, what you did and how long it took. Do you have before and after photos of the same pool?
16. Which photos of your own pools, people and truck can you send? Is there a logo?
17. What do customers ask you most, and what do you answer?
18. Where should messages from the form on the website go?

## 5. Find and replace: the demo firm's details

Search every `.html`, `.css` and `.js` file, **from the top of the list down**: longer names come before the shorter names inside them.

| Find | What it is | Put instead | How often, where |
|---|---|---|---|
| `hello@saltlinepools.example` | email address | the owner's email | 25, every page |
| `https://saltlinepools.example` | web address | the owner's web address, with no slash at the end | 121, every page |
| `+14805550147` | phone number in `tel:` links and `data-tel` | their number, +1 form, no spaces | 40, every page |
| `+1-480-555-0147` | phone number in the structured data | the same number with dashes | 6, every page but `weekly-pool-service.html` |
| `(480) 555-0147` | phone number as people read it, and `data-phone` | their number as they write it | 44, every page |
| `Saltline Pool Care` | business name | their business name | 91, every page, `css/site.css`, `js/site.js` |
| `saltline-logo.png` | logo file in the structured data | their logo file, or delete `logo` | 4, every page but `weekly-pool-service.html`, `pool-cleaning-saguaro-heights.html` |
| `Saltline` | short name | their short name | 123, every page, the styles and scripts |
| `4820 E. Ironwood Drive` | street address, followed by Suite 6 | their address, or remove it if they have none to show | 22, every page |
| `E. Ironwood Drive` | their street, in directions and text | their street, or rewrite | 29, every page |
| `85399` | ZIP code of the office | theirs. It is also the example in `site.js` | 19, every page, `js/site.js` |
| `Copper Mesa` | home town | their town | 114, every page |
| `Arizona` | state | their state | 31, every page |
| `AZ` | state, short | their state | 32, every page |
| `Phoenix` | the real city nearby, mostly in the guide | their city, or remove | 24, `about.html`, `how-much-does-pool-cleaning-cost.html`, `css/site.css` |
| `Saguaro Heights` | town of the area page | a town they work in | 90, every page, `css/area.css` |
| `saguaro-heights` | the same in file names, ids and links | the same town. Rename the page | 27, every page |
| `Marco Reyes` | founder | a real person, or remove | 16, `index.html`, `about.html`, `how-much-does-pool-cleaning-cost.html` |
| `Jenna Ortiz` | service manager | a real person, or remove | 5, `about.html`, `how-much-does-pool-cleaning-cost.html` |
| `marco-reyes` | id and links for Marco | the same pattern with the real name | 5, `about.html`, `how-much-does-pool-cleaning-cost.html` |
| `Marco` | first name on its own | rewrite each sentence | 24, `index.html`, `about.html`, `how-much-does-pool-cleaning-cost.html`, `css/about.css` |
| `Jenna` | first name on its own | rewrite each sentence | 9, `about.html`, `contact.html`, `how-much-does-pool-cleaning-cost.html` |
| `Javier` | technician on the area page | a real person, or remove | 13, `pool-cleaning-saguaro-heights.html`, `about.html` |
| `2014` | year founded | their year, or remove | 28, every page |

- Arizona and Phoenix are real. The towns and their ZIP codes are not.
- On the contact page the email address is split for narrow screens: `hello@<wbr>saltlinepools.example`. Change both halves.
- The logo mark is `<symbol id="mark">`, drawn once near the top of the `<body>` on every page. Change it there and it changes all over that page.
- The pages are in American English with US dollars, ZIP codes and °F. For another country, change the spelling, `lang`, `inLanguage`, `og:locale`, the currency, `addressCountry`, the units, and the five-digit rule on the ZIP fields.

This only gets you started. It leaves sentences that are now wrong, such as a true town next to a made-up distance. Section 6 is for those.

## 6. Made-up facts to replace or delete

Every line here needs a true fact from the owner or has to go.

| What | In the demo | Where | If there is no true one |
|---|---|---|---|
| Promises | no contract, chemicals included, same technician, back free within 48 hours, reply in one business day, free quote | every page | Change the words wherever they appear, buttons and moving strip included |
| Rating | 4.9 from 412 Google reviews | every page but `contact.html`, `how-much-does-pool-cleaning-cost.html` | Remove it from the first screen, the reviews section, and the links to `#reviews` |
| Reviews | Lauren M., Rick T., Priya K., Mark D., Sandra P., Ana G. | every page but `contact.html`, `how-much-does-pool-cleaning-cost.html` | Remove the whole reviews section |
| Prices | $165 and $109 a month, $20 and $40 for bigger pools, $375, $135, $95, $450, $195 | every page but `about.html`, `contact.html` | Say how a quote works instead. Remove the plan picker, the tables, and the prices in the code |
| The cost guide | price ranges around Phoenix "from prices other services publish", a calculator, a worked example | `how-much-does-pool-cleaning-cost.html` | Leave the page out, with every link to it. The ranges for other firms are made up too |
| Insurance | insured, liability and workers' compensation | every page | Remove, the last line of the footer included |
| Team | 14 technicians, all employees, paid by the hour, trained for four weeks | `index.html`, `about.html` | Remove the names, the numbers and the promise |
| History and size | started in 2014 with one truck, about 900 pools a week, five dated events | every page | Keep only true dates. Two are enough for a timeline |
| Hours and days | office 7am to 5pm and Saturday 8am to noon, routes Monday to Saturday, a table of service days | every page | Remove from the page and from `openingHoursSpecification` |
| Jobs | the green pool in Desert Wells, cleared in four days, and every other job | every page but `contact.html`, `how-much-does-pool-cleaning-cost.html` | Remove the card or the whole section |
| The example texts | messages from the office, with Sam, Luis and readings | `index.html`, `weekly-pool-service.html`, `contact.html` | Keep only if the owner really sends them, marked as an example |
| Areas | seven towns within 15 miles, each with its distance and ZIP codes | every page but `pool-cleaning-saguaro-heights.html`, `how-much-does-pool-cleaning-cost.html` | List only towns they work in |
| Facts about the town | pool sizes, two in three saltwater, blossom, water temperature by month, HOA letters | `weekly-pool-service.html`, `pool-cleaning-saguaro-heights.html` | Rewrite from what the owner knows about a real town, or leave the page out |
| Words from the founder | the quote on the about page | `about.html` | Remove. Only the person's own words go in quotes |
| Dates | months in 2026 on jobs and reviews, "as they stand in December 2026", the dates on the guide | every page | Remove. For the guide, use the real day it goes live |

The advice on chlorine, pH, green water, storms and urgent problems is general, but it was written for the Arizona desert, and some of it is about safety. Ask the owner to check every line.

## 7. The SEO that must survive every edit

On every page:

- **One `<h1>`**, which names the service and the place, such as "Weekly pool service in Copper Mesa, Arizona". Then `<h2>` and `<h3>` in order.
- **Its own `<title>`**, under about 60 characters, starting with the service and the place, then the business name. **Its own meta description**, about 150 characters, true facts only. No two pages share either.
- **The short answer under the `<h1>`**: one or two sentences saying who the business is, what it does, where, and since when. Search engines and AI assistants quote these lines. Rewrite them with true facts and keep them short.
- **The web address** in `canonical`, `og:url` and every `url`, `item` and `@id` in the structured data. See section 8.
- **The sharing tags**: `og:title`, `og:description`, `og:image` (a full address starting https://) and `og:image:alt`, changed with the page.
- **The `robots` line** stays `index, follow`. Never add `noindex`.
- **Facts as text in the HTML**: prices, areas, opening hours, phone number, rating. Not in a picture, and not added by a script. The page must read fully with scripts off.
- **Links as real `<a href>` links** whose words say where they go.
- **Every image** keeps `width`, `height` and an `alt` that says what is in this picture. The first large photo keeps `fetchpriority="high"` and its `preload` line in the head. Photos further down keep `loading="lazy"`.
- **The same name, address and phone number**, written the same way, in the header, the page, the footer, the structured data and the owner's Google Business Profile.
- **`<html lang="en-US">`** must match the language you write in. The demo is in American English.

The contact and about pages are the exception: their `<h1>` and title name the business.

Structured data is the `<script type="application/ld+json">` block in the head:

- It must be valid JSON, and it may only say what the page also shows. No true value? Delete the property, not just its value.
- Keep the `@id` pattern (`https://saltlinepools.example/#business` and so on) with the new address. The pages refer to each other through it, so the id of the business must be identical everywhere.
- **Questions**: the `FAQPage` block holds the same questions and answers as the page, word for word. Change both together. Delete a question from one and delete it from the other.
- **Breadcrumbs**: `BreadcrumbList` matches the trail shown at the top of the page.
- **The business type** is `["LocalBusiness", "HomeAndConstructionBusiness"]`. There is no type for pool cleaners at schema.org, so this is right for them.
- Add `geo` if customers can visit, and `sameAs` with the links to the Google Business Profile and real social pages.
- `priceRange` is made up, and `logo` and `image` are demo files. Give true ones or delete them.
- **Someone who works from home:** name the town and leave the street out of the page. Delete `streetAddress`, but keep `addressLocality`, `addressRegion` and `addressCountry`. The directions go too.
- **Never add `aggregateRating` or `review` for the business itself.** Google does not show stars for reviews of a business on its own site. Real reviews stay on the page as text.
- `areaServed`, `hasOfferCatalog`, `openingHoursSpecification`, `founder` and `foundingDate` follow the same rule as everything else: true, and shown on the page, or deleted.
- On the guide, `author` and `reviewedBy` must be real people who wrote and checked it.

Comments that start `SEO:`, `Local:`, `Speed:` or `Images:` say why a part is there. Anyone can see them in the page source, so rewrite or delete any that mention the demo's facts.

## 8. Pages, web addresses and links

| File | What it is | Address in the code |
|---|---|---|
| `index.html` | Home page: services, before and after, a weekly visit, plans and prices, reviews, areas, questions | `/` |
| `weekly-pool-service.html` | Page for one service, weekly pool service: the visit, the text, plans, service days | `/weekly-pool-service` |
| `pool-cleaning-saguaro-heights.html` | Page for one town, Saguaro Heights: pool day, jobs, what pools there are like | `/pool-cleaning-saguaro-heights` |
| `about.html` | About page: the founder, routes, team, trucks, promises | `/about` |
| `contact.html` | Contact page: phone, email, hours, quote form, directions, urgent problems | `/contact` |
| `how-much-does-pool-cleaning-cost.html` | Guide: what pool cleaning costs, with a price calculator | `/how-much-does-pool-cleaning-cost` |

**The address in the code must be the address the page opens at.** The demo leaves `.html` off. Pick one way and use it for `canonical`, `og:url`, the structured data and the sitemap:

- Cloudflare drops `.html` by itself: use `https://www.example.com/about`.
- Not sure where the site will live, or it is ordinary web hosting: use the file name, `https://www.example.com/about.html`.
- The home page is always `https://www.example.com/`.

Links between pages use file names, so the site also works from a folder. Keep them that way. If you rename a page, such as `pool-cleaning-saguaro-heights.html` to `pool-cleaning-mesa.html`, change every link to it.

Add two small files next to `index.html` at the end: `sitemap.xml`, listing the full address of each page that exists, and `robots.txt`, with `User-agent: *`, `Allow: /` and a `Sitemap:` line.

### Links to pages that are not in the pack

The menu, footer and text link to these 17 pages, which do not exist yet. When the site goes online, **no link may lead to a missing page.** For each one, either build the page from true facts, or remove the link. Where the link is the name of a service or a town, keep the words as plain text: `<span>` in place of `<a>`. Only links are styled in those lists, so give the `<span>` the same look in `site.css` (`.towns a`, `.footer nav a`).

| Missing | Linked from | What to do |
|---|---|---|
| `green-pool-cleanup.html`, `filter-cleaning.html`, `pool-equipment-repair.html`, `acid-wash.html`, `pool-inspections.html` | every page | Service pages. Build one for each service the owner sells, from a copy of `weekly-pool-service.html` |
| `pool-cleaning-copper-mesa.html`, `pool-cleaning-ironwood-hills.html`, `pool-cleaning-palo-verde-ranch.html`, `pool-cleaning-desert-wells.html`, `pool-cleaning-quail-creek.html`, `pool-cleaning-agave-park.html`, `pool-cleaning-sunstone.html` | every page | Town pages. Build one only where the owner has real jobs to show. Otherwise the town name as plain text. The home page can serve the home town |
| `service-area.html` | every page | Point to `index.html#service-area` (on the home page itself, `#service-area`). The ZIP check uses it as its `action` |
| `reviews.html` | every page | Point to `index.html#reviews` (or `#reviews`), or to their reviews on Google |
| `guides.html` | every page | With one guide, link straight to the guide. Change the breadcrumb on the guide too |
| `privacy.html` | every page | Needed if there is a form. Draft it, and the owner checks it |
| `terms.html` | every page | Remove, unless the owner has terms |

To build a page, copy the closest one, then write it fresh. A service page needs its own steps, prices, jobs and questions. A town page needs facts that are only true of that town. Pages that differ only in the name of the town do not help anyone, and search engines leave them out.

## 9. Parts that are tied together

If you remove or change one, change the other.

- **The plan picker** on the home and service pages, and the calculator on the guide, work from `data-price`, `data-add` and `data-cost` on the inputs. The same prices are in the visible labels, the tables, the answer shown before anyone clicks, the questions and the structured data. Change them all.
- **"Do you cover my area?"** on the home and contact pages reads the ZIP codes from `data-zips` and the town from `data-town` on the links in the list of towns. If you turn a town into plain text, the check no longer knows it: remove the form, or keep the links. Its number is in `data-phone` and `data-tel`.
- **The moving strip** under the first screen of the home page holds towns and promises twice, so it can loop. Keep both halves the same.
- **The video** on the home page loads after the page, on wide screens only, over the still photo `hero-poster`. To remove it, delete the `<video>` and the button after it: the photo stays. If you change the photo, remove the video too: it starts from the same picture.
- **Before and after** needs two true photos of the same pool from the same spot. Without them, remove the section.
- **The maps** on the home, area, about and contact pages are drawings of made-up towns, routes and streets. Remove each `<svg>` with its caption. A link to the place on Google Maps does the same job.
- **The list of services** appears on the home page, in the footer, in the structured data and in the `<select>` of every form. Keep them the same.
- **License numbers.** Some states ask certain trades to show one on their advertising. Tell the owner to check. Never show a home address without their say-so.
- **The phone bar** at the foot of small screens links to `#quote` and the phone number. If a page has no form, change or remove that button.
- A link to a section, such as `href="#plans"`, stops working when that section goes. Search for links to every `id` you remove.

## 10. Photos, forms and fonts

**Photos.** The pictures were made for this demo. They do not show the owner's work, people or premises, so a caption or `alt` text that says they do is false. Swap them for the owner's own photos where you can. If there are none yet, a demo picture may stay for now as decoration, with no caption, an `alt` that only says what is in it, and only if it fits the business. Never use a demo pool as an example of finished work, above all not as before and after. `service-testing`, `service-filter` and `service-tile` make the best stand-ins. Give a photo a new file name only when no page uses the old one.

Each photo is in `assets/img/` in two sizes and two formats, such as `service-weekly-768.avif` and `.webp`. To swap one:
1. Save the new photo in `assets/img/`, cropped to the same shape, about 1536 pixels wide and under 300 KB, with a plain file name that says what it shows.
2. In its `<picture>`, point the `<img src>` at it, correct `width` and `height`, and write a new `alt`. If you have only one file, delete the `<source>` lines above the `<img>`.
3. If it is the first photo on a page, change the `preload` line in the head too (or delete it), and `og:image` with its size and `alt`.

Some photos are on several pages, so search for the file name before you change one.

**The video** (`assets/video/hero-water.webm` and `.mp4`) and the still `hero-poster` come from "pool drone shot" by Ramon Martinez on Pexels, https://www.pexels.com/video/pool-drone-shot-16580831/. The Pexels licence allows use on a website and in a template, and no credit is needed. It does not allow selling or sharing it on its own, or using it in a trademark.

**Forms.** There is a quote form on every page but the about page. Its `action` is `#`, so it goes nowhere. Until a form is connected, nothing a customer types will reach the owner. A web page cannot send an email by itself, so "just send it to my email" needs one of these:
- **A form service**, such as Formspree: the owner opens an account and gets a web address. Put it in the form's `action` and keep `method="post"`.
- **Netlify**, if the site is hosted there: add `netlify` and a `name` to the `<form>`, remove `action="#"`, and turn on form detection in the site's settings.
- **The host's own form script**, if it has one.
- **No form for now**: the right choice until the owner has picked one of the others. Take out the `<form>`, keep the section and its `id`, so the buttons that lead to it still work, and fill the space with the phone number, an email link and what to put in the message. Offer to add the form later.

The ZIP check and the price calculator are not messages to the owner: leave them as they are, or remove them. Keep every `<label>`, `name` and `autocomplete`, and send a test message before the site goes live. A form collects personal details, so the site needs a true privacy notice. You can draft one, and the owner must check it.

**Fonts.** Outfit (headings, 500 to 700) and Albert Sans (text, 400 to 700) are files in `assets/fonts/`, so the pages ask no other server for anything. For other fonts, add their WOFF2 files there and to `fonts.css`, then change the names in `site.css` and the font `preload` lines in every page. Keep the `OFL` licence of each font you keep. When a page is opened from a folder, Chrome logs that a font preload was blocked: that is harmless.

## 11. Checks before you say it is finished

Run these on every page. If you can run code, write a script for checks 2 to 6 and do not commit it.

1. **Nothing left of the demo.** Both searches should find nothing, in text, code or comments. Look at the file names too:

```
grep -rnE --include='*.html' --include='*.css' --include='*.js' '[Ss]altline|Copper Mesa|copper-mesa|Arizona|\bAZ\b|Phoenix|[Ss]aguaro|Ironwood|ironwood|Palo Verde Ranch|palo-verde-ranch|Desert Wells|desert-wells|Quail Creek|quail-creek|Agave Park|agave-park|Sunstone|sunstone|Marco|marco|Reyes|Jenna|jenna|Ortiz|Javier|Luis|Lauren M|Rick T|Priya K|Mark D|Sandra P|Ana G|555|\b854[0-9][0-9]\b|85399|Sotol|Cactus Wren|Marigold Lane|Ocotillo|Javelina|Brittlebush|Cholla Ridge|Desert Bloom|Granite Peak|Mesquite Bend|Sonoran Trails|Mesa del Sol|Copper Ridge|Old Town|\.example' .
grep -rnE --include='*.html' --include='*.js' '2014|\b412\b|4\.9|\b900\b|\$(165|109|375|135|450|195|95)\b|1[45] (miles|technicians|trained)|48.hour|(January|February|March|April|May|June|July|August|September|October|November|December) ([0-9]+, )?202[0-9]' .
```

   No search tool? Read each page and look for those names and figures. A match that is true of the real business is fine, but look at each one. If the owner does not clean pools, search for the demo's own words too: `pool|chlorine|filter|gallon|algae|technician|route|tile line`.
2. **Every link works.** Each `href`, `src`, `srcset` and `action` points at a file that exists, and each `#` link at an `id` on that page. Delete photos, styles and scripts that no page uses.
3. **The structured data parses** as JSON, uses only the new web address, and matches the page. Each question and answer is the same in both places.
4. **One `<h1>` per page.** Titles and descriptions are all different and the right length.
5. **Each `canonical` and `og:url`** is the address the page will open at.
6. **Every image** has `width`, `height` and an `alt` that is true of that picture.
7. **Every fact is on the fact sheet.** Read each page from top to bottom, including the head, as a stranger would. Stop at each name, number, date, price, place and promise and find it on the sheet. If it is not there, delete it.
8. **Look at it** in a browser if you can, on a wide screen and on a phone 360 pixels wide. No gap where a section was, no empty heading, no broken photo. The business name and the menu button fit on one line on the phone. Rows of cards still fill the width: `.quotes` in `site.css` is set for three reviews across and `.bignums` for four figures, so fewer of either needs fewer columns.

## 12. What to tell the owner at the end

In plain words, and short:
- the pages that are ready, and what you changed
- what you took out because there was no true fact for it, so they can send one later
- what they must still do: photos, the form, the privacy notice, pages not built yet
- anything you were unsure of, and any general advice they should check
- how to put it online: "Put it online" in `README.md`
