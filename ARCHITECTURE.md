# Proposed architecture

```mermaid
flowchart TD
 U[Browser] --> W[Next.js]
 W --> E[Pure cost engine]
 W --> C[Model catalog]
 W --> P[PostgreSQL]
 W --> R[Redis]
 W --> L[LLM intake]
 W --> M[Email]
```

Modular monolith in a pnpm Turborepo. Shared validators define contracts. Reports are immutable JSONB snapshots with decimal summaries; leads are separate relational rows. Public reports exclude personal data. AI intake is optional, validated and reviewed before calculation. Reserve worst-case AI cost atomically before each call, with a $5 daily cap. Manual calculation is deterministic. Provider discount compatibility must be verified; committed capacity is a separate list-price scenario.

At 10,000 reports/day, average traffic is about 0.116 reports/second; use pooled database connections, caching and distributed limits. Actual latency and capacity remain untested.
