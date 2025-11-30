const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String },
  price: { type: Number, required: true },
  image: { type: String }, // URL
  category: { type: String, required: true }, // Men/Women/Kids
  sizes: [{ type: String }], // e.g. ["S","M","L","XL"]
  stock: { type: Number, default: 100 }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
