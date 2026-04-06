import express from "express";
import { checkout, verifyPayment, getMyPayments, getAllPayments } from "../controllers/payment.controller.js";
import { isAuth, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/checkout/:id",  isAuth,          checkout);
router.post("/verify/:id",    isAuth,          verifyPayment);
router.get("/my-payments",    isAuth,          getMyPayments);
router.get("/all",            isAuth, isAdmin, getAllPayments); // ?status=&from=&to=&search=

export default router;
