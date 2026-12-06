const mongoose = require('mongoose');
const Mall = require('./models/Mall');
const mallsData = require('./data/mallsData');

mongoose.connect('mongodb://localhost:27017/data')
    .then(async () => {
        console.log("Connected to DB");
        try {
            console.log("Clearing existing Mall collection to apply schema fixes...");
            await Mall.deleteMany({});

            console.log("Seeding Mall collection from mallsData...");
            await Mall.insertMany(mallsData);
            console.log(`Successfully inserted ${mallsData.length} malls.`);
        } catch (err) {
            console.error("Error seeding malls:", err);
        } finally {
            mongoose.disconnect();
        }
    })
    .catch(err => console.error("DB Connection Error:", err));
