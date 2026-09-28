// app.js
// Práctica 04 - Ejercicios REST
// Desarrollador: Abi Saúl Villanueva Hernández (Goodmanbisnes)
// Institución: IPN UPIITA - Ingeniería Telemática

const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para procesar el body de las peticiones en formato JSON
app.use(express.json());

// Base de datos simulada en memoria (Arreglo) para pruebas rápidas
// Si la práctica pide MongoDB Atlas, usamos el esquema de la respuesta anterior
let usersDatabase = [
  {
    id: 1,
    name: "Abi Villanueva",
    role: "Developer",
    institution: "IPN UPIITA",
  },
];

// ==========================================
// 🚀 ENDPOINTS REST (Ejercicios Práctica 4)
// ==========================================

// 1. GET: Obtener todos los registros
app.get("/api/v1/users", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Registros obtenidos exitosamente",
    data: usersDatabase,
  });
});

// 2. GET: Obtener un registro por ID
app.get("/api/v1/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const userFound = usersDatabase.find((user) => user.id === userId);

  if (!userFound) {
    return res
      .status(404)
      .json({ success: false, message: "Usuario no encontrado" });
  }

  res.status(200).json({ success: true, data: userFound });
});

// 3. POST: Crear un nuevo registro
app.post("/api/v1/users", (req, res) => {
  const { name, role, institution } = req.body;

  if (!name || !role) {
    return res
      .status(400)
      .json({ success: false, message: "Faltan campos obligatorios" });
  }

  const newUser = {
    id: usersDatabase.length + 1,
    name,
    role,
    institution: institution || "IPN UPIITA",
  };

  usersDatabase.push(newUser);
  res
    .status(201)
    .json({ success: true, message: "Usuario creado", data: newUser });
});

// 4. PUT: Actualizar un registro existente
app.put("/api/v1/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const { name, role, institution } = req.body;

  let userIndex = usersDatabase.findIndex((user) => user.id === userId);

  if (userIndex === -1) {
    return res
      .status(404)
      .json({
        success: false,
        message: "Usuario no encontrado para actualizar",
      });
  }

  // Actualizamos el objeto manteniendo el mismo ID
  usersDatabase[userIndex] = {
    id: userId,
    name: name || usersDatabase[userIndex].name,
    role: role || usersDatabase[userIndex].role,
    institution: institution || usersDatabase[userIndex].institution,
  };

  res
    .status(200)
    .json({
      success: true,
      message: "Usuario actualizado",
      data: usersDatabase[userIndex],
    });
});

// 5. DELETE: Eliminar un registro
app.delete("/api/v1/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = usersDatabase.findIndex((user) => user.id === userId);

  if (userIndex === -1) {
    return res
      .status(404)
      .json({ success: false, message: "Usuario no encontrado para eliminar" });
  }

  // Eliminamos del arreglo
  usersDatabase.splice(userIndex, 1);
  res
    .status(200)
    .json({
      success: true,
      message: `Usuario con ID ${userId} eliminado correctamente`,
    });
});

// ==========================================
// INICIALIZACIÓN DEL SERVIDOR
// ==========================================
app.listen(PORT, () => {
  console.log(
    `🚀 API RESTful (Práctica 4) corriendo en: http://localhost:${PORT}`,
  );
  console.log(`🔧 Desarrollado por la agencia Goodmanbisnes`);
});
