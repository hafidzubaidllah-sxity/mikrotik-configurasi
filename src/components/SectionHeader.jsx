import { motion } from 'framer-motion'
import { t } from '../theme'

export default function SectionHeader({ label, title, desc }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      style={{ marginBottom: 48 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <div style={{ width: 28, height: 2, background: t.bg4, borderRadius: 2 }} />
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: t.text5, letterSpacing: '0.12em', textTransform: 'uppercase' }}>{label}</span>
      </div>
      <h2 style={{ fontWeight: 700, fontSize: 28, color: t.text1, marginBottom: 14, letterSpacing: '-0.02em', lineHeight: 1.25 }}>{title}</h2>
      {desc && <p style={{ fontSize: 15, color: t.text3, lineHeight: 1.8, maxWidth: 560 }}>{desc}</p>}
    </motion.div>
  )
}
