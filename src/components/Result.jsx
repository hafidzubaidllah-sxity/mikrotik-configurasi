import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { t } from '../theme'

const stats = [
  { label: 'Clients Connected', value: '3', unit: 'PCs', icon: '▣' },
  { label: 'Avg Latency', value: '14', unit: 'ms', icon: '◈' },
  { label: 'Packet Loss', value: '0', unit: '%', icon: '⬡' },
  { label: 'Uptime', value: '99.9', unit: '%', icon: '⊡' },
]

const results = [
  { label: 'Internet Connected', desc: 'WAN DHCP lease obtained from ISP successfully' },
  { label: 'Clients Get IP Automatically', desc: 'DHCP server assigns IPs from pool 192.168.10.10–100' },
  { label: 'DNS Works Properly', desc: 'Domain resolution via 8.8.8.8 proxy on router' },
  { label: 'NAT Masquerade Active', desc: 'All LAN traffic NATed through WAN public IP' },
  { label: 'Stable Internet Access', desc: 'Ping to google.com — 0% packet loss, ~14ms RTT' },
]

export default function Result() {
  return (
    <section id="result" style={{ background: t.bg1, padding: t.sectionPad, borderBottom: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <SectionHeader label="Final Result" title="Project Outcome" desc="All objectives achieved. The MikroTik CHR is fully operational as an internet gateway for the local network." />

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 14, marginBottom: 20 }}>
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: t.r2, padding: '24px 20px', textAlign: 'center' }}>
              <div style={{ fontSize: 22, color: t.text5, marginBottom: 12 }}>{s.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 30, color: t.text1, letterSpacing: '-0.02em', marginBottom: 4 }}>
                {s.value}<span style={{ fontSize: 14, fontWeight: 400, color: t.text5, marginLeft: 4 }}>{s.unit}</span>
              </div>
              <div style={{ fontSize: 13, color: t.text4 }}>{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Checklist */}
        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: t.r2, overflow: 'hidden', marginBottom: 16 }}>
          <div style={{ padding: '16px 28px', borderBottom: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: t.green }} />
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: t.text5, letterSpacing: '0.1em' }}>SYSTEM STATUS — ALL OPERATIONAL</span>
          </div>
          {results.map((r, i) => (
            <motion.div key={r.label} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '16px 28px', borderBottom: i < results.length - 1 ? `1px solid ${t.border}` : 'none', transition: 'background 0.15s' }}
              onMouseEnter={(e) => e.currentTarget.style.background = t.bg3}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
              <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#14532d22', border: '1px solid #166534', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ color: t.green, fontSize: 11 }}>✓</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14.5, fontWeight: 500, color: t.text1, marginBottom: 4 }}>{r.label}</div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: t.text5 }}>{r.desc}</div>
              </div>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, padding: '4px 10px', borderRadius: 5, background: '#14532d22', border: '1px solid #166534', color: t.green, flexShrink: 0 }}>PASS</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Network info */}
        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: t.r2, padding: t.cardPad }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 28 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, flexShrink: 0 }}>
              <div style={{ width: 60, height: 60, borderRadius: '50%', background: '#14532d22', border: '1px solid #166534', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>🌐</div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: t.green, fontWeight: 600 }}>ONLINE</div>
            </div>
            <div style={{ width: 1, height: 64, background: t.border }} />
            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 10 }}>
              {[
                { key: 'WAN IP', val: 'DHCP (Dynamic)' },
                { key: 'LAN Gateway', val: '192.168.10.1' },
                { key: 'DNS Server', val: '8.8.8.8 (Google)' },
                { key: 'DHCP Pool', val: '192.168.10.10–100' },
                { key: 'NAT', val: 'Masquerade — Active' },
                { key: 'RouterOS', val: 'v7.x CHR' },
              ].map((item) => (
                <div key={item.key} style={{ display: 'flex', gap: 12, padding: '10px 14px', borderRadius: t.r1, background: t.bg1, border: `1px solid ${t.border}` }}>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: t.text5, minWidth: 88 }}>{item.key}</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: t.text3, fontWeight: 500 }}>{item.val}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
