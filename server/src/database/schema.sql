-- ROOTS STUDIOS - Database Schema
-- Location: Phaltan, Maharashtra, India

CREATE DATABASE IF NOT EXISTS roots_studios_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE roots_studios_db;

-- 1. Stylists & Specialists Table
CREATE TABLE IF NOT EXISTS stylists (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL COMMENT 'hair, skin, nails, makeup, all',
  title VARCHAR(100) NOT NULL,
  experience_focus VARCHAR(150),
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Services Catalog & Pricing Table
CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category VARCHAR(50) NOT NULL COMMENT 'Hair Studio, Skin Studio, Nail Studio, Makeup Studio',
  name VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  duration_minutes INT DEFAULT 45,
  price DECIMAL(10, 2) NOT NULL,
  gender_target ENUM('unisex', 'men', 'women') DEFAULT 'unisex',
  is_featured BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3. Appointments Booking Table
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
  FOREIGN KEY (stylist_id) REFERENCES stylists(id) ON DELETE SET NULL,
  INDEX idx_slot (stylist_id, appointment_date, appointment_time)
);

-- 4. Payments & Transactions Table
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
);

-- 5. Customers Table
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
);

-- 6. Contact Inquiries Table
CREATE TABLE IF NOT EXISTS inquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  email VARCHAR(100),
  subject VARCHAR(150),
  message TEXT NOT NULL,
  status ENUM('new', 'read', 'resolved') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
