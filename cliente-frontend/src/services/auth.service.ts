const API_URL = 'http://localhost:3001/api/usuarios';

export const login = async (correo: string, password: string) => {
  const respuesta = await fetch(API_URL + '/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ correo, password })
  });
  const datos = await respuesta.json();
  if (!respuesta.ok) throw new Error(datos.error || 'Error al iniciar sesión');
  return datos;
};

export const registrar = async (usuario: any) => {
  const respuesta = await fetch(API_URL + '/registro', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(usuario)
  });
  const datos = await respuesta.json();
  if (!respuesta.ok) throw new Error(datos.error || 'Error al registrar usuario');
  return datos;
};