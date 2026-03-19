import cron from "node-cron";
import { getOrderById } from "../services/scanovator.service.js";
import { fulfillShopifyOrder } from "../services/shopify.service.js";

// 🔥 Run every 1 minutes
export const startOrderCron = () => {
  cron.schedule("*/1 * * * *", async () => {
    console.log("⏱️ Running cron job...");

    try {
      const orderId = "N6-27322"; 

      const order = await getOrderById(orderId);

      if (!order) {
        console.log("❌ Order not found");
        return;
      }

      if (order.status === "fulfilled") {
        console.log("✅ Order already fulfilled, skipping Shopify update");
        return;
      }

      console.log("📦 Order fetched:", order.order_id);

      if (order.actually_delivered && order.actually_delivered !== "") {
        console.log("✅ Order delivered, updating Shopify...");

        const response = await fulfillShopifyOrder(order.order_id);

        console.log("🎉 Shopify order fulfilled", response);
      } else {
        console.log("⌛ Order not delivered yet");
      }
    } catch (error) {
      console.error("🔥 Cron Error:", error.message);
    }
  });
};
