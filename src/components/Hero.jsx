import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { t } from '../theme'

const terminalLines = [
  { text: '> Connecting to MikroTik CHR...', delay: 0 },
  { text: '> Authentication successful', delay: 500 },
  { text: '> WAN interface: DHCP client active', delay: 1000 },
  { text: '> LAN: 192.168.10.0/24 — UP', delay: 1500 },
  { text: '> NAT masquerade: ENABLED', delay: 2000 },
  { text: '> DNS: 8.8.8.8 — reachable', delay: 2500 },
  { text: '> Internet gateway: ONLINE ✓', delay: 3000, ok: true },
]

function Terminal() {
  const [lines, setLines] = useState([])
  useEffect(() => {
    terminalLines.forEach((l) => setTimeout(() => setLines((p) => [...p, l]), l.delay))
  }, [])

  return (
    <div style={{ background: '#0f0f12', border: `1px solid ${t.border}`, borderRadius: t.r2, overflow: 'hidden', width: '100%', maxWidth: 440, boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
      <div style={{ background: '#1a1a1e', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 7, borderBottom: `1px solid ${t.border}` }}>
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#febc2e' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28c840' }} />
        <span style={{ marginLeft: 10, fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: t.text5 }}>mikrotik@gateway ~ </span>
      </div>
      <div style={{ padding: '20px 20px', minHeight: 200, fontFamily: 'JetBrains Mono, monospace', fontSize: 12.5, lineHeight: 1.9 }}>
        {lines.map((l, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}
            style={{ color: l.ok ? t.green : t.text4, marginBottom: 1 }}>
            {l.text}
          </motion.div>
        ))}
        {lines.length < terminalLines.length && (
          <span style={{ display: 'inline-block', width: 8, height: 15, background: t.text5, animation: 'blink 1s step-end infinite', verticalAlign: 'middle' }} />
        )}
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="hero" style={{ background: t.bg0, padding: '96px 56px 80px', borderBottom: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 64 }}>

        {/* Left */}
        <div style={{ flex: '1 1 360px' }}>
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 20, background: t.bg2, border: `1px solid ${t.border}`, marginBottom: 28 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: t.green, animation: 'pulseDot 2s ease-in-out infinite' }} />
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: t.text4, letterSpacing: '0.08em' }}>PROJECT DOCUMENTATION</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{ fontWeight: 700, fontSize: 42, lineHeight: 1.2, color: t.text1, marginBottom: 20, letterSpacing: '-0.02em' }}>
            MikroTik Internet<br />
            <span style={{ color: t.text3 }}>Gateway Project</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            style={{ fontSize: 16, color: t.text3, lineHeight: 1.8, maxWidth: 440, marginBottom: 36 }}>
            Personal documentation of MikroTik basic configuration for connecting
            local networks to the internet using RouterOS.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 48 }}>
            <button
              onClick={() => document.getElementById('configuration')?.scrollIntoView({ behavior: 'smooth' })}
              style={{ padding: '12px 28px', borderRadius: t.r1, background: t.bg3, color: t.text1, fontSize: 14, fontWeight: 500, cursor: 'pointer', border: `1px solid ${t.borderLight}`, transition: 'all 0.15s', letterSpacing: '-0.01em' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = t.bg4; e.currentTarget.style.borderColor = '#71717a' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = t.bg3; e.currentTarget.style.borderColor = t.borderLight }}>
              View Project
            </button>
            <button
              onClick={() => document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' })}
              style={{ padding: '12px 28px', borderRadius: t.r1, background: 'transparent', color: t.text4, fontSize: 14, cursor: 'pointer', border: `1px solid ${t.border}`, transition: 'all 0.15s' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = t.bg2; e.currentTarget.style.color = t.text2 }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = t.text4 }}>
              Learn More
            </button>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            style={{ display: 'flex', gap: 40, paddingTop: 32, borderTop: `1px solid ${t.border}` }}>
            {[{ v: '7', l: 'Config Steps' }, { v: '4', l: 'Devices' }, { v: '99%', l: 'Uptime' }].map((s) => (
              <div key={s.l}>
                <div style={{ fontWeight: 700, fontSize: 28, color: t.text1, letterSpacing: '-0.02em' }}>{s.v}</div>
                <div style={{ fontSize: 12, color: t.text5, marginTop: 4, fontFamily: 'JetBrains Mono, monospace' }}>{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          style={{ flex: '1 1 360px', display: 'flex', justifyContent: 'flex-end' }}>
          <Terminal />
        </motion.div>
      </div>
    </section>
  )
}
