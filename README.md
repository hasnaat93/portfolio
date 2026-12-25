# Hasnat Ahmed – portfolio

Live at **[hasnat-ahmed.vercel.app](https://hasnat-ahmed.vercel.app)**

One-page portfolio built with Next.js, TypeScript, Tailwind CSS, Three.js (React Three Fiber), GSAP, Lenis and Motion.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build
npm start          # serve the production build
npm run lint
npm run typecheck
```

## Edit the content

All text lives in `src/content`. No component needs to change for a content update.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, headline, intro, email, social links, CV files, navigation |
| `about.ts` | About text and the labels of the exploded 3D view |
| `skills.ts` | Skill cards |
| `experience.ts` | Roles, and the start and end dates that draw the time axis |
| `projects.ts` | Featured projects |
| `credentials.ts` | Award, degree, AWS, and the Claude Academy courses |
| `contact.ts` | Closing section |

**Replace a CV:** overwrite the PDF in `public/cv` and keep the file name.

**Change which CV the main button downloads:** set `DEFAULT_CV_ID` in `src/content/profile.ts` to `"ai"`, `"bi"` or `"fde"`.

**Add a course badge:** put the image in `public/badges` and add an entry to `courses` in `credentials.ts`. Leave out `badge` and `verifyUrl` if the course has none.

**New year on the time axis:** raise `axis.end` in `experience.ts`.

## Deploy

Any host that runs Next.js works. On Vercel, import the repository and deploy with the default settings.

Set `NEXT_PUBLIC_SITE_URL` to the public address, for example `https://example.com`. It is used for the canonical URL, the sitemap and social previews. On Vercel you can skip it until you have your own domain.

Everything in `public/cv` can be downloaded by anyone, so check the contact details in a CV before adding it.

## How it is built

- `src/components/sections`: one file per section of the page, in the order they appear in `src/app/page.tsx`.
- `src/components/stage`: the 3D sculpture. A single WebGL canvas moves between the opening scene and the contact section, and stops rendering when neither is on screen. `model/pose.ts` decides where the sculpture is for each scroll position.
- `src/components/layout/SiteMotion.tsx`: smooth scrolling and scroll reveals. Sections opt in with a `data-reveal` attribute.
- `src/components/ui/RelitPanel.tsx`: project images that can be relit. Each one is three renders of the same scene with a different light on, added together in the browser.
- `src/app/globals.css`: colours, type scale and the styles that Tailwind utilities can't express well.

### Fallbacks

- Phones and weaker laptops get a lighter version of the sculpture. Resolution drops automatically if frames are slow.
- With reduced motion, data saver, no WebGL or no JavaScript, still images replace the 3D scene.
- With reduced motion, smooth scrolling and scroll animations are off too.
