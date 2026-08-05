# OBSERVABILITY.md — Observability, Telemetry & Health Monitoring

> **Production Observability & Monitoring Specification**

To monitor real-time system performance, background ingestion rates, and queue health, **letmecook** exposes structured metrics and health checks.

---

# Health Endpoints & Metrics Surface

## 1. System Health Status Endpoint
`GET /api/health`
```json
{
  "status": "ok",
  "version": "0.1.0",
  "database": "connected",
  "ollama": "reachable",
  "activeVault": "C:/Projects/letmecook/scratch/sample-vault"
}
```

## 2. Queue Depth & Processing Metrics Endpoint
`GET /api/vault/progress`
```json
{
  "totalFiles": 4200,
  "scannedFiles": 4200,
  "aiProcessedFiles": 4200,
  "failedFiles": [],
  "processingRate": 43.5,
  "estimatedRemainingSeconds": 0
}
```

## 3. Key Telemetry Metrics
- **Ingestion Throughput**: Scanned files / sec.
- **LLM Extraction Latency**: Milliseconds per note analysis.
- **FSRS Retention Index**: Aggregate memory retention across all scheduled cards.
