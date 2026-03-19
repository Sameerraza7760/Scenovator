import axios from "axios";

const SHOPIFY_STORE = process.env.SHOPIFY_STORE;
const SHOPIFY_TOKEN = process.env.SHOPIFY_TOKEN;

export const fulfillShopifyOrder = async (orderId) => {
  try {
    const shopifyOrderId = orderId; // adjust later
    const url = `https://${SHOPIFY_STORE}/admin/api/2024-01/orders/${shopifyOrderId}/fulfillments.json`;

    const response = await axios.post(
      url,
      {
        fulfillment: {
          notify_customer: true,
        },
      },
      {
        headers: {
          "X-Shopify-Access-Token": SHOPIFY_TOKEN,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error(
      "❌ Shopify Error:",
      error.response?.data || error.message
    );
    throw new Error("Shopify fulfillment failed");
  }
};