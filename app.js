(function () {
  var P = [
    { id: "ai-voice-saas", s: "AI Apps & Integration", t: "AI Voice Calling SaaS Platform", d: "Businesses build an AI phone agent, connect a number and go live, with call logs, analytics, subscriptions and an admin panel built in.", live: "" },
    { id: "security-website", s: "Web Development", t: "Security Company Website", d: "Service pages, quote forms that reach the team instantly, and a private staff portal. Built with Next.js.", live: "" },
    { id: "safehands-app", s: "Mobile Development", t: "Safe Hands: NGO Mobile App (PWA)", d: "Donate in two taps, volunteer by role and day, and watch your impact grow. Installs like a native app.", live: "https://saddam-110.github.io/safehands-app/" },
    { id: "motion-promo", s: "Video & Animation", t: "30-Second Motion Graphics Promo", d: "Storyboard, kinetic type, UI animation and original music, built in code so it can be re-cut in minutes.", live: "https://saddam-110.github.io/techsoulpro-promo/" },
    { id: "article", s: "Content Writing", t: "Long-Form Guide: AI Receptionists", d: "A plain-English guide in seven sections, with a launch checklist, examples and an FAQ.", live: "https://saddam-110.github.io/ai-receptionist-guide/" },
    { id: "monitoring-dashboard", s: "Network & System Administration", t: "Unified Monitoring Dashboard", d: "Live status from several monitoring tools on one screen, with alerts and a page for each source.", live: "" },
    { id: "it-requests-n8n", s: "Scripts & Utilities", t: "Self-Service IT Requests (n8n)", d: "One form, automatic routing, one-click manager approval and instant updates on Slack, Jira and email.", live: "" },
    { id: "3d-web-concept", s: "Graphic & Web Design", t: "Interactive 3D Website Concept", d: "Three.js, custom GLSL shaders and GSAP scroll storytelling for an AI voice product.", live: "https://saddam-110.github.io/techsoulpro-concept/" }
  ];
  var parts = location.pathname.split("/").filter(Boolean);
  var last = parts[parts.length - 1];
  var cur = P.filter(function (p) { return p.id === last; })[0];
  var base = cur ? "../" : "./";
  var css = document.createElement("link"); css.rel = "stylesheet"; css.href = base + "style.css"; document.head.appendChild(css);
  var meta = document.createElement("meta"); meta.name = "viewport"; meta.content = "width=device-width,initial-scale=1"; document.head.appendChild(meta);
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  var h = '<header><a class="brand" href="' + base + '">TechsoulPRO <span>Showreel</span></a></header><main>';
  if (cur) {
    document.title = cur.t + " · 30s video";
    h += '<p class="k">' + esc(cur.s) + '</p><h1>' + esc(cur.t) + '</h1>' +
      '<div class="player"><video controls playsinline preload="metadata" poster="' + base + cur.id + '.jpg" src="' + base + cur.id + '.mp4"></video></div>' +
      '<p class="d">' + esc(cur.d) + '</p><div class="row">' +
      (cur.live ? '<a class="btn" href="' + cur.live + '">Open the live project →</a>' : '<span class="note">Client work: shown as a walkthrough video.</span>') +
      '<a class="btn ghost" href="' + base + '">All 8 videos</a></div>';
  } else {
    document.title = "TechsoulPRO · 30-second project videos";
    h += '<p class="k">Full-service AI &amp; software agency</p><h1>Eight projects. Thirty seconds each.</h1><div class="grid">';
    P.forEach(function (p) {
      h += '<a class="card" href="' + base + p.id + '/"><img loading="lazy" src="' + base + p.id + '.jpg" alt=""><div><span>' + esc(p.s) + '</span><b>' + esc(p.t) + '</b></div></a>';
    });
    h += '</div>';
  }
  h += '</main><footer>Videos made in code with Remotion · original music</footer>';
  document.addEventListener("DOMContentLoaded", function () { document.body.innerHTML = h; });
})();
