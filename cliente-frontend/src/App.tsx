import { useState } from 'react';
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Register } from "./pages/Registro";
import PasajeroDashboard from './pages/PasajeroDashboard';
import DriverDashboard from './pages/DriverDashboard'; 
import AdminDashboard from './pages/AdminDashboard'; // ⚡ Importamos la nueva pantalla del Administrador

function App() {
  // 1. Agregamos 'dashboard_admin' a los estados de vista permitidos por TypeScript
  const [vista, setVista] = useState<'home' | 'auth' | 'dashboard_pasajero' | 'dashboard_chofer' | 'dashboard_admin'>('home');
  // Controla si dentro de 'auth' se ve el login o el registro
  const [pestana, setPestana] = useState<'login' | 'registro'>('login');

  // Renderizar el Dashboard del Pasajero
  if (vista === 'dashboard_pasajero') {
    return <PasajeroDashboard />;
  }

  // 🚌 Renderizar el Dashboard del Chofer
  if (vista === 'dashboard_chofer') {
    return <DriverDashboard />;
  }

  // ⚡ Renderizar el Dashboard del Administrador
  if (vista === 'dashboard_admin') {
    return <AdminDashboard />;
  }

  // Renderizar la pantalla de inicio (Home) con los buses y destinos
  if (vista === 'home') {
    return (
      <Home 
        alIrALogin={() => { setVista('auth'); setPestana('login'); }} 
        alIrARegistro={() => { setVista('auth'); setPestana('registro'); }} 
      />
    );
  }

  // Renderizar el contenedor de Autenticación (Login / Registro)
  return (
    <>
      {pestana === 'login' ? (
        <Login 
          alCambiarVista={() => setPestana('registro')} 
          alIrAHome={() => setVista('home')}
          // ✨ Modificamos aquí: Ahora maneja también el redireccionamiento para el 'admin'
          alIngresarExitoso={(rol: string) => {
            if (rol === 'admin') {
              setVista('dashboard_admin');
            } else if (rol === 'chofer') {
              setVista('dashboard_chofer');
            } else {
              setVista('dashboard_pasajero');
            }
          }}
        />
      ) : (
        <Register 
          alCambiarVista={() => setPestana('login')} 
          alIrAHome={() => setVista('home')}
        />
      )}
    </>
  );
}

export default App;