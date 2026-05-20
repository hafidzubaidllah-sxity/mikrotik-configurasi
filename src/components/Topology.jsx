import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { t } from '../theme'

export default function Topology() {
  return (
    <section id="topology" style={{ background: t.bg0, padding: t.sectionPad, borderBottom: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <SectionHeader label="Network Topology" title="Network Architecture" desc="Visual layout from ISP to end clients through the MikroTik gateway and switch." />

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: t.r2, padding: '32px', marginBottom: 20, overflowX: 'auto' }}>
          <div style={{ minWidth: 580 }}>
            <svg viewBox="0 0 740 140" style={{ width: '100%', height: 190 }}>
              <defs>
                <marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill="#52525b" />
                </marker>
              </defs>

              {/* Lines */}
              <line x1="112" y1="70" x2="215" y2="70" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="6 3" markerEnd="url(#arr)">
                <animate attributeName="stroke-dashoffset" from="18" to="0" dur="1.5s" repeatCount="indefinite" />
              </line>
              <text x="163" y="58" fill="#52525b" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono">WAN</text>

              <line x1="328" y1="70" x2="418" y2="70" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="6 3" markerEnd="url(#arr)">
                <animate attributeName="stroke-dashoffset" from="18" to="0" dur="1.2s" repeatCount="indefinite" />
              </line>
              <text x="373" y="58" fill="#52525b" fontSize="9" textAnchor="middle" fontFamily="JetBrains Mono">LAN</text>

              {[{x1:478,y1:62,x2:578,y2:28},{x1:478,y1:70,x2:578,y2:70},{x1:478,y1:78,x2:578,y2:112}].map((l,i)=>(
                <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="#3f3f46" strokeWidth="1.2" strokeDasharray="4 3" markerEnd="url(#arr)">
                  <animate attributeName="stroke-dashoffset" from="14" to="0" dur={`${1.1+i*0.15}s`} repeatCount="indefinite" />
                </line>
              ))}

              {/* ISP */}
              <circle cx="76" cy="70" r="32" fill="#27272a" stroke="#3f3f46" strokeWidth="1.5" />
              <text x="76" y="65" textAnchor="middle" fontSize="20">🌐</text>
              <text x="76" y="78" textAnchor="middle" fill="#a1a1aa" fontSize="8" fontFamily="Inter" fontWeight="600">ISP</text>
              <text x="76" y="116" textAnchor="middle" fill="#52525b" fontSize="7" fontFamily="JetBrains Mono">Internet</text>

              {/* MikroTik */}
              <rect x="238" y="44" width="78" height="52" rx="10" fill="#27272a" stroke="#3f3f46" strokeWidth="1.5" />
              <text x="277" y="67" textAnchor="middle" fontSize="18">⬡</text>
              <text x="277" y="80" textAnchor="middle" fill="#a1a1aa" fontSize="7.5" fontFamily="Inter" fontWeight="600">MikroTik</text>
              <text x="277" y="114" textAnchor="middle" fill="#52525b" fontSize="7" fontFamily="JetBrains Mono">CHR Router</text>

              {/* Switch */}
              <rect x="420" y="50" width="58" height="40" rx="8" fill="#27272a" stroke="#3f3f46" strokeWidth="1.5" />
              <text x="449" y="68" textAnchor="middle" fontSize="16">⊞</text>
              <text x="449" y="80" textAnchor="middle" fill="#a1a1aa" fontSize="7.5" fontFamily="Inter" fontWeight="600">Switch</text>
              <text x="449" y="114" textAnchor="middle" fill="#52525b" fontSize="7" fontFamily="JetBrains Mono">Layer 2</text>

              {/* PCs */}
              {[{cx:614,cy:28,label:'PC 1',sub:'.10'},{cx:614,cy:70,label:'PC 2',sub:'.11'},{cx:614,cy:112,label:'PC 3',sub:'.12'}].map((pc)=>(
                <g key={pc.label}>
                  <rect x={pc.cx-24} y={pc.cy-14} width="48" height="28" rx="6" fill="#27272a" stroke="#3f3f46" strokeWidth="1" />
                  <text x={pc.cx} y={pc.cy+2} textAnchor="middle" fill="#a1a1aa" fontSize="7.5" fontFamily="Inter" fontWeight="600">{pc.label}</text>
                  <text x={pc.cx} y={pc.cy+24} textAnchor="middle" fill="#52525b" fontSize="6.5" fontFamily="JetBrains Mono">192.168.10{pc.sub}</text>
                </g>
              ))}

              {/* Animated packets */}
              <circle r="4" fill="#71717a" opacity="0.6">
                <animateMotion dur="2s" repeatCount="indefinite" path="M 112,70 L 215,70" />
              </circle>
              <circle r="3.5" fill="#71717a" opacity="0.6">
                <animateMotion dur="2.2s" repeatCount="indefinite" begin="0.5s" path="M 328,70 L 418,70" />
              </circle>
            </svg>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, marginTop: 20, paddingTop: 20, borderTop: `1px solid ${t.border}` }}>
            {['WAN (Internet)', 'LAN (Local Network)', 'Switch', 'Client PCs'].map((l) => (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: t.bg4 }} />
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11.5, color: t.text4 }}>{l}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Interface table */}
        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: t.r2, overflow: 'hidden' }}>
          <div style={{ padding: '16px 28px', borderBottom: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: t.green }} />
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: t.text5, letterSpacing: '0.1em' }}>INTERFACE TABLE</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${t.border}` }}>
                  {['Interface', 'Role', 'IP Address', 'Status'].map((h) => (
                    <th key={h} style={{ padding: '14px 28px', textAlign: 'left', fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: t.text5, textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { iface: 'ether1 (WAN)', role: 'Internet Uplink', ip: 'DHCP from ISP' },
                  { iface: 'ether2 (LAN)', role: 'Local Network', ip: '192.168.10.1/24' },
                ].map((row, i) => (
                  <tr key={row.iface} style={{ borderBottom: i === 0 ? `1px solid ${t.border}` : 'none' }}>
                    <td style={{ padding: '16px 28px', fontFamily: 'JetBrains Mono, monospace', color: t.text2, fontSize: 13.5 }}>{row.iface}</td>
                    <td style={{ padding: '16px 28px', color: t.text3, fontSize: 14 }}>{row.role}</td>
                    <td style={{ padding: '16px 28px', fontFamily: 'JetBrains Mono, monospace', color: t.text4, fontSize: 13.5 }}>{row.ip}</td>
                    <td style={{ padding: '16px 28px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', borderRadius: 6, background: '#14532d22', border: '1px solid #166534', color: t.green, fontSize: 11.5, fontFamily: 'JetBrains Mono, monospace' }}>
                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: t.green }} />UP
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
