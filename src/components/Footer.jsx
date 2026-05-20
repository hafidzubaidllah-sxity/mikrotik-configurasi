import { t } from '../theme'

export default function Footer() {
  return (
    <footer style={{ background: '#141417', borderTop: `1px solid ${t.border}`, padding: '28px 56px' }}>
      <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: t.bg2, border: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, color: t.text4 }}>⬡</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, color: t.text3, letterSpacing: '-0.01em' }}>MikroTik Gateway Project</div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: t.text5, marginTop: 2 }}>Personal Documentation · RouterOS v7.x</div>
          </div>
        </div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11.5, color: t.text5 }}>
          Built with React · Tailwind CSS · Framer Motion
        </div>
      </div>
    </footer>
  )
}
