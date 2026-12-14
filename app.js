let allRuns = [];
let currentFilter = "ALL";

function evaluateTelemetry(failedLogins, latencyMs, dropPct) {
  const anomalies = [];
  let severity = "NORMAL";

  if (failedLogins >= 15) {
    anomalies.push(`Spike in failed SSH/Auth attempts (${failedLogins} in 15m)`);
    severity = "HIGH";
  }
  if (latencyMs >= 300) {
    anomalies.push(`Elevated API p95 latency (${latencyMs} ms vs <180 ms baseline)`);
    if (severity !== "HIGH") severity = "MEDIUM";
  }
  if (dropPct >= 10.0) {
    anomalies.push(`Funnel conversion drop detected (-${dropPct}%)`);
    if (severity !== "HIGH") severity = "MEDIUM";
  }

  const aiSummary =
    anomalies.length === 0
      ? "All telemetry streams within nominal thresholds. No automated containment or rollback actions required."
      : `Automated triage flagged ${anomalies.length} anomaly(ies): ${anomalies.join("; ")}. Root-cause correlation points to transient traffic burst / credential stuffing.`;

  const recommendedAction =
    anomalies.length === 0
      ? "Continue scheduled monitoring."
      : "Rate-limit offending IP block and verify webhook/endpoint health.";

  return { severity, anomalies, aiSummary, recommendedAction };
}

function renderKPIs(runs) {
  const totalRuns = runs.length;
  const totalEvents = runs.reduce((acc, r) => acc + (r.events_processed || 0), 0);
  const totalAnomalies = runs.reduce((acc, r) => acc + (r.anomalies ? r.anomalies.length : 0), 0);
  const minutesSaved = Math.round(
    runs.reduce((acc, r) => acc + (r.latency_saved_sec || 0), 0) / 60
  );

  document.getElementById("kpi-runs").textContent = totalRuns;
  document.getElementById("kpi-events").textContent = totalEvents.toLocaleString();
  document.getElementById("kpi-anomalies").textContent = totalAnomalies;
  document.getElementById("kpi-saved").textContent = `${minutesSaved} min`;
}

function renderRuns() {
  const container = document.getElementById("runs-container");
  const filtered =
    currentFilter === "ALL"
      ? allRuns
      : allRuns.filter((run) => run.severity === currentFilter);

  if (filtered.length === 0) {
    container.innerHTML = `<div class="run-card">No production runs match severity <strong>${currentFilter}</strong>.</div>`;
    return;
  }

  container.innerHTML = filtered
    .map(
      (run) => `
      <article class="run-card">
        <div class="run-top">
          <div>
            <strong>${run.run_id}</strong> • <span style="color: var(--muted)">${run.timestamp}</span>
          </div>
          <span class="pill pill-${run.severity}">${run.severity}</span>
        </div>
        <div class="metrics-inline">
          <span>Events: <strong>${run.events_processed}</strong></span>
          <span>Failed Logins (15m): <strong>${run.metrics.failed_logins_15m}</strong></span>
          <span>API p95: <strong>${run.metrics.api_latency_ms} ms</strong></span>
          <span>Conversion Δ: <strong>-${run.metrics.conversion_drop_pct}%</strong></span>
        </div>
        <p>${run.ai_summary}</p>
        <p class="action-line">Recommended Action: ${run.recommended_action}</p>
      </article>
    `
    )
    .join("");
}

async function loadProductionData() {
  try {
    const response = await fetch("data/production_runs.json", { cache: "no-store" });
    const data = await response.json();
    allRuns = data.runs || [];
    document.getElementById("last-updated").textContent =
      `Last automated production sync: ${data.last_updated || "N/A"}`;
    renderKPIs(allRuns);
    renderRuns();
  } catch (error) {
    document.getElementById("last-updated").textContent =
      "Unable to load data/production_runs.json.";
  }
}

document.getElementById("sim-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const logins = Number(document.getElementById("in-logins").value);
  const latency = Number(document.getElementById("in-latency").value);
  const drop = Number(document.getElementById("in-drop").value);

  const result = evaluateTelemetry(logins, latency, drop);
  const output = document.getElementById("sim-output");
  output.classList.remove("hidden");
  output.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
      <strong>Simulated Triage Output</strong>
      <span class="pill pill-${result.severity}">${result.severity}</span>
    </div>
    <p>${result.aiSummary}</p>
    <p class="action-line">Recommended Action: ${result.recommendedAction}</p>
  `;
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderRuns();
  });
});

loadProductionData();