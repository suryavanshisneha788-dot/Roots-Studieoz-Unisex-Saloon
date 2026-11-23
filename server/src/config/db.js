import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import { logger } from '../utils/logger.js';

dotenv.config();

// Create connection pool with fallback configuration
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'roots_studios_db',
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export const initDatabase = async () => {
  try {
    const connection = await pool.getConnection();
    logger.info('Connected to MySQL Database. Initializing tables if needed...');

    // 1. Create stylists table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS stylists (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        category VARCHAR(50) NOT NULL,
        title VARCHAR(100) NOT NULL,
        experience_focus VARCHAR(150),
        is_available BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 2. Create services table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS services (
        id INT AUTO_INCREMENT PRIMARY KEY,
        category VARCHAR(50) NOT NULL,
        name VARCHAR(100) UNIQUE NOT NULL,
        description TEXT,
        duration_minutes INT DEFAULT 45,
        price DECIMAL(10, 2) NOT NULL,
        gender_target ENUM('unisex', 'men', 'women') DEFAULT 'unisex',
        is_featured BOOLEAN DEFAULT FALSE,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 3. Create appointments table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS appointments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        booking_reference VARCHAR(50) UNIQUE NOT NULL,
        customer_name VARCHAR(100) NOT NULL,
        customer_phone VARCHAR(20) NOT NULL,
        customer_email VARCHAR(100) NOT NULL,
        category VARCHAR(50) NOT NULL,
        service_name VARCHAR(150) NOT NULL,
        stylist_id INT,
        stylist_name VARCHAR(100),
        appointment_date DATE NOT NULL,
        appointment_time VARCHAR(20) NOT NULL,
        special_requests TEXT,
        status ENUM('confirmed', 'pending', 'completed', 'cancelled') DEFAULT 'confirmed',
        payment_status ENUM('unpaid', 'paid', 'pay_at_studio') DEFAULT 'unpaid',
        payment_method VARCHAR(50),
        transaction_reference VARCHAR(60),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_slot (stylist_id, appointment_date, appointment_time)
      )
    `);

    // 4. Create payments table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS payments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        transaction_reference VARCHAR(60) UNIQUE NOT NULL,
        booking_reference VARCHAR(50) NOT NULL,
        razorpay_order_id VARCHAR(100),
        razorpay_payment_id VARCHAR(100),
        amount DECIMAL(10, 2) NOT NULL,
        currency VARCHAR(10) DEFAULT 'INR',
        payment_method ENUM('upi', 'debit_card', 'credit_card', 'cash') NOT NULL,
        payment_status ENUM('paid', 'pending', 'failed') DEFAULT 'pending',
        customer_name VARCHAR(100),
        customer_phone VARCHAR(20),
        customer_email VARCHAR(100),
        service_name VARCHAR(150),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_booking_ref (booking_reference),
        INDEX idx_txn_ref (transaction_reference)
      )
    `);

    // 5. Create customers table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS customers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        phone VARCHAR(20) NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        salt VARCHAR(64) NOT NULL,
        preferred_category VARCHAR(50) DEFAULT 'hair',
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_customer_email (email),
        INDEX idx_customer_phone (phone)
      )
    `);

    connection.release();
    logger.info('MySQL tables verified / initialized successfully.');
    return true;
  } catch (error) {
    logger.warn(`MySQL Database offline/unavailable: ${error.message}`);
    logger.warn('Backend will use synchronized fallback storage for seamless operation.');
    return false;
  }
};

export const testConnection = async () => {
  return await initDatabase();
};

export default pool;
