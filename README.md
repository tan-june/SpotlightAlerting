# Spotlight Alerting

**Author:** Tanmay Singhal

**Student ID:** 115123588

**Course:** CSE 518 - Spring 2026

**Research Title:** Confirming the Consequential: Human Oversight in Agentic AI

This is a React app (Vite) built for the Spotlight Alerting study. It has two main screens: a launch page that introduces the study, and the mock simulated study environment itself.

## Getting Started

Requires `node`. To run a local dev server:

```bash
npm install
npm run dev
```

## Code Structure
- `src/main.jsx` is the entry point that decides which part of the app is shown.
- `src/explanation/` is the landing page. It explains the approach and includes the interactive playground.
- `src/study/` contains the study screens (intro, trials, reveal, and done), plus `engine.js` with the scoring and vigilance rules.
- `public/data/` holds the task data (`task-set-a.json` through `task-set-d.json`), which the study loads at runtime.

## Key File: `src/study/engine.js`

`engine.js` implements the study mechanics described in the paper. It holds all constants and getter functions, calculates the risk score, and applies the required friction.

## Additional Artificats:
As part of this Github repo, we also include a short video as a demo of the React App. As well as the presentation used in a formal forum for the course.