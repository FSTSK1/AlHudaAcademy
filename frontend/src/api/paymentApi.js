import api from "./axios";

export const createOrder    = (courseId)        => api.post(`/payment/checkout/${courseId}`);
export const verifyPayment  = (courseId, data)  => api.post(`/payment/verify/${courseId}`, data);
export const getMyPayments  = ()                => api.get("/payment/my-payments");

// Admin — supports ?status=&from=&to=&search=
export const getAllPayments  = (params = {})    => api.get("/payment/all", { params });
