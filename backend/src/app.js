require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const estudiantesRoutes = require('./routes/estudiantes');

const app = express();

// Middlewares
app.use(cors());
app.use(helmet());
app.use(express.json());

// Rutas
app.use('/api/estudiantes', estudiantesRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'API de Gestión Académica funcionando ✅' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
