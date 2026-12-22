(function () {
  var P = [
    { id: "ai-voice-saas", s: "AI Apps & Integration", t: "AI Voice Calling SaaS Platform", d: "Businesses build an AI phone agent, connect a number and go live, with call logs, analytics, subscriptions and an admin panel built in.", live: "" },
    { id: "security-website", s: "Web Development", t: "Security Company Website", d: "Service pages, quote forms that reach the team instantly, and a private staff portal. Built with Next.js.", live: "" },
    { id: "safehands-app", s: "Mobile Development", t: "Safe Hands: NGO Mobile App (PWA)", d: "Donate in two taps, volunteer by role and day, and watch your impact grow. Installs like a native app.", live: "https://saddam-110.github.io/safehands-app/" },
    { id: "motion-promo", s: "Video & Animation", t: "30-Second Motion Graphics Promo", d: "Storyboard, kinetic type, UI animation and original music, built in code so it can be re-cut in minutes.", live: "https://saddam-110.github.io/techsoulpro-promo/" },
    { id: "article", s: "Content Writing", t: "Long-Form Guide: AI Receptionists", d: "A plain-English guide in seven sections, with a launch checklist, examples and an FAQ.", live: "https://saddam-110.github.io/ai-receptionist-guide/" },
    { id: "monitoring-dashboard", s: "Network & System Administration", t: "Unified Monitoring Dashboard", d: "Live status from several monitoring tools on one screen, with alerts and a page for each source.", live: "" },
    { id: "it-requests-n8n", s: "Scripts & Utilities", t: "Self-Service IT Requests (n8n)", d: "One form, automatic routing, one-click manager approval and instant updates on Slack, Jira and email.", live: "" },
    { id: "3d-web-concept", s: "Graphic & Web Design", t: "Interactive 3D Website Concept", d: "Three.js, custom GLSL shaders and GSAP scroll storytelling for an AI voice product.", live: "https://saddam-110.github.io/techsoulpro-concept/" },
    { g: "me", id: "ai-receptionist", s: "AI Voice Agent", t: "AI Voice Receptionist That Books Appointments", d: "Answers every call in a natural voice, handles common questions, offers open slots and books the appointment live. After the call: calendar booking, CRM lead, confirmation text and an emailed summary. Transfers to a person when asked.", live: "" },
    { g: "me", id: "flight-voice-agent", s: "AI Voice Agent", t: "AI Flight Booking Voice Agent (Vapi + Make)", d: "A Vapi voice agent asks for the cities and date, calls a Make scenario through a live tool call, and reads back three flight options during the same call.", live: "" },
    { g: "me", id: "voice-saas-platform", s: "SaaS Development", t: "AI Voice Agent SaaS Platform", d: "TechsoulPRO: businesses create AI voice agents that answer and make calls 24/7. Dashboard, Paddle billing, Telnyx/Retell numbers with Kamailio SIP, dialer campaigns, integrations, REST API and admin panel.", live: "https://techsoulpro.com/" },
    { g: "me", id: "vicidial-ivr", s: "VoIP & Call Center", t: "ViciDial IVR and Automated Calling", d: "Built the IVR and an automated outbound calling system on ViciDial, then fixed what kept breaking calls in production: trunk registration, one-way audio from NAT, codec mismatches and wrong routing.", live: "" },
    { g: "me", id: "n8n-outage-alerts", s: "n8n Automation", t: "n8n Outage Alerting: Monitoring to Jira, Email, Slack and WhatsApp", d: "An 11-node n8n workflow: packet-loss alert to webhook, threshold check, duplicate filter in Postgres, provider lookup, Jira ticket, provider email, and Slack + WhatsApp notifications.", live: "" },
    { g: "me", id: "security-company-site", s: "Web Development", t: "Security Company Website", d: "A fast Next.js site on Cloudflare for a licensed security company: service and area pages, gallery, careers, online quote form with email delivery, capability statement download and a PIN-protected staff portal.", live: "" },
    { g: "me", id: "it-approvals-n8n", s: "n8n Automation", t: "Self-Service IT Requests with Manager Approval", d: "Employees pick one of 8 request types. n8n creates a Jira ticket, routes it to the right manager to approve or reject, logs every step in Postgres, alerts IT on Slack and WhatsApp, and auto-reverts temporary changes on schedule.", live: "" },
    { g: "me", id: "noc-monitoring-dashboard", s: "Network Monitoring", t: "Unified Monitoring Dashboard: PRTG, Zabbix and Live Streams", d: "One live view for PRTG, Zabbix and dozens of HLS streams. Catches frozen or degraded channels, reads transcoder health over SSH, shows where a fault is from source to CDN, and ranks issues worst first. Video uses demo data.", live: "" }
  ];
  var parts = location.pathname.split("/").filter(Boolean);
  var last = parts[parts.length - 1];
  var cur = P.filter(function (p) { return p.id === last; })[0];
  var me = last === "work" || (cur && cur.g === "me");
  var base = (cur || last === "work") ? "../" : "./";
  var css = document.createElement("link"); css.rel = "stylesheet"; css.href = base + "style.css"; document.head.appendChild(css);
  var meta = document.createElement("meta"); meta.name = "viewport"; meta.content = "width=device-width,initial-scale=1"; document.head.appendChild(meta);
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  var home = me ? base + "work/" : base;
  var h = me ? '<header><a class="brand" href="' + home + '">Saddam Ghaffar Q. <span>Project videos</span></a></header><main>' : '<header><a class="brand" href="' + base + '">TechsoulPRO <span>Showreel</span></a></header><main>';
  var LIST = P.filter(function (p) { return me ? p.g === "me" : !p.g; });
  if (cur) {
    document.title = cur.t + " · 30s video";
    h += '<p class="k">' + esc(cur.s) + '</p><h1>' + esc(cur.t) + '</h1>' +
      '<div class="player"><video controls playsinline preload="metadata" poster="' + base + cur.id + '.jpg" src="' + base + cur.id + '.mp4"></video></div>' +
      '<p class="d">' + esc(cur.d) + '</p><div class="row">' +
      (cur.live ? '<a class="btn" href="' + cur.live + '">Open the live project →</a>' : '<span class="note">' + (me ? 'Shown as a 30-second walkthrough video.' : 'Client work: shown as a walkthrough video.') + '</span>') +
      '<a class="btn ghost" href="' + home + '">' + (me ? 'All my project videos' : 'All 8 videos') + '</a></div>';
  } else if (me) {
    document.title = "Saddam Ghaffar Q. · 30-second project videos";
    h += '<p class="k">AI voice agents · VoIP · Automation · Web</p><h1>My projects. Thirty seconds each.</h1><div class="grid">';
    LIST.forEach(function (p) {
      h += '<a class="card" href="' + base + p.id + '/"><img loading="lazy" src="' + base + p.id + '.jpg" alt=""><div><span>' + esc(p.s) + '</span><b>' + esc(p.t) + '</b></div></a>';
    });
    h += '</div>';
  } else {
    document.title = "TechsoulPRO · 30-second project videos";
    h += '<p class="k">Full-service AI &amp; software agency</p><h1>Eight projects. Thirty seconds each.</h1><div class="grid">';
    LIST.forEach(function (p) {
      h += '<a class="card" href="' + base + p.id + '/"><img loading="lazy" src="' + base + p.id + '.jpg" alt=""><div><span>' + esc(p.s) + '</span><b>' + esc(p.t) + '</b></div></a>';
    });
    h += '</div>';
  }
  h += '</main><footer>Videos made in code with Remotion · original music</footer>';
  document.addEventListener("DOMContentLoaded", function () { document.body.innerHTML = h; });
})();
