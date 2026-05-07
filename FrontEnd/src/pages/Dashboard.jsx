import { useState, useEffect } from 'react'
import { dashboardStats, mockVuelos, mockReservas } from '../services/mockData'
import styles from './Dashboard.module.css'

const STAT_CARDS = [
  { key: 'vuelos_hoy', label: 'Vuelos Hoy', icon: '✈', color: 'sky', fmt: v => v },
  { key: 'reservas_activas', label: 'Reservas Activas', icon: '◉', color: 'gold', fmt: v => v.toLocaleString() },
  { key: 'ingresos_mes', label: 'Ingresos del Mes', icon: '◆', color: 'green', fmt: v => `$${v.toLocaleString('es', { minimumFractionDigits: 2 })}` },
  { key: 'pasajeros_hoy', label: 'Pasajeros Hoy', icon: '◎', color: 'purple', fmt: v => v.toLocaleString() },
]

function AnimatedNumber({ value, duration = 1000 }) {
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    const start = performance.now()
    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.floor(eased * value))
      if (progress < 1) requestAnimationFrame(update)
      else setDisplay(value)
    }
    requestAnimationFrame(update)
  }, [value, duration])
  return display
}

const ocupacionData = [
  { ruta: 'SJO → MIA', pct: 77 },
  { ruta: 'SJO → BOG', pct: 96 },
  { ruta: 'LIR → MEX', pct: 100 },
  { ruta: 'SJO → LIM', pct: 41 },
  { ruta: 'SJO → MAD', pct: 100 },
]

export default function Dashboard() {
  const proximosVuelos = mockVuelos.filter(v => v.id_estado_vuelo === 1).slice(0, 4)

  return (
    <div className={styles.page}>
      {/* Hero strip */}
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <p className="section-label">Panel de Control</p>
          <h2 className={styles.heroTitle}>
            Buenos días,<br />
            <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>Administrador</em>
          </h2>
          <p style={{ color: 'var(--white-40)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Miércoles 7 de mayo, 2026 · 08:30 AM CST
          </p>
        </div>
        <div className={styles.heroPlaneSVG}>
          <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ animation: 'float 4s ease-in-out infinite' }}>
            <path d="M5 30L100 15L110 30L100 45L5 30Z" fill="rgba(0,102,255,0.15)" stroke="rgba(0,102,255,0.6)" strokeWidth="1"/>
            <path d="M60 30L80 10L85 30L80 50L60 30Z" fill="rgba(0,102,255,0.2)" stroke="rgba(0,102,255,0.5)" strokeWidth="0.8"/>
            <path d="M30 30L45 24L50 30L45 36L30 30Z" fill="rgba(0,102,255,0.25)" stroke="rgba(59,139,255,0.6)" strokeWidth="0.5"/>
            <circle cx="105" cy="30" r="3" fill="var(--sky)" opacity="0.8"/>
            <path d="M2 30C2 30 0 28 2 26" stroke="rgba(59,139,255,0.4)" strokeWidth="0.5"/>
          </svg>
        </div>
      </div>

      {/* Stat cards */}
      <div className={styles.statsGrid}>
        {STAT_CARDS.map(({ key, label, icon, color, fmt }, i) => (
          <div key={key} className={`card ${styles.statCard} ${styles[`color_${color}`]}`}
            style={{ animationDelay: `${i * 0.08}s` }}>
            <div className={styles.statHeader}>
              <span className={styles.statIcon}>{icon}</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--white-40)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{label}</span>
            </div>
            <div className="stat-number" style={{ marginTop: '0.75rem' }}>
              {key === 'ingresos_mes'
                ? `$${dashboardStats[key].toLocaleString('es', { minimumFractionDigits: 2 })}`
                : key === 'reservas_activas' || key === 'pasajeros_hoy'
                ? <AnimatedNumber value={dashboardStats[key]} />
                : dashboardStats[key]
              }
            </div>
            <div className={styles.statTrend}>
              <span style={{ color: 'var(--green)', fontSize: '0.75rem' }}>↑ 12% vs ayer</span>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.gridTwo}>
        {/* Próximos vuelos */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p className="section-label">Próximos</p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', letterSpacing: '0.04em' }}>VUELOS HOY</h3>
            </div>
            <span className="badge badge-sky">8 programados</span>
          </div>
          <div style={{ padding: '0.75rem 0' }}>
            {proximosVuelos.map(v => (
              <div key={v.id_vuelo} className={styles.vueloRow}>
                <div className={styles.vueloCode}>{v.codigo_vuelo}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{v.aeropuerto.split(' ')[0]} → {v.destino.split(' ')[0]}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--white-40)', marginTop: '0.1rem' }}>{v.hora_salida} · {v.modelo}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, color: 'var(--sky-bright)' }}>${v.precio_base}</div>
                  <div style={{ fontSize: '0.72rem', color: v.asientos_disponibles === 0 ? 'var(--red)' : 'var(--white-40)' }}>
                    {v.asientos_disponibles === 0 ? 'Agotado' : `${v.asientos_disponibles} asientos`}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ocupación por ruta */}
        <div className="card">
          <p className="section-label" style={{ marginBottom: '0.4rem' }}>Métricas</p>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', letterSpacing: '0.04em', marginBottom: '1.5rem' }}>OCUPACIÓN POR RUTA</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {ocupacionData.map(({ ruta, pct }) => (
              <div key={ruta}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.4rem' }}>
                  <span style={{ color: 'var(--white-80)' }}>{ruta}</span>
                  <span style={{ fontWeight: 700, color: pct === 100 ? 'var(--gold)' : pct > 80 ? 'var(--sky-bright)' : 'var(--white-40)' }}>{pct}%</span>
                </div>
                <div className={styles.barTrack}>
                  <div className={styles.barFill} style={{
                    width: `${pct}%`,
                    background: pct === 100 ? 'linear-gradient(90deg, var(--gold), #ffa500)' : pct > 80 ? 'var(--sky)' : 'rgba(0,102,255,0.5)',
                    animationDelay: '0.3s'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent reservations */}
      <div className="card" style={{ padding: 0, overflow: 'hidden', marginTop: '1.5rem' }}>
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p className="section-label">Recientes</p>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', letterSpacing: '0.04em' }}>RESERVAS RECIENTES</h3>
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Pasajero</th>
                <th>Vuelo</th>
                <th>Pasajeros</th>
                <th>Total</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {mockReservas.slice(0, 5).map(r => (
                <tr key={r.id_reserva}>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--sky-bright)' }}>{r.codigo_reserva}</td>
                  <td style={{ fontWeight: 500 }}>{r.nombre_usuario}</td>
                  <td>{r.ruta}</td>
                  <td style={{ textAlign: 'center' }}>{r.cantidad_pasajeros}</td>
                  <td style={{ fontWeight: 700 }}>${r.precio_total.toFixed(2)}</td>
                  <td>
                    <span className={`badge ${
                      r.estado === 'Confirmada' ? 'badge-green' :
                      r.estado === 'Pendiente' ? 'badge-gold' :
                      r.estado === 'Cancelada' ? 'badge-red' : 'badge-gray'
                    }`}>
                      {r.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
