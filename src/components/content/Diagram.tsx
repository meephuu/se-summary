import { useId } from 'react'

/**
 * Small box-and-arrow diagrams written straight in MDX (model answers for "draw it" questions,
 * control-flow graphs, deployment diagrams …). Colours come from the theme, so they follow the
 * chapter accent.
 *
 *   <Diagram width={520} height={200}
 *     nodes={[{ id: 'a', x: 80, y: 100, label: 'Client' }, { id: 'b', x: 400, y: 100, label: 'Server' }]}
 *     edges={[{ from: 'a', to: 'b', label: 'HTTPS' }]} />
 *
 * x, y = centre of the node. Use "\n" in a label for a new line.
 */

type Shape = 'box' | 'round' | 'circle' | 'node3d' | 'note' | 'pill'

export interface DNode {
  id: string
  x: number
  y: number
  label: string
  /** smaller grey line under the label, e.g. «device» or a port */
  sub?: string
  w?: number
  h?: number
  shape?: Shape
  /** 'accent' fills with the chapter colour, 'muted' is grey, 'ok' green, 'bad' warm */
  tone?: 'accent' | 'muted' | 'ok' | 'bad' | 'plain'
}
export interface DEdge {
  from: string
  to: string
  label?: string
  dashed?: boolean
  /** arrow heads: 'end' (default), 'both', 'none' */
  arrow?: 'end' | 'both' | 'none'
  /** bend the line sideways by this many px (positive = to the left of the direction of travel) */
  curve?: number
  /** move the label along the normal (px) */
  labelOffset?: number
}
export interface DGroup {
  x: number
  y: number
  w: number
  h: number
  label?: string
  dashed?: boolean
}

interface Props {
  width: number
  height: number
  nodes: DNode[]
  edges?: DEdge[]
  groups?: DGroup[]
  caption?: string
  /** max rendered width in px (the SVG scales down on phones) */
  maxWidth?: number
}

const DEFAULT = { w: 120, h: 46 }

function size(n: DNode) {
  if (n.shape === 'circle') {
    const r = (n.w ?? 34) / 2
    return { w: r * 2, h: r * 2 }
  }
  return { w: n.w ?? DEFAULT.w, h: n.h ?? (n.sub ? 54 : DEFAULT.h) }
}

/** point where the segment centre→(tx,ty) leaves the node outline */
function exitPoint(n: DNode, tx: number, ty: number) {
  const { w, h } = size(n)
  const dx = tx - n.x
  const dy = ty - n.y
  if (dx === 0 && dy === 0) return { x: n.x, y: n.y }
  if (n.shape === 'circle') {
    const r = w / 2
    const d = Math.hypot(dx, dy)
    return { x: n.x + (dx / d) * r, y: n.y + (dy / d) * r }
  }
  const sx = dx === 0 ? Infinity : w / 2 / Math.abs(dx)
  const sy = dy === 0 ? Infinity : h / 2 / Math.abs(dy)
  const s = Math.min(sx, sy)
  return { x: n.x + dx * s, y: n.y + dy * s }
}

const fill = (tone: DNode['tone']) =>
  tone === 'accent'
    ? 'var(--accent-soft)'
    : tone === 'muted'
      ? 'var(--surface-2)'
      : tone === 'ok'
        ? 'var(--ex-soft)'
        : tone === 'bad'
          ? 'var(--warn-soft)'
          : 'var(--surface)'
const stroke = (tone: DNode['tone']) =>
  tone === 'ok' ? 'var(--ex)' : tone === 'bad' ? 'var(--warn)' : tone === 'muted' ? 'var(--border)' : 'var(--accent)'

function NodeShape({ n }: { n: DNode }) {
  const { w, h } = size(n)
  const x = n.x - w / 2
  const y = n.y - h / 2
  const f = fill(n.tone)
  const s = stroke(n.tone)
  const lines = n.label.split('\n')
  const lh = 15
  const total = lines.length + (n.sub ? 1 : 0)
  const top = n.y - ((total - 1) * lh) / 2

  let shape
  switch (n.shape) {
    case 'circle':
      shape = <circle cx={n.x} cy={n.y} r={w / 2} fill={f} stroke={s} strokeWidth={1.6} />
      break
    case 'node3d': {
      const d = 8
      shape = (
        <g>
          <path d={`M${x} ${y} l${d} ${-d} h${w} v${h} l${-d} ${d}`} fill="var(--surface-2)" stroke={s} strokeWidth={1.4} />
          <path d={`M${x + w} ${y} l${d} ${-d}`} stroke={s} strokeWidth={1.4} />
          <rect x={x} y={y} width={w} height={h} fill={f} stroke={s} strokeWidth={1.6} />
        </g>
      )
      break
    }
    case 'note':
      shape = (
        <path
          d={`M${x} ${y} h${w - 10} l10 10 v${h - 10} h${-w} z`}
          fill="var(--surface-2)"
          stroke="var(--muted)"
          strokeWidth={1.2}
        />
      )
      break
    default:
      shape = (
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx={n.shape === 'pill' ? h / 2 : n.shape === 'round' ? 10 : 4}
          fill={f}
          stroke={s}
          strokeWidth={1.6}
        />
      )
  }
  return (
    <g>
      {shape}
      {n.sub && (
        <text x={n.x} y={top} textAnchor="middle" dominantBaseline="middle" fontSize={11} fill="var(--muted)">
          {n.sub}
        </text>
      )}
      {lines.map((t, i) => (
        <text
          key={i}
          x={n.x}
          y={top + (i + (n.sub ? 1 : 0)) * lh}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={n.shape === 'circle' ? 14 : 13}
          fontWeight={n.shape === 'circle' ? 600 : 500}
          fill="var(--text)"
        >
          {t}
        </text>
      ))}
    </g>
  )
}

export function Diagram({ width, height, nodes, edges = [], groups = [], caption, maxWidth }: Props) {
  const uid = useId().replace(/:/g, '')
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))
  return (
    <figure className="diagram" style={{ maxWidth: maxWidth ?? width }}>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" role="img" aria-label={caption ?? 'diagram'}>
        <defs>
          <marker id={`ah-${uid}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--muted)" />
          </marker>
        </defs>
        {groups.map((g, i) => (
          <g key={i}>
            <rect
              x={g.x}
              y={g.y}
              width={g.w}
              height={g.h}
              rx={8}
              fill="color-mix(in srgb, var(--accent) 5%, transparent)"
              stroke="var(--border)"
              strokeWidth={1.4}
              strokeDasharray={g.dashed ? '6 5' : undefined}
            />
            {g.label && (
              <text x={g.x + 10} y={g.y + 16} fontSize={11.5} fontWeight={600} fill="var(--muted)">
                {g.label}
              </text>
            )}
          </g>
        ))}
        {edges.map((e, i) => {
          const a = byId[e.from]
          const b = byId[e.to]
          if (!a || !b) return null
          const c = e.curve ?? 0
          // control point for a quadratic curve
          const mx = (a.x + b.x) / 2
          const my = (a.y + b.y) / 2
          const len = Math.hypot(b.x - a.x, b.y - a.y) || 1
          const nx = -(b.y - a.y) / len
          const ny = (b.x - a.x) / len
          const cx = mx + nx * c * 2
          const cy = my + ny * c * 2
          const p1 = exitPoint(a, c ? cx : b.x, c ? cy : b.y)
          const p2 = exitPoint(b, c ? cx : a.x, c ? cy : a.y)
          const d = c ? `M${p1.x} ${p1.y} Q${cx} ${cy} ${p2.x} ${p2.y}` : `M${p1.x} ${p1.y} L${p2.x} ${p2.y}`
          const arrow = e.arrow ?? 'end'
          const lo = e.labelOffset ?? 10
          const lx = (c ? mx + nx * c : mx) + nx * lo
          const ly = (c ? my + ny * c : my) + ny * lo
          return (
            <g key={i}>
              <path
                d={d}
                fill="none"
                stroke="var(--muted)"
                strokeWidth={1.5}
                strokeDasharray={e.dashed ? '5 4' : undefined}
                markerEnd={arrow !== 'none' ? `url(#ah-${uid})` : undefined}
                markerStart={arrow === 'both' ? `url(#ah-${uid})` : undefined}
              />
              {e.label && (
                <text
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={11.5}
                  fill="var(--accent)"
                  fontWeight={600}
                  paintOrder="stroke"
                  stroke="var(--surface)"
                  strokeWidth={4}
                >
                  {e.label}
                </text>
              )}
            </g>
          )
        })}
        {nodes.map((n) => (
          <NodeShape key={n.id} n={n} />
        ))}
      </svg>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
