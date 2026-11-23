import * as customerService from '../services/customerService.js';

export const register = async (req, res, next) => {
  try {
    const result = await customerService.registerCustomer(req.body);
    res.status(201).json({
      success: true,
      message: 'Customer account created successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const result = await customerService.loginCustomer(req.body);
    res.status(200).json({
      success: true,
      message: 'Signed in successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    const profile = await customerService.getCustomerProfile(req.customer.id, req.customer.email);
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Customer profile not found' });
    }
    res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const updated = await customerService.updateCustomerProfile(req.customer.id, req.body);
    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const getDashboardSummary = async (req, res, next) => {
  try {
    const summary = await customerService.getCustomerDashboardMetrics(req.customer.email, req.customer.phone);
    res.status(200).json({
      success: true,
      data: summary,
    });
  } catch (error) {
    next(error);
  }
};

export const getAppointments = async (req, res, next) => {
  try {
    const { filter, search } = req.query;
    const appointments = await customerService.getCustomerAppointments(
      req.customer.email,
      req.customer.phone,
      { filter, search }
    );
    res.status(200).json({
      success: true,
      data: appointments,
    });
  } catch (error) {
    next(error);
  }
};

export const cancelAppointment = async (req, res, next) => {
  try {
    const { bookingReference } = req.params;
    const { reason } = req.body;
    const result = await customerService.cancelCustomerAppointment(
      bookingReference,
      req.customer.email,
      req.customer.phone,
      reason
    );
    res.status(200).json({
      success: true,
      message: result.message,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getPayments = async (req, res, next) => {
  try {
    const payments = await customerService.getCustomerPayments(req.customer.email, req.customer.phone);
    res.status(200).json({
      success: true,
      data: payments,
    });
  } catch (error) {
    next(error);
  }
};
