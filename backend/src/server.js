const app = require("./app");
const connectMongo = require("./config/mongo");
const db = require("./config/mysql");

require("dotenv").config();

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  
  try {
    const connection = await db.getConnection();
    console.log("Conexión a MySQL establecida correctamente");
    connection.release();
  } catch (error) {
    console.error("Error de conexión a MySQL:", error.message);
    process.exit(1);
  }

  await connectMongo();

  app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
  });
};

startServer();
