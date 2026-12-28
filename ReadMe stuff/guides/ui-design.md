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

**Design discovery skill** · Ask your coding assistant to show you several ways to build a screen before you pick one.

**How it works** · Think of choosing the country field at checkout. A short list might need only a menu. A list of 200 countries is easier to search. Try both with the longest country name, then ask your assistant to use the one that makes the job easier. This example shows that comparison using local data.

**Technical detail** · The 21st skill lets a coding assistant search the 21st.dev catalogue, present component options and review an interface. It is useful when a team needs a shortlist before choosing a dependency.

**Example** · Ask for three searchable selectors for a long list of countries. Compare the results with a narrow viewport and translated place names.

**Verify** · Test a keyboard-only selection, a long label and no matching results. Review the chosen component’s dependencies and reuse terms.

[21st Design Skill](https://github.com/21st-dev/skill) · [Skill file](https://21st.dev/.well-known/skills/21st/SKILL.md) · [↑ Contents](#contents)

### design-anti-slop

**Layout planning skill** · Put the answer people came for at the top of the page.

**How it works** · When someone opens an order page they usually want to know when their parcel will arrive. The receipt can wait. Give the delivery date the biggest type, place the tracking button beside it and move the receipt down. If the order is late, change the first message and the next action together.

**Technical detail** · design-anti-slop helps structure a page around its purpose. Use it to examine the first thing people notice, the order of sections and whether each block earns its space.

**Example** · On an order-status page, put the expected arrival date and tracking action above the purchase history. Give a delayed order a different first message.

**Verify** · Show the page briefly to a first-time reader. Ask when the parcel is due and what they would do about a delay.

[Source repository](https://github.com/prathameshagrawal/design-anti-slop) · [↑ Contents](#contents)

### Taste Skill

**Page design skill** · Design a page around the decision someone needs to make next.

**How it works** · A studio manager checks which client is arriving before looking at the number of bookings this week. Give the appointment the most room. Then try an empty day, a full calendar and a small screen. A good layout still tells the manager where to start in each case.

**Technical detail** · Taste Skill helps a team choose typography, layout density, hierarchy and interaction details for a landing page or dashboard. Start with real copy and realistic data lengths.

**Example** · Design a booking dashboard around the next appointment. Use a secondary column for weekly totals on wide screens and place it below the appointment on phones.

**Verify** · Try an empty calendar, an unusually long venue name and a fully booked day. Verify the next action stays visible.

[Source repository](https://github.com/Leonxlnx/taste-skill) · [↑ Contents](#contents)

### no-slop-design

**Art direction workflow** · Collect a few visual references and try their best details on your own page.

**How it works** · A moodboard is a small set of images, colours or type samples. Pick one reason to keep each reference. A library stamp might suggest a badge for a first edition. Switch the badge, type and paper texture on and off to see which details help a reader recognise the book.

**Technical detail** · no-slop-design begins with a moodboard of references. Annotating what works in each image gives the team a shared vocabulary for colour, type, density and motion.

**Example** · For a bookshop, compare a library stamp, a catalogue card and a magazine spread. Borrow a date treatment, a spacing rhythm and a headline size respectively.

**Verify** · Make a sample product detail with those decisions. Remove references that cannot be tied to a concrete design choice.

[Source repository](https://github.com/agshinrajabov/no-slop-design) · [↑ Contents](#contents)

### Hallmark

**Brand design skill** · Give a product page a recognisable style without making the offer harder to find.

**How it works** · Imagine renting the same camera from an art magazine and a repair shop. The magazine might favour a large illustration and elegant lettering. The shop might favour a precise diagram and compact labels. Keep the price, deposit and booking action the same so you can judge the effect of the design.

**Technical detail** · Hallmark explores cohesive themes for public pages, including type, colour and surface treatments. Its audit and redesign modes help with an existing site.

**Example** · Try an editorial theme and a technical theme on the same camera rental page. Keep the photos, price and reservation copy identical.

**Verify** · Confirm a visitor can identify the daily rate, deposit and booking action in each theme, including on a phone.

[Hallmark](https://github.com/Nutlope/hallmark) · [Theme example](https://www.usehallmark.com/themes/dusk/) · [↑ Contents](#contents)

## Component libraries

### Agent Elements

**Conversation component library** · Build a chat screen where people can see a reply arrive, stop it and ask another question.

**How it works** · A reply may arrive a few words at a time. Give it a place of its own and keep the person’s next message in a separate box. If they stop the reply, leave what has arrived on screen and mark it as unfinished. The sample uses a prepared reply so you can try this safely.

**Technical detail** · Agent Elements supplies building blocks for AI conversations, including messages, a composer and controls for a response in progress. Its companion skill explains how the pieces fit together.

**Example** · Stream a reply in a help centre while the visitor types a follow-up. Keep the draft editable and provide a visible Stop action.

**Verify** · Interrupt the reply and retry it. Confirm the draft survives and the previous question appears only once.

[Agent Elements](https://github.com/21st-dev/agent-elements) · [Component guide](https://agent-elements.21st.dev/docs) · [Companion skill](https://agent-elements.21st.dev/docs/skills) · [↑ Contents](#contents)

### affectUI

**React component library** · Show whether a number went up or down and give enough detail to understand the change.

**How it works** · A storage bill makes more sense when you can compare this month with last month. Subtract the two readings to see the change in gigabytes. A percentage also needs a starting value above zero. Try entering zero, then removing the earlier reading completely. Those cases deserve different messages.

**Technical detail** · affectUI offers interaction components for changes, feedback and task status. Use a change summary when a reader needs to compare two related values.

**Example** · In a usage report, show 72 GB last month and 81 GB this month with a labelled increase of 9 GB. Show only the current value when there is no previous period.

**Verify** · Reverse the direction of the change and try a zero baseline. The text should convey the change without colour or division by zero.

[affectUI](https://github.com/flohoeller/affectui) · [Change Summary](https://www.affectui.com/components/change-summary) · [↑ Contents](#contents)

## Interface examples

### AI Input

**Message composer** · Give people a message box that grows as they type and keeps their work if sending fails.

**How it works** · A one-line question and a pasted error report need different amounts of room. The box grows for the first few lines and then scrolls. Try sending while the failure switch is on. The draft should still be there when you turn it off and send again. This example keeps everything in the browser.

**Technical detail** · AI Input is a 21st.dev component for composing a prompt in a growing text area. It can keep actions close to a draft while the user writes several lines.

**Example** · In a support form, expand the box for a pasted error report, allow a new line and display a clearly labelled Send button.

**Verify** · Paste a long log, edit its first line and submit once. If sending fails, keep the draft intact.

[21st.dev demo](https://21st.dev/@kokonutd/components/ai-input) · [↑ Contents](#contents)

### Live Waveform

**Audio visualisation** · Turn sound levels into moving bars so people can tell whether a recording is picking up sound.

**How it works** · Each bar represents a short moment. Quiet sounds give you short bars and louder sounds make taller ones. Watch what happens during silence and at a sudden peak. A timer and a written status let people tell the difference between a quiet recording and a paused one. The sample uses made-up sound levels.

**Technical detail** · Live Waveform shows how the microphone signal changes over time. It gives speakers immediate feedback about silence and loud peaks. It cannot assess pronunciation or sentiment.

**Example** · A voice-note tool shows a timer and moving bars during recording. Pausing freezes the bars and changes the status text to Paused.

**Verify** · Try a silent room, a disconnected input and denied microphone access. Each state should have a readable explanation.

[21st.dev demo](https://21st.dev/@ElevenLabs/components/live-waveform) · [↑ Contents](#contents)

### Activity Heatmap

**Activity visualisation** · See busy days, quiet days and gaps in your records on one small calendar.

**How it works** · Each square stands for a day. The colour shows how much happened and selecting a square gives you the exact number. A day with zero tickets is a real result. A day with missing records needs a different mark. The table lets you read the same figures without comparing colours.

**Technical detail** · Activity Heatmap maps each time interval to a cell. An intensity scale makes clusters and gaps easy to see in a long history.

**Example** · A maintenance dashboard shows the number of tickets closed each day. Selecting a cell reveals the date and count.

**Verify** · Verify the time zone around midnight. Distinguish missing data from zero and provide a text or table alternative.

[21st.dev demo](https://21st.dev/@kuratlielia/components/activity-heatmap) · [↑ Contents](#contents)

### Skills Progress Dashboard

**Comparison chart** · Show learners which parts of a task are going well and which ones need practice.

**How it works** · Suppose you can type quickly but often miss punctuation. One overall score hides that difference. Put accuracy, punctuation and capital letters on the same scale so you can compare them. Keep speed separate because words per minute and percentages measure different things.

**Technical detail** · Skills Progress Dashboard uses labelled bars to compare dimensions with a shared scale. It is a useful reference for scorecards and learning reports.

**Example** · A typing tutor displays accuracy 96%, punctuation 84% and capitalisation 89%. It keeps words per minute in a separate readout because the unit differs.

**Verify** · Try zero, full marks and a missing score. Show each number in text and keep every percentage on the same scale.

[21st.dev demo](https://21st.dev/@shadcnspace/components/progress-03) · [↑ Contents](#contents)

### Progress Ring

**Progress indicator** · A circle fills up as a job gets closer to finishing.

**How it works** · Imagine moving 1,000 rows from a spreadsheet into an app. After 750 rows the ring is three quarters full. When the total is unknown, a moving arc simply says that work is happening. Reading every row is one step. Checking and saving the rows may still take time.

**Technical detail** · A progress ring shows a part of a known whole. Use it for a bounded goal and provide an exact text value beside or inside the circle.

**Example** · An import reads 750 of 1,000 rows. The ring fills three quarters and the label says “750 of 1,000 rows read”.

**Verify** · When the total is unknown, show an indeterminate state. Keep “read” distinct from “successfully imported” if validation can still fail.

[21st.dev demo](https://21st.dev/@goosen-x/components/gooseui-progress-ring) · [↑ Contents](#contents)

### GlowCard

**Card interaction pattern** · A soft light follows the pointer across a card so you can see which item you are about to choose.

**How it works** · Move between the templates, then select one. The light should follow your pointer while the selected template keeps a separate, lasting mark. A reader on a phone can tap the same card. Someone using a keyboard can find it by the outline and choose it with Enter.

**Technical detail** · GlowCard adds a local highlight that follows the pointer across a card. Treat the highlight as decoration and keep a visible focus style for keyboard navigation.

**Example** · A template gallery lights the hovered template near the cursor. The template name remains an ordinary link that works on touch screens.

**Verify** · Tab through all templates and scroll the gallery on a phone. The effect should never cover text or capture a swipe.

[↑ Contents](#contents)

## Before release

- [UX-01 · Show a meaningful loading state](../checklists/production-readiness.md#ux-01-show-a-meaningful-loading-state)
- [UX-03 · Prevent unexpected layout shifts](../checklists/production-readiness.md#ux-03-prevent-unexpected-layout-shifts)
- [UX-04 · Make layouts responsive and readable at zoom](../checklists/production-readiness.md#ux-04-make-layouts-responsive-and-readable-at-zoom)

[Handbook](../README.md) · [UX and Accessibility](ux-design.md) · [Frontend Engineering](frontend.md) · [Motion and 3D](motion-and-3d.md)
