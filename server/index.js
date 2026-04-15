const express = require('express');
const { Server } = require('socket.io');
const http = require('http');
const cors = require('cors');

const app = express();
const path = require('path');

app.use(cors());

// Serve optimized production frontend
app.use(express.static(path.join(__dirname, '../dist')));

// Fallback for React Router (if needed)
app.get(/(.*)/, (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const INITIAL_PRODUCTS = [
  {
    id: 'p1',
    name: 'Wireless Noise-Canceling Headphones',
    description: 'Premium headphones with adaptive noise cancellation.',
    basePrice: 299.99,
    currentPrice: 299.99,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p2',
    name: 'Mechanical Keyboard',
    description: 'Tenkeyless layout with tactile switches and RGB backlight.',
    basePrice: 149.50,
    currentPrice: 149.50,
    imageUrl: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p3',
    name: 'Ultra-wide Curved Monitor',
    description: '34-inch display, 144Hz refresh rate, 1ms response time.',
    basePrice: 650.00,
    currentPrice: 650.00,
    imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p4',
    name: 'Ergonomic Office Chair',
    description: 'Breathable mesh back with adjustable lumbar support.',
    basePrice: 210.00,
    currentPrice: 210.00,
    imageUrl: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p5',
    name: 'Professional Smartwatch',
    description: 'Health tracking, ECG app, and always-on retina display.',
    basePrice: 399.00,
    currentPrice: 399.00,
    imageUrl: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p6',
    name: 'High-Performance Laptop',
    description: '16-core processor, 32GB RAM, built for heavy multitasking.',
    basePrice: 1899.99,
    currentPrice: 1899.99,
    imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p7',
    name: 'Wireless Gaming Mouse',
    description: 'Ultra-lightweight design with flawless optical sensor.',
    basePrice: 89.99,
    currentPrice: 89.99,
    imageUrl: 'https://images.unsplash.com/photo-1527814050087-3793815479fa?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p8',
    name: '10-inch Tablet Pro',
    description: 'Stunning display, optimal for both creativity and entertainment.',
    basePrice: 599.00,
    currentPrice: 599.00,
    imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p9',
    name: 'Studio Condenser Microphone',
    description: 'Crystal clear audio capture for podcasting and music production.',
    basePrice: 129.50,
    currentPrice: 129.50,
    imageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p10',
    name: 'Smart Home Hub',
    description: 'Control all your devices with voice commands and automations.',
    basePrice: 149.00,
    currentPrice: 149.00,
    imageUrl: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p11',
    name: 'Portable SSD 2TB',
    description: 'Blazing fast transfer speeds in a compact, rugged shell.',
    basePrice: 229.00,
    currentPrice: 229.00,
    imageUrl: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p12',
    name: '4K Mirrorless Camera',
    description: 'Capture cinematic video and high-resolution photography.',
    basePrice: 1450.00,
    currentPrice: 1450.00,
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p13',
    name: 'Action Camera Hero',
    description: 'Waterproof action camera with hyper-smooth stabilization.',
    basePrice: 350.00,
    currentPrice: 350.00,
    imageUrl: 'https://images.unsplash.com/photo-1564466809058-bf4114d55352?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p14',
    name: 'Smart WiFi Router',
    description: 'Next-gen wireless router for lag-free 4K streaming and gaming.',
    basePrice: 199.99,
    currentPrice: 199.99,
    imageUrl: 'https://images.unsplash.com/photo-1544158428-1ef67c768d6f?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p15',
    name: 'Wireless Charging Pad',
    description: 'Fast wireless charger compatible with all Qi-enabled devices.',
    basePrice: 35.50,
    currentPrice: 35.50,
    imageUrl: 'https://images.unsplash.com/photo-1622445270940-02a8bf3df0b3?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p16',
    name: 'Virtual Reality Headset',
    description: 'Immersive all-in-one VR system for boundary-pushing games.',
    basePrice: 299.00,
    currentPrice: 299.00,
    imageUrl: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p17',
    name: 'Smart Bluetooth Tracker',
    description: 'Easily find your keys, wallet, or backpack using your phone.',
    basePrice: 29.99,
    currentPrice: 29.99,
    imageUrl: 'https://images.unsplash.com/photo-1582214400329-87c2fb81308a?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p18',
    name: 'Drone with 4K Camera',
    description: 'Foldable drone with intelligent flight modes and crisp video.',
    basePrice: 599.00,
    currentPrice: 599.00,
    imageUrl: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p19',
    name: 'Noise-Isolating Earbuds',
    description: 'True wireless earbuds with deep bass and clear call quality.',
    basePrice: 129.00,
    currentPrice: 129.00,
    imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'p20',
    name: 'Smart LED Bulb Set',
    description: 'Color-changing light bulbs that sync with your routine.',
    basePrice: 45.00,
    currentPrice: 45.00,
    imageUrl: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=1000'
  }
];

let products = JSON.parse(JSON.stringify(INITIAL_PRODUCTS));

io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);
  
  // Send current products immediately on connection
  socket.emit('initial_products', products);

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

// Broadcast price updates periodically
setInterval(() => {
  if (io.engine.clientsCount === 0) return; // Don't compute if no one is connected

  // Medium frequency and volume
  const numUpdates = Math.floor(Math.random() * 3) + 2; 
  const updates = [];

  for (let i = 0; i < numUpdates; i++) {
    const productIndex = Math.floor(Math.random() * products.length);
    const product = products[productIndex];
    
    // Accurate micro-volatility
    const variation = (Math.random() * 0.1) - 0.05; 
    let newPrice = product.basePrice + (product.basePrice * variation);
    newPrice = Math.round(newPrice * 100) / 100;
    
    if (newPrice !== product.currentPrice) {
      const oldPrice = product.currentPrice;
      products[productIndex].currentPrice = newPrice;
      
      updates.push({
        id: Math.random().toString(36).substr(2, 9),
        productId: product.id,
        oldPrice: oldPrice,
        newPrice: newPrice,
        timestamp: Date.now()
      });
    }
  }

  if (updates.length > 0) {
    io.emit('price_updates', { updates, products });
  }
}, 2500);

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Live rates WebSocket server running on port ${PORT}`);
});
