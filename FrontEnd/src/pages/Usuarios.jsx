import { useState } from 'react'
import { mockUsuarios } from '../services/mockData'
import styles from './CrudPage.module.css'

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState(mockUsuarios)
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState({})

  const filtered = usuarios.filter(u =>
    `${u.nombre} ${u.apellido} ${u.email}`.toLowerCase().includes(search.toLowerCase())
  )

  const openCreate = () => {
    setForm({ nombre: '', apellido: '', email: '', telefono: '', rol: 'Cliente', activo: true })
    setModal('create')
  }
  const openEdit = u => { setForm({ ...u }); setModal(u) }
  const save = () => {
    if (modal === 'create') setUsuarios(p => [...p, { ...form, id_usuario: Date.now(), fecha_registro: new Date().toISOString().slice(0, 10), reservas: 0 }])
    else setUsuarios(p => p.map(u => u.id_usuario === modal.id_usuario ? { ...u, ...form } : u))
    setModal(null)
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar usuario..." style={{ maxWidth: 300 }} />
        <button className="btn-primary" onClick={openCreate} style={{ marginLeft: 'auto' }}>+ Nuevo Usuario</button>
      </div>

      <div className={styles.cardGrid}>
        {filtered.map(u => (
          <div key={u.id_usuario} className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: `linear-gradient(135deg, hsl(${u.id_usuario * 47}, 70%, 55%), hsl(${u.id_usuario * 80}, 80%, 45%))`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, fontSize: '1.1rem', flexShrink: 0
              }}>
                {u.nombre[0]}{u.apellido[0]}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{u.nombre} {u.apellido}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--white-40)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.email}</div>
              </div>
              <span className={`badge ${u.activo ? 'badge-green' : 'badge-red'}`}>{u.activo ? 'Activo' : 'Inactivo'}</span>
            </div>
            <div>
              {[
                { l: 'Teléfono', v: u.telefono },
                { l: 'Rol', v: u.rol },
                { l: 'Reservas', v: u.reservas },
                { l: 'Registro', v: u.fecha_registro },
              ].map(({ l, v }) => (
                <div key={l} className={styles.infoRow}>
                  <span className={styles.infoLabel}>{l}</span>
                  <span className={styles.infoVal}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
              <button className="btn-ghost" style={{ flex: 1, justifyContent: 'center', padding: '0.5rem' }} onClick={() => openEdit(u)}>Editar</button>
              <button className="btn-danger" onClick={() => setUsuarios(p => p.filter(x => x.id_usuario !== u.id_usuario))}>✕</button>
            </div>
          </div>
        ))}
      </div>

      {modal !== null && (
        <div className={styles.overlay} onClick={() => setModal(null)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', letterSpacing: '0.04em' }}>
                {modal === 'create' ? 'NUEVO USUARIO' : 'EDITAR USUARIO'}
              </h3>
              <button onClick={() => setModal(null)} style={{ background: 'none', color: 'var(--white-40)', fontSize: '1.2rem' }}>✕</button>
            </div>
            <div className={styles.formGrid}>
              {[
                { key: 'nombre', label: 'Nombre' },
                { key: 'apellido', label: 'Apellido' },
                { key: 'email', label: 'Email', type: 'email' },
                { key: 'telefono', label: 'Teléfono' },
              ].map(({ key, label, type = 'text' }) => (
                <div key={key}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--white-40)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '0.4rem' }}>{label}</label>
                  <input type={type} value={form[key] || ''} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--white-40)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '0.4rem' }}>Rol</label>
                <select value={form.rol || 'Cliente'} onChange={e => setForm(p => ({ ...p, rol: e.target.value }))}>
                  {['Cliente', 'Administrador', 'Agente'].map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--white-40)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '0.4rem' }}>Estado</label>
                <select value={form.activo ? 'Activo' : 'Inactivo'} onChange={e => setForm(p => ({ ...p, activo: e.target.value === 'Activo' }))}>
                  {['Activo', 'Inactivo'].map(s => <option key={s}>{s}</option>)}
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
