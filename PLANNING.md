# Work Dashboard — work.cronus.nexus
### Planning Document · Last updated: 2026-03-11

---

## Vision

A personal work command center that surfaces the right information at the right time. Instead of juggling Gmail, Google Calendar, a ticketing system, and scattered to-do lists, everything lives in one visually rich, animated dashboard that feels good to use every day.

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | React + TypeScript + Vite | Modern, fast DX, great ecosystem |
| Hosting | Cloudflare Pages | Already using, free tier generous |
| Backend / API proxy | Cloudflare Pages Functions (Workers) | Keeps secrets server-side, same deploy |
| Storage | Cloudflare D1 (SQLite) | Custom todos, preferences, theme settings |
| Auth | Google OAuth 2.0 | Single sign-on for Gmail + Calendar |
| Styling | Tailwind CSS + custom CSS | Utility-first + full control for animations |
| Animations | Framer Motion + CSS custom properties | Page transitions, counters, hover effects |
| State management | Zustand | Lightweight, no boilerplate |
| Charts / graphs | Recharts | Animated, composable, React-native |

---

## Integrations

### Google APIs
- **Gmail API** — read emails, labels, threads, send replies
- **Google Calendar API** — read/write events, accepted invites
- **Scope note:** Requires Google Workspace OAuth app approval. Talk to admin early — needs `gmail.readonly` (or `gmail.modify`), `calendar.readonly`, and potentially `calendar.events` scopes.
- **Fallback:** Personal Gmail forwarding + labels if work account is blocked.

### KACE SMA (Helpdesk Tickets)
- KACE SMA has a REST API (`/api/service_desk/tickets`)
- Pull open/assigned tickets, status, priority, submitter
- Auth via KACE API token (stored in Cloudflare Workers secret)
- **Risk:** API quality is inconsistent — needs investigation once integration begins.

### Anthropic Claude API
- Embedded chat interface in dashboard
- Claude has read access to current dashboard data (emails summary, calendar events, todos, tickets)
- Can answer questions like: "What's most urgent today?" or "Draft a reply to this ticket"
- Uses `claude-sonnet-4-6` model
- API key stored as Cloudflare Workers secret (never exposed to frontend)

---

## Pages & Layout

### Navigation
Top navigation bar (desktop) with page links and a persistent status bar (unread count, next event, open tickets). On mobile, collapses to a bottom nav with the 3–4 most important sections.

---

### Page 1 — Home / Command Center
The "morning briefing" view. High-level glance at everything important.

**Widgets:**
- **Today's agenda** — next 3 calendar events (accepted only, highlighted)
- **Priority inbox summary** — count of unread emails flagged as important
- **Active tickets** — count + top 3 by priority
- **Quick todos** — top 5 uncompleted tasks
- **Claude quick-ask bar** — ask anything about your day
- **Animated stats** — email response rate, tickets closed this week, etc.

---

### Page 2 — Email
Full email management view.

**Features:**
- **Priority tiers** (color-coded):
  - 🔴 Tier 1: Emails from boss, flagged/starred, threads with your replies
  - 🟠 Tier 2: Emails about accepted calendar events, service ticket updates
  - 🟡 Tier 3: Everything else unread
  - ⬜ Normal: Read mail
- **Smart filter sidebar:** By sender, label, date, ticket reference
- **Thread view** with inline reply
- **Claude analysis button** per email — "Summarize" / "Draft reply" / "Is this urgent?"
- **Bulk actions:** Archive, label, snooze

---

### Page 3 — Calendar
Full calendar view.

**Features:**
- Month / Week / Day views
- Accepted events highlighted with a glow effect
- Pending invites shown prominently with accept/decline actions
- Color-coded by event type (meetings, deadlines, personal)
- Hover previews with animated card pop-up
- "Add to todo" button from any event

---

### Page 4 — Tickets (KACE SMA)
Helpdesk ticket management.

**Features:**
- List view with sorting by priority, age, submitter
- Status swimlane view (Open → In Progress → Resolved)
- Per-ticket detail panel
- Quick reply / status update
- Link tickets to calendar events or todos
- Claude: "Summarize this ticket" / "Suggest a resolution"

---

### Page 5 — Tasks / To-Do
Custom task manager (replacing Google Keep).

**Features:**
- Projects / lists (e.g., Work Tasks, Follow-ups, Personal)
- Priority levels + due dates
- Subtasks
- Link tasks to emails or tickets
- Recurring tasks
- Drag-to-reorder
- Animated completion checkmarks

---

### Page 6 — Claude Assistant
Dedicated full-screen Claude chat interface.

**Features:**
- Full conversation history (stored in D1)
- Context toggle: feed Claude your emails / calendar / tickets / todos
- Suggested prompts: "What should I focus on today?", "Summarize my week", "What tickets have been open longest?"
- Markdown rendering in responses
- Code block support (useful for IT work)

---

## Visual Design System

### Core Aesthetic
- **Simulated depth:** CSS perspective transforms, layered gradients, subtle box shadows with colored glow
- **Grid backgrounds:** Animated CSS grid/dot patterns that give pages a "living" texture
- **Gradient accents:** Linear and radial gradients on cards, borders, and interactive elements
- **Glassmorphism cards:** Semi-transparent panels with backdrop blur over gradient backgrounds

### Animations
- Page transitions: Framer Motion slide/fade
- Counters: Animated number roll-up on load
- Graphs: Recharts animated on mount
- Hover states: Card lift + glow intensify, subtle border gradient rotation
- Loading: Skeleton screens with shimmer, not spinners
- No sound effects

### Theming
- **Light / Dark mode** toggle (persisted to D1)
- **Color schema switcher** — at least 4 initial themes:
  - `Nebula` — deep purples, blues, cyan accents (default dark)
  - `Ember` — dark charcoal, orange/red gradients
  - `Arctic` — light mode, ice blues and whites
  - `Matrix` — dark green-on-black terminal aesthetic
- Themes defined as CSS custom property sets, hot-swappable without reload
- User can toggle through themes from the nav bar

### Typography
- Headings: `Inter` or `Space Grotesk` (modern, clean)
- Monospace (tickets, code, Claude output): `JetBrains Mono`

---

## Architecture

```
work.cronus.nexus
├── Cloudflare Pages (React SPA)
│   └── /src
│       ├── pages/         # Home, Email, Calendar, Tickets, Tasks, Claude
│       ├── components/    # Shared UI (cards, nav, widgets, charts)
│       ├── hooks/         # useGmail, useCalendar, useTickets, useTodos, useClaude
│       ├── store/         # Zustand slices
│       ├── themes/        # CSS variable sets per theme
│       └── api/           # Client-side API callers (hit Workers)
│
└── Cloudflare Pages Functions (/functions)
    ├── auth/              # Google OAuth flow
    ├── gmail/             # Gmail API proxy
    ├── calendar/          # Calendar API proxy
    ├── tickets/           # KACE SMA proxy
    ├── todos/             # CRUD via D1
    ├── claude/            # Anthropic API proxy
    └── preferences/       # Theme/settings via D1
```

**Secrets stored in Cloudflare (never in code):**
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `KACE_API_TOKEN`
- `KACE_BASE_URL`
- `ANTHROPIC_API_KEY`

---

## Pre-Build Checklist

- [ ] Get Anthropic API key from console.anthropic.com
- [ ] Talk to Google admin about OAuth app approval for Gmail + Calendar scopes
- [ ] Investigate KACE SMA API — find base URL and get API token
- [ ] Set up Cloudflare D1 database for the project
- [ ] Create `work.cronus.nexus` DNS record in Cloudflare pointing to Pages
- [ ] Scaffold Vite + React + TypeScript project in `/Work`

---

## Build Phases

### Phase 1 — Scaffold & Shell
- Vite + React + TypeScript project
- Tailwind + theme system (CSS variables)
- Navigation, page routing (React Router)
- Static mockups of all 6 pages with placeholder data
- Light/dark toggle + theme switcher working

### Phase 2 — Auth & Google APIs
- Google OAuth 2.0 via Cloudflare Pages Functions
- Gmail integration (read, labels, priority filtering)
- Google Calendar integration (events, accepted status)

### Phase 3 — Tickets & Todos
- KACE SMA API integration
- Custom todo system (D1 backend, full CRUD)
- Link todos to emails/tickets

### Phase 4 — Claude Integration
- Anthropic API via Pages Functions
- Context pipeline (feed dashboard data to Claude)
- Chat interface + inline email/ticket analysis buttons

### Phase 5 — Polish & Animations
- Full animation pass (Framer Motion, counters, graph animations)
- All 4 themes finalized
- Mobile-responsive priority views
- Performance audit

---

## Open Questions / Decisions

| Question | Status |
|---|---|
| Will Google admin approve Workspace OAuth? | Pending conversation |
| KACE SMA API capability (can we update ticket status?) | Needs investigation |
| Store Google refresh tokens in D1 or Cloudflare KV? | Decide in Phase 2 |
| Should Claude have write access (send emails, create events)? | Decide before Phase 4 |
| Add a 5th theme or let user customize? | Future enhancement |
