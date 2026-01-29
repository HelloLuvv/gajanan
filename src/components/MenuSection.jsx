import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const menuData = [
  // Pizza
  {
    id: 1,
    name: "Margherita Pizza",
    description: "Simple and delicious with tomato sauce and mozzarella.",
    price: "₹150",
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 2,
    name: "Gajanand Special Pizza",
    description: "Our signature pizza with a secret blend of toppings.",
    price: "₹190",
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=600"
  },

  // North Indian
  {
    id: 3,
    name: "Paneer Butter Masala",
    description: "Creamy tomato based gravy with soft paneer cubes.",
    price: "₹220",
    category: "North Indian",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 4,
    name: "Dal Makhani",
    description: "Slow-cooked black lentils with cream and butter.",
    price: "₹180",
    category: "North Indian",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600"
  },

  // South Indian
  {
    id: 5,
    name: "Masala Dosa",
    description: "Crispy rice crepe filled with spiced potato mash.",
    price: "₹100",
    category: "South Indian",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 6,
    name: "Idli Sambhar",
    description: "Steamed rice cakes served with lentil soup and chutney.",
    price: "₹80",
    category: "South Indian",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600"
  },

  // Chinese
  {
    id: 7,
    name: "Veg Hakka Noodles",
    description: "Stir-fried noodles with crisp vegetables and soy sauce.",
    price: "₹140",
    category: "Chinese",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 8,
    name: "Paneer Chilli",
    description: "Wok-tossed paneer with peppers in spicy soy sauce.",
    price: "₹190",
    category: "Chinese",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&q=80&w=600"
  },

  // Fast Food
  {
    id: 9,
    name: "Cheese Burger",
    description: "Veg patty with a thick slice of melting cheese.",
    price: "₹80",
    category: "Fast Food",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 10,
    name: "Gajanand Special Sandwich",
    description: "Our signature multi-layered special sandwich.",
    price: "₹150",
    category: "Fast Food",
    image: "https://images.unsplash.com/photo-1553909489-cd47e0907d3f?auto=format&fit=crop&q=80&w=600"
  },

  // Biryani
  {
    id: 11,
    name: "Veg Hyderabadi Biryani",
    description: "Fragrant basmati rice cooked with garden vegetables and spices.",
    price: "₹210",
    category: "Biryani",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600"
  },

  // Street Food
  {
    id: 12,
    name: "Pani Puri",
    description: "Crispy puris filled with spiced water and potatoes.",
    price: "₹40",
    category: "Street Food",
    image: "https://images.unsplash.com/photo-1601050633647-81a35d37c3c1?auto=format&fit=crop&q=80&w=600"
  },

  // Shakes
  {
    id: 13,
    name: "Chocolate Shake",
    description: "Rich and creamy chocolate blended to perfection.",
    price: "₹120",
    category: "Shakes",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600"
  }
];

const categories = ["All", "North Indian", "South Indian", "Chinese", "Biryani", "Pizza", "Fast Food", "Street Food", "Shakes"];

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All" 
    ? menuData 
    : menuData.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 px-6 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent font-medium tracking-widest uppercase mb-4"
          >
            Our Menu
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-8"
          >
            Exquisite Selection
          </motion.h2>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-sm uppercase tracking-[0.2em] transition-all relative pb-2 ${
                  activeCategory === cat ? 'text-accent' : 'text-secondary/60 hover:text-secondary'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div
                    layoutId="underline"
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-accent"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -10 }}
                className="group bg-secondary/5 rounded-2xl overflow-hidden border border-secondary/10 hover:border-accent/30 transition-all"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-primary/80 backdrop-blur-md px-4 py-1 rounded-full border border-accent/20">
                    <span className="text-accent font-bold">{item.price}</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-serif font-bold text-secondary mb-2 group-hover:text-accent transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-secondary/60 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
