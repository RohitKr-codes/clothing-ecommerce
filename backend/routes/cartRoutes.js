const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  mergeCart
} = require('../controllers/cartController');

router.use(protect);

router.get('/', getCart);
router.post('/add', addToCart);
router.post('/merge', mergeCart);   // new: merge guest items in one call
router.put('/update', updateCartItem);
router.delete('/remove/:itemId', removeCartItem);

module.exports = router;
