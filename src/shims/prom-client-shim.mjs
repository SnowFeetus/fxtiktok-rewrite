// Shim for 'prom-client' when running in Cloudflare Workers.
// This file is aliased to the 'prom-client' package during Worker builds so
// the Node-only metrics client (which requires 'v8', 'perf_hooks', etc.) is not
// bundled into the Worker. Metrics are a no-op on Workers; METRICS_ENABLED is
// only ever 'true' on the Bun/Docker deployment.

export class Counter {
  inc() {}
  reset() {}
}

export class Histogram {
  observe() {}
  startTimer() {
    return () => 0
  }
  reset() {}
}

export class Gauge {
  set() {}
  inc() {}
  dec() {}
  reset() {}
}

export class Summary {
  observe() {}
  reset() {}
}

export class Registry {
  contentType = 'text/plain; version=0.0.4; charset=utf-8'

  registerMetric() {}
  clear() {}
  resetMetrics() {}

  async metrics() {
    return ''
  }
}

export const register = new Registry()
export function collectDefaultMetrics() {}

export default { Counter, Histogram, Gauge, Summary, Registry, register, collectDefaultMetrics }
