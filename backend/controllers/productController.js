const { Op } = require('sequelize');
const { Product } = require('../models');

exports.getProducts = async (req, res, next) => {
  try {
    const {
      search,
      category,
      size,
      minPrice,
      maxPrice,
      page = 1,
      limit = 12
    } = req.query;

    const where = {};

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } }
      ];
    }
    if (category && category !== 'All') where.category = category;
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price[Op.gte] = Number(minPrice);
      if (maxPrice) where.price[Op.lte] = Number(maxPrice);
    }

    // sizes stored as comma-separated string in Product.sizes
    if (size) {
      where.sizes = { [Op.like]: `%${size}%` };
    }

    const offset = (Number(page) - 1) * Number(limit);
    const { count, rows } = await Product.findAndCountAll({
      where,
      offset,
      limit: Number(limit),
      order: [['createdAt', 'DESC']]
    });

    res.json({
      products: rows.map(p => ({
        id: p.id,
        name: p.name,
        description: p.description,
        price: p.price,
        image: p.image,
        category: p.category,
        sizes: p.sizes ? p.sizes.split(',') : [],
        stock: p.stock
      })),
      pagination: {
        total: count,
        page: Number(page),
        pages: Math.ceil(count / Number(limit)),
        limit: Number(limit)
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const p = await Product.findByPk(id);
    if (!p) return res.status(404).json({ message: 'Product not found' });
    res.json({
      id: p.id,
      name: p.name,
      description: p.description,
      price: p.price,
      image: p.image,
      category: p.category,
      sizes: p.sizes ? p.sizes.split(',') : [],
      stock: p.stock
    });
  } catch (err) {
    next(err);
  }
};
