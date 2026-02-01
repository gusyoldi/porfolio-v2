# Portfolio V2 - Documentation for AI Agents

## Project Overview

This is a personal portfolio website (Version 2). It is designed to be fast, accessible, and easy to maintain.

## Tech Stack

- **Framework**: [Astro](https://astro.build/) (v5.x)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (v4.x)
- **Package Manager**: pnpm

## Project Architecture (`src/app`)

The project moves most logic and components into `src/app` to separate concerns and keep `src/pages` clean.

### Directory Structure

- **`src/app/adapters/`**: Functions to transform data from external sources (or Content Collections) into Domain models.
- **`src/app/domain/`**: TypeScript interfaces and types defining the data models (e.g., `Project`).
- **`src/app/components/`**:
  - **`sections/`**: High-level components that correspond to page sections (Hero, Projects, Contact, Footer).
  - **`ui/`**: Low-level, reusable UI components (Cards, Buttons, Inputs).
- **`src/app/layouts/`**: Layout components (e.g., `BaseLayout`, `SectionLayout`).
- **`src/app/styles/`**: Global styles and Tailwind configuration.

### Content

- **`src/content/`**: Astro Content Collections. Used for storing project data (Markdown/MDX).

## Sections

The portfolio is composed of the following sections:

1.  **Hero** (Implemented as `Welcome.astro`):
    - Contains a personal image and introductory text.
2.  **Projects** (Implemented as `Projects.astro`):
    - **Layout**: Grid system.
    - **Components**: Uses `Card.astro` to display project previews.
    - **Interaction**: Clicking a project opens a detailed view (`ProjectDetail`) with description, image, and tech stack.
3.  **Contact** (To be implemented):
    - A contact form for recruiters.
4.  **Footer** (To be implemented):
    - Contains social links (GitHub, LinkedIn, Mail) as icons.

## Workflows for Agents

- **Adding a new Section**: Create the component in `src/app/components/sections/`, then import and add it to `src/pages/index.astro`.
- **Styling**: Use Tailwind CSS classes directly in the markup.
- **Data**: When adding new projects, add them to `src/content/projects/` and ensure the `project.adapter.ts` correctly handles the data.

## Commands

- `pnpm dev`: Start the local development server.
- `pnpm build`: Build the site for production.
- `pnpm check`: Run TypeScript check.

## Testing

- **Visual Tests**: Use Playwright to test the visual appearance of the site.
  - Run `pnpm test` to execute tests.
  - **Update Snapshots**: Run `pnpm test --update-snapshots` to update reference screenshots.
  - **Test File**: `tests/visual.spec.ts`
  - **Test Description**: Verifies the title and content of the homepage.
