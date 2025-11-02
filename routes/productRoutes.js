const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// POST /products — Add new product
router.post("/", async (req, res) => {
	try {
		const { name, sku, price, stockQuantity, category } = req.body;

		// Manual validation: required fields
		if (!name || !sku || price === undefined || stockQuantity === undefined) {
			return res.status(400).json({ error: "Missing required fields" });
		}

		// Ensure numeric values for price and stockQuantity
		if (isNaN(price) || isNaN(stockQuantity)) {
			return res.status(400).json({ error: "Price and stockQuantity must be numbers" });
		}

		// Create product in DB (coerce numeric fields)
		const newProduct = await Product.create({
			name,
			sku,
			price: Number(price),
			stockQuantity: Number(stockQuantity),
			category,
		});

		return res.status(201).json({
			message: "Product added successfully",
			product: newProduct,
		});
	} catch (error) {
		// Duplicate key (unique SKU) from MongoDB
		if (error && error.code === 11000) {
			return res.status(409).json({ error: "SKU must be unique" });
		}
		return res.status(400).json({ error: error.message });
	}
});

module.exports = router;