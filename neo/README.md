# neo — HR & Points (front-end)

A complete, build-free front-end for **neo**: attendance colours, monthly points, ranking, tasks, ratings, recognition, approvals, disputes, learning, HR reports
and Excel export. Everything runs in the browser; the demo backend is

`localStorage`.

The original single-file prototype is preserved at
`~/neo-project-original/neo-v0.9.html`. This folder is the modular replacement.

---

## Run it

```bash
cd ~/neo-project
python3 -m http.server 8000
# then open:
#   http://localhost:8000/neo/neo.html
#   http://localhost:8000/neo-v0.9.html   (same app, legacy entry point)
```

You do **not** strictly need `http.server`: the app uses classic `<script src="…">` tags (not ES modules), so opening `file://…/neo/neo.html`
directly usually works. A local server is strongly recommended because some browsers restrict `localStorage` on `file://`, and a server gives a stable
origin, clean asset paths and a readable console/network tab.

There is no build step, no npm install and no backend. To reset everything, log in to the demo and use **Reset demo data**, or clear this site's
`localStorage` key `neo_v09_db`.

> After editing a module, hard-refresh (`Ctrl/Cmd + Shift + R`). Browsers cache
> classic scripts aggressively.

### Demo accounts

| Account | Password | What you see |
|---|---|---|
| `admin@demo.neo` | `demo123` | Company setup, users, departments, rules, audit, screens |
| `director@demo.neo` | `demo123` | Company overview, manager approvals, HR disputes |
| `hr@demo.neo` | `demo123` | HR dashboard, alerts, disputes, learning, reports |
| `leader@demo.neo` | `demo123` | CRM team, approvals, points, tasks, ratings |
| `employee@demo.neo` | `demo123` | Personal standing, tasks, clock, disputes, notifications |

The demo seeds ~280 employees, a month of attendance, tasks, ratings,
recognitions, pending requests and disputes.

---

## Structure

```
neo/
├── neo.html                 ← canonical entry point (script tags only)
├── index.html               ← optional redirect to neo.html
├── README.md
├── css/
│   └── neo.css
└── js/
    ├── 01-core/             constants.js  helpers.js  i18n.js  rules.js  storage.js
    ├── 02-db/               schema.js  migrate.js (legacy migration + demo seed)
    ├── 03-auth/             service.js  session.js
    ├── 04-state/            state.js (runtime state + VIEWS/ACT registries)
    ├── 05-domain/           org.js  classify.js  stats.js  ranking.js
    │                        ledger.js  alerts.js  register.js  notify.js
    ├── 06-ui/               components.js  toast.js  roles.js  theme.js  render-app.js
    ├── 07-views/
    │   ├── public/          landing.js  about.js  login.js  signup.js
    │   │                    forgot.js  reset.js  invite.js
    │   ├── onboarding/      wizard.js
    │   └── app/             home.js  disputes.js  mytasks.js  clock.js
    │                        screens.js  notif.js  team.js  approvals.js
    │                        give.js  kpi.js  alerts.js  hrdash.js
    │                        learning.js  reports.js  settings.js  users.js
    │                        departments.js  rules.js  audit.js
    ├── 08-actions/          auth.js  onboarding.js  settings.js  points.js
    │                        disputes.js  tasks.js  clock.js  training.js
    │                        admin.js  nav.js
    ├── 09-export/           xlsx.js (Excel + CSV fallback)
    ├── 10-router/           router.js
    └── 99-main.js           DOM events + boot
```

Load order is explicit in `neo.html`: core → db → auth → state → domain → UI →
views → actions → export → router → boot. `VIEWS` and `ACT` are filled by the
view/action modules.

---

## Verification performed

- `node --check` on all **63** JS files: pass.
- `neo.html`: **63** `<script src>` tags ↔ **63** JS files, no inline script,
  no duplicate tags, no top-level lexical collisions.
- Full browser matrix: **5 demo roles / 49 tab renders**, zero console errors or
  page errors; every view renders non-empty.
- Flows exercised: demo login/logout, deep-link redirect, signup + 5-step
  onboarding, invite create/accept, role promotion + login sync, role change
  sync, department add/delete via modal, point award, cross-team approval,
  clock-in, dispute filing + HR resolution, task assign + complete, 5-star
  rating, training log, rules save + restore-defaults modal, company settings,
  module toggle, manual employee add + search + department move, demo reset,
  theme + Arabic/RTL persistence, CSV download and 6-sheet XLSX download.

## Notes

- This is a front-end prototype: `demoHash` is **not** a secure password hash
  and all data lives in the browser. A production build needs a real backend,
  per-tenant isolation, bcrypt/argon2, secure sessions and email delivery.
- Excel export loads SheetJS from cdnjs. If the CDN is unavailable, the app
  still exports CSV; the rest of the app has no external runtime dependency.
- Arabic currently covers navigation/legend strings (RTL layout is supported);
  the long-form views remain English.
