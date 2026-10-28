// Fine-line architecture drawings for the two projects. Colours come from
// the theme tokens so they follow light and dark mode.
const ink = 'var(--color-ink)'
const muted = 'var(--color-muted)'
const line = 'var(--color-line)'
const brass = 'var(--color-brass)'
const t = { fontFamily: 'var(--font-sans)', fontSize: 14, fill: ink }
const small = { fontFamily: 'var(--font-sans)', fontSize: 12, fill: muted }

function Box({ x, y, w, h, label, sub, accent }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill="var(--color-paper)" stroke={accent ? brass : ink} strokeWidth="1" />
      <text x={x + w / 2} y={y + h / 2 + (sub ? -3 : 4)} textAnchor="middle" style={t}>
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 13} textAnchor="middle" style={small}>
          {sub}
        </text>
      )}
    </g>
  )
}

const Arrow = ({ d, dashed, color = ink, m }) => (
  <path d={d} fill="none" stroke={color} strokeWidth="1" strokeDasharray={dashed ? '4 4' : undefined} markerEnd={`url(#${m})`} />
)

const Defs = ({ m }) => (
  <defs>
    <marker id={m} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 1 L9 5 L0 9" fill="none" stroke={ink} strokeWidth="1.2" />
    </marker>
  </defs>
)

export function VmDiagram() {
  return (
    <svg viewBox="0 0 420 300" role="img" aria-labelledby="vm-title" className="h-auto w-full">
      <title id="vm-title">
        Visitors reach NGINX through a network security group that allows only ports 80 and 443. NGINX forwards to
        the Docker container on an Azure Linux VM. SSH is restricted.
      </title>
      <Defs m="arrow-vm" />
      <text x="20" y="34" style={t}>Visitors</text>
      <Arrow m="arrow-vm" d="M84 30 H148" />
      <rect x="150" y="14" width="250" height="270" rx="4" fill="none" stroke={line} />
      <text x="164" y="36" style={small}>Azure Linux VM</text>
      {/* NSG gate */}
      <line x1="150" y1="50" x2="150" y2="10" stroke={brass} strokeWidth="2.5" />
      <text x="96" y="64" style={{ ...small, fill: brass }}>NSG: 80, 443</text>
      <Box x={196} y={70} w={160} h={52} label="NGINX" sub="TLS, reverse proxy" accent />
      <Arrow m="arrow-vm" d="M276 122 V160" />
      <rect x="186" y="164" width="180" height="96" rx="3" fill="none" stroke={ink} strokeDasharray="2 3" />
      <text x="198" y="182" style={small}>Docker</text>
      <Box x={216} y={194} w={120} h={46} label="Web app" />
      <Arrow m="arrow-vm" d="M20 250 H148" dashed color={muted} />
      <text x="20" y="240" style={small}>SSH, restricted</text>
    </svg>
  )
}

export function VnetDiagram() {
  return (
    <svg viewBox="0 0 420 300" role="img" aria-labelledby="vnet-title" className="h-auto w-full">
      <title id="vnet-title">
        An Azure VNet with a public subnet holding NGINX and a jump host, and a private subnet holding the app VMs.
        The internet reaches only NGINX; the private VMs are reachable only through the jump host.
      </title>
      <Defs m="arrow-vnet" />
      <text x="82" y="30" style={t}>Internet</text>
      <rect x="10" y="48" width="400" height="240" rx="4" fill="none" stroke={line} />
      <text x="22" y="68" style={small}>Azure VNet</text>
      {/* public subnet */}
      <rect x="26" y="80" width="170" height="190" rx="3" fill="none" stroke={brass} />
      <text x="38" y="98" style={{ ...small, fill: brass }}>Public subnet</text>
      <Box x={46} y={112} w={130} h={46} label="NGINX" accent />
      <Box x={46} y={196} w={130} h={46} label="Jump host" />
      <Arrow m="arrow-vnet" d="M110 36 V108" />
      {/* private subnet */}
      <rect x="222" y="80" width="172" height="190" rx="3" fill="none" stroke={ink} />
      <text x="234" y="98" style={small}>Private subnet, no public IPs</text>
      <Box x={244} y={128} w={128} h={40} label="App VM" />
      <Box x={244} y={184} w={128} h={40} label="App VM" />
      <Arrow m="arrow-vnet" d="M176 219 H240" dashed />
      <text x="182" y="238" style={small}>SSH</text>
      {/* blocked */}
      <path d="M300 36 V70" stroke={muted} strokeDasharray="3 3" />
      <path d="M293 56 l14 14 M307 56 l-14 14" stroke={brass} strokeWidth="1.4" />
      <text x="316" y="30" style={small}>No inbound</text>
    </svg>
  )
}
