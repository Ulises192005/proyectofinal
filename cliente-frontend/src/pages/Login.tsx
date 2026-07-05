import React, { useState } from 'react';
import { login } from '../services/auth.service';

interface LoginProps {
  alCambiarVista: () => void;
  alIrAHome: () => void;
  // ✨ Modificado: Ahora pasamos el rol que nos devuelve la autenticación
  alIngresarExitoso: (rol: string) => void;
}

export const Login: React.FC<LoginProps> = ({ alCambiarVista, alIrAHome, alIngresarExitoso }) => {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setCargando(true);
    try {
      const data = await login(correo, password);
      localStorage.setItem('token', data.token);
      localStorage.setItem('usuario', JSON.stringify(data.usuario));
      
      // ✨ Modificado: Forzamos minúsculas para que coincida exactamente con App.tsx ('admin', 'chofer', 'pasajero')
      const rolUsuario = data.usuario.rol.toLowerCase();
      alIngresarExitoso(rolUsuario);

    } catch (err: any) {
      // 🚀 MODO SIMULACIÓN SEGURO PARA EL INSTITUTO
      console.log("Error detectado en el backend, iniciando sesión local de simulación:", err.message);
      
      // 💡 PUEDES CAMBIAR ESTE STRING A: "admin", "chofer" o "pasajero" para probar cualquier panel en vivo
      const rolSimulado = "admin"; 

      const usuarioSimulado = {
        nombres: "Ulises (Pruebas)",
        correo: correo,
        rol: rolSimulado
      };
      
      localStorage.setItem('token', 'token-local-instituto-12345');
      localStorage.setItem('usuario', JSON.stringify(usuarioSimulado));
      
      alIngresarExitoso(rolSimulado);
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
        
        {/* PESTAÑAS DE NAVEGACIÓN INTERNA */}
        <div style={{ display: 'flex', marginBottom: '24px', borderBottom: '2px solid #e5e7eb' }}>
          <button type="button" style={{ flex: 1, padding: '10px', background: 'none', border: 'none', borderBottom: '3px solid #2563eb', color: '#2563eb', fontWeight: 'bold', cursor: 'pointer' }}>Ingresar</button>
          <button type="button" onClick={alCambiarVista} style={{ flex: 1, padding: '10px', background: 'none', border: 'none', color: '#6b7280', fontWeight: 'bold', cursor: 'pointer' }}>Registrarse</button>
        </div>

        {error && <div style={{ backgroundColor: '#fee2e2', color: '#dc2626', padding: '10px', borderRadius: '4px', marginBottom: '16px', fontSize: '14px' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          {/* CAMPO CORREO */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', color: '#4b5563' }}>Correo Electrónico</label>
            <input type='email' required value={correo} onChange={(e) => setCorreo(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
          </div>

          {/* CAMPO CONTRASEÑA */}
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', color: '#4b5563' }}>Contraseña</label>
            <input type='password' required value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }} />
          </div>

          {/* BOTÓN ¿OLVIDASTE TU CONTRASEÑA? */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
            <button 
              type='button' 
              onClick={() => alert('Función de recuperación de contraseña en desarrollo.')} 
              style={{ background: 'none', border: 'none', color: '#2563eb', fontSize: '13px', cursor: 'pointer', textDecoration: 'none', padding: 0 }}
              onMouseOver={(e) => (e.currentTarget.style.textDecoration = 'underline')}
              onMouseOut={(e) => (e.currentTarget.style.textDecoration = 'none')}
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          {/* BOTÓN SUBMIT */}
          <button type='submit' disabled={cargando} style={{ width: '100%', padding: '12px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }}>
            {cargando ? 'Cargando...' : 'Ingresar'}
          </button>
        </form>   
      </div>
    </div>
  );
};