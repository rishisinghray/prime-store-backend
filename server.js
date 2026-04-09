const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect("mongodb+srv://rishii:Rz1mUQbrhiuNf1TB@cluster0.4nxqnaq.mongodb.net/primestore?retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log(err));


// ✅ Test Route
app.get("/", (req, res) => {
  res.send("API running 🚀");
});


// ✅ Product Schema
const productSchema = new mongoose.Schema({
  title: String,
  price: Number,
  image: String,
  link: String
});

const Product = mongoose.model("Product", productSchema);


// ✅ Add Product API
app.post("/add-product", async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.json({ message: "Product Added ✅" });
  } catch (error) {
    res.json({ error: error.message });
  }
});


// ✅ Get All Products
app.get("/products", async (req, res) => {
  const data = await Product.find();
  res.json(data);
});


// ✅ Delete Product
app.delete("/delete/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted ✅" });
});


// ✅ Server Start
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
