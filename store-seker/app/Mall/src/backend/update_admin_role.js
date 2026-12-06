const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect('mongodb://localhost:27017/data')
    .then(async () => {
        console.log("Connected to DB");
        try {
            const user = await User.findOneAndUpdate(
                { username: 'raju1234' },
                { role: 'admin' },
                { new: true }
            );
            if (user) {
                console.log(`Updated user ${user.username} to role: ${user.role}`);
            } else {
                console.log("User raju1234 not found");
            }
        } catch (err) {
            console.error(err);
        } finally {
            mongoose.disconnect();
        }
    })
    .catch(err => console.error(err));
