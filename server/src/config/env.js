const path = require('path');
const crypto = require('crypto');
const dotenv = require('dotenv');

// Load environment variables from server/.env or root .env file if available.
const envPathServer = path.resolve(__dirname, '../../.env');
const envPathRoot = path.resolve(__dirname, '../../../.env');
dotenv.config({ path: envPathServer });
dotenv.config({ path: envPathRoot });

const NODE_ENV = process.env.NODE_ENV || 'development';
const isProduction = NODE_ENV === 'production';

function resolveJwtSecret(name) {
  const value = process.env[name];

  if (isProduction) {
    if (!value || value.length < 32) {
      throw new Error(`${name} must be explicitly configured with at least 32 characters in production.`);
    }
    return value;
  }

  // Development and tests use process-local secrets rather than committed defaults.
  return value || crypto.randomBytes(48).toString('hex');
}

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/skillmatrix';
const JWT_ACCESS_SECRET = resolveJwtSecret('JWT_ACCESS_SECRET');
const JWT_REFRESH_SECRET = resolveJwtSecret('JWT_REFRESH_SECRET');
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

module.exports = {
  PORT: parseInt(process.env.PORT || '5000', 10),
  NODE_ENV,
  MONGODB_URI,
  JWT_ACCESS_SECRET,
  JWT_REFRESH_SECRET,
  CLIENT_URL,
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || '',
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || '',
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || '',
  RATE_LIMIT_WINDOW: parseInt(process.env.RATE_LIMIT_WINDOW || '900000', 10),
  RATE_LIMIT_MAX: parseInt(process.env.RATE_LIMIT_MAX || '100', 10),
};
