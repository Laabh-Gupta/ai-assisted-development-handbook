[Handbook](../README.md) · [New skills](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/new)

# User Experience · Skill exercises

Each GitHub link points to a reviewed revision. The handbook exercises use original sample data and run locally. Review the upstream instructions and scripts before installing a skill. Some integrations need an account or a paid service.

## Contents

| Section | Lessons |
| --- | --- |
| [Accessibility in practice](#accessibility-in-practice) | [Accessible form controls](#accessible-form-controls) · [Screen reader testing](#screen-reader-testing) · [WCAG audit planning](#wcag-audit-planning) · [iOS accessibility and localisation](#ios-accessibility-and-localisation) |
| [Interface reviews and feedback](#interface-reviews-and-feedback) | [Web interface review](#web-interface-review) · [Microinteraction design](#microinteraction-design) · [Plain language editing](#plain-language-editing) · [Prototype a risky interaction](#prototype-a-risky-interaction) |

## Accessibility in practice

### Accessible form controls

**GitHub agent skill** · Make sure a form still makes sense when someone cannot see its layout.

**Source skill** · `accessibility`

**How it works** · A placeholder disappears while someone types. Keep a visible label connected to the field and tell the person exactly how to fix an error without making them search the page.

**Technical detail** · Use a real label and matching input ID. Connect help or error text through aria-describedby and set aria-invalid when validation fails.

**Example** · A delivery form needs a postcode. The label stays put and a short hint explains the expected format.

**Verify** · Click the label and confirm the field receives focus. Submit an empty value and check that the error is announced with the field.

[addyosmani/web-quality-skills · SKILL.md](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/accessibility/SKILL.md) · [MIT licence](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/LICENSE) · [Commands and code](../starters/field-ux-design.md#accessible-form-controls) · [↑ Contents](#contents)

### Screen reader testing

**GitHub agent skill** · Listen to a complete task to catch confusing names and missing feedback.

**Source skill** · `screen-reader-testing`

**How it works** · Try ordering an item without looking at the screen. Listen for each control’s purpose and for confirmation that the order changed. Record exactly where the sequence becomes hard to follow.

**Technical detail** · Check the accessibility tree and test a real browser and screen reader pair. The simulated text below is a checklist, not a recording or a prediction of exact speech.

**Example** · Two products have identical Remove buttons. A shopper needs to know which product will disappear and whether it was removed.

**Verify** · Use the controls with a screen reader. Check product names, focus after removal and one concise confirmation.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/accessibility-compliance/skills/screen-reader-testing/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ux-design.md#screen-reader-testing) · [↑ Contents](#contents)

### WCAG audit planning

**GitHub agent skill** · Turn an accessibility review into a list of specific problems a team can reproduce.

**Source skill** · `wcag-audit-patterns`

**How it works** · Start with a few important journeys and repeat each one with a keyboard and larger text. Group repeat failures by their underlying component so one repair can help several pages.

**Technical detail** · Map observations to relevant WCAG criteria, include reproduction steps and record manual checks separately from automated findings. A clean scan alone cannot establish conformance.

**Example** · A booking widget passes an automated check, yet keyboard users cannot reach its next-month control.

**Verify** · Reproduce the issue from the keyboard, repair it in the shared calendar, then retest each place where the calendar appears.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/accessibility-compliance/skills/wcag-audit-patterns/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ux-design.md#wcag-audit-planning) · [↑ Contents](#contents)

### iOS accessibility and localisation

**GitHub agent skill** · Keep an iPhone screen usable when text grows or the language changes.

**Source skill** · `ios-accessibility-localization`

**How it works** · A short label in English can be much wider in another language. Give it room to wrap and test how the order of controls feels when read aloud or displayed right to left.

**Technical detail** · Use Dynamic Type, localised strings and leading or trailing layout anchors. Test VoiceOver labels with a real device or simulator, including large content sizes.

**Example** · A ticket screen has a date and an action in one row. At large text sizes it can stack them so the action stays readable.

**Verify** · Try the longest translation with large text and a right-to-left locale. Check the visual and spoken order and make sure the action stays reachable.

[github/awesome-copilot · SKILL.md](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/ios-accessibility-localization/SKILL.md) · [MIT licence](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/LICENSE) · [Commands and code](../starters/field-ux-design.md#ios-accessibility-and-localisation) · [↑ Contents](#contents)

## Interface reviews and feedback

### Web interface review

**GitHub agent skill** · Catch small details that make a polished page frustrating to use.

**Source skill** · `web-design-guidelines`

**How it works** · Read a screen as a first-time visitor. Check what happens when a control is focused, disabled or still busy. Then try the same action without a mouse and look for a clear next step.

**Technical detail** · Review the actual implementation against the Web Interface Guidelines. Pair each finding with a location, a concrete change and a repeatable check.

**Example** · A report button starts a download. People who use the keyboard need to see focus and know when another click is unnecessary.

**Verify** · Tab to the button and start a report. Confirm focus stays visible, the busy state is clear and the button becomes available again.

[vercel-labs/agent-skills · SKILL.md](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines/SKILL.md) · [MIT licence](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/README.md#license) · [Commands and code](../starters/field-ux-design.md#web-interface-review) · [↑ Contents](#contents)

### Microinteraction design

**GitHub agent skill** · Give immediate feedback when someone saves, selects or removes an item.

**Source skill** · `interaction-design`

**How it works** · A small change of icon, wording or colour can tell people their tap worked. Include a waiting state for slow operations and a clear way to recover if the action fails.

**Technical detail** · Model the interaction as distinct states. Keep the text meaningful with motion disabled and avoid using colour as the only signal.

**Example** · A reader saves an article on an unreliable connection. The bookmark changes while it waits and offers another attempt on failure.

**Verify** · Step through saving, success and failure with reduced motion enabled. Every state should still communicate its meaning.

[wshobson/agents · SKILL.md](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/plugins/ui-design/skills/interaction-design/SKILL.md) · [MIT licence](https://github.com/wshobson/agents/blob/6bd882757248cbe78282d8625b61fec169bf3045/LICENSE) · [Commands and code](../starters/field-ux-design.md#microinteraction-design) · [↑ Contents](#contents)

### Plain language editing

**GitHub agent skill** · Help readers act on interface text and technical instructions the first time through.

**Source skill** · `writing-guidelines`

**How it works** · Put the action before the explanation. Swap an abstract phrase for the actual button or field name and include the next step when a reader might get stuck.

**Technical detail** · Check headings, active verbs and consistent product terminology. Keep constraints and error details that change what the reader should do.

**Example** · A CSV import fails because the first row has no date column. Replace the vague error with a short instruction naming the missing column.

**Verify** · Give the revised message to someone who has not seen the form. They should know exactly which field to fix and what to do next.

[vercel-labs/agent-skills · SKILL.md](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/writing-guidelines/SKILL.md) · [MIT licence](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/README.md#license) · [Commands and code](../starters/field-ux-design.md#plain-language-editing) · [↑ Contents](#contents)

### Prototype a risky interaction

**GitHub agent skill** · Try a small, disposable version of an idea before investing in a full feature.

**Source skill** · `prototype`

**How it works** · Pick the one question you need to answer. Build just enough of the journey for someone to try it, observe what happens and discard shortcuts that would be unsafe in the finished product.

**Technical detail** · Define the decision and success measure in advance. Use made-up data, compare variants under the same conditions and record limitations of the sample.

**Example** · A team compares a drawer and a full page for editing an address. They record how many of ten visitors finish unaided in each version.

**Verify** · Hold the instructions and fields constant. Repeat the task with fresh participants before committing to either layout.

[mattpocock/skills · SKILL.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/prototype/SKILL.md) · [MIT licence](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/LICENSE) · [Commands and code](../starters/field-ux-design.md#prototype-a-risky-interaction) · [↑ Contents](#contents)
