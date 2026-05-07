import { useState } from 'react'
import { mockVuelos } from '../services/mockData'
import styles from './CrudPage.module.css'

const ESTADO_MAP = {
  'Programado': 'badge-sky',
  'En vuelo': 'badge-green',
  'Cancelado': 'badge-red',
  'Aterrizado': 'badge-gray',
}

export default function Vuelos() {
  const [vuelos, setVuelos] = useState(mockVuelos)
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null) // null | 'create' | {vuelo}
  const [form, setForm] = useState({})

  const filtered = vuelos.filter(v =>
    v.codigo_vuelo.toLowerCase().includes(search.toLowerCase()) ||
    v.destino.toLowerCase().includes(search.toLowerCase()) ||
    v.aeropuerto.toLowerCase().includes(search.toLowerCase())
  )

  const openCreate = () => {
    setForm({ codigo_vuelo: '', fecha_salida: '', hora_salida: '', hora_llegada: '', aeropuerto: '', destino: '', precio_base: '', capacidad: '', modelo: '', estado: 'Programado' })
    setModal('create')
  }
  const openEdit = (v) => { setForm({ ...v }); setModal(v) }

  const save = () => {
    if (modal === 'create') {
      setVuelos(prev => [...prev, { ...form, id_vuelo: Date.now(), asientos_disponibles: parseInt(form.capacidad) || 0, id_estado_vuelo: 1 }])
    } else {
      setVuelos(prev => prev.map(v => v.id_vuelo === modal.id_vuelo ? { ...v, ...form } : v))
    }
    setModal(null)
  }
  const del = (id) => setVuelos(prev => prev.filter(v => v.id_vuelo !== id))

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por código, ruta..." style={{ maxWidth: 320 }} />
        <button className="btn-primary" onClick={openCreate}>+ Nuevo Vuelo</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Ruta</th>
                <th>Fecha</th>
                <th>Horario</th>
                <th>Avión</th>
                <th>Precio</th>
                <th>Asientos</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(v => (
                <tr key={v.id_vuelo}>
                  <td>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', letterSpacing: '0.06em', color: 'var(--sky-bright)' }}>{v.codigo_vuelo}</span>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{v.aeropuerto.split('(')[1]?.replace(')', '') || ''} → {v.destino.split('(')[1]?.replace(')', '') || ''}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--white-40)' }}>{v.aeropuerto.split('(')[0]} → {v.destino.split('(')[0]}</div>
                  </td>
                  <td>{v.fecha_salida}</td>
                  <td>
                    <div style={{ fontWeight: 500 }}>{v.hora_salida}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--white-40)' }}>→ {v.hora_llegada}</div>
                  </td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--white-40)' }}>{v.modelo}</td>
                  <td style={{ fontWeight: 700, color: 'var(--green)' }}>${v.precio_base}</td>
                  <td>
                    <div className={styles.seatMini}>
                      <div className={styles.seatBar} style={{
                        width: `${Math.round((1 - v.asientos_disponibles / v.capacidad) * 100)}%`,
                        background: v.asientos_disponibles === 0 ? 'var(--red)' : v.asientos_disponibles < 20 ? 'var(--gold)' : 'var(--sky)'
                      }} />
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--white-40)', marginTop: '0.2rem' }}>{v.asientos_disponibles}/{v.capacidad}</div>
                  </td>
                  <td><span className={`badge ${ESTADO_MAP[v.estado] || 'badge-gray'}`}>{v.estado}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button className="btn-ghost" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => openEdit(v)}>Editar</button>
                      <button className="btn-danger" onClick={() => del(v.id_vuelo)}>✕</button>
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
                {modal === 'create' ? 'NUEVO VUELO' : 'EDITAR VUELO'}
              </h3>
              <button onClick={() => setModal(null)} style={{ background: 'none', color: 'var(--white-40)', fontSize: '1.2rem' }}>✕</button>
            </div>
            <div className={styles.formGrid}>
              {[
                { key: 'codigo_vuelo', label: 'Código de Vuelo' },
                { key: 'fecha_salida', label: 'Fecha Salida', type: 'date' },
                { key: 'hora_salida', label: 'Hora Salida', type: 'time' },
                { key: 'hora_llegada', label: 'Hora Llegada', type: 'time' },
                { key: 'aeropuerto', label: 'Aeropuerto Origen' },
                { key: 'destino', label: 'Destino' },
                { key: 'modelo', label: 'Modelo Avión' },
                { key: 'precio_base', label: 'Precio Base ($)', type: 'number' },
                { key: 'capacidad', label: 'Capacidad Total', type: 'number' },
              ].map(({ key, label, type = 'text' }) => (
                <div key={key} className={styles.formGroup}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--white-40)', letterSpacing: '0.06em', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>{label}</label>
                  <input type={type} value={form[key] || ''} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} />
                </div>
              ))}
              <div className={styles.formGroup}>
                <label style={{ fontSize: '0.75rem', color: 'var(--white-40)', letterSpacing: '0.06em', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Estado</label>
                <select value={form.estado || 'Programado'} onChange={e => setForm(p => ({ ...p, estado: e.target.value }))}>
                  {['Programado', 'En vuelo', 'Aterrizado', 'Cancelado'].map(s => <option key={s}>{s}</option>)}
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
