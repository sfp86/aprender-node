const Project = require("../models/projects");

const save = async (req, res) => {
  // Recoger los parámetros que llegan por body
  let body = req.body;

  // Valido datos
  if (!body.name || !body.description || !body.state) {
    return res.status(400).send({
      status: "error",
      message: "Faltan datos por enviar",
    });
  }

  // Crear el objeto a guardar
  let projectToSave = new Project(body);

  // Guardar el objeto en BBDD
  projectToSave
    .save()
    .then((project) => {
      if (!project) {
        return res.status(404).send({
          status: "error",
          message: "El proyecto no se ha guardado",
        });
      }
      return res.status(200).send({
        status: "success",
        project,
      });
    })
    .catch((err) => {
      return res.status(500).send({
        status: "error",
        message: "Error al guardar el proyecto",
      });
    });
};
// Crear un nuevo proyecto

module.exports = {
  save,
};
