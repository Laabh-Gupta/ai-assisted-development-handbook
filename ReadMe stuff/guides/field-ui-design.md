[Handbook](../README.md) · [New skills](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/new)

# UI Design · Skill exercises

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## Contents

| Section | Lessons |
| --- | --- |
| [Before and after](#before-and-after) | [Image Comparison Slider](#image-comparison-slider) |
| [Visual systems](#visual-systems) | [Typography and visual hierarchy](#typography-and-visual-hierarchy) · [Design tokens](#design-tokens) · [Tailwind theme variables](#tailwind-theme-variables) · [shadcn UI components](#shadcn-ui-components) · [KPI dashboard design](#kpi-dashboard-design) · [Data storytelling](#data-storytelling) |
| [Design briefs and handoff](#design-briefs-and-handoff) | [UI prompt refinement](#ui-prompt-refinement) · [Site planning with SITE.md](#site-planning-with-sitemd) · [Stitch design handoff](#stitch-design-handoff) · [Extract a design system from code](#extract-a-design-system-from-code) · [Stitch to React](#stitch-to-react) |

## Before and after

### Image Comparison Slider

**21st.dev component** · Slide a divider across two pictures to see exactly what changed in the same spot.

**How it works** · Line up two versions of a scene and put one on top of the other. Moving the divider uncovers the view underneath. A reader can compare the same mountain, reflection or roof without looking back and forth.

**Technical detail** · Clip the upper layer while keeping both layers at the same size. A labelled range input supplies keyboard control and announces the split. Keep a button for each complete view so dragging is optional.

**Example** · A designer can compare a colour correction with the original photograph, or line up two screenshots of a redesigned shop. The lake scene here is an original illustration inspired by Le Thanh’s component on 21st.dev.

**Verify** · Try the left and right arrows and both end positions. Drag across the boat and check that its mast stays fixed at every width. The Day, Split and Night buttons should work without a pointer.

[Le Thanh on 21st.dev](https://21st.dev/@minhxthanh/components/image-comparison-slider) · [Commands and code](../starters/field-ui-design.md#image-comparison-slider) · [↑ Contents](#contents)

## Visual systems

### Typography and visual hierarchy

**GitHub agent skill** · Guide the eye to the headline, price or action that matters first.

**Source skill** · `visual-design-foundations`

**How it works** · Squint at a busy page and notice what stands out. Start with comfortable body text, then use size and weight to make one thing easier to spot. Save the strongest colour for the action.

**Technical detail** · A type scale multiplies a base size by a consistent ratio. Check long labels at zoom before reusing the scale across a site.

**Example** · On a workshop ticket, make the session name easier to find than the booking reference.

**Verify** · At double text size the title should wrap and the price and booking button should remain visible.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/ui-design/skills/visual-design-foundations/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ui-design.md#typography-and-visual-hierarchy) · [↑ Contents](#contents)

### Design tokens

**GitHub agent skill** · Change a shared colour or spacing rule once and carry it across the interface.

**Source skill** · `design-system-patterns`

**How it works** · Give a colour a job, such as the surface behind a card or the main action. Buttons and links can then follow a theme change together while labels and warnings keep their meaning.

**Technical detail** · Separate raw palette values from semantic tokens. Expose the semantic values as CSS variables and check foreground and background pairs in every theme.

**Example** · A reservation page and its confirmation email should share the same action colour even when a brand changes.

**Verify** · Change the accent in one place. Check the button, link and selected state in light and dark themes.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/ui-design/skills/design-system-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ui-design.md#design-tokens) · [↑ Contents](#contents)

### Tailwind theme variables

**GitHub agent skill** · Turn repeated utility values into a small set of named styles the team can share.

**Source skill** · `tailwind-design-system`

**How it works** · When each button has its own shade of blue, a redesign touches dozens of files. Give that blue a name in the theme and use the same utility wherever the action appears.

**Technical detail** · In Tailwind CSS v4 an @theme declaration defines utility namespaces. Keep complete utility names in the source so the build can discover them.

**Example** · A subscription button and a checkout button both use bg-action and rounded-control.

**Verify** · Build the production CSS and verify both classes still work after changing the theme values.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/frontend-mobile-development/skills/tailwind-design-system/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ui-design.md#tailwind-theme-variables) · [↑ Contents](#contents)

### shadcn UI components

**GitHub agent skill** · Start with an editable component and adapt it to your own product.

**Source skill** · `shadcn-ui`

**How it works** · Pick a component that already handles the tricky interaction. Keep its accessible behaviour while you change the text, spacing and appearance to fit the job someone is doing.

**Technical detail** · Check the components configuration and import aliases first. Review the source added to the project before replacing any local component with a similar name.

**Example** · An archive action opens an alert dialog with a clear Cancel option. A harmless preview uses a regular dialog.

**Verify** · Open by keyboard, tab through the actions, cancel and confirm focus returns to the trigger.

[google-labs-code/stitch-skills · SKILL.md](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/plugins/stitch-build/skills/shadcn-ui/SKILL.md) · [Apache-2.0 licence](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/LICENSE) · [Commands and code](../starters/field-ui-design.md#shadcn-ui-components) · [↑ Contents](#contents)

### KPI dashboard design

**GitHub agent skill** · Put a useful comparison beside a number so a team knows when to act.

**Source skill** · `kpi-dashboard-design`

**How it works** · A count alone rarely tells someone what to do. Pick a target or a previous period, make the time window clear, and show the size and direction of the change beside it.

**Technical detail** · Use the same metric definition, filters and time span on both sides. When the starting count is zero, show the difference in counts. A percentage change would require dividing by zero.

**Example** · A support lead compares resolved tickets this week with last week before changing the shift schedule.

**Verify** · Compare 60 with 50, then with zero. Expect a 20% rise in the first case and no percentage in the second.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/business-analytics/skills/kpi-dashboard-design/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ui-design.md#kpi-dashboard-design) · [↑ Contents](#contents)

### Data storytelling

**GitHub agent skill** · Give a chart a headline that explains the change a reader should notice.

**Source skill** · `data-storytelling`

**How it works** · Choose one question and work backwards from it. Compare the right groups, label the time period and show any gap in the data before suggesting what may have caused a change.

**Technical detail** · Keep the units consistent. Use percentage points to compare two rates and avoid causal language when the numbers only show a difference.

**Example** · A sign-up report changes its headline when the completion rate falls, rises or stays the same.

**Verify** · Swap 45% and 60%. The direction should reverse while the gap stays at 15 percentage points.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/business-analytics/skills/data-storytelling/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ui-design.md#data-storytelling) · [↑ Contents](#contents)

## Design briefs and handoff

### UI prompt refinement

**GitHub agent skill** · Turn a vague request for a nicer screen into a brief a design tool can act on.

**Source skill** · `enhance-prompt`

**How it works** · Describe who is on the screen, what they need to finish and which information should stand out. Naming the small-screen version and an awkward state makes the first draft much easier to judge.

**Technical detail** · Give Stitch a page purpose, layout, visual direction and constraints. Keep design exploration separate from changes to application behaviour.

**Example** · For a train search, ask for a mobile results page with departure times, fares and a clear fallback when no trains run.

**Verify** · Give the same brief to two designers. Both drafts should expose the main action and handle the missing results.

[google-labs-code/stitch-skills · SKILL.md](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/plugins/stitch-utilities/skills/enhance-prompt/SKILL.md) · [Apache-2.0 licence](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/LICENSE) · [Commands and code](../starters/field-ui-design.md#ui-prompt-refinement) · [↑ Contents](#contents)

### Site planning with SITE.md

**GitHub agent skill** · Plan which pages belong on a website and how a visitor moves between them.

**Source skill** · `site-md`

**How it works** · List the questions a first-time visitor brings. Give each answer one home, then connect those pages with a path to the result, such as choosing and booking a class.

**Technical detail** · A SITE.md brief records the audience, site map, navigation and page goals. Use it to keep separate rounds of screen generation consistent.

**Example** · A pottery studio offers public classes and private events. Only the public classes can be booked immediately.

**Verify** · Follow each route from the home page. A visitor should reach the right action without finding a dead end.

[google-labs-code/stitch-skills · SKILL.md](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/plugins/stitch-utilities/skills/site-md/SKILL.md) · [Apache-2.0 licence](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/LICENSE) · [Commands and code](../starters/field-ui-design.md#site-planning-with-sitemd) · [↑ Contents](#contents)

### Stitch design handoff

**GitHub agent skill** · Give later screens a written record of the visual decisions made in Stitch.

**Source skill** · `design-md`

**How it works** · Start with an approved design. Describe the mood, text sizes, spacing and recurring controls in language that someone can use to build a second screen without guessing.

**Technical detail** · DESIGN.md can capture typography, colour roles, elevation and interaction states. Record measured values and label any proposed changes separately.

**Example** · A quiet reading app needs its new library view to feel like the existing article view.

**Verify** · Create one extra screen from the notes. Compare its heading scale, body width and card treatment with the reference.

[google-labs-code/stitch-skills · SKILL.md](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/plugins/stitch-utilities/skills/design-md/SKILL.md) · [Apache-2.0 licence](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/LICENSE) · [Commands and code](../starters/field-ui-design.md#stitch-design-handoff) · [↑ Contents](#contents)

### Extract a design system from code

**GitHub agent skill** · Find the colours, sizes and spacing a working app already uses.

**Source skill** · `stitch::extract-design-md`

**How it works** · Read the theme files and inspect actual components. A number repeated in many places may be a good shared value, but check what it means before combining unrelated styles.

**Technical detail** · Track each candidate token to its source selector. Keep exceptions visible until their owners confirm that the variation is accidental.

**Example** · A project has eight cards with a 12-pixel gap and two compact menu rows using an 8-pixel gap.

**Verify** · Compare the extracted list against a card and a menu. The menu should keep its denser spacing.

[google-labs-code/stitch-skills · SKILL.md](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/plugins/stitch-design/skills/extract-design-md/SKILL.md) · [Apache-2.0 licence](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/LICENSE) · [Commands and code](../starters/field-ui-design.md#extract-a-design-system-from-code) · [↑ Contents](#contents)

### Stitch to React

**GitHub agent skill** · Turn a designed screen into small React components that can use real data.

**Source skill** · `stitch::react-components`

**How it works** · Look for parts that repeat, such as a row of product cards. Build the layout once and pass each product into it, keeping page data separate from presentation.

**Technical detail** · Match component boundaries to repeated behaviour. Use stable keys and typed props when adapting exported layouts to an existing Vite application.

**Example** · A shop design contains several similar cards. A shared product component renders each record and an empty state handles a cleared catalogue.

**Verify** · Change one price and reverse the product order. The correct product should update and keep its own identity.

[google-labs-code/stitch-skills · SKILL.md](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/plugins/stitch-build/skills/react-components/SKILL.md) · [Apache-2.0 licence](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/LICENSE) · [Commands and code](../starters/field-ui-design.md#stitch-to-react) · [↑ Contents](#contents)
