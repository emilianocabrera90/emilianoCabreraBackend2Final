import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import './config/db.config.js'; // Conexión a MongoDB

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en puerto ${PORT}`);
});
