/**
 * Illustrative architecture sketches built only from what each project's
 * description and highlights state. Lines carry animated "packets".
 */
const DIAGRAMS = {
  treasury: {
    nodes: [
      { x: 20, y: 40, w: 160, t: "Bank statements", s: "SWIFT · MT940" },
      { x: 220, y: 40, w: 160, t: "Ingestion", s: "automated, at scale" },
      { x: 420, y: 40, w: 160, t: "MT940 parser", s: "normalization engine" },
      { x: 20, y: 330, w: 160, t: "Reconciliation", s: "spring boot service" },
      { x: 220, y: 330, w: 160, t: "Audit log", s: "compliance · trace" },
      { x: 420, y: 330, w: 160, t: "PostgreSQL", s: "ledger store" },
    ],
    topic: { x: 20, y: 185, w: 560, t: "kafka · topic", s: "recon.events" },
    edges: [
      "M180 72 H220",
      "M380 72 H420",
      "M500 104 V185",
      "M100 255 V330",
      "M300 255 V330",
      "M380 362 H420",
      "M100 394 V420 H500 V394",
    ],
    tags: [{ x: 420, y: 16, t: "JWT · RBAC secured" }],
  },
  dms: {
    nodes: [
      { x: 20, y: 30, w: 250, t: "SFA app", s: "sales reps in the field" },
      { x: 330, y: 30, w: 250, t: "Distributors", s: "enterprise partners" },
      { x: 30, y: 175, w: 160, t: "Order lifecycle", s: "microservice" },
      { x: 220, y: 175, w: 160, t: "Rep tracking", s: "microservice" },
      { x: 410, y: 175, w: 160, t: "Distributor flows", s: "microservice" },
      { x: 410, y: 340, w: 170, t: "Enterprise modules", s: "synchronized" },
    ],
    topic: { x: 20, y: 340, w: 340, t: "ETL · spring batch", s: "transform & sync" },
    boundary: { x: 15, y: 150, w: 570, h: 120, t: "spring boot microservices · docker" },
    edges: [
      "M145 94 V175",
      "M145 94 V130 H300 V175",
      "M455 94 V175",
      "M110 239 V340",
      "M300 239 V340",
      "M490 239 V340",
      "M360 372 H410",
    ],
    tags: [{ x: 20, y: 300, t: "REST APIs" }],
  },
};

export default function ProjectDiagram({ id }) {
  const d = DIAGRAMS[id];
  if (!d) return null;
  const cells = Array.from({ length: Math.floor((d.topic.w - 150) / 22) });

  return (
    <svg className="dg" viewBox="0 0 600 440" role="img" aria-label="Illustrative architecture diagram">
      {d.boundary && (
        <g className="dg__boundary">
          <rect x={d.boundary.x} y={d.boundary.y} width={d.boundary.w} height={d.boundary.h} pathLength="1" />
          <text x={d.boundary.x + 10} y={d.boundary.y - 8}>
            {d.boundary.t}
          </text>
        </g>
      )}

      {d.edges.map((path, i) => (
        <g key={path} className="dg__edge" style={{ "--i": i }}>
          <path className="dg__line" d={path} pathLength="1" />
          <path className="dg__flow" d={path} />
        </g>
      ))}

      <g className="dg__topic" style={{ "--i": 2 }}>
        <rect x={d.topic.x} y={d.topic.y} width={d.topic.w} height="70" pathLength="1" />
        <text className="dg__t" x={d.topic.x + 14} y={d.topic.y + 30}>
          {d.topic.t}
        </text>
        <text className="dg__s" x={d.topic.x + 14} y={d.topic.y + 48}>
          {d.topic.s}
        </text>
        {cells.map((_, i) => (
          <rect
            key={i}
            className="dg__cell"
            x={d.topic.x + 140 + i * 22}
            y={d.topic.y + 20}
            width="16"
            height="30"
            style={{ "--c": i }}
          />
        ))}
      </g>

      {d.nodes.map((n, i) => (
        <g key={n.t} className="dg__node" style={{ "--i": i }}>
          <rect x={n.x} y={n.y} width={n.w} height="64" pathLength="1" />
          <text className="dg__t" x={n.x + 12} y={n.y + 28}>
            {n.t}
          </text>
          <text className="dg__s" x={n.x + 12} y={n.y + 46}>
            {n.s}
          </text>
        </g>
      ))}

      {d.tags.map((t) => (
        <text key={t.t} className="dg__tag" x={t.x} y={t.y}>
          ✶ {t.t}
        </text>
      ))}
    </svg>
  );
}
