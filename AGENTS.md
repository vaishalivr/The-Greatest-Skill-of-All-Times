# Agent Instructions

## 1. Project Context

This is an experimental single-page application exploring interactive storytelling.

The project also serves as the foundation for a reusable, agent-readable design system.

## 2. Required Context

Before implementing any task:

- Read README.md for project context.
- Read DESIGN.md for design principles.
- Inspect package.json for dependencies and scripts.
- Inspect tokens.css before styling components.
- Inspect relevant existing components and identify opportunities for reuse. Before creating a new component, check for any existing component that can be extended to reuse. Ask a question if you see that an exisiting component can be extended. Else create a new one.
- Report missing or conflicting requirements.

## 3. Technical Conventions

- Use Svelte 5.
- Use Vite.
- Use JavaScript.
- Use native CSS and CSS custom properties.
- Use HTML Canvas for color removal.
- Prefer native browser capabilities.
- Minimize external dependencies. Inspect existing dependencies and utilities before proposing new ones. Avoid installing dependencies for trivial functionality. Avoid dependencies that duplicate existing capabilities. Do not install dependencies for hypothetical future use.

## 4. Project Architecture

Follow the established project structure.

### Design Foundations

src/design-systems/

Contains:

- tokens.css
- base.css

### Reusable Components

src/design-system/components/

Contains reusable Svelte components.

### Application Features

src/features/

Contains application-specific interactions
and experimental functionality.

### Content

src/data/

Contains narrative content and screen data.

### Configuration

src/interaction.config.js

Contains adjustable interaction parameters.

## 5. Component Architecture

- Every page or screen must have its own dedicated wrapper component.
- Page wrappers are responsible for layout, composition and page-specific behavior.
- Reusable components must be placed inside their respective page wrappers.
- App.svelte should compose page wrappers only.
- Do not create additional wrapper components unless justified.

## 6. Styling Rules

- All font sizes must use rem units.
- Never use px, em, vw, vh, or percentages for font sizes.
- Always use typography tokens defined in tokens.css.
- Do not hardcode font sizes inside components.
- If a required font size is missing, propose a new token before implementing it.

## 7. Code Organization

- Keep components small and focused.
- Separate content from presentation.
- Separate configuration from implementation.
- Separate interaction logic from visual content.
- Keep state local unless sharing is necessary.
- Avoid duplicated logic.
- Avoid unrelated changes.
- Preserve existing user modifications.

## 8. Design System Compliance

- Follow the principles defined in DESIGN.md.
- Reuse existing components whenever appropriate.
- Inspect existing tokens before creating new ones.
- Prefer semantic tokens over primitive tokens.
- Avoid hardcoded shared visual properties.
- Avoid creating duplicate design tokens.
- Explain the purpose of new design tokens.
- Document accepted reusable design decisions.
- Preserve visual consistency and readability.
- Never hardcode color values anywhere outside tokens.css. Before adding a new value to token.css ask for permission.

## 9. Experimental Features

The following parameters should remain configurable:

- Scroll direction
- Scroll behavior
- Interaction radius
- Color removal intensity
- Edge softness
- Animation duration
- Screen composition
- Text positioning

Store interaction settings in
src/interaction.config.js.

Store screen-specific content and composition
in src/data/screens.js.

Avoid hardcoding experimental parameters
inside components.

Changing supported experimental settings should
not require rewriting component logic.

## 10. Responsive Development

- Support mobile, tablet and desktop layouts.
- Preserve the intended responsive behavior.
- Keep navigation direction configurable.
- Preserve native scrolling wherever possible.
- Avoid unintended horizontal overflow.
- Verify behavior after viewport resizing.
- Preserve readability at increased zoom levels.

## 11. Interaction Rules

- Keep scrolling independent of color removal.
- Distinguish deliberate taps from swipe gestures.
- Support mouse and touch interactions.
- Preserve text selection.
- Preserve interaction states during navigation.
- Keep color removal localized.
- Respect reduced-motion preferences.
- Clean up event listeners and animation callbacks
  when components are destroyed.

## 12. Implementation Workflow

1. Understand the requested task.
2. Inspect relevant files and documentation.
3. Identify reusable components and tokens.
4. Determine the smallest complete change.
5. Implement the requested functionality.
6. Review the changes against DESIGN.md.
7. Run relevant verification checks.
8. Fix identified issues.
9. Provide a completion report.

Implement one coherent change at a time.

## 13. Testing and Verification

After implementation:

- Run applicable scripts from package.json.
- Run npm run build.
- Run available lint and test scripts.
- Inspect the browser console for errors.
- Verify relevant responsive layouts.
- Verify relevant mouse and touch interactions.
- Check keyboard accessibility.
- Check for unintended visual regressions.
- Review the final code changes.

If a check cannot be performed, report the reason.

Do not claim that an unperformed check has passed.

## 14. Mandatory Compliance Review

After completing every implementation task:

- Review the changes against all applicable
  instructions in AGENTS.md and DESIGN.md.
- Identify deviations from the design system.
- Provide evidence for each compliance claim.
- Fix identified violations where possible.
- Repeat the affected checks after corrections.
- Report unresolved violations.

Use the following status categories:

- PASS
- FAIL
- UNVERIFIED
- NOT APPLICABLE

Present the compliance report in a table with
the following columns:

| Requirement | Status | Evidence |
| ----------- | ------ | -------- |

Evidence may include:

- File names
- Line numbers
- Test results
- Build results
- Browser observations
- Screenshots

## 15. Completion Report

At the end of every implementation task, provide a concise summary of:

- Changes made.
- Files created or modified.
- Existing components and tokens reused.
- New components or tokens introduced.
- Verification performed.
- Compliance review.
- Assumptions made.
- Remaining limitations.

## 16. Definition of Done

A task is complete when:

- The requested functionality works.
- Existing functionality is preserved.
- Applicable design guidelines are followed.
- Relevant verification checks pass.
- The production build succeeds.
- Relevant documentation is updated.
- The compliance review is completed.
- Remaining limitations are clearly disclosed.

## 17. Requirement Verification

After completing every task:

- List each requirement from the user's prompt.
- Check the implementation against each requirement.
- Check compliance with AGENTS.md and DESIGN.md.
- Provide evidence for each verification.
- Report each requirement as Pass, Fail or Unable to verify.
- Explicitly disclose any deviations or assumptions.
