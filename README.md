# sujantimilsina.com

Personal portfolio of **Sujan Timilsina**, a software engineer and Computer Science student at Rutgers University–New Brunswick.

Live: https://www.sujantimilsina.com

## Stack

- React 19 + Vite
- Tailwind CSS v4
- No UI or animation libraries. Scroll reveals use `IntersectionObserver`, and the project diagrams are plain JSX/SVG.

## Editing content

All copy (experience, projects, skills, links) lives in [`src/constants/index.js`](src/constants/index.js).
Project screenshots are in `public/work/`, and the resume PDF is `public/Sujan_Timilsina_Resume.pdf`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```
