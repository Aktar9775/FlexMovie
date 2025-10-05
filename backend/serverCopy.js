const express = require("express");
const app = express();
const port = 5000;
const fs = require("fs");

// Middleware
app.use(express.json());

// Load existing data from products.json
let data = [];
try {
  if (fs.existsSync("products.json")) {
    data = JSON.parse(fs.readFileSync("products.json"));
  }
} catch (err) {
  console.error("Error reading products.json:", err);
}

// Routes
app.get("/", (req, res) => {
  res.send("Hello Server is ready");
});

// Get all products
app.get("/products", (req, res) => {
  res.json(data);
});

// Sample API data
app.get("/api/data", (req, res) => {
  res.json({ message: "this data from backend", name: "Sohel Aktar" });
});

// Add new product
app.post("/products", (req, res) => {
  const newProduct = { id: Date.now(), ...req.body };
  data.push(newProduct);
  fs.writeFileSync("products.json", JSON.stringify(data, null, 2));
  res.json(newProduct);
});

// Delete product
app.delete("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = data.findIndex((item) => item.id === id);

  if (index !== -1) {
    const deletedProduct = data.splice(index, 1);
    fs.writeFileSync("products.json", JSON.stringify(data, null, 2));
    res.json({ message: "Deleted successfully", deletedProduct });
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

// Update product
app.put("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = data.findIndex((item) => item.id === id);

  if (index !== -1) {
    data[index] = { ...data[index], ...req.body };
    fs.writeFileSync("products.json", JSON.stringify(data, null, 2));
    res.json({ message: "Updated successfully", product: data[index] });
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
