// Mock data simulating backend from ERD

export const mockVuelos = [
  { id_vuelo: 1, codigo_vuelo: 'SL-001', fecha_salida: '2026-05-10', fecha_llegada: '2026-05-10', hora_salida: '06:30', hora_llegada: '09:45', duracion_estimada: 195, capacidad: 180, asientos_disponibles: 42, precio_base: 189.99, aeropuerto: 'San José (SJO)', destino: 'Miami (MIA)', aerolinea: 'SkyLine', modelo: 'Boeing 737-800', id_estado_vuelo: 1, estado: 'Programado' },
  { id_vuelo: 2, codigo_vuelo: 'SL-002', fecha_salida: '2026-05-10', fecha_llegada: '2026-05-10', hora_salida: '10:15', hora_llegada: '14:20', duracion_estimada: 245, capacidad: 220, asientos_disponibles: 8, precio_base: 320.00, aeropuerto: 'San José (SJO)', destino: 'Bogotá (BOG)', aerolinea: 'SkyLine', modelo: 'Airbus A320', id_estado_vuelo: 1, estado: 'Programado' },
  { id_vuelo: 3, codigo_vuelo: 'SL-003', fecha_salida: '2026-05-11', fecha_llegada: '2026-05-11', hora_salida: '14:00', hora_llegada: '18:55', duracion_estimada: 295, capacidad: 200, asientos_disponibles: 0, precio_base: 275.50, aeropuerto: 'Liberia (LIR)', destino: 'Ciudad de México (MEX)', aerolinea: 'SkyLine', modelo: 'Boeing 737-MAX', id_estado_vuelo: 2, estado: 'En vuelo' },
  { id_vuelo: 4, codigo_vuelo: 'SL-004', fecha_salida: '2026-05-12', fecha_llegada: '2026-05-12', hora_salida: '07:45', hora_llegada: '11:30', duracion_estimada: 225, capacidad: 160, asientos_disponibles: 95, precio_base: 145.00, aeropuerto: 'San José (SJO)', destino: 'Lima (LIM)', aerolinea: 'SkyLine', modelo: 'Airbus A319', id_estado_vuelo: 1, estado: 'Programado' },
  { id_vuelo: 5, codigo_vuelo: 'SL-005', fecha_salida: '2026-05-09', fecha_llegada: '2026-05-09', hora_salida: '22:00', hora_llegada: '06:30', duracion_estimada: 390, capacidad: 280, asientos_disponibles: 0, precio_base: 540.00, aeropuerto: 'San José (SJO)', destino: 'Madrid (MAD)', aerolinea: 'SkyLine', modelo: 'Boeing 787-9', id_estado_vuelo: 3, estado: 'Cancelado' },
  { id_vuelo: 6, codigo_vuelo: 'SL-006', fecha_salida: '2026-05-13', fecha_llegada: '2026-05-13', hora_salida: '11:00', hora_llegada: '14:15', duracion_estimada: 195, capacidad: 180, asientos_disponibles: 67, precio_base: 199.00, aeropuerto: 'San José (SJO)', destino: 'Panamá (PTY)', aerolinea: 'SkyLine', modelo: 'Boeing 737-800', id_estado_vuelo: 1, estado: 'Programado' },
];

export const mockReservas = [
  { id_reserva: 1, codigo_reserva: 'RSV-2026-0001', fecha_reserva: '2026-05-01', cantidad_pasajeros: 2, precio_total: 379.98, id_usuario: 2, nombre_usuario: 'María García', vuelo: 'SL-001', ruta: 'SJO → MIA', id_estado_reserva: 1, estado: 'Confirmada' },
  { id_reserva: 2, codigo_reserva: 'RSV-2026-0002', fecha_reserva: '2026-05-02', cantidad_pasajeros: 1, precio_total: 320.00, id_usuario: 3, nombre_usuario: 'Carlos López', vuelo: 'SL-002', ruta: 'SJO → BOG', id_estado_reserva: 2, estado: 'Pendiente' },
  { id_reserva: 3, codigo_reserva: 'RSV-2026-0003', fecha_reserva: '2026-05-03', cantidad_pasajeros: 3, precio_total: 826.50, id_usuario: 4, nombre_usuario: 'Ana Martínez', vuelo: 'SL-003', ruta: 'LIR → MEX', id_estado_reserva: 3, estado: 'Cancelada' },
  { id_reserva: 4, codigo_reserva: 'RSV-2026-0004', fecha_reserva: '2026-05-04', cantidad_pasajeros: 4, precio_total: 580.00, id_usuario: 5, nombre_usuario: 'Pedro Jiménez', vuelo: 'SL-004', ruta: 'SJO → LIM', id_estado_reserva: 1, estado: 'Confirmada' },
  { id_reserva: 5, codigo_reserva: 'RSV-2026-0005', fecha_reserva: '2026-05-05', cantidad_pasajeros: 2, precio_total: 1080.00, id_usuario: 6, nombre_usuario: 'Laura Rodríguez', vuelo: 'SL-005', ruta: 'SJO → MAD', id_estado_reserva: 4, estado: 'Reembolsada' },
];

export const mockUsuarios = [
  { id_usuario: 1, nombre: 'Admin', apellido: 'Sistema', email: 'admin@skyline.com', telefono: '+506 2200-0000', fecha_registro: '2025-01-01', ultimo_acceso: '2026-05-07', activo: true, rol: 'Administrador', reservas: 0 },
  { id_usuario: 2, nombre: 'María', apellido: 'García', email: 'maria@email.com', telefono: '+506 8800-1234', fecha_registro: '2026-01-15', ultimo_acceso: '2026-05-06', activo: true, rol: 'Cliente', reservas: 3 },
  { id_usuario: 3, nombre: 'Carlos', apellido: 'López', email: 'carlos@email.com', telefono: '+506 8800-5678', fecha_registro: '2026-02-20', ultimo_acceso: '2026-05-05', activo: true, rol: 'Cliente', reservas: 1 },
  { id_usuario: 4, nombre: 'Ana', apellido: 'Martínez', email: 'ana@email.com', telefono: '+506 8800-9012', fecha_registro: '2026-03-10', ultimo_acceso: '2026-05-04', activo: false, rol: 'Cliente', reservas: 2 },
  { id_usuario: 5, nombre: 'Pedro', apellido: 'Jiménez', email: 'pedro@email.com', telefono: '+506 8800-3456', fecha_registro: '2026-03-25', ultimo_acceso: '2026-05-07', activo: true, rol: 'Cliente', reservas: 4 },
];

export const mockAviones = [
  { id_avion: 1, modelo: 'Boeing 737-800', aerolinea: 'SkyLine Airways', capacidad_total: 180, anio_fabricacion: 2018, estado: 'Activo', vuelos_asignados: 3 },
  { id_avion: 2, modelo: 'Airbus A320', aerolinea: 'SkyLine Airways', capacidad_total: 220, anio_fabricacion: 2020, estado: 'Activo', vuelos_asignados: 2 },
  { id_avion: 3, modelo: 'Boeing 737-MAX', aerolinea: 'SkyLine Airways', capacidad_total: 200, anio_fabricacion: 2022, estado: 'En mantenimiento', vuelos_asignados: 0 },
  { id_avion: 4, modelo: 'Boeing 787-9', aerolinea: 'SkyLine Airways', capacidad_total: 280, anio_fabricacion: 2019, estado: 'Activo', vuelos_asignados: 1 },
  { id_avion: 5, modelo: 'Airbus A319', aerolinea: 'SkyLine Airways', capacidad_total: 160, anio_fabricacion: 2017, estado: 'Activo', vuelos_asignados: 2 },
];

export const mockAeropuertos = [
  { id_aeropuerto: 1, nombre: 'Aeropuerto Internacional Juan Santamaría', ciudad: 'San José', pais: 'Costa Rica', codigo_de_vuelo: 'SJO', zona_horaria: 'America/Costa_Rica', vuelos: 28 },
  { id_aeropuerto: 2, nombre: 'Aeropuerto Internacional Daniel Oduber', ciudad: 'Liberia', pais: 'Costa Rica', codigo_de_vuelo: 'LIR', zona_horaria: 'America/Costa_Rica', vuelos: 8 },
  { id_aeropuerto: 3, nombre: 'Miami International Airport', ciudad: 'Miami', pais: 'USA', codigo_de_vuelo: 'MIA', zona_horaria: 'America/New_York', vuelos: 15 },
  { id_aeropuerto: 4, nombre: 'El Dorado International', ciudad: 'Bogotá', pais: 'Colombia', codigo_de_vuelo: 'BOG', zona_horaria: 'America/Bogota', vuelos: 10 },
  { id_aeropuerto: 5, nombre: 'Benito Juárez International', ciudad: 'Ciudad de México', pais: 'México', codigo_de_vuelo: 'MEX', zona_horaria: 'America/Mexico_City', vuelos: 12 },
];

export const mockTickets = [
  { id_ticket: 1, numero_ticket: 'TKT-2026-00001', numero_asiento: '12A', clase: 'Económica', codigo_qr: 'QR-ABC123', fecha_emision: '2026-05-01', id_reserva: 1, vuelo: 'SL-001', pasajero: 'María García' },
  { id_ticket: 2, numero_ticket: 'TKT-2026-00002', numero_asiento: '12B', clase: 'Económica', codigo_qr: 'QR-DEF456', fecha_emision: '2026-05-01', id_reserva: 1, vuelo: 'SL-001', pasajero: 'José García' },
  { id_ticket: 3, numero_ticket: 'TKT-2026-00003', numero_asiento: '3C', clase: 'Business', codigo_qr: 'QR-GHI789', fecha_emision: '2026-05-02', id_reserva: 2, vuelo: 'SL-002', pasajero: 'Carlos López' },
];

export const mockPagos = [
  { id_pago: 1, monto: 379.98, metodo_pago: 'Tarjeta Crédito', fecha_pago: '2026-05-01', numero_transaccion: 'TXN-20260501-001', id_reserva: 1, codigo_reserva: 'RSV-2026-0001', estado: 'Completado' },
  { id_pago: 2, monto: 320.00, metodo_pago: 'PayPal', fecha_pago: '2026-05-02', numero_transaccion: 'TXN-20260502-002', id_reserva: 2, codigo_reserva: 'RSV-2026-0002', estado: 'Pendiente' },
  { id_pago: 3, monto: 826.50, metodo_pago: 'Tarjeta Débito', fecha_pago: '2026-05-03', numero_transaccion: 'TXN-20260503-003', id_reserva: 3, codigo_reserva: 'RSV-2026-0003', estado: 'Reembolsado' },
  { id_pago: 4, monto: 580.00, metodo_pago: 'Tarjeta Crédito', fecha_pago: '2026-05-04', numero_transaccion: 'TXN-20260504-004', id_reserva: 4, codigo_reserva: 'RSV-2026-0004', estado: 'Completado' },
];

export const dashboardStats = {
  vuelos_hoy: 8,
  reservas_activas: 342,
  ingresos_mes: 128450.75,
  pasajeros_hoy: 1284,
  ocupacion_promedio: 76,
  vuelos_cancelados: 2,
};
