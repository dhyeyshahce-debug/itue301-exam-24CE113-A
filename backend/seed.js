const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Restaurant = mongoose.model('Restaurant', new mongoose.Schema({
  name: { type: String, required: true },
  cuisine: { type: String, required: true },
  rating: Number,
  isOpen: { type: Boolean, default: true }
}));

async function seedData() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Restaurant.deleteMany({});
    await Restaurant.insertMany([
      { name: 'Burger Hub', cuisine: 'American', rating: 4.5, isOpen: true },
      { name: 'Pizza Palace', cuisine: 'Italian', rating: 4.8, isOpen: true },
      { name: 'Sushi World', cuisine: 'Japanese', rating: 4.2, isOpen: false }
    ]);
    console.log('Sample Restaurants Inserted Successfully!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedData();