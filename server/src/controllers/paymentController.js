import * as paymentService from '../services/paymentService.js';

export const getServicePrice = async (req, res, next) => {
  try {
    const { serviceName } = req.params;
    const price = await paymentService.fetchServicePriceFromDb(serviceName);
    res.status(200).json({
      success: true,
      data: {
        serviceName,
        price,
        currency: 'INR',
      },
    });
  } catch (error) {
    next(error);
  }
};

export const createOrder = async (req, res, next) => {
  try {
    const result = await paymentService.createPaymentOrder(req.body);
    res.status(200).json({
      success: true,
      message: result.isCash ? 'Cash at Studio selection confirmed' : 'Razorpay order created successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const verifyPayment = async (req, res, next) => {
  try {
    const result = await paymentService.verifyPaymentSignature(req.body);
    res.status(200).json({
      success: true,
      message: 'Payment verified successfully and recorded in database',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getPaymentReceipt = async (req, res, next) => {
  try {
    const { transactionReference } = req.params;
    const receipt = await paymentService.fetchPaymentByReference(transactionReference);
    if (!receipt) {
      return res.status(404).json({ success: false, message: 'Payment transaction record not found' });
    }
    res.status(200).json({
      success: true,
      data: receipt,
    });
  } catch (error) {
    next(error);
  }
};
