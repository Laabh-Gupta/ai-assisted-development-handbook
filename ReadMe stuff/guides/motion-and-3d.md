[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# Motion and 3D

**How can illustration, movement or spatial interaction make a feature easier to understand?**

Choose a purpose for movement before choosing a renderer. The diagram shows a single model rendered three ways. A still view with labelled controls may communicate the same idea on a slower device.

## Contents

| Area | Jump to an entry |
| --- | --- |
| [Motion guidance and effects](#motion-guidance-and-effects) | [Emil Kowalski’s skills](#emil-kowalskis-skills) · [NeuralBackground](#neuralbackground) · [MagneticCursor](#magneticcursor) · [RainingLetters](#rainingletters) · [Lime scanning animation](#lime-scanning-animation) |
| [Modelling and interactive scenes](#modelling-and-interactive-scenes) | [3D head modeling](#3d-head-modeling) · [Spline](#spline) · [Three.js and React Three Fiber](#threejs-and-react-three-fiber) · [Alternative hero concepts](#alternative-hero-concepts) · [Multi-photo face reconstruction](#multi-photo-face-reconstruction) · [Display modes](#display-modes) |
| [Avatar illustration and motion](#avatar-illustration-and-motion) | [Illustrated avatar](#illustrated-avatar) · [Floating avatar](#floating-avatar) · [Scroll to dock](#scroll-to-dock) · [Magnetic avatar toggle](#magnetic-avatar-toggle) |

![The same model drawn as a wireframe, a solid surface and a cloud of points.](../assets/geometry.svg)

> **Try this with a coding assistant**
>
> Propose a product viewer with a still-image fallback. Describe one interaction that benefits from movement, keyboard equivalents, a reduced-motion state and the measurement that would justify loading a 3D model.

## Motion guidance and effects

### Emil Kowalski’s skills

**Motion design skills** · Use motion to show where something came from and where it goes when you close it.

**How it works** · Open a filter drawer and close it before it has finished moving. A well-tuned drawer changes direction from its current position. Try two speeds and notice which lets you keep working. A person who prefers less motion should be able to use the same filters immediately.

**Technical detail** · Emil Kowalski’s `emil-design-eng` helps plan an interaction, while `improve-animations` reviews its timing, easing and response to interruption. Start with the change a person needs to notice.

**Example** · A filter panel should open from its trigger, reverse smoothly if dismissed halfway and leave focus on the trigger after closing.

**Verify** · Open and close it rapidly, then repeat with reduced motion. Confirm no invisible overlay blocks the page and focus stays predictable.

[Skills repository](https://github.com/emilkowalski/skills) · [Review examples](https://aiforui.dev/skills/improve-animations) · [↑ Contents](#contents)

### NeuralBackground

**Canvas background pattern** · Add a moving pattern of connected dots behind a short introduction.

**How it works** · Picture the backdrop of a technology event. Slowly moving points can suggest a network while the event name stays still. Try changing how many points are visible. If it becomes hard to read the title, reduce the pattern or move it away from the text.

**Technical detail** · NeuralBackground uses particles moving through a changing flow field to give a background depth. Keep a quiet region behind essential content and a still fallback.

**Example** · Place a slow field beside the heading of a technology event. Render the registration form on an opaque surface.

**Verify** · Test contrast at several animation frames. Pause work offscreen and check that a lower-powered device still scrolls smoothly.

[↑ Contents](#contents)

### MagneticCursor

**Pointer feedback pattern** · Make a small part of a button lean towards the pointer as it approaches.

**How it works** · Move across the Next button in a gallery. Only the arrow should move a few pixels. The area you can click stays in one place so the button remains easy to reach. Check the same action by pressing Enter or tapping the control on a phone.

**Technical detail** · MagneticCursor makes a visual element ease towards a nearby pointer. Keep the underlying control and its click area stationary. Use it only as optional decoration.

**Example** · In a desktop gallery, shift an arrow slightly as the cursor approaches the Next button. Leave the native pointer visible.

**Verify** · Click near each edge of the button, navigate by keyboard and use touch. Every method should advance exactly one slide.

[↑ Contents](#contents)

### RainingLetters

**Title animation pattern** · Reveal a short title by letting letters fall into place.

**How it works** · A festival name can appear a few characters at a time before settling into a readable heading. Keep the actual words available from the start for people using a screen reader. Play the effect once and let the visitor decide whether they want to see it again.

**Technical detail** · RainingLetters briefly scrambles visible characters while background symbols drift away. Keep the real heading available to assistive technology from the start.

**Example** · Reveal the name of a coding festival once on entry. Put decorative letters in a separate layer and display the final title immediately for reduced motion.

**Verify** · Inspect the accessible name during playback. It should stay constant without announcements of changing characters.

[↑ Contents](#contents)

### Lime scanning animation

**Reveal effect** · Move a bright line over an object to make small details easier to spot.

**How it works** · Think of moving a light across a sculpture. Ridges and edges stand out briefly as the line passes over them. Give the viewer a way to start a single pass, then leave a clear view of the shape so they have time to study it.

**Technical detail** · A lime scanning animation moves a thin band of light across a surface to reveal contour or texture. Use it as an optional effect with a clear end.

**Example** · On a 3D sculpture page, a user can request one sweep across the model to see ridges in its surface.

**Verify** · Repeat the effect and switch away midway. Remove the moving band afterwards and avoid implying that any measurement has been performed.

[↑ Contents](#contents)

## Modelling and interactive scenes

### 3D head modeling

**3D modelling workflow** · Build a digital head that still looks right when you turn it to the side.

**How it works** · A front view tells you how wide the face is. A side view tells you how far the nose and chin extend. Start with the large shapes and check both angles before adding smaller details. Use a made-up head or references you have permission to use.

**Technical detail** · FaceBuilder helps align reference photos to a head mesh in Blender. An artist can then refine the silhouette, topology and materials before exporting a lighter web model.

**Example** · With permission from a model, align front and side reference views for a digital portrait. Simplify the mesh for a small rotating preview.

**Verify** · Inspect the silhouette from an unused angle and check download size. Keep the reference photos out of the public asset folder.

[FaceBuilder](https://keentools.io/products/facebuilder-for-blender) · [Blender](https://docs.blender.org/manual/en/latest/modeling/meshes/introduction.html) · [↑ Contents](#contents)

### Spline

**Visual 3D editor** · Spline lets a designer build a scene you can move and explore on a web page.

**How it works** · Imagine a desk lamp in a shop window. You can decide how far its shade turns and how the light changes when someone points at it. A plain picture can appear first so people can read the product details even while the interactive version is loading.

**Technical detail** · Spline lets designers compose and prototype an interactive scene without first implementing a custom renderer. It is useful for testing whether interaction improves understanding.

**Example** · Prototype a desk lamp whose shade turns slightly towards a pointer. Compare it with a still product photograph on a phone.

**Verify** · Measure the additional load time and check that price, product details and purchase controls work while the scene loads.

[Reference](https://spline.design/) · [↑ Contents](#contents)

### Three.js and React Three Fiber

**Rendering library and React renderer** · Let someone change a product in 3D and see the result straight away.

**How it works** · Three.js draws the object and React Three Fiber connects it to the controls in a React page. Turn a bicycle frame to inspect the tubing. Now change the paint. Keeping the viewing angle steady helps you compare finishes on exactly the same part.

**Technical detail** · Three.js provides scene, camera, lighting and material primitives. React Three Fiber lets React applications describe the scene as components and connect it to application state.

**Example** · In a bicycle configurator, update the frame material when a shopper selects a colour. Keep camera orientation and zoom unchanged.

**Verify** · Change colours repeatedly, navigate away and return. Check for leftover rendering loops, duplicate canvases or steadily growing memory use.

[Three.js](https://threejs.org/) · [React Three Fiber](https://r3f.docs.pmnd.rs/getting-started/introduction) · [↑ Contents](#contents)

### Alternative hero concepts

**Concept design method** · Try different opening pictures while keeping the page’s main message the same.

**How it works** · The first large section of a website is often called the hero. A drawing can explain an unfamiliar idea, while a product screen can show exactly what a customer gets. Keep the headline and action fixed, swap the picture and ask a new reader what they think the service does.

**Technical detail** · Alternative hero concepts test which subject and composition explain the product most clearly. Keep copy and calls to action fixed while varying the main image.

**Example** · A hosting service compares a network sphere, a simplified server rack and a live dashboard preview above the same headline.

**Verify** · Ask viewers what they think the service does before explaining it. Compare comprehension as well as how quickly each option becomes visible.

[↑ Contents](#contents)

### Multi-photo face reconstruction

**Reconstruction technique** · Use several views of the same sculpture to work out its shape in three dimensions.

**How it works** · Two pictures can show how a feature sticks out by showing where it appears from different angles. More overlapping views help fill in the sides. Keep one view aside to check the result. A surface hidden in every photograph is still a guess and should be marked as uncertain.

**Technical detail** · Multi-photo reconstruction estimates one surface from matching features across several views. Areas missing from the photos remain uncertain and may need manual correction.

**Example** · Use approved reference photos of a sculpted bust to reconstruct its face for a museum viewer. Reserve one angle for evaluation.

**Verify** · Overlay a render on the reserved angle. Check eye spacing, nose depth and the outline. Remove photo metadata from anything shared.

[↑ Contents](#contents)

### Display modes

**Rendering controls** · Look at the same 3D object as a solid shape, a net of lines or a set of dots.

**How it works** · A solid view shows the finished surface. A wireframe shows the edges of the small pieces that make it up. A point view shows where the sample positions are. Keep the object at the same angle when you switch views to find areas with gaps or too little detail.

**Technical detail** · Display modes expose different properties of one model. Wireframe shows edges, solid shading shows volume and points show sampled positions.

**Example** · A mesh inspector keeps the same camera while the artist switches from Solid to Wireframe to examine dense geometry near a seam.

**Verify** · Switch modes after rotating and zooming. The chosen mode, camera pose and selected region should remain clear.

[↑ Contents](#contents)

## Avatar illustration and motion

### Illustrated avatar

**Illustration workflow** · Give a guide or profile a recognisable face that works even at a tiny size.

**How it works** · A detailed drawing that looks charming on a welcome page can turn into a blur in a toolbar. Shrink the illustration and remove the colour. If you can still recognise the owl by its eyes and outline, the main features are doing their job.

**Technical detail** · An illustrated avatar represents a person, a role or a fictional guide with consistent proportions and colour. Define a silhouette that survives reduction to icon size.

**Example** · Design a friendly geometric owl for an onboarding guide, with a full illustration and a compact circular version.

**Verify** · Inspect at 24 pixels and in monochrome. Give an interactive avatar a meaningful accessible name and hide purely decorative versions from screen readers.

[↑ Contents](#contents)

### Floating avatar

**Idle motion pattern** · Give an on-screen guide a little movement while the reader is looking around.

**How it works** · A gentle rise and fall can draw attention to help on a welcome screen. The movement can become distracting once someone starts to write. Try focusing the notes field to see the guide settle. Leave the help itself available even when the movement is off.

**Technical detail** · A floating avatar uses gentle idle movement to draw attention to an optional guide. The animation should pause when the guide is irrelevant or the user wants less motion.

**Example** · A reading app shows a floating guide beside its first tutorial. Once the reader begins typing a note, the illustration settles.

**Verify** · Enable reduced motion, zoom the page and check that the illustration never covers text, the keyboard or close controls.

[↑ Contents](#contents)

### Scroll to dock

**Scroll interaction pattern** · Keep a useful control within reach as someone moves down a long page.

**How it works** · A help button can begin beside a lesson introduction. When that introduction leaves the screen, the same button can settle into a smaller bar near the top. Scroll back up to see it return. Keeping one button avoids giving keyboard users the same stop twice.

**Technical detail** · Scroll to dock moves a prominent illustration into a smaller, predictable location once its introduction leaves the viewport. Keep the same interaction available across both positions.

**Example** · A help assistant starts beside the welcome text and docks in the toolbar when the reader reaches the first lesson.

**Verify** · Scroll back and forth across the threshold. Check for flicker, duplicated focus targets and content jumping as the illustration changes size.

[↑ Contents](#contents)

### Magnetic avatar toggle

**Toggle interaction pattern** · Turn a profile picture into a button that opens and closes account options.

**How it works** · A small tilt on hover hints that the portrait is clickable. The actual button stays still so you can press it easily. The open panel should have an obvious way back. Close it with Escape and check that you can continue using the keyboard from the portrait.

**Technical detail** · A magnetic avatar toggle, sometimes called Switch, lets a portrait respond to nearby pointer movement while an ordinary control opens or closes a panel. Choose the control semantics according to its action.

**Example** · A profile portrait opens account preferences. The portrait leans slightly on hover while the button announces whether the panel is expanded.

**Verify** · Activate it with Enter, Space and touch. Dismiss the panel with Escape, return focus and preserve the same target with motion disabled.

[↑ Contents](#contents)

## Before release

- [PERF-03 · Lazy-load offscreen images](../checklists/production-readiness.md#perf-03-lazy-load-offscreen-images)
- [PERF-04 · Choose an efficient image format and size](../checklists/production-readiness.md#perf-04-choose-an-efficient-image-format-and-size)
- [UX-06 · Use purposeful page transitions](../checklists/production-readiness.md#ux-06-use-purposeful-page-transitions)

[Handbook](../README.md) · [UX and Accessibility](ux-design.md) · [Frontend Engineering](frontend.md)
