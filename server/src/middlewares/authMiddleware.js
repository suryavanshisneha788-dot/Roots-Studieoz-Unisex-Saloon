import { verifyCustomerToken, verifyAdminToken } from '../utils/security.js';

/**
 * Authentication middleware for Customer Dashboard routes
 * Ensures customers only access their own appointments and records
 */
export const requireCustomerAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. Please sign in to access your customer dashboard.',
    });
  }

  const token = authHeader.split(' ')[1];
  const customer = verifyCustomerToken(token);

  if (!customer) {
    return res.status(401).json({
      success: false,
      message: 'Session expired or invalid credentials. Please sign in again.',
    });
  }

  req.customer = customer;
  next();
};

/**
 * Authentication middleware for Admin Console routes
 * Strictly enforces role === 'admin'
 */
export const requireAdminAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Administrative authorization token required. Access denied.',
    });
  }

  const token = authHeader.split(' ')[1];
  const admin = verifyAdminToken(token);

  if (!admin || admin.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Forbidden. You do not possess administrator credentials to access saloon operations.',
    });
  }

  req.admin = admin;
  next();
};


