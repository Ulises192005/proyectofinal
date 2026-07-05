import React, { useState } from 'react';

interface Destino {
  id: number;
  ciudad: string;
  precio: string;
  imagen: string;
}

interface HomeProps {
  alIrALogin: () => void;
  alIrARegistro: () => void;
}

export const Home: React.FC<HomeProps> = ({ alIrALogin, alIrARegistro }) => {
  const [origen] = useState('Quito (Terminal Quitumbe)');
  const [destino, setDestino] = useState('');
  const [fecha, setFecha] = useState('');

  const destinosPopulares: Destino[] = [
    { id: 1, ciudad: "Santo Domingo", precio: "3.50", imagen: "https://images.unsplash.com/photo-1590483736622-39da8af7effb?auto=format&fit=crop&w=500&q=80" },
    { id: 2, ciudad: "Machala", precio: "12.00", imagen: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?auto=format&fit=crop&w=500&q=80" },
    { id: 3, ciudad: "Manta", precio: "10.50", imagen: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80" },
    { id: 4, ciudad: "Atacames", precio: "11.00", imagen: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=500&q=80" },
    { id: 5, ciudad: "Guayaquil", precio: "10.00", imagen: "https://images.unsplash.com/photo-1596422846543-75c6fc18a523?auto=format&fit=crop&w=500&q=80" },
    { id: 6, ciudad: "Ambato", precio: "3.50", imagen: "https://images.unsplash.com/photo-1589825713677-24a31efbe7b4?auto=format&fit=crop&w=500&q=80" },
  ];

  const manejarBusquedaSimulada = (e: React.FormEvent) => {
    e.preventDefault();
    alIrALogin();
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'system-ui, sans-serif', color: '#1e293b', margin: 0, padding: 0, boxSizing: 'border-box' }}>
      
      {/* 1. TOP BAR */}
      <div style={{ backgroundColor: '#0f172a', color: '#cbd5e1', fontSize: '12px', padding: '10px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <span>📞 02 290 7005</span>
          <span style={{ color: '#334155' }}>|</span>
          <span>📍 Av. Mariscal Sucre, Quito, Ecuador</span>
        </div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <button onClick={alIrALogin} style={{ background: 'none', border: 'none', color: '#cbd5e1', cursor: 'pointer', fontWeight: 500 }}>👤 Iniciar Sesión</button>
          <span style={{ color: '#334155' }}>|</span>
          <button onClick={alIrARegistro} style={{ background: 'none', border: 'none', color: '#cbd5e1', cursor: 'pointer', fontWeight: 500 }}>📝 Crear Cuenta</button>
        </div>
      </div>

      {/* 2. NAVBAR */}
      <nav style={{ backgroundColor: '#ffffff', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', sticky: 'top', zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', color: '#ffffff', width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyOrigin: 'center', justifyContent: 'center', fontWeight: 'black', fontSize: '20px', boxShadow: '0 4px 6px rgba(29, 78, 216, 0.2)' }}>Q</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontWeight: 800, fontSize: '22px', color: '#0f172a', letterSpacing: '-0.5px' }}>Terminal <span style={{ color: '#2563eb' }}>Quitumbe</span></span>
            <span style={{ fontSize: '10px', color: '#64748b', fontWeight: 600, trackingWidth: '1px', textTransform: 'uppercase', marginTop: '2px' }}>E-commerce Pasajes</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '24px', fontWeight: 600, fontSize: '14px' }}>
          <a href="#" style={{ color: '#2563eb', textDecoration: 'none', borderBottom: '2px solid #2563eb', paddingBottom: '4px' }}>Inicio</a>
          <a href="#" onClick={(e) => { e.preventDefault(); alIrALogin(); }} style={{ color: '#64748b', textDecoration: 'none' }}>Venta de Pasajes</a>
          <a href="#" style={{ color: '#64748b', textDecoration: 'none' }}>Cooperativas</a>
          <a href="#" style={{ color: '#64748b', textDecoration: 'none' }}>Horarios</a>
        </div>

        <button onClick={alIrALogin} style={{ backgroundColor: '#2563eb', color: '#ffffff', border: 'none', padding: '10px 20px', borderRadius: '10px', fontWeight: 'bold', fontSize: '14px', cursor: 'pointer', boxShadow: '0 2px 4px rgba(37, 99, 235, 0.2)' }}>
          👤 Acceder al Sistema
        </button>
      </nav>

      {/* 3. HERO SECTION */}
      <header style={{ position: 'relative', backgroundColor: '#0f172a', color: '#ffffff', padding: '64px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80')`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.25 }}></div>
        
        <div style={{ position: 'relative', zIndex: 10, maxWidth: '800px', width: '100%' }}>
          <h1 style={{ fontSize: '40px', fontWeight: 900, marginBottom: '12px', margin: 0, trackingLetter: '-1px', lineHeight: '1.2' }}>Viaja por todo el Ecuador de forma inteligente</h1>
          <p style={{ fontSize: '16px', color: '#94a3b8', marginBottom: '32px', fontWeight: 300, maxWith: '600px', margin: '12px auto' }}>Evita las filas en boletería. Compra tus pasajes digitales en las mejores cooperativas del Terminal Quitumbe en tiempo real.</p>
          
          {/* BUSCADOR INCORPORADO */}
          <form onSubmit={manejarBusquedaSimulada} style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '16px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)', color: '#1e293b', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', textAlign: 'left', maxWidth: '850px', margin: '0 auto' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase', marginBottom: '6px' }}>Origen</label>
              <input type="text" disabled value={origen} style={{ backgroundColor: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '12px', fontSize: '14px', color: '#475569', cursor: 'not-allowed' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase', marginBottom: '6px' }}>Destino</label>
              <select required value={destino} onChange={(e) => setDestino(e.target.value)} style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '12px', fontSize: '14px', color: '#1e293b', outline: 'none' }}>
                <option value="">Seleccione destino...</option>
                {destinosPopulares.map(d => <option key={d.id} value={d.ciudad}>{d.ciudad}</option>)}
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase', marginBottom: '6px' }}>Fecha de Viaje</label>
              <input type="date" required value={fecha} onChange={(e) => setFecha(e.target.value)} style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '12px', fontSize: '14px', color: '#1e293b', outline: 'none' }} />
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-end' }}>
              <button type="submit" style={{ width: '100%', backgroundColor: '#f59e0b', color: '#0f172a', border: 'none', padding: '14px', borderRadius: '8px', fontWeight: 'bold', fontSize: '14px', cursor: 'pointer', transition: 'background-color 0.2s' }}>🔍 Buscar Rutas</button>
            </div>
          </form>
        </div>
      </header>

      {/* 4. SECCIÓN DE DESTINOS POPULARES */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#2563eb', textTransform: 'uppercase', letterSpacing: '1px' }}>Frecuencias más solicitadas</span>
          <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: '4px 0 12px 0' }}>Destinos Populares desde Quitumbe</h2>
          <div style={{ width: '64px', height: '4px', backgroundColor: '#2563eb', margin: '0 auto', borderRadius: '2px' }}></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          {destinosPopulares.map((destino) => (
            <div key={destino.id} style={{ backgroundColor: '#ffffff', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: '180px', position: 'relative', overflow: 'hidden' }}>
                <img src={destino.imagen} alt={destino.ciudad} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span style={{ position: 'absolute', bottom: '12px', right: '12px', backgroundColor: 'rgba(15, 23, 42, 0.85)', color: '#ffffff', fontSize: '12px', fontWeight: 'bold', padding: '6px 12px', borderRadius: '8px' }}>
                  Pasaje desde ${destino.precio}
                </span>
              </div>

              <div style={{ padding: '20px', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ color: '#94a3b8', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>🚌 Origen: Terminal Quitumbe</div>
                  <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#0f172a', margin: '0 0 8px 0' }}>Quito ➔ {destino.ciudad}</h3>
                  <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.4' }}>Múltiples frecuencias diarias operadas por las cooperativas autorizadas de la terminal.</p>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '16px', marginTop: '16px' }}>
                  <div style={{ color: '#f59e0b', fontSize: '13px' }}>⭐⭐⭐⭐⭐ <span style={{ color: '#64748b', fontSize: '11px', fontWeight: 'bold' }}>(4.9)</span></div>
                  <button onClick={alIrALogin} style={{ fontSize: '12px', fontWeight: 'bold', color: '#2563eb', backgroundColor: '#eff6ff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' }}>Reservar Asiento</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* 5. FOOTER */}
      <footer style={{ backgroundColor: '#ffffff', borderTop: '1px solid #e2e8f0', padding: '24px', textAlign: 'center', fontSize: '12px', color: '#64748b', fontWeight: 500 }}>
        <p style={{ margin: 0 }}>© 2026 E-commerce de Tickets de Autobús - Terminal Quitumbe</p>
        <p style={{ color: '#94a3b8', margin: '4px 0 0 0' }}>Desarrollado como Proyecto de Tesis | Instituto Superior Tecnológico Yavirac</p>
      </footer>

    </div>
  );
};