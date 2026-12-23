# Restaurant demo template (Phase 1)

    npm install
    npm run dev
    npm run build   # output: dist/

## Naye client ke liye
1. `src/data/siteConfig.ts`: naam, headline, numbers, address, FSSAI, menu, colors badlein.
2. Client ki final site par `isDemo: false` karein. Sample reviews hatayein.
3. GitHub par push karein, Vercel/Netlify par deploy karein (build `npm run build`, folder `dist`).

## Apne 3D models
GLB ko `public/models/` mein rakhein aur dish mein `glb: "/models/pizza.glb"` add karein, e.g.
`{ ...d("Farm Pizza", 249, "Loaded veggies", true, 1, "pizza"), glb: "/models/pizza.glb" }`.
Model ko center mein, lagbhag 2 units chauda rakhein. Sirf licensed models use karein.

## 10 minute mein naya client
Sab `src/data/siteConfig.ts` mein:
1. `site`: naam, headline, description, phone, WhatsApp, email, address, hours, FSSAI
2. `theme`: brand color (`--primary`, `--primary-dark`)
3. `menu` aur `featured`: dishes aur prices
4. `about`, `whyUs`, `gallery`, `testimonials`, `mapEmbedUrl`
Opening hours badlein to `src/pages/BookTable.tsx` ki time limit bhi badlein.

## 5 minute mein demo link
1. Is project ki copy banayein, client ka naam aur city daalein, `isDemo: true` rakhein.
2. Numbers apne rakhein, taaki test order restaurant ke naam par kisi aur ko na jaayein.
3. `npm run build`, phir `dist` folder ko app.netlify.com/drop par drag karein. Link share karein.

## Vercel / Netlify (GitHub se)
Repo import karein. Build: `npm run build`, output: `dist`. Koi environment variable nahi chahiye.
Client ki final site: `isDemo: false`, asli reviews, aur aisi hosting jiske terms commercial use allow karein.
