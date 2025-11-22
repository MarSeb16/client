const express = require('express');
const { randomUUID } = require('crypto');

const app = express();
const PORT = process.env.PORT || 3006;

// Middleware para parsear JSON y URL-encoded
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware de logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Base de datos en memoria (temporal)
let clientes = [
  { id: '1', nombre: 'Sergio', apellidos: 'Canaviri Felix', ci: '9675109', telefono: '68837629', nit: '9675109' },
  { id: '2', nombre: 'Richard', apellidos: 'Canaviri Felix', ci: '4587962', telefono: '69874512', nit: '987654321' },
  { id: '3', nombre: 'Ana', apellidos: 'Felix', ci: '9676509', telefono: '74556443', nit: '9675109' },
  { id: '4', nombre: 'Juan', apellidos: 'Perez', ci: '234235', telefono: '7345646', nit: '345342345' },
];

// ===== RUTAS =====

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'Cliente Microservice' });
});

// CREATE - Crear cliente
app.post('/api/clientes', (req, res) => {
  const { nombre, apellidos, ci, telefono, nit } = req.body;

  if (!nombre || !apellidos || !ci) {
    return res.status(400).json({ error: 'Los campos nombre, apellidos y CI son requeridos' });
  }

  const nuevoCliente = {
    id: randomUUID(),
    nombre: nombre.trim(),
    apellidos: apellidos.trim(),
    ci: ci.trim(),
    telefono: telefono ? telefono.trim() : null,
    nit: nit ? nit.trim() : null,
  };

  clientes.push(nuevoCliente);

  res.status(201).json({ message: 'Cliente creado exitosamente', data: nuevoCliente });
});

// READ - Obtener todos los clientes
app.get('/api/clientes', (req, res) => {
  res.status(200).json({ message: 'Clientes obtenidos exitosamente', data: clientes, total: clientes.length });
});

// READ - Obtener cliente por ID
app.get('/api/clientes/:id', (req, res) => {
  const { id } = req.params;
  const cliente = clientes.find(c => c.id === id);

  if (!cliente) return res.status(404).json({ error: 'Cliente no encontrado' });

  res.status(200).json({ message: 'Cliente encontrado', data: cliente });
});

// UPDATE - Actualizar cliente
app.put('/api/clientes/:id', (req, res) => {
  const { id } = req.params;
  const { nombre, apellidos, ci, telefono, nit } = req.body;

  const index = clientes.findIndex(c => c.id === id);
  if (index === -1) return res.status(404).json({ error: 'Cliente no encontrado' });
  if (!nombre || !apellidos || !ci) return res.status(400).json({ error: 'Los campos nombre, apellidos y CI son requeridos' });

  clientes[index] = {
    ...clientes[index],
    nombre: nombre.trim(),
    apellidos: apellidos.trim(),
    ci: ci.trim(),
    telefono: telefono ? telefono.trim() : null,
    nit: nit ? nit.trim() : null
  };

  res.status(200).json({ message: 'Cliente actualizado exitosamente', data: clientes[index] });
});

// DELETE - Eliminar cliente
app.delete('/api/clientes/:id', (req, res) => {
  const { id } = req.params;
  const index = clientes.findIndex(c => c.id === id);

  if (index === -1) return res.status(404).json({ error: 'Cliente no encontrado' });

  const clienteEliminado = clientes.splice(index, 1)[0];
  res.status(200).json({ message: 'Cliente eliminado exitosamente', data: clienteEliminado });
});

// Ruta 404
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Middleware de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Microservicio de Clientes corriendo en puerto ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
  console.log(`📂 API Base: http://localhost:${PORT}/api/clientes`);
});

module.exports = app;
