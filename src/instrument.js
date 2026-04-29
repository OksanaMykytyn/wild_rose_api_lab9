require("dotenv").config();

const Sentry = require("@sentry/node");

if (process.env.SENTRY_DSN) {
  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    sendDefaultPii: true,

    environment: process.env.NODE_ENV || "development",

    tracesSampleRate: 1.0,
  });
}

module.exports = Sentry;
