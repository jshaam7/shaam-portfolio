# Shaam’s portfolio

[Visit the site](https://shaam-portfolio.vercel.app) · Next.js App Router, TypeScript and CSS

Use [Portfolio view](https://shaam-portfolio.vercel.app/#portfolio) for direct access or drive with WASD, arrow keys or the touch controls. Reach a building or select its sign to open a story. Escape closes it. The portfolio and links remain available without WebGL.

Photos are optimized copies of [Vancouver UBC clock by PerryPlanet](https://commons.wikimedia.org/wiki/File:Vancouver_ubc_clock.jpg) (public domain) and [Cricket ball on grass by Matthew Bowden, www.digitallyrefreshing.com](https://commons.wikimedia.org/wiki/File:Cricket_ball_on_grass.jpg) (attribution). Club profiles are outbound links only.

## Development

Use Node 22 or 24. Run `npm ci` and `npm run dev`, then visit http://localhost:3000. Run `npm run build` and `npm start` to test production.

Edit `src/data/portfolio.ts` for content, links and the update date. Add a verified GitHub slug to `repos` with a title, tools and summary. To feature it, add an entry to `projects` with a unique ID. The four map stops are defined in `src/app/stops.ts`. Keep the public repository snapshot in sync with GitHub and label forks. Motion respects reduced-motion preferences and can be paused in the street controls. Three.js rendering and movement live in `src/app/drive.ts`.

To deploy, use `npx vercel login`, link the existing project with `npx vercel link`, then run `npx vercel --prod`.

## Security and privacy checklist

- Run `npm audit` and review the lockfile before publishing dependency updates.
- Review `git diff --cached` and all staged filenames. Keep credentials, environment files, build output and Vercel settings out of Git.
- Treat every committed file as public. Check résumé text, metadata, embedded files and links for private details. Use only the public PDF. Keep employer descriptions general and exclude internal data, documents and results.
- The site publishes a contact email and profile links. It uses mailto, locally hosted Manrope (SIL OFL) and curated repository data. No application analytics, tracking scripts, contact database or API keys are required. Hosting providers and external sites may log requests.
- Check live response headers with `curl -I https://shaam-portfolio.vercel.app`. Framing, referrer disclosure and device permissions are restricted in `next.config.ts`.
- Test mobile layout, keyboard navigation, reduced motion, city destinations and the deployed PDF after changes.
Tap the mini-map to view the city from above. The city fills the viewport and longer panels scroll internally. Add verified LinkedIn links and licensed local photos to posts in src/data/portfolio.ts.

The gallery uses the public Cyclistic Tableau and R exports, deepfake notebook evaluation plots, and a cropped application frame and UML diagram from the hotel management repository. Edit exhibits in src/data/portfolio.ts to update captions and source links. Keep guest information, desktop content and raw training images out of the gallery.

Street view starts on Sunset Drive. Drive forward or reverse with Up and Down. Press F or Get out to park and walk. Drag to look, walk through a doorway or select its sign, and press F again outdoors to return to your parked car. City map restores overhead navigation. Choose any of the three exhibits per room or use the case study button.

Public activity credits are in the Community panel. The research reflection quotes a post by Lilit Vanyan (event display photo), and the final presentation collage is from the UBC Data Science Institute reshare. The screening poster links to the DSSG midterm on YouTube. Keep signed media URLs and browser exports out of version control.

Inside each room, use WASD to move, arrow keys to turn and move, or the touch controls. Drag to look around. Click objects or press E near one to inspect it. The room map marks the exit in orange. Walk through it or choose Exit. Room geometry, collision boundaries and object picking live in src/app/walk.ts.

Street façades and road surfaces are in src/app/avenue.ts. The cricket oval and tiered lecture theatre in src/app/venues.ts are original interpretations, not surveyed replicas. The gallery is accessible through Directory and the project rooms.

The local WebP materials are optimized from Poly Haven CC0 assets. Sources include [grass](https://polyhaven.com/a/grass_ground), [oak](https://polyhaven.com/a/oak_wood_planks), [asphalt](https://polyhaven.com/a/asphalt_floor), [concrete](https://polyhaven.com/a/concrete_wall_004), [brick](https://polyhaven.com/a/factory_brick), [plaster](https://polyhaven.com/a/grey_plaster) and [the outdoor panorama](https://polyhaven.com/a/evening_meadow).
