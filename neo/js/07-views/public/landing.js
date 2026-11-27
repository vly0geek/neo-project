/* neo — public landing page */
function renderLanding(){
  const r=DEFAULT_RULES;
  publicShell(`
    <section class="lp-hero">
      <div>
        <div class="lp-eyebrow">Attendance · Performance · Recognition</div>
        <h1>Make good work visible every day, for everyone.</h1>
        <p>neo turns attendance, tasks, manager ratings and training into one clear monthly score. Your best people get recognised on the lobby screen; everyone else sees exactly how to move up.</p>
        <div class="landing-cta" style="justify-content:flex-start">
          <a href="#/signup" class="btn">Start free trial</a>
          <button class="btn ghost" data-act="tryDemo">Try the live demo</button>
        </div>
        <p class="muted" style="margin-top:12px">The demo runs in your browser with a sample company of 280 employees — no sign-up needed.</p>
      </div>
      <div class="lp-mock" aria-label="Example of the neo dashboard">
        <div class="lp-mock-bar"><span></span><span></span><span></span><b>neo · Today</b></div>
        <div class="lp-mock-body">
          <div class="lp-mock-h">Clock-ins this morning</div>
          ${[['Salma M.','08:44','g','green +'+r.wG],['Omar H.','08:58','b','blue +'+r.wB],['Karim F.','09:21','k','black −'+r.wK]]
            .map(([n,tm,c,l])=>`<div class="lp-mock-row"><span>${n}</span><span class="muted">${tm}</span><span class="pill"><span class="dot ${c}"></span>${l}</span></div>`).join('')}
          <div class="lp-mock-h" style="margin-top:14px">Top 5 this month</div>
          ${[['1','Farida S.','CRM',42],['2','Adham E.','RCM',39],['3','Nour E.','Finance',37],['4','Ziad M.','IT',35],['5','Hana I.','Operations',34]]
            .map(([m,n,d,sc])=>`<div class="lp-mock-row"><span>${m} ${n} <span class="muted">· ${d}</span></span><b>${sc}</b></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="lp-sec">
      <h2>One score, five colours</h2>
      <p class="lp-lead">Every clock-in earns a colour. No arguments, no guesswork and the weights are yours to set.</p>
      <div class="lp-chips">${pointChips()}</div>
    </section>

    <section class="lp-sec">
      <h2>How it works</h2>
      <div class="lp-steps">
        <div><span>1</span><h3>Clock in</h3><p>QR code at the door, a laptop on the company network, or a kiosk. The time and the point are recorded automatically.</p></div>
        <div><span>2</span><h3>Score builds itself</h3><p>Attendance, tasks done on time, the monthly manager rating, training and recognition add up to one monthly score.</p></div>
        <div><span>3</span><h3>Recognise and review</h3><p>Top 20, Most improved and Department screens for the lobby; month and quarter views for appraisals; Excel for payroll.</p></div>
      </div>
    </section>

    <section class="lp-sec">
      <h2>Everything HR needs, nothing it doesn't</h2>
      <div class="landing-features">
        ${[['🏆','Live lobby screens','Top 20, Most improved and Department rankings refresh on their own and reset every month. Low ranks are never shown publicly.'],
           ['⚖️','Fair by design','Points from outside a team need the direct manager’s approval. Employees can dispute a black point; every decision is logged.'],
           ['📋','Tasks & ratings','Leaders assign tasks with deadlines and give a 1–5 star rating each month. On-time work scores higher.'],
           ['📚','Learning that counts','Completed trainings add to the score and clear older black points. Udemy, Coursera and Yanfaa integrations as an add-on.'],
           ['🔎','Pattern alerts','Repeated lateness, same-weekday patterns, unusual early arrivals or one-sided recognition are flagged for a human to review.'],
           ['📊','Payroll-ready Excel','One workbook: the daily attendance register with hours, breaks and overtime, plus points, tasks, training and disputes.']]
          .map(([i,h,d])=>`<div class="landing-feature"><div class="icon">${i}</div><h3>${h}</h3><p>${d}</p></div>`).join('')}
      </div>
    </section>

    <section class="lp-sec lp-split">
      <div>
        <h2>A view for every role</h2>
        <ul class="lp-roles">
          <li><b>Employee</b> — my score, my rank, my tasks, my black points and how to clear or dispute them.</li>
          <li><b>Team leader</b> — the team table with one-click points and tasks, approvals, monthly ratings.</li>
          <li><b>HR</b> — company dashboard, pattern alerts, disputes, learning log, reports.</li>
          <li><b>Director</b> — department overview, approvals for managers, HR disputes.</li>
          <li><b>Admin</b> — company setup, users, departments, rules and the audit log.</li>
        </ul>
      </div>
      <div>
        <h2>Built for Egypt first</h2>
        <ul class="lp-roles">
          <li>Sunday–Thursday working week out of the box.</li>
          <li>A daily register of hours, breaks and overtime, designed to support the record-keeping in Egypt’s Labour Law No. 14 of 2025.</li>
          <li>Arabic interface in progress (right-to-left already supported).</li>
          <li>Role-based access: each person sees only what their role needs.</li>
        </ul>
      </div>
    </section>

    <section class="lp-sec lp-price">
      <div><h2>Simple licensing</h2><p class="lp-lead" style="margin:0">One annual license, priced by the number of employees. L&amp;D platform integrations are an optional add-on. We also help you design a reward scheme that fits your policy.</p></div>
      <a href="#/signup" class="btn">Start free trial</a>
    </section>

    <section class="lp-sec">
      <h2>Questions</h2>
      <div class="lp-faq">
        ${[['Is the score used to punish people?','No. Points feed recognition and appraisals. Disciplinary decisions stay with the company and its policy, and payroll is calculated from the attendance register, not from points.'],
           ['Can an employee challenge a black point?','Yes. Any late arrival or manual black point from the last 60 days can be disputed with a reason. HR decides; HR staff disputes go to the Director. Nobody decides their own.'],
           ['What if someone arrives very early just for points?','Points are not capped, but unusual patterns — like arriving 45+ minutes early again and again — are flagged to HR for a conversation.'],
           ['Where is the data stored?','In this prototype, only in your own browser. The production version will run on a secure server with each company’s data fully separated.']]
          .map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
      </div>
    </section>

    <section class="lp-cta-band">
      <h2>See it with a real-sized company</h2>
      <p>Log in as an employee, a team leader, HR, the Director or the Admin and click around.</p>
      <div class="landing-cta"><button class="btn" data-act="tryDemo">Open the demo</button><a href="#/about" class="btn ghost">Read about neo</a></div>
    </section>
  `);
}
