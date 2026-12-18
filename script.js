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
    cpu: [125,112,120,76,88,52,75,61,98,66,78,42,58,36,51,30],
    memory: [145,137,140,126,132,112,119,106,121,100,110,91,102,82,93,75]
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
    cpu: [130,115,92,75,58,48,38,28,20,14,10,8,6,5,4,3],
    memory: [150,142,130,118,105,92,80,68,58,48,40,32,25,20,15,12]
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
    cpu: [125,120,122,118,126,120,124,116,122,118,125,120,123,117,121,115],
    memory: [145,142,140,138,136,134,132,130,128,126,124,122,120,118,116,114]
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
  if (cpuLine) cpuLine.setAttribute("points", makePolyline(data.cpu));
  if (memoryLine) memoryLine.setAttribute("points", makePolyline(data.memory));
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

const periodSelect = document.getElementById("ops-period");
if (periodSelect) {
  periodSelect.addEventListener("change", () => {
    const labels = { "1h": "LAST 1 HOUR", "6h": "LAST 6 HOURS", "24h": "LAST 24 HOURS" };
    const label = labels[periodSelect.value];
    const windowLabel = document.getElementById("ops-window");
    const chartPeriod = document.getElementById("chart-period");
    if (windowLabel) windowLabel.textContent = "TIME WINDOW: " + label;
    if (chartPeriod) chartPeriod.textContent = label;
  });
}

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
