const mongoose = require('mongoose');
const Mall = require('./models/Mall');
const StoreData = require('./models/StoreData');
const mallsData = require('./data/mallsData');

mongoose.connect('mongodb://localhost:27017/data')
    .then(async () => {
        console.log("Connected to DB for reseeding...");

        // Clear existing malls and storedata
        await Mall.deleteMany({});
        await StoreData.deleteMany({});
        console.log("Cleared existing malls and StoreData.");

        // Insert new data
        // Ensure data structure matches
        if (Array.isArray(mallsData)) {
            mallsData.forEach(m => {
                if (m.stores && !m.stalls) m.stalls = m.stores;
                if (m.stalls && !m.stores) m.stores = m.stalls;
            });
        }

        await Mall.insertMany(mallsData);
        console.log(`Inserted ${mallsData.length} malls from mallsData.js`);

        // Initial verification
        const count = await Mall.countDocuments();
        console.log(`Total Malls in DB: ${count}`);

        const sample = await Mall.findOne();
        if (sample && sample.stalls && sample.stalls.length > 0) {
            console.log("Sample stall coordinates:", sample.stalls[0].mapX, sample.stalls[0].mapY);
        }

        process.exit(0);
    })
    .catch(err => {
        console.error("Reseed error:", err);
        process.exit(1);
    });
