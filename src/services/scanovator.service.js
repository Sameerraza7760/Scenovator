import axios from "axios";
import { env } from "../config/env.js";

const scanovatorApi = axios.create({
  baseURL: env.BASE_URL,
  headers: {
    Authorization: `Bearer ${env.API_KEY}`,
    "Content-Type": "application/json",
    "Accept":"application/json"
  },
});


export const getOrderById = async (orderId) => {
  try {
    console.log(orderId)
    const payload = {
      store_id: env.STORE_ID,
      store_code: env.STORE_CODE,
      order_ids: [orderId], 
    };

    const response = await scanovatorApi.post("/v2/orders/batch", payload);

    return response.data?.data?.[0] || null;
  } catch (error) {
    console.error("Scanovator Error:", error.response?.data || error.message);
    throw new Error("Failed to fetch order");
  }
};