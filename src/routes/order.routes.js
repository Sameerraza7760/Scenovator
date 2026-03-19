import express from "express";
import { fetchOrderById } from "../controllers/order.controller.js";

const router = express.Router();

router.get("/orders/:id", fetchOrderById)
export default router;