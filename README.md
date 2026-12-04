# Kenn Apolinario | Personal Portfolio

A personal portfolio website built for the **Mata Technologies Inc. Web Development Intern Challenge**. It presents my projects, skills, education, certificates, and contact details with smooth animations, a 3D hero background, dark and light mode, and a live GitHub repository list.

## Live Website

- **Live URL:** `https://kenn-portfolio-sooty.vercel.app` *(replace this with your deployed link from Vercel, Netlify, or GitHub Pages before submitting)*

## What This Site Includes

- **Home:** My name, profile photo card (tilts in 3D with the mouse), rotating role title, short bio, resume link, and a live 3D chrome ribbon background.
- **Projects:** Filterable list of 6 real projects (`All`, `Full-Stack`, `Mobile`, `IoT`), pop-up project details when you click a card, and a live GitHub section that loads my public repositories automatically.
- **Tech Stack & Skills:** A moving tech ticker (with a Pause button), clickable skill rows that open to show what I build, and a full list of tools I use.
- **Background & Certificates:** My project experience, SLSU Tomas Oppus education info, and 6 Coursera certificates you can click to view full size.
- **Contact:** Copy-email button, phone and resume links, and a working contact form (`Name`, `Email`, `Message`) that checks your inputs and shows a confirmation message on submit.
- **Dark & Light Mode:** Toggle button in the top bar that remembers your choice even after refreshing the page.

## Technologies Used

- **React 19** for building the user interface
- **Vite 8** for fast local development and production builds
- **Tailwind CSS v4** for responsive layout and styling
- **Three.js** for the 3D liquid-chrome ribbon in the hero section
- **GSAP + ScrollTrigger** for the intro loader, 3D card tilt, and scroll animations
- **Lucide React** for clean UI icons
- **GitHub Public API** for loading my public repositories automatically
- **Docker + Nginx** for optional containerized builds and deployment

## Folder Structure

Each folder has one clear job:

```text
src/
├── data/         # All text, projects, skills, and certificate info (portfolio.js)
├── services/     # Calls external APIs like GitHub (github.js)
├── utils/        # Small pure helpers like form validation and 3D lighting
├── hooks/        # Reusable React logic (theme, modals, GitHub data)
└── components/
    ├── layout/   # Top navbar, intro loader, and footer
    └── sections/ # Each page section (hero, projects, stack, background, contact)
```

## How to Run Locally

Make sure you have **Node.js** installed, then run:

```bash
# 1. Clone the repository
git clone https://github.com/ignatiuskenn/kenn-portfolio.git
cd kenn-portfolio

# 2. Install packages
npm install

# 3. Start the local dev server
npm run dev
```

Open the local link printed in your terminal (usually `http://localhost:5173`).

### Run with Docker

If you have **Docker** installed, you can build and run the production site in a container without installing Node.js locally:

```bash
# 1. Build the Docker image
docker build -t envy-portfolio .

# 2. Run the container on port 8080
docker run -p 8080:80 envy-portfolio
```

Then open `http://localhost:8080` in your browser.

### Other Useful Commands

```bash
# Check code for lint issues
npm run lint

# Build the site for production
npm run build

# Preview the production build locally
npm run preview
```

