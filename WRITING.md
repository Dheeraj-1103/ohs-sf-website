# Managing the site's content

Everything you can read on ohs.foundation is kept in plain text files: Markdown and YAML. You don't need to touch HTML or know Hugo. Edit a file, commit, and Netlify publishes the change within a minute or two.

**Contents**

1. [Where content lives](#1-where-content-lives)
2. [Editing basics](#2-editing-basics): YAML, Markdown, links, icons, preview and publish
3. [Across the whole site](#3-across-the-whole-site): menu, footer, newsletter band, 404, shared links
4. [Home page](#4-home-page) · [Foundation](#5-foundation-page) · [Projects](#6-projects-page) · [Community](#7-community-page) · [Welcome](#8-welcome-page)
5. [Blog](#9-blog)
6. [Members](#10-members)
7. [Quick reference](#11-quick-reference)
8. [When something goes wrong](#12-when-something-goes-wrong)

---

## 1. Where content lives

| File | What's in it |
|---|---|
| `content/_index.md` | Home page text |
| `content/foundation.md` | Foundation page text |
| `content/projects.md` | Projects page heading and "Get involved" band |
| `content/community.md` | Community page text |
| `content/welcome-to-community.md` | The page new newsletter subscribers land on |
| `content/blog/_index.md` | Blog page heading, plus the purple band at the end of every post |
| `content/blog/<post>/index.md` | One blog post, with its images beside it |
| `data/pillars.yaml` | The three pillars and every project card (used on Home, Projects and in the footer) |
| `content/members.md` | Members page text: heading, the three logo bands, and the membership options (prices and benefits) |
| `data/members.yaml` | Member and supporting organisations, their tiers and logos (Members page and the home page strip) |
| `data/authors.yaml` | Blog authors: name, role, LinkedIn and GitHub (photo comes from GitHub) |
| `data/events.yaml` | Conferences pinned to the Community page's event list |
| `hugo.yaml` | Menus, footer, the "Stay in the loop" band, the 404 page, site name, shared links and emails |
| `i18n/en.yaml` | Small interface labels such as "Latest" and "Share this post" |

Each page file in `content/` starts with a block between two `---` lines (the *front matter*). That block holds the page's title, its search and share description, and **all of its text**, organised top to bottom in the order the sections appear on the page. Section names match what you see:

```yaml
---
title: Foundation
description: "An independent, community-owned software foundation …"

hero:                                   ← the big heading at the top
  label: The next chapter               ← the small label above it
  heading: An independent, community-owned software foundation.
  lead: We're transitioning the current Open Health Stack …

governance:                             ← the "Governance" section
  heading: Balanced voices, transparent decisions.
  cards:                                ← a list: one entry per card
    - icon: users
      color: core
      title: External Advisory Council
      text: Voices from multilaterals, NGOs and Ministries of Health …
---
```

The words used throughout:

- **label**: the small all-caps label above a heading.
- **heading**: the heading.
- **lead**: the larger intro paragraph under it.
- **text**: an ordinary paragraph.

**The layout and design aren't in these files.** You change what the page says, not how it looks. A section left out of the file simply isn't shown.

---

## 2. Editing basics

### YAML: the rules that matter

- Indent with **spaces, never tabs**. Items in the same list or block line up exactly.
- **Lists** are lines starting with `- `. To add a card, tier or button, copy an existing entry, including all of its indented lines, and edit it. To remove one, delete the entry. Order in the file is order on the page.
- **Long text** can run over several lines after `>-`. Indent the following lines and they're joined into one paragraph:

  ```yaml
  text: >-
    This sentence continues
    on the next line.
  ```

- **Quote text** (`"…"`) if it contains a colon followed by a space or ends with a colon, starts with `@`, `#`, `*`, `[` or a quote, or is a number you want kept as text: `title: "Step 2: Save the calls"`.
- `#` starts a comment, a note to people that the site ignores.
- Short items can sit on one line in braces: `{ label: Join now, url: /community.html }`.

### Markdown inside text

Every `text`, `lead` and `note` field accepts Markdown:

| Write | Get |
|---|---|
| `**bold**` | **bold** |
| `*italic*` | *italic* |
| `[Discord](@discord)` | a link |

### Links

Anywhere a URL goes (`url:` fields, menu items, links in Markdown) you can use:

| Write | Goes to |
|---|---|
| `/projects.html`, `/members.html#membership` | a page on this site, or a section of it |
| `#events` | a section of the same page |
| `https://…` | another website |
| `@discord`, `@calendar`, `@github`, `@lfxEnrollment`, `@linuxFoundation`, `@netlify` | the shared links set in `hugo.yaml` → `params.links` |
| `@email:general`, `@email:membership`, `@email:proposals` | an email to the addresses in `hugo.yaml` → `params.contact` |

With shared links, a change (say, a new Discord invite) is made once in `hugo.yaml` and every page follows. Add your own under `params.links` and use them as `@name`.

### Buttons

```yaml
buttons:
  - { label: Join the community, url: /community.html, style: primary, icon: arrow-right-17 }
  - { label: Explore the repositories, url: "@github", style: ghost, newTab: true }
```

- **style**: `primary` (solid indigo), `ghost` (outlined), `light` (white, for purple bands) or `on-dark` (outlined, for purple bands).
- **icon** (optional): `arrow-right-15`, `arrow-right-16`, `arrow-right-17` or `arrow-right-18` for a plain arrow; `arrow-ext-14` or `arrow-ext-16` for the "opens elsewhere" arrow. The number is the size.
- **newTab: true** (optional): opens an external link in a new tab.

### Icons

Cards with a small rounded icon take `icon:` and an optional `color:`.

- **icon**: `building`, `banknote`, `bulb`, `wrench`, `users`, `balance`, `document`, `x-circle`, `calendar`, `chat`, `code`, `spark`, `globe`, `dollar`, `layers`, `search`, `monitor`, `phone`, `desktop`, `shield`, `chart`, `pulse`, `checkbox`, `hub`, `plus`.
- **color**: `core` (teal-blue), `toolkit` (teal) or `ai` (violet). Leave it out for the default indigo.

An unknown icon name stops the build, and the message lists the valid names.

### Preview, then publish

```bash
hugo server            # → http://localhost:1313, refreshes as you save
hugo server -e demo    # the same, plus sample members and sample blog posts
```

Commit and push to `main` to publish. To check first, push a branch and open a pull request; Netlify adds a preview link. If a change has a mistake, the build stops and the live site stays as it was (see [section 12](#12-when-something-goes-wrong)).

---

## 3. Across the whole site

All in **`hugo.yaml`**:

| To change… | Where in `hugo.yaml` |
|---|---|
| **Top menu** (Foundation, Members, Projects, Docs, Labs, Community, Blog) | `menus:` → `main:`. Items appear in `weight` order. `identifier` must match the page's name (e.g. `community`) so the menu highlights the page you're on. |
| **Become a member** button in the header | `params:` → `header:` → `button:` |
| **"Stay in the loop" band** above the footer | `params:` → `newsletter:` |
| **Footer** text | `params:` → `footer:` (`about`, `copyright`, `hostedBy`, `poweredBy`) |
| **Footer** columns and links | Column headings: `params:` → `footer:` → `columns:`. Links: `menus:` → `footerFoundation`, `footerProjects`, `footerCommunity`. The Projects column lists the pillars from `data/pillars.yaml` first. |
| **"Page not found"** page | `params:` → `notFound:` |
| **Shared links** (Discord, calendar, GitHub, LinkedIn, LFX enrolment…) | `params:` → `links:` |
| **Contact emails** | `params:` → `contact:` |
| **Newsletter and working-group sign-up forms** | `params:` → `emailOctopus:`. These are the EmailOctopus form IDs; the form fields, consent text and thank-you messages are edited in EmailOctopus. |
| **Site name** read out by screen readers for the logo in the header and footer (the logo itself is a picture, see below) | `params:` → `brand:` |
| **Site description** (used when a page has none of its own) | `params:` → `description:` |

Elsewhere:

| To change… | Edit |
|---|---|
| A page's **browser-tab title** and **search/share description** | `title:` and `description:` at the top of its file in `content/`. The home page tab title is `pageTitle:` in `content/_index.md`. |
| **Default share image** (what LinkedIn, WhatsApp, X and others show for pages other than the blog; the blog has its own, see [Sharing on social media](#sharing-on-social-media)) | Replace `assets/images/og-default.png`, keeping the name; 1200 × 630 px. |
| **Logo** in the header and footer | `assets/brand/`: the official files from the brand guidelines. Replace them only with new official files (keeping the names); don't edit them by hand. |
| **Site icon** in the browser tab | `static/favicon.svg` (and `static/apple-touch-icon.png`, 180 × 180, for phones). Both are the official mark. |
| **Short links** such as `ohs.foundation/get-involved` | `netlify.toml` → the `[[redirects]]` blocks. Copy one to add another. |
| **Small interface labels** ("Latest", "Read the post", "Share this post", "min read", "Loading upcoming events…") | `i18n/en.yaml` |

---

## 4. Home page

**`content/_index.md`**, top to bottom:

| Block | What it is |
|---|---|
| `announcement` | The "New" pill above the headline. It points to the newest blog post automatically (see `announce` in [Write a post](#write-a-post)). To announce something else instead, set both `text` and `url`; remove them to go back to the newest post. `tag` is the label ("New"). Delete the block to hide the pill. |
| `hero` | `label`; `heading` plus `headingAccent` (the coloured end of the headline); `lead`; `buttons`; `badge` ("Hosted by the Linux Foundation") |
| `diagram` | Labels of the diagram beside the headline, the colours of its small app tiles, and the standards chips at its base. The pillar names and short descriptions in it come from `data/pillars.yaml`. |
| `pillars` | Heading and intro of the "Three pillars" section, and its button label. The three cards themselves come from `data/pillars.yaml` (the `home:` block of each pillar). |
| `why` | "Why a foundation": heading, intro and the four cards (`icon`, `title`, `text`) |
| `members` | Label, heading and link of the logo strip of premier members and strategic partners. The strip appears once `data/members.yaml` has (approved) members in a tier marked `showOnHome: true`. |
| `cta` | The purple "The ask" band: `label`, `heading`, `lead`, `buttons` |

---

## 5. Foundation page

**`content/foundation.md`**, top to bottom:

| Block | What it is |
|---|---|
| `hero` | Top heading and intro |
| `mission` | "The charter · North star" box |
| `charter` | Heading and intro; `commitments` (the numbered cards, numbered automatically 01, 02, … in list order); `boundary` (the "no complete products" box) |
| `governance` | Heading and intro; `cards` (`icon`, `color`, optional `meta`, `title`, `text`, optional `bullets`) |
| `model` | "Why this model": heading and `items` |
| `membership` | A short section pointing to the Members page, where the membership options now are: `label`, `heading`, `lead` and `buttons`. Old links to `/foundation.html#membership` are sent on to `/members.html#membership`. |

---

## 6. Projects page

| Part | Edit |
|---|---|
| Top heading and intro | `content/projects.md` → `hero` |
| "Get involved" band at the bottom | `content/projects.md` → `involved` |
| Each pillar band (tag line, heading, description, GitHub collection link) | `data/pillars.yaml`, the `projects:` block of each pillar |
| The project cards | `data/pillars.yaml` → `projects:` → `items:` |

**Add, change or remove a project card.** Copy an item under the right pillar's `items:`:

```yaml
    - name: FHIR Info Gateway
      kind: Gateway                     # small tag at the top of the card
      icon: shield                      # any icon from "Icons" above
      description: >-
        A privacy-preserving access layer that ensures only relevant
        healthcare workers can reach the patient data they need.
      status: Active                    # text next to the coloured dot
      statusStyle: active               # dot colour: active, maintenance, incubating, proposed
      tech: Java · Proxy                # optional
      link: https://github.com/ohs-foundation/fhir-gateway
      linkLabel: View repository
```

- `openCall: true` gives the dashed "Propose an initiative" card style.
- Links starting with `http` get the "opens elsewhere" arrow.

**Rename a pillar or change its status.** Edit `name` or `status` in `data/pillars.yaml`. That updates the home diagram, the home cards, the Projects page and the footer together.

---

## 7. Community page

**`content/community.md`**, top to bottom:

| Block | What it is |
|---|---|
| `hero` | Top heading and intro |
| `join` | "Show up. Join the conversation.": the two `options` (calls, Discord), each with a `link`; `mailingList` (the text and button above the sign-up link) |
| `involved` | "Four ways to build with us": the `cards`, each with a `link` |
| `workingGroups` | Text above the working-group sign-up form, and the `note` pill |
| `events` | Heading and intro; `calendarText` (with a link to the calendar); `calendarButton`; the labels of the four `filters` |
| `cta` | The purple "Help build the future…" band: `label`, `heading`, `lead`, `buttons` |
| `subscribe` | Text above the newsletter sign-up form at the bottom |

### Events

- **Community calls and working-group meetings appear automatically** from the public community Google Calendar. Add, move or cancel them in Google Calendar and the site follows within about 10 minutes. Events with "Community call" in the title are labelled *Community call*; other online events *Working group*; events with a street address *In-person*.
- **Conferences and other one-off events** pinned to the list go in **`data/events.yaml`**:

```yaml
pinned:
  - title: "Global Digital Health Forum '26"
    when: "2–4 Dec 2026"          # shown exactly as written
    endDate: 2026-12-04           # the row disappears after this day
    location: "Bangkok, Thailand"
    category: in-person           # in-person, community or working-group
    note: "Optional text. [Links](@email:general) are allowed."
```

---

## 8. Welcome page

**`content/welcome-to-community.md`**: the page new newsletter subscribers are sent to (set in EmailOctopus). It isn't in the menus and is hidden from search engines.

- `hero`: `badge`, `heading`, `lead`.
- `cards`: each has a `title` and a `text` written in Markdown, which can include paragraphs, numbered lists (`1.`) and bullet lists (`-`). A card can also have a `button`.
- `note`: the closing line.

The welcome **email** EmailOctopus sends is kept in `email-templates/welcome-email.html` for reference only. Changing that file doesn't change the email; edit it in EmailOctopus.

---

## 9. Blog

### Write a post

**1. Create a folder** in `content/blog/`. **The folder name becomes the URL**, so use short lowercase words joined by dashes:

```
content/blog/gdhf-2026-recap/      →  https://ohs.foundation/blog/gdhf-2026-recap.html
  index.md          ← the post
  cover.jpg         ← cover image, 2400 × 1260 px
  panel-photo.jpg   ← any other images
```

File names are case-sensitive (`Cover.JPG` isn't `cover.jpg`); lowercase names without spaces are safest. With Hugo installed, `hugo new content blog/gdhf-2026-recap` creates the folder and `index.md` from the template.

**2. Start `index.md` with this block:**

```markdown
---
title: "GDHF 2026: what we heard in Bangkok"
date: 2026-12-08
author: "Fred Hersch"
category: "Events"
summary: "One or two sentences. Shown on the blog page and as the preview text when the post is shared (LinkedIn, WhatsApp, X …)."
cover: cover.jpg
coverAlt: "The OHS community gathering at GDHF 2026"
draft: false
---
```

| Field | What it does |
|---|---|
| `title` | The post title. Keep the quotes. |
| `date` | The date shown on the post, `YYYY-MM-DD`. Posts are ordered by it, and the newest one is featured at the top of the blog page. Publishing is controlled by `draft`, not by the date. |
| `author` | Who wrote it. Either a key from `data/authors.yaml` (e.g. `fikri-milano`), which shows a linked byline and an "About the author" box with photo and links (the box is currently turned off site-wide: `params.blog.authorBox` in `hugo.yaml`), or plain text (e.g. "the OHS-SF team"), shown as "By …". See [Authors](#authors). |
| `category` | A short label such as *Foundation news*, *Events* or *Releases*, shown as a tag. |
| `summary` | The teaser on the blog page and the text in social-media previews (LinkedIn, WhatsApp, X …). |
| `cover` | File name of the cover image in the post folder (JPG, PNG or WebP). Strongly recommended: it's the picture on the blog page and in social-media previews. Without one, the blog page shows the default illustration. |
| `coverAlt` | A short description of the cover image for screen readers. |
| `draft` | `true` keeps the post off the live site; `false` publishes it. |

Optional extras:

| Field | What it does |
|---|---|
| `subtitle` | A longer line under the title on the post page. Defaults to `summary`. |
| `badge` | The chip next to the author on the post page. Defaults to `category`. |
| `shortTitle` | A shorter title for the browser tab. Also used for the home page "New" pill while this is the newest post. |
| `announce` | A different line for the home page "New" pill while this is the newest post (e.g. "New research: the FHIR tax is shrinking"). Defaults to `shortTitle`, then the title. |
| `readMore` | The link text on the blog page card. Defaults to "Read the post". |
| `coverCaption` | A caption under the cover image. |
| `cardImage` | File name of a narrower picture (4:3, e.g. 1600 × 1200 px) in the post folder, shown on the blog page's featured card instead of the cover, so the blog page and the post page don't show the same picture. It also gives the card's text more room. Without it, the card uses the cover. |
| `shareImage` | File name of a picture in the post folder to show in social-media previews instead of the cover. Use it for a post without a cover, or when the preview should differ from the cover (say, a card with the title on it). 2400 × 1260 px, like covers. |
| `coverFocus` | Which part of the cover to keep if it isn't 1.91 : 1 and has to be trimmed on the blog page and in social-media previews: `center` (default), `top`, `bottom`, `left`, `right`, `top-left`, `top-right`, `bottom-left` or `bottom-right`. |

**3. Write the post in Markdown:**

```markdown
**Start with a bold sentence.** It's styled as the post's lead-in.

Normal paragraphs, **bold**, *italic*, [a link](https://example.org).

## A section heading

## A heading with a small label above it {kicker="What we're building"}

- **Bullet lists** get the site's left-rule style.
- **Start items with bold text** for a definition-list feel.

1. Numbered lists work too.

![What the image shows](panel-photo.jpg "Optional caption under the image")

> A sentence worth pulling out. It renders as a large pull quote.
>
> — Who said it

| Metric     | Before | After    |
|------------|--------|----------|
| Total cost | $0.84  | **$1.46** |
```

Tables: on phones, a wide table scrolls sideways inside its own box, so the page never gets wider than the screen. A highlighted box goes in `{{< callout >}} … {{< /callout >}}` (its last paragraph stands out), and a closing call-out at the end of a post (the last paragraph set large and bold) in `{{< closer >}} … {{< /closer >}}`.

Video:

```markdown
{{< youtube dQw4w9WgXcQ >}}        ← the ID from the YouTube URL
{{< vimeo 123456789 >}}
{{< video src="clip.mp4" caption="Short clip" >}}   ← a small file in the post folder
```

Use YouTube or Vimeo for anything longer than a few seconds, because large video files slow down the repository. Large photos are fine; the site resizes and compresses them automatically.

**4. Preview** with `hugo server` (open `/blog.html`; add `-D` to include drafts). **5. Publish**: set `draft: false`, commit and push.

### Cover image size

Make covers **2400 × 1260 px**: any image at the 1.91 : 1 shape works, but it should be at least 1200 × 630. That's the shape LinkedIn, Facebook, X and WhatsApp use for link previews, and the blog page uses the same shape, so an image of this shape is never cropped anywhere.

- **On the post page** the cover is always shown whole, whatever its shape.
- **On the blog page and in social-media previews** a cover of a different shape is trimmed to fit, evenly from the centre by default. Use `coverFocus` to keep a different part.
- **Dark mode:** visitors whose device is set to dark (or who pick it with the sun/moon button) see pictures on a dark page. Give images a solid background rather than a transparent one, so dark text or lines in them stay visible.

### Sharing on social media

Paste a post's URL anywhere people share links: LinkedIn, Facebook, X, WhatsApp, Slack, Teams, Discord, Telegram, iMessage and others. Each fills in a preview card (image, title and summary) automatically from the post; there is nothing to set up per network. Every post also has a **LinkedIn** share button and a **Copy link** button at the bottom.

- **Image:** the post's `shareImage` if it has one, otherwise its cover. A post with neither uses the blog's default share image (`assets/images/og-blog-default.jpg`, also used when the blog page itself is shared). To change that default, replace the file keeping its name, or point `blogShareImage` in `hugo.yaml` at another file; 2400 × 1260 px. The site crops every share image to 1200 × 630 and keeps it small enough for WhatsApp, which drops large preview images.
- **Title and text:** the post's `title` and `summary`.
- **X:** if the foundation has an X account, put its handle in `hugo.yaml` → `params.social.x` and X cards will credit it.

Networks remember a preview the first time a link is shared. If you change the image or summary afterwards, refresh it: LinkedIn's [Post Inspector](https://www.linkedin.com/post-inspector/) and Facebook's [Sharing Debugger](https://developers.facebook.com/tools/debug/) fetch the page again; X and WhatsApp update on their own after a while. Deploy Previews let these preview bots in (search engines stay out), so you can check a card before a post goes live. The blog's RSS feed is at `/feed.xml`.

### Authors

People who write for the blog are listed once in `data/authors.yaml`; a post then just names the key:

> **Note:** the "About the author" boxes at the end of posts are turned off for now (`params.blog.authorBox: false` in `hugo.yaml`). Bylines still link to the authors. Set it to `true` to bring the boxes back.

```yaml
fikri-milano:
  name: Fikri Milano
  role: "Senior Software Engineer at Ona · Maintainer of Open Health Stack (Linux Foundation)"
  linkedin: https://www.linkedin.com/in/fikri-milano   # the byline name links here
  github: FikriMilano                                   # adds a GitHub link and the photo
  # photo: fikri-milano.jpg   # optional: a file in assets/authors/ instead of the GitHub picture
```

```yaml
author: fikri-milano     # in the post's front matter, or a list: [fikri-milano, jing-tang]
```

- **Multiple authors:** can be passed as a YAML list (`author: [fikri-milano, jing-tang]`), creating byline links and author boxes for each.
- **Photo:** taken automatically from the author's GitHub profile picture when the site is built, resized and served from ohs.foundation (visitors' browsers never contact GitHub). A changed GitHub picture shows up on the next build. To use a different photo, put a square image in `assets/authors/` and set `photo:`. Without either, the box shows a placeholder silhouette.
- **If GitHub can't be reached** during a build, the site still builds: the box shows the placeholder and the build log has a warning.
- **Role** is one line you write by hand (LinkedIn can't be read automatically).
- Plain text such as `author: "the OHS-SF team"` still works; it just shows "By the OHS-SF team" with no box.

### Blog page text

In **`content/blog/_index.md`**:

| Block | What it is |
|---|---|
| `hero` | The blog page heading and intro |
| `moreLabel` | The "More posts" divider above earlier posts |
| `postCta` | The purple band at the end of every post |

The home page "New" pill points to the newest post automatically. To point it somewhere else, set `text` and `url` under `announcement` in `content/_index.md`.

---

## 10. Members

The **Members page** (`/members.html`) shows every organisation's logo, in three bands (Foundation members, supporting organisations, advisory support), followed by the **membership options** (`#membership`). The **home page** also has a logo strip for the tiers marked `showOnHome: true` (premier members & strategic partners). Cards show the logo only, linking to the organisation's site.

The organisations and their logos are in **`data/members.yaml`**; the page's text, bands and membership options are in **`content/members.md`**.

### Add an organisation

1. Put the logo in `assets/members/`. SVG is best; PNG, JPG and WebP work too (transparent background, at least 140 px tall, without empty space around it). Use a lowercase name without spaces.
2. Add an entry under `members:`:

```yaml
members:
  - name: Example Health          # the logo's alt text (read out by screen readers)
    tier: supporters              # a tier id from the tiers list
    url: https://example.org      # optional: makes the card a link
    logo: example-health.svg      # optional: without it, the initials are shown
    logoDark: dark/example-health.svg  # optional: the version for dark mode (see below)
    pending: true                 # optional: see below
```

- Within a tier, organisations appear in the order listed, except supporting organisations, which are always shown in alphabetical order (the tier has `sortByName: true`).
- **Without a `url`** the card isn't clickable. **Without a `logo`** the card shows the organisation's initials.
- To remove an organisation, delete its entry, and its logo file if it's no longer needed.

### Waiting for an organisation's sign-off

Add `pending: true` while an organisation hasn't yet approved how it's listed. It then appears on Netlify preview links and on `hugo server`, so it can be checked, but **never on the live site**. Once they approve, delete the `pending` line and publish.

### Logo sizes

Logos are sized automatically so they look balanced: a long, thin wordmark gets more width and a square crest less, each within the card. If one still looks too big or too small next to the others:

- `logoScale: 1.2` (or `0.85`) makes it a little larger (or smaller);
- `logoWidth: 100` sets an exact width in pixels. Use it only if an organisation insists on a minimum on-screen width; otherwise let the automatic sizing keep all logos alike.

Use logos exactly as the organisation supplies them: don't recolour, crop or stretch them.

### Dark mode

Most logos are made for light backgrounds. For dark mode, put the organisation's version for dark backgrounds (usually white, or with white text) in `assets/members/dark/` and point `logoDark` at it; the site shows it whenever the page is dark. Without a `logoDark`, the normal logo is used in both modes, so check that it's still readable.

Ask the organisation for their dark-background ("reversed" or "white") logo. Where none was supplied yet, some files in `assets/members/dark/` were made from the normal logo by turning its dark colours white; `data/members.yaml` marks the official ones `# official`. Replace a made one when the official file arrives.

### Membership options

The section header (`label`, `heading`, `lead` — currently the WHA '27 Founding Member Window & cohort intro), optional `docs` callout card (`title`, `text`, optional `note`, `url`, `button`, linking e.g. to `/decks/membership-deck/`, with `/membership-deck` redirecting there via `netlify.toml` from `static/decks/membership-deck/index.html`), action buttons (`joinButton`, `contactButton`, and anchor `optionsButton`), `groups` (`label`, optional `columns` e.g. `3` or `2`, and `tiers` with `name`, optional `color` pillar accent, `price`, `meta`, `summary`, `bullets`), `feeSchedule` (6-band General fee table `columns`, `rows`, `footnotes`, and optional `benefitsLink` linking `@lfMemberBenefits`), and optional `contactNote` live in `content/members.md` → `membership`.

**Example: add a membership option.** Copy a tier under the right group and edit it:

```yaml
        - name: Supporter
          color: toolkit
          price: $2k / year
          meta: Individuals and small teams
          summary: For builders who want to back the mission.
          bullets:
            - "**Community:** Supporter newsletter and community summit invitation."
```

The membership options (prices and benefits) are separate from the tiers in `data/members.yaml`, which only group the logos. Keep the two consistent when tiers change.

### Tiers and bands

```yaml
tiers:
  - id: premier_strategic                     # what members' `tier:` refers to
    name: Premier members & strategic partners  # the label shown on the site
    showOnHome: true                          # include this tier in the home page strip
  - id: general_associate
    name: General & associate members
```

Rename, add or reorder tiers freely. If you change an `id`, update the organisations that use it **and** the `bands` in `content/members.md`, where each band lists the tier ids it shows (`tiers`), which of them get the larger cards (`featured`), and optionally how many logos go in a row on wide screens (`columns: 6`). A band with no organisations to show is hidden.

The other members headings are in `content/_index.md` → `members` (home strip) and `content/foundation.md` → `membership` (the pointer to the Members page).

`hugo server -e demo` shows the sections with sample members (from `data/members_demo.yaml`).

---

## 11. Quick reference

| I want to… | Edit |
|---|---|
| Publish a blog post | New folder in `content/blog/` ([section 9](#9-blog)) |
| Add a blog author (photo, role, LinkedIn) | `data/authors.yaml`, then `author: <key>` in the post ([Authors](#authors)) |
| Change any text on a page | That page's file in `content/` ([section 1](#1-where-content-lives)) |
| Change the home page headline | `content/_index.md` → `hero` |
| Change the home page "New" pill | Nothing to do for a new post: it updates itself. To announce something else: `content/_index.md` → `announcement` (`text` and `url`) |
| Change membership prices or benefits | `content/members.md` → `membership` → `groups` |
| Add or remove a member or supporter | `data/members.yaml` + logo in `assets/members/` |
| Publish an organisation that has signed off | `data/members.yaml`: delete its `pending: true` line |
| Rename member tiers | `data/members.yaml` → `tiers` (and `content/members.md` → `bands` if an id changes) |
| Add or edit a project card | `data/pillars.yaml` → `items` |
| Rename a pillar or change its status | `data/pillars.yaml` → `name` / `status` |
| Pin a conference to the events list | `data/events.yaml` |
| Change a regular call's time | Google Calendar (the site updates itself) |
| Change the menu, footer or newsletter band | `hugo.yaml` → `menus` / `params.footer` / `params.newsletter` |
| Change the Discord invite, calendar or other shared link | `hugo.yaml` → `params.links` |
| Change a contact email | `hugo.yaml` → `params.contact` |
| Change how a page looks in Google or when shared | `description:` in its `content/*.md` file |
| Add a short link like `/get-involved` | `netlify.toml` → `[[redirects]]` |

---

## 12. When something goes wrong

If a change has a mistake that would break the site, **the build stops and the live site stays as it was**. In a pull request, the Netlify check turns red; on `hugo server`, the error appears in the terminal and the browser. The message names the file. Common ones:

| Message | Fix |
|---|---|
| `failed to load data: "…/events.yaml:2:12" … mapping value is not allowed`, or `… found character that cannot start any token` | A formatting slip in that YAML file, at the line and column shown: usually a colon in unquoted text (wrap the text in double quotes), a tab instead of spaces, or uneven indentation. The same problems in a page's front matter show the `content/…md` file instead. |
| `Unknown icon "people". Available: …` | Use one of the listed icon names. |
| `Unknown link "@discrod"` / `Unknown email "@email:info"` | A typo in a shared link, or one that isn't defined in `hugo.yaml` → `params.links` / `params.contact`. |
| `cover image "cover.jpg" not found next to the post's index.md` | The file name in `cover:` doesn't match the file in the post folder. Check the spelling and case. The same goes for `share image … not found` and `shareImage:`. |
| `image "photo.jpg" not found next to index.md` | Same problem for an image in the post text. |
| `has tier "Premier", which isn't one of the tier ids` | A member's `tier:` must match a tier `id` exactly, including upper/lower case. |
| `logo "x.svg" (for "…") not found in assets/members/` | The logo file is missing or named differently. |
| `coverFocus "middle" isn't one of: …` | Use one of the listed values. |

Other things to check:

- **A post doesn't appear.** It probably still says `draft: true`.
- **A section disappeared.** Its block may be misnamed or wrongly indented in the page file. Compare it with the names in this guide.
- **A shared link shows an old preview.** Refresh it in LinkedIn's [Post Inspector](https://www.linkedin.com/post-inspector/) or Facebook's [Sharing Debugger](https://developers.facebook.com/tools/debug/); X and WhatsApp update on their own after a while.
- **The events list says it couldn't load.** That's normal under `hugo server`, because events come from a Netlify function. They load on Netlify previews and the live site.
