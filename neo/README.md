# neo — HR & Points (front-end)

A complete, build-free front-end for **neo**: attendance colours, monthly points,
ranking, tasks, ratings, recognition, approvals, disputes, learning, HR reports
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

You do **not** strictly need `http.server`: the app uses classic
`<script src="…">` tags (not ES modules), so opening `file://…/neo/neo.html`
directly usually works. A local server is strongly recommended because some
browsers restrict `localStorage` on `file://`, and a server gives a stable
origin, clean asset paths and a readable console/network tab.

There is no build step, no npm install and no backend. To reset everything,
log in to the demo and use **Reset demo data**, or clear this site's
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

## Bugs from `neo-notes/notes.txt` — status

All three were verified in a real browser against this build:

1. **Forgot-password / null token** — `ACT.forgot` only renders a reset link
   when `requestPasswordReset()` returns a real token. Unknown emails get the
   neutral message and **never** `#/reset?token=null`. The reset view also
   rejects a missing token and offers "request a new link".
2. **`syncLogin` never called** — every role mutation now syncs the login
   account: *Make dept manager*, role change, department move. Verified:
   promoting `employee@demo.neo` to CRM manager changed both the employee role
   and `db.users[].role` (and demoted the previous manager's login too).
3. **`askConfirm` unused** — department delete and demo reset use the custom
   async modal. Confirmation was also added to revoke-invite and
   restore-default-rules. No native `confirm()` remains.

### Additional bugs found and fixed during the split

- Onboarding wizard kept `wizardStep` across company signups, so a second
  signup started at step 5. Reset on signup/logout.
- Accepting an invite in a company with **no departments** created an employee
  in a ghost `General` department. The department is now created for real, and
  the login role is derived from the employee role.
- Clock-in red→black alerts read a stale memoized count (off by one). Cache is
  invalidated before conversion.
- Toast messages were injected with `innerHTML`; user-controlled text now uses
  `textContent` (prevents DOM XSS).
- Corrupt/partial `localStorage` data could boot into a broken app; `loadDb`
  now validates the shape and reseeds.
- Login `?redirect=` was ignored; internal app redirects now work (with the
  role-tab guard still applied).
- Demo "View as" used router navigation that reset `meId`; it now updates the
  URL without re-entering the router. It is only shown to the demo admin.
- A non-admin invitee could see the admin's onboarding wizard; they now get a
  "Setup in progress" screen.
- Copy-link / copy-invite depend on `navigator.clipboard`; added an
  `execCommand` fallback for `file://` and older browsers.
- Excel export had no offline path; added a **CSV fallback** button and download
  helper.
- Added robust guards for double-clicked approvals, missing dates, empty
  department deletes, and safe text rendering.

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
