# Sriya Reddy — Personal Portfolio

A personal portfolio showcasing my research experience, projects, technical skills and achievements in Artificial Intelligence, Machine Learning and Computer Vision.

## Project Overview

This portfolio presents the academic profile, research experience, technical case studies, and leadership background of **Sriya Reddy** (Computer Science undergraduate at **IIIT Vadodara**). It combines editorial typography, subtle Framer Motion interactions, and structured scientific storytelling while keeping all research metrics, methodologies, and credentials accurate and accessible.

## Technologies Used

- **React 19** (`react`, `react-dom`)
- **Vite 8** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS v4** (`@tailwindcss/vite`, `tailwindcss`)
- **Framer Motion** (`framer-motion`)
- **Lucide React** (`lucide-react`)
- **Oxlint** (`oxlint`)

## Main Features

- **Hero & Research Highlights**: Full-screen celestial introduction with immediate positioning (`IIT Ropar`, `ICVGIP 2025`, `99.42% Model Accuracy`) and verified achievement blocks (`99.42%`, `89%`, `3`, `100+`).
- **About & Education (`Beyond the Algorithms`)**: Complete academic summary, research interests, and B.Tech timeline at **Indian Institute of Information Technology Vadodara** with relevant coursework.
- **Research Centrepiece**:
  - **IIT Ropar (Medical Image Analysis)**: Full methodology, Prototypical Networks + Monte Carlo Dropout/BALD + Dueling DQN details, interactive conceptual workflow diagram, and `89%` experimental few-shot setting highlight.
  - **ICVGIP 2025 Workshop (IIT Mandi)**: Verified authorship paper details, qualitative CNN architecture comparison (`ResNet50`, `InceptionV3`, `DenseNet201`), and interactive Authorship Certificate PDF viewer.
- **Technical Case Studies (Projects)**:
  - **Offline Signature Forgery Detection using Deep Learning**: Siamese Network with Triplet Loss, 200+ signature pairs augmented to 5,500+ samples, and 5-metric security evaluation.
  - **Image Splicing Forgery Detection using Transfer Learning**: CASIA 2.0 (`7,000+` images) evaluation across ResNet50, InceptionV3, and DenseNet201 (`99.42%` peak accuracy).
- **Technical & Soft Skills, Leadership & Contact**: Filterable technical taxonomy, documented competencies, IIIT Vadodara leadership timeline, interactive Research Interests Constellation, and verified contact/resume links.

## Project Structure

```text
.
├── public/
│   ├── assets/
│   │   ├── ICVGIP_AUTHOR_CERTIFICATE_2025.pdf
│   │   └── Sriya_Reddy_Resume.pdf
│   ├── images/
│   │   ├── hero-celestial.jpg
│   │   ├── medical-vision.jpg
│   │   ├── signature-forensics.jpg
│   │   └── splicing-forensics.jpg
│   └── favicon.svg
├── src/
│   ├── animations/
│   │   └── variants.js
│   ├── components/
│   │   ├── AboutEducationSection.jsx
│   │   ├── CelestialMotion.jsx
│   │   ├── ConstellationContactSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── HighlightsSection.jsx
│   │   ├── MotionPrimitives.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── ResearchSection.jsx
│   │   └── SkillsSection.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Installation Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/sriya32/sriya-reddy-portfolio.git
   cd sriya-reddy-portfolio
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Local Development Instructions

Start the Vite development server with hot module replacement:

```bash
npm run dev
```

Open `http://localhost:5173/` in your browser.

## Production Build Instructions

Run linting and generate the optimized production bundle in `dist/`:

```bash
npm run lint
npm run build
```

Preview the production build locally:

```bash
npm run preview
```
