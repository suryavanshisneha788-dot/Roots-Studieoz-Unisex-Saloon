import crypto from 'crypto';

const JWT_SECRET = process.env.JWT_SECRET || 'roots_studios_luxury_customer_secret_2026';

/**
 * Hash password with cryptographically secure random salt using scrypt
 */
export const hashPassword = (password) => {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { hash, salt };
};

/**
 * Verify password against stored hash and salt
 */
export const verifyPassword = (password, storedHash, salt) => {
  try {
    const hashToTest = crypto.scryptSync(password, salt, 64).toString('hex');
    return crypto.timingSafeEqual(Buffer.from(storedHash, 'hex'), Buffer.from(hashToTest, 'hex'));
  } catch (err) {
    return false;
  }
};

/**
 * Generate a signed JWT-compatible token with HMAC-SHA256
 */
export const generateCustomerToken = (payload, expiresInHours = 72) => {
  const header = {
    alg: 'HS256',
    typ: 'JWT',
  };

  const exp = Math.floor(Date.now() / 1000) + expiresInHours * 3600;
  const fullPayload = {
    ...payload,
    exp,
    iat: Math.floor(Date.now() / 1000),
    iss: 'ROOTS_STUDIOS_PHALTAN',
  };

  const base64UrlEncode = (obj) =>
    Buffer.from(JSON.stringify(obj))
      .toString('base64')
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');

  const encodedHeader = base64UrlEncode(header);
  const encodedPayload = base64UrlEncode(fullPayload);

  const signature = crypto
    .createHmac('sha256', JWT_SECRET)
    .update(`${encodedHeader}.${encodedPayload}`)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

  return `${encodedHeader}.${encodedPayload}.${signature}`;
};

/**
 * Generate a signed JWT-compatible token specifically for Administrators
 */
export const generateAdminToken = (payload, expiresInHours = 24) => {
  return generateCustomerToken(
    {
      ...payload,
      role: 'admin',
    },
    expiresInHours
  );
};

/**
 * Verify and decode an administrator token
 */
export const verifyAdminToken = (token) => {
  const decoded = verifyCustomerToken(token);
  if (!decoded) return null;
  if (decoded.role !== 'admin') return null;
  return decoded;
};

/**
 * Verify and decode token
 */
export const verifyCustomerToken = (token) => {
  if (!token || typeof token !== 'string') return null;

  const parts = token.split('.');
  if (parts.length !== 3) return null;

  const [encodedHeader, encodedPayload, signature] = parts;

  // Verify HMAC-SHA256 signature
  const expectedSignature = crypto
    .createHmac('sha256', JWT_SECRET)
    .update(`${encodedHeader}.${encodedPayload}`)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

  if (signature !== expectedSignature) {
    return null;
  }

  // Decode and check expiry
  try {
    const base64UrlDecode = (str) =>
      Buffer.from(str.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8');

    const payload = JSON.parse(base64UrlDecode(encodedPayload));
    const now = Math.floor(Date.now() / 1000);

    if (payload.exp && payload.exp < now) {
      return null; // Expired
    }

    return payload;
  } catch (err) {
    return null;
  }
};
