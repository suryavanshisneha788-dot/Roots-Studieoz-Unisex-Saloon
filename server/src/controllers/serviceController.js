import * as salonService from '../services/salonService.js';

export const getAllServices = async (req, res, next) => {
  try {
    const services = await salonService.fetchServices(req.query);
    res.status(200).json({
      success: true,
      data: services,
    });
  } catch (error) {
    next(error);
  }
};

export const getServiceById = async (req, res, next) => {
  try {
    const service = await salonService.fetchServiceById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }
    res.status(200).json({ success: true, data: service });
  } catch (error) {
    next(error);
  }
};

export const createService = async (req, res, next) => {
  try {
    const newService = await salonService.addService(req.body);
    res.status(201).json({
      success: true,
      message: 'Service added successfully',
      data: newService,
    });
  } catch (error) {
    next(error);
  }
};
