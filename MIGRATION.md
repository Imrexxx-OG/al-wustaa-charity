# CRA to Vite + Router + Volunteer form
Do this on a new branch: `git checkout -b vite-migration`

1. Delete: node_modules, package-lock.json, src/index.js, src/App.js, public/index.html, src/components/{Header,Hero,Activities,Donations}.js
2. Copy everything from this folder into your project root (package.json, vite.config.js, index.html, vercel.json, .env.example, src/, public/_redirects). Keep your public images, book.pdf and logo.
3. Rename every remaining .js in src/components to .jsx (About, BookPromo, Footer). PowerShell:
   Get-ChildItem src\components -Filter *.js | Rename-Item -NewName { $_.Name -replace '\.js$','.jsx' }
4. npm install
5. npm run dev   (opens http://localhost:5173)
6. Add `dist` to .gitignore. The build folder is now `dist` (not `build`): update your host's "publish directory".
7. Deep links like /outreach need the host rewrite already included (Netlify: public/_redirects, Vercel: vercel.json). Other hosts need an "all routes -> index.html" rule.
