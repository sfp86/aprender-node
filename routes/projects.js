const express = require("express");
const router = express.Router();

// Carga el controlador
const ProjectController = require("../controllers/projects");

// Definir rutas
router.post("/save", ProjectController.save);

// Exportar el rutas
module.exports = router;
