import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { t } from '../theme'

const items = [
  { id: 1, title: 'Winbox Configuration', desc: 'Main Winbox interface showing router overview', tag: 'GUI' },
  { id: 2, title: 'DHCP Client', desc: 'WAN DHCP client obtaining IP from ISP', tag: 'DHCP' },
  { id: 3, title: 'NAT Rules', desc: 'Firewall NAT masquerade rule configured', tag: 'NAT' },
  { id: 4, title: 'Ping Testing', desc: 'Successful ping to google.com from client', tag: 'TEST' },
  { id: 5, title: 'DHCP Lease', desc: 'Active DHCP leases for LAN clients', tag: 'DHCP' },
  { id: 6, title: 'Interface List', desc: 'WAN and LAN interfaces with status UP', tag: 'IFACE' },
]

function Placeholder({ title }) {
  return (
    <div style={{ width: '100%', height: 168, background: t.bg3, border: `1px solid ${t.border}`, borderRadius: t.r1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
      <span style={{ fontSize: 30, opacity: 0.3 }}>⊞</span>
      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11.5, color: t.text5 }}>{title}</span>
    </div>
  )
}

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="gallery" style={{ background: t.bg0, padding: t.sectionPad, borderBottom: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <SectionHeader label="Screenshot Gallery" title="Project Screenshots" desc="Visual documentation of the configuration process. Click any card to enlarge." />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 16 }}>
          {items.map((item, i) => (
            <motion.div key={item.id}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              whileHover={{ y: -4, transition: { duration: 0.15 } }}
              onClick={() => setSelected(item)}
              style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: t.r2, overflow: 'hidden', cursor: 'pointer', transition: 'border-color 0.2s' }}
            >
              <div style={{ position: 'relative', padding: '16px 16px 0' }}>
                <Placeholder title={item.title} />
                <div style={{ position: 'absolute', top: 24, right: 24, width: 30, height: 30, borderRadius: 8, background: 'rgba(24,24,27,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ZoomIn size={14} color={t.text3} />
                </div>
              </div>
              <div style={{ padding: '16px 18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 500, color: t.text1 }}>{item.title}</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, padding: '3px 8px', borderRadius: 5, background: t.bg3, border: `1px solid ${t.border}`, color: t.text5 }}>{item.tag}</span>
                </div>
                <div style={{ fontSize: 13, color: t.text4, lineHeight: 1.6 }}>{item.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: t.r3, overflow: 'hidden', maxWidth: 520, width: '100%', boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 24px', borderBottom: `1px solid ${t.border}` }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: t.text1 }}>{selected.title}</div>
                  <div style={{ fontSize: 13, color: t.text4, marginTop: 4 }}>{selected.desc}</div>
                </div>
                <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: t.text4, padding: 4, borderRadius: 6, transition: 'color 0.15s' }}>
                  <X size={17} />
                </button>
              </div>
              <div style={{ padding: 24 }}>
                <Placeholder title={selected.title} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
