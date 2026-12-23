# Ilorin Innovation Hub (IIH) — Accessibility & Performance Audit

**Property audited:** [https://iih.ng](https://iih.ng)  
**Audit date:** 23 December 2026  
**Discipline:** Software Engineering  
**Scope:** Public-facing homepage, About, Contact, Programs, Opportunities and Gallery pages.  
**Approach:** Public page-content inspection and issue-based accessibility/performance review. Findings are ordered by the harm experienced by users, not by implementation effort.

> **Evidence honesty note:** The evidence below consists of live-page text and page URLs retrieved during this review. It is not a set of browser screenshots. A browser-based visual/keyboard inspection and a reproducible Lighthouse run were not available in this audit session; therefore no screenshot, WCAG pass/fail result, or Core Web Vitals score is fabricated. The performance item is clearly marked as a risk requiring measurement.

---

## Executive summary

The most consequential problems are the lack of a clear route from programme discovery to an actionable next step, misleading impact counters on the homepage, and repeated generic calls to action. The Contact page also needs a directly readable location description, while the 37-image gallery warrants a mobile media-performance check.

| Priority | Finding | Main users affected | Confidence |
|---|---|---|---|
| 1 | Programme discovery does not consistently lead to an available next step | Prospective learners, founders and applicants | Observed |
| 2 | Homepage impact counters conflict with the About page | All visitors, partners and funders | Observed |
| 3 | Repeated “Learn More” links have non-descriptive names | Screen-reader and voice-control users | Observed from page text; DOM context needs validation |
| 4 | Contact location relies on a map/directions route without a clearly surfaced text address | Visitors using assistive technology, low-bandwidth users and people planning a visit | Text extraction indicates a gap; visual confirmation needed |
| 5 | Gallery media volume is a mobile performance risk | Mobile users and people on limited data | Risk identified; performance metrics not measured |

---

## Finding 1 — Programme discovery has no reliable next step

**Severity:** High  
**Who is harmed:** Prospective learners, founders, young people looking for training, and applicants who arrive expecting a current opportunity.

### Evidence

- The homepage presents four programme cards. **FoundersMatch** and **EGovHackathon** have “Learn More” links, while **Tech Skills** and **Startup Accelerator** are marked “Coming Soon.”  
  Source: [IIH homepage](https://iih.ng/)
- The Opportunities page states: **“Nothing here for you yet?”** and directs visitors to browse programmes or watch the events calendar for the next intake.  
  Source: [IIH Opportunities](https://iih.ng/opportunities)

### User impact

A visitor interested in skills training or startup support can reach the site, identify a relevant programme, and still be left without an actionable intake date, interest-registration option, or notification route. This creates avoidable drop-off and disproportionately affects first-time applicants who do not already follow IIH on social media.

### Proposed fix

- Give every programme a status: **Open**, **Upcoming**, **Closed**, or **Waitlist**.
- Where a programme is upcoming, show an expected intake window or a “Notify me” form.
- Link programme cards to a dedicated detail page that explains eligibility, format, dates, costs (if any), and the next action.
- Keep the Opportunities page synchronised with programme status and show the date it was last updated.

**Acceptance check:** A first-time visitor can identify whether a programme is open and complete a clear next step without having to search social media.

---

## Finding 2 — Homepage impact counters contradict the About page

**Severity:** High  
**Who is harmed:** All visitors, especially partners, funders, journalists and prospective participants evaluating the Hub’s credibility.

### Evidence

The homepage currently displays the following four counters:

- **0+** — Startups in Pipeline
- **0+** — Tech Enthusiasts
- **0+** — sq ft Innovation Space
- **0+** — Partner Organizations

The About page displays:

- **20+** — Startups in Pipeline
- **5,000+** — Tech Enthusiasts
- **10,000+** — sq ft Innovation Space
- **5+** — Partner Organizations

Sources: [Homepage](https://iih.ng/) · [About IIH](https://iih.ng/about)

### User impact

The homepage communicates that the Hub has no startups, no technology community, no innovation space and no partners, while the About page claims substantial figures. Visitors may interpret this as unreliable information or an organisation that has not maintained its website.

### Proposed fix

- Use one central data source/CMS field for each statistic and reuse it across pages.
- If a figure is unavailable, display “Not published” or hide the counter; do not substitute **0+**.
- Add an “Updated [date]” note and define what each metric counts.
- Add a small automated content check to flag when the same metric differs across pages.

**Acceptance check:** The four metrics match on the homepage and About page, or unavailable values are consistently omitted.

---

## Finding 3 — Repeated “Learn More” links are ambiguous

**Severity:** Medium–High  
**Who is harmed:** Screen-reader users navigating by links, users of voice control, and people scanning a list of links out of page context.

### Evidence

The homepage uses the visible label **“Learn More”** for multiple programme cards, including FoundersMatch and EGovHackathon.  
Source: [IIH homepage](https://iih.ng/)

### User impact

When links are read out as a list, multiple identical “Learn More” names do not explain where each link goes. A user may need to move back through surrounding content to identify the correct programme. This adds navigation effort and makes voice commands such as “click Learn More” ambiguous.

### Proposed fix

Use descriptive link names, for example:

- “Learn more about FoundersMatch”
- “Learn more about EGovHackathon”

Keep the visible label descriptive. If the design requires a short visual label, provide an accessible name that includes the programme name and verify it in the accessibility tree.

**Acceptance check:** A screen reader’s links list exposes distinct programme-specific names for each card link.

---

## Finding 4 — Contact information should not depend on the map alone

**Severity:** Medium  
**Who is harmed:** Visitors using screen readers, people with limited data or unreliable connectivity, and visitors who need to copy the address into another navigation app.

### Evidence

The Contact page's publicly indexed text exposes **“Get directions”** and map attribution, but does not surface a clear, copyable street address in the extracted contact content.  
Source: [IIH Contact page](https://iih.ng/contact)

### User impact

A map widget may be difficult to use with assistive technology or may load slowly on a constrained connection. A visitor should not have to interact with a map to find the physical location or copy it into another navigation service.

### Proposed fix

- Display the full street address as normal text next to the map.
- Make the address selectable and copyable.
- Give the map an accessible title and provide a descriptive link to directions.
- Include a fallback directions link that works without interacting with the embedded map.

**Verification note:** The text extraction indicates the address gap; a rendered-browser inspection is still required to confirm whether the address is absent visually or is present only in a non-extracted component.

**Acceptance check:** The physical address is available as selectable text and the map is not the only way to obtain directions.

---

## Finding 5 — The 37-image gallery needs a mobile media-performance check

**Severity:** Medium (risk; not a confirmed performance failure)  
**Who is harmed:** Mobile visitors, users on limited data plans, and visitors on lower-powered devices.

### Evidence

The Gallery page exposes **37 community/facility images** in its building gallery, in addition to event albums.  
Source: [IIH Gallery](https://iih.ng/gallery)

### User impact

A large gallery can transfer substantial image data and increase decode/render work if full-resolution images are downloaded before they are needed. On mobile connections this can delay visual completion and consume data. The page evidence establishes the image count, but does not establish whether the images are already compressed or lazy-loaded.

### Proposed fix

- Serve responsive image sizes using srcset and sizes.
- Prefer AVIF/WebP with a suitable fallback.
- Lazy-load below-the-fold gallery images and reserve image dimensions to prevent layout shifts.
- Use thumbnails in the grid and load full-size assets only when a visitor opens an image.
- Measure mobile Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS).

### Performance measurement status

No verified Lighthouse/PageSpeed score or field Core Web Vitals data was available during this inspection. Therefore this finding is a **performance risk to test**, not a claim that the site has failed a particular threshold.

Run a fresh mobile test here: [Google PageSpeed Insights — iih.ng (mobile)](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fiih.ng%2F&form_factor=mobile).

**Acceptance check:** The mobile test records LCP, INP, CLS, total page weight and image transfer size. Review both the homepage and Gallery page on a throttled mobile profile.

---

## Recommended implementation order

1. Make programme status and next steps explicit.
2. Correct and centralise the homepage/About statistics.
3. Give repeated programme links unique accessible names.
4. Surface the physical contact address as selectable text.
5. Optimise gallery image delivery and verify with mobile Lighthouse/PageSpeed.

## Audit limitations and next validation steps

This review is a public-page inspection, not a complete WCAG 2.2 AA certification or a laboratory performance benchmark. The next engineering pass should include:

- Keyboard-only navigation through the homepage, programme cards, menu and contact page.
- Screen-reader review of page landmarks, headings, link names, map title and form labels.
- Automated accessibility checks followed by manual confirmation (automated tools alone do not prove accessibility).
- Mobile Lighthouse/PageSpeed runs for the homepage and Gallery page, recording LCP, INP, CLS, total transfer size and test conditions.
- A repeat check after fixes to confirm that the observed discrepancies are resolved.

---

## Sources

- [IIH homepage](https://iih.ng/)
- [IIH About page](https://iih.ng/about)
- [IIH Programs](https://iih.ng/programs)
- [IIH Opportunities](https://iih.ng/opportunities)
- [IIH Contact page](https://iih.ng/contact)
- [IIH Gallery](https://iih.ng/gallery)
- [Google PageSpeed Insights — mobile test](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fiih.ng%2F&form_factor=mobile)

**Prepared for:** Software Engineering — Accessibility and Performance Audit  
**Property selected:** iih.ng
