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

const NODE_DETAILS = {
  "worker-01": ["WORKER NODE 01 · SELECTED", "Workload: web-app · Pods: 3 · Sample state: Running"],
  "worker-02": ["WORKER NODE 02 · SELECTED", "Workload: api · Pods: 3 · Sample state: Running"],
  "worker-03": ["WORKER NODE 03 · SELECTED", "Workload: worker · Pods: 3 · Sample state: Running"]
};
document.querySelectorAll(".ops-node").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".ops-node").forEach(node => {
      const selected = node === button;
      node.classList.toggle("selected", selected);
      node.setAttribute("aria-pressed", String(selected));
    });
    const detail = NODE_DETAILS[button.dataset.node];
    const inspector = document.getElementById("node-inspector");
    if (inspector && detail) inspector.innerHTML = `<b>${detail[0]}</b><span>${detail[1]}</span><small>Illustrative node details; no Kubernetes API is connected.</small>`;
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


// Credential vault: manually maintained links; no network request or automatic sync.
const MANUAL_CREDENTIALS = [
  { name: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services", vendor: "aws", url: "https://www.credly.com/badges/c704db25-c8dc-4ba1-b23b-8e7e95b20dc7" },
  { name: "Associate Cloud Engineer", issuer: "Google Cloud", vendor: "gcp", url: "https://www.credly.com/badges/80189be4-ed2e-423d-99f3-5f52a3aa14ea" },
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", vendor: "aws", url: "https://www.credly.com/badges/e7a96d8a-edbc-4cf1-8605-83f83f33a87f" },
  { name: "Professional Cloud Architect", issuer: "Google Cloud", vendor: "gcp", url: "https://www.credly.com/badges/8468b37b-9f3e-4661-bcd5-1eea6e446d1d" },
  { name: "Generative AI Leader", issuer: "Google Cloud", vendor: "gcp", url: "https://www.credly.com/badges/432bb1ae-2fa1-40c9-8e8d-5c499e50c09a" },
  { name: "Gemini Deployment – Certified Partner Specialist", issuer: "Google Cloud", vendor: "gcp", url: "https://www.credly.com/badges/d1121e6e-def9-4dd9-acdc-7004628291ad" },
  { name: "Build Search and Recommendations Applications with AI Applications", issuer: "Google Cloud · Skill Badge", vendor: "gcp", url: "https://www.credly.com/badges/b6bc15a1-aac4-4c0b-83c0-4dec4defdc6d" },
  { name: "AWS Well-Architected Proficient", issuer: "Amazon Web Services", vendor: "aws", url: "https://www.credly.com/badges/90f8d2ed-ecda-4fce-912d-8ad8aeff8e2b" },
  { name: "Microsoft Certified: Azure Fundamentals (AZ-900)", issuer: "Microsoft", vendor: "microsoft", url: "https://learn.microsoft.com/api/credentials/share/en-us/TanmoySi-5199/FD2C2613BA5ABE31?sharingId=20A1D04B2B26F1AE" }
];;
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
    icon.innerHTML = '<svg viewBox="0 0 100 100" role="presentation" focusable="false"><path d="M50 5 62 15 78 14 82 30 95 40 88 55 92 72 75 80 66 94 50 88 34 94 25 80 8 72 12 55 5 40 18 30 22 14 38 15Z" fill="#14220f" stroke="#78e342" stroke-width="2"/><circle cx="50" cy="46" r="23" fill="#0a1009" stroke="#a0f477" stroke-width="2"/><path d="m50 30 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2Z" fill="#78e342"/><path d="M38 69 34 91 50 82 66 91 62 69" fill="#29451f" stroke="#78e342" stroke-width="2"/></svg><span>' + String(index + 1).padStart(2, "0") + '</span>';
    const details = document.createElement("div");
    details.className = "credential-details";
    const name = document.createElement("h3");
    name.textContent = credential.name;
    const issuer = document.createElement("p");
    issuer.textContent = credential.issuer;
    const verify = document.createElement("span");
    verify.className = "credential-verify";
    verify.textContent = credential.issuer === "Microsoft" ? "VIEW CREDENTIAL ↗" : "VERIFY ON CREDLY ↗";
    details.append(name, issuer, verify);
    card.append(icon, details);
    credentialTrack.append(card);
  });
  credentialStatus.textContent = `${MANUAL_CREDENTIALS.length} MANUALLY ADDED CREDENTIALS`;
}
