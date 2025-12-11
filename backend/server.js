import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import videoRoutes from './routes/videoRoutes.js';
import contactRoutes from './routes/contactRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: '🎥 Video Downloader API',
    author: 'Asry Ahamed',
    version: '1.0.0',
    endpoints: {
      videoInfo: 'POST /api/video-info',
      download: 'POST /api/download',
      contact: 'POST /api/contact'
    }
  });
});

app.use('/api', videoRoutes);
app.use('/api', contactRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`👨‍💻 Built by Asry Ahamed`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
});