// Prashanth Gowda G R — portfolio interactions. No trackers, no dependencies.
(function () {
  "use strict";

  // Live Bengaluru clock in the top bar
  var clock = document.getElementById("ist-clock");
  function tickClock() {
    if (!clock) return;
    try {
      clock.textContent = new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata"
      }).format(new Date()).toUpperCase();
    } catch (e) { /* leave placeholder */ }
  }
  tickClock();
  setInterval(tickClock, 30000);

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Systems layers
  var layers = {
    platform: {
      title: "The ground everything stands on",
      body: "AWS infrastructure for large-scale data-engineering workloads, and the Kubernetes clusters on top of it. I have migrated a full application and its databases from one EKS cluster to another with a zero-downtime cutover, and designed the disaster-recovery failover environment behind it.",
      list: [
        "EKS and AKS clusters, Helm deployments, Vault secrets",
        "Terraform and HCP Terraform across multiple environments and accounts",
        "EC2, EMR, RDS, S3, ALB and Auto Scaling for data workloads",
        "Cross-account S3 setups and Snowflake-to-S3 storage integrations"
      ],
      tools: "AWS · EKS · AKS · Helm · Terraform · HCP Terraform · Vault · Docker"
    },
    delivery: {
      title: "Shipping without the drama",
      body: "Pipelines that make releases predictable: build, test and deploy the same way in every environment, with approvals where production needs them. I led GitLab's move from self-hosted to SaaS for 200+ developers and automated deployments until they took 30% less time.",
      list: [
        "GitLab CI/CD, GitHub Actions, Harness and Jenkins pipelines",
        "Argo CD and Ansible for zero-downtime Kubernetes releases",
        "IAM change pipelines: auditable, approval-based, no console access needed",
        "Data-flow deployments from multiple sources into Snowflake"
      ],
      tools: "GitLab CI/CD · GitHub Actions · Harness · Jenkins · Argo CD · Ansible AWX"
    },
    data: {
      title: "Pipes that carry the business",
      body: "The data platform layer: streaming, orchestration and ingestion in production. Consumer lag at 2 a.m., a NiFi flow that stopped, an Airflow executor misbehaving — this is the layer where I spend a good part of my current role.",
      list: [
        "Kafka across self-managed clusters and Confluent Cloud: lag, offsets, broker patching, certificates",
        "Airflow on Astronomer (EKS) orchestrating EMR Spark jobs, upgrades via Docker images",
        "Cloudera NiFi flows, SFTP ingestion, Salesforce integrations, LDAP user migration",
        "Snowflake administration, Qlik and HVR replication at 99.9% accuracy"
      ],
      tools: "Kafka · Confluent Cloud · Airflow · Astronomer · NiFi · EMR/Spark · Snowflake"
    },
    reliability: {
      title: "Knowing before the users do",
      body: "Observability and the unglamorous work that prevents incidents: centralised logging, alarms that mean something, patching on schedule, certificates renewed before they expire. 99.9% uptime is mostly this layer, done consistently.",
      list: [
        "CloudWatch Container Insights, Logs Insights, metric filters and alarms on EKS",
        "Prometheus, Grafana, ELK/Kibana, New Relic and Dynatrace in production",
        "Monthly patching of 500+ Linux servers via Tanium, prod and non-prod",
        "SSL lifecycle automation — 50+ applications, 20% latency cut via NGINX tuning"
      ],
      tools: "CloudWatch · Prometheus · Grafana · ELK · New Relic · Dynatrace · Tanium · NGINX"
    }
  };

  var tabs = Array.prototype.slice.call(document.querySelectorAll(".systems-tabs [role='tab']"));
  var panel = document.getElementById("panel-systems");
  var title = document.getElementById("layer-title");
  var body = document.getElementById("layer-body");
  var list = document.getElementById("layer-list");
  var tools = document.getElementById("layer-tools");

  function selectLayer(tab, focus) {
    var data = layers[tab.getAttribute("data-layer")];
    if (!data) return;
    tabs.forEach(function (t) {
      var active = t === tab;
      t.setAttribute("aria-selected", active ? "true" : "false");
      t.tabIndex = active ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", tab.id);
    title.textContent = data.title;
    body.textContent = data.body;
    list.innerHTML = "";
    data.list.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
    tools.textContent = data.tools;
    panel.classList.remove("swap");
    void panel.offsetWidth; // restart the small fade
    panel.classList.add("swap");
    if (focus) tab.focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectLayer(tab, false); });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (next) { e.preventDefault(); selectLayer(next, true); }
    });
  });

  // Copy email buttons
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      function done() {
        var original = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(function () { btn.textContent = original; }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      }
    });
  });

  // Reveal on scroll (progressive enhancement; content is visible without JS
  // only if this runs — so add the class gate here, not in CSS alone)
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
    // Safety: never leave anything hidden
    setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.add("in"); });
    }, 2500);
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }
})();
