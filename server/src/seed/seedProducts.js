import 'dotenv/config';
import { connectDB } from '../config/db.js';
import Product from '../models/Product.js';
import mongoose from 'mongoose';

const products = [
  {
    name: 'Classic Crew T-Shirt',
    description: 'A soft, breathable cotton crew-neck t-shirt for everyday wear.',
    price: 12.99,
    category: 'unisex',
    images: ['https://picsum.photos/seed/tshirt1/600/700'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Black', 'Navy'],
    stock: 50,
  },
  {
    name: "Men's Slim Fit Jeans",
    description: 'Slim fit denim jeans with a comfortable stretch.',
    price: 39.99,
    category: 'men',
    images: ['https://picsum.photos/seed/jeans1/600/700'],
    sizes: ['30', '32', '34', '36', '38'],
    colors: ['Dark Blue', 'Black'],
    stock: 30,
  },
  {
    name: "Women's Floral Summer Dress",
    description: 'Lightweight floral-print dress, perfect for warm days.',
    price: 34.5,
    category: 'women',
    images: ['https://picsum.photos/seed/dress1/600/700'],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Floral Pink', 'Floral Blue'],
    stock: 25,
  },
  {
    name: 'Zip-Up Hoodie',
    description: 'Warm fleece-lined hoodie with a front zip and kangaroo pocket.',
    price: 29.99,
    category: 'unisex',
    images: ['https://picsum.photos/seed/hoodie1/600/700'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Grey', 'Black', 'Maroon'],
    stock: 40,
  },
  {
    name: "Kids' Graphic Tee",
    description: 'Fun printed t-shirt made from soft cotton, sized for kids.',
    price: 9.99,
    category: 'kids',
    images: ['https://picsum.photos/seed/kidstee1/600/700'],
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    colors: ['Yellow', 'Sky Blue'],
    stock: 35,
  },
  {
    name: "Women's Tailored Blazer",
    description: 'A structured blazer that pairs well with both casual and formal outfits.',
    price: 59.0,
    category: 'women',
    images: ['https://picsum.photos/seed/blazer1/600/700'],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Black', 'Beige'],
    stock: 18,
  },
  {
    name: "Men's Oxford Shirt",
    description: 'A crisp button-down Oxford shirt for smart-casual occasions.',
    price: 27.5,
    category: 'men',
    images: ['https://picsum.photos/seed/oxford1/600/700'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Light Blue'],
    stock: 22,
  },
  {
    name: 'Jogger Sweatpants',
    description: 'Relaxed-fit joggers with an elastic cuff and drawstring waist.',
    price: 24.99,
    category: 'unisex',
    images: ['https://picsum.photos/seed/joggers1/600/700'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Grey', 'Black', 'Olive'],
    stock: 45,
  },
];

async function run() {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(`Seeded ${products.length} products.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
