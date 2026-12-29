
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import Product from "./models/Product.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, ".env") });

console.log("MONGO_URI loaded:", Boolean(process.env.MONGO_URI));

const products = [
  { name: "Everyday Backpack", description: "A lightweight backpack for college, work and everyday travel.", category: "Accessories", price: 1299, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900", stock: 18 },
  { name: "Wireless Headphones", description: "Comfortable over-ear headphones for music and focused study.", category: "Electronics", price: 2499, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900", stock: 12 },
  { name: "Classic Wrist Watch", description: "A simple everyday watch with a clean, minimal look.", category: "Accessories", price: 1899, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900", stock: 9 },
  { name: "Running Shoes", description: "Everyday trainers designed for comfortable movement.", category: "Fashion", price: 2999, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900", stock: 15 },
  { name: "Desk Lamp", description: "A compact lamp to brighten your reading and study space.", category: "Home", price: 999, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900", stock: 20 },
  { name: "Ceramic Coffee Mug", description: "A reusable ceramic mug for your daily coffee or tea.", category: "Home", price: 499, image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=900", stock: 30 }
];

try {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("Sample products added.");
} catch (error) {
  console.error("Database error:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
