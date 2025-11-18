const fs = require("fs");
const path = require("path");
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

const list = async (req, res) => {
  Project.find()
    .then((projects) => {
      if (!projects || projects.length === 0) {
        return res.status(404).send({
          status: "error",
          message: "No hay proyectos para mostrar",
        });
      }
      return res.status(200).send({
        status: "success",
        projects,
      });
    })
    .catch((err) => {
      return res.status(500).send({
        status: "error",
        message: "Error al listar los proyectos",
      });
    });
};

const item = async (req, res) => {
  // Sacar el id de la url
  let id = req.params.id;

  Project.findById(id)
    .then((project) => {
      if (!project) {
        return res.status(404).send({
          status: "error",
          message: "No existe el proyecto",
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
        message: "Error al buscar un doc especiífico",
      });
    });
};

const deleteProject = async (req, res) => {
  // Sacar el id de la url
  let id = req.params.id;
  Project.findByIdAndDelete(id)
    .then((project) => {
      if (!project) {
        return res.status(404).send({
          status: "error",
          message: "No existe el proyecto",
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
        message: "Error al eliminar un doc específico",
      });
    });
};

const update = async (req, res) => {
  // Recoger los datos del body
  let data = req.body;
  Project.findByIdAndUpdate(id, data, { new: true })
    .then((project) => {
      if (!body || !body.id) {
        return res.status(404).send({
          status: "error",
          message: "No existe el proyecto",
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
        message: "Error al actualizar el proyecto",
      });
    });
};

const upload = async (req, res) => {
  let id = req.params.id;
  if (!req.file) {
    return res.status(400).json({
      status: "error",
      message: "No se ha subido ningún archivo",
    });
  }

  const filePath = req.file.path;
  const fileName = path.basename(filePath);
  const fileExtension = path
    .extname(fileName)
    .toLowerCase()
    .toLocaleLowerCase()
    .replace(".", "");

  const validateExtensions = ["png", "jpg", "jpeg", "gif"];
  if (!validateExtensions.includes(fileExtension)) {
    fs.unlinkSync(filePath);
    return res.status(400).json({
      status: "error",
      message: "La extensión del archivo no es válida",
    });
  }

  Project.findByIdAndUpdate({ _id: id }, { image: fileName }, { new: false })
    .then((project) => {
      if (!project) {
        fs.unlinkSync(filePath);
        return res.status(404).send({
          status: "error",
          message: "No existe el proyecto",
        });
      }
    })
    .catch((err) => {
      fs.unlinkSync(filePath);
      return res.status(500).send({
        status: "error",
        message: "Error al actualizar el proyecto",
      });
    });

  if (project.image && project.image !== "default.png") {
    const previousImagePath = path.join(
      __dirname,
      "../uploads/images/",
      project.image
    );
    if (fs.existsSync(previousImagePath)) {
      fs.unlinkSync(previousImagePath);
    }
  }

  return res.status(200).send({
    status: "success",
    message: "Archivo subido correctamente",
    newFile: req.file.filename,
  });
};

const getImage = async (req, res) => {
  const fileName = req.params.fileName;
  const filePath = path.join(__dirname, "../uploads/images/", fileName);
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      return res.status(404).send({
        status: "error",
        message: "La imagen no existe",
      });
    }
    return res.sendFile(filePath);
  });
};

// Crear un nuevo proyecto
module.exports = {
  save,
  list,
  item,
  deleteProject,
  update,
  upload,
  getImage,
};
