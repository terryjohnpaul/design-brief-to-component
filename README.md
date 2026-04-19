# Design brief → production-ready component

A Claude skill that turns a plain-English design brief into a production-ready
React + Tailwind component — with a UX rationale and accessibility notes included.

Built by Terry John ([@terryjohn](https://github.com/terryjohn)) at Pixelbin.

---

## What it does

You describe a UI component in plain English. The skill returns:

- A complete **React + Tailwind component** with TypeScript props
- All interactive **states** handled — hover, focus, active, disabled, error
- A **UX rationale table** — one line per design decision, explaining the why
- **Accessibility notes** — keyboard nav, aria labels, screen reader behaviour

No back-and-forth. No vague output. Something you can drop into your codebase.

---

## The problem it solves

The handoff gap between design intent and what gets built is still the most
expensive part of the design process.

Designers describe components in words. Developers interpret those words.
Something gets lost every time.

This skill removes the interpretation step. Brief goes in. Shippable code comes out.
The rationale means the developer, designer, and tester are all looking at the
same source of truth.

---

## How to use it

### Option A — Claude.ai skill (recommended)

1. Go to [claude.ai/skills](https://claude.ai/skills)
2. Create a new skill
3. Paste the contents of `SKILL.md` as the system prompt
4. Save and activate

Then in any Claude conversation, describe your component:

> "A search input with a clear button. Used in a dashboard header. Minimal feel."

The skill returns a complete component + rationale.

### Option B — Claude Code

Add to your `CLAUDE.md` or paste `SKILL.md` at the start of your Claude Code session.

### Option C — API

Use the contents of `SKILL.md` as your system prompt in any Anthropic API call.

---

## Design system support

The skill has a clearly marked slot for your own design tokens. Paste your
colours, spacing scale, and typography into the `## Design system slot` section
in `SKILL.md` before activating.

Without tokens, the skill uses Tailwind defaults.

---

## Example

**Input:**

> A notification bell icon in the top nav. Shows a red dot when there are unread
> notifications. Clicking it opens a dropdown with a list — each notification has
> a title, timestamp, and read/unread state. Mark all as read button at the bottom.

**Output:** See [`examples/output.tsx`](./examples/output.tsx)

Includes: full dropdown, keyboard navigation, Escape to close, click-outside to
close, dynamic aria-label, unread count badge, mark-all-read action.

---

## Repo structure

```
design-brief-to-component/
├── SKILL.md          ← the skill (system prompt)
├── README.md
└── examples/
    ├── input.md      ← sample brief
    └── output.tsx    ← what the skill produces
```

---

## Who this is for

| Role | What they get |
|---|---|
| Designer | Code that matches their intent — not an interpretation of it |
| Developer | Drop-in component with states and accessibility handled |
| Tester | Rationale table doubles as a test spec — every state is named |

---

## Built on

- [Claude](https://claude.ai) by Anthropic
- [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Claude Code + Figma MCP](https://claude.ai/code) — the broader pipeline this skill lives inside at Pixelbin

---

## License

MIT — use it, fork it, adapt it.
