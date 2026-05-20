import { useState, useEffect } from 'react'
import { Menu, X, ChevronRight } from 'lucide-react'
import { t } from '../theme'

const navItems = [
  { id: 'hero', label: 'Home', icon: '○' },
  { id: 'overview', label: 'Overview', icon: '○' },
  { id: 'topology', label: 'Topology', icon: '○' },
  { id: 'devices', label: 'Devices', icon: '○' },
  { id: 'configuration', label: 'Configuration', icon: '○' },
  { id: 'testing', label: 'Testing', icon: '○' },
  { id: 'troubleshooting', label: 'Troubleshoot', icon: '○' },
  { id: 'result', label: 'Final Result', icon: '○' },
  { id: 'gallery', label: 'Gallery', icon: '○' },
]

export default function Sidebar() {
  const [active, setActive] = useState('hero')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { threshold: 0.2 }
    )
    navItems.forEach(({ id }) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  const Content = () => (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Brand */}
      <div style={{ padding: '28px 24px 20px', borderBottom: `1px solid ${t.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: t.bg3, border: `1px solid ${t.border}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, color: t.text3,
          }}>⬡</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: t.text1, letterSpacing: '-0.01em' }}>MikroTik</div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: t.text5, marginTop: 1 }}>Gateway Project</div>
          </div>
        </div>
      </div>

      {/* Status */}
      <div style={{ padding: '14px 24px', borderBottom: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 7, height: 7, borderRadius: '50%', background: t.green, boxShadow: `0 0 6px ${t.green}60`, animation: 'pulseDot 2s ease-in-out infinite' }} />
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: t.text5 }}>System Online</span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 0', overflowY: 'auto' }}>
        <div style={{ padding: '0 24px 10px', fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: t.text5, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Navigation</div>
        {navItems.map((item) => {
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '10px 24px',
                background: isActive ? t.bg3 : 'transparent',
                borderLeft: `3px solid ${isActive ? t.text3 : 'transparent'}`,
                color: isActive ? t.text1 : t.text4,
                fontSize: 13.5, fontFamily: 'Inter, sans-serif',
                fontWeight: isActive ? 500 : 400,
                cursor: 'pointer', border: 'none',
                borderLeft: `3px solid ${isActive ? t.text3 : 'transparent'}`,
                textAlign: 'left', transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => { if (!isActive) { e.currentTarget.style.background = t.bg2; e.currentTarget.style.color = t.text3 } }}
              onMouseLeave={(e) => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = t.text4 } }}
            >
              <span>{item.label}</span>
              {isActive && <ChevronRight size={13} color={t.text5} />}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: '16px 24px', borderTop: `1px solid ${t.border}` }}>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: t.text5, lineHeight: 1.6 }}>RouterOS v7.x</div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: t.text5 }}>CHR Edition</div>
      </div>
    </div>
  )

  return (
    <>
      <button className="mobile-btn"
        onClick={() => setMobileOpen(!mobileOpen)}
        style={{ display: 'none', position: 'fixed', top: 16, left: 16, zIndex: 50, padding: 9, borderRadius: 9, background: t.bg2, border: `1px solid ${t.border}`, cursor: 'pointer', color: t.text3, alignItems: 'center', justifyContent: 'center' }}>
        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      <div className="desktop-sidebar"
        style={{ position: 'fixed', top: 0, left: 0, height: '100vh', width: 240, background: '#141417', borderRight: `1px solid ${t.border}`, zIndex: 40, overflowY: 'auto' }}>
        <Content />
      </div>

      {mobileOpen && (
        <>
          <div onClick={() => setMobileOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', zIndex: 39 }} />
          <div style={{ position: 'fixed', top: 0, left: 0, height: '100vh', width: 240, background: '#141417', borderRight: `1px solid ${t.border}`, zIndex: 50, overflowY: 'auto' }}>
            <Content />
          </div>
        </>
      )}
    </>
  )
}
