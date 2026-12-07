# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + TypeScript, static output deployed to GitHub Pages through GitHub Actions. GSAP for animation. Chosen by the user from three options.

## Users

Primary: recruiters and hiring managers evaluating Vrajesh Nasit for software engineering roles. They skim fast, then look for proof of engineering depth, real shipped projects, and a quick way to make contact. Secondary (not confirmed as a target): engineers reviewing source code.

## Product Purpose

A personal portfolio for a software engineer who is open to software engineering opportunities. Success is a recruiter reaching email, LinkedIn, or GitHub after seeing credible, concrete evidence of engineering ability.

## Positioning

The work is real and runnable: every featured project has a live app and a public source repository, spanning AI applications, fintech tools, and real-time systems.

## Operating Context

Visitors arrive from a resume, LinkedIn, or an application link. The site is served at https://vrajesh-works.github.io/ from the GitHub repository Vrajesh-works/Vrajesh-works.github.io.

## Capabilities and Constraints

- Static hosting only (GitHub Pages). No server code.
- Existing routes: home (work), about, 404. Existing Google Analytics 4 tag (G-PCEVZKD3KG) is retained.
- Name: Vrajesh Nasit. Education: Northeastern University.
- Experience: Software Engineer Intern, Wave Life Sciences, USA (Jan 2026 - Sep 2026); Software Development Engineer, Duma Info Services, India (Aug 2023 - Aug 2024); Software Development Engineer, Kurm Infotech, India (May 2022 - Nov 2022).
- Toolkit: TypeScript, JavaScript, Next.js, HTML and CSS; Python, FastAPI, PostgreSQL, Kafka; LangChain, pgvector, ChromaDB; Git, Vercel, Render, GitHub Pages.
- Open decision: whether to add a resume PDF (none is in the repo).
- Planned future feature (not built now, design must leave room for it): a live "agents" showcase page showing the user's AI agents and which project each is working on right now. Data source, update mechanism, and hosting (static site, so likely a published JSON feed) are undecided. Do not fabricate agent activity; until real data exists, the page must not appear or must be clearly labeled as a preview.
- Owner self-description: a software engineer who builds AI products with the user in mind. Positioning leans on user experience, product thinking and AI; it is not a design portfolio.

## Brand Commitments

Name only. The user chose to drop the Krishna and peacock identity entirely (monsoon scene, peacock art, makhan pot, devotional footer line). Nothing from that world carries forward.

## Evidence on Hand

Five projects, with live links and source:
- BindBench: protein-target and compound screening workbench (Next.js, TypeScript, PostgreSQL, Boltz-2). Live: bindbench.vercel.app. Source: Vrajesh-works/BindBench. Screenshot: public/img/bindbench.jpg.
- Equity Terminal: stock screener scoring a universe of 24 equities on valuation, financial health, and momentum (Python, JavaScript, yfinance). Live: vrajesh-works.github.io/Stock-Screener. Screenshot: public/img/equity-terminal.jpg.
- SOR Lab: smart order router lab using the Cont-Kukanov cost model against TWAP, VWAP, and Best-Ask baselines (Python, NumPy, Kafka, Streamlit). Live: quant-dev.streamlit.app. Screenshot: public/img/sor-lab.jpg.
- Market Data Service: provider-based market data API (FastAPI, PostgreSQL, optional Kafka). Source only.
- AI Study Assistant: questions, summaries, and quizzes from notes with source-linked answers (LangChain, ChromaDB, FastAPI). Source only.

Absences that must not be fabricated: testimonials, customer logos, metrics, user counts, awards, resume contents beyond the roles above. A portrait exists at public/img/vrajesh-portrait.webp.

## Product Principles

1. Evidence over adjectives: every claim is backed by a runnable project or source link.
2. A recruiter should reach a contact action within one scroll from any page.
3. Honest scope: project pages state what was built and its limits (educational tools, predictions that do not replace experiments).
4. Fast, accessible, and readable without JavaScript.

## Accessibility & Inclusion

No product-specific standard was stated. Existing behavior to preserve: skip link, keyboard-operable controls, reduced-motion support, content readable without JavaScript.
