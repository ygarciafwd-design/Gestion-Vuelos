import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { useState } from 'react'
import styles from './Layout.module.css'

const NAV = [
  { path: '/dashboard', icon: '◈', label: 'Dashboard' },
  { path: '/vuelos', icon: '✈', label: 'Vuelos' },
  { path: '/reservas', icon: '◉', label: 'Reservas' },
  { path: '/tickets', icon: '▣', label: 'Tickets' },
  { path: '/pagos', icon: '◆', label: 'Pagos' },
  { path: '/usuarios', icon: '◎', label: 'Usuarios' },
  { path: '/aviones', icon: '◐', label: 'Aviones' },
  { path: '/aeropuertos', icon: '⊕', label: 'Aeropuertos' },
]

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const currentPage = NAV.find(n => location.pathname.startsWith(n.path))

  return (
    <div className={`${styles.shell} ${collapsed ? styles.collapsed : ''}`}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>SL</div>
          {!collapsed && <div className={styles.brandText}>
            <span className={styles.brandName}>SkyLine</span>
            <span className={styles.brandSub}>Airways Admin</span>
          </div>}
        </div>

        <nav className={styles.nav}>
          {NAV.map(({ path, icon, label }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}
              title={collapsed ? label : undefined}
            >
              <span className={styles.navIcon}>{icon}</span>
              {!collapsed && <span className={styles.navLabel}>{label}</span>}
              {!collapsed && <span className={styles.navDot} />}
            </NavLink>
          ))}
        </nav>

        <button className={styles.collapseBtn} onClick={() => setCollapsed(v => !v)}>
          <span style={{ transform: collapsed ? 'scaleX(-1)' : 'scaleX(1)', display: 'inline-block', transition: '0.2s' }}>◀</span>
        </button>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        <header className={styles.header}>
          <div>
            <div className="section-label">SkyLine Airways</div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', letterSpacing: '0.04em', lineHeight: 1.1 }}>
              {currentPage?.label || 'Admin'}
            </h1>
          </div>
          <div className={styles.headerRight}>
            <div className={styles.liveIndicator}>
              <span className={styles.liveDot} />
              <span>En vivo</span>
            </div>
            <div className={styles.avatar}>A</div>
          </div>
        </header>

        <div className={styles.content}>
          <Outlet />
        </div>
      </main>
    </div>
  )
}
