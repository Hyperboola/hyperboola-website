// A hyperbolic fly-by drawn to scale: the planet sits at the focus,
// the dashed line is the path of something fast enough not to be caught.
const A = 34
const B = 52
const C = Math.sqrt(A * A + B * B)

function hyperbolaPath(): string {
  const pts: string[] = []
  for (let t = -1.85; t <= 1.851; t += 0.05) {
    const x = -A * Math.cosh(t) // left branch, opening to the left
    const y = B * Math.sinh(t)
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`)
  }
  return `M${pts.join(' L')}`
}

const PATH = hyperbolaPath()

export default function HyperbolaDiagram({ className = '' }: { className?: string }) {
  const r = 17
  return (
    <svg viewBox="-150 -170 200 340" className={className} aria-hidden="true">
      <circle cx={-C} cy={0} r={r + 30} fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
      <image href="/oorbit/planet-blue.webp" x={-C - r} y={-r} width={r * 2} height={r * 2} />
      <path d={PATH} fill="none" stroke="#D0BCFF" strokeWidth="1.5" strokeDasharray="4 6" strokeLinecap="round" />
      <circle cx={(-A * Math.cosh(1.85)).toFixed(2)} cy={(B * Math.sinh(-1.85)).toFixed(2)} r="3.5" fill="#F5F3FF" />
    </svg>
  )
}
