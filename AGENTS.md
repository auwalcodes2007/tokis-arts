# Tokis Arts project instructions

## Scope and stack

- Use semantic HTML5, vanilla CSS, and vanilla JavaScript for this first-phase website.
- Do not introduce a framework, package manager, dependency, build tool, or backend without explicit approval.
- Keep the implementation proportionate to a small corporate website; avoid premature abstractions and unnecessary files.
- Do not add business pages or interactive features until the requirements and content are confirmed.

## Code quality

- Prefer clear, maintainable code and descriptive, kebab-case asset names.
- Use semantic elements and native browser capabilities before custom JavaScript.
- Keep CSS organized, mobile-first, and based on the existing custom-property tokens. Do not treat neutral starter values as the approved brand palette.
- Keep JavaScript minimal, use strict mode, and make it progressive enhancement. Do not add inline event handlers.
- Keep links, asset references, and filenames accurate; remove dead code and unused assets.

## Accessibility

- Preserve valid document structure, a meaningful page title, language metadata, and appropriate landmarks/headings as content is added.
- Provide accessible names and useful alternative text for meaningful images; use empty alternative text only for decorative images.
- Ensure all functionality is keyboard-operable, focus is visible, and color contrast is sufficient.
- Respect `prefers-reduced-motion`; do not rely on color, motion, or pointer input alone to communicate information.
- Prefer native controls and HTML validation; never suppress browser accessibility features without a clear, tested reason.

## Responsiveness

- Use a mobile-first approach and verify narrow, medium, and wide viewports.
- Use flexible layouts, avoid horizontal overflow, and ensure text remains readable when zoomed.
- Do not encode layout-critical breakpoint values only in custom properties: CSS media queries do not generally accept `var()` values. Keep reference tokens and literal media-query values synchronized.

## Performance and privacy

- Keep pages lightweight. Avoid unnecessary scripts, network requests, animation, and third-party services.
- Optimize approved images, declare their intrinsic dimensions, and load non-critical media lazily when appropriate.
- Do not add analytics, trackers, remote fonts, or externally hosted assets without explicit approval and privacy review.

## Content accuracy

- Do not invent Tokis Arts facts, services, claims, contact details, testimonials, legal statements, or brand direction.
- Use only user-provided or otherwise explicitly approved content. If required information is missing, leave a clear placeholder only when requested, or ask for confirmation.
- Do not present starter colors, system fonts, or structure as final design decisions.

## Safe agent behaviour

- Inspect the repository and relevant files before changing them; preserve existing user work and conventions.
- Make only changes needed for the requested task. Do not delete, overwrite, or expose unrelated files or secrets.
- Do not install dependencies, run destructive commands, or change deployment configuration without explicit approval.
- Do not commit or push changes unless the user explicitly requests it.
- Validate changed links, asset paths, accessibility basics, and responsive behavior when practical; report checks that could not be performed.
