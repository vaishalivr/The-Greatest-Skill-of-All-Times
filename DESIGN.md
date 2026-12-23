# Design Guidelines

## 1. Design Philosophy

The application is an immersive, interactive
storytelling experience.

The design should encourage curiosity, discovery
and deliberate interaction.

Every visual element should contribute to the
narrative or support the reading experience.

The design system should support consistency
while allowing creative experimentation.

## 2. Visual Hierarchy

- The narrative is the primary content.
- Color supports the emotional experience.
- Interaction should encourage exploration.
- Avoid unnecessary interface elements.
- Maintain intentional visual breathing space.
- Establish hierarchy through typography,
  spacing, scale and contrast.

## 3. Color

- Color is an active storytelling element.
- Each screen may have a different background color.
- Color removal should be gradual and localized.
- Text must remain readable throughout interaction.
- Use semantic color tokens for shared UI elements.
- Preserve sufficient contrast across all states.

## 4. Typography

- Prioritize readability.
- Establish a clear typographic hierarchy.
- Use relative units for text sizing.
- Maintain comfortable reading widths.
- Allow text to reflow across screen sizes.
- Use typography tokens defined in tokens.css.

## 5. Layout and Spacing

- Each screen occupies at least one viewport.
- Allow sections to grow for longer content.
- Use consistent spacing tokens.
- Encourage intentional use of negative space.
- Allow experimental text positioning.
- Avoid unintended content clipping and overflow.

## 6. Design Tokens

Design tokens are maintained in:

src/design-systems/tokens.css

### Primitive Tokens

Represent raw design values such as colors,
dimensions and spacing scales.

### Semantic Tokens

Represent the intended purpose of a design value.

Examples:

- --color-text-primary
  Primary narrative content.

- --color-text-secondary
  Supporting information and captions.

- --color-surface-reading
  Background surface supporting text readability.

- --reading-width
  Comfortable maximum width for narrative content.

- --page-gutter
  Space between content and viewport edges.

Prefer semantic tokens when styling components.

## 7. Components

### Screen

Purpose:
Provide a composition for one section of
the narrative.

Use when:
Creating an individual storytelling screen.

Behavior:

- Support responsive layouts.
- Accommodate varying content lengths.
- Support configurable background colors.
- Remain independent of scrolling direction.

### TextBlock

Purpose:
Present narrative content.

Use when:
Displaying headings, paragraphs or short passages.

Behavior:

- Maintain readability.
- Support configurable positioning.
- Preserve text selection.
- Remain independent of background interactions.
- Use semantic HTML.

## 8. Interaction and Motion

Motion should support the narrative.

Interactions should feel intentional,
responsive and visually coherent.

### Color Removal

- Remove color around the point of interaction.
- Use soft transitions and gradual boundaries.
- Repeated interactions should deepen the effect.
- Preserve previously affected areas when navigating.
- Keep narrative content unaffected.
- Avoid accidental color removal during scrolling.

### Scrolling

- Preserve intuitive navigation.
- Support forward and backward movement.
- Use full-screen scroll snapping so each section settles fully in the viewport.
- Maintain consistent narrative order.
- Keep scrolling independent of color removal, except on the opening screen:
  scrolling to the next screen remains locked until its scratch layer is visually
  cleared, allowing a tiny tolerance for residual pixels.
- Avoid trapping the user within an interaction.

## 9. Responsive Behavior

### Mobile

- Initial navigation direction is vertical.
- The next screen appears below the current screen.
- Support touch-based interaction.

### Desktop

- Initial navigation direction is horizontal.
- The next screen appears to the right.
- Vertical wheel or trackpad scrolling advances
  horizontal navigation.
- Support mouse-based interaction.

### Responsive Principles

- Navigation directions are experimental.
- Support configurable navigation directions.
- Preserve content hierarchy across devices.
- Allow layouts to adapt to available space.
- Use normal vertical flow when necessary
  to preserve readability.

## 10. Accessibility

- Maintain sufficient color contrast.
- Preserve semantic HTML.
- Support keyboard navigation.
- Maintain visible focus indicators.
- Respect reduced-motion preferences.
- Keep text readable and selectable.
- Ensure the complete narrative remains accessible
  without performing visual interactions.

## 11. Creative Boundaries

### Maintain Consistency

- Typography hierarchy
- Design token usage
- Accessibility
- Component behavior
- Spacing conventions
- Visual readability

### Allow Experimentation

- Background color palettes
- Screen compositions
- Text positioning
- Scroll direction
- Scroll behavior
- Interaction intensity
- Animation timing
- Visual transitions

## 12. Design System Evolution

- Document recurring design decisions.
- Identify opportunities for component reuse.
- Record the reasoning behind accepted patterns.
- Keep experimental features application-specific
  until their reusability is established.
- Refine design guidance based on prototype reviews.
- Evaluate whether agents can interpret and
  implement the design system independently.
