require("dotenv").config();
const express = require("express");
const { initDB } = require("./config/db");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Product CRUD API (MySQL) is running" });
});

app.use("/products", productRoutes);

const PORT = process.env.PORT || 5002;

const start = async () => {
  await initDB();
  app.listen(PORT, () => console.log(`MySQL server running on port ${PORT}`));
};

start();
