import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check } from 'lucide-react'

const steps = [
  { num: '01', title: 'Reset Configuration', desc: 'Start fresh by resetting the router to factory defaults without loading default scripts.', cmd: '/system reset-configuration no-defaults=yes', note: 'Router will reboot. Reconnect via Winbox after restart.' },
  { num: '02', title: 'Rename Interfaces', desc: 'Rename ethernet interfaces to WAN and LAN for clarity in all subsequent commands.', cmd: '/interface set ether1 name=WAN\n/interface set ether2 name=LAN', note: 'ether1 connects to ISP, ether2 connects to local switch.' },
  { num: '03', title: 'DHCP Client on WAN', desc: 'Enable DHCP client on WAN so the router automatically gets an IP from the ISP.', cmd: '/ip dhcp-client add interface=WAN disabled=no', note: 'Verify with: /ip dhcp-client print' },
  { num: '04', title: 'Configure LAN IP', desc: 'Assign a static IP to the LAN interface — this becomes the default gateway for clients.', cmd: '/ip address add address=192.168.10.1/24 interface=LAN', note: 'Gateway: 192.168.10.1 — Subnet: 192.168.10.0/24' },
  { num: '05', title: 'Configure DNS', desc: 'Set Google DNS and enable allow-remote-requests so the router proxies DNS for clients.', cmd: '/ip dns set servers=8.8.8.8 allow-remote-requests=yes', note: 'Clients should point DNS to 192.168.10.1' },
  { num: '06', title: 'NAT Masquerade', desc: 'Add a source NAT rule to masquerade LAN traffic through the WAN public IP.', cmd: '/ip firewall nat add chain=srcnat out-interface=WAN action=masquerade', note: 'This is the key rule that enables internet access for LAN clients.' },
  { num: '07', title: 'DHCP Server', desc: 'Create an IP pool and configure a DHCP server on LAN to auto-assign IPs to clients.', cmd: '/ip pool add name=pool1 ranges=192.168.10.10-192.168.10.100\n/ip dhcp-server add interface=LAN address-pool=pool1 name=dhcp1', note: 'Pool: .10 to .100 — supports up to 91 clients' },
]

function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false)
  return (
    <button onClick={() => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000) }}
      style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 5, background: '#2a2a2a', border: '1px solid #3a3a3a', color: '#777', fontSize: 11, fontFamily: "'JetBrains Mono', monospace", cursor: 'pointer', transition: 'all 0.15s' }}
      onMouseEnter={(e) => { e.currentTarget.style.background = '#333'; e.currentTarget.style.color = '#ccc' }}
      onMouseLeave={(e) => { e.currentTarget.style.background = '#2a2a2a'; e.currentTarget.style.color = '#777' }}>
      {copied ? <Check size={11} color="#4ade80" /> : <Copy size={11} />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

function StepCard({ step, index }) {
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}
      style={{ background: '#242424', border: '1px solid #333', borderRadius: 10, overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, padding: '18px 24px', borderBottom: '1px solid #2a2a2a', background: '#2a2a2a' }}>
        <span style={{ fontWeight: 800, fontSize: 20, color: '#3a3a3a', lineHeight: 1, marginTop: 2, minWidth: 28 }}>{step.num}</span>
        <div>
          <div style={{ fontWeight: 600, fontSize: 14, color: '#e0e0e0', marginBottom: 6 }}>{step.title}</div>
          <div style={{ fontSize: 12, color: '#777', lineHeight: 1.7 }}>{step.desc}</div>
        </div>
      </div>
      <div style={{ padding: '20px 24px' }}>
        <div style={{ background: '#141414', borderRadius: 8, overflow: 'hidden', marginBottom: 12 }}>
          <div style={{ background: '#1e1e1e', padding: '8px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #2a2a2a' }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: '#555' }}>RouterOS Command</span>
            <CopyBtn text={step.cmd} />
          </div>
          <div style={{ padding: '14px 16px' }}>
            <pre style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#c8d8c8', lineHeight: 1.8, whiteSpace: 'pre-wrap', wordBreak: 'break-all', margin: 0 }}>{step.cmd}</pre>
          </div>
        </div>
        {step.note && (
          <div style={{ display: 'flex', gap: 8, padding: '10px 14px', borderRadius: 6, background: '#1e1a0e', border: '1px solid #3a2e00', marginBottom: 12 }}>
            <span style={{ color: '#888', fontSize: 12, marginTop: 1 }}>i</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#a08040', lineHeight: 1.6 }}>{step.note}</span>
          </div>
        )}
        <div style={{ border: '1px dashed #333', borderRadius: 6, padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, color: '#444', cursor: 'pointer' }}>
          <span style={{ fontSize: 14 }}>⊞</span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>Screenshot — Step {step.num}</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Configuration() {
  return (
    <section id="configuration" style={{ background: '#1c1c1c', padding: '64px 48px', borderBottom: '1px solid #2a2a2a' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <div style={{ width: 32, height: 2, background: '#444', borderRadius: 2 }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#666', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Step-by-Step</span>
          </div>
          <h2 style={{ fontWeight: 700, fontSize: 26, color: '#e8e8e8', marginBottom: 12 }}>Configuration Guide</h2>
          <p style={{ fontSize: 14, color: '#888', lineHeight: 1.8 }}>Complete RouterOS setup from scratch. Each step includes the exact command and context.</p>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: 16 }}>
          {steps.map((step, i) => <StepCard key={step.num} step={step} index={i} />)}
        </div>
      </div>
    </section>
  )
}
