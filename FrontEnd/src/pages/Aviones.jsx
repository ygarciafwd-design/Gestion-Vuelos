import { useState } from 'react'
import { mockAviones } from '../services/mockData'
import styles from './CrudPage.module.css'

export default function Aviones() {
  const [aviones, setAviones] = useState(mockAviones)
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState({})

  const openCreate = () => { setForm({ modelo: '', aerolinea: 'SkyLine Airways', capacidad_total: '', anio_fabricacion: '', estado: 'Activo' }); setModal('create') }
  const openEdit = a => { setForm({ ...a }); setModal(a) }
  const save = () => {
    if (modal === 'create') setAviones(p => [...p, { ...form, id_avion: Date.now(), vuelos_asignados: 0 }])
    else setAviones(p => p.map(a => a.id_avion === modal.id_avion ? { ...a, ...form } : a))
    setModal(null)
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <h2 style={{ flex: 1 }}><span className="section-label">Flota · {aviones.length} aeronaves</span></h2>
        <button className="btn-primary" onClick={openCreate}>+ Nuevo Avión</button>
      </div>

      <div className={styles.cardGrid}>
        {aviones.map(a => (
          <div key={a.id_avion} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', letterSpacing: '0.06em' }}>{a.modelo}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--white-40)' }}>{a.aerolinea}</div>
              </div>
              <span className={`badge ${a.estado === 'Activo' ? 'badge-green' : a.estado === 'En mantenimiento' ? 'badge-gold' : 'badge-red'}`}>{a.estado}</span>
            </div>
            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--sky-bright)', letterSpacing: '0.04em' }}>{a.capacidad_total}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--white-40)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Asientos</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--gold)', letterSpacing: '0.04em' }}>{a.anio_fabricacion}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--white-40)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Año Fab.</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: a.vuelos_asignados > 0 ? 'var(--green)' : 'var(--white-40)', letterSpacing: '0.04em' }}>{a.vuelos_asignados}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--white-40)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Vuelos</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className="btn-ghost" style={{ flex: 1, justifyContent: 'center', padding: '0.5rem' }} onClick={() => openEdit(a)}>Editar</button>
              <button className="btn-danger" onClick={() => setAviones(p => p.filter(x => x.id_avion !== a.id_avion))}>✕</button>
            </div>
          </div>
        ))}
      </div>

      {modal !== null && (
        <div className={styles.overlay} onClick={() => setModal(null)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', letterSpacing: '0.04em' }}>
                {modal === 'create' ? 'NUEVO AVIÓN' : 'EDITAR AVIÓN'}
              </h3>
              <button onClick={() => setModal(null)} style={{ background: 'none', color: 'var(--white-40)', fontSize: '1.2rem' }}>✕</button>
            </div>
            <div className={styles.formGrid}>
              {[
                { key: 'modelo', label: 'Modelo' },
                { key: 'aerolinea', label: 'Aerolínea' },
                { key: 'capacidad_total', label: 'Capacidad Total', type: 'number' },
                { key: 'anio_fabricacion', label: 'Año Fabricación', type: 'number' },
              ].map(({ key, label, type = 'text' }) => (
                <div key={key}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--white-40)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '0.4rem' }}>{label}</label>
                  <input type={type} value={form[key] || ''} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--white-40)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '0.4rem' }}>Estado</label>
                <select value={form.estado || 'Activo'} onChange={e => setForm(p => ({ ...p, estado: e.target.value }))}>
                  {['Activo', 'En mantenimiento', 'Retirado'].map(s => <option key={s}>{s}</option>)}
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
