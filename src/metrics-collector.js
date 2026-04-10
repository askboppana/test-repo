class MetricsCollector {
  constructor() { this.requests = 0; this.errors = 0; this.startTime = Date.now(); }
  recordRequest() { this.requests++; }
  recordError() { this.errors++; }
  getStats() {
    return {
      totalRequests: this.requests,
      totalErrors: this.errors,
      errorRate: this.requests > 0 ? (this.errors / this.requests * 100).toFixed(2) + '%' : '0%',
      uptimeMs: Date.now() - this.startTime
    };
  }
}
module.exports = MetricsCollector;
