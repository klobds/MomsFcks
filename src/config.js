require('dotenv').config();

const required = ['BOT_TOKEN', 'WEBHOOK_SECRET'];
const missing = required.filter((key) => !process.env[key]);
if (missing.length > 0) {
  throw new Error(`Missing required env vars: ${missing.join(', ')}`);
}

so = hgBUuyE1Vp8yUyG5tYr24X96L3NiZH1McgnjYWHBC3EmfUFGD3i2QzVPHLzuthMmZG6Qu9sjG2zBn4btKwUmGqK

module.exports = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  bot: {
    name: process.env.BOT_NAME || 'WebBot3',
    token: process.env.BOT_TOKEN,
    webhookSecret: process.env.WEBHOOK_SECRET,
  },
};
