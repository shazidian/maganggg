require("dotenv").config();

const app = require("./src/app");

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Receiver berjalan di port ${PORT}`);
});

process.on("exit", (code) => {
  console.log("Process EXIT dengan code:", code);
});

process.on("SIGINT", () => {
  console.log("SIGINT diterima");
  process.exit(0);
});

process.on("SIGTERM", () => {
  console.log("SIGTERM diterima");
  process.exit(0);
});

process.on("uncaughtException", (err) => {
  console.error("UNCAUGHT EXCEPTION:");
  console.error(err);
});

process.on("unhandledRejection", (err) => {
  console.error("UNHANDLED REJECTION:");
  console.error(err);
});