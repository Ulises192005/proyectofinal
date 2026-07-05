import React, { useState } from 'react';
import { registrar } from '../services/auth.service';

interface RegistroProps {
  alCambiarVista: () => void;
  alIrAHome: () => void;
}

export const Register: React.FC<RegistroProps> = ({ alCambiarVista, alIrAHome }) => {
  // Mantenemos exactamente el mismo estado del objeto formReg que tienes en App
  const [formReg, setFormReg] = useState({ 
    cedula: '', 
    nombres: '', 
    apellidos: '', 
    celular: '', 
    correo: '', 
    password: '', 
    rol: 'PASAJERO' 
  });

  const [error, setError] = useState('');
  const [exito, setExito] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setExito('');
    setCargando(true);
    try {
      // Envía los datos exactos al servicio
      await registrar(formReg);
      setExito('¡Usuario registrado con éxito de forma segura!');
      
      // Limpiamos el formulario tal cual lo haces tú
      setFormReg({ cedula: '', nombres: '', apellidos: '', celular: '', correo: '', password: '', rol: 'PASAJERO' });
      
      // Regresa automáticamente al Login tras el éxito
      setTimeout(() => {
        alCambiarVista();
      }, 1500);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', fontFamily: 'sans-serif', backgroundColor: '#f3f4f6', padding: '20px', position: 'relative' }}>
      
      {/* BOTÓN REGRESAR AL HOME */}
      <button 
        type='button' 
        onClick={alIrAHome} 
        style={{ position: 'absolute', top: '20px', left: '20px', padding: '10px 16px', backgroundColor: '#fff', border: '1px solid #d1d5db', borderRadius: '6px', cursor: 'pointer', color: '#374151', fontWeight: '500', fontSize: '14px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
      >
        ⬅ Volver al Inicio
      </button>

      <div style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px', boxSizing: 'border-box' }}>
        
        {/* PESTAÑAS */}
        <div style={{ display: 'flex', marginBottom: '24px', borderBottom: '2px solid #e5e7eb' }}>
          <button type="button" onClick={alCambiarVista} style={{ flex: 1, padding: '10px', background: 'none', border: 'none', color: '#6b7280', fontWeight: 'bold', cursor: 'pointer' }}>Ingresar</button>
          <button type="button" style={{ flex: 1, padding: '10px', background: 'none', border: 'none', borderBottom: '3px solid #10b981', color: '#10b981', fontWeight: 'bold', cursor: 'pointer' }}>Registrarse</button>
        </div>

        {error && <div style={{ backgroundColor: '#fee2e2', color: '#dc2626', padding: '10px', borderRadius: '4px', marginBottom: '16px', fontSize: '14px' }}>{error}</div>}
        {exito && <div style={{ backgroundColor: '#dcfce7', color: '#15803d', padding: '10px', borderRadius: '4px', marginBottom: '16px', fontSize: '14px' }}>{exito}</div>}

        <form onSubmit={handleSubmit}>
          {/* CÉDULA */}
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', marginBottom: '4px', fontSize: '13px', color: '#4b5563' }}>Cédula</label>
            <input type='text' required value={formReg.cedula} onChange={(e) => setFormReg({ ...formReg, cedula: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
          </div>
          
          {/* NOMBRES */}
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', marginBottom: '4px', fontSize: '13px', color: '#4b5563' }}>Nombres</label>
            <input type='text' required value={formReg.nombres} onChange={(e) => setFormReg({ ...formReg, nombres: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
          </div>

          {/* APELLIDOS */}
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', marginBottom: '4px', fontSize: '13px', color: '#4b5563' }}>Apellidos</label>
            <input type='text' required value={formReg.apellidos} onChange={(e) => setFormReg({ ...formReg, apellidos: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
          </div>

          {/* CELULAR */}
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', marginBottom: '4px', fontSize: '13px', color: '#4b5563' }}>Número de Celular</label>
            <input type='text' required value={formReg.celular} onChange={(e) => setFormReg({ ...formReg, celular: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
          </div>

          {/* CORREO */}
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', marginBottom: '4px', fontSize: '13px', color: '#4b5563' }}>Correo Electrónico</label>
            <input type='email' required value={formReg.correo} onChange={(e) => setFormReg({ ...formReg, correo: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
          </div>

          {/* CONTRASEÑA */}
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', marginBottom: '4px', fontSize: '13px', color: '#4b5563' }}>Contraseña</label>
            <input type='password' required value={formReg.password} onChange={(e) => setFormReg({ ...formReg, password: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
          </div>

          {/* ROL */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '4px', fontSize: '13px', color: '#4b5563' }}>Tipo de Usuario (Rol)</label>
            <select value={formReg.rol} onChange={(e) => setFormReg({ ...formReg, rol: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #d1d5db', backgroundColor: '#fff', boxSizing: 'border-box' }}>
              <option value='PASAJERO'>Pasajero</option>
              <option value='CHOFER'>Chofer</option>
              <option value='ADMIN'>Administrador</option>
            </select>
          </div>

          <button type='submit' disabled={cargando} style={{ width: '100%', padding: '11px', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '15px', cursor: 'pointer', fontWeight: 'bold' }}>
            {cargando ? 'Registrando...' : 'Registrarse'}
          </button>
        </form>
      </div>
    </div>
  );
};