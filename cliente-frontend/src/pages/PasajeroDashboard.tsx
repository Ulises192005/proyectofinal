import React, { useState } from 'react';

interface RutaMock {
  id: number;
  cooperativa: string;
  origen: string;
  destino: string;
  horaSalida: string;
  asientosDisponibles: number;
  precio: number;
}

const PasajeroDashboard: React.FC = () => {
  const [seccionActiva, setSeccionActiva] = useState<string>('inicio');

  // Estados para la búsqueda de pasajes
  const [origen, setOrigen] = useState<string>('Terminal Quitumbe');
  const [destino, setDestino] = useState<string>('');
  const [fecha, setFecha] = useState<string>('');
  const [rutasEncontradas, setRutasEncontradas] = useState<RutaMock[]>([]);
  const [busquedaRealizada, setBusquedaRealizada] = useState<boolean>(false);

  // Recuperamos el usuario de forma segura
  const usuarioLocalStorage = localStorage.getItem('usuario');
  const usuarioLogueado = usuarioLocalStorage ? JSON.parse(usuarioLocalStorage) : { nombres: 'Pasajero' };

  // Datos quemados simulando la respuesta del backend de pasajes
  const buscarRutasFake = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destino || !fecha) {
      alert("Por favor selecciona un destino y una fecha.");
      return;
    }

    const mockData: RutaMock[] = [
      { id: 1, cooperativa: "Transportes Ecuador", origen: "Terminal Quitumbe", destino: destino, horaSalida: "06:30 AM", asientosDisponibles: 12, precio: 11.50 },
      { id: 2, cooperativa: "Flota Imbabura", origen: "Terminal Quitumbe", destino: destino, horaSalida: "10:15 AM", asientosDisponibles: 24, precio: 12.00 },
      { id: 3, cooperativa: "Cooperativa Panamericana", origen: "Terminal Quitumbe", destino: destino, horaSalida: "15:45 PM", asientosDisponibles: 5, precio: 14.25 },
    ];

    setRutasEncontradas(mockData);
    setBusquedaRealizada(true);
  };

  const seleccionarAsientoFake = (rutaId: number) => {
    alert(`Ruta ${rutaId} seleccionada. ¡Pronto abriremos el mapa interactivo de asientos!`);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f3f4f6', fontFamily: 'sans-serif', margin: 0 }}>
      
      {/* --- SIDEBAR (Menú Lateral) --- */}
      <aside style={{ width: '260px', backgroundColor: '#1e3a8a', color: 'white', padding: '20px', display: 'flex', flexDirection: 'column' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '30px', textAlign: 'center', borderBottom: '1px solid #3b82f6', paddingBottom: '10px' }}>
          Yavirac Trans
        </h2>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px', flexGrow: 1 }}>
          <button 
            onClick={() => setSeccionActiva('inicio')}
            style={{ padding: '12px', textAlign: 'left', backgroundColor: seccionActiva === 'inicio' ? '#3b82f6' : 'transparent', border: 'none', color: 'white', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>
            🏠 Inicio / Resumen
          </button>
          <button 
            onClick={() => setSeccionActiva('tickets')}
            style={{ padding: '12px', textAlign: 'left', backgroundColor: seccionActiva === 'tickets' ? '#3b82f6' : 'transparent', border: 'none', color: 'white', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>
            🎟️ Comprar Tickets
          </button>
          <button 
            onClick={() => setSeccionActiva('encomiendas')}
            style={{ padding: '12px', textAlign: 'left', backgroundColor: seccionActiva === 'encomiendas' ? '#3b82f6' : 'transparent', border: 'none', color: 'white', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>
            📦 Mis Encomiendas
          </button>
        </nav>

        {/* CERRAR SESIÓN AJUSTADO PARA EVITAR FALLOS DE RUTA FÍSICA */}
        <button 
          onClick={() => { localStorage.clear(); window.location.reload(); }}
          style={{ padding: '12px', backgroundColor: '#ef4444', border: 'none', color: 'white', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
          🚪 Cerrar Sesión
        </button>
      </aside>

      {/* --- CONTENIDO PRINCIPAL --- */}
      <main style={{ flexGrow: 1, padding: '30px' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', backgroundColor: 'white', padding: '15px 20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827' }}>Panel del Pasajero</h1>
          <span style={{ color: '#4b5563', fontWeight: '500' }}>👋 ¡Bienvenido, {usuarioLogueado.nombres}!</span>
        </header>

        <section style={{ backgroundColor: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', minHeight: '70vh' }}>
          
          {/* SECCIÓN 1: INICIO */}
          {seccionActiva === 'inicio' && (
            <div>
              <h3 style={{ fontSize: '20px', marginBottom: '15px', color: '#1e3a8a' }}>Resumen de tu cuenta</h3>
              <p style={{ color: '#6b7280' }}>Bienvenido al sistema integrado. ¿Qué deseas hacer hoy?</p>
              
              <div style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
                <div onClick={() => setSeccionActiva('tickets')} style={{ flex: 1, padding: '25px', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '8px', cursor: 'pointer', textAlign: 'center' }}>
                  <span style={{ fontSize: '40px' }}>🚌</span>
                  <h4 style={{ fontWeight: 'bold', margin: '10px 0 5px 0', color: '#1e40af' }}>Adquirir Pasajes</h4>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>Busca rutas disponibles y escoge tu asiento.</p>
                </div>
                
                <div onClick={() => setSeccionActiva('encomiendas')} style={{ flex: 1, padding: '25px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', cursor: 'pointer', textAlign: 'center' }}>
                  <span style={{ fontSize: '40px' }}>📦</span>
                  <h4 style={{ fontWeight: 'bold', margin: '10px 0 5px 0', color: '#166534' }}>Rastreo de Encomiendas</h4>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>Mira el estado de tus paquetes enviados estilo Temu.</p>
                </div>
              </div>
            </div>
          )}

          {/* SECCIÓN 2: COMPRA DE TICKETS */}
          {seccionActiva === 'tickets' && (
            <div>
              <h3 style={{ fontSize: '20px', marginBottom: '5px', color: '#1e3a8a' }}>Compra de Tickets Online</h3>
              <p style={{ color: '#6b7280', marginBottom: '25px', fontSize: '14px' }}>Selecciona tu lugar de destino y reserva tu asiento sin hacer filas.</p>
              
              {/* FORMULARIO DE BÚSQUEDA */}
              <form onSubmit={buscarRutasFake} style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', backgroundColor: '#f9fafb', padding: '20px', borderRadius: '8px', border: '1px solid #e5e7eb', marginBottom: '25px' }}>
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <label style={{ display: 'block', fontSize: '13px', color: '#4b5563', marginBottom: '5px', fontWeight: '500' }}>Origen</label>
                  <input type="text" disabled value={origen} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1d5db', backgroundColor: '#e5e7eb', color: '#4b5563', boxSizing: 'border-box' }} />
                </div>
                
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <label style={{ display: 'block', fontSize: '13px', color: '#4b5563', marginBottom: '5px', fontWeight: '500' }}>Destino</label>
                  <select required value={destino} onChange={(e) => setDestino(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1d5db', backgroundColor: '#fff', boxSizing: 'border-box' }}>
                    <option value="">-- Selecciona Destino --</option>
                    <option value="Manta">Manta</option>
                    <option value="Machala">Machala</option>
                    <option value="Santo Domingo">Santo Domingo</option>
                    <option value="Atacames">Atacames</option>
                    <option value="Guayaquil">Guayaquil Malecon</option>
                    <option value="Ambato">Ambato</option>
                  </select>
                </div>

                <div style={{ flex: 1, minWidth: '200px' }}>
                  <label style={{ display: 'block', fontSize: '13px', color: '#4b5563', marginBottom: '5px', fontWeight: '500' }}>Fecha de Viaje</label>
                  <input type="date" required value={fecha} onChange={(e) => setFecha(e.target.value)} style={{ width: '100%', padding: '9px', borderRadius: '6px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-end', minWidth: '150px' }}>
                  <button type="submit" style={{ width: '100%', padding: '11px 20px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                    🔍 Buscar Buses
                  </button>
                </div>
              </form>

              {/* RESULTADOS DE LA BÚSQUEDA */}
              {busquedaRealizada && (
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 'bold', color: '#374151', marginBottom: '15px' }}>Horarios disponibles para viajar el {fecha}:</h4>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {rutasEncontradas.map((ruta) => (
                      <div key={ruta.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: '15px 20px', borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                        <div>
                          <span style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', color: '#2563eb', backgroundColor: '#dbeafe', padding: '3px 8px', borderRadius: '12px' }}>{ruta.cooperativa}</span>
                          <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#111827', marginTop: '6px' }}>{ruta.origen} ➔ {ruta.destino}</div>
                          <div style={{ fontSize: '14px', color: '#4b5563', marginTop: '2px' }}>⏰ Hora de Salida: <strong>{ruta.horaSalida}</strong></div>
                        </div>

                        <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '25px' }}>
                          <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '12px', color: '#6b7280' }}>Asientos Libres</div>
                            <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#10b981' }}>{ruta.asientosDisponibles}</div>
                          </div>
                          <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '12px', color: '#6b7280' }}>Precio</div>
                            <div style={{ fontSize: '18px', fontWeight: 'black', color: '#111827' }}>${ruta.precio.toFixed(2)}</div>
                          </div>
                          <button onClick={() => seleccionarAsientoFake(ruta.id)} style={{ padding: '10px 16px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}>
                            🎟️ Elegir Asiento
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SECCIÓN 3: ENCOMIENDAS */}
          {seccionActiva === 'encomiendas' && (
            <div>
              <h3 style={{ fontSize: '20px', marginBottom: '15px', color: '#1e3a8a' }}>Seguimiento de Encomiendas</h3>
              <p style={{ color: '#6b7280', marginBottom: '20px' }}>Introduce el código de guía de tu paquete para ver el estado del envío.</p>
              <div style={{ padding: '20px', background: '#f9fafb', borderRadius: '8px', border: '1px dashed #d1d5db', textAlign: 'center' }}>
                [Espacio asignado para la línea de tiempo del paquete]
              </div>
            </div>
          )}

        </section>
      </main>
    </div>
  );
};

export default PasajeroDashboard;