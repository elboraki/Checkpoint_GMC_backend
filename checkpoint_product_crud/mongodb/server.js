require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Product CRUD API (MongoDB) is running" });
});

app.use("/products", productRoutes);

const PORT = process.env.PORT || 5001;

const start = async () => {
  await connectDB();
  app.listen(PORT, () => console.log(`MongoDB server running on port ${PORT}`));
};

start();
