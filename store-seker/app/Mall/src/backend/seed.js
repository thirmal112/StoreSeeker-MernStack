const mongoose = require('mongoose');
const ABC = require('./models/abc');

mongoose.connect('mongodb://localhost:27017/data', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

async function seedDatabase(data) {
  try {
    const insertedData = await ABC.insertMany(data);
    console.log('Data inserted successfully:', insertedData);
    process.exit(0);
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
}


const args = process.argv.slice(2);
const mallsData = JSON.parse(args[0]);

seedDatabase(mallsData);