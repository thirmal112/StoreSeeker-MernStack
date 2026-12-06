const mallsData = [
  {
    id: '1',
    name: "Nexus Mall",
    address: "Nexus Mall, Kukatpally, Hyderabad, Telangana 500072",
    location: "Kukatpally, Hyderabad",
    coordinates: { lat: 17.4843, lng: 78.3904 },
    rating: 4.5,
    image: "https://eveningstandard.in/wp-content/uploads/2024/09/Sarath-City-Nexus-Mall-Hyderabad-rank-among-Indias-most-visited-malls_V_jpg-816x480-4g.webp",
    description: "Nexus Mall is Hyderabad's premier shopping destination, offering a perfect blend of high-end fashion, electronics, and global dining. Known for its modern architecture and family-friendly atmosphere.",
    tagline: "Premier Fashion & Lifestyle Hub",
    highlights: ["Global Brands", "PVR Cinemas", "Vibrant Food Court"],
    offers: [
      { id: 'off1', title: 'Flat 50% OFF', brand: 'H&M', description: 'End of season sale on all apparel', image: 'https://images.unsplash.com/photo-1570857502809-08184874388e?w=500' }
    ],
    stalls: [
      {
        id: '1-1', name: "Café Coffee Day", category: "Cafe", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
        floor: "2nd Floor", section: "Food Court", rating: 4.4, reviews: 120, mapX: 0.25, mapY: 0.6,
        hours: "10:00 AM - 10:00 PM", contact: "+91 98765 43210",
        description: "India's favorite hangout for coffee and conversations. Enjoy a wide range of brews and snacks.",
        directions: "Located near the central escalator in the food court.",
        items: [
          { name: "Cappuccino", cost: "Rs.150", icon: "☕", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400", description: "Rich espresso with velvety steamed milk foam." },
          { name: "Latte", cost: "Rs.160", icon: "☕", image: "https://images.unsplash.com/photo-1570968992193-96aa33187364?w=400", description: "Smooth espresso balanced with silky steamed milk." },
          { name: "Espresso", cost: "Rs.120", icon: "☕", image: "https://images.unsplash.com/photo-1510591509098-f40962dbe5f9?w=400", description: "A bold, intense shot of pure coffee essence." },
          { name: "Veg Sandwich", cost: "Rs.120", icon: "🥪", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400", description: "Grilled artisanal bread with fresh garden vegetables." },
          { name: "Blueberry Muffin", cost: "Rs.90", icon: "🧁", image: "https://images.unsplash.com/photo-1558401391-7899b4bd5bbf?w=400", description: "Freshly baked muffin with real blueberry chunks." }
        ]
      },
      {
        id: '1-2', name: "Lifestyle", category: "Fashion", image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800",
        floor: "1st Floor", section: "Central Wing", rating: 4.3, reviews: 200, mapX: 0.5, mapY: 0.4,
        hours: "11:00 AM - 9:30 PM", contact: "040-12345678",
        description: "A one-stop shop for fashion and lifestyle featuring the latest global trends.",
        directions: "1st Floor Central Wing, near the glass elevators.",
        items: [
          { name: "Men T-Shirt", cost: "Rs.799", icon: "👕", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", description: "Premium cotton crew-neck tee for everyday comfort." },
          { name: "Women Kurti", cost: "Rs.999", icon: "👗", image: "https://images.unsplash.com/photo-1583391733958-c75e69e01f65?w=400", description: "Elegant traditional kurti with ethnic prints." },
          { name: "Indigo Jeans", cost: "Rs.1599", icon: "👖", image: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=400", description: "Slim-fit denim with comfortable stretch fabric." },
          { name: "Casual Shirt", cost: "Rs.1299", icon: "👔", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400", description: "Versatile checkered shirt in breathable cotton." },
          { name: "Kids Wear", cost: "Rs.899", icon: "🧒", image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=400", description: "Soft and playful cotton outfit for children." }
        ]
      },
      {
        id: '1-3', name: "PVR Cinemas", category: "Entertainment", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
        floor: "3rd Floor", section: "North Wing", rating: 4.6, reviews: 340, mapX: 0.8, mapY: 0.2,
        hours: "9:00 AM - 1:00 AM", contact: "1800-PVR-CNMA", directions: "Top floor, access via express elevator.",
        description: "Premium cinema experience with state-of-the-art projection and sound.",
        items: [
          { name: "Movie Ticket", cost: "Rs.250", icon: "🎫", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400", description: "Standard seat with Dolby Atmos sound." },
          { name: "Butter Popcorn", cost: "Rs.220", icon: "🍿", image: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=400", description: "Freshly popped corn with premium butter." },
          { name: "Cheese Nachos", cost: "Rs.180", icon: "🌮", image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400", description: "Crispy chips with warm jalapeño cheese." },
          { name: "Soft Drink", cost: "Rs.120", icon: "🥤", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400", description: "Large icy cold carbonated beverage." },
          { name: "Combo Pack", cost: "Rs.399", icon: "🍿", image: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=400", description: "Popcorn and soft drink large combo." }
        ]
      },
      {
        id: '1-4', name: "Reliance Smart", category: "Supermarket", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
        floor: "Ground Floor", section: "South Wing", rating: 4.2, reviews: 310, mapX: 0.3, mapY: 0.8,
        hours: "8:00 AM - 10:00 PM", contact: "1800-RELIANCE", directions: "Ground floor near parking entrance.",
        description: "One-stop shop for all your daily needs and groceries.",
        items: [
          { name: "Basmati Rice 5kg", cost: "Rs.499", icon: "🍚", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400", description: "Long-grain aromatic basmati rice." },
          { name: "Sun Oil 1L", cost: "Rs.149", icon: "🛢️", image: "https://images.unsplash.com/photo-1474979266404-7cadd9ec8506?w=400", description: "Refined heart-healthy sunflower oil." },
          { name: "Organic Bread", cost: "Rs.45", icon: "🍞", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400", description: "Whole wheat multi-grain bread." },
          { name: "Fresh Eggs (12)", cost: "Rs.80", icon: "🥚", image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400", description: "Farm-fresh large white eggs." },
          { name: "Milk 1L", cost: "Rs.60", icon: "🥛", image: "https://images.unsplash.com/photo-1563636619-e9153da4ba3e?w=400", description: "Pasteurized farm-fresh whole milk." }
        ]
      },
      {
        id: '1-5', name: "H&M", category: "Fashion", image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=800&q=80",
        floor: "Ground Floor", section: "Main Atrium", rating: 4.5, reviews: 450, mapX: 0.2, mapY: 0.3,
        hours: "10:00 AM - 10:00 PM", contact: "1800-HM-INDIA", directions: "Main entrance, ground floor atrium.",
        description: "Global fashion destination offering the latest trends.",
        items: [
          { name: "Oversized Hoodie", cost: "Rs.1999", icon: "👕", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400", description: "Soft cotton-blend hoodie with relaxed fit." },
          { name: "Puffer Jacket", cost: "Rs.3999", icon: "🧥", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400", description: "Quilted windproof functional jacket." },
          { name: "Straight Jeans", cost: "Rs.2299", icon: "👖", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400", description: "Classic sturdy cotton denim jeans." },
          { name: "Chelsea Boots", cost: "Rs.2999", icon: "👞", image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=400", description: "Faux leather boots with elastic panels." },
          { name: "Shoulder Bag", cost: "Rs.1499", icon: "👜", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400", description: "Compact grained faux leather bag." }
        ]
      }
    ]
  },
  {
    id: '2',
    name: "The Forum Sujana",
    address: "Forum Sujana Mall, Kukatpally, Hyderabad, Telangana 500072",
    location: "Kukatpally, Hyderabad",
    coordinates: { lat: 17.4842, lng: 78.3890 },
    rating: 4.4,
    image: "https://www.forummalls.in/wp-content/uploads/2019/05/forum-sujana-mall-hyderabad.jpg",
    description: "The Forum Sujana is a vibrant hub of entertainment and culture in Kukatpally, perfect for weekend outings.",
    tagline: "The Pulse of Kukatpally",
    highlights: ["Zara Flagship", "Tech Square", "Interactive Play Zone"],
    offers: [
      { id: 'off3', title: 'Summer Sale', brand: 'Zara', description: 'Up to 70% OFF', image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=500' }
    ],
    stalls: [
      {
        id: '2-1', name: "Zara", category: "Fashion", image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=800&q=80",
        floor: "Ground Floor", section: "East Wing", rating: 4.6, reviews: 520, mapX: 0.2, mapY: 0.2,
        hours: "11:00 AM - 10:00 PM", contact: "040-22334455", directions: "Ground floor East Wing.",
        description: "Spanish fashion chain offering trend-led clothing.",
        items: [
          { name: "Mens Blazer", cost: "Rs.5999", icon: "🧥", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400", description: "Structured double-breasted blazer." },
          { name: "Leather Loafers", cost: "Rs.4599", icon: "👞", image: "https://images.unsplash.com/photo-1533274291024-4206fb7143e1?w=400", description: "Classic leather loafers with metal detail." },
          { name: "Floral Dress", cost: "Rs.3299", icon: "👗", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400", description: "Summer dress with ruffled hem." },
          { name: "Knit Sweater", cost: "Rs.2599", icon: "👕", image: "https://images.unsplash.com/photo-1614676466644-f1de0d3bee24?w=400", description: "Round neck soft-touch sweater." },
          { name: "Crossbody Bag", cost: "Rs.2999", icon: "👜", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400", description: "Rigid bag with magnetic clasp." }
        ]
      },
      {
        id: '2-2', name: "KFC", category: "Food", image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80",
        floor: "3rd Floor", section: "Food Court", rating: 4.2, reviews: 310, mapX: 0.5, mapY: 0.7,
        hours: "11:00 AM - 11:00 PM", contact: "1800-KFC-INDIA", directions: "Food court level corner.",
        description: "World famous fried chicken and snacks.",
        items: [
          { name: "Zinger Burger", cost: "Rs.199", icon: "🍔", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", description: "Signature crispy chicken burger." },
          { name: "Chicken Bucket", cost: "Rs.499", icon: "🍗", image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400", description: "8pc Hot & Crispy fried chicken." },
          { name: "French Fries", cost: "Rs.149", icon: "🍟", image: "https://images.unsplash.com/photo-1630384060421-a43fe6c22749?w=400", description: "Signature golden salted fries." },
          { name: "Spicy Wings", cost: "Rs.299", icon: "🍗", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400", description: "Breaded spicy chicken wings." },
          { name: "Cold Drink", cost: "Rs.99", icon: "🥤", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400", description: "Chilled carbonated soft drink." }
        ]
      },
      {
        id: '2-3', name: "Apple iStore", category: "Electronics", image: "https://images.unsplash.com/photo-1510878933023-eb288e8d4724?w=800",
        floor: "Ground Floor", section: "Tech Hub", rating: 4.8, reviews: 850, mapX: 0.4, mapY: 0.4,
        hours: "10:00 AM - 10:00 PM", contact: "1800-MY-APPLE", directions: "Central ground floor area.",
        description: "Official Apple retailer of premium tech products.",
        items: [
          { name: "iPhone 15 Pro", cost: "Rs.134900", icon: "📱", image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=400", description: "Titanium design with A17 Pro chip." },
          { name: "MacBook Air M2", cost: "Rs.99900", icon: "💻", image: "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?w=400", description: "Thin and light M2 powered laptop." },
          { name: "Apple Watch S9", cost: "Rs.41900", icon: "⌚", image: "https://images.unsplash.com/photo-1434493907317-a46b5bc78344?w=400", description: "Advanced health and fitness tracker." },
          { name: "AirPods Pro", cost: "Rs.24900", icon: "🎧", image: "https://images.unsplash.com/photo-1588423770574-f1093f89ffce?w=400", description: "MagSafe charging noise cancellation." },
          { name: "iPad Air", cost: "Rs.59900", icon: "📟", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400", description: "10.9-inch Liquid Retina display tablet." }
        ]
      },
      {
        id: '2-4', name: "Pantaloons", category: "Fashion", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
        floor: "2nd Floor", section: "Fashion Zone", rating: 4.3, reviews: 190, mapX: 0.6, mapY: 0.5,
        hours: "10:30 AM - 9:30 PM", contact: "040-55667788", directions: "2nd floor, beside the lift.",
        description: "Multi-brand fashion store for the whole family.",
        items: [
          { name: "Formal Shirt", cost: "Rs.1199", icon: "👔", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400", description: "Crisp cotton formal office shirt." },
          { name: "Cotton Chinos", cost: "Rs.1599", icon: "👖", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400", description: "Comfortable smart-casual trousers." },
          { name: "Traditional Kurti", cost: "Rs.1799", icon: "👗", image: "https://images.unsplash.com/photo-1583391733958-c75e69e01f65?w=400", description: "Ethnic cotton kurti with embroidery." },
          { name: "Leather Belt", cost: "Rs.599", icon: "🎗️", image: "https://images.unsplash.com/photo-1624222247344-550fb8b77609?w=400", description: "Genuine leather formal belt." },
          { name: "Handbag", cost: "Rs.2499", icon: "👜", image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400", description: "Stylish women's carry-all bag." }
        ]
      },
      {
        id: '2-5', name: "INOX", category: "Entertainment", image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80",
        floor: "3rd Floor", section: "North Wing", rating: 4.6, reviews: 360, mapX: 0.8, mapY: 0.3,
        hours: "9:00 AM - 12:00 AM", contact: "1800-INOX-MOV", directions: "Top floor, main cinema lobby.",
        description: "A luxury multiplex cinema experience.",
        items: [
          { name: "Movie Ticket", cost: "Rs.260", icon: "🎫", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400", description: "Standard premium recliner ticket." },
          { name: "Salted Popcorn", cost: "Rs.180", icon: "🍿", image: "https://images.unsplash.com/photo-1585647347384-2593bc35786b?w=400", description: "Authentic buttery salted popcorn tub." },
          { name: "Nachos & Dip", cost: "Rs.180", icon: "🌮", image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400", description: "Crispy Mexican chips with cheese salsa." },
          { name: "Fountain Soda", cost: "Rs.120", icon: "🥤", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400", description: "Large cold fountain beverage." },
          { name: "Combo Pack", cost: "Rs.349", icon: "🍿", image: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=400", description: "Popcorn and drink snack combo." }
        ]
      }
    ]
  },
  {
    id: '3',
    name: "Manjeera Mall",
    address: "Manjeera Trinity Mall, Kukatpally, Hyderabad, Telangana 500072",
    location: "Kukatpally, Hyderabad",
    coordinates: { lat: 17.4933, lng: 78.3964 },
    rating: 4.1,
    image: "http://image3.mouthshut.com/images/imagesp/925755831s.png",
    description: "Manjeera Trinity Mall is a popular destination for families in Kukatpally, known for its vibrant atmosphere and diverse retail mix.",
    offers: [],
    stalls: [
      {
        id: '3-1', name: "Reliance Trends", category: "Fashion", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
        floor: "Ground Floor", section: "South Wing", rating: 4.1, reviews: 150, mapX: 0.4, mapY: 0.7,
        hours: "10:30 AM - 9:30 PM", contact: "040-44556677", directions: "Ground floor, main corridor side.",
        description: "Affordable and stylish fashion for all.",
        items: [
          { name: "Casual Shirt", cost: "Rs.999", icon: "👔", image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=400", description: "Linen-blend breathable casual shirt." },
          { name: "Summer Dress", cost: "Rs.1499", icon: "👗", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400", description: "Lightweight elegant evening dress." },
          { name: "Kids T-Shirt", cost: "Rs.399", icon: "🧒", image: "https://images.unsplash.com/photo-1519238809107-724e7f60ee4c?w=400", description: "Soft cotton cartoon print tee." },
          { name: "Stretch Jeans", cost: "Rs.1299", icon: "👖", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400", description: "Comfortable slim-fit denim jeans." },
          { name: "Ethnic Saree", cost: "Rs.1999", icon: "👘", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400", description: "Traditional silk saree with gold border." }
        ]
      },
      {
        id: '3-2', name: "Subway", category: "Food", image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=800&q=80",
        floor: "2nd Floor", section: "Food Court", rating: 4.2, reviews: 290, mapX: 0.6, mapY: 0.7,
        hours: "10:00 AM - 10:30 PM", contact: "040-99008877", directions: "Food court level escalator.",
        description: "Fresh and custom-made sandwiches.",
        items: [
          { name: "Paneer Tikka Sub", cost: "Rs.239", icon: "🥪", image: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=400", description: "Marinated spicy paneer cubes grill." },
          { name: "Aloo Patty Sub", cost: "Rs.189", icon: "🥪", image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=400", description: "Classic crispy potato patty sub." },
          { name: "Cookie Pack", cost: "Rs.120", icon: "🍪", image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400", description: "Freshly baked chewy cookie set." },
          { name: "Veggie Salad", cost: "Rs.249", icon: "🥗", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400", description: "Healthy bowl with signature dressing." },
          { name: "Chicken Sub", cost: "Rs.269", icon: "🥪", image: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=400", description: "Herb-seasoned roasted chicken strip sub." }
        ]
      },
      {
        id: '3-3', name: "Bata", category: "Footwear", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
        floor: "1st Floor", section: "Fashion Block", rating: 4.0, reviews: 150, mapX: 0.3, mapY: 0.4,
        hours: "11:00 AM - 9:30 PM", contact: "040-11223344", directions: "1st Floor central area.",
        description: "Quality footwear for the family.",
        items: [
          { name: "Leather Shoes", cost: "Rs.2499", icon: "👞", image: "https://images.unsplash.com/photo-1533274291024-4206fb7143e1?w=400", description: "Polished black leather oxfords." },
          { name: "Casual Sneakers", cost: "Rs.1899", icon: "👟", image: "https://images.unsplash.com/photo-1560769164-1002ce9591e9?w=400", description: "Versatile comfortable daily sneakers." },
          { name: "High Heels", cost: "Rs.2199", icon: "👠", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400", description: "Elegant stilettos for special events." },
          { name: "Flip Flops", cost: "Rs.499", icon: "🩴", image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400", description: "Lightweight waterproof beach slides." },
          { name: "School Shoes", cost: "Rs.899", icon: "👞", image: "https://images.unsplash.com/photo-1588117260148-b47efb856247?w=400", description: "Durable daily wear school shoes." }
        ]
      },
      {
        id: '3-4', name: "Archies", category: "Gifts", image: "https://lh3.googleusercontent.com/p/AF1QipN3-9xQ5n-P6xQ2d9L0G-oXm7vP8rO_x7J6-I-p=s1360-w1360-h1020",
        floor: "2nd Floor", section: "Lifestyle Block", rating: 4.3, reviews: 120, mapX: 0.5, mapY: 0.3,
        hours: "11:00 AM - 9:00 PM", contact: "040-55443322", directions: "2nd floor near lift.",
        description: "Gifts and greetings for every occasion.",
        items: [
          { name: "Greeting Card", cost: "Rs.150", icon: "✉️", image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?w=400", description: "Designer card with heartfelt message." },
          { name: "Perfume Set", cost: "Rs.1299", icon: "🧴", image: "https://images.unsplash.com/photo-1523293188086-b51292955f2c?w=400", description: "Premium fragrance duo gift pack." },
          { name: "Plush Teddy", cost: "Rs.899", icon: "🧸", image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=400", description: "Hypoallergenic soft cuddly toy." },
          { name: "Photo Frame", cost: "Rs.599", icon: "🖼️", image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=400", description: "Classic wooden premium photo frame." },
          { name: "Scented Candle", cost: "Rs.450", icon: "🕯️", image: "https://images.unsplash.com/photo-1603006905393-d23807572343?w=400", description: "Aromatic candle set for relaxation." }
        ]
      },
      {
        id: '3-5', name: "McDonald's", category: "Food", image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=800&q=80",
        floor: "Ground Floor", section: "Main Gate", rating: 4.4, reviews: 820, mapX: 0.1, mapY: 0.8,
        hours: "9:00 AM - 11:30 PM", contact: "040-44556677", directions: "Right at the main entrance Gate.",
        description: "Iconic burgers and fast-food favorites.",
        items: [
          { name: "McAloo Tikki", cost: "Rs.99", icon: "🍔", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", description: "Crispy potato patty and pea burger." },
          { name: "Chicken Mac", cost: "Rs.249", icon: "🍔", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400", description: "Triple patty chicken burger set." },
          { name: "Large Fries", cost: "Rs.129", icon: "🍟", image: "https://images.unsplash.com/photo-1573082833025-f89a05dfdb13?w=400", description: "Golden crispy salted potato fries." },
          { name: "McFlurry Oreo", cost: "Rs.159", icon: "🍦", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400", description: "Creamy vanilla soft serve with cookies." },
          { name: "6 McNuggets", cost: "Rs.189", icon: "🍗", image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400", description: "Tender chicken bite nuggets." }
        ]
      }
    ]
  },
  {
    id: '4',
    name: "Hyderabad Central Mall",
    address: "Punjagutta, Hyderabad, Telangana 500082",
    location: "Punjagutta, Hyderabad",
    coordinates: { lat: 17.4265, lng: 78.4520 },
    rating: 4.3,
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/1d/c9/34/hyderabad-central-mall.jpg?w=1200&h=-1&s=1",
    description: "Hyderabad Central is a premium department store mall featuring a vast collection of national and international brands.",
    tagline: "Your Ultimate Style Destination",
    highlights: ["Luxury Watches", "Ethnic Wear", "Beauty & Cosmetics"],
    offers: [{ id: 'off4', title: 'Central Sale', brand: 'Central', description: 'Flat 60% OFF', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500' }],
    stalls: [
      {
        id: '4-1', name: "Central Fashion", category: "Fashion", image: "https://images.unsplash.com/photo-1537832816519-689ad163238b?w=800",
        floor: "1st Floor", section: "Main Block", rating: 4.3, reviews: 400, mapX: 0.5, mapY: 0.5,
        hours: "11:00 AM - 9:30 PM", contact: "040-66778899", directions: "Level 1 main department area.",
        description: "Departmental block for latest luxury brands.",
        items: [
          { name: "Perfume Luxury", cost: "Rs.2999", icon: "🧴", image: "https://images.unsplash.com/photo-1523293188086-b51292955f2c?w=400", description: "Designer long-lasting oriental fragrance." },
          { name: "Leather Bag", cost: "Rs.3499", icon: "👜", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400", description: "Genuine leather elegant tote bag." },
          { name: "Ray-Ban Shades", cost: "Rs.1999", icon: "🕶️", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400", description: "UV protection stylish aviator sunglasses." },
          { name: "Silk Tie", cost: "Rs.999", icon: "👔", image: "https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?w=400", description: "100% silk premium formal floral tie." },
          { name: "Wrist Watch", cost: "Rs.4999", icon: "⌚", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400", description: "Analog quartz watch with leather strap." }
        ]
      },
      {
        id: '4-2', name: "Starbucks", category: "Cafe", image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80",
        floor: "Ground Floor", section: "Main Block", rating: 4.5, reviews: 320, mapX: 0.3, mapY: 0.3,
        hours: "10:00 AM - 10:30 PM", contact: "040-11224455", directions: "Ground floor main entrance area.",
        description: "Premium global coffeehouse experience.",
        items: [
          { name: "Java Chip Frappe", cost: "Rs.350", icon: "☕", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400", description: "Mocha sauce and chocolate chips coffee." },
          { name: "Caramel Latte", cost: "Rs.320", icon: "☕", image: "https://images.unsplash.com/photo-1570968992193-96aa33187364?w=400", description: "Espresso with caramel syrup and milk." },
          { name: "Croissant", cost: "Rs.180", icon: "🥐", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400", description: "Buttery flaky french style pastry." },
          { name: "Espresso Roast", cost: "Rs.150", icon: "☕", image: "https://images.unsplash.com/photo-1510591509098-f40962dbe5f9?w=400", description: "Bold dark roast house blend shot." },
          { name: "Blueberry Cake", cost: "Rs.250", icon: "🍰", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400", description: "Moist cake with real blueberry swirl." }
        ]
      },
      {
        id: '4-3', name: "Titan Eye+", category: "Optical", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
        floor: "Ground Floor", section: "North block", rating: 4.4, reviews: 110, mapX: 0.2, mapY: 0.4,
        hours: "11:00 AM - 9:00 PM", contact: "040-66881122", directions: "Ground floor north entry gate.",
        description: "Modern eyewear and eye care solutions.",
        items: [
          { name: "Reading Glasses", cost: "Rs.1299", icon: "👓", image: "https://images.unsplash.com/photo-1577803645773-f939707b2747?w=400", description: "Lightweight blue-cut tech glasses." },
          { name: "Aviator Shades", cost: "Rs.2499", icon: "🕶️", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400", description: "Classic metal frame aviator shades." },
          { name: "Contact Lenses", cost: "Rs.800", icon: "👁️", image: "https://images.unsplash.com/photo-1563203405-f3702580556a?w=400", description: "Disposable daily soft contact lenses." },
          { name: "Optical Frame", cost: "Rs.1999", icon: "👓", image: "https://images.unsplash.com/photo-1574258495973-f040dfca5396?w=400", description: "Modern rectangular plastic spectacle frame." },
          { name: "Case & Cleaner", cost: "Rs.199", icon: "🧴", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400", description: "Lens cleaning kit with protective case." }
        ]
      },
      {
        id: '4-4', name: "U.S. Polo Assn.", category: "Fashion", image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80",
        floor: "1st Floor", section: "South block", rating: 4.3, reviews: 210, mapX: 0.4, mapY: 0.6,
        hours: "11:00 AM - 9:30 PM", contact: "040-33112244", directions: "Level 1 beside the escalator.",
        description: "Official brand of the U.S. Polo Association.",
        items: [
          { name: "Polo T-Shirt", cost: "Rs.1499", icon: "👕", image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400", description: "Classic piquê cotton solid polo tee." },
          { name: "Chino Shorts", cost: "Rs.1299", icon: "🩳", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400", description: "Casual summer wear cotton chino shorts." },
          { name: "Knitted Sweater", cost: "Rs.2499", icon: "🧶", image: "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=400", description: "Formal V-neck lightweight knit sweater." },
          { name: "Casual Denim", cost: "Rs.2299", icon: "👖", image: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=400", description: "Standard straight-leg indigo denim jeans." },
          { name: "Logo Cap", cost: "Rs.899", icon: "🧢", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400", description: "Adjustable cotton cap with embroidered logo." }
        ]
      },
      {
        id: '4-5', name: "Shoppers Stop", category: "Fashion", image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=800&q=80",
        floor: "Ground-2nd Floor", section: "Main Area", rating: 4.4, reviews: 450, mapX: 0.5, mapY: 0.5,
        hours: "11:00 AM - 10:00 PM", contact: "1800-SS-SHOP", directions: "Spans three floors main atrium block.",
        description: "India's premier fashion and beauty destination.",
        items: [
          { name: "Formal Jacket", cost: "Rs.4999", icon: "🧥", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400", description: "Classic wool-blend formal winter jacket." },
          { name: "Evening Gown", cost: "Rs.5499", icon: "👗", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400", description: "Luxury silk evening wear party gown." },
          { name: "Leather Wallet", cost: "Rs.1299", icon: "👛", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400", description: "Bifold genuine leather slim wallet." },
          { name: "Oxford Shoes", cost: "Rs.3999", icon: "👞", image: "https://images.unsplash.com/photo-1533274291024-4206fb7143e1?w=400", description: "Hand-crafted premium leather oxfords." },
          { name: "Lipstick Set", cost: "Rs.1499", icon: "💄", image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400", description: "Collection of 5 matte shades gift set." }
        ]
      }
    ]
  },
  {
    id: '5',
    name: "IKEA Hyderabad",
    address: "HITEC City, Hyderabad, Telangana 500081",
    location: "HITEC City, Hyderabad",
    coordinates: { lat: 17.4375, lng: 78.3734 },
    rating: 4.7,
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/IKEA_Hyderabad.jpg",
    description: "IKEA Hyderabad is a massive furniture and home decor destination. Explore beautifully designed room sets and enjoy the famous Swedish restaurant.",
    tagline: "Innovative Home Solutions",
    highlights: ["Swedish Kitchen", "Furniture Showroom", "Sustainability Hub"],
    offers: [{ id: 'off5', title: 'Swedish Food Festival', brand: 'IKEA Food', description: 'Meatballs at Rs.99 only', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500' }],
    stalls: [
      {
        id: '5-1', name: "IKEA Restaurant", category: "Food", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
        floor: "1st Floor", section: "Restaurant Area", rating: 4.6, reviews: 500, mapX: 0.7, mapY: 0.6,
        hours: "10:00 AM - 9:00 PM", contact: "1800-IKEA-HELP", directions: "Follow the arrows to the south side.",
        description: "Swedish delicacies and local favorites.",
        items: [
          { name: "Swedish Meatballs", cost: "Rs.199", icon: "🧆", image: "https://www.ikea.com/global/assets/range-visuals/food/meatballs.jpg?imwidth=500", description: "Classic meatballs with gravy and lingonberry jam." },
          { name: "Salmon Fillet", cost: "Rs.399", icon: "🐟", image: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=400", description: "Grilled salmon with vegetable medley." },
          { name: "Veggie Balls", cost: "Rs.149", icon: "🧆", image: "https://images.unsplash.com/photo-1547496502-affa22d38842?w=400", description: "Healthy plant-based chunks with curry sauce." },
          { name: "Cinnamon Roll", cost: "Rs.49", icon: "🥐", image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=400", description: "Freshly baked warm sweet cinnamon roll." },
          { name: "Cold Drink", cost: "Rs.79", icon: "🥤", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400", description: "Unlimited refill fountain soda." }
        ]
      },
      {
        id: '5-2', name: "Living Room", category: "Decor", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
        floor: "Ground Floor", section: "Showroom", rating: 4.8, reviews: 420, mapX: 0.2, mapY: 0.3,
        hours: "10:00 AM - 10:00 PM", contact: "1800-IKEA-HELP", directions: "First section of the showroom path.",
        description: "Inspiration for your modern living space.",
        items: [
          { name: "Ektorp Sofa", cost: "Rs.24999", icon: "🛋️", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400", description: "Comfortable 3-seater sofa with removable covers." },
          { name: "Lack Coffee Table", cost: "Rs.999", icon: "🪑", image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=400", description: "Simple minimalist white coffee table." },
          { name: "Floor Lamp", cost: "Rs.1499", icon: "💡", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400", description: "Modern arc lamp with paper shade." },
          { name: "Cotton Rug", cost: "Rs.2999", icon: "🧶", image: "https://images.unsplash.com/photo-1534349735244-269558252d77?w=400", description: "Handwoven large geometric pattern rug." },
          { name: "Wall Clock", cost: "Rs.599", icon: "🕒", image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400", description: "Minimalist silent sweep movement clock." }
        ]
      },
      {
        id: '5-3', name: "Bedroom", category: "Decor", image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=800&q=80",
        floor: "Ground Floor", section: "Showroom", rating: 4.7, reviews: 380, mapX: 0.4, mapY: 0.2,
        hours: "10:00 AM - 10:00 PM", contact: "1800-IKEA-HELP", directions: "Follow path after Living Room.",
        description: "Better sleep and storage solutions for you.",
        items: [
          { name: "Malm Bed Frame", cost: "Rs.15999", icon: "🛏️", image: "https://images.unsplash.com/photo-1505693413172-27af8f504494?w=400", description: "Queen size bed frame with high headboard." },
          { name: "Pocket Mattress", cost: "Rs.12999", icon: "💤", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400", description: "Firm support pocket sprung mattress." },
          { name: "Nightstand", cost: "Rs.2499", icon: "🗄️", image: "https://images.unsplash.com/photo-1532372320572-cda25653d26d?w=400", description: "Smooth running drawer bedside table." },
          { name: "Duvet Set", cost: "Rs.1999", icon: "🛏️", image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400", description: "Soft cotton single duvet and pillowcase." },
          { name: "Wardrobe", cost: "Rs.18999", icon: "🚪", image: "https://images.unsplash.com/photo-1616046229478-9901c5196a40?w=400", description: "3-door wardrobe with adjustable shelves." }
        ]
      },
      {
        id: '5-4', name: "Home Office", category: "Decor", image: "https://images.unsplash.com/photo-1593642532400-2682810df593?auto=format&fit=crop&w=800&q=80",
        floor: "Ground Floor", section: "Showroom", rating: 4.5, reviews: 260, mapX: 0.6, mapY: 0.4,
        hours: "10:00 AM - 10:00 PM", contact: "1800-IKEA-HELP", directions: "Near the children's section.",
        description: "Productivity meets ergonomic design.",
        items: [
          { name: "Alex Desk", cost: "Rs.8999", icon: "🖥️", image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=400", description: "Modern desk with built-in cable management." },
          { name: "Swivel Chair", cost: "Rs.4999", icon: "🪑", image: "https://images.unsplash.com/photo-1580480055273-228ff5988ef8?w=400", description: "Adjustable height ergonomic mesh chair." },
          { name: "LED Work Lamp", cost: "Rs.1299", icon: "💡", image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=400", description: "Flexible arm desk lamp with dimmable LED." },
          { name: "Laptop Stand", cost: "Rs.799", icon: "💻", image: "https://images.unsplash.com/photo-1616423641454-e9cc72778848?w=400", description: "Ergonomic tilted metal laptop support." },
          { name: "Storage Box", cost: "Rs.399", icon: "📦", image: "https://images.unsplash.com/photo-1596704017254-9b12106d208c?w=400", description: "Large fabric basket for office supplies." }
        ]
      },
      {
        id: '5-5', name: "Kitchen", category: "Decor", image: "https://images.unsplash.com/photo-1556911220-ebd5f7d65978?w=800",
        floor: "Ground Floor", section: "Showroom", rating: 4.6, reviews: 310, mapX: 0.8, mapY: 0.5,
        hours: "10:00 AM - 10:00 PM", contact: "1800-IKEA-HELP", directions: "Last section before the warehouse.",
        description: "Professional grade cookware and kitchen sets.",
        items: [
          { name: "Cookware Set", cost: "Rs.3999", icon: "🍳", image: "https://images.unsplash.com/photo-1584990344616-1f953cf39f91?q=80&w=400", description: "5-piece stainless steel pot and pan set." },
          { name: "Glass Jar", cost: "Rs.149", icon: "🏺", image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=400", description: "Airtight seal glass food storage jar." },
          { name: "Knife Block", cost: "Rs.1999", icon: "🔪", image: "https://images.unsplash.com/photo-1614362984534-192e22c7a76e?q=80&w=400", description: "High-carbon steel 3-piece knife set." },
          { name: "Dinner Plate", cost: "Rs.249", icon: "🍽️", image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?q=80&w=400", description: "White tempered glass durable dinner plate." },
          { name: "Kitchen Towel", cost: "Rs.399", icon: "🧤", image: "https://images.unsplash.com/photo-1594142465967-58133b704045?q=80&w=400", description: "Absorbent 2-pack cotton kitchen towels." }
        ]
      }
    ]
  },
  {
    id: '6',
    name: "Inorbit Mall",
    address: "Madhapur, Hyderabad, Telangana 500081",
    location: "Madhapur, Hyderabad",
    coordinates: { lat: 17.4357, lng: 78.3846 },
    rating: 4.4,
    image: "http://andhra.mallsmarket.com/sites/default/files/photos/malls/InorbitMall-Cyberabad-1.jpg",
    description: "Inorbit Mall in Madhapur is known for its scenic views and high-end retail options.",
    tagline: "Retail Therapy with a View",
    highlights: ["Lakeside Food Court", "High-end Brands", "Kids Fun Zone"],
    offers: [],
    stalls: [
      {
        id: '6-1', name: "H&M", category: "Fashion", image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=800&q=80",
        floor: "Ground Floor", section: "Main Area", rating: 4.5, reviews: 320, mapX: 0.1, mapY: 0.2,
        hours: "11:00 AM - 10:00 PM", contact: "1800-HM-INDIA", directions: "Ground floor main hallway.",
        description: "Trend-forward fashion at unbeatable prices.",
        items: [
          { name: "Hooded Jacket", cost: "Rs.2299", icon: "🧥", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400", description: "Water-resistant light hooded jacket." },
          { name: "Cargo Pants", cost: "Rs.1999", icon: "👖", image: "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?w=400", description: "Multi-pocket cotton twill cargo pants." },
          { name: "V-neck Tee", cost: "Rs.699", icon: "👕", image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400", description: "Soft essential V-neck daily tee." },
          { name: "Canvas Shopper", cost: "Rs.499", icon: "👜", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=400", description: "Durable cotton canvas reusable shopper." },
          { name: "Sun Hat", cost: "Rs.899", icon: "🧢", image: "https://images.unsplash.com/photo-1576828831022-ae41d43e18ad?w=400", description: "Wide-brim straw hat for summer outings." }
        ]
      },
      {
        id: '6-2', name: "Hamleys", category: "Gifts", image: "https://images.unsplash.com/photo-1558877385-81a1c7e67d72?auto=format&fit=crop&w=800&q=80",
        floor: "2nd Floor", section: "Kids Zone", rating: 4.7, reviews: 180, mapX: 0.5, mapY: 0.4,
        hours: "11:00 AM - 9:30 PM", contact: "040-33001122", directions: "2nd floor near the play area.",
        description: "The world's finest toy shop experience.",
        items: [
          { name: "LEGO Star Wars", cost: "Rs.3599", icon: "🧱", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400", description: "Millennium Falcon LEGO build set." },
          { name: "Hamleys Bear", cost: "Rs.1299", icon: "🧸", image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=400", description: "Original signature Hamleys teddy bear." },
          { name: "Remote Car", cost: "Rs.1999", icon: "🏎️", image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=400", description: "High-speed 1:16 scale radio control car." },
          { name: "Magic Set", cost: "Rs.999", icon: "🪄", image: "https://images.unsplash.com/photo-1513201099715-b0033d870094?w=400", description: "Beginner 50-trick magic kit with props." },
          { name: "Doll House", cost: "Rs.4599", icon: "🏘️", image: "https://images.unsplash.com/photo-1560343776-97e7d202ff0e?w=400", description: "3-story wooden large doll house." }
        ]
      },
      {
        id: '6-3', name: "Forever 21", category: "Fashion", image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=800&q=80",
        floor: "1st Floor", section: "Fashion hub", rating: 4.2, reviews: 240, mapX: 0.3, mapY: 0.5,
        hours: "11:00 AM - 10:00 PM", contact: "040-33224411", directions: "Level 1 fashion block corner.",
        description: "Youthful and trendy fashion apparel.",
        items: [
          { name: "Crop Top", cost: "Rs.899", icon: "👚", image: "https://images.unsplash.com/photo-1513094735237-8f2714a57c13?w=400", description: "Ribbed knit trendy short crop top." },
          { name: "High-Waist Shorts", cost: "Rs.1299", icon: "🩳", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400", description: "Distressed denim high-waist summer shorts." },
          { name: "Sequin Dress", cost: "Rs.2999", icon: "👗", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400", description: "Sparkly party wear mini evening dress." },
          { name: "Hoop Earrings", cost: "Rs.399", icon: "👂", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400", description: "Gold-plated stylish oversized hoops." },
          { name: "Combat Boots", cost: "Rs.2499", icon: "👞", image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=400", description: "Tough faux leather lace-up combat boots." }
        ]
      },
      {
        id: '6-4', name: "Skechers", category: "Sports", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
        floor: "1st Floor", section: "Sports Zone", rating: 4.4, reviews: 150, mapX: 0.7, mapY: 0.2,
        hours: "11:00 AM - 9:30 PM", contact: "040-44112233", directions: "Level 1 sports zone block.",
        description: "Comfort technology for walking and sports.",
        items: [
          { name: "Go Walk 6", cost: "Rs.5999", icon: "👟", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=400", description: "Lightweight hyper-pillar cushion walking shoes." },
          { name: "Max Cushion Run", cost: "Rs.8999", icon: "👟", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", description: "High-rebound running shoes with mesh upper." },
          { name: "Arch Fit Slides", cost: "Rs.2999", icon: "🩴", image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400", description: "Podiatrist-certified arch support comfort slides." },
          { name: "Energy Tee", cost: "Rs.1299", icon: "👕", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", description: "Moisture-wicking athletic training t-shirt." },
          { name: "Gym Sack", cost: "Rs.799", icon: "👜", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400", description: "Drawstring bag with front zip pocket." }
        ]
      },
      {
        id: '6-5', name: "Chili's Grill", category: "Food", image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80",
        floor: "3rd Floor", section: "Restaurant Row", rating: 4.5, reviews: 310, mapX: 0.85, mapY: 0.8,
        hours: "12:00 PM - 11:00 PM", contact: "040-11223366", directions: "Top floor towards the lakeside view.",
        description: "Fresh Tex-Mex and American favorites.",
        items: [
          { name: "Oldtimer Burger", cost: "Rs.499", icon: "🍔", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", description: "Classic burger with mustard and pickles." },
          { name: "Cajun Pasta", cost: "Rs.549", icon: "🍝", image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400", description: "Penne pasta in spicy alfredo sauce." },
          { name: "Veggie Fajitas", cost: "Rs.649", icon: "🥘", image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400", description: "Sizzling vegetables served with tortillas." },
          { name: "Molten Cake", cost: "Rs.399", icon: "🍰", image: "https://images.unsplash.com/photo-1585238774418-2391fbc30f59?w=400", description: "Chocolate cake with warm molten center." },
          { name: "Classic Lemonade", cost: "Rs.199", icon: "🥤", image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400", description: "Refreshing hand-shaken fresh lemonade." }
        ]
      }
    ]
  },
  {
    id: '7',
    name: "City Center Mall",
    address: "Banjara Hills, Hyderabad, Telangana 500034",
    location: "Banjara Hills, Hyderabad",
    coordinates: { lat: 17.4144, lng: 78.4485 },
    rating: 4.2,
    image: "https://www.visitaqatar.com/wp-content/uploads/2019/09/city-centre-doha-centro-comercial.jpg",
    description: "City Center Mall in Banjara Hills is a boutique shopping experience, offering premium brands and fine dining in the heart of Hyderabad.",
    tagline: "Luxury Boutique Shopping",
    highlights: ["Designer Labels", "Fine Dining", "Exclusive Ambiance"],
    offers: [],
    stalls: [
      {
        id: '7-1', name: "Max Fashion", category: "Fashion", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
        floor: "Ground Floor", section: "Main Area", rating: 4.1, reviews: 290, mapX: 0.2, mapY: 0.3,
        hours: "11:00 AM - 9:30 PM", contact: "040-55661122", directions: "Ground floor near north entrance.",
        description: "Latest fashion for all at great prices.",
        items: [
          { name: "Patterned Dress", cost: "Rs.799", icon: "👗", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400", description: "Soft cotton dress with floral print." },
          { name: "Printed Tee", cost: "Rs.499", icon: "👕", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", description: "Graphic print soft cotton t-shirt." },
          { name: "Denim Shorts", cost: "Rs.899", icon: "🩳", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400", description: "Classic washed denim summer shorts." },
          { name: "Kids Set", cost: "Rs.699", icon: "🧒", image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=400", description: "Mix and match outfit set for kids." },
          { name: "Canvas Belt", cost: "Rs.299", icon: "🎗️", image: "https://images.unsplash.com/photo-1624222247344-550fb8b77609?w=400", description: "Adjustable daily wear canvas belt." }
        ]
      },
      {
        id: '7-2', name: "Pizza Hut", category: "Food", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
        floor: "3rd Floor", section: "Food Court", rating: 4.2, reviews: 210, mapX: 0.6, mapY: 0.8,
        hours: "11:00 AM - 11:00 PM", contact: "040-22113344", directions: "Food court level center block.",
        description: "Signature pan pizzas and delicious sides.",
        items: [
          { name: "Margherita Pan", cost: "Rs.299", icon: "🍕", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400", description: "Classic cheese with signature crust." },
          { name: "Veggie Supreme", cost: "Rs.449", icon: "🍕", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400", description: "Loaded with fresh exotic vegetables." },
          { name: "Garlic Bread", cost: "Rs.129", icon: "🍞", image: "https://images.unsplash.com/photo-1573140401552-3fab0b24306f?w=400", description: "Toasted bread with garlic herb butter." },
          { name: "Potato Wedges", cost: "Rs.99", icon: "🍟", image: "https://images.unsplash.com/photo-1573082833025-f89a05dfdb13?w=400", description: "Oven-baked seasoned giant wedges." },
          { name: "Choco Mousse", cost: "Rs.149", icon: "🍰", image: "https://images.unsplash.com/photo-1582231367218-101ec4f8a274?w=400", description: "Dark chocolate creamy light mousse." }
        ]
      },
      {
        id: '7-3', name: "Miniso", category: "Gifts", image: "https://images.unsplash.com/photo-1534452203294-19c8f993d014?w=800",
        floor: "2nd Floor", section: "Life sector", rating: 4.4, reviews: 160, mapX: 0.5, mapY: 0.4,
        hours: "11:00 AM - 10:00 PM", contact: "040-33445588", directions: "Level 2 opposite the cinema.",
        description: "Japanese-inspired lifestyle gift store.",
        items: [
          { name: "Neck Pillow", cost: "Rs.499", icon: "🛌", image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400", description: "Soft memory foam travel neck pillow." },
          { name: "Power Bank", cost: "Rs.899", icon: "🔋", image: "https://images.unsplash.com/photo-1563203405-f3702580556a?w=400", description: "10000mAh slim portable charger." },
          { name: "Face Towel Set", cost: "Rs.299", icon: "🚿", image: "https://images.unsplash.com/photo-1594142465967-58133b704045?w=400", description: "3-pack ultra-soft microfibre towels." },
          { name: "Scented Diffuser", cost: "Rs.599", icon: "🎍", image: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=400", description: "Reed diffuser with jasmine essential oil." },
          { name: "Notebook Set", cost: "Rs.399", icon: "📓", image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400", description: "Designer hardbound aesthetic notebooks." }
        ]
      },
      {
        id: '7-4', name: "Levi's", category: "Fashion", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
        floor: "1st Floor", section: "Denim Block", rating: 4.5, reviews: 180, mapX: 0.4, mapY: 0.6,
        hours: "11:00 AM - 9:30 PM", contact: "040-44551100", directions: "Level 1 midway the central aisle.",
        description: "The world's original denim brand.",
        items: [
          { name: "501 Original", cost: "Rs.3999", icon: "👖", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400", description: "Iconic straight leg button fly jeans." },
          { name: "Trucker Jacket", cost: "Rs.4599", icon: "🧥", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400", description: "Classic original denim trucker jacket." },
          { name: "Batwing Tee", cost: "Rs.1299", icon: "👕", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", description: "Soft cotton tee with classic logo." },
          { name: "Slim Taper", cost: "Rs.3499", icon: "👖", image: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=400", description: "Modern fit 512 taper denim jeans." },
          { name: "Leather Belt", cost: "Rs.1599", icon: "🎗️", image: "https://images.unsplash.com/photo-1624222247344-550fb8b77609?w=400", description: "Heavy-duty full grain leather belt." }
        ]
      },
      {
        id: '7-5', name: "Crossword", category: "Gifts", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80",
        floor: "2nd Floor", section: "North Wing", rating: 4.6, reviews: 120, mapX: 0.8, mapY: 0.2,
        hours: "11:00 AM - 10:00 PM", contact: "040-11002233", directions: "Level 2 quiet corner north.",
        description: "India's lifestyle bookstore and more.",
        items: [
          { name: "Fiction Novel", cost: "Rs.499", icon: "📖", image: "https://images.unsplash.com/photo-1543004223-24204627708c?w=400", description: "Bestselling hardbound fiction title." },
          { name: "Board Game", cost: "Rs.1999", icon: "🎲", image: "https://images.unsplash.com/photo-1511149755277-ed773bc6470a?w=400", description: "Strategy board game for the family." },
          { name: "Designer Pen", cost: "Rs.799", icon: "🖋️", image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400", description: "Premium rollerball writer for gifting." },
          { name: "Art Kit", cost: "Rs.1299", icon: "🎨", image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400", description: "Professional 24-shade watercolor set." },
          { name: "Diary 2024", cost: "Rs.699", icon: "📔", image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400", description: "Leatherette soft cover daily journal." }
        ]
      }
    ]
  },
  {
    id: '8',
    name: "Sarath City Capital Mall",
    address: "Gachibowli - Miyapur Rd, Hyderabad, Telangana 500084",
    location: "Kondapur, Hyderabad",
    coordinates: { lat: 17.4623, lng: 78.3674 },
    rating: 4.8,
    image: "https://www.olx.in/blog/wp-content/uploads/2025/03/Sarath-City-Capital-Mall-Hyderabad.jpg",
    description: "Sarath City Capital Mall is one of the largest malls in India, boasting over 400 stores, a massive food court, and top-tier entertainment options.",
    tagline: "India's Mega Shopping Planet",
    highlights: ["400+ Stores", "PVR Superplex", "Massive Food Court"],
    offers: [{ id: 'off6', title: 'Mega Sale', brand: 'Reliance Digital', description: 'Exchange electronics', image: 'https://images.unsplash.com/photo-1550009158-9ebf6917f9eb?w=500' }],
    stalls: [
      {
        id: '8-1', name: "Marks & Spencer", category: "Fashion", image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=800&q=80",
        floor: "Ground Floor", section: "Main Area", rating: 4.6, reviews: 320, mapX: 0.15, mapY: 0.3,
        hours: "11:00 AM - 10:00 PM", contact: "040-11223399", directions: "Ground floor premium fashion hall.",
        description: "British values and contemporary style.",
        items: [
          { name: "Linen Shirt", cost: "Rs.2499", icon: "👔", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400", description: "Breathable pure linen slim shirt." },
          { name: "Cotton Trousers", cost: "Rs.2999", icon: "👖", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400", description: "Flat-front regular fit smart trousers." },
          { name: "Floral Top", cost: "Rs.1999", icon: "👚", image: "https://images.unsplash.com/photo-1551163943-3f6a29e39bb7?w=400", description: "Designer floral print summer top." },
          { name: "Soft Scarf", cost: "Rs.899", icon: "🧣", image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400", description: "Lightweight patterned modal neck scarf." },
          { name: "Leather Loafers", cost: "Rs.3999", icon: "👞", image: "https://images.unsplash.com/photo-1533274291024-4206fb7143e1?w=400", description: "Premium soft-sole formal loafers." }
        ]
      },
      {
        id: '8-2', name: "Decathlon", category: "Sports", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
        floor: "Lower Ground", section: "Sports Hub", rating: 4.7, reviews: 850, mapX: 0.5, mapY: 0.8,
        hours: "10:00 AM - 10:00 PM", contact: "040-55667700", directions: "Lower ground floor sports block.",
        description: "Sports equipment and apparel for everyone.",
        items: [
          { name: "Hiking Bag", cost: "Rs.1999", icon: "🎒", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", description: "20L nature hiking mountain backpack." },
          { name: "Quick Dry Tee", cost: "Rs.499", icon: "👕", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", description: "Breathable moisture-wicking training tee." },
          { name: "Yoga Mat", cost: "Rs.799", icon: "🧘", image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400", description: "Non-slip eco-friendly yoga exercise mat." },
          { name: "Badminton Racket", cost: "Rs.1299", icon: "🏸", image: "https://images.unsplash.com/photo-1617083934555-ac7d4fee1f3a?w=400", description: "Lightweight carbon-fiber training racket." },
          { name: "Running Shoes", cost: "Rs.2499", icon: "👟", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", description: "Lightweight cushion running sneakers." }
        ]
      },
      {
        id: '8-3', name: "PVR Superplex", category: "Entertainment", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
        floor: "4th Floor", section: "North Wing", rating: 4.8, reviews: 420, mapX: 0.8, mapY: 0.2,
        hours: "9:00 AM - 2:00 AM", contact: "1800-PVR-CNMA", directions: "Top floor max screen area.",
        description: "Ultra-luxury multiplex with IMAX screens.",
        items: [
          { name: "IMAX Ticket", cost: "Rs.450", icon: "🎫", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400", description: "Full screen IMAX immersive experience." },
          { name: "Large Popcorn", cost: "Rs.320", icon: "🍿", image: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=400", description: "Giant tub of dual-flavor popcorn." },
          { name: "Gourmet Nachos", cost: "Rs.250", icon: "🌮", image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400", description: "Mexican chips with premium avocado dip." },
          { name: "Monster Drink", cost: "Rs.180", icon: "🥤", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400", description: "Extra-large collectible cup beverage." },
          { name: "PVR Snack Box", cost: "Rs.599", icon: "🥡", image: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=400", description: "Popcorn, drink and hot meal box." }
        ]
      },
      {
        id: '8-4', name: "Funcity", category: "Entertainment", image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80",
        floor: "3rd Floor", section: "Fun Zone", rating: 4.6, reviews: 290, mapX: 0.4, mapY: 0.4,
        hours: "11:00 AM - 10:00 PM", contact: "040-55663322", directions: "Level 3 near the food court.",
        description: "Indoor amusement and gaming for kids.",
        items: [
          { name: "Game Card", cost: "Rs.1000", icon: "💳", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400", description: "Prepaid gaming card with bonus play." },
          { name: "VR Experience", cost: "Rs.300", icon: "🕶️", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400", description: "10-minute immersive virtual reality game." },
          { name: "Bowling Game", cost: "Rs.250", icon: "🎳", image: "https://images.unsplash.com/photo-1617083934555-ac7d4fee1f3a?w=400", description: "Single player bowling lane ticket." },
          { name: "Plush Toy Win", cost: "Rs.500", icon: "🧸", image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=400", description: "Claw machine winning prize teddy bear." },
          { name: "Bumper Cars", cost: "Rs.150", icon: "🚗", image: "https://images.unsplash.com/photo-1563203405-f3702580556a?w=400", description: "Single ride bumper car fun ticket." }
        ]
      },
      {
        id: '8-5', name: "Forest Essentials", category: "Gifts", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
        floor: "1st Floor", section: "Luxury Block", rating: 4.7, reviews: 150, mapX: 0.7, mapY: 0.3,
        hours: "11:00 AM - 9:30 PM", contact: "040-66772211", directions: "Level 1 central luxury wing.",
        description: "Luxurious Ayurvedic beauty and wellness.",
        items: [
          { name: "Facial Serum", cost: "Rs.3999", icon: "🧴", image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400", description: "Advanced soundarya serum with 24k gold." },
          { name: "Body Mist", cost: "Rs.1499", icon: "🧴", image: "https://images.unsplash.com/photo-1523293188086-b51292955f2c?w=400", description: "Nargis floral fresh light body mist." },
          { name: "Hand Cream", cost: "Rs.899", icon: "🧴", image: "https://images.unsplash.com/photo-1627931327179-88062961d360?w=400", description: "Healing velvet rose and lemon cream." },
          { name: "Herb Soap Bar", cost: "Rs.499", icon: "🧼", image: "https://images.unsplash.com/photo-1627931327179-88062961d360?w=400", description: "Traditional silk soap with sandalwood oil." },
          { name: "Gift Trunk", cost: "Rs.9999", icon: "📦", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400", description: "Luxury Ayurvedic wellness curated gift trunk." }
        ]
      }
    ]
  }
];

// Fallback logic to ensure all stalls/items have some text
mallsData.forEach(mall => {
  if (mall.stalls) {
    mall.stalls.forEach(stall => {
      if (!stall.hours) stall.hours = "10:00 AM - 10:00 PM";
      if (!stall.contact) stall.contact = "+91 40-xxxx-xxxx";
      if (!stall.directions) stall.directions = "Located on " + stall.floor;
      if (stall.items) {
        stall.items.forEach(item => {
          if (!item.description) item.description = "Quality product available at " + stall.name;
        })
      }
    })
  }
});

module.exports = mallsData;
