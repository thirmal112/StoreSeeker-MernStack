// Comprehensive sample data with expanded malls, stores, and images for voice-guided navigation
export const sampleMallsData = [
  {
    _id: '1',
    name: 'Grand Central Mall',
    location: 'Downtown District',
    image: 'https://images.unsplash.com/photo-1555529669-e69e7ea0bb9b?w=400&h=300&fit=crop&auto=format&q=80',
    rating: 4.6,
    reviews: 342,
    description: 'Premium shopping destination with popular brands and restaurants. Beautiful architecture and easy navigation.',
    stalls: [
      {
        _id: '101',
        name: 'KFC',
        category: 'Food & Beverage',
        floor: '1st Floor',
        section: 'Food Court',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop&auto=format&q=80',
        directions: 'Food Court area, near main entrance. Look for red and white signage.',
        contact: '(555) 123-4567',
        hours: '10:00 AM - 11:00 PM',
        isOpen: true,
        rating: 4.2,
        reviews: 256,
        items: [
          { name: 'Popcorn', cost: '₹180', description: 'Crispy fried chicken popcorn', icon: '🍿', image: 'https://images.unsplash.com/photo-1585238341710-4b7f4a1ea6fb?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'Soft Drink', cost: '₹90', description: 'Refreshing cold drink', icon: '🥤', image: 'https://images.unsplash.com/photo-1554866585-acbb2135714d?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'Nachos', cost: '₹130', description: 'Cheesy nachos with toppings', icon: '🧀', image: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'Chicken Bucket', cost: '₹300', description: '8-piece chicken bucket', icon: '🍗', image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=200&h=200&fit=crop&auto=format&q=80' }
        ],
        mapX: 0.2, // Near West Wing
        mapY: 0.5

      },
      {
        _id: '102',
        name: 'Zara',
        category: 'Fashion & Apparel',
        floor: '2nd Floor',
        section: 'Fashion Wing',
        image: 'https://images.unsplash.com/photo-1487205168519-591d79a39a82?w=300&h=200&fit=crop&auto=format&q=80',
        directions: 'Fashion Wing, second floor. Large storefront with modern design.',
        contact: '(555) 234-5678',
        hours: '10:00 AM - 9:00 PM',
        isOpen: true,
        rating: 4.5,
        reviews: 201,
        items: [
          { name: 'Designer Dress', cost: '₹2500', description: 'Elegant evening dress', icon: '👗', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a104?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'Leather Jacket', cost: '₹4500', description: 'Premium leather jacket', icon: '🧥', image: 'https://images.unsplash.com/photo-1539533057440-7273bde992d3?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'Designer Jeans', cost: '₹3200', description: 'Slim fit designer jeans', icon: '👖', image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'Silk Blouse', cost: '₹1800', description: 'Luxurious silk blouse', icon: '👚', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop&auto=format&q=80' }
        ],
        mapX: 0.8, // East Wing
        mapY: 0.5

      },
      {
        _id: '103',
        name: 'PVR Cinemas',
        category: 'Entertainment',
        floor: '3rd Floor',
        section: 'Entertainment Zone',
        image: 'https://images.unsplash.com/photo-1489599735734-79b4dfe3b933?w=300&h=200&fit=crop&auto=format&q=80',
        directions: 'Entertainment Zone, third floor. Multiple screens available.',
        contact: '(555) 345-6789',
        hours: '10:00 AM - 12:00 AM',
        isOpen: true,
        rating: 4.4,
        reviews: 189,
        items: [
          { name: 'Movie Ticket', cost: '₹250', description: 'Standard movie ticket', icon: '🎫', image: 'https://images.unsplash.com/photo-1489599735734-79b4dfe3b933?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'Popcorn Combo', cost: '₹120', description: 'Large popcorn with drink', icon: '🍿', image: 'https://images.unsplash.com/photo-1585238341710-4b7f4a1ea6fb?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'Nachos', cost: '₹80', description: 'Crispy nachos with cheese', icon: '🧀', image: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'VIP Ticket', cost: '₹400', description: 'Premium VIP seating', icon: '💺', image: 'https://images.unsplash.com/photo-1489599735734-79b4dfe3b933?w=200&h=200&fit=crop&auto=format&q=80' }
        ],
        mapX: 0.5, // North Atrium
        mapY: 0.2

      },
      {
        _id: '104',
        name: 'Starbucks Coffee',
        category: 'Food & Beverage',
        floor: '1st Floor',
        section: 'Central Area',
        image: 'https://images.unsplash.com/photo-1501339847302-ac426a36c86d?w=300&h=200&fit=crop&auto=format&q=80',
        directions: 'Next to main entrance, near fountain. Look for green logo.',
        contact: '(555) 234-5678',
        hours: '7:00 AM - 11:00 PM',
        isOpen: true,
        rating: 4.7,
        reviews: 256,
        items: [
          { name: 'Caffe Latte', cost: '$5.50', description: 'Classic espresso and steamed milk', icon: '☕', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'Iced Coffee', cost: '$4.95', description: 'Refreshing cold brew', icon: '🧊', image: 'https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'Blueberry Muffin', cost: '$6.50', description: 'Fresh baked blueberry muffin', icon: '🧁', image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'Chocolate Croissant', cost: '$4.95', description: 'Buttery croissant with chocolate', icon: '🥐', image: 'https://images.unsplash.com/photo-1557803104301-ef6990ea82e6?w=200&h=200&fit=crop&auto=format&q=80' }
        ],
        mapX: 0.5, // Central Hub
        mapY: 0.5

      },
      {
        _id: '105',
        name: 'Forever 21',
        category: 'Fashion & Apparel',
        floor: '2nd Floor',
        section: 'East Wing',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop&auto=format&q=80',
        directions: 'East Wing, opposite food court. Entrance near the escalator.',
        contact: '(555) 345-6789',
        hours: '10:00 AM - 9:30 PM',
        isOpen: true,
        rating: 4.3,
        reviews: 189,
        items: [
          { name: 'Casual T-Shirt', cost: '$12.99', description: 'Comfortable casual wear', icon: '👕', image: 'https://images.unsplash.com/photo-1499856871957-5b8620a42a28?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'Denim Jeans', cost: '$34.99', description: 'Classic blue denim', icon: '👖', image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'Floral Dress', cost: '$28.99', description: 'Trendy floral pattern dress', icon: '👗', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a104?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'Summer Shorts', cost: '$18.99', description: 'Light summer shorts', icon: '🩳', image: 'https://images.unsplash.com/photo-1506629082847-11d3e39e8b78?w=200&h=200&fit=crop&auto=format&q=80' }
        ]
      },
      {
        _id: '106',
        name: 'Apple Store',
        category: 'Electronics & Tech',
        floor: '3rd Floor',
        section: 'Tech Hub',
        image: 'https://images.unsplash.com/photo-1505228395891-9a51e7e86e81?w=300&h=200&fit=crop&auto=format&q=80',
        directions: 'Tech Hub on Level 3. Take elevator from central area.',
        contact: '(555) 456-7890',
        hours: '10:00 AM - 8:00 PM',
        isOpen: true,
        rating: 4.8,
        reviews: 412,
        items: [
          { name: 'AirPods Pro', cost: '$249.00', description: 'Wireless earbuds with ANC', icon: '🎧', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'Apple Watch Series', cost: '$399.00', description: 'Latest smartwatch with health features', icon: '⌚', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'iPhone Protective Case', cost: '$39.00', description: 'Premium protective case', icon: '📱', image: 'https://images.unsplash.com/photo-1591290619762-48d6a26488e8?w=200&h=200&fit=crop&auto=format&q=80' },
          { name: 'USB-C Cable', cost: '$19.00', description: 'Fast charging cable', icon: '🔌', image: 'https://images.unsplash.com/photo-1609042227505-5876f6aa4e90?w=200&h=200&fit=crop&auto=format&q=80' }
        ]
      },
      {
        _id: '107',
        name: 'Unknown Store',
        category: 'Not available',
        floor: 'Top Floor',
        section: 'Not available',
        image: '',
        directions: 'Located on the top floor. Walk straight for 90 meters.',
        contact: '⭐ ( reviews) still isues',
        hours: 'Currently Closed',
        isOpen: false,
        rating: 0,
        reviews: 0,
        items: []
      }
    ]
  },
  {
    _id: '2',
    name: 'Central Park Shopping Center',
    location: 'Midtown District',
    image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=300&fit=crop&auto=format&q=80',
    rating: 4.4,
    reviews: 289,
    description: 'Modern shopping center with luxury brands, restaurants, and entertainment options.',
    stalls: [
      {
        _id: '201',
        name: 'Zara',
        category: 'Fashion & Apparel',
        floor: '2nd Floor',
        section: 'Main Area',
        image: 'https://images.unsplash.com/photo-1487205168519-591d79a39a82?w=300&h=200&fit=crop',
        directions: 'Main area, center section. Elevator near main entrance.',
        contact: '(555) 901-2345',
        hours: '10:00 AM - 9:00 PM',
        isOpen: true,
        rating: 4.5,
        reviews: 201,
        items: [
          { name: 'Professional Blazer', cost: '$99.99', description: 'Professional blazer', icon: '🧥', image: 'https://images.unsplash.com/photo-1539533057440-7273bde992d3?w=200&h=200&fit=crop' },
          { name: 'Dress Trousers', cost: '$59.99', description: 'Premium dress trousers', icon: '👖', image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=200&h=200&fit=crop' },
          { name: 'Silk Blouse', cost: '$49.99', description: 'Elegant silk blouse', icon: '👚', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop' },
          { name: 'Leather Handbag', cost: '$149.99', description: 'Premium leather handbag', icon: '👜', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&h=200&fit=crop' }
        ]
      },
      {
        _id: '202',
        name: 'Panera Bread',
        category: 'Food & Beverage',
        floor: '1st Floor',
        section: 'Dining Area',
        image: 'https://images.unsplash.com/photo-1551632786-de41ec6a05b9?w=300&h=200&fit=crop',
        directions: 'Dining area on first floor. Comfortable seating available.',
        contact: '(555) 012-3456',
        hours: '7:00 AM - 10:00 PM',
        isOpen: true,
        rating: 4.4,
        reviews: 176,
        items: [
          { name: 'Caesar Salad', cost: '$11.99', description: 'Fresh Caesar salad', icon: '🥗', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop' },
          { name: 'Turkey Sandwich', cost: '$10.49', description: 'Fresh turkey sandwich', icon: '🥪', image: 'https://images.unsplash.com/photo-1459306425298-fb6b1c6f76d5?w=200&h=200&fit=crop' },
          { name: 'Tomato Soup', cost: '$6.99', description: 'Creamy tomato soup', icon: '🍲', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=200&h=200&fit=crop' },
          { name: 'Iced Tea', cost: '$3.49', description: 'Refreshing iced tea', icon: '🍵', image: 'https://images.unsplash.com/photo-1597318789287-a4f6fccadfb6?w=200&h=200&fit=crop' }
        ]
      },
      {
        _id: '203',
        name: 'Uniqlo',
        category: 'Fashion & Apparel',
        floor: '1st Floor',
        section: 'West Wing',
        image: 'https://images.unsplash.com/photo-1556217877-09ff0a9ae49e?w=300&h=200&fit=crop',
        directions: 'West Wing first floor. Large storefront with entrance from mall.',
        contact: '(555) 123-4567',
        hours: '10:00 AM - 9:00 PM',
        isOpen: true,
        rating: 4.3,
        reviews: 145,
        items: [
          { name: 'Basic T-Shirt', cost: '$9.99', description: 'Classic basic t-shirt', icon: '👕', image: 'https://images.unsplash.com/photo-1499856871957-5b8620a42a28?w=200&h=200&fit=crop' },
          { name: 'Ultra Light Down', cost: '$59.99', description: 'Lightweight down jacket', icon: '🧥', image: 'https://images.unsplash.com/photo-1539533057440-7273bde992d3?w=200&h=200&fit=crop' },
          { name: 'Seamless Shorts', cost: '$14.99', description: 'Comfortable shorts', icon: '🩳', image: 'https://images.unsplash.com/photo-1506629082847-11d3e39e8b78?w=200&h=200&fit=crop' },
          { name: 'Heattech Leggings', cost: '$19.99', description: 'Warm thermal leggings', icon: '👖', image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=200&h=200&fit=crop' }
        ]
      },
      {
        _id: '204',
        name: 'Subway',
        category: 'Food & Beverage',
        floor: '1st Floor',
        section: 'Food Court',
        image: 'https://images.unsplash.com/photo-1599599810411-172d50d5d30b?w=300&h=200&fit=crop',
        directions: 'Food Court. Quick service counter. Perfect for quick lunch.',
        contact: '(555) 234-5678',
        hours: '10:00 AM - 10:00 PM',
        isOpen: true,
        rating: 4.2,
        reviews: 198,
        items: [
          { name: 'Italian BMT', cost: '$9.99', description: 'Italian meats submarine', icon: '🥪', image: 'https://images.unsplash.com/photo-1459306425298-fb6b1c6f76d5?w=200&h=200&fit=crop' },
          { name: 'Veggie Delight', cost: '$7.99', description: 'Vegetarian sandwich', icon: '🥒', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=200&h=200&fit=crop' },
          { name: 'Footlong Sandwich', cost: '$11.99', description: '12-inch submarine', icon: '🥖', image: 'https://images.unsplash.com/photo-1607293804519-e21cc028cb29?w=200&h=200&fit=crop' },
          { name: 'Chips & Drink', cost: '$4.99', description: 'Snack combo', icon: '🍟', image: 'https://images.unsplash.com/photo-1584867652406-56eca07lepff?w=200&h=200&fit=crop' }
        ]
      }
    ]
  },
  {
    _id: '3',
    name: 'The Grove Premium Mall',
    location: 'Uptown District',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop&auto=format&q=80',
    rating: 4.7,
    reviews: 523,
    description: 'Luxury shopping destination with exclusive brands, fine dining, and premium services.',
    stalls: [
      {
        _id: '301',
        name: 'Gucci',
        category: 'Luxury Fashion',
        floor: '2nd Floor',
        section: 'Luxury Wing',
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300&h=200&fit=crop',
        directions: 'Luxury Wing second floor. VIP entrance available.',
        contact: '(555) 345-6789',
        hours: '10:00 AM - 8:00 PM',
        isOpen: true,
        rating: 4.8,
        reviews: 89,
        items: [
          { name: 'Leather Loafers', cost: '$699.00', description: 'Premium leather loafers', icon: '👞', image: 'https://images.unsplash.com/photo-1543163521-9145f2c86420?w=200&h=200&fit=crop' },
          { name: 'Designer Belt', cost: '$450.00', description: 'Gucci signature belt', icon: '🎀', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=200&fit=crop' },
          { name: 'Silk Scarf', cost: '$350.00', description: 'Italian silk scarf', icon: '🧣', image: 'https://images.unsplash.com/photo-1511684642898-4c92249e20b6?w=200&h=200&fit=crop' },
          { name: 'Designer Sunglasses', cost: '$599.00', description: 'Gucci sunglasses', icon: '😎', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200&h=200&fit=crop' }
        ]
      },
      {
        _id: '302',
        name: 'Nobu Restaurant',
        category: 'Fine Dining',
        floor: '3rd Floor',
        section: 'Restaurant Row',
        image: 'https://images.unsplash.com/photo-1579027989536-b7541ea49058?w=300&h=200&fit=crop',
        directions: 'Restaurant Row, 3rd floor. Reservation recommended.',
        contact: '(555) 456-7890',
        hours: '11:00 AM - 11:00 PM',
        isOpen: true,
        rating: 4.9,
        reviews: 342,
        items: [
          { name: 'Sushi Omakase', cost: '$89.99', description: 'Chef selection sushi', icon: '🍣', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200&h=200&fit=crop' },
          { name: 'Black Cod', cost: '$65.99', description: 'Miso glazed black cod', icon: '🐟', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop' },
          { name: 'Wagyu Steak', cost: '$125.00', description: 'Premium wagyu steak', icon: '🥩', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop' },
          { name: 'Sake Selection', cost: '$35.00', description: 'Premium sake glass', icon: '🍶', image: 'https://images.unsplash.com/photo-1600462905660-c2e9a18a0b75?w=200&h=200&fit=crop' }
        ]
      },
      {
        _id: '303',
        name: 'Prada',
        category: 'Luxury Fashion',
        floor: '2nd Floor',
        section: 'Luxury Wing',
        image: 'https://images.unsplash.com/photo-1556821552-a51a36ba6f36?w=300&h=200&fit=crop',
        directions: 'Next to Gucci. High-end designer entrance.',
        contact: '(555) 567-8901',
        hours: '10:00 AM - 8:00 PM',
        isOpen: true,
        rating: 4.7,
        reviews: 124,
        items: [
          { name: 'Nylon Backpack', cost: '$1200.00', description: 'Iconic Prada backpack', icon: '🎒', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=200&fit=crop' },
          { name: 'Leather Shoes', cost: '$850.00', description: 'Premium leather shoes', icon: '👠', image: 'https://images.unsplash.com/photo-1543163521-9145f2c86420?w=200&h=200&fit=crop' },
          { name: 'Designer Glasses', cost: '$520.00', description: 'Prada optical glasses', icon: '👓', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200&h=200&fit=crop' },
          { name: 'Wallet', cost: '$450.00', description: 'Saffiano leather wallet', icon: '💼', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=200&fit=crop' }
        ]
      }
    ]
  }
];
