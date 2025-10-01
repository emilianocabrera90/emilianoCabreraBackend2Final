import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import passport from 'passport';
import handlebars from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';

import router from './routes/index.js';
import initializePassport from './config/passport.config.js';

const app = express();

// Para usar __dirname con ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Motor de plantillas
app.engine('handlebars', handlebars.engine());
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'handlebars');

// Inicializar Passport
initializePassport();
app.use(passport.initialize());

// Rutas API
app.use('/api', router);

// Servir carpeta pública
app.use(express.static(path.join(__dirname, '../public')));

export default app;


