const cron = require("node-cron");
const Inventory = require("../models/Inventory");
const sendEmail = require("./sendEmail");

// Scheduled job: runs every hour and checks every inventory item against
// LOW_STOCK_THRESHOLD, independent of the real-time check that runs after
// each order (utils/cron.js covers items that were never ordered but are
// still running low, or restocked between checks).
const startLowStockCron = () => {
  cron.schedule("0 * * * *", async () => {
    try {
      const threshold = Number(process.env.LOW_STOCK_THRESHOLD);
      const lowItems = await Inventory.find({
        stock: { $lt: threshold },
        lowStockNotified: false,
      });

      if (lowItems.length === 0) return;

      const listHtml = lowItems
        .map((i) => `<li>${i.name} (${i.category}) — ${i.stock} units left</li>`)
        .join("");

      await sendEmail({
        to: process.env.ADMIN_ALERT_EMAIL,
        subject: `Scheduled low-stock report: ${lowItems.length} item(s) below threshold`,
        html: `<p>The following items are below the ${threshold}-unit threshold:</p><ul>${listHtml}</ul>`,
      });

      for (const item of lowItems) {
        item.lowStockNotified = true;
        await item.save();
      }

      console.log(`[cron] Low-stock email sent for ${lowItems.length} item(s)`);
    } catch (err) {
      console.error("[cron] Low-stock check failed:", err.message);
    }
  });

  console.log("Low-stock cron job scheduled (hourly).");
};

module.exports = startLowStockCron;
