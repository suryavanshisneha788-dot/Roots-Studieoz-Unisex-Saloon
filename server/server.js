import app from './src/app.js';
import dotenv from 'dotenv';
import { testConnection } from './src/config/db.js';
import { logger } from './src/utils/logger.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

// Test MySQL connection on boot (non-blocking)
testConnection();

app.listen(PORT, () => {
  logger.info(`ROOTS STUDIEOZ API Server running on http://localhost:${PORT}`);
  logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
