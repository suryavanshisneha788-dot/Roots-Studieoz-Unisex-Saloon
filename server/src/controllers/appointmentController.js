import * as appointmentService from '../services/appointmentService.js';

export const getStylists = async (req, res, next) => {
  try {
    const { category } = req.query;
    const stylists = await appointmentService.fetchStylists(category);
    res.status(200).json({
      success: true,
      data: stylists,
    });
  } catch (error) {
    next(error);
  }
};

export const checkAvailability = async (req, res, next) => {
  try {
    const { date, stylistId } = req.query;
    const slots = await appointmentService.fetchAvailability(date, stylistId);
    res.status(200).json({
      success: true,
      data: slots,
    });
  } catch (error) {
    next(error);
  }
};

export const createAppointment = async (req, res, next) => {
  try {
    const result = await appointmentService.bookAppointment(req.body);
    res.status(201).json({
      success: true,
      message: 'Appointment confirmed successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getAppointmentByReference = async (req, res, next) => {
  try {
    const appointment = await appointmentService.fetchAppointmentByReference(req.params.reference);
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    res.status(200).json({ success: true, data: appointment });
  } catch (error) {
    next(error);
  }
};

export const getAllAppointments = async (req, res, next) => {
  try {
    const appointments = await appointmentService.fetchAppointments();
    res.status(200).json({
      success: true,
      data: appointments,
    });
  } catch (error) {
    next(error);
  }
};

export const updateAppointmentStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const updated = await appointmentService.modifyAppointmentStatus(req.params.id, status);
    res.status(200).json({
      success: true,
      message: `Appointment status updated to ${status}`,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};
