[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# Frontend Engineering

**How will the client render a design, manage state and load assets?**

Start with native elements and a working layout. Add state for user interactions and decide how the deployed application will load its data and assets.

## Contents

| Area | Jump to an entry |
| --- | --- |
| [Web platform](#web-platform) | [HTML](#html) · [CSS](#css) |
| [Frameworks, tooling and dashboards](#frameworks-tooling-and-dashboards) | [React.js](#reactjs) · [Vite](#vite) · [Tailwind CSS](#tailwind-css) · [Streamlit](#streamlit) |

> **Try this with a coding assistant**
>
> Trace how the product filter moves from a form input to the request and back to the list. Explain how to avoid stale results, preserve focus and test a production build under a subdirectory.

## Web platform

### HTML

**Markup language** · HTML gives documents structure and controls their native behaviour. A form with labels, field groups and a real submit button provides a foundation that works before client-side enhancements load.

**Example** · Build a shipping form with a fieldset for delivery options, labelled address inputs and a button. Put the expected postcode format next to its field.

**Verify** · Navigate it by keyboard, inspect the accessible names and submit with Enter. Check the values sent by unchecked, disabled and empty controls.

[Reference](https://developer.mozilla.org/en-US/docs/Web/HTML) · [↑ Contents](#contents)

### CSS

**Style language** · CSS controls layout, typography and interaction states. Grid suits two-dimensional layouts, while flexbox handles a row or column whose elements need to share space.

**Example** · Use a grid for a product gallery and a wrapping flex row for filter chips. Reserve an aspect ratio for images before they arrive.

**Verify** · Test one product and fifty, a long unbroken product code, enlarged type and a narrow viewport. Check for clipping and unintended horizontal scroll.

[Reference](https://developer.mozilla.org/en-US/docs/Web/CSS) · [↑ Contents](#contents)

## Frameworks, tooling and dashboards

### React.js

**UI library** · React.js renders component trees from props and state. Keep editable values in one owner and calculate derived values during rendering where possible.

**Example** · A basket owns product quantities. Its line items and subtotal read the same state, so removing a row updates both without another network call.

**Verify** · Change two quantities rapidly, reorder rows and remove one. Verify the right item retains focus and the subtotal matches the remaining values.

[Reference](https://react.dev/learn) · [↑ Contents](#contents)

### Vite

**Development and build tool** · Vite serves modules during development and produces deployable assets for a production build. Check production output when a feature relies on a development proxy or a particular base path.

**Example** · A documentation site works at the domain root locally but deploys under a subdirectory. Configure the asset base and inspect generated links.

**Verify** · Build and serve the output at the target path. Refresh a nested page and open a lazily loaded view without relying on the development server.

[Reference](https://vite.dev/guide/) · [↑ Contents](#contents)

### Tailwind CSS

**Utility CSS framework** · Tailwind CSS composes styles from utility classes and shared design values. Named variants help repeated components keep spacing, focus styles and colours consistent.

**Example** · Create a button with primary, quiet and destructive variants. Map each variant to a complete set of classes so the build can detect them.

**Verify** · Inspect all variants in the production build, including focus, disabled and high-contrast states. Look for unintentionally missing styles.

[Reference](https://tailwindcss.com/docs) · [↑ Contents](#contents)

### Streamlit

**Python application framework** · Streamlit builds interactive data applications from Python scripts. Widgets trigger reruns, so decide which values belong to a session and which expensive calculations can safely be reused.

**Example** · Let an analyst load a sample spreadsheet, filter one region and download the filtered table. Preserve the chosen region while a chart changes.

**Verify** · Open two browser sessions with different datasets. Verify the selected rows and exports remain separate and match the chart.

[Reference](https://docs.streamlit.io/) · [↑ Contents](#contents)

## Before release

- [PERF-02 · Debounce requests triggered by typing](../checklists/production-readiness.md#perf-02-debounce-requests-triggered-by-typing)
- [PERF-03 · Lazy-load offscreen images](../checklists/production-readiness.md#perf-03-lazy-load-offscreen-images)
- [PERF-07 · Compress text responses with Brotli where useful](../checklists/production-readiness.md#perf-07-compress-text-responses-with-brotli-where-useful)
- [UX-03 · Prevent unexpected layout shifts](../checklists/production-readiness.md#ux-03-prevent-unexpected-layout-shifts)

[Handbook](../README.md) · [UI Design and Components](ui-design.md) · [Backend and APIs](backend.md)
