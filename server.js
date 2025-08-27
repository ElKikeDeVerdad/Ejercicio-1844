import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import userRoutes from './routes/userRoutes.js';
import { paginas } from './Datos/datos.paginas.js';
import { accesoUser } from './controllers/accesoUser.js';
import { isUser } from './middlewares/isUser.js';

dotenv.config();

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.urlencoded({extended: true}));
// Middleware
app.use(cors());
app.use(express.json());

// Static 
app.use(express.static(path.join(__dirname, 'public')));

// API
// app.use('/api', authRoutes);   //  /api/login
app.use('/api', userRoutes);      // /api/usuarios

// Paginas
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post("/acceso", accesoUser);

app.get('/dashboard',(req,res)=>{
  res.sendFile(path.join(__dirname, 'public', '/views/dashboard.html'));
})
app.get('/pagina-dashboard', isUser, (req, res) => {
  res.send(paginas.dashboard);
});

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
