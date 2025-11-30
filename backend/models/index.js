const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const User = sequelize.define('User', {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.STRING, defaultValue: 'user' }
}, {});

const Product = sequelize.define('Product', {
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  price: { type: DataTypes.FLOAT, allowNull: false },
  image: { type: DataTypes.STRING },
  category: { type: DataTypes.STRING, allowNull: false },
  sizes: { type: DataTypes.TEXT }, // we'll store as comma-separated values
  stock: { type: DataTypes.INTEGER, defaultValue: 100 }
}, {});

const Cart = sequelize.define('Cart', {
  // userId FK
}, {});

const CartItem = sequelize.define('CartItem', {
  name: { type: DataTypes.STRING },
  size: { type: DataTypes.STRING },
  price: { type: DataTypes.FLOAT },
  qty: { type: DataTypes.INTEGER, defaultValue: 1 }
}, {});

const Order = sequelize.define('Order', {
  totalPrice: { type: DataTypes.FLOAT },
  orderDate: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  status: { type: DataTypes.STRING, defaultValue: 'Processing' }
}, {});

const OrderItem = sequelize.define('OrderItem', {
  name: { type: DataTypes.STRING },
  size: { type: DataTypes.STRING },
  qty: { type: DataTypes.INTEGER },
  price: { type: DataTypes.FLOAT }
}, {});

// Associations
User.hasOne(Cart, { onDelete: 'CASCADE' });
Cart.belongsTo(User);

Cart.hasMany(CartItem, { onDelete: 'CASCADE' });
CartItem.belongsTo(Cart);
Product.hasMany(CartItem);
CartItem.belongsTo(Product);

User.hasMany(Order, { onDelete: 'CASCADE' });
Order.belongsTo(User);

Order.hasMany(OrderItem, { onDelete: 'CASCADE' });
OrderItem.belongsTo(Order);
Product.hasMany(OrderItem);
OrderItem.belongsTo(Product);

module.exports = {
  sequelize,
  User,
  Product,
  Cart,
  CartItem,
  Order,
  OrderItem
};
