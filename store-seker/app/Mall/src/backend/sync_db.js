const mongoose = require('mongoose');
const StoreData = require('./models/StoreData');
const mallsData = require('./data/mallsData');

async function syncData() {
    try {
        await mongoose.connect('mongodb://localhost:27017/data');
        console.log('✅ Connected to MongoDB');

        // Clear existing data to prevent duplicates
        await StoreData.deleteMany({});
       // console.log('🧹 Cleared existing malls from abcs collection');

        // Transform mallsData to match StoreData schema (handle stores/stalls alias)
        const transformedData = mallsData.map(mall => {
            const m = { ...mall };
            if (m.stores && !m.stalls) m.stalls = m.stores;
            if (!m._id && m.id) m._id = m.id;

            if (m.stalls) {
                m.stalls = m.stalls.map(stall => {
                    const s = { ...stall };
                    if (!s._id && s.id) s._id = s.id;
                    return s;
                });
            }
            return m;
        });

        // Insert enriched data
        const result = await StoreData.insertMany(transformedData);
        console.log(`✨ Successfully synchronized ${result.length} malls to abcs collection`);

        process.exit(0);
    } catch (err) {
        console.error('❌ Sync failed:', err);
        process.exit(1);
    }
}

syncData();
