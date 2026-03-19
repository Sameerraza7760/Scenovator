import app from "./src/app.js";
import { env } from "./src/config/env.js";
import { startOrderCron } from "./src/cron/order.cron.js";

app.get("/", (req, res) => {
  res.send("🚀 Scanovator API Server is running...");
});
app.listen(env.PORT, () => {
  console.log(`Server running on port ${env.PORT}`);
});
startOrderCron();