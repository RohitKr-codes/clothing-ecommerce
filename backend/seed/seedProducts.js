/**
 * Run: npm run seed
 * Make sure .env exists with DB_STORAGE
 */

const dotenv = require('dotenv');
dotenv.config();
const { sequelize, Product } = require('../models');

const products = [
  // same 20+ products as earlier, but sizes as comma-separated strings
  {
    name: 'Classic White T-Shirt',
    description: 'Comfortable cotton tee for daily wear.',
    price: 399,
    image: 'https://images.unsplash.com/photo-1520975698516-6e8d1b4f7b0b?auto=format&fit=crop&w=800&q=60',
    category: 'Men',
    sizes: 'S,M,L,XL',
    stock: 150
  },
  {
    name: 'Denim Jacket',
    description: 'Stylish denim jacket with soft lining.',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=60',
    category: 'Men',
    sizes: 'M,L,XL',
    stock: 50
  },
  {
    name: 'Blue Jeans',
    description: 'Slim fit stretch denim jeans.',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=800&q=60',
    category: 'Men',
    sizes: 'S,M,L,XL',
    stock: 120
  },
  {
    name: 'Floral Summer Dress',
    description: 'Lightweight dress perfect for summers.',
    price: 1799,
    image: 'https://images.unsplash.com/photo-1520975698516-6e8d1b4f7b0b?auto=format&fit=crop&w=800&q=60',
    category: 'Women',
    sizes: 'S,M,L',
    stock: 80
  },
  {
    name: 'Black Hoodie',
    description: 'Cozy hoodie with front pocket.',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1519741491655-0b5bf633b0f0?auto=format&fit=crop&w=800&q=60',
    category: 'Unisex',
    sizes: 'S,M,L,XL',
    stock: 200
  },
  {
    name: 'Running Shorts',
    description: 'Breathable active shorts.',
    price: 599,
    image: 'https://images.unsplash.com/photo-1520975698516-6e8d1b4f7b0b?auto=format&fit=crop&w=800&q=60',
    category: 'Men',
    sizes: 'S,M,L',
    stock: 130
  },
  {
    name: 'Formal Shirt',
    description: 'Perfect for office and formal meetings.',
    price: 999,
    image: 'https://images.unsplash.com/photo-1520975698516-6e8d1b4f7b0b?auto=format&fit=crop&w=800&q=60',
    category: 'Men',
    sizes: 'M,L,XL',
    stock: 90
  },
  {
    name: 'Pleated Skirt',
    description: 'Elegant pleated skirt for outings.',
    price: 899,
    image: 'https://images.unsplash.com/photo-1520975698516-6e8d1b4f7b0b?auto=format&fit=crop&w=800&q=60',
    category: 'Women',
    sizes: 'S,M,L',
    stock: 70
  },
  {
    name: 'Kids Cartoon Tee',
    description: 'Fun tee for kids with cartoon print.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1520975698516-6e8d1b4f7b0b?auto=format&fit=crop&w=800&q=60',
    category: 'Kids',
    sizes: 'S,M',
    stock: 140
  },
  {
    name: 'Leather Jacket',
    description: 'Classic leather jacket with premium finish.',
    price: 5999,
    image: 'https://images.unsplash.com/photo-1520975698516-6e8d1b4f7b0b?auto=format&fit=crop&w=800&q=60',
    category: 'Men',
    sizes: 'M,L,XL',
    stock: 30
  },
  {
    name: 'Summer Hat',
    description: 'Protective and stylish wide-brim hat.',
    price: 499,
    image: 'https://images.unsplash.com/photo-1520975698516-6e8d1b4f7b0b?auto=format&fit=crop&w=800&q=60',
    category: 'Unisex',
    sizes: 'One Size',
    stock: 200
  },
  {
    name: 'Striped Polo',
    description: 'Casual striped polo shirt.',
    price: 699,
    image: 'https://images.unsplash.com/photo-1520975698516-6e8d1b4f7b0b?auto=format&fit=crop&w=800&q=60',
    category: 'Men',
    sizes: 'S,M,L,XL',
    stock: 110
  },
  {
    name: 'Yoga Pants',
    description: 'Stretchable high-waist yoga pants.',
    price: 799,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=60',
    category: 'Women',
    sizes: 'S,M,L',
    stock: 160
  },
  {
    name: 'Cargo Pants',
    description: 'Utility cargo pants for street style.',
    price: 1399,
    image: 'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=800&q=60',
    category: 'Men',
    sizes: 'M,L,XL',
    stock: 95
  },
  {
    name: 'Knitted Sweater',
    description: 'Warm sweater for colder months.',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1519741491655-0b5bf633b0f0?auto=format&fit=crop&w=800&q=60',
    category: 'Women',
    sizes: 'S,M,L',
    stock: 80
  },
  {
    name: 'Casual Sneakers',
    description: 'Comfortable everyday sneakers.',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1520975698516-6e8d1b4f7b0b?auto=format&fit=crop&w=800&q=60',
    category: 'Unisex',
    sizes: '8,9,10,11',
    stock: 120
  },
  {
    name: 'Summer Shorts - Women',
    description: 'Chic summer shorts for women.',
    price: 649,
    image: 'https://images.unsplash.com/photo-1520975698516-6e8d1b4f7b0b?auto=format&fit=crop&w=800&q=60',
    category: 'Women',
    sizes: 'S,M,L',
    stock: 100
  },
  {
    name: 'Kids Jacket',
    description: 'Warm jacket for kids.',
    price: 899,
    image: 'https://images.unsplash.com/photo-1534081333815-ae5019106622?auto=format&fit=crop&w=800&q=60',
    category: 'Kids',
    sizes: 'S,M',
    stock: 70
  },
  {
    name: 'Formal Trousers',
    description: 'Elegant trousers for formal occasions.',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1519741491655-0b5bf633b0f0?auto=format&fit=crop&w=800&q=60',
    category: 'Men',
    sizes: 'M,L,XL',
    stock: 75
  },
  {
    name: 'Evening Gown',
    description: 'Premium evening gown for special events.',
    price: 7999,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=60',
    category: 'Women',
    sizes: 'S,M,L',
    stock: 10
  }
];

const seed = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log('DB synced (force). Seeding products...');

    await Product.bulkCreate(products);
    console.log('Seeded products:', products.length);

    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seed();
