import express from 'express';
import cors from "cors";
import 'dotenv/config'; 

import authRoutes from './routes/api/r_auth.js'; 
import cargoRoutes from "./routes/api/r_cargo.js";
import eventoRoutes from './routes/api/r_evento.js';
import usuarioRoutes from "./routes/api/r_usuario.js";
import noticiaRoutes from "./routes/api/r_noticia.js";
import ministroRoutes from './routes/api/r_ministro.js';
import testimonioRoutes from "./routes/api/r_testimonio.js";
import tipoEventoRoutes from "./routes/api/r_tipoEvento.js";
import horaPiadosaRoutes from "./routes/api/r_horaPiadosa.js";
import sedesRoutes from "./routes/api/r_sede.js";

import './models/associations.js'; 

const app = express();

app.use(express.json());
app.use(cors());

// 4. Definición de Rutas
app.use('/api/auth', authRoutes);
app.use('/api/cargo', cargoRoutes);
app.use('/api/eventos', eventoRoutes);
app.use('/api/noticia', noticiaRoutes);
app.use('/api/usuario', usuarioRoutes);
app.use('/api/ministros', ministroRoutes);
app.use('/api/tipoEvento', tipoEventoRoutes);
app.use('/api/testimonio', testimonioRoutes);
app.use('/api/horaPiadosa', horaPiadosaRoutes);
app.use('/api/sedes', sedesRoutes);

export default app;