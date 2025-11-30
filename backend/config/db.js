const { Sequelize } = require('sequelize');
const path = require('path');
require('dotenv').config();

const storage = process.env.DB_STORAGE || path.join(__dirname, '..', 'database.sqlite');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage,
  logging: false
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('SQLite (Sequelize) connected:', storage);
  } catch (err) {
    console.error('Sequelize connection error:', err);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
