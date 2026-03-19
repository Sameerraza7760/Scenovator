import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: process.env.PORT || 5000,
  BASE_URL: process.env.SCANOVATOR_BASE_URL,
  API_KEY: process.env.SCANOVATOR_API_KEY,
  STORE_ID:process.env.STORE_ID,
  STORE_CODE:process.env.STORE_CODE
};