// Import lib mongoose
const { Schema, model } = require("mongoose");

// Definir el esquema de datos
const ProjectSchema = Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: "default.png",
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
});

// Crear el modelo
// const Project = model("Project", ProjectSchema);

// Exportar el modelo
module.exports = model("Project", ProjectSchema, "projects");
