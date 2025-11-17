// Importar dependencias
const connection = require("./database/connection");
const express = require("express");
const cors = require("cors");

// Conexión a la base de datos
connection();

// Crear el servidor
const app = express();
const port = 3100;

// Congigurar el CORS
app.use(cors());

// Convertir el body a objetos JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cargar rutas
const projectRoutes = require("./routes/projects");
app.use("/api/project", projectRoutes);

// Crear endpoints de prueba
app.get("/", (req, res) => {
  return res.status(200).send({
    message: "Bienvenido a mi API REST en NodeJS",
    author: "SFP",
  });
});

app.get("/pruebas", (req, res) => {
  console.log("Alguien ha entrado en /pruebas");

  return res.status(200).send({
    message: "Hola mundo desde mi API REST en NodeJS",
  });
});

// Poner el server a escuchar en un puerto
app.listen(port, () => {
  console.log(`El Servidor escuchando en http://localhost:${port}`);
});
