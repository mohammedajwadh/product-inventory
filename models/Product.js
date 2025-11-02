const mongoose = require("mongoose");
const ProductSchema = new mongoose.Schema({
name: {
type: String,
required: [true, "Product name is required"],
trim: true,
},
sku: {
type: String,
required: [true, "SKU is required"],
unique: true,
uppercase: true,
},
price: {
type: Number,
required: [true, "Price is required"],
min: [0, "Price must be greater than 0"],
},
stockQuantity: {
type: Number,
required: [true, "Stock quantity is required"],
min: [0, "Stock quantity cannot be negative"],
validate: {
validator: Number.isInteger,
message: "Stock quantity must be an integer",
},
},
category: {
type: String,
enum: ["electronics", "clothing", "grocery",
"accessories"],
required: false,
},
});

// Optional pre-save hook
ProductSchema.pre("save", function (next) {
	console.log(`Saving product: ${this.name}`);
	next();
});
module.exports = mongoose.model("Product", ProductSchema);