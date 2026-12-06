// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const StoreData = require('./models/StoreData');
const Mall = require('./models/Mall');
const User = require('./models/User');
const Cart = require('./models/Cart');
const Order = require('./models/Order');
const Wishlist = require('./models/Wishlist');
const mallsData = require('./data/mallsData');
const cors = require('cors');
const bcrypt = require('bcrypt');
const axios = require('axios');
const Chat = require('./models/Chat');
const Interaction = require('./models/Interaction');
const Ticket = require('./models/Ticket');
const Review = require('./models/Review');
const ClaimedOffer = require('./models/ClaimedOffer');
const http = require('http');
const socketIo = require('socket.io');
const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: true, // Allow any origin to connect
    methods: ["GET", "POST"]
  }
});
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Ensure compatibility: some frontend code expects `stalls` while sample data uses `stores`.
if (Array.isArray(mallsData)) {
  mallsData.forEach(m => {
    if (m.stores && !m.stalls) m.stalls = m.stores;
    if (m.stalls && !m.stores) m.stores = m.stalls;
  });
}

mongoose.connect('mongodb://localhost:27017/data')
  .then(() => console.log("✅Database connected successfully"))
  .catch(err => console.error("Database connection error:", err));

// User Management Endpoints
app.post('/api/users/signup', async (req, res) => {
  const { username, password, email, firstName, lastName, phone, address, dateOfBirth, gender, role } = req.body;
  try {
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Username or email already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      username,
      password: hashedPassword,
      email,
      firstName,
      lastName,
      phone,
      address,
      dateOfBirth,
      gender,
      role: role || 'user'
    });
    const userObj = newUser.toObject();
    delete userObj.password;
    res.json({ success: true, message: 'User created successfully', user: userObj });
  } catch (err) {
    console.error('Signup error:', err);
    // Return more detailed error message
    const errorMessage = err.code === 11000
      ? 'Username or email already exists'
      : err.message || 'Server Error';
    const status = err.code === 11000 ? 400 : 500;
    res.status(status).json({ success: false, message: errorMessage });
  }
});

app.post('/api/users/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user) {
      return res.json({ success: false, message: 'Invalid username or password' });
    }
    const match = await bcrypt.compare(password, user.password);
    if (match) {
      const userObj = user.toObject();
      delete userObj.password;
      res.json({ success: true, message: 'Login successful', user: userObj });
    } else {
      res.json({ success: false, message: 'Invalid username or password' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Admin: Get all users with full details
app.get('/api/admin/users', async (req, res) => {
  try {
    // In a real app, verify admin token here
    const users = await User.find({ role: 'user' })
      .select('-password')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: users });
  } catch (err) {
    console.error('Fetch users error:', err);
    res.status(500).json({ message: 'Error fetching users' });
  }
});

app.put('/api/users/:id', async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (updatedUser) {
      res.json({ success: true, message: 'User updated successfully', user: updatedUser });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Cart Endpoints
app.get('/api/cart/:userId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId }).populate('userId');
    if (cart) {
      res.json(cart);
    } else {
      res.json({ items: [], totalAmount: 0 });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

app.post('/api/cart/:userId/add', async (req, res) => {
  const { itemId, name, cost, quantity, image, description } = req.body;
  try {
    let cart = await Cart.findOne({ userId: req.params.userId });
    if (!cart) {
      cart = new Cart({ userId: req.params.userId, items: [] });
    }
    const existingItem = cart.items.find(item => item.itemId.toString() === itemId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ itemId, name, cost, quantity, image, description });
    }
    cart.totalAmount = cart.items.reduce((total, item) => {
      const price = parseFloat(item.cost.replace(/[^0-9.-]+/g, '')) || 0;
      return total + (price * item.quantity);
    }, 0);
    await cart.save();
    res.json({ success: true, message: 'Item added to cart', cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

app.put('/api/cart/:userId/update/:itemId', async (req, res) => {
  const { quantity } = req.body;
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    if (cart) {
      const item = cart.items.find(item => item.itemId.toString() === req.params.itemId);
      if (item) {
        item.quantity = quantity;
        cart.totalAmount = cart.items.reduce((total, item) => {
          const price = parseFloat(item.cost.replace(/[^0-9.-]+/g, '')) || 0;
          return total + (price * item.quantity);
        }, 0);
        await cart.save();
        res.json({ success: true, message: 'Cart updated', cart });
      } else {
        res.status(404).json({ message: 'Item not found in cart' });
      }
    } else {
      res.status(404).json({ message: 'Cart not found' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

app.delete('/api/cart/:userId/remove/:itemId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    if (cart) {
      cart.items = cart.items.filter(item => item.itemId.toString() !== req.params.itemId);
      cart.totalAmount = cart.items.reduce((total, item) => {
        const price = parseFloat(item.cost.replace(/[^0-9.-]+/g, '')) || 0;
        return total + (price * item.quantity);
      }, 0);
      await cart.save();
      res.json({ success: true, message: 'Item removed from cart', cart });
    } else {
      res.status(404).json({ message: 'Cart not found' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Order Endpoints
app.post('/api/orders/:userId', async (req, res) => {
  const { items, totalAmount, shippingAddress, paymentMethod } = req.body;
  try {
    const newOrder = await Order.create({
      userId: req.params.userId,
      items,
      totalAmount,
      shippingAddress,
      paymentMethod,
      status: 'Pending'
    });
    // Clear the cart after order placement
    await Cart.findOneAndUpdate({ userId: req.params.userId }, { items: [], totalAmount: 0 });
    res.json({ success: true, message: 'Order placed successfully', order: newOrder });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

app.get('/api/orders/:userId', async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

app.get('/api/orders/:userId/:orderId', async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.orderId, userId: req.params.userId });
    if (order) {
      res.json(order);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Wishlist Endpoints
app.get('/api/wishlist/:userId', async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ userId: req.params.userId });
    if (wishlist) {
      res.json(wishlist);
    } else {
      res.json({ items: [] });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

app.post('/api/wishlist/:userId/add', async (req, res) => {
  const { itemId, name, cost, image, description } = req.body;
  try {
    let wishlist = await Wishlist.findOne({ userId: req.params.userId });
    if (!wishlist) {
      wishlist = new Wishlist({ userId: req.params.userId, items: [] });
    }
    const existingItem = wishlist.items.find(item => item.itemId.toString() === itemId);
    if (!existingItem) {
      wishlist.items.push({ itemId, name, cost, image, description });
      await wishlist.save();
      res.json({ success: true, message: 'Item added to wishlist', wishlist });
    } else {
      res.json({ success: false, message: 'Item already in wishlist' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

app.delete('/api/wishlist/:userId/remove/:itemId', async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ userId: req.params.userId });
    if (wishlist) {
      wishlist.items = wishlist.items.filter(item => item.itemId.toString() !== req.params.itemId);
      await wishlist.save();
      res.json({ success: true, message: 'Item removed from wishlist', wishlist });
    } else {
      res.status(404).json({ message: 'Wishlist not found' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// ===== MALL API ENDPOINTS =====

// Initialize malls collection from data
app.post('/api/malls/init', async (req, res) => {
  try {
    // Check if malls already exist
    const existingMalls = await Mall.find();
    if (existingMalls.length > 0) {
      return res.json({ success: false, message: 'Malls already initialized', count: existingMalls.length });
    }

    // Insert mall data
    await Mall.insertMany(mallsData);
    res.json({ success: true, message: 'Malls initialized successfully', count: mallsData.length });
  } catch (err) {
    console.error('Mall initialization error:', err);
    res.status(500).json({ message: 'Error initializing malls', error: err.message });
  }
});

// Get all malls with basic info and stalls (used by frontend)
app.get('/api/malls', async (req, res) => {
  try {
    // PRIORITY: Fetch from Mall collection (used by Admin Panel)
    const malls = await Mall.find();

    if (malls.length === 0) {
      // Fallback: If Mall collection is empty, check StoreData or initialize
      const storeDataMalls = await StoreData.find();
      if (storeDataMalls.length > 0) {
        return res.json({ success: true, data: storeDataMalls });
      }

      // If both empty, initialize with sample data
      await Mall.insertMany(mallsData);
      const initializedMalls = await Mall.find();
      return res.json({ success: true, data: initializedMalls, initialized: true });
    }

    res.json({ success: true, data: malls });
  } catch (err) {
    console.error('Get malls error:', err);
    res.status(500).json({ message: 'Error fetching malls', error: err.message });
  }
});

// Get mall by ID with all details
app.get('/api/malls/:id', async (req, res) => {
  try {
    const mall = await Mall.findById(req.params.id);

    if (!mall) {
      return res.status(404).json({ message: 'Mall not found' });
    }

    res.json({ success: true, data: mall });
  } catch (err) {
    console.error('Get mall by ID error:', err);
    res.status(500).json({ message: 'Error fetching mall', error: err.message });
  }
});

// Get stores/stalls in a mall
app.get('/api/malls/:id/stalls', async (req, res) => {
  try {
    const mall = await Mall.findById(req.params.id);

    if (!mall) {
      return res.status(404).json({ message: 'Mall not found' });
    }

    res.json({ success: true, data: mall.stalls });
  } catch (err) {
    console.error('Get stalls error:', err);
    res.status(500).json({ message: 'Error fetching stalls', error: err.message });
  }
});

// Get specific stall in a mall
app.get('/api/malls/:id/stalls/:stallId', async (req, res) => {
  try {
    const mall = await Mall.findById(req.params.id);

    if (!mall) {
      return res.status(404).json({ message: 'Mall not found' });
    }

    const stall = mall.stalls.id(req.params.stallId);
    if (!stall) {
      return res.status(404).json({ message: 'Stall not found' });
    }

    res.json({ success: true, data: stall });
  } catch (err) {
    console.error('Get stall error:', err);
    res.status(500).json({ message: 'Error fetching stall', error: err.message });
  }
});

// Search malls by name or location
app.get('/api/malls/search/:query', async (req, res) => {
  try {
    const query = req.params.query;
    const malls = await Mall.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { location: { $regex: query, $options: 'i' } },
        { 'stalls.name': { $regex: query, $options: 'i' } }
      ]
    }).select('-stalls');

    res.json({ success: true, data: malls });
  } catch (err) {
    console.error('Search error:', err);
    res.status(500).json({ message: 'Error searching malls', error: err.message });
  }
});

// Get nearest malls by coordinates
app.post('/api/malls/nearest', async (req, res) => {
  try {
    const { latitude, longitude, distance = 5 } = req.body; // distance in km

    const malls = await Mall.aggregate([
      {
        $geoNear: {
          near: {
            type: "Point",
            coordinates: [longitude, latitude]
          },
          distanceField: "distance",
          maxDistance: distance * 1000,
          spherical: true
        }
      },
      { $project: { stalls: 0 } }
    ]);

    res.json({ success: true, data: malls });
  } catch (err) {
    console.error('Nearest malls error:', err);
    // Fallback to simple find if geospatial indexing not set up
    const malls = await Mall.find().select('-stalls');
    res.json({ success: true, data: malls, note: 'Returned all malls (geospatial not configured)' });
  }
});

// Create new mall (admin only)
app.post('/api/malls', async (req, res) => {
  try {
    const { name, location, image, rating, reviews, description, coordinates, stalls } = req.body;

    const newMall = new Mall({
      name,
      location,
      image,
      rating,
      reviews,
      description,
      coordinates,
      stalls
    });

    await newMall.save();
    res.json({ success: true, message: 'Mall created successfully', data: newMall });
  } catch (err) {
    console.error('Create mall error:', err);
    res.status(500).json({ message: 'Error creating mall', error: err.message });
  }
});

// Update mall
app.put('/api/malls/:id', async (req, res) => {
  try {
    const updatedMall = await Mall.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedMall) {
      return res.status(404).json({ message: 'Mall not found' });
    }

    res.json({ success: true, message: 'Mall updated successfully', data: updatedMall });
  } catch (err) {
    console.error('Update mall error:', err);
    res.status(500).json({ message: 'Error updating mall', error: err.message });
  }
});

// Delete mall
app.delete('/api/malls/:id', async (req, res) => {
  try {
    const deletedMall = await Mall.findByIdAndDelete(req.params.id);

    if (!deletedMall) {
      return res.status(404).json({ message: 'Mall not found' });
    }

    res.json({ success: true, message: 'Mall deleted successfully' });
  } catch (err) {
    console.error('Delete mall error:', err);
    res.status(500).json({ message: 'Error deleting mall', error: err.message });
  }
});




// ================= HEALTH CHECK =================
app.get('/api/health', (req, res) => {
  res.json({ success: true });
});

io.on('connection', (socket) => {
  console.log('🔌 Socket connected:', socket.id);

  socket.on('join', ({ userId }) => {
    socket.join(userId);
    console.log('👤 Joined room:', userId);
  });

  socket.on('joinConcierge', ({ userId }) => {
    const actingRoom = userId || 'guest';
    socket.join(actingRoom);
    console.log(`👤 Joined Concierge room: ${actingRoom}`);
  });

  socket.on('sendMessage', async ({ userId, message, mallId, mallName }) => {
    const actingUserId = userId || 'guest';
    console.log(`📩 Chat from ${actingUserId}: "${message}"`);

    try {
      const lowerMsg = message.toLowerCase();
      let searchMallId = mallId;

      // Try to resolve mall if not provided but name is given
      if (!searchMallId && mallName && mallName !== 'Current Mall') {
        const found = await StoreData.findOne({ name: { $regex: new RegExp(mallName, 'i') } });
        searchMallId = found?._id;
      }

      let response = { role: 'bot', text: "" };
      let mallsToSearch = [];

      if (searchMallId) {
        const m = await StoreData.findById(searchMallId);
        if (m) mallsToSearch = [m];
      }

      if (mallsToSearch.length === 0) {
        mallsToSearch = await StoreData.find();
      }

      // Helper to find stores
      const findStores = (q) => {
        let results = [];
        mallsToSearch.forEach(mall => {
          (mall.stalls || []).forEach(stall => {
            if (stall.name.toLowerCase().includes(q) || stall.category.toLowerCase().includes(q)) {
              results.push({ store: stall, mall: mall });
            }
          });
        });
        return results;
      };

      // Helper to find items
      const findItems = (q) => {
        let results = [];
        mallsToSearch.forEach(mall => {
          (mall.stalls || []).forEach(store => {
            (store.items || []).forEach(item => {
              if (item.name.toLowerCase().includes(q) || (item.description && item.description.toLowerCase().includes(q))) {
                results.push({ item, store, mall });
              }
            });
          });
        });
        return results;
      };

      // 1. GREETINGS
      if (/hi|hello|hey|greetings/i.test(lowerMsg)) {
        response.text = "Hello! I'm your Mall Concierge AI. I can help you find stores, check prices, get recommendations, or find the latest deals. What's on your mind?";
      }
      // 2. LOCATION / WHERE IS
      else if (/where|location|find|situated|at/i.test(lowerMsg) && !/recommend|best|suggest/i.test(lowerMsg)) {
        const query = lowerMsg.replace(/where|is|can|i|find|the|location|of|stalled|situated|at/gi, '').trim();
        const found = findStores(query);

        if (found.length > 0) {
          const top = found[0];
          response.text = `${top.store.name} is on Floor ${top.store.floor || 'G'} of ${top.mall.name}. It's in the ${top.store.category} section.`;
          if (found.length > 1) response.text += ` I found ${found.length} matching locations total.`;
        } else {
          // Check items if store not found
          const items = findItems(query);
          if (items.length > 0) {
            response.text = `You can buy ${items[0].item.name} at ${items[0].store.name} in ${items[0].mall.name}.`;
          } else {
            response.text = `I couldn't find any store or item matching "${query}". Could you try a different name?`;
          }
        }
      }
      // 3. PRICE / COST
      else if (/price|cost|how much|cheapest/i.test(lowerMsg)) {
        const query = lowerMsg.replace(/price|of|cost||how|much|does|the|item|cheapest/gi, '').trim();
        const items = findItems(query);
        if (items.length > 0) {
          const top = items[0];
          response.text = `The ${top.item.name} at ${top.store.name} costs ${top.item.cost}.`;
        } else {
          response.text = `I don't have the current price for "${query}". Check the store directory in the app for live pricing!`;
        }
      }
      // 4. RECOMMENDATIONS
      else if (/recommend|suggest|best|should i/i.test(lowerMsg)) {
        const payload = await getRecommendations(actingUserId, mallsToSearch);
        response.text = payload.stores.length > 0
          ? `Based on your profile, here are 5 great spots at ${mallsToSearch.length === 1 ? mallsToSearch[0].name : 'our malls'}:`
          : "I'll need to learn more about your style to give personalized tips! For now, checking out the trending section is a safe bet.";
        response.payload = payload;
      }
      // 5. DEALS / OFFERS
      else if (/deal|offer|sale|discount|coupon/i.test(lowerMsg)) {
        response.text = "There are some amazing active deals! You can find 20% off at Nike and 15% off at Apple in the 'Offers' tab. Would you like me to show you the top 5 trending stores instead?";
      }
      // 6. FOOD / EAT
      else if (/food|eat|hungry|restaurant|cafe/i.test(lowerMsg)) {
        response.text = "Our food courts have something for everyone! You can find Burger King, Subway, and Pizza Hut. Just head to the 'Food Court' tab to see live table availability and menus.";
      }
      // 7. EVENTS
      else if (/event|show|happening|festival/i.test(lowerMsg)) {
        response.text = "The Mall is alive with events! There's a Music Fest on July 20th and a Tech Expo on Aug 1st. Check the 'Events' section to book tickets and earn rewards points.";
      }
      // 8. HELP / INFO
      else if (/help|what can you do|who are you/i.test(lowerMsg)) {
        response.text = "I'm your Concierge AI! Ask me things like: 'Where is H&M?', 'How much is an iPhone?', 'Recommend a gift', or 'Show me the best food'.";
      }
      // 9. DEFAULT
      else {
        response.text = "That's an interesting question! While I don't have a specific answer for that yet, I can help you find stores, check prices, or suggest where to shop. Try asking 'Recommend some stores'.";
      }

      console.log(`📤 Sending reply to ${actingUserId}`);
      socket.emit('receiveMessage', response);

    } catch (err) {
      console.error('Socket sendMessage error:', err);
      io.to(actingUserId).emit('receiveMessage', {
        role: 'bot',
        text: "I'm having a bit of trouble connecting to the directory. Please try again in a moment."
      });
    }
  });

  socket.on('joinCommunity', ({ room }) => {
    socket.join(room);
    console.log(`Joined community ${room}`);
  });

  socket.on('communityMessage', ({ room, message, user }) => {
    io.to(room).emit('communityReceive', { user, text: message, time: new Date() });
  });
});

// Recommendations API for Dashboard
app.get('/api/recommendations', async (req, res) => {
  const { userId } = req.query;
  try {
    const malls = await StoreData.find();
    const recommendations = await getRecommendations(userId, malls);
    res.json(recommendations);
  } catch (err) {
    console.error('API recommendations error:', err);
    res.status(500).json({ message: 'Error fetching recommendations' });
  }
});

async function getRecommendations(userId, mallsToSearch) {
  try {
    // 1. Get User Profile for Preferences
    let preferences = [];
    if (userId && userId !== 'guest' && mongoose.Types.ObjectId.isValid(userId)) {
      const user = await User.findById(userId);
      if (user && user.preferences) preferences = user.preferences;
    }

    // Default preferences if none
    if (preferences.length === 0) preferences = ['Fashion', 'Food', 'Technology'];

    // 2. Get Wishlist to boost scores
    let likedStores = new Set();
    if (userId && userId !== 'guest') {
      try {
        const wishlist = await Wishlist.findOne({ userId });
        if (wishlist) {
          (wishlist.items || []).forEach(i => likedStores.add(i.storeName || i.name)); // simplified
        }
      } catch (e) { /* ignore */ }
    }

    // 3. Aggregate all stores from the mallsToSearch
    let allStores = [];
    mallsToSearch.forEach(mall => {
      (mall.stalls || []).forEach(stall => {
        allStores.push({
          ...stall.toObject ? stall.toObject() : stall,
          mallName: mall.name
        });
      });
    });

    // 4. Score them
    const ranked = allStores.map(s => {
      let score = s.rating || 0;

      // Boost by category preference
      if (s.category && preferences.some(p => s.category.toLowerCase().includes(p.toLowerCase()))) {
        score += 3;
      }

      // Boost by wishlist
      if (likedStores.has(s.name)) {
        score += 5;
      }

      // Random noise for variety
      score += Math.random() * 0.5;

      return {
        id: s._id,
        name: s.name,
        category: s.category,
        rating: s.rating,
        score: score,
        mallName: s.mallName // Ensure frontend gets mall name
      };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    return {
      type: 'recommendations',
      stores: ranked
    };
  } catch (err) {
    console.error('getRecommendations error:', err);
    return { type: 'recommendations', stores: [] };
  }
}









// ================= ADVANCED FEATURES =================

// Events & Ticketing
app.get('/api/events', async (req, res) => {
  try {
    const malls = await Mall.find({}, 'events name');
    const allEvents = malls.flatMap(m => (m.events || []).map(e => ({ ...e.toObject(), mallName: m.name, mallId: m._id })));
    res.json({ success: true, data: allEvents });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching events' });
  }
});

// Helper to calculate tier based on points
const calculateTier = (points) => {
  if (points >= 2500) return 'Diamond';
  if (points >= 1000) return 'Platinum';
  if (points >= 500) return 'Gold';
  if (points >= 100) return 'Silver';
  return 'Bronze';
};

// Unified function to update points and tier
const updateUserStats = async (userId, pointsDiff) => {
  const user = await User.findById(userId);
  if (!user) return null;

  user.points = Math.max(0, user.points + pointsDiff);
  user.membershipTier = calculateTier(user.points);
  await user.save();
  return user;
};

// Update existing endpoints to use updateUserStats
app.post('/api/orders/:userId', async (req, res) => {
  const { items, totalAmount, shippingAddress, paymentMethod } = req.body;
  try {
    const newOrder = await Order.create({
      userId: req.params.userId,
      items,
      totalAmount,
      shippingAddress,
      paymentMethod,
      status: 'Pending'
    });
    // Clear the cart
    await Cart.findOneAndUpdate({ userId: req.params.userId }, { items: [], totalAmount: 0 });

    // Reward points: 1 point for every $1 spent
    const pointsToAdd = Math.floor(totalAmount);
    await updateUserStats(req.params.userId, pointsToAdd);

    res.json({ success: true, message: `Order placed! Earned ${pointsToAdd} points.`, order: newOrder });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

app.post('/api/tickets/book', async (req, res) => {
  const { userId, eventId, eventTitle, mallId, price, seatNumber } = req.body;
  try {
    const ticket = await Ticket.create({
      userId, eventId, eventTitle, mallId, price, seatNumber
    });
    // Add points using helper
    await updateUserStats(userId, 10);
    res.json({ success: true, message: 'Ticket booked! Earned 10 points.', ticket });
  } catch (err) {
    res.status(500).json({ message: 'Error booking ticket' });
  }
});

app.post('/api/reviews', async (req, res) => {
  const { userId, targetId, targetType, rating, comment } = req.body;
  try {
    const review = await Review.create({ userId, targetId, targetType, rating, comment });
    if (targetType === 'Mall') {
      const mall = await Mall.findById(targetId);
      if (mall) {
        const reviews = await Review.find({ targetId, targetType: 'Mall' });
        const avg = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
        mall.rating = avg;
        await mall.save();
      }
    }
    // Reward points
    await updateUserStats(userId, 5);
    res.json({ success: true, message: 'Review submitted! Earned 5 points.', review });
  } catch (err) {
    res.status(500).json({ message: 'Error submitting review' });
  }
});

app.get('/api/users/:userId/rewards', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId, 'points membershipTier');
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching rewards' });
  }
});

// Points Redemption
app.get('/api/tickets/:userId', async (req, res) => {
  try {
    const tickets = await Ticket.find({ userId: req.params.userId });
    res.json({ success: true, data: tickets });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching tickets' });
  }
});

app.get('/api/reviews', async (req, res) => {
  const { targetId } = req.query;
  try {
    const reviews = await Review.find({ targetId }).populate('userId', 'username');
    res.json({ success: true, data: reviews });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching reviews' });
  }
});

// Points Redemption
app.post('/api/users/:userId/redeem', async (req, res) => {
  const { points } = req.body;
  try {
    const user = await updateUserStats(req.params.userId, -points);
    if (!user) {
      return res.status(400).json({ success: false, message: 'Insufficient points or user not found' });
    }
    res.json({ success: true, points: user.points, tier: user.membershipTier });
  } catch (err) {
    res.status(500).json({ message: 'Redemption error' });
  }
});

// Bonus Points for Testing/Engagement (e.g., using AR)
app.post('/api/users/:userId/points-bonus', async (req, res) => {
  const { points } = req.body;
  try {
    const user = await updateUserStats(req.params.userId, points || 10);
    res.json({ success: true, points: user.points, tier: user.membershipTier });
  } catch (err) {
    res.status(500).json({ message: 'Error adding bonus points' });
  }
});

// ===== OFFERS API =====
app.post('/api/offers/claim', async (req, res) => {
  const { userId, offer } = req.body;
  try {
    const existing = await ClaimedOffer.findOne({ userId, offerId: offer.id });
    if (existing) {
      return res.json({ success: false, message: 'Offer already claimed' });
    }

    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 7);

    const newClaim = await ClaimedOffer.create({
      userId,
      offerId: offer.id,
      store: offer.store,
      discount: offer.discount,
      description: offer.desc,
      code: offer.code,
      color: offer.color,
      expiresAt: expiryDate
    });

    // Reward user with points
    await updateUserStats(userId, 5);

    res.json({ success: true, message: 'Offer claimed! Earned 5 points.', data: newClaim });
  } catch (err) {
    console.error('Claim offer error:', err);
    res.status(500).json({ message: 'Error claiming offer' });
  }
});

app.get('/api/offers/:userId', async (req, res) => {
  try {
    const claims = await ClaimedOffer.find({ userId: req.params.userId }).sort({ claimedAt: -1 });
    res.json({ success: true, data: claims });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching claimed offers' });
  }
});

// ===== ANALYTICS DASHBOARD API =====
app.get('/api/analytics/dashboard', async (req, res) => {
  try {
    // 1. Total Users & New Signups (Excluding Admins)
    const totalUsers = await User.countDocuments({ role: 'user' });
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const newUsers = await User.countDocuments({ role: 'user', createdAt: { $gte: startOfMonth } });

    // 2. Revenue Analytics
    const revenueStats = await Order.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalAmount" },
          avgOrderValue: { $avg: "$totalAmount" },
          totalOrders: { $count: {} }
        }
      }
    ]);
    const revenue = revenueStats[0] || { totalRevenue: 0, avgOrderValue: 0, totalOrders: 0 };

    // 3. Top Categories (from Interactions)
    const topCategories = await Interaction.aggregate([
      { $match: { category: { $exists: true, $ne: null } } },
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    // 4. Order Trends (Last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const salesTrend = await Order.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } },
          sales: { $sum: "$totalAmount" },
          orders: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    // 5. Reward Analytics (Claimed Offers)
    const totalClaims = await ClaimedOffer.countDocuments();
    const claimsTrend = await ClaimedOffer.aggregate([
      { $match: { claimedAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m", date: "$claimedAt" } },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    // 6. Gender / Demographics (Excluding Admins)
    const genderStats = await User.aggregate([
      { $match: { role: 'user' } },
      { $group: { _id: "$gender", count: { $sum: 1 } } }
    ]);

    // 7. Spending by Occupation (For Business Hints)
    // Join Users with Orders to calculate average spending per occupation
    const spendingByOccupation = await Order.aggregate([
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "userDetails"
        }
      },
      { $unwind: "$userDetails" },
      {
        $group: {
          _id: "$userDetails.occupation",
          avgSpending: { $avg: "$totalAmount" },
          totalSpent: { $sum: "$totalAmount" },
          count: { $sum: 1 }
        }
      },
      { $sort: { avgSpending: -1 } }
    ]);

    // 8. Generate Automated Business Hints
    const hints = [];

    // Hint: High Value Customers
    if (spendingByOccupation.length > 0) {
      const topSpender = spendingByOccupation[0];
      hints.push({
        title: `Target ${topSpender._id || 'Professionals'}`,
        type: 'success',
        icon: '💰',
        desc: `${topSpender._id || 'This group'} has the highest average spending ($${Math.round(topSpender.avgSpending)}). Create exclusive premium bundles for them.`
      });
    }

    // Hint: Low Engagement
    const lowEngagement = spendingByOccupation.filter(o => o.avgSpending < 50 && o.count > 5);
    if (lowEngagement.length > 0) {
      const target = lowEngagement[0];
      hints.push({
        title: `Boost ${target._id || 'Students'} Sales`,
        type: 'warning',
        icon: '📢',
        desc: `${target._id || 'This group'} has high volume but low spending. Offer localized discounts or student deals to increase basket size.`
      });
    } else if (newUsers < 5) {
      hints.push({
        title: `Acquire New Users`,
        type: 'info',
        icon: '🚀',
        desc: `New signups are low this month. Run a referral campaign offering 500 bonus points for inviting friends.`
      });
    }

    // Hint: Category Expansion
    if (topCategories.length > 0) {
      const topCat = topCategories[0];
      hints.push({
        title: `Expand ${topCat._id} Inventory`,
        type: 'primary',
        icon: '🔥',
        desc: `${topCat._id} is the most interacted category. Stock up on trending items in this category to maximize sales.`
      });
    }

    res.json({
      success: true,
      data: {
        users: { total: totalUsers, newThisMonth: newUsers, genderSplits: genderStats },
        financials: revenue,
        categories: topCategories.map(c => ({ name: c._id, value: c.count })),
        trends: salesTrend.map(t => ({ month: t._id, sales: t.sales, orders: t.orders })),
        rewards: {
          total: totalClaims,
          trends: claimsTrend.map(t => ({ month: t._id, count: t.count }))
        },
        spendingByOccupation: spendingByOccupation.map(s => ({
          occupation: s._id || 'Unknown',
          avgSpending: Math.round(s.avgSpending),
          totalPotential: Math.round(s.totalSpent), // Using actual spent as potential proxy for now
          userCount: s.count
        })),
        hints: hints
      }
    });

  } catch (err) {
    console.error('Analytics API Error:', err);
    res.status(500).json({ message: 'Error generating analytics' });
  }
});

// Crowd Density Update (for simulation)
app.post('/api/malls/:id/crowd', async (req, res) => {
  const { density } = req.body;
  try {
    const mall = await Mall.findByIdAndUpdate(req.params.id, { crowdDensity: density }, { new: true });
    io.emit('crowdUpdate', { mallId: req.params.id, density });
    res.json({ success: true, data: mall });
  } catch (err) {
    res.status(500).json({ message: 'Error updating crowd density' });
  }
});


// Food Court
app.post('/api/food-court/order', async (req, res) => {
  const { userId, mallId, items, tableNumber } = req.body;
  // Simplified logic
  try {
    // In a real app, create an Order with status 'FoodPrep'
    res.json({ success: true, message: `Order placed for table ${tableNumber}` });
  } catch (err) {
    res.status(500).json({ message: 'Error placing food order' });
  }
});

// Reservation
app.post('/api/food-court/reserve', async (req, res) => {
  const { userId, mallId, time, guests } = req.body;
  res.json({ success: true, message: 'Table reserved successfully' });
});


// Interactions logging
app.post('/api/interactions', async (req, res) => {
  const { userId, type, category, targetId } = req.body;
  try {
    const interaction = await Interaction.create({
      userId: userId || null,
      type,
      category,
      targetId
    });
    res.json({ success: true, data: interaction });
  } catch (err) {
    console.error('Interaction log error:', err);
    res.status(500).json({ message: 'Error logging interaction' });
  }
});


// ================= RECOMMENDATION ENGINE =================
app.get('/api/recommendations', async (req, res) => {
  const { userId } = req.query;
  try {
    let userInteractions = [];
    if (userId) {
      userInteractions = await Interaction.find({ userId }).sort({ timestamp: -1 }).limit(50);
    }

    // Get all malls and stalls
    const malls = await Mall.find();
    let allStalls = [];
    malls.forEach(mall => {
      if (mall.stalls) {
        mall.stalls.forEach(stall => {
          allStalls.push({ ...stall.toObject(), mallName: mall.name, mallId: mall._id });
        });
      }
    });

    // Calculate scores
    const scoredStalls = allStalls.map(stall => {
      let score = (stall.rating || 0) * 10 + (stall.reviews || 0) * 0.1;

      // Boost based on user history
      if (userInteractions.length > 0) {
        userInteractions.forEach(interaction => {
          if (interaction.category && stall.category && interaction.category.toLowerCase() === stall.category.toLowerCase()) {
            score += 20;
          }
          if (interaction.targetId === stall._id) {
            score += 10;
          }
        });
      }

      return { ...stall, score };
    });

    // Sort by score
    scoredStalls.sort((a, b) => b.score - a.score);

    res.json({ success: true, stores: scoredStalls.slice(0, 10) });
  } catch (err) {
    console.error('Recommendation Error:', err);
    res.status(500).json({ message: 'Error generating recommendations' });
  }
});

// ================= START SERVER =================
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
