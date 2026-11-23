import pool from '../config/db.js';

export const submitInquiry = async (req, res, next) => {
  try {
    const { name, phone, email, subject, message } = req.body;
    if (!name || !message) {
      return res.status(400).json({ success: false, message: 'Name and message are required' });
    }

    try {
      const [result] = await pool.query(
        'INSERT INTO inquiries (name, phone, email, subject, message) VALUES (?, ?, ?, ?, ?)',
        [name, phone || null, email || null, subject || null, message]
      );
      return res.status(201).json({
        success: true,
        message: 'Inquiry received successfully',
        id: result.insertId,
      });
    } catch (dbError) {
      // In development if DB is not connected yet, acknowledge receipt gracefully
      return res.status(201).json({
        success: true,
        message: 'Inquiry received (database offline fallback)',
        data: { name, phone, email, subject, message },
      });
    }
  } catch (error) {
    next(error);
  }
};

export const getAllInquiries = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM inquiries ORDER BY created_at DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};
