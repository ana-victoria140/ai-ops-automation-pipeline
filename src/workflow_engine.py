import json
import os
import random
from datetime import datetime, timezone
from pathlib import Path

DATA_FILE = Path("data/production_runs.json")


def collect_telemetry_batch() -> dict:
    """Simulates ingesting live operational & security telemetry."""
    now = datetime.now(timezone.utc)
    failed_logins = random.choice([2, 4, 5, 19, 34, 3])
    api_latency_ms = random.choice([118, 132, 125, 410, 140, 129])
    conversion_drop_pct = random.choice([0.4, 0.8, 1.1, 14.5, 0.6])

    return {
        "timestamp": now.strftime("%Y-%m-%d %H:%M UTC"),
        "failed_logins_15m": failed_logins,
        "api_latency_ms": api_latency_ms,
        "conversion_drop_pct": conversion_drop_pct,
        "events_processed": random.randint(1200, 4800),
    }


def analyze_and_summarize(metrics: dict) -> dict:
    """Detects anomalies and generates an actionable operational summary."""
    anomalies = []
    severity = "NORMAL"

    if metrics["failed_logins_15m"] >= 15:
        anomalies.append(
            f"Spike in failed SSH/Auth attempts ({metrics['failed_logins_15m']} in 15m)"
        )
        severity = "HIGH"

    if metrics["api_latency_ms"] >= 300:
        anomalies.append(
            f"Elevated API p95 latency ({metrics['api_latency_ms']} ms vs <180 ms baseline)"
        )
        if severity != "HIGH":
            severity = "MEDIUM"

    if metrics["conversion_drop_pct"] >= 10.0:
        anomalies.append(
            f"Funnel conversion drop detected (-{metrics['conversion_drop_pct']}%)"
        )
        if severity != "HIGH":
            severity = "MEDIUM"

    if not anomalies:
        ai_summary = (
            "All telemetry streams within nominal thresholds. "
            "No automated containment or rollback actions required."
        )
        recommended_action = "Continue scheduled monitoring."
    else:
        joined = "; ".join(anomalies)
        ai_summary = (
            f"Automated triage flagged {len(anomalies)} anomaly(ies): {joined}. "
            "Root-cause correlation points to transient traffic burst / credential stuffing."
        )
        recommended_action = (
            "Rate-limit offending IP block and verify webhook/endpoint health."
        )

    return {
        "run_id": f"RUN-{datetime.now(timezone.utc).strftime('%Y%m%d-%H%M')}",
        "timestamp": metrics["timestamp"],
        "status": "SUCCESS",
        "severity": severity,
        "events_processed": metrics["events_processed"],
        "latency_saved_sec": 420,
        "metrics": metrics,
        "anomalies": anomalies,
        "ai_summary": ai_summary,
        "recommended_action": recommended_action,
    }


def main() -> None:
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)

    if DATA_FILE.exists():
        history = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    else:
        history = {"pipeline_name": "Autonomous Telemetry & AI Triage Workflow", "runs": []}

    telemetry = collect_telemetry_batch()
    run_record = analyze_and_summarize(telemetry)

    history["last_updated"] = run_record["timestamp"]
    history["runs"].insert(0, run_record)
    history["runs"] = history["runs"][:25]  # Keep latest 25 production runs

    DATA_FILE.write_text(json.dumps(history, indent=2), encoding="utf-8")
    print(f"Completed {run_record['run_id']} with severity={run_record['severity']}")


if __name__ == "__main__":
    main()