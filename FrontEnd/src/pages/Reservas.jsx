import { useState } from 'react'
import { mockReservas } from '../services/mockData'
import styles from './CrudPage.module.css'

const ESTADOS = ['Todas', 'Confirmada', 'Pendiente', 'Cancelada', 'Reembolsada']

export default function Reservas() {
  const [reservas, setReservas] = useState(mockReservas)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('Todas')
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState({})

  const filtered = reservas.filter(r => {
    const matchSearch = r.codigo_reserva.toLowerCase().includes(search.toLowerCase()) || r.nombre_usuario.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'Todas' || r.estado === filter
    return matchSearch && matchFilter
  })

  const openCreate = () => {
    setForm({ codigo_reserva: `RSV-2026-${String(Date.now()).slice(-4)}`, cantidad_pasajeros: 1, precio_total: '', nombre_usuario: '', vuelo: '', ruta: '', estado: 'Pendiente', fecha_reserva: new Date().toISOString().slice(0, 10) })
    setModal('create')
  }
  const openEdit = r => { setForm({ ...r }); setModal(r) }

  const save = () => {
    if (modal === 'create') setReservas(p => [...p, { ...form, id_reserva: Date.now() }])
    else setReservas(p => p.map(r => r.id_reserva === modal.id_reserva ? { ...r, ...form } : r))
    setModal(null)
  }

  const totalIngresos = filtered.filter(r => r.estado === 'Confirmada').reduce((s, r) => s + r.precio_total, 0)

  return (
    <div className={styles.page}>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
        {[
          { label: 'Total Reservas', val: reservas.length, color: 'var(--sky-bright)' },
          { label: 'Confirmadas', val: reservas.filter(r => r.estado === 'Confirmada').length, color: 'var(--green)' },
          { label: 'Pendientes', val: reservas.filter(r => r.estado === 'Pendiente').length, color: 'var(--gold)' },
          { label: 'Ingresos Confirmados', val: `$${totalIngresos.toFixed(2)}`, color: 'var(--green)' },
        ].map(({ label, val, color }) => (
          <div key={label} className="card" style={{ flex: '1 0 160px', padding: '1rem 1.25rem' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--white-40)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>{label}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color, letterSpacing: '0.04em' }}>{val}</div>
          </div>
        ))}
      </div>

      <div className={styles.toolbar}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por código o pasajero..." style={{ maxWidth: 280 }} />
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          {ESTADOS.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              style={{ padding: '0.5rem 0.85rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', border: '1px solid',
                background: filter === s ? 'var(--sky)' : 'transparent',
                color: filter === s ? 'white' : 'var(--white-40)',
                borderColor: filter === s ? 'var(--sky)' : 'rgba(255,255,255,0.1)',
                transition: 'all 0.15s'
              }}>{s}</button>
          ))}
        </div>
        <button className="btn-primary" onClick={openCreate} style={{ marginLeft: 'auto' }}>+ Nueva Reserva</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead><tr><th>Código</th><th>Pasajero</th><th>Vuelo/Ruta</th><th>Fecha</th><th>Pax</th><th>Total</th><th>Estado</th><th>Acciones</th></tr></thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id_reserva}>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--sky-bright)' }}>{r.codigo_reserva}</td>
                  <td style={{ fontWeight: 600 }}>{r.nombre_usuario}</td>
                  <td>
                    <div style={{ fontWeight: 500 }}>{r.vuelo}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--white-40)' }}>{r.ruta}</div>
                  </td>
                  <td style={{ fontSize: '0.85rem', color: 'var(--white-40)' }}>{r.fecha_reserva}</td>
                  <td style={{ textAlign: 'center', fontWeight: 600 }}>{r.cantidad_pasajeros}</td>
                  <td style={{ fontWeight: 700, color: 'var(--green)' }}>${r.precio_total?.toFixed(2)}</td>
                  <td><span className={`badge ${r.estado === 'Confirmada' ? 'badge-green' : r.estado === 'Pendiente' ? 'badge-gold' : r.estado === 'Cancelada' ? 'badge-red' : 'badge-gray'}`}>{r.estado}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button className="btn-ghost" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => openEdit(r)}>Editar</button>
                      <button className="btn-danger" onClick={() => setReservas(p => p.filter(x => x.id_reserva !== r.id_reserva))}>✕</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal !== null && (
        <div className={styles.overlay} onClick={() => setModal(null)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', letterSpacing: '0.04em' }}>
                {modal === 'create' ? 'NUEVA RESERVA' : 'EDITAR RESERVA'}
              </h3>
              <button onClick={() => setModal(null)} style={{ background: 'none', color: 'var(--white-40)', fontSize: '1.2rem' }}>✕</button>
            </div>
            <div className={styles.formGrid}>
              {[
                { key: 'codigo_reserva', label: 'Código Reserva' },
                { key: 'nombre_usuario', label: 'Pasajero' },
                { key: 'vuelo', label: 'Código Vuelo' },
                { key: 'ruta', label: 'Ruta' },
                { key: 'fecha_reserva', label: 'Fecha', type: 'date' },
                { key: 'cantidad_pasajeros', label: 'Pasajeros', type: 'number' },
                { key: 'precio_total', label: 'Precio Total ($)', type: 'number' },
              ].map(({ key, label, type = 'text' }) => (
                <div key={key}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--white-40)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '0.4rem' }}>{label}</label>
                  <input type={type} value={form[key] || ''} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--white-40)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '0.4rem' }}>Estado</label>
                <select value={form.estado || 'Pendiente'} onChange={e => setForm(p => ({ ...p, estado: e.target.value }))}>
                  {['Confirmada', 'Pendiente', 'Cancelada', 'Reembolsada'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button className="btn-ghost" onClick={() => setModal(null)}>Cancelar</button>
              <button className="btn-primary" onClick={save}>Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
