import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu as MenuIcon, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-primary/95 backdrop-blur-sm py-4 shadow-xl' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-serif font-bold text-accent"
        >
          GAJANAND FAST FOOD & RESTAURANT
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-secondary hover:text-accent transition-colors font-medium text-sm tracking-widest uppercase"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a
            href="https://www.google.com/viewer/chooseprovider?mid=/g/11vqct9d4_&g2lbs=AIBNGdVJBBLdF8-_hLv27jPyFPa7aF_DxkxIGAg-J-c2v10wt0XGpJOMQyXH10bs5vwiJct9LG1uJ6KfAnVwgF_nr192wSEVd6kFSxseEzwyhIFzJszd--Y%3D&hl=en-IN&gl=in&fo_m=MfohQo559jFvMUOzJVpjPL1YMfZ3bInYwBDuMfaXTPp5KXh-&utm_source=tactile&gei=VEp7aZjWFfXF4-EPxt2xoAU&ei=VEp7aZjWFfXF4-EPxt2xoAU&fo_s=OA&opi=79508299&orderType=1&ebb=1&cs=0&foub=mcpp"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-accent text-primary px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider"
          >
            Order Online
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-secondary"
          >
            {isMobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={false}
        animate={{ height: isMobileMenuOpen ? 'auto' : 0 }}
        className="md:hidden bg-primary overflow-hidden"
      >
        <div className="flex flex-col items-center py-8 gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-secondary hover:text-accent transition-colors text-lg uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://www.google.com/viewer/chooseprovider?mid=/g/11vqct9d4_&g2lbs=AIBNGdVJBBLdF8-_hLv27jPyFPa7aF_DxkxIGAg-J-c2v10wt0XGpJOMQyXH10bs5vwiJct9LG1uJ6KfAnVwgF_nr192wSEVd6kFSxseEzwyhIFzJszd--Y%3D&hl=en-IN&gl=in&fo_m=MfohQo559jFvMUOzJVpjPL1YMfZ3bInYwBDuMfaXTPp5KXh-&utm_source=tactile&gei=VEp7aZjWFfXF4-EPxt2xoAU&ei=VEp7aZjWFfXF4-EPxt2xoAU&fo_s=OA&opi=79508299&orderType=1&ebb=1&cs=0&foub=mcpp"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-primary px-8 py-3 rounded-full font-bold uppercase tracking-wider"
          >
            Order Online
          </a>
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;
