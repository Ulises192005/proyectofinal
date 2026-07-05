import React, { useState } from 'react';

// 📝 Interfaces para TypeScript
interface UsuarioReg {
  cedula: string;
  nombres: string;
  correo: string;
  rol: string;
}

interface RutaReg {
  id: number;
  origen: string;
  destino: string;
  precio: number;
  chofer: string;
}

export default function AdminDashboard(): React.JSX.Element {
  // Estado para la barra lateral
  const [seccionActiva, setSeccionActiva] = useState<'metricas' | 'usuarios' | 'rutas'>('metricas');

  // Datos simulados de Usuarios para el CRUD
  const [usuarios, setUsuarios] = useState<UsuarioReg[]>([
    { cedula: "1725489631", nombres: "Fabricio Paucar", correo: "fabricio@mail.com", rol: "PASAJERO" },
    { cedula: "1712457893", nombres: "Carlos Ortiz", correo: "carlos.chofer@mail.com", rol: "CHOFER" },
    { cedula: "1700112233", nombres: "Administrador General", correo: "admin@transyavirac.com", rol: "ADMIN" }
  ]);

  // Datos simulados de Rutas
  const [rutas, setRutas] = useState<RutaReg[]>([
    { id: 1, origen: "Quito (Yavirac)", destino: "Carcelén", precio: 0.35, chofer: "Carlos Ortiz" },
    { id: 2, origen: "Quito (Yavirac)", destino: "Valle de los Chillos", precio: 0.50, chofer: "Por asignar" }
  ]);

  // Estado para crear una nueva ruta de forma interactiva
  const [nuevaRuta, setNuevaRuta] = useState({ origen: '', destino: '', precio: '' });

  // 🛠️ ACCIÓN 1: Crear una nueva ruta en vivo
  const handleCrearRuta = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevaRuta.origen || !nuevaRuta.destino || !nuevaRuta.precio) return;

    const rutaAgregada: RutaReg = {
      id: rutas.length + 1,
      origen: nuevaRuta.origen,
      destino: nuevaRuta.destino,
      precio: parseFloat(nuevaRuta.precio),
      chofer: "Por asignar"
    };

    setRutas([...rutas, rutaAgregada]);
    setNuevaRuta({ origen: '', destino: '', precio: '' });
    alert("🚀 ¡Nueva ruta creada exitosamente en el sistema!");
  };

  // 🛠️ ACCIÓN 2: Cambiar el rol de un usuario (Simulación de actualización)
  const handleCambiarRol = (cedula: string, nuevoRol: string) => {
    setUsuarios(usuarios.map(u => u.cedula === cedula ? { ...u, rol: nuevoRol } : u));
    alert(`🔄 Rol actualizado a ${nuevoRol} para el usuario con cédula ${cedula}.`);
  };

  // 🛠️ ACCIÓN 3: Eliminar una ruta
  const handleEliminarRuta = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar esta ruta del sistema?")) {
      setRutas(rutas.filter(r => r.id !== id));
    }
  };

  const handleCerrarSesion = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f6f9' }}>
      
      {/* 🧭 SIDEBAR DEL ADMINISTRADOR */}
      <div style={{ width: '260px', backgroundColor: '#1a252f', color: 'white', display: 'flex', flexDirection: 'column', boxShadow: '2px 0 5px rgba(0,0,0,0.1)' }}>
        
        <div style={{ padding: '24px', textAlign: 'center', backgroundColor: '#111922', borderBottom: '1px solid #34495e' }}>
          <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', color: '#e74c3c' }}>⚡ Panel Admin</h3>
          <span style={{ fontSize: '12px', color: '#bdc3c7' }}>Gestión Global</span>
        </div>

        {/* Menú de Opciones */}
        <div style={{ flex: 1, padding: '15px 0' }}>
          <button 
            onClick={() => setSeccionActiva('metricas')}
            style={{ width: '100%', padding: '12px 20px', textAlign: 'left', background: seccionActiva === 'metricas' ? '#34495e' : 'none', border: 'none', color: 'white', fontSize: '15px', cursor: 'pointer', borderLeft: seccionActiva === 'metricas' ? '4px solid #e74c3c' : '4px solid transparent' }}
          >
            📊 Métricas del Sistema
          </button>
          
          <button 
            onClick={() => setSeccionActiva('usuarios')}
            style={{ width: '100%', padding: '12px 20px', textAlign: 'left', background: seccionActiva === 'usuarios' ? '#34495e' : 'none', border: 'none', color: 'white', fontSize: '15px', cursor: 'pointer', borderLeft: seccionActiva === 'usuarios' ? '4px solid #e74c3c' : '4px solid transparent' }}
          >
            👥 Control de Usuarios
          </button>

          <button 
            onClick={() => setSeccionActiva('rutas')}
            style={{ width: '100%', padding: '12px 20px', textAlign: 'left', background: seccionActiva === 'rutas' ? '#34495e' : 'none', border: 'none', color: 'white', fontSize: '15px', cursor: 'pointer', borderLeft: seccionActiva === 'rutas' ? '4px solid #e74c3c' : '4px solid transparent' }}
          >
            🗺️ Configurar Rutas
          </button>
        </div>

        {/* Cierre de Sesión */}
        <div style={{ padding: '20px', borderTop: '1px solid #34495e' }}>
          <button onClick={handleCerrarSesion} style={{ width: '100%', padding: '10px', backgroundColor: '#c0392b', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            🚪 Salir del Panel
          </button>
        </div>
      </div>

      {/* 💻 CONTENIDO DEL ADMINISTRADOR */}
      <div style={{ flex: 1, padding: '30px', overflowY: 'auto' }}>
        
        {/* SECCIÓN 1: MÉTRICAS */}
        {seccionActiva === 'metricas' && (
          <div>
            <h2 style={{ borderBottom: '2px solid #e74c3c', paddingBottom: '10px', color: '#2c3e50', marginTop: 0 }}>Métricas de Control General</h2>
            
            {/* Tarjetas informativas de control */}
            <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
              <div style={{ flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderTop: '4px solid #3498db' }}>
                <h4 style={{ margin: 0, color: '#7f8c8d' }}>Usuarios Totales</h4>
                <p style={{ fontSize: '32px', fontWeight: 'bold', margin: '10px 0 0 0', color: '#2c3e50' }}>{usuarios.length}</p>
              </div>
              <div style={{ flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderTop: '4px solid #2ecc71' }}>
                <h4 style={{ margin: 0, color: '#7f8c8d' }}>Rutas Activas</h4>
                <p style={{ fontSize: '32px', fontWeight: 'bold', margin: '10px 0 0 0', color: '#2c3e50' }}>{rutas.length}</p>
              </div>
              <div style={{ flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderTop: '4px solid #f1c40f' }}>
                <h4 style={{ margin: 0, color: '#7f8c8d' }}>Unidades en Operación</h4>
                <p style={{ fontSize: '32px', fontWeight: 'bold', margin: '10px 0 0 0', color: '#2c3e50' }}>5 Buses</p>
              </div>
            </div>
          </div>
        )}

        {/* SECCIÓN 2: CONTROL DE USUARIOS */}
        {seccionActiva === 'usuarios' && (
          <div>
            <h2 style={{ borderBottom: '2px solid #e74c3c', paddingBottom: '10px', color: '#2c3e50', marginTop: 0 }}>Gestión de Roles y Usuarios</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden' }}>
              <thead>
                <tr style={{ backgroundColor: '#2c3e50', color: 'white', textAlign: 'left' }}>
                  <th style={{ padding: '12px' }}>Cédula</th>
                  <th style={{ padding: '12px' }}>Nombres</th>
                  <th style={{ padding: '12px' }}>Correo</th>
                  <th style={{ padding: '12px' }}>Rol Actual</th>
                  <th style={{ padding: '12px' }}>Asignar Rol</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((u) => (
                  <tr key={u.cedula} style={{ borderBottom: '1px solid #ddd' }}>
                    <td style={{ padding: '12px' }}>{u.cedula}</td>
                    <td style={{ padding: '12px', fontWeight: 'bold' }}>{u.nombres}</td>
                    <td style={{ padding: '12px' }}>{u.correo}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', backgroundColor: u.rol === 'ADMIN' ? '#e74c3c' : u.rol === 'CHOFER' ? '#3498db' : '#95a5a6', color: 'white' }}>
                        {u.rol}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <select 
                        value={u.rol} 
                        onChange={(e) => handleCambiarRol(u.cedula, e.target.value)}
                        style={{ padding: '6px', borderRadius: '4px', border: '1px solid #ccc', cursor: 'pointer' }}
                      >
                        <option value="PASAJERO">Pasajero</option>
                        <option value="CHOFER">Chofer</option>
                        <option value="ADMIN">Admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* SECCIÓN 3: CONFIGURAR RUTAS */}
        {seccionActiva === 'rutas' && (
          <div>
            <h2 style={{ borderBottom: '2px solid #e74c3c', paddingBottom: '10px', color: '#2c3e50', marginTop: 0 }}>Configuración de Frecuencias y Rutas</h2>
            
            {/* Formulario rápido para agregar rutas */}
            <form onSubmit={handleCrearRuta} style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', marginTop: '20px', display: 'flex', gap: '15px', alignItems: 'flex-end', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#7f8c8d' }}>Origen</label>
                <input type="text" required value={nuevaRuta.origen} onChange={(e) => setNuevaRuta({...nuevaRuta, origen: e.target.value})} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} placeholder="Ej: Terminal Quitumbe" />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#7f8c8d' }}>Destino</label>
                <input type="text" required value={nuevaRuta.destino} onChange={(e) => setNuevaRuta({...nuevaRuta, destino: e.target.value})} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} placeholder="Ej: El Condado" />
              </div>
              <div style={{ width: '120px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#7f8c8d' }}>Precio ($)</label>
                <input type="number" step="0.01" required value={nuevaRuta.precio} onChange={(e) => setNuevaRuta({...nuevaRuta, precio: e.target.value})} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} placeholder="0.35" />
              </div>
              <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                ➕ Agregar Ruta
              </button>
            </form>

            {/* Listado de Rutas */}
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '25px', backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden' }}>
              <thead>
                <tr style={{ backgroundColor: '#2c3e50', color: 'white', textAlign: 'left' }}>
                  <th style={{ padding: '12px' }}>ID</th>
                  <th style={{ padding: '12px' }}>Trayecto</th>
                  <th style={{ padding: '12px' }}>Tarifa</th>
                  <th style={{ padding: '12px' }}>Conductor Asignado</th>
                  <th style={{ padding: '12px' }}>Acción</th>
                </tr>
              </thead>
              <tbody>
                {rutas.map((r) => (
                  <tr key={r.id} style={{ borderBottom: '1px solid #ddd' }}>
                    <td style={{ padding: '12px' }}>#{r.id}</td>
                    <td style={{ padding: '12px', fontWeight: 'bold' }}>{r.origen} ➡️ {r.destino}</td>
                    <td style={{ padding: '12px' }}>${r.precio.toFixed(2)}</td>
                    <td style={{ padding: '12px', color: '#2980b9' }}>👤 {r.chofer}</td>
                    <td style={{ padding: '12px' }}>
                      <button onClick={() => handleEliminarRuta(r.id)} style={{ padding: '6px 12px', backgroundColor: '#d9534f', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        ❌ Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}