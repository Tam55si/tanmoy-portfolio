// Public profile links used by the portfolio.
const PROFILE = {
  credly: "https://www.credly.com/users/tanmoy-si",
  linkedin: "https://www.linkedin.com/in/tanmoy-si-1a2329b4",
  github: "https://github.com/Tam55si",
  email: "tanmoy.si20@gmail.com"
};

const setExternalLink = (id, url) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.href = url;
  el.target = "_blank";
  el.rel = "noopener noreferrer";
};
setExternalLink("credly-link", PROFILE.credly);
setExternalLink("linkedin-link", PROFILE.linkedin);
setExternalLink("github-link", PROFILE.github);
const emailLink = document.getElementById("email-link");
if (emailLink) emailLink.href = `mailto:${PROFILE.email}`;

document.getElementById("year").textContent = new Date().getFullYear();
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));


// Observability console: all values below are fictional demo scenarios.
const DEMO_SCENARIOS = {
  normal: {
    cpu: 42, memory: 68, availability: "99.9", latency: 86,
    banner: "NORMAL OPERATIONS",
    message: "All simulated components are within their example thresholds.",
    statuses: ["HEALTHY", "HEALTHY", "HEALTHY", "HEALTHY", "HEALTHY"],
    events: [
      ["10:42:08", "INFO", "Metrics collection cycle completed"],
      ["10:41:52", "INFO", "Sample deployment status: successful"],
      ["10:40:17", "INFO", "All demo service checks passed"]
    ],
    cpuTrend: [125,112,120,76,88,52,75,61,98,66,78,42,58,36,51,30],
    memoryTrend: [145,137,140,126,132,112,119,106,121,100,110,91,102,82,93,75]
  },
  load: {
    cpu: 91, memory: 84, availability: "99.5", latency: 460,
    banner: "WARNING · RESOURCE PRESSURE",
    message: "Simulated CPU and memory levels have crossed example warning thresholds.",
    statuses: ["DEGRADED", "HEALTHY", "HEALTHY", "HEALTHY", "WARNING"],
    events: [
      ["10:42:08", "WARN", "CPU utilization crossed the example 80% threshold"],
      ["10:41:52", "WARN", "Memory pressure detected in sample worker pool"],
      ["10:40:17", "INFO", "Autoscaling recommendation generated (demo)"]
    ],
    cpuTrend: [130,115,92,75,58,48,38,28,20,14,10,8,6,5,4,3],
    memoryTrend: [150,142,130,118,105,92,80,68,58,48,40,32,25,20,15,12]
  },
  degraded: {
    cpu: 24, memory: 39, availability: "97.8", latency: 720,
    banner: "CRITICAL · SERVICE DEGRADATION",
    message: "Simulated availability and latency indicate an example incident.",
    statuses: ["CRITICAL", "DEGRADED", "HEALTHY", "HEALTHY", "WARNING"],
    events: [
      ["10:42:08", "CRIT", "API gateway health check failed in demo scenario"],
      ["10:41:52", "WARN", "Application response latency exceeded 300 ms"],
      ["10:40:17", "INFO", "Incident response workflow suggested (demo)"]
    ],
    cpuTrend: [125,120,122,118,126,120,124,116,122,118,125,120,123,117,121,115],
    memoryTrend: [145,142,140,138,136,134,132,130,128,126,124,122,120,118,116,114]
  }
};

const KUBE_SCENARIOS = {
  normal: [
    { status: "READY", workload: "web-app", detail: "3 pods · all Running", pods: [["deployment / web-app","RUNNING"],["pod / web-app-7d9","RUNNING"],["pod / metrics-agent","RUNNING"]] },
    { status: "READY", workload: "api", detail: "3 pods · all Running", pods: [["deployment / api","RUNNING"],["pod / api-6bc","RUNNING"],["pod / log-agent","RUNNING"]] },
    { status: "READY", workload: "worker", detail: "3 pods · all Running", pods: [["deployment / worker","RUNNING"],["pod / worker-4f2","RUNNING"],["pod / metrics-agent","RUNNING"]] }
  ],
  load: [
    { status: "HIGH CPU", workload: "web-app", detail: "3 pods · CPU throttling observed", pods: [["deployment / web-app","RUNNING"],["pod / web-app-7d9","THROTTLED"],["pod / metrics-agent","RUNNING"]] },
    { status: "READY", workload: "api", detail: "3 pods · autoscaling active (demo)", pods: [["deployment / api","RUNNING"],["pod / api-6bc","RUNNING"],["pod / log-agent","RUNNING"]] },
    { status: "PRESSURE", workload: "worker", detail: "3 pods · resource pressure", pods: [["deployment / worker","RUNNING"],["pod / worker-4f2","CPU PRESSURE"],["pod / metrics-agent","RUNNING"]] }
  ],
  degraded: [
    { status: "NOT READY", workload: "web-app", detail: "1 pod CrashLoopBackOff · 2 unavailable", pods: [["deployment / web-app","DEGRADED"],["pod / web-app-7d9","CRASH LOOP"],["pod / metrics-agent","RUNNING"]] },
    { status: "DEGRADED", workload: "api", detail: "API pod failing readiness checks", pods: [["deployment / api","DEGRADED"],["pod / api-6bc","NOT READY"],["pod / log-agent","RUNNING"]] },
    { status: "READY", workload: "worker", detail: "Worker pods Running", pods: [["deployment / worker","RUNNING"],["pod / worker-4f2","RUNNING"],["pod / metrics-agent","RUNNING"]] }
  ]
};

let selectedWorker = "worker-01";
const updateKubernetesTopology = scenarioName => {
  const nodes = KUBE_SCENARIOS[scenarioName] || KUBE_SCENARIOS.normal;
  const controlState = document.getElementById("control-state");
  if (controlState) controlState.textContent = scenarioName === "degraded" ? "READY · WORKERS DEGRADED" : scenarioName === "load" ? "READY · CAPACITY PRESSURE" : "READY";

  document.querySelectorAll(".ops-node").forEach((button, index) => {
    const node = nodes[index];
    if (!node) return;
    const state = button.querySelector(".node-state");
    if (state) state.textContent = node.status;
    button.classList.toggle("is-node-warning", node.status === "HIGH CPU" || node.status === "PRESSURE" || node.status === "DEGRADED");
    button.classList.toggle("is-node-critical", node.status === "NOT READY");
    button.querySelectorAll(".pod").forEach((pod, podIndex) => {
      const item = node.pods[podIndex];
      if (!item) return;
      pod.innerHTML = `<i></i> ${item[0]} <b class="pod-state">${item[1]}</b>`;
      pod.classList.toggle("is-pod-warning", ["THROTTLED","CPU PRESSURE","DEGRADED"].includes(item[1]));
      pod.classList.toggle("is-pod-critical", ["CRASH LOOP","NOT READY"].includes(item[1]));
    });
  });
  renderWorkerInspector(selectedWorker, nodes);
};

const renderWorkerInspector = (workerId, nodes = KUBE_SCENARIOS[document.querySelector(".scenario-btn.active")?.dataset.scenario || "normal"]) => {
  const index = Number(workerId.slice(-2)) - 1;
  const node = nodes[index];
  const inspector = document.getElementById("node-inspector");
  if (!node || !inspector) return;
  const title = `WORKER NODE ${String(index + 1).padStart(2, "0")} · SELECTED · ${node.status}`;
  inspector.replaceChildren();
  const heading = document.createElement("b");
  heading.textContent = title;
  const summary = document.createElement("span");
  summary.textContent = `Workload: ${node.workload} · ${node.detail}`;
  const note = document.createElement("small");
  note.textContent = "Illustrative scenario state; no Kubernetes API is connected.";
  inspector.append(heading, summary, note);
};

const makePolyline = values => values.map((y, index) => `${index * 40},${y}`).join(" ");
const renderDemoScenario = scenarioName => {
  const data = DEMO_SCENARIOS[scenarioName] || DEMO_SCENARIOS.normal;
  const put = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };
  put("ops-cpu", data.cpu + "%");
  put("ops-memory", data.memory + "%");
  put("ops-availability", data.availability + "%");
  put("ops-latency", data.latency + " ms");
  put("ops-cpu-note", data.cpu >= 80 ? "Above 80% example alert threshold" : "Below 80% example alert threshold");
  put("ops-memory-note", data.memory >= 85 ? "Above 85% example alert threshold" : "Below 85% example alert threshold");
  put("ops-latency-note", data.latency >= 300 ? "Above 300 ms example threshold" : "Below 300 ms example threshold");
  [["ops-cpu-bar", data.cpu], ["ops-memory-bar", data.memory], ["ops-availability-bar", Number(data.availability)], ["ops-latency-bar", Math.min(data.latency / 5, 100)]].forEach(([id, value]) => {
    const bar = document.getElementById(id);
    if (bar) bar.style.width = value + "%";
  });
  const banner = document.getElementById("ops-banner");
  if (banner) {
    banner.className = "ops-banner " + (scenarioName === "normal" ? "is-normal" : scenarioName === "load" ? "is-warning" : "is-critical");
    banner.innerHTML = `<b>● ${data.banner}</b><span>${data.message}</span>`;
  }
  const cpuLine = document.getElementById("ops-cpu-line");
  const memoryLine = document.getElementById("ops-memory-line");
  if (cpuLine) cpuLine.setAttribute("points", makePolyline(data.cpuTrend));
  if (memoryLine) memoryLine.setAttribute("points", makePolyline(data.memoryTrend));
  document.querySelectorAll(".health-row").forEach((row, index) => {
    const label = row.querySelector("b span");
    const status = data.statuses[index];
    if (label) label.textContent = status;
    row.classList.toggle("is-unhealthy", status === "CRITICAL" || status === "DEGRADED");
    row.classList.toggle("is-warning", status === "WARNING");
  });
  updateKubernetesTopology(scenarioName);
  const events = document.getElementById("ops-events");
  if (events) events.innerHTML = data.events.map(([time, level, message]) =>
    `<p><time>${time}</time> <b class="event-${level.toLowerCase()}">${level}</b> ${message}</p>`
  ).join("");
  document.querySelectorAll(".scenario-btn").forEach(button => {
    const active = button.dataset.scenario === scenarioName;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
};

document.querySelectorAll(".scenario-btn").forEach(button => {
  button.addEventListener("click", () => renderDemoScenario(button.dataset.scenario));
});

document.querySelectorAll(".ops-node").forEach(button => {
  button.addEventListener("click", () => {
    selectedWorker = button.dataset.node;
    document.querySelectorAll(".ops-node").forEach(node => {
      const selected = node === button;
      node.classList.toggle("selected", selected);
      node.setAttribute("aria-pressed", String(selected));
    });
    const scenario = document.querySelector(".scenario-btn.active")?.dataset.scenario || "normal";
    renderWorkerInspector(selectedWorker, KUBE_SCENARIOS[scenario]);
  });
});

renderDemoScenario("normal");


// Interactive RPO / RTO learning panel. All profiles are illustrative examples.
const RECOVERY_PROFILES = {
  critical: {
    rpoValue: "5", rpoUnit: "MIN",
    rtoValue: "30", rtoUnit: "MIN",
    rpoDescription: "Only a small amount of recent data loss is acceptable. A 5-minute RPO means the recovery point should be no more than five minutes behind the disruption.",
    rtoDescription: "The service is expected to be restored quickly. A 30-minute RTO means the recovery target is within half an hour.",
    rpoMethod: "EXAMPLE: CONTINUOUS OR NEAR-REAL-TIME REPLICATION",
    rtoMethod: "EXAMPLE: AUTOMATED FAILOVER AND PRE-PROVISIONED CAPACITY",
    title: "CRITICAL WORKLOAD PROFILE",
    explanation: "Designed as an example for services where interruption and data loss have high business impact. It generally requires more investment in replication, redundancy and tested failover."
  },
  business: {
    rpoValue: "15", rpoUnit: "MIN",
    rtoValue: "2", rtoUnit: "HOURS",
    rpoDescription: "The maximum acceptable amount of recent data loss. A 15-minute RPO means the recovered data should be no more than 15 minutes behind the disruption.",
    rtoDescription: "The target time to restore the service after disruption. A 2-hour RTO means the service should be recovered within two hours.",
    rpoMethod: "EXAMPLE: FREQUENT BACKUPS OR REPLICATION",
    rtoMethod: "EXAMPLE: DOCUMENTED RESTORE AND FAILOVER RUNBOOK",
    title: "BUSINESS APPLICATION PROFILE",
    explanation: "Balances recovery speed and operational cost for a typical business service. Backup frequency and restore procedures should be tested against these example targets."
  },
  standard: {
    rpoValue: "4", rpoUnit: "HOURS",
    rtoValue: "8", rtoUnit: "HOURS",
    rpoDescription: "A longer data recovery gap may be acceptable. A 4-hour RPO means the restored data may be up to four hours behind the disruption.",
    rtoDescription: "A longer service interruption may be acceptable. An 8-hour RTO means the service recovery target is within eight hours.",
    rpoMethod: "EXAMPLE: SCHEDULED BACKUPS EVERY FEW HOURS",
    rtoMethod: "EXAMPLE: RESTORE FROM BACKUP USING A RECOVERY RUNBOOK",
    title: "STANDARD WORKLOAD PROFILE",
    explanation: "An example for lower-priority workloads where the business can tolerate a longer outage and a larger recovery point. Lower-cost backup and restore approaches may be suitable."
  }
};

const renderRecoveryProfile = profileName => {
  const profile = RECOVERY_PROFILES[profileName] || RECOVERY_PROFILES.business;
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };
  const setValue = (id, value, unit) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = `${value} <small>${unit}</small>`;
  };
  setValue("recovery-rpo", profile.rpoValue, profile.rpoUnit);
  setValue("recovery-rto", profile.rtoValue, profile.rtoUnit);
  setText("recovery-rpo-desc", profile.rpoDescription);
  setText("recovery-rto-desc", profile.rtoDescription);
  setText("recovery-rpo-method", profile.rpoMethod);
  setText("recovery-rto-method", profile.rtoMethod);
  const explainer = document.getElementById("recovery-explainer");
  if (explainer) {
    explainer.innerHTML = `<b>${profile.title}</b><span>${profile.explanation}</span>`;
  }
};

const recoveryProfileOptions = document.getElementById("recovery-profile");
if (recoveryProfileOptions) {
  const profileButtons = recoveryProfileOptions.querySelectorAll("[data-profile]");
  profileButtons.forEach(button => {
    button.addEventListener("click", () => {
      const selectedProfile = button.dataset.profile;
      profileButtons.forEach(option => {
        const active = option === button;
        option.classList.toggle("is-active", active);
        option.setAttribute("aria-pressed", String(active));
      });
      renderRecoveryProfile(selectedProfile);
    });
  });
  renderRecoveryProfile("business");
}


// Interactive CI/CD pipeline explainer. Selecting a stage updates its detail panel.
const PIPELINE_STAGES = {
  source: {
    kicker: "STAGE 01 / SOURCE CONTROL",
    title: "Commit and push",
    description: "A developer commits a change and pushes it to the shared Git repository. The push starts the Jenkins pipeline through a configured webhook or polling trigger.",
    output: "A versioned commit and a pipeline run linked to that revision."
  },
  build: {
    kicker: "STAGE 02 / BUILD & PACKAGE",
    title: "Run the pipeline and prepare changes",
    description: "Jenkins checks out the repository and runs the defined jobs. For infrastructure changes, OpenTofu or Terraform can initialize and create a plan for review. Build outputs or deployment packages can be versioned in Nexus Repository.",
    output: "A successful build, reviewed infrastructure plan where applicable, and versioned artifacts."
  },
  test: {
    kicker: "STAGE 03 / TEST & VALIDATE",
    title: "Validate before release",
    description: "Run the checks defined for the application and infrastructure: syntax and configuration validation, automated tests, security or policy checks, and review of the proposed changes. Failed checks stop the pipeline from proceeding.",
    output: "A test and validation result with issues reported before deployment."
  },
  deploy: {
    kicker: "STAGE 04 / DEPLOY & VERIFY",
    title: "Apply, configure and monitor",
    description: "After required approvals, the pipeline applies the approved infrastructure change and runs configuration tasks using Ansible or PowerShell. AWS Systems Manager can support remote operations, while CloudWatch helps verify service and instance health after release.",
    output: "A completed release with post-deployment checks and monitoring evidence."
  }
};
const pipelineButtons = document.querySelectorAll("[data-pipeline-stage]");
const renderPipelineStage = stageName => {
  const stage = PIPELINE_STAGES[stageName] || PIPELINE_STAGES.source;
  const putPipelineText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };
  putPipelineText("pipeline-stage-kicker", stage.kicker);
  putPipelineText("pipeline-stage-title", stage.title);
  putPipelineText("pipeline-stage-description", stage.description);
  putPipelineText("pipeline-stage-output", stage.output);
  pipelineButtons.forEach(button => {
    const active = button.dataset.pipelineStage === stageName;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
};
pipelineButtons.forEach(button => {
  button.addEventListener("click", () => renderPipelineStage(button.dataset.pipelineStage));
});


// Credential vault: manual credentials with inline, self-contained badge artwork.
const MANUAL_CREDENTIALS = [
  { name: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services", kind: "aws", url: "https://www.credly.com/badges/c704db25-c8dc-4ba1-b23b-8e7e95b20dc7" },
  { name: "Associate Cloud Engineer", issuer: "Google Cloud", kind: "google", url: "https://www.credly.com/badges/80189be4-ed2e-423d-99f3-5f52a3aa14ea" },
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", kind: "aws", url: "https://www.credly.com/badges/e7a96d8a-edbc-4cf1-8605-83f83f33a87f" },
  { name: "Professional Cloud Architect", issuer: "Google Cloud", kind: "google", url: "https://www.credly.com/badges/8468b37b-9f3e-4661-bcd5-1eea6e446d1d" },
  { name: "Generative AI Leader", issuer: "Google Cloud", kind: "google", url: "https://www.credly.com/badges/432bb1ae-2fa1-40c9-8e8d-5c499e50c09a" },
  { name: "Gemini Deployment – Certified Partner Specialist", issuer: "Google Cloud", kind: "google", url: "https://www.credly.com/badges/d1121e6e-def9-4dd9-acdc-7004628291ad" },
  { name: "Build Search and Recommendations Applications with AI Applications", issuer: "Google Cloud · Skill Badge", kind: "google", url: "https://www.credly.com/badges/b6bc15a1-aac4-4c0b-83c0-4dec4defdc6d" },
  { name: "AWS Well-Architected Proficient", issuer: "Amazon Web Services", kind: "aws", url: "https://www.credly.com/badges/90f8d2ed-ecda-4fce-912d-8ad8aeff8e2b" },
  { name: "Microsoft Certified: Azure Fundamentals (AZ-900)", issuer: "Microsoft", kind: "microsoft", url: "https://learn.microsoft.com/api/credentials/share/en-us/TanmoySi-5199/FD2C2613BA5ABE31?sharingId=20A1D04B2B26F1AE" }
];
const credentialArtwork = {
  aws: '<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 4 108 31v58l-48 27L12 89V31Z" fill="#172b72" stroke="#4b9cff" stroke-width="5"/><text x="60" y="48" text-anchor="middle" fill="#fff" font-size="18" font-family="Arial" font-weight="700">aws</text><path d="M35 62h50" stroke="#fff" stroke-width="2"/><text x="60" y="81" text-anchor="middle" fill="#fff" font-size="12" font-family="Arial">CERTIFIED</text><path d="M35 96q25 12 50 0" fill="none" stroke="#ffad32" stroke-width="4"/></svg>',
  google: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="51" fill="#f4f6f8" stroke="#cbd3dc" stroke-width="2"/><circle cx="60" cy="60" r="39" fill="none" stroke="#4285f4" stroke-width="7"/><path d="M42 62a19 19 0 0 1 34-12" fill="none" stroke="#ea4335" stroke-width="9" stroke-linecap="round"/><path d="M76 50a19 19 0 0 1 0 24" fill="none" stroke="#4285f4" stroke-width="9" stroke-linecap="round"/><path d="M76 74H49" fill="none" stroke="#34a853" stroke-width="9" stroke-linecap="round"/><path d="M49 74a19 19 0 0 1-7-25" fill="none" stroke="#fbbc04" stroke-width="9" stroke-linecap="round"/><text x="60" y="105" text-anchor="middle" fill="#5d6670" font-size="7" font-family="Arial">GOOGLE CLOUD</text></svg>',
  microsoft: '<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 5 105 23v37c0 28-20 46-45 55C35 106 15 88 15 60V23Z" fill="#123e73" stroke="#7ebcff" stroke-width="4"/><rect x="34" y="33" width="22" height="22" fill="#f35325"/><rect x="59" y="33" width="22" height="22" fill="#81bc06"/><rect x="34" y="58" width="22" height="22" fill="#05a6f0"/><rect x="59" y="58" width="22" height="22" fill="#ffba08"/><text x="60" y="96" text-anchor="middle" fill="#fff" font-size="9" font-family="Arial" font-weight="700">AZURE</text></svg>'
};
const credentialTrack = document.getElementById("credential-track");
const credentialStatus = document.getElementById("credential-status");
if (credentialTrack && credentialStatus) {
  credentialTrack.replaceChildren();
  MANUAL_CREDENTIALS.forEach((credential, index) => {
    const card = document.createElement("a");
    card.className = "credential-card";
    card.href = credential.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.setAttribute("aria-label", `Open ${credential.name} issued by ${credential.issuer}`);
    const icon = document.createElement("div");
    icon.className = "credential-badge-placeholder";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = credentialArtwork[credential.kind];
    const details = document.createElement("div");
    details.className = "credential-details";
    const name = document.createElement("h3");
    name.textContent = credential.name;
    const issuer = document.createElement("p");
    issuer.textContent = credential.issuer;
    const verify = document.createElement("span");
    verify.className = "credential-verify";
    verify.textContent = credential.kind === "microsoft" ? "VIEW CREDENTIAL ↗" : "VERIFY ON CREDLY ↗";
    details.append(name, issuer, verify);
    card.append(icon, details);
    credentialTrack.append(card);
  });
  credentialStatus.textContent = `${MANUAL_CREDENTIALS.length} MANUALLY ADDED CREDENTIALS`;
}


// Keep the Kubernetes troubleshooting accordion exclusive: only one case open at a time.
const kubePlaybook = document.getElementById("kube-playbook-list");
if (kubePlaybook) {
  kubePlaybook.addEventListener("toggle", event => {
    const opened = event.target;
    if (!(opened instanceof HTMLDetailsElement) || !opened.open) return;
    kubePlaybook.querySelectorAll("details.playbook-item").forEach(item => {
      if (item !== opened) item.open = false;
    });
  }, true);
}
