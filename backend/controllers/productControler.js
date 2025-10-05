const fs = require("fs");
const path = require("path");

const dataFile = path.join(__dirname, "../data/products.json");

// Helper functions
const readData = () => {
  if (!fs.existsSync(dataFile)) return [];
  return JSON.parse(fs.readFileSync(dataFile));
};

const writeData = (data) => {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
};

// Controller functions
exports.getProducts = (req, res) => {
  const data = readData();
  res.json(data);
};

exports.addProduct = (req, res) => {
  const data = readData();
  const newProduct = { id: Date.now(), ...req.body };
  data.push(newProduct);
  writeData(data);
  res.json(newProduct);
};

exports.deleteProduct = (req, res) => {
  const id = parseInt(req.params.id);
  const data = readData();
  const index = data.findIndex((item) => item.id === id);

  if (index === -1) return res.status(404).json({ message: "Product not found" });

  const deletedProduct = data.splice(index, 1);
  writeData(data);
  res.json({ message: "Deleted successfully", deletedProduct });
};

exports.updateProduct = (req, res) => {
  const id = parseInt(req.params.id);
  const data = readData();
  const index = data.findIndex((item) => item.id === id);

  if (index === -1) return res.status(404).json({ message: "Product not found" });

  data[index] = { ...data[index], ...req.body };
  writeData(data);
  res.json({ message: "Updated successfully", product: data[index] });
};
