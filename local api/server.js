const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, "products.json");

// Helper — read file
function readProducts() {
  const data = fs.readFileSync(DATA_FILE, "utf8");
  return JSON.parse(data);
}

// Helper — write file
function writeProducts(products) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(products, null, 2));
}

// GET all products
app.get("/api/products", (req, res) => {
  const products = readProducts();
  res.json(products);
});

// POST a new product
app.post("/api/products", (req, res) => {
  const { name, price, description, img } = req.body;

  if (!name || !price || !description || !img) {
    return res.status(400).json({
      message: "name, price, description, img are required"
    });
  }

  const products = readProducts();

  const newProduct = {
    id: Date.now(),
    name,
    price: Number(price),
    description,
    img
  };

  products.push(newProduct);
  writeProducts(products);

  res.status(201).json(newProduct);
});

app.listen(5000, () => {
  console.log("API running at http://localhost:5000");
});