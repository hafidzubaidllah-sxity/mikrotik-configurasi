import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check, ChevronDown, ChevronUp } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { t } from '../theme'

const issues = [
  { id: 1, problem: 'Client cannot access internet', cause: 'NAT masquerade rule not configured or missing', solution: '/ip firewall nat add chain=srcnat out-interface=WAN action=masquerade', verify: '/ip firewall nat print', sev: 'high' },
  { id: 2, problem: 'DNS resolution failed', cause: 'allow-remote-requests not enabled on the router', solution: '/ip dns set allow-remote-requests=yes', verify: '/ip dns print', sev: 'medium' },
  { id: 3, problem: 'Client not getting IP from DHCP', cause: 'DHCP server disabled or wrong interface assigned', solution: '/ip dhcp-server enable dhcp1', verify: '/ip dhcp-server print', sev: 'medium' },
  { id: 4, problem: 'WAN interface has no IP', cause: 'DHCP client on WAN is disabled or not added', solution: '/ip dhcp-client add interface=WAN disabled=no', verify: '/ip dhcp-client print', sev: 'high' },
  { id: 5, problem: 'Cannot ping gateway from client', cause: 'LAN IP not assigned or wrong subnet configured', solution: '/ip address add address=192.168.10.1/24 interface=LAN', verify: '/ip address print', sev: 'high' },
  { id: 6, problem: 'Winbox cannot connect to router', cause: 'Wrong IP or MAC address, or firewall blocking port 8291', solution: 'Try connecting via MAC address instead of IP in Winbox', verify: '/ip service print', sev: 'low' },
]

const sevStyle = {
  high:   { dot: t.red,    text: t.red,    label: 'HIGH' },
  medium: { dot: t.yellow, text: t.yellow, label: 'MEDIUM' },
  low:    { dot: t.blue,   text: t.blue,   label: 'LOW' },
}

function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false)
  return (
    <button onClick={() => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000) }}
      style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 5, background: t.bg3, border: `1px solid ${t.border}`, color: t.text4, fontSize: 11, fontFamily: 'JetBrains Mono, monospace', cursor: 'pointer', transition: 'all 0.15s' }}
      onMouseEnter={(e) => { e.currentTarget.style.background = t.bg4; e.currentTarget.style.color = t.text2 }}
      onMouseLeave={(e) => { e.currentTarget.style.background = t.bg3; e.currentTarget.style.color = t.text4 }}>
      {copied ? <Check size={11} color={t.green} /> : <Copy size={11} />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

function IssueCard({ issue, index }) {
  const [open, setOpen] = useState(false)
  const s = sevStyle[issue.sev]

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}
      style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: t.r2, overflow: 'hidden' }}>
      <button onClick={() => setOpen(!open)}
        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 28px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', transition: 'background 0.15s' }}
        onMouseEnter={(e) => e.currentTarget.style.background = t.bg3}
        onMouseLeave={(e) => e.currentTarget.style.background = 'none'}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 9, height: 9, borderRadius: '50%', background: s.dot, flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 14.5, fontWeight: 500, color: t.text1, marginBottom: 5 }}>{issue.problem}</div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: t.text5 }}>{issue.cause}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0, marginLeft: 20 }}>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, color: s.text }}>{s.label}</span>
          {open ? <ChevronUp size={14} color={t.text5} /> : <ChevronDown size={14} color={t.text5} />}
        </div>
      </button>

      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ borderTop: `1px solid ${t.border}`, padding: '22px 28px' }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, color: t.text5, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>SOLUTION</div>
            <div style={{ background: '#0f0f12', borderRadius: t.r1, overflow: 'hidden' }}>
              <div style={{ background: '#1a1a1e', padding: '9px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${t.border}` }}>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, color: t.text5 }}>RouterOS Fix</span>
                <CopyBtn text={issue.solution} />
              </div>
              <div style={{ padding: '14px 18px' }}>
                <pre style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: t.codeText, margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all', lineHeight: 1.8 }}>{issue.solution}</pre>
              </div>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, color: t.text5, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>VERIFY WITH</div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 16px', borderRadius: t.r1, background: t.bg1, border: `1px solid ${t.border}` }}>
              <code style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: t.text4 }}>{issue.verify}</code>
              <CopyBtn text={issue.verify} />
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default function Troubleshooting() {
  return (
    <section id="troubleshooting" style={{ background: t.bg0, padding: t.sectionPad, borderBottom: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <SectionHeader label="Troubleshooting" title="Common Issues" desc="Click any issue to expand the fix, root cause, and verification command." />

        <div style={{ display: 'flex', gap: 24, marginBottom: 28 }}>
          {Object.entries(sevStyle).map(([k, v]) => (
            <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: v.dot }} />
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: v.text }}>{v.label}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {issues.map((issue, i) => <IssueCard key={issue.id} issue={issue} index={i} />)}
        </div>
      </div>
    </section>
  )
}
