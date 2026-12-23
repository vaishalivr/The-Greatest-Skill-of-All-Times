# Scroll and Color

## Project Overview

An experimental single-page application exploring interactive storytelling.

### Navigation

- Four full-viewport screens use vertical scroll snapping on mobile and desktop.
- The opening screen unlocks scrolling to the next screen once its scratch layer
  is visually cleared, allowing a tiny tolerance for residual pixels.
- After that gate is released, scratch interactions remain local to each reveal
  surface and do not block vertical navigation.
- Mouse and touch input can reveal color. Underlying narrative text remains available
  semantically without performing the visual interaction.

## Technology Stack

- Svelte 5
- Vite
- JavaScript
- CSS

## Getting Started

### Install dependencies

    npm install

### Start development server

    npm run dev

### Create production build

    npm run build

### Preview production build

    npm run preview

## Design System

The project uses a code-based, agent-readable design system.

### Documentation

- README.md
  Project overview and setup.

- AGENTS.md
  Agent instructions, development conventions and verification requirements.

- DESIGN.md
  Design principles, semantic guidance and interaction patterns.

### Design Foundations

- src/design-systems/tokens.css
  Reusable visual design values.

### Components

- src/design-systems/components/
  Reusable interface components.

`ScratchReveal.svelte` displays its children beneath a canvas foreground and
reveals content where the user drags or swipes. It accepts `brushSize` (CSS
pixels) and `foregroundColor` (a CSS color value). If no children are supplied,
it displays placeholder text.

## Project Status

Initial development and prototyping.

## Author

Vaishali Verma
