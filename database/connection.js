const mongoose = require("mongoose");

const connection = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/bd-portafolio");
    console.log("Conexión a la base de datos establecida");
  } catch (error) {
    console.error(error);
    throw new Error("Error al conectar a la base de datos");
  }
};

module.exports = connection;
