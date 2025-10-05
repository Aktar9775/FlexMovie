const express = require("express");
const cors = require("cors");
const productRoutes = require("./routes/productRouters");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/products", productRoutes);

// Optional root route
app.get("/", (req, res) => {
  res.send("Hello Server is ready");
});

module.exports = app;
