/* neo — public about page */
function renderAbout(){
  const r=DEFAULT_RULES;
  publicShell(`
    <article class="lp-about">
      <div class="lp-eyebrow">About</div>
      <h1>neo is an HR platform that rewards reliability and makes performance easy to see.</h1>
      <p class="lp-lead">It combines attendance, tasks, manager ratings, learning and recognition into one monthly score — with the fairness checks that make people trust it.</p>

      <h2>The problem</h2>
      <p>In most companies attendance lives in a time clock, tasks in someone's inbox, ratings in a once-a-year form and training in a spreadsheet. Good, reliable people go unnoticed, managers argue about what "performance" means, and HR spends days pulling registers together for payroll and appraisals.</p>

      <h2>Our approach</h2>
      <ul>
        <li><b>Recognition first.</b> The score exists to celebrate people. Only top performers are shown publicly; low ranks stay private.</li>
        <li><b>Clear rules.</b> Every point has a colour and a value that everyone can see. The company sets the numbers.</li>
        <li><b>Humans decide.</b> The system flags patterns and records facts; people make the decisions, and every decision is logged.</li>
        <li><b>Fair by default.</b> Approved and protected absences never create penalties, and every black point can be disputed.</li>
      </ul>

      <h2>How the score works</h2>
      <div class="lp-chips" style="margin:12px 0 16px">${pointChips()}</div>
      <table><thead><tr><th>Source</th><th>Points (default)</th></tr></thead><tbody>
        <tr><td>Green arrival (${r.earlyMin}+ minutes early)</td><td>+${r.wG}</td></tr>
        <tr><td>Blue arrival (on time, up to ${r.graceMin} minutes' grace)</td><td>+${r.wB}</td></tr>
        <tr><td>Black point (late, a manual black, or ${r.redConv} reds in a month)</td><td>−${r.wK}</td></tr>
        <tr><td>Task done by its deadline / late</td><td>+${r.wTo} / +${r.wTl}</td></tr>
        <tr><td>Monthly manager rating</td><td>+${r.wR} per star (1–5)</td></tr>
        <tr><td>Completed training</td><td>+${r.wT}</td></tr>
        <tr><td>Recognition</td><td>set by the giver</td></tr>
      </tbody></table>
      <p>The ranking resets on the 1st of every month, and all history is kept for monthly and quarterly appraisals. A black point stays in the score of its month; it can be <b>cleared</b> later by one training or ${r.greensToClear} green arrivals earned in a later month, which shows the employee has made up for it.</p>

      <h2>Who uses it</h2>
      <table><thead><tr><th>Role</th><th>What they do in neo</th></tr></thead><tbody>
        <tr><td>Employee</td><td>Clocks in, completes tasks, follows their score and rank, clears or disputes black points.</td></tr>
        <tr><td>Team leader</td><td>Direct manager of a department: assigns tasks, rates the team monthly, gives points and recognition, approves points from outside the team.</td></tr>
        <tr><td>HR</td><td>Company dashboard, pattern alerts, disputes, learning log, Excel reports and appraisal periods.</td></tr>
        <tr><td>Director</td><td>Company overview; approves points for department managers and the HR Manager; decides HR staff disputes.</td></tr>
        <tr><td>Admin</td><td>Sets up the company: license, departments, users and invites, scoring rules, audit log.</td></tr>
      </tbody></table>

      <h2>Fairness safeguards</h2>
      <ul>
        <li><b>Approval chain.</b> Green or black points from anyone other than the direct manager wait for that manager's approval. Managers' own points go to the Director.</li>
        <li><b>Disputes.</b> Employees can dispute a black point with a reason; HR decides, HR staff disputes go to the Director, and nobody decides their own.</li>
        <li><b>Pattern alerts.</b> Repeated lateness, lateness on the same weekday, unusual early arrivals, one-sided recognition or repeated manual black points are flagged for review — never applied automatically.</li>
        <li><b>Audit log.</b> Every point, approval, dispute and setting change is recorded with who did it and when.</li>
        <li><b>Privacy.</b> Each role sees only what it needs. Payroll is calculated from the attendance register, never from points.</li>
      </ul>

      <h2>Built for Egypt first</h2>
      <p>neo launches in Egypt, with a Sunday–Thursday week, a daily register of hours, breaks and overtime designed to support the record-keeping required by the Labour Law No. 14 of 2025, and an Arabic interface on the way. Egypt's Personal Data Protection Law (No. 151 of 2020) shapes how the production version will store and separate each company's data. The product is designed for any industry.</p>

      <h2>Licensing</h2>
      <p>neo is sold as a one-year license priced by the number of employees. Integrations with learning platforms such as Udemy, Coursera and Yanfaa are an optional add-on. Rewards are paid by each company under its own policy; we help design a reward scheme that fits.</p>

      <h2>Where the project stands</h2>
      <table><thead><tr><th>Stage</th><th>Status</th></tr></thead><tbody>
        <tr><td>Product rules: points, roles, approvals, disputes, ledger</td><td>Defined and working in the prototype</td></tr>
        <tr><td>Front-end prototype (v${APP_VERSION})</td><td>Working demo: sign-up, onboarding, invites, five role views, screens, Excel export</td></tr>
        <tr><td>Backend (NestJS, PostgreSQL with per-company isolation)</td><td>Designed; not connected yet — the demo stores everything in your browser</td></tr>
        <tr><td>Rotating QR clock-in and company-network check</td><td>Planned</td></tr>
        <tr><td>Full Arabic interface</td><td>In progress</td></tr>
        <tr><td>Pilot with a 150–200 employee company</td><td>Next</td></tr>
      </tbody></table>

      <h2>Who is behind neo</h2>
      <p>neo is built by an HR and staffing professional who has run attendance, recruitment, staffing and performance reviews day to day — and wanted a system that recognises reliable people instead of only catching late ones.</p>
      <p class="muted">© ${new Date().getFullYear()} neo. All rights reserved. neo is a working name.</p>

      <div class="landing-cta" style="justify-content:flex-start;margin-top:24px"><button class="btn" data-act="tryDemo">Try the demo</button><a href="#/signup" class="btn ghost">Start free trial</a></div>
    </article>
  `);
}
