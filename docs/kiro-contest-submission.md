# Donna — Kiro usage write-up

**Project:** Donna — Haunted Desk  
**Category:** Costume Contest  
**Repository:** https://github.com/mtzanida/Donna  
**Kiro session record:** [`kiro-usage.md`](./kiro-usage.md)

## Kiro surfaces and agents

I used **Kiro IDE** for the project work. I did not use Kiro CLI, Kiro Web, or Kiro Crew, so I cannot compare their workflows from first-hand experience.

I did not create custom agents. I worked with Kiro's standard IDE agent, guiding it through the existing code, a written spec, direct feedback, and project-specific steering.

## How I worked with Kiro

I started by asking Kiro to inspect the existing app and its design references before changing code. We then worked iteratively: when the first visual direction did not feel Halloween-themed enough, I gave direct feedback and asked Kiro to draw from the repository's existing mockups and assets. I also reviewed the background treatment and asked for changes when the pattern was not visible enough.

This feedback loop helped me shape the result instead of accepting the first generated version. Kiro handled code exploration and implementation; I made the product and design decisions and reviewed the changes.

One useful example of Kiro's code generation was the English/Greek interface: it organized the UI strings, passed the selected language through the views, made dates and euro amounts locale-aware, and persisted the language choice.

## Spec-driven development

Before implementation, I used Kiro to create a spec in `.kiro/specs/haunted-desk/`:

- `requirements.md` captured 20 acceptance criteria, including keeping core flows and calculations working while changing the visual design.
- `design.md` described the intended palette and the changes by component.
- `tasks.md` broke the work into 12 ordered implementation steps.

The spec gave Kiro a shared target and let me review work in smaller pieces. It also kept functional requirements visible while we iterated on the visuals. Compared with relying only on conversational, vibe-coding prompts, the spec made the scope easier to resume and gave us a checklist for the implementation. Vibe coding was still useful for exploring the visual direction; I used direct feedback to adjust the first result before continuing.

## Steering docs

The project and architecture steering files provide persistent context about Donna's MVP, technology stack, storage model, and financial calculations. The most useful strategy was to state the invariants explicitly: preserve the app's stored data and keep paid-appointment income, recurring expenses, and balance calculations intact.

During submission preparation, I also found older steering text that conflicted with the Kiroween redesign and current storage keys. The submission branch updates the steering to match the shipped app, and tells Kiro to flag a mismatch rather than silently reverting the visual design.

## Agent hooks

I configured hooks in `.kiro/hooks/` for recurring checks and reminders:

- **Build feedback:** after a source file is saved, run `npm run build` and return the output to Kiro.
- **Financial logic guard:** after `App.jsx` is saved, check for the key income, recurring-expense, and balance calculation patterns.
- **Storage-key guard:** after `App.jsx` is saved, warn if the expected appointment, client, expense, or language storage keys are missing.
- **Dependency guard:** when `package.json` changes, flag dependencies outside the approved React/Vite/icon stack.
- **Documentation and spec reminders:** after relevant source or spec changes, prompt Kiro to update stale docs and keep requirements, design, and tasks consistent.
- **Session-start support:** remind Kiro to read the steering files and check or install local development dependencies.
- **Session-end reminder:** prompt Kiro to record the work, checks, and any remaining manual steps in the session log.

These hooks reduce repeated setup and help surface likely regressions close to the change that caused them. The financial and storage hooks are lightweight pattern checks; they are guardrails, not substitutes for full tests or manual verification. The session log records successful production builds, while the app's interaction and responsive checks still need to be demonstrated and reviewed.

## Custom agents, MCP, property-based testing, and Powers

- **Custom agents:** None. I used the standard Kiro IDE agent.
- **MCP:** I did not configure or use MCP. Donna's MVP stores data in browser `localStorage` and did not need an external service or connected data source.
- **Property-based testing:** I did not use PBT, and the repository does not include a PBT suite. A useful future property would be that balance always equals paid, non-cancelled income minus expenses, including recurring expenses over different date ranges.
- **Kiro Powers:** I did not use any Powers or third-party Kiro integrations. The app uses its existing React, Vite, and lucide-react stack.

## Takeaway

The strongest part of this workflow was combining Kiro's spec, steering, and hooks with close human direction. The spec gave the build structure, steering preserved product and data constraints, and hooks added lightweight feedback. Direct iteration was still important for the visual result; the tools supported my decisions rather than replacing them.
