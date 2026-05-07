import { useState } from 'react'
import { mockAeropuertos } from '../services/mockData'
import styles from './CrudPage.module.css'

export default function Aeropuertos() {
  const [aeropuertos, setAeropuertos] = useState(mockAeropuertos)
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState({})
  const [search, setSearch] = useState('')

  const filtered = aeropuertos.filter(a =>
    `${a.nombre} ${a.ciudad} ${a.codigo_de_vuelo}`.toLowerCase().includes(search.toLowerCase())
  )

  const openCreate = () => { setForm({ nombre: '', ciudad: '', pais: '', codigo_de_vuelo: '', zona_horaria: '' }); setModal('create') }
  const openEdit = a => { setForm({ ...a }); setModal(a) }
  const save = () => {
    if (modal === 'create') setAeropuertos(p => [...p, { ...form, id_aeropuerto: Date.now(), vuelos: 0 }])
    else setAeropuertos(p => p.map(a => a.id_aeropuerto === modal.id_aeropuerto ? { ...a, ...form } : a))
    setModal(null)
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar aeropuerto..." style={{ maxWidth: 300 }} />
        <button className="btn-primary" onClick={openCreate} style={{ marginLeft: 'auto' }}>+ Nuevo Aeropuerto</button>
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table>
          <thead><tr><th>Código</th><th>Nombre</th><th>Ciudad</th><th>País</th><th>Zona Horaria</th><th>Vuelos</th><th>Acciones</th></tr></thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a.id_aeropuerto}>
                <td><span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', letterSpacing: '0.08em', color: 'var(--sky-bright)' }}>{a.codigo_de_vuelo}</span></td>
                <td style={{ fontWeight: 500, maxWidth: 200 }}>{a.nombre}</td>
                <td>{a.ciudad}</td>
                <td style={{ color: 'var(--white-40)' }}>{a.pais}</td>
                <td style={{ fontSize: '0.8rem', color: 'var(--white-40)' }}>{a.zona_horaria}</td>
                <td><span className="badge badge-sky">{a.vuelos} vuelos</span></td>
                <td>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button className="btn-ghost" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => openEdit(a)}>Editar</button>
                    <button className="btn-danger" onClick={() => setAeropuertos(p => p.filter(x => x.id_aeropuerto !== a.id_aeropuerto))}>✕</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal !== null && (
        <div className={styles.overlay} onClick={() => setModal(null)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', letterSpacing: '0.04em' }}>{modal === 'create' ? 'NUEVO AEROPUERTO' : 'EDITAR AEROPUERTO'}</h3>
              <button onClick={() => setModal(null)} style={{ background: 'none', color: 'var(--white-40)', fontSize: '1.2rem' }}>✕</button>
            </div>
            <div className={styles.formGrid}>
              {[
                { key: 'nombre', label: 'Nombre Completo' },
                { key: 'codigo_de_vuelo', label: 'Código IATA' },
                { key: 'ciudad', label: 'Ciudad' },
                { key: 'pais', label: 'País' },
                { key: 'zona_horaria', label: 'Zona Horaria' },
              ].map(({ key, label }) => (
                <div key={key} style={key === 'nombre' ? { gridColumn: '1 / -1' } : {}}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--white-40)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '0.4rem' }}>{label}</label>
                  <input value={form[key] || ''} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} />
                </div>
              ))}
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
