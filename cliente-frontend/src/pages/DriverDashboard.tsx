import React, { useState } from 'react';

// 📝 Definimos los tipos de datos para TypeScript
interface Viaje {
  id: number;
  ruta: string;
  hora: string;
  pasajerosCount: number;
  estado: 'Pendiente' | 'En Ruta' | 'Finalizado';
}

interface Pasajero {
  cedula: string;
  nombre: string;
  asiento: number;
  verificado: boolean;
}

interface DiccionarioPasajeros {
  [key: number]: Pasajero[];
}

export default function DriverDashboard(): React.JSX.Element {
  // Estado para controlar qué sección del menú lateral está activa
  const [seccionActiva, setSeccionActiva] = useState<'rutas' | 'perfil' | 'historial'>('rutas');

  // Estados de datos de los viajes y pasajeros
  const [viajes, setViajes] = useState<Viaje[]>([
    { id: 1, ruta: "Quito - Carcelén", hora: "08:00 AM", pasajerosCount: 12, estado: "Pendiente" },
    { id: 2, ruta: "Quito - Valle de los Chillos", hora: "14:30 PM", pasajerosCount: 25, estado: "Pendiente" }
  ]);

  const [viajeSeleccionado, setViajeSeleccionado] = useState<number | null>(null);

  const pasajerosPorViajeInicial: DiccionarioPasajeros = {
    1: [
      { cedula: "1725489631", nombre: "Fabricio Paucar", asiento: 5, verificado: false },
      { cedula: "1756321452", nombre: "Ana Altamirano", asiento: 6, verificado: true }
    ],
    2: [
      { cedula: "1712457893", nombre: "Carlos Ortiz", asiento: 1, verificado: false },
      { cedula: "1723568944", nombre: "María Belén", asiento: 2, verificado: false }
    ]
  };

  const [listaPasajeros, setListaPasajeros] = useState<DiccionarioPasajeros>(pasajerosPorViajeInicial);

  // Funciones interactivas de los botones
  const handleIniciarViaje = (id: number): void => {
    setViajes(viajes.map(v => v.id === id ? { ...v, estado: "En Ruta" } : v));
    alert(`🚌 ¡Viaje ${id} iniciado! El estado cambió a En Ruta.`);
  };

  const handleFinalizarViaje = (id: number): void => {
    setViajes(viajes.map(v => v.id === id ? { ...v, estado: "Finalizado" } : v));
    alert(`✅ Viaje ${id} completado. ¡Buen trabajo!`);
  };

  const handleVerPasajeros = (id: number): void => {
    setViajeSeleccionado(id);
  };

  const handleVerificarPasajero = (viajeId: number, cedula: string): void => {
    const actualizados = { ...listaPasajeros };
    actualizados[viajeId] = actualizados[viajeId].map(p => 
      p.cedula === cedula ? { ...p, verificado: true } : p
    );
    setListaPasajeros(actualizados);
    alert(`👤 Pasajero con Cédula ${cedula} verificado a bordo.`);
  };

  // Función para cerrar sesión de prueba
  const handleCerrarSesion = () => {
    localStorage.clear();
    window.location.reload(); 
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f6f9' }}>
      
      {/* 🧭 PANEL LATERAL (SLIDE BAR / SIDEBAR) */}
      <div style={{ width: '260px', backgroundColor: '#2c3e50', color: 'white', display: 'flex', flexDirection: 'column', boxShadow: '2px 0 5px rgba(0,0,0,0.1)' }}>
        
        {/* Encabezado del Sidebar */}
        <div style={{ padding: '24px', textAlign: 'center', backgroundColor: '#1a252f', borderBottom: '1px solid #34495e' }}>
          <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', color: '#2ecc71' }}>🚌 Sistema TransYavirac</h3>
          <span style={{ fontSize: '12px', color: '#bdc3c7', blockquote: 'true' }}>Rol: Chofer Profesional</span>
        </div>

        {/* Opciones del Menú */}
        <div style={{ flex: 1, padding: '15px 0' }}>
          <button 
            onClick={() => setSeccionActiva('rutas')}
            style={{ width: '100%', padding: '12px 20px', textAlign: 'left', background: seccionActiva === 'rutas' ? '#34495e' : 'none', border: 'none', color: 'white', fontSize: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', borderLeft: seccionActiva === 'rutas' ? '4px solid #2ecc71' : '4px solid transparent' }}
          >
            📋 Mis Rutas Asignadas
          </button>
          
          <button 
            onClick={() => setSeccionActiva('historial')}
            style={{ width: '100%', padding: '12px 20px', textAlign: 'left', background: seccionActiva === 'historial' ? '#34495e' : 'none', border: 'none', color: 'white', fontSize: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', borderLeft: seccionActiva === 'historial' ? '4px solid #2ecc71' : '4px solid transparent' }}
          >
            ⏳ Historial de Viajes
          </button>

          <button 
            onClick={() => setSeccionActiva('perfil')}
            style={{ width: '100%', padding: '12px 20px', textAlign: 'left', background: seccionActiva === 'perfil' ? '#34495e' : 'none', border: 'none', color: 'white', fontSize: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', borderLeft: seccionActiva === 'perfil' ? '4px solid #2ecc71' : '4px solid transparent' }}
          >
            👤 Mi Perfil
          </button>
        </div>

        {/* Botón Cerrar Sesión en la base del Sidebar */}
        <div style={{ padding: '20px', borderTop: '1px solid #34495e' }}>
          <button 
            onClick={handleCerrarSesion}
            style={{ width: '100%', padding: '10px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            🚪 Cerrar Sesión
          </button>
        </div>
      </div>

      {/* 💻 CONTENIDO PRINCIPAL DINÁMICO */}
      <div style={{ flex: 1, padding: '30px', overflowY: 'auto' }}>
        
        {/* SECCIÓN 1: MIS RUTAS (Tu lógica e interfaz original) */}
        {seccionActiva === 'rutas' && (
          <div>
            <h2 style={{ borderBottom: '2px solid #2ecc71', paddingBottom: '10px', color: '#2c3e50', marginTop: 0 }}>
              Panel de Operaciones
            </h2>
            <h3 style={{ color: '#34495e', marginTop: '20px' }}>📋 Rutas del Día</h3>
            
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px', backgroundColor: 'white', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', borderRadius: '8px', overflow: 'hidden' }}>
              <thead>
                <tr style={{ backgroundColor: '#2ecc71', color: 'white', textAlign: 'left' }}>
                  <th style={{ padding: '12px' }}>Ruta</th>
                  <th style={{ padding: '12px' }}>Hora Salida</th>
                  <th style={{ padding: '12px' }}>Pasajeros</th>
                  <th style={{ padding: '12px' }}>Estado</th>
                  <th style={{ padding: '12px' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {viajes.map((v) => (
                  <tr key={v.id} style={{ borderBottom: '1px solid #ddd' }}>
                    <td style={{ padding: '12px', fontWeight: 'bold' }}>{v.ruta}</td>
                    <td style={{ padding: '12px' }}>{v.hora}</td>
                    <td style={{ padding: '12px' }}>{v.pasajerosCount} registrados</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold',
                        backgroundColor: v.estado === 'Pendiente' ? '#f1c40f' : v.estado === 'En Ruta' ? '#3498db' : '#2ecc71',
                        color: v.estado === 'Pendiente' ? '#333' : 'white'
                      }}>
                        {v.estado}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      {v.estado === "Pendiente" && (
                        <button onClick={() => handleIniciarViaje(v.id)} style={{ marginRight: '8px', padding: '6px 12px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                          ▶️ Iniciar
                        </button>
                      )}
                      {v.estado === "En Ruta" && (
                        <button onClick={() => handleFinalizarViaje(v.id)} style={{ marginRight: '8px', padding: '6px 12px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                          🛑 Finalizar
                        </button>
                      )}
                      <button onClick={() => handleVerPasajeros(v.id)} style={{ padding: '6px 12px', backgroundColor: '#2c3e50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        👥 Pasajeros
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* CONTROL DE PASAJEROS */}
            {viajeSeleccionado !== null && (
              <div style={{ marginTop: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: 'white', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                <h3 style={{ color: '#2c3e50', marginTop: '0' }}>
                  👥 Control de Abordaje - {viajes.find(v => v.id === viajeSeleccionado)?.ruta}
                </h3>
                
                <ul style={{ listStyleType: 'none', padding: '0', marginTop: '15px' }}>
                  {listaPasajeros[viajeSeleccionado]?.map((p) => (
                    <li key={p.cedula} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', marginBottom: '8px', backgroundColor: '#f8f9fa', borderRadius: '4px', borderLeft: p.verificado ? '5px solid #2ecc71' : '5px solid #e74c3c' }}>
                      <div>
                        <strong>{p.nombre}</strong> <span style={{ color: '#7f8c8d', fontSize: '13px' }}>(Cédula: {p.cedula})</span>
                        <br />
                        <small>Asiento: #{p.asiento}</small>
                      </div>
                      <div>
                        {p.verificado ? (
                          <span style={{ color: '#2ecc71', fontWeight: 'bold' }}>✅ A bordo</span>
                        ) : (
                          <button onClick={() => handleVerificarPasajero(viajeSeleccionado, p.cedula)} style={{ padding: '6px 12px', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                            ✔ Validar
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* SECCIÓN 2: HISTORIAL DE VIAJES */}
        {seccionActiva === 'historial' && (
          <div>
            <h2 style={{ borderBottom: '2px solid #3498db', paddingBottom: '10px', color: '#2c3e50', marginTop: 0 }}>
              Historial de Viajes Realizados
            </h2>
            <p style={{ color: '#7f8c8d' }}>Aquí se guardan las bitácoras anteriores consolidadas de la base de datos:</p>
            <div style={{ padding: '20px', backgroundColor: 'white', borderRadius: '8px', border: '1px dashed #ccc', marginTop: '15px', color: '#95a5a6' }}>
              🗄️ No tienes viajes cerrados en la jornada actual.
            </div>
          </div>
        )}

        {/* SECCIÓN 3: MI PERFIL */}
        {seccionActiva === 'perfil' && (
          <div>
            <h2 style={{ borderBottom: '2px solid #f1c40f', paddingBottom: '10px', color: '#2c3e50', marginTop: 0 }}>
              Mi Perfil Profesional
            </h2>
            <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', marginTop: '15px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
              <p><strong>Nombre del Operador:</strong> Ulises (Pruebas)</p>
              <p><strong>Licencia Tipo:</strong> Profesional E</p>
              <p><strong>Unidad Asignada:</strong> Autobús Nro. 14</p>
              <button onClick={() => alert('Función para actualizar datos disponible en la siguiente fase.')} style={{ padding: '8px 16px', backgroundColor: '#2c3e50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Editar Información
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}