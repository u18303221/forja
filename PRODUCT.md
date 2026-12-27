# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Adult beginners starting from zero, each on their own iPhone (installed as a home-screen web app). They train at home with the phone propped on the floor or a chair, in the morning before work or on arriving home. Long desk-bound workdays; little spare time. Two people in one household use it, each with an independent plan.

## Product Purpose

A home trainer that decides everything for the user: which routine each day, which days, how many sets and reps, when to add exercises, load and cardio minutes. The user only picks morning or evening and reports how each session went. Success is showing up three to four times a week and seeing strength, waist and weight move within weeks.

## Positioning

Coach-led, not a catalogue: no routine picker, no day picker, no level picker. Progression adapts from the user's own feedback (per-set reps done, session rating, cardio rating) and from gaps in training (long breaks restart the plan).

## Operating Context

- Used mid-workout: glanced at between sets, touched with sweaty hands, often from a short distance.
- Equipment: a sturdy chair, a wall, a table, a backpack loaded with books or water bottles, two water bottles, optional ab wheel.
- Offline-first PWA; optional Google sign-in syncs one plan per account across devices.

## Capabilities and Constraints

- Single static file app (`index.html`, inline CSS/JS/SVG), service worker `sw.js`, hosted on GitHub Pages. No build step, no external fonts or images.
- Exercise figures are procedurally animated SVG (2D rig with inverse kinematics), one start and one end pose per exercise.
- Screens: Hoy (today), Ejercicios (library), Progreso, Perfil; full-screen workout player; onboarding.
- Spanish-only copy.
- No reminders, no vibration.

## Brand Commitments

- Name: Forja.
- Voice: a direct, warm personal trainer speaking in second person, short sentences.

## Evidence on Hand

No testimonials, photos or real-user data. Do not fabricate results or claims.

## Product Principles

1. The trainer decides; the user never has to plan.
2. One glance tells you what to do next; text is the exception.
3. Every figure must show exactly the movement its steps describe.
4. Safety before speed: progressions never skip technique weeks.

## Accessibility & Inclusion

Readable at arm's length during exercise; large touch targets; respects reduced motion.
