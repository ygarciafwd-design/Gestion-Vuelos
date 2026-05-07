import { useState } from 'react'
import { mockTickets } from '../services/mockData'
import styles from './CrudPage.module.css'

export default function Tickets() {
  const [tickets, setTickets] = useState(mockTickets)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  const filtered = tickets.filter(t =>
    `${t.numero_ticket} ${t.pasajero} ${t.vuelo}`.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar ticket..." style={{ maxWidth: 300 }} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 380px' : '1fr', gap: '1.5rem' }}>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table>
            <thead><tr><th>Número Ticket</th><th>Pasajero</th><th>Vuelo</th><th>Asiento</th><th>Clase</th><th>Emisión</th><th>Ver</th></tr></thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id_ticket} style={{ cursor: 'pointer' }} onClick={() => setSelected(t)}>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--sky-bright)' }}>{t.numero_ticket}</td>
                  <td style={{ fontWeight: 600 }}>{t.pasajero}</td>
                  <td><span className="badge badge-sky">{t.vuelo}</span></td>
                  <td style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', letterSpacing: '0.08em', color: 'var(--gold)' }}>{t.numero_asiento}</td>
                  <td><span className={`badge ${t.clase === 'Business' ? 'badge-gold' : 'badge-gray'}`}>{t.clase}</span></td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--white-40)' }}>{t.fecha_emision}</td>
                  <td><button className="btn-ghost" style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }} onClick={e => { e.stopPropagation(); setSelected(t) }}>Ver ticket</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selected && (
          <div className="card" style={{ background: 'var(--ink-3)', border: '1px solid rgba(0,102,255,0.25)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <p className="section-label">Boarding Pass</p>
              <button onClick={() => setSelected(null)} style={{ background: 'none', color: 'var(--white-40)', fontSize: '1rem' }}>✕</button>
            </div>
            <div style={{ borderBottom: '2px dashed rgba(255,255,255,0.1)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', letterSpacing: '0.08em', marginBottom: '0.25rem' }}>{selected.pasajero}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--white-40)' }}>Pasajero</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              {[
                { l: 'Vuelo', v: selected.vuelo },
                { l: 'Asiento', v: selected.numero_asiento },
                { l: 'Clase', v: selected.clase },
                { l: 'Emisión', v: selected.fecha_emision },
              ].map(({ l, v }) => (
                <div key={l} style={{ background: 'var(--white-5)', borderRadius: 8, padding: '0.75rem' }}>
                  <div style={{ fontSize: '0.65rem', color: 'var(--white-40)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.3rem' }}>{l}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', letterSpacing: '0.06em', color: 'var(--sky-bright)' }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ background: 'white', borderRadius: 8, padding: '1rem', textAlign: 'center', marginBottom: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8,1fr)', gap: 2, justifyItems: 'center' }}>
                {selected.codigo_qr.split('').concat(Array(24).fill('x')).slice(0, 32).map((c, i) => (
                  <div key={i} style={{ width: 12, height: 12, background: (c !== 'x' && i % 3 !== 0) || i % 5 === 0 ? '#0a0c14' : '#fff', borderRadius: 1 }} />
                ))}
              </div>
              <div style={{ color: '#333', fontSize: '0.7rem', marginTop: '0.5rem', fontFamily: 'monospace' }}>{selected.numero_ticket}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
