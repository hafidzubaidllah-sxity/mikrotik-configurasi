import { motion } from 'framer-motion'
import { Globe, Shield, Server, Wifi } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { t } from '../theme'

const features = [
  { icon: Globe, title: 'Internet Gateway', desc: 'MikroTik CHR acts as the main gateway between the local network and the internet, routing all traffic.' },
  { icon: Server, title: 'DHCP Server', desc: 'Automatic IP assignment for all LAN clients using address pool 192.168.10.10 – 192.168.10.100.' },
  { icon: Shield, title: 'NAT Masquerade', desc: 'Source NAT translates private LAN addresses to the public WAN IP, enabling internet access.' },
  { icon: Wifi, title: 'DNS Resolution', desc: 'Google DNS (8.8.8.8) with allow-remote-requests so the router acts as DNS proxy for all clients.' },
]

export default function Overview() {
  return (
    <section id="overview" style={{ background: t.bg1, padding: t.sectionPad, borderBottom: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <SectionHeader
          label="Project Overview"
          title="What This Project Covers"
          desc="A complete RouterOS configuration walkthrough — from a fresh reset to a fully functional internet gateway with DHCP, NAT, and DNS serving a local network."
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 16, marginBottom: 24 }}>
          {features.map((f, i) => (
            <motion.div key={f.title}
              initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: t.r2, padding: t.cardPad, transition: 'border-color 0.2s, transform 0.2s' }}
              whileHover={{ y: -4 }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 10, background: t.bg3, border: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                <f.icon size={18} color={t.text3} />
              </div>
              <div style={{ fontWeight: 600, fontSize: 14, color: t.text1, marginBottom: 10, letterSpacing: '-0.01em' }}>{f.title}</div>
              <div style={{ fontSize: 13.5, color: t.text4, lineHeight: 1.75 }}>{f.desc}</div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: t.r2, padding: t.cardPad, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 32 }}>
          {[
            { label: 'PLATFORM', value: 'MikroTik CHR', sub: 'Running on VMware Workstation' },
            { label: 'OS VERSION', value: 'RouterOS v7.x', sub: 'Managed via Winbox GUI' },
            { label: 'NETWORK RANGE', value: '192.168.10.0/24', sub: 'Gateway: 192.168.10.1' },
          ].map((item) => (
            <div key={item.label}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: t.text5, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>{item.label}</div>
              <div style={{ fontWeight: 600, fontSize: 15, color: t.text1, marginBottom: 4 }}>{item.value}</div>
              <div style={{ fontSize: 13, color: t.text4 }}>{item.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
