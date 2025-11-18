const express = require("express");
const router = express.Router();

// Carga el controlador
const ProjectController = require("../controllers/projects");

// Configurar multer
const multer = require("multer");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads/images/");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Definir rutas
router.post("/save", ProjectController.save);
router.get("/list", ProjectController.list);
router.get("/item/:id", ProjectController.item);
router.delete("/delete/:id", ProjectController.deleteProject);
router.put("/update", ProjectController.update);
router.put("/upload/:id", upload.single("image"), ProjectController.upload);
router.get("/image/:fileName", ProjectController.getImage);

// Exportar el rutas
module.exports = router;
