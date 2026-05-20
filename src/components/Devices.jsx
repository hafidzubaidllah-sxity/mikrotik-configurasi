import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { t } from '../theme'

const devices = [
  { name: 'MikroTik CHR', type: 'Virtual Router', desc: 'Cloud Hosted Router running RouterOS v7.x. Acts as the main internet gateway with full routing capabilities.', specs: ['RouterOS v7.x', 'Virtual Machine', '2 vNICs', 'x86_64'], icon: '⬡', badge: 'ROUTER' },
  { name: 'Winbox', type: 'Management GUI', desc: 'Official MikroTik GUI client for Windows. Configure and monitor the router via MAC or IP address.', specs: ['v3.x', 'Windows App', 'MAC-Telnet', 'Real-time'], icon: '⊡', badge: 'TOOL' },
  { name: 'VMware Workstation', type: 'Hypervisor', desc: 'Type-2 hypervisor hosting the MikroTik CHR virtual machine with virtual networking support.', specs: ['v17.x', 'Type-2 HV', 'Virtual NIC', 'NAT/Bridge'], icon: '▣', badge: 'PLATFORM' },
  { name: 'Windows 11', type: 'Client OS', desc: 'End-user client connected to LAN. Receives IP via DHCP and accesses internet through the gateway.', specs: ['Windows 11', 'DHCP Client', 'LAN Client', 'DNS Auto'], icon: '◫', badge: 'CLIENT' },
]

export default function Devices() {
  return (
    <section id="devices" style={{ background: t.bg1, padding: t.sectionPad, borderBottom: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <SectionHeader label="Devices & Software" title="Tools Used" desc="Hardware and software components involved in this project setup." />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 16 }}>
          {devices.map((d, i) => (
            <motion.div key={d.name}
              initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.15 } }}
              style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: t.r2, padding: t.cardPad, cursor: 'default', transition: 'border-color 0.2s' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
                <div style={{ width: 42, height: 42, borderRadius: 10, background: t.bg3, border: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, color: t.text3 }}>{d.icon}</div>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, padding: '3px 9px', borderRadius: 5, background: t.bg3, border: `1px solid ${t.border}`, color: t.text5 }}>{d.badge}</span>
              </div>
              <div style={{ fontWeight: 600, fontSize: 14.5, color: t.text1, marginBottom: 4, letterSpacing: '-0.01em' }}>{d.name}</div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: t.text5, marginBottom: 14 }}>{d.type}</div>
              <p style={{ fontSize: 13.5, color: t.text4, lineHeight: 1.75, marginBottom: 18 }}>{d.desc}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {d.specs.map((s) => (
                  <span key={s} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, padding: '3px 9px', borderRadius: 5, background: t.bg3, border: `1px solid ${t.border}`, color: t.text4 }}>{s}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
