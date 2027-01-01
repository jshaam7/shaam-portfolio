# Shaam’s portfolio

[Visit the site](https://shaampj.vercel.app) · Next.js App Router, TypeScript and CSS

## Explore the portfolio

The primary action opens the résumé in a new tab. The introduction also offers Copy email, LinkedIn and GitHub. Both profiles open in new tabs. Select the portrait to open the particle view. A hover or keyboard focus reveals the portrait hint, and touch screens show a particle icon. Click or tap the background to scatter the particles and return. The [UBC crest](https://cdn.ubc.ca/clf/7.0.5/img/ubc7-clf-sprite-white-2x.png) and degree sit beneath the portrait, with Google Data Analytics and ICDL Big Data side by side below a divider. On phones the certifications follow the introduction, contact actions and recruiter tour. The full ICDL Profile Certificate in Coursework lists Big Data and Application Essentials.

Pointer-responsive constellations drift across the portfolio, including the space below the recruiter tour. Tabs, slides, results and expandable panels use short transitions. Supported browsers crossfade theme changes. Reduced motion keeps the stars still and skips these effects.

Click or tap an experience or project card to open its details. Leadership cards open the organization’s site. The links and buttons inside each card remain available to keyboard users. Cards expand slightly on hover with a mouse unless reduced motion is enabled.

- **[Experience](https://shaampj.vercel.app/experience)** starts with the decisions each role supported. Open the BC Ministry of Citizens’ Services and Technology case study to see how Shaam reviewed 2,112 applications. Each case leads with the outcome, contribution and why it matters. Expand Technical details for the methods and tools. The model evaluation separately identifies its synthetic test set.
- **Recruiter mode** offers three six-slide tours covering Data & AI, Product & consulting, and Software. Each starts with the BC government role and ends with contact options. Move at your own pace with Back, Next or a swipe, or choose Play tour for ten seconds per slide. A progress bar tracks the current slide.
- **[Projects](https://shaampj.vercel.app/projects)** shows four selected projects in a two-by-two grid that stacks on phones. Compare Cyclistic weekday patterns, inspect the image classifier’s results by class, switch between BOLT’s baseline and forecast, or enlarge the Career Connections dashboard. Cyclistic bar heights approximate the relative heights in the original R plots. Select a chart to open its source image. The dashboard image uses the empty interface from the [event repository](https://github.com/jshaam7/totem-networking-night). Try the sample directory in the project details. Expand **More repositories** to see an illustrative entity match for System One models, watch the Hotel Guest Management demo, explore its design or view its Java source. **View all repositories on GitHub** opens the full list in a new tab.
- **[Tech stack](https://shaampj.vercel.app/tech-stack)** groups tools by skill area. Open UBC coursework at the end of Experience. On phones, a compact contact bar appears while scrolling through the middle of the portfolio.

## [Explore the 3D city](https://shaampj.vercel.app/city)

Use Explore experience in Work, open the project theatre in the GitHub room, select a topic in the UBC classroom or choose View scorecard on the cricket ground. Select a destination on the map or explore at street level. The portrait map fits between the toolbar and the destination shortcuts. The theme switch is available in the portfolio, city, rooms, exhibits and dialogs.

![Driving through the portfolio city](public/city-preview.webp)

Drive with WASD, arrow keys or touch controls. Press F or choose Get out to walk. Select a building sign or walk through a doorway. Inside, drag to look around and select an exhibit or press E nearby. Choose Exit to leave. Tap the mini-map to return to the overhead view.

Photos are optimized copies of [Vancouver UBC clock by PerryPlanet](https://commons.wikimedia.org/wiki/File:Vancouver_ubc_clock.jpg) (public domain) and [Cricket ball on grass by Matthew Bowden, www.digitallyrefreshing.com](https://commons.wikimedia.org/wiki/File:Cricket_ball_on_grass.jpg) (attribution). Club profiles are outbound links only.

## Development

Keep this README in sync with feature changes in the same pull request. Verify links and controls against [routes](src/app/paths.ts) and the rendered site.

Run `node --test tests/*.mjs` and `node scripts/contrast.mjs` for repository filtering and contrast checks.

Use Node 22 or 24. Run `npm ci` and `npm run dev`, then visit http://localhost:3000. Run `npm run build` and `npm start` to test production.

Edit `src/data/portfolio.ts` for content, links and the update date. Add a verified GitHub slug to `repos` with a title, tools and summary. To feature it, add an entry to `projects` with a unique ID. The four map stops are defined in `src/app/stops.ts`. The local snapshot is a fallback for GitHub outages. Motion respects reduced-motion preferences and can be paused in the street controls. Three.js rendering and movement live in `src/app/drive.ts`.

To deploy, use `npx vercel login`, link the existing project with `npx vercel link`, then run `npx vercel --prod`.

## Security and privacy checklist

- Run `npm audit` and review the lockfile before publishing dependency updates.
- Review `git diff --cached` and all staged filenames. Keep credentials, environment files, build output and Vercel settings out of Git.
- Treat every committed file as public. Check résumé text, metadata, embedded files and links for private details. Use only the public PDF. Keep employer descriptions general and exclude internal data, documents and results.
- The site publishes a contact email and profile links. It uses mailto, locally hosted Manrope (SIL OFL) and public GitHub data and preview images. Vercel Analytics records page views and selected interactions, including opening portfolio content and clicking contact links. Hosting providers and external sites may log requests.
- Check live response headers with `curl -I https://shaampj.vercel.app`. Framing, referrer disclosure and device permissions are restricted in `next.config.ts`.
- Test mobile layout, keyboard navigation, reduced motion, city destinations and the deployed PDF after changes.

## Media and city implementation

The gallery uses the public Cyclistic Tableau and R exports, deepfake notebook evaluation plots, and a cropped application frame and UML diagram from the hotel management repository. The deepfake evaluation treats altered images as positive and pairs missed edits (false negatives) with false alarms (false positives). Edit exhibits in src/data/portfolio.ts to update captions and source links. Keep guest information, desktop content and raw training images out of the gallery.

The DSSG case study links to the research reflection and midterm presentation. The recruiter tour uses a presentation photo from the UBC Data Science Institute reshare. The UBC Library portrait and club logo were supplied by Shaam. Keep signed media URLs and browser exports out of version control.

Room geometry, collision boundaries and object picking live in src/app/walk.ts.

Street façades and road surfaces are in src/app/avenue.ts. The cricket oval and tiered lecture theatre in src/app/venues.ts are original interpretations, not surveyed replicas. The gallery is accessible through Projects and the GitHub room.

The local WebP materials are optimized from Poly Haven CC0 assets. Sources include [grass](https://polyhaven.com/a/grass_ground), [oak](https://polyhaven.com/a/oak_wood_planks), [asphalt](https://polyhaven.com/a/asphalt_floor), [concrete](https://polyhaven.com/a/concrete_wall_004), [brick](https://polyhaven.com/a/factory_brick), [plaster](https://polyhaven.com/a/grey_plaster) and [the outdoor panorama](https://polyhaven.com/a/evening_meadow).

## Public project feed

The Projects section and the GitHub room share `/api/repos`. The endpoint omits the profile, portfolio and consumption analysis repositories and includes the DSSG lab collaboration. It lists the remaining public repositories without a token and caches responses on Vercel for five minutes. Visible tabs check every five minutes and on return. Allow time for GitHub caching. No redeploy is needed for new repositories.

Add a short introductory paragraph and a screenshot such as `![Preview](docs/preview.png)` to the default branch’s root README.md. The feed uses plain text and GitHub-hosted images. Forks, the profile and government repositories are excluded from automatic excerpts. Review screenshots and text before making a repository public. The filters cannot detect every sensitive detail.

## Design and exhibits

[Color system and contrast tests](COLOR-SYSTEM.md) · [CSS tokens](public/colors.css)

Work opens facing BC Government between UBC Data Science Institute and Extern / Outamation. The housing and club leadership stations face the aisle behind the visitor. [Totem Park Residence by Daderot](https://commons.wikimedia.org/wiki/File:Totem_Park_Residence_-_University_of_British_Columbia_Vancouver_-_DSC07672.jpg) is a CC0 photograph converted to WebP. The desk includes a stylized [NVIDIA DGX Spark](https://docs.nvidia.com/dgx/dgx-spark/hardware.html). UBC Coursework links to the university calendar. Only selected completed academic courses are published.


The Tech stack uses locally hosted [Devicon artwork](https://github.com/devicons/devicon) under its [MIT license](public/tech/LICENSE.txt) and the official [Hugging Face brand mark](https://huggingface.co/brand). Brand marks belong to their owners. SQL and Tableau are represented with inline illustrations. The public résumé is the owner-approved original. Review its contact information before replacing it.


## Keyboard access

Press 1–4 in the city to enter Work, GitHub, Coursework or Cricket. M switches between the map and street, and F switches between driving and walking. Use WASD or the arrow keys to move. In a room, use its exhibit numbers or press E near an object. Escape closes the current exhibit or room. The portfolio defaults to black with bright red accents and off-white body text. The theme switch remembers your preference. Motion respects the device’s reduced-motion setting. The city renderer loads only on entry.

### Portfolio media and statistics

The cricket figures in `src/app/career.ts` combine two December 2026 CricHeroes snapshots, assuming separate matches. Balls faced are inferred per profile from runs and strike rate. Fielding covers only the profile with the unbeaten century.

The hotel walkthrough comes from [the Java project](https://github.com/jshaam7/hotel-guest-management-system/blob/main/demo.mp4). The Unity preview arranges the [repository sprites](https://github.com/jshaam7/flappy-bird-game/tree/main/assets) in CSS. Illustrative Unsplash covers depict [electronics](https://images.unsplash.com/photo-1518770660439-4636190af475), [documents](https://images.unsplash.com/photo-1450101499163-c8848c66ca85), [analytics](https://images.unsplash.com/photo-1460925895917-afdab827c52f) and [collaboration](https://images.unsplash.com/photo-1521737711867-e3b97375f902).

Combined highlights add BCMCL one-day and T20 totals to CricHeroes without match-level deduplication. The Early Morning series is a subset of T20. Bowling rates and fielding breakdowns are limited to the CricHeroes records with available data.

### Experience artwork

Organization visuals live in `public/org`. The [BC Ministry page](https://www2.gov.bc.ca/gov/content/governments/organizational-structure/ministries-organizations/ministries/citizens-services) uses the provincial wordmark. The institute photo comes from [UBC DSI](https://dsi.ubc.ca/), the partner marks from [Extern](https://www.extern.com/) and [Outamation](https://outamation.com/), and the club artwork from Shaam. The [Dene House photograph](https://commons.wikimedia.org/wiki/File:Dene_Totem_Park.JPG) by Amateria1121 is resized and displayed cropped under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Organization graphics identify roles and do not imply endorsement.

## Contributors and agent workflow

- **[Shaam Purushothaman Jayakumaran](https://github.com/jshaam7)** (`@jshaam7`): Owner, portfolio content, design direction, and final review.
- **Codex (OpenAI)** contributed to the recruiter tours, interactive project previews and responsive layouts.
- **Antigravity (Google DeepMind)**: Co-contributor for the May 2027 co-op portfolio redesign, responsive polish, token/contrast tuning, and PR verification.

### Skills and tools used to build and refine this site

- **Arena (`/arena`)**: Ran a single-elimination multi-agent tournament (attack, defense, revision, and rubric judging across 4 rounds) to stress-test information architecture, copy, and layout decisions before shipping.
- **UNSLOP (`unslop`)**: Audited the live site and stylesheets against the UNSLOP canon and deterministic detector (`detect.mjs`) to catch and plan fixes for AI-generated UI tells (accent side-tabs, non-clickable card hover highlights, hardcoded color leaks, raw ISO dates, and approximated brand marks).
- **Impeccable**: Evaluated visual craft, typography, dark/light tonal balance, modal ergonomics, and live responsive behavior across desktop, tablet, and mobile viewports.
- **Hallmark & Hairline**: Enforced flat design-system tokens (`public/colors.css`), zero-gradient matte surfaces, and consistent spacing, radii, and type scales.
- **Ponytail (`ponytail`, `ponytail-audit`, `ponytail-review`)**: Kept diffs minimal, audited codebase bloat and technical debt, and ran pre-merge code reviews.
- **Landing Page Design**: The introduction leads to Experience and Projects. Get in touch includes a visible email address, a copy action, LinkedIn, GitHub and a résumé download.
- **Verification**: Verified every iteration with WCAG AA contrast checks (`node scripts/contrast.mjs`), repository privacy/filter unit tests (`tests/repo-filter.test.mjs`), Lighthouse audits, and live browser checks.

## Rights and reuse

© Shaam Purushothaman Jayakumaran. All rights reserved in my original work. This repository grants no general reuse license for the site code, writing, résumés, photographs, designs or personal branding. Please ask before reusing my work where permission is required.

Third-party artwork, logos, datasets and other materials retain their existing terms. The credits above, the [Devicon license](public/tech/LICENSE.txt) and the CC0 dedication for the credited Poly Haven materials remain in effect.
