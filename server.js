const express = require("express");

const mongoose = require("mongoose");
require("dotenv").config();
const productRoutes = require("./routes/productRoutes");
const app = express();
app.use(express.json());
// ✅ Use routes
app.use("/products", productRoutes);
// Optional base route
app.get("/", (req, res) => {
res.send("API is running...");
});
// ✅ Connect MongoDB
mongoose
.connect(process.env.MONGO_URI)
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.log("❌ MongoDB Connection Error:",
err));
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));