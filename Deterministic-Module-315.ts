// DCM-315 — Deterministic Cache Manager
// Beast System 3.0 — Sovereign Autonomous Governance Engine

export class DeterministicModule315 {
  private cache: Record<string, any> = {};
  private order: string[] = [];
  private maxSize = 50;

  // Deterministic set
  set(key: string, value: any): void {
    const normalized = this.normalize(value);
    this.cache[key] = normalized;

    if (!this.order.includes(key)) {
      this.order.push(key);
      this.order.sort();
    }

    this.evictIfNeeded();
  }

  // Deterministic get
  get(key: string): any {
    return this.cache[key] ?? null;
  }

  // Deterministic eviction
  private evictIfNeeded(): void {
    while (this.order.length > this.maxSize) {
      const oldest = this.order.shift()!;
      delete this.cache[oldest];
    }
  }

  // Stable normalization
  private normalize(obj: any): any {
    if (obj === null || typeof obj !== "object") return obj;
    if (Array.isArray(obj)) return obj.slice().sort();
    const keys = Object.keys(obj).sort();
    const out: Record<string, any> = {};
    for (const k of keys) out[k] = this.normalize(obj[k]);
    return out;
  }

  // Deterministic snapshot
  snapshot(): Record<string, any> {
    const out: Record<string, any> = {};
    for (const key of this.order) out[key] = this.cache[key];
    return out;
  }
}
