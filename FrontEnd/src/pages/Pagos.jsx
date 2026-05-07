import { useState } from 'react'
import { mockPagos } from '../services/mockData'
import styles from './CrudPage.module.css'

const METODOS = { 'Tarjeta Crédito': '◆', 'Tarjeta Débito': '◇', 'PayPal': '●', 'Transferencia': '▷' }

export default function Pagos() {
  const [pagos] = useState(mockPagos)

  const totalCompletados = pagos.filter(p => p.estado === 'Completado').reduce((s, p) => s + p.monto, 0)
  const totalPendiente = pagos.filter(p => p.estado === 'Pendiente').reduce((s, p) => s + p.monto, 0)
  const totalReembolsado = pagos.filter(p => p.estado === 'Reembolsado').reduce((s, p) => s + p.monto, 0)

  return (
    <div className={styles.page}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '0.5rem' }}>
        {[
          { label: 'Cobrado', val: `$${totalCompletados.toFixed(2)}`, color: 'var(--green)', icon: '◆' },
          { label: 'Pendiente', val: `$${totalPendiente.toFixed(2)}`, color: 'var(--gold)', icon: '◉' },
          { label: 'Reembolsado', val: `$${totalReembolsado.toFixed(2)}`, color: 'var(--red)', icon: '◈' },
        ].map(({ label, val, color, icon }) => (
          <div key={label} className="card" style={{ padding: '1.25rem 1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <span style={{ color, fontSize: '0.85rem' }}>{icon}</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--white-40)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</span>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', letterSpacing: '0.04em', color }}>{val}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table>
          <thead><tr><th>Transacción</th><th>Reserva</th><th>Método</th><th>Monto</th><th>Fecha</th><th>Estado</th></tr></thead>
          <tbody>
            {pagos.map(p => (
              <tr key={p.id_pago}>
                <td style={{ fontFamily: 'monospace', fontSize: '0.78rem', color: 'var(--sky-bright)' }}>{p.numero_transaccion}</td>
                <td style={{ fontSize: '0.82rem', color: 'var(--white-40)' }}>{p.codigo_reserva}</td>
                <td>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--sky-bright)' }}>{METODOS[p.metodo_pago] || '●'}</span>
                    {p.metodo_pago}
                  </span>
                </td>
                <td style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', letterSpacing: '0.04em', color: p.estado === 'Reembolsado' ? 'var(--red)' : 'var(--green)' }}>
                  {p.estado === 'Reembolsado' ? '-' : ''}${p.monto.toFixed(2)}
                </td>
                <td style={{ fontSize: '0.82rem', color: 'var(--white-40)' }}>{p.fecha_pago}</td>
                <td>
                  <span className={`badge ${p.estado === 'Completado' ? 'badge-green' : p.estado === 'Pendiente' ? 'badge-gold' : 'badge-red'}`}>{p.estado}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
