import { Router } from 'express';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { processPayment } from '../services/paymentService.js';

const router = Router();
const SHIPPING_FEE = 2.5;

router.post('/', async (req, res, next) => {
  try {
    const { items, shippingAddress, paymentMethod, paymentDetails } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty.' });
    }
    if (!shippingAddress) {
      return res.status(400).json({ message: 'Shipping address is required.' });
    }
    if (!['card', 'knet'].includes(paymentMethod)) {
      return res.status(400).json({ message: 'Invalid payment method.' });
    }
    const requiredAddressFields = ['fullName', 'phone', 'addressLine1', 'city', 'country'];
    for (const field of requiredAddressFields) {
      if (!shippingAddress[field] || !String(shippingAddress[field]).trim()) {
        return res.status(400).json({ message: `Address field "${field}" is required.` });
      }
    }

    // Re-derive prices/stock server-side; never trust client-submitted totals.
    const orderItems = [];
    let subtotal = 0;

    for (const item of items) {
      if (!mongoose.isValidObjectId(item.productId)) {
        return res.status(400).json({ message: 'Invalid product in cart.' });
      }
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(400).json({ message: 'A product in your cart no longer exists.' });
      }
      const quantity = Number(item.quantity) || 0;
      if (quantity < 1) {
        return res.status(400).json({ message: `Invalid quantity for ${product.name}.` });
      }
      if (product.stock < quantity) {
        return res.status(400).json({ message: `${product.name} is out of stock.` });
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.images?.[0],
        price: product.price,
        size: item.size,
        color: item.color,
        quantity,
      });
      subtotal += product.price * quantity;
    }

    const total = subtotal + SHIPPING_FEE;
    const paymentResult = processPayment(paymentMethod, paymentDetails);

    if (!paymentResult.success) {
      return res.status(402).json({ message: paymentResult.reason || 'Payment declined.' });
    }

    const order = await Order.create({
      items: orderItems,
      shippingAddress,
      paymentMethod,
      paymentStatus: 'paid',
      paymentReference: paymentResult.reference,
      subtotal,
      shippingFee: SHIPPING_FEE,
      total,
      status: 'confirmed',
    });

    await Promise.all(
      orderItems.map((item) =>
        Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } })
      )
    );

    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Order not found' });
    }
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    next(err);
  }
});

export default router;
