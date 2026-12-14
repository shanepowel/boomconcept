# BOOM! website refinement brief

This pass is for brand and medical teams, procurement leads and candidates. A visitor should be able to find relevant experience and start an informed conversation with BOOM! without having to repeat their choices.

BOOM!’s band metaphor has a practical meaning. It assembles specialists around each brief. Its therapy directory maps a wide range of experience, and the careers material comes from BOOM!’s own Wilbury language. Preserve the site’s published name, mark, colour palette, copy voice, photography and DS Manager tokens. The demo work remains illustrative pending approved projects.

## References and boundaries

- The current BOOM! homepage has a brief-to-team selector. Borrow its direct sequence from choice to explanation to enquiry.
- Printed album liner notes make the personnel and credits easy to find. Use that order and hierarchy where the site shows who is behind a brief.
- A clinical index puts searchable terms beside an unambiguous definition. Borrow the quick scanning, predictable focus and clear no-results state.

Avoid decorative controls, a generic three-card landing page, repeated glows as substitutes for evidence, and changing selection merely because someone moves focus.

## Signature idea

A selected condition lights up its place in BOOM!’s burst, then travels with the enquiry. The visual represents the choice. Search and a visible text control make the choice.

Use DM Sans for both display and text, matching the published design system. Keep ink, warm paper and BOOM! magenta. Use a short reveal that settles into a static view and keeps reduced-motion information equivalent.

## Directions for the therapy journey

- **Search first** puts the search action in the hero and places an explicitly labelled selector above a compact result. It focuses on finding one relevant specialism quickly.
- **Browse first** leads with breadth and presents the available specialisms as a visible list before the result. It favours comparison and can take more vertical space.

These are scoped changes to the existing BOOM! identity. The rest of the site is in the verification sweep. No wider redesign is assumed.

Shane chose **Search first** for the release.

## Final demo pass

Use **The right people for the hard briefs** for the homepage headline in Sanity. Lead with the benefit of bringing the right healthcare specialists together, then let BOOM!’s work, team and approach show the substance behind it.

- [BOOM!’s current website](https://www.boom-cc.com/) anchors the promise to build brands, educate audiences and drive advocacy, with a particular affinity for small or stretched teams.
- [BOOM!’s LinkedIn](https://uk.linkedin.com/company/boom-healthcare-communications) adds focus and the team’s own description of a culture built around achieving together. Carry this through in the lead copy, the line-up and the careers story.
- [BOOM!’s working approach](https://www.boom-cc.com/how-we-do-it-22) makes the regulated delivery process tangible through Veeva, quality control and sign-off. Keep that detail visible in Services.

Bring the credentials strip onto the same reading lines as the rest of the homepage. Give the first screen enough space for the headline and actions, then let the proof, portraits and enquiry sections take the height their content needs. The portrait-led founder story and the short closing invitation keep their different rhythms. Use explicit example labels wherever someone might otherwise infer a client engagement.

## Touch targets

Give standalone text actions and footer navigation a 44 px high touch area on smaller screens. Keep the link typography and the content-led heights of the founder, proof and closing sections. Check the first enquiry button at narrow widths and the visibility of keyboard focus against the dark sections.

Keep the Lisbon photograph full bleed. Its mobile image source needs enough pixels for the height of the crop as well as the viewport width.

## Site-wide pass: the burst as a map (December 2026)

An audit against the build standard found that every inner page opened with the same hero (headline left, blurred glow right), and that the same soft glows filled the closing bands. That is the identical rhythm the standard bans and the "repeated glows as substitutes for evidence" this brief already rules out. Shane picked direction B from three options (A: liner-notes credits; B: the burst as a map; C: proof-led heroes).

**Signature idea, extended:** every inner page draws its own BOOM! spark. Each section of the page is a long, labelled ray (a pointer shortcut to that section), the short rays are the spark itself, and the colours come from the spark in the BOOM! logo. The same page always draws the same burst, so each page has its own face while the site stays one system. The therapy directory stays the fullest expression of it.

- Page colours: Work warm (magenta, orange, red); Services magenta and indigo; Therapy areas the full spark; Insights cyan and blue; Sustainability cyan; everything else the brand mix. Violet stays a supporting colour because it is in the BOOM! logo; the brand overrides the Taste Skill rule against violet.
- Crisp lines and dots only. The blurred glow layers (`cloud-art`, `cta-cloud`, `photo-splash`) are gone.
- Closing bands carry a quiet echo of the page's spark, leaning in from the right edge and fading out before the words.
- Motion (Emil's rules): the rays draw once on load with a strong ease-out (`cubic-bezier(0.23, 1, 0.32, 1)`), labels and dots follow, then everything rests. Hover answers in 160 to 200ms. Under reduced motion the burst is shown at rest.
- Accessibility: the "On this page" text nav stays the control. The drawing is hidden from assistive technology and its links are out of the tab order.
- Fix in the same pass: the font loads with `swap`, so a first-time visitor no longer sees the whole site in Arial.

Checks: every page at 375, 768 and 1440 in a real browser (Playwright), reduced motion at 768, no console errors, no sideways scroll. Screenshots are in `design/checks/`.

Still open: Taste Skill's own gate and Emil's review-animations and break-ui have not been run (they run in Claude Code on Shane's Mac). Sustainability has no section map yet, so it shows the spark alone.

## Careers: proof you can feel (December 2026)

**For:** medical writers, account people, creatives and strategists weighing up a move. **They must leave thinking:** the people here are good, they look after each other, and the evidence says so.

**Brand truths no competitor can claim:** 96% of the band say it's a great place to work (54% at a typical UK company); #23 in the UK's Best Workplaces 2026 (Small) plus four more lists; Certified to November 2027; 4.8 on Glassdoor; no timesheets, your birthday off and Star Wars Day as a company holiday; a five-year conference in Lisbon; the Wilbury test.

**References:** a band's tour rider (the perks as a real backstage document, not cards); album liner notes (the Wilbury traits as credits in large type); a festival line-up poster (the proof set big and bold).
**Anti-references:** a perks grid of icons in coloured dots; a stock "join our team" page; more blurred glows.

**Signature idea:** the rider. The benefits are set as BOOM!'s touring rider, a printed sheet with dotted leaders and an "approved" stamp, so the band metaphor becomes something you can read line by line.

**Directions considered:** (1) proof first: the evidence leads straight after the hero; (2) story first: the Wilbury traits lead and proof follows. Chosen: story first with the proof pulled into the hero, so the first screen already carries the numbers and the page then earns them.

## Home and About: the line-up (December 2026)

Shane asked for a "wow" pass on Home and About. Three directions were prototyped in `design/directions/` (A: The Big Bang, sparks assembling into BOOM! on scroll; B: The Line-up, the home page as a gig poster; C: People first, photography-led). Shane chose **B with A's moment**.

- **Home hero as a gig poster:** "BOOM! Healthcare Communications presents", the promise as the headline act with "hard briefs" lit in the spark's colours, the leadership on the bill, "with 58 more specialists" as the supporting line, and the offices and credentials as tour dates. The spark draws once on load. The separate credentials strip is folded into the tour dates.
- **Side A, the one scroll moment:** "How we succeed" becomes a tracklist (Experience, Skill, Effort, Courage) beside a sticky canvas where sparks in the fuse colours gather into the word BOOM! as you read: many specialists, one band. It follows its own section only, and under reduced motion it shows the finished word.
- **About:** the senior team set as album credits (large portraits, black and white until pointed at), and "What we believe" as Side B on paper, the same tracklist form as the home page.
- **Removed duplication:** the founder story now lives only on About; the home services lose their coloured dots.

## People first, and a firework hero (December 2026)

Shane's direction: the hero should be firework-like, even hyper-real; and the messaging is about a knowledgeable agency **and its people**, not the senior team. BOOM! is people first: leaders who don't care about seniority or solo credit, who work together, smash goals together and succeed together.

- **Hero:** a live firework show on canvas over a night sky: rockets with sparkling trails, peonies, willows, rings, crackling crossettes and chrysanthemums in the fuse colours plus gold, with additive light and fading trails. It opens with three shells, launches on a loose rhythm after that, and you can tap the sky to launch one. It pauses off screen and in a hidden tab; under reduced motion it shows one still frame of three bursts.
- **The bill is the band, not names:** "65 specialists · one band", then the crafts with their numbers, then "No solo acts. We work together, win together and celebrate together." The leaders' names and faces are gone from the hero.
- **About leads with the band:** 65 specialists, the craft mix, the Glassdoor quote and photos of the team come first. Leaders follow later as "Leaders who play in the band", all seven (Cory included) as equals in one grid, then the story of how BOOM! started.
- **Carried across:** Work's approach and Services' process become tracklists, and Services' capabilities become liner notes, so the record language runs through the site.
- **Checks:** Taste Skill's finish gate ran three rounds on the home page (GATE: OPEN, 81 findings, 5 waived). Fixed from it: the headline now names the category, the hero fits the first screen, phone tap targets, the GPTW band's contrast and photo upscaling, the face-stack spill. Open by design: Taste's strict one-section-per-screen and column-line rules (most of the findings), its "dealt moment" (our scroll moment is custom), and the hero sitting under the nav rather than behind it. Emil's review-animations: hover motion gated to pointer devices, UI transitions at or under 250ms with the strong ease-out, therapy burst transitions moved off the weak built-in ease, page entrance shortened to 500ms; break-ui: long names wrap on phones and "1 more specialist" reads correctly.

## A quieter hero (December 2026)

Shane found the hero busy: the bill and tour dates under the headline read as forced. The hero now carries only the category line, the headline, one sentence on what BOOM! does and one action, over the fireworks. The rest moved:
- **The credentials** run as a slow magenta ticker under the hero (offices, independent since 2018, 300+ brands, 70+ therapy areas, #23 UK Best Workplaces, Veeva partner). It pauses on hover and focus and sits still under reduced motion.
- **The band** has its own section next: "65" set very large, "specialists. One band.", the second half of the intro, the crafts with their numbers, the "no solo acts" line, and three photos of the team.
