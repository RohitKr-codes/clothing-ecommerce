const { Order, OrderItem, Cart, CartItem, Product } = require('../models');
const sendOrderEmail = require('../utils/sendEmail');

exports.createOrder = async (req, res, next) => {
  try {
    const userId = req.user.id;
    let { items, totalPrice } = req.body;

    if (!items || !items.length) {
      const cart = await Cart.findOne({ where: { UserId: userId }, include: [{ model: CartItem }] });
      if (!cart || !cart.CartItems.length) return res.status(400).json({ message: 'Cart is empty' });
      items = cart.CartItems.map(i => ({
        productId: i.ProductId,
        name: i.name,
        size: i.size,
        qty: i.qty,
        price: i.price
      }));
      totalPrice = items.reduce((s, it) => s + it.price * it.qty, 0);
    }

    // validate stock
    for (const it of items) {
      const p = await Product.findByPk(it.productId);
      if (!p) return res.status(400).json({ message: `Product ${it.name} not found` });
      if (p.stock < it.qty) return res.status(400).json({ message: `Insufficient stock for ${it.name}` });
    }

    const order = await Order.create({ UserId: userId, totalPrice, orderDate: new Date(), status: 'Processing' });

    // create order items
    for (const it of items) {
      await OrderItem.create({
        OrderId: order.id,
        ProductId: it.productId,
        name: it.name,
        size: it.size,
        qty: it.qty,
        price: it.price
      });
      // decrement stock
      await Product.decrement({ stock: it.qty }, { where: { id: it.productId } });
    }

    // Clear cart
    await CartItem.destroy({ where: { CartId: (await Cart.findOne({ where: { UserId: userId } })).id } });

    // fetch order with items
    const orderWithItems = await Order.findByPk(order.id, { include: [OrderItem] });

    // send email (best effort)
    try {
      await sendOrderEmail(orderWithItems, req.user.email);
    } catch (e) {
      console.error('Email failed', e);
    }

    res.status(201).json({ order: orderWithItems });
  } catch (err) {
    next(err);
  }
};

exports.getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const order = await Order.findByPk(id, { include: [OrderItem] });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (req.user.role !== 'admin' && order.UserId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    res.json(order);
  } catch (err) {
    next(err);
  }
};

exports.getMyOrders = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const orders = await Order.findAll({ where: { UserId: userId }, order: [['createdAt', 'DESC']], include: [OrderItem] });
    res.json(orders);
  } catch (err) {
    next(err);
  }
};
