# Pratham Singh Bisht | Portfolio

[Visit the live portfolio](https://pratham-singh-bisht.vercel.app/)

Explore [seven software projects](https://pratham-singh-bisht.vercel.app/#projects), starting with [QuantLab](https://quantlab-lovat.vercel.app/), a browser-based research terminal for backtesting trading strategies. Each case study includes a screenshot, an architecture diagram and an engineering challenge.

![Portfolio preview](public/social.jpg)

## Editing

Built and tested with Node 22.16. Run the following in this directory to start development.

```sh
npm ci
npm run dev
```

Run `npm test` for TypeScript checks. Run `npm run build` to generate the static export in `out`. After building, run `npm start` or open `Preview.cmd` on Windows to preview the export locally.

| File | What to change |
| --- | --- |
| `app/content.ts` | Section order, project links, descriptions, stack, skill examples and email address |
| `app/page.tsx` | Education, leadership timeline, certifications and contact layout |
| `components/Details.tsx` | Introduction, resume buttons and social links |
| `components/Stage.tsx`, `components/Weather.tsx` | Scene transitions, scroll behavior and particle effects |
| `components/interactions.ts`, `components/AudioControl.tsx` | Pointer interactions and opt-in audio |
| `components/Gallery.tsx`, `components/Contact.tsx` | Interactive cards, dialogs and form behavior |
| `app/*.css` | Page layout, depth masks, type, color and responsive rules |
| `public` | PDF, social preview, crest, landscapes and project images |

## Hosting

Vercel builds and deploys the production portfolio when changes reach the `main` branch of [singhpratham586/PSB](https://github.com/singhpratham586/PSB).

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin before the production build. The build also accepts Vercel's production URL. This supplies the canonical address and absolute social preview URLs. In a local build the preview image uses a root-relative path.

Deploy the contents of `out` at the domain root or build the Next.js source with `npm run build`. The export includes the full résumé with its original contact information, including a phone number. Review it and the image usage rights before making the site public.

## Contact delivery

Hosted form submissions go through [FormSubmit](https://formsubmit.co/documentation) to **singhpratham586@gmail.com**. The fields include name, email, message, a subject and a hidden honeypot. Use the form once on the intended host and confirm the [activation email](https://formsubmit.co/help). Then verify a second submission reaches the inbox. Delivery was tested with intercepted responses. No activation or outbound email was sent during development.

An error preserves the entered message and offers a prefilled email draft. The email link works independently of the form. For an alternative endpoint set `NEXT_PUBLIC_FORM_ENDPOINT` before building. It must accept JSON with these fields over CORS and return a JSON object with `success` set to true. Keep credentials out of public environment variables.

## Visuals and behavior

The site uses Next.js App Router, TypeScript, Tailwind CSS, React Three Fiber, Three.js, Drei, GSAP ScrollTrigger, Lenis and Motion. A fixed landscape uses masked copies of each supplied image for 2.5D depth. The foreground ronin has its own transparent layer. The WebGL scene renders snow and rotating maple leaves. Native links work independently of smooth scrolling. Touch and constrained hardware use lightweight snowfall. Reduced motion defaults to a still scene and disables the custom pointer.

The interface includes chapter navigation, keyboard-accessible project dialogs, an animation toggle and optional locally synthesized wind and chimes. Project screenshots are illustrative demo data. TradeVector's Railway instance is private.

See [Artwork and sources](ARTWORK.md) for asset details.
