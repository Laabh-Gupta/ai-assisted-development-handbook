[Handbook](../README.md) · [Production checklist](../checklists/production-readiness.md)

# UI Design and Components

**What should the page look like, and which components express the content clearly?**

Start with real content in the smallest useful layout. Choose a reference for one decision at a time, such as how to display a score or compose an answer. The sketches below are original examples.

## Contents

| Area | Jump to an entry |
| --- | --- |
| [Page design](#visual-direction-and-layout) | [21st Design Skill](#21st-design-skill) · [design-anti-slop](#design-anti-slop) · [Taste Skill](#taste-skill) · [no-slop-design](#no-slop-design) · [Hallmark](#hallmark) |
| [UI libraries](#component-libraries) | [Agent Elements](#agent-elements) · [affectUI](#affectui) |
| [Examples](#interface-examples) | [AI Input](#ai-input) · [Live Waveform](#live-waveform) · [Activity Heatmap](#activity-heatmap) · [Skills Progress Dashboard](#skills-progress-dashboard) · [Progress Ring](#progress-ring) · [GlowCard](#glowcard) |

![Six interface examples with a composer, recording waveform, activity grid, skill bars, progress ring and highlighted card.](../assets/components.svg)

> **Try this with a coding assistant**
>
> Design an export history view for a narrow phone and a desktop. Include long file names, no exports and one failed export. Sketch two layouts using the existing components before proposing a new dependency.

## Visual direction and layout

### 21st Design Skill

**Design discovery skill** · The 21st skill lets a coding assistant search the 21st.dev catalogue, present component options and review an interface. It is useful when a team needs a shortlist before choosing a dependency.

**Example** · Ask for three searchable selectors for a long list of countries. Compare the results with a narrow viewport and translated place names.

**Verify** · Test a keyboard-only selection, a long label and no matching results. Review the chosen component’s dependencies and reuse terms.

[21st Design Skill](https://github.com/21st-dev/skill) · [Skill file](https://21st.dev/.well-known/skills/21st/SKILL.md) · [↑ Contents](#contents)

### design-anti-slop

**Layout planning skill** · design-anti-slop helps structure a page around its purpose. Use it to examine the first thing people notice, the order of sections and whether each block earns its space.

**Example** · On an order-status page, put the expected arrival date and tracking action above the purchase history. Give a delayed order a different first message.

**Verify** · Show the page briefly to a first-time reader. Ask when the parcel is due and what they would do about a delay.

[Source repository](https://github.com/prathameshagrawal/design-anti-slop) · [↑ Contents](#contents)

### Taste Skill

**Page design skill** · Taste Skill helps a team choose typography, layout density, hierarchy and interaction details for a landing page or dashboard. Start with real copy and realistic data lengths.

**Example** · Design a booking dashboard around the next appointment. Use a secondary column for weekly totals on wide screens and place it below the appointment on phones.

**Verify** · Try an empty calendar, an unusually long venue name and a fully booked day. Verify the next action stays visible.

[Source repository](https://github.com/Leonxlnx/taste-skill) · [↑ Contents](#contents)

### no-slop-design

**Art direction workflow** · no-slop-design begins with a moodboard of references. Annotating what works in each image gives the team a shared vocabulary for colour, type, density and motion.

**Example** · For a bookshop, compare a library stamp, a catalogue card and a magazine spread. Borrow a date treatment, a spacing rhythm and a headline size respectively.

**Verify** · Make a sample product detail with those decisions. Remove references that cannot be tied to a concrete design choice.

[Source repository](https://github.com/agshinrajabov/no-slop-design) · [↑ Contents](#contents)

### Hallmark

**Brand design skill** · Hallmark explores cohesive themes for public pages, including type, colour and surface treatments. Its audit and redesign modes help with an existing site.

**Example** · Try an editorial theme and a technical theme on the same camera rental page. Keep the photos, price and reservation copy identical.

**Verify** · Confirm a visitor can identify the daily rate, deposit and booking action in each theme, including on a phone.

[Hallmark](https://github.com/Nutlope/hallmark) · [Theme example](https://www.usehallmark.com/themes/dusk/) · [↑ Contents](#contents)

## Component libraries

### Agent Elements

**Conversation component library** · Agent Elements supplies building blocks for AI conversations, including messages, a composer and controls for a response in progress. Its companion skill explains how the pieces fit together.

**Example** · Stream a reply in a help centre while the visitor types a follow-up. Keep the draft editable and provide a visible Stop action.

**Verify** · Interrupt the reply and retry it. Confirm the draft survives and the previous question appears only once.

[Agent Elements](https://github.com/21st-dev/agent-elements) · [Component guide](https://agent-elements.21st.dev/docs) · [Companion skill](https://agent-elements.21st.dev/docs/skills) · [↑ Contents](#contents)

### affectUI

**React component library** · affectUI offers interaction components for changes, feedback and task status. Use a change summary when a reader needs to compare two related values.

**Example** · In a usage report, show 72 GB last month and 81 GB this month with a labelled increase of 9 GB. Show only the current value when there is no previous period.

**Verify** · Reverse the direction of the change and try a zero baseline. The text should convey the change without colour or division by zero.

[affectUI](https://github.com/flohoeller/affectui) · [Change Summary](https://www.affectui.com/components/change-summary) · [↑ Contents](#contents)

## Interface examples

### AI Input

**Message composer** · AI Input is a 21st.dev component for composing a prompt in a growing text area. It can keep actions close to a draft while the user writes several lines.

**Example** · In a support form, expand the box for a pasted error report, allow a new line and display a clearly labelled Send button.

**Verify** · Paste a long log, edit its first line and submit once. If sending fails, keep the draft intact.

[21st.dev demo](https://21st.dev/@kokonutd/components/ai-input) · [↑ Contents](#contents)

### Live Waveform

**Audio visualisation** · Live Waveform shows how the microphone signal changes over time. It gives speakers immediate feedback about silence and loud peaks. It cannot assess pronunciation or sentiment.

**Example** · A voice-note tool shows a timer and moving bars during recording. Pausing freezes the bars and changes the status text to Paused.

**Verify** · Try a silent room, a disconnected input and denied microphone access. Each state should have a readable explanation.

[21st.dev demo](https://21st.dev/@ElevenLabs/components/live-waveform) · [↑ Contents](#contents)

### Activity Heatmap

**Activity visualisation** · Activity Heatmap maps each time interval to a cell. An intensity scale makes clusters and gaps easy to see in a long history.

**Example** · A maintenance dashboard shows the number of tickets closed each day. Selecting a cell reveals the date and count.

**Verify** · Verify the time zone around midnight. Distinguish missing data from zero and provide a text or table alternative.

[21st.dev demo](https://21st.dev/@kuratlielia/components/activity-heatmap) · [↑ Contents](#contents)

### Skills Progress Dashboard

**Comparison chart** · Skills Progress Dashboard uses labelled bars to compare dimensions with a shared scale. It is a useful reference for scorecards and learning reports.

**Example** · A typing tutor displays accuracy 96%, punctuation 84% and capitalisation 89%. It keeps words per minute in a separate readout because the unit differs.

**Verify** · Try zero, full marks and a missing score. Show each number in text and keep every percentage on the same scale.

[21st.dev demo](https://21st.dev/@shadcnspace/components/progress-03) · [↑ Contents](#contents)

### Progress Ring

**Progress indicator** · A progress ring shows a part of a known whole. Use it for a bounded goal and provide an exact text value beside or inside the circle.

**Example** · An import reads 750 of 1,000 rows. The ring fills three quarters and the label says “750 of 1,000 rows read”.

**Verify** · When the total is unknown, show an indeterminate state. Keep “read” distinct from “successfully imported” if validation can still fail.

[21st.dev demo](https://21st.dev/@goosen-x/components/gooseui-progress-ring) · [↑ Contents](#contents)

### GlowCard

**Card interaction pattern** · GlowCard adds a local highlight that follows the pointer across a card. Treat the highlight as decoration and keep a visible focus style for keyboard navigation.

**Example** · A template gallery lights the hovered template near the cursor. The template name remains an ordinary link that works on touch screens.

**Verify** · Tab through all templates and scroll the gallery on a phone. The effect should never cover text or capture a swipe.

[↑ Contents](#contents)

## Before release

- [UX-01 · Show a meaningful loading state](../checklists/production-readiness.md#ux-01-show-a-meaningful-loading-state)
- [UX-03 · Prevent unexpected layout shifts](../checklists/production-readiness.md#ux-03-prevent-unexpected-layout-shifts)
- [UX-04 · Make layouts responsive and readable at zoom](../checklists/production-readiness.md#ux-04-make-layouts-responsive-and-readable-at-zoom)

[Handbook](../README.md) · [UX and Accessibility](ux-design.md) · [Frontend Engineering](frontend.md) · [Motion and 3D](motion-and-3d.md)
