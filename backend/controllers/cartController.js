const { Cart, CartItem, Product } = require('../models');

/**
 * Get user's cart (creates if missing)
 */
exports.getCart = async (req, res, next) => {
  try {
    const userId = req.user.id;
    let cart = await Cart.findOne({ where: { UserId: userId }, include: [{ model: CartItem, include: [Product] }] });
    if (!cart) {
      cart = await Cart.create({ UserId: userId });
    }
    res.json(cart);
  } catch (err) {
    next(err);
  }
};

/**
 * Add item to cart (upsert by product+size)
 */
exports.addToCart = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { productId, size, qty = 1 } = req.body;
    if (!productId || !size) return res.status(400).json({ message: 'productId and size required' });

    const product = await Product.findByPk(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    let cart = await Cart.findOne({ where: { UserId: userId } });
    if (!cart) cart = await Cart.create({ UserId: userId });

    // find existing cart item same product+size
    let existing = await CartItem.findOne({ where: { CartId: cart.id, ProductId: product.id, size } });
    if (existing) {
      existing.qty = existing.qty + Number(qty);
      existing.price = product.price;
      await existing.save();
    } else {
      await CartItem.create({
        CartId: cart.id,
        ProductId: product.id,
        name: product.name,
        size,
        price: product.price,
        qty: Number(qty)
      });
    }

    const updatedCart = await Cart.findOne({ where: { id: cart.id }, include: [{ model: CartItem, include: [Product] }] });
    res.json(updatedCart);
  } catch (err) {
    next(err);
  }
};

/**
 * Update cart item quantity
 */
exports.updateCartItem = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { itemId, qty } = req.body;
    if (!itemId || typeof qty === 'undefined') return res.status(400).json({ message: 'itemId and qty required' });

    const cart = await Cart.findOne({ where: { UserId: userId } });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    const item = await CartItem.findOne({ where: { id: itemId, CartId: cart.id } });
    if (!item) return res.status(404).json({ message: 'Item not found' });

    item.qty = Number(qty);
    await item.save();

    const updatedCart = await Cart.findOne({ where: { id: cart.id }, include: [{ model: CartItem, include: [Product] }] });
    res.json(updatedCart);
  } catch (err) {
    next(err);
  }
};

/**
 * Remove cart item
 */
exports.removeCartItem = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { itemId } = req.params;

    const cart = await Cart.findOne({ where: { UserId: userId } });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    const item = await CartItem.findOne({ where: { id: itemId, CartId: cart.id } });
    if (!item) return res.status(404).json({ message: 'Item not found' });

    await item.destroy();

    const updatedCart = await Cart.findOne({ where: { id: cart.id }, include: [{ model: CartItem, include: [Product] }] });
    res.json(updatedCart);
  } catch (err) {
    next(err);
  }
};

/**
 * Merge guest cart items into user's cart (atomic-ish)
 * Body: { items: [{ productId, size, qty, price, name }] }
 */
exports.mergeCart = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const guestItems = Array.isArray(req.body.items) ? req.body.items : [];

    // ensure cart exists
    let cart = await Cart.findOne({ where: { UserId: userId } });
    if (!cart) cart = await Cart.create({ UserId: userId });

    // loop guest items and upsert into cart
    for (const g of guestItems) {
      if (!g.productId || !g.size) continue;

      // verify product exists
      const product = await Product.findByPk(g.productId);
      if (!product) continue;

      const existing = await CartItem.findOne({
        where: { CartId: cart.id, ProductId: product.id, size: g.size }
      });

      if (existing) {
        existing.qty = existing.qty + (Number(g.qty) || 1);
        existing.price = product.price;
        await existing.save();
      } else {
        await CartItem.create({
          CartId: cart.id,
          ProductId: product.id,
          name: g.name || product.name,
          size: g.size,
          price: product.price,
          qty: Number(g.qty) || 1
        });
      }
    }

    // return updated cart with items & product info
    const updatedCart = await Cart.findOne({
      where: { id: cart.id },
      include: [{ model: CartItem, include: [Product] }]
    });

    res.json(updatedCart);
  } catch (err) {
    next(err);
  }
};
