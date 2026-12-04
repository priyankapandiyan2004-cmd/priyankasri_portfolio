# Priyankasri S — 3D Portfolio

An upgraded, fully interactive 3D version of Priyankasri's portfolio. Built with **React + Vite + Three.js** and designed around the original dark/amber/mint visual language.

## What's inside

- **Interactive 3D scene** — a molten core, orbital rings, satellites, particles and a star field rendered with React Three Fiber. The camera composition reacts to scroll and pointer movement.
- **Floating 3D profile card** — the portrait gently floats, tilts with the mouse, lifts on hover and casts layered shadows, with a glowing violet/electric-blue ring system and drifting particles around it. Touch devices keep the ambient motion but skip the pointer tilt.
- **Voice intro and spoken replies** — Web Speech API narration with play/pause/resume/stop controls and no autoplay (no audio file required).
- **All original content** — profile, skills, MCA education, four projects, internships, seven certifications and the Idea Pitching award.
- **Motion & polish** — preloader, scroll-reveal sections, 3D project tilt/spotlight cards, marquee, active navigation, copy-email toast, back-to-top.
- **Responsive** — layout, 3D composition, typography and touch targets adapt from large desktop down to 320 px.
- **Accessible** — semantic sections, keyboard focus states, `aria` labels and a full `prefers-reduced-motion` fallback.
- **GitHub Pages ready** — relative asset base (`base: './'`), `.nojekyll`, and an automated Pages workflow.

## Stack

| Purpose | Technology |
| --- | --- |
| UI | React 19 |
| Build | Vite 8 |
| 3D | Three.js + @react-three/fiber + @react-three/drei |
| Motion | Framer Motion |
| Icons | Lucide React |
| Fonts | Archivo Black, Space Grotesk, Inter, JetBrains Mono |

## Local development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production output is written to `dist/`.

## Deploying to GitHub Pages

### Option A — automatic (recommended)

The repository includes `.github/workflows/deploy.yml`.

1. Push the project to a GitHub repository with a `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push to `main` (or run the workflow manually from the **Actions** tab).

The site will deploy to:

- `https://<username>.github.io/<repository>/` for a project repository
- `https://<username>.github.io/` for a user/organization site repository

`vite.config.js` uses a relative base, so the same build works at either path.

### Option B — manual build upload

```bash
npm run build
```

Upload the contents of `dist/` to the branch/folder configured in GitHub Pages. Keep the generated `dist/.nojekyll` file so GitHub does not process the assets through Jekyll.

## Project structure

```
.
├─ .github/workflows/deploy.yml   # GitHub Pages deployment
├─ public/                        # favicon, resume, certificates, research paper
│  └─ images/profile.png          # hero portrait
├─ src/
│  ├─ components/                 # Scene, Nav, Hero, sections, five doors, chatbot
│  ├─ data/portfolio.js           # classic portfolio content
│  ├─ data/doors.js               # five-door content
│  ├─ data/chatbotKnowledge.js    # verified chatbot knowledge base
│  ├─ lib/chatbotEngine.js        # chatbot answer rules
│  ├─ hooks/                      # reduced-motion, typewriter, speech
│  ├─ styles/global.css           # design system + responsive layout
│  ├─ App.jsx
│  └─ main.jsx
├─ index.html
├─ vite.config.js
└─ package.json
```

## Editing content

All copy, links and section data live in **`src/data/portfolio.js`**. Update that file to change the email, social links, skills, projects, certifications, etc.

The hero portrait is **`public/images/profile.png`**. Replace it with another square image of the same name to update the floating card — no code changes needed. The float, tilt, rings, particles and hover behaviour are implemented in `src/components/HeroVisual.jsx` and the `.holo-*` rules in `src/styles/global.css`.


## Experience highlights

- **Five Doors — One Story:** an interactive, 3D-inspired entrance and door hall that reveals the About, Projects, Skills, Certifications and Research rooms. A launcher in the classic portfolio lets visitors reopen the experience.
- **Priyanka's AI Assistant:** a floating, glassmorphism chatbot (bottom right) with eight suggested questions. It uses a local, verified knowledge base only — no API key, no external calls and no invented facts. It politely refuses unrelated questions and does not share private contact details in chat.
- **Premium colour system:** layered midnight navy, deep indigo, muted violet, teal and cyan backgrounds with restrained dusty-pink and champagne accents, glassmorphism panels, ambient glows, subtle particles and coordinated per-door accent colours.

All source content for the chatbot lives in `src/data/chatbotKnowledge.js`; its answer rules live in `src/lib/chatbotEngine.js`. Door content lives in `src/data/doors.js`.
