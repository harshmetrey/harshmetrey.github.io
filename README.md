# harshmetrey.github.io

Portfolio of **Harsh Metrey**, a senior frontend & cross-platform engineer (React · React Native · TypeScript).

Live: https://harshmetrey.github.io

It showcases my open-source npm packages, including a **live demo rendered by `universal-headless-carousel` itself**, and pulls live download counts from the npm API.

## Stack
React 19 · TypeScript · Vite · plain CSS (no UI framework) · GitHub Actions → GitHub Pages

## Develop
```bash
npm install
npm run dev
```

All content lives in `src/data/site.ts`, so you can update text, links and packages there without touching components.

## Deploy (one-time setup)
1. Create a public GitHub repo named exactly **`harshmetrey.github.io`**.
2. Push this folder to its `main` branch.
3. In the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Every push to `main` now builds and deploys through `.github/workflows/deploy.yml`.
