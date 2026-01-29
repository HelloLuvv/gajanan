import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax effect simulation */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          className="w-full h-full bg-[url('https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-accent font-medium tracking-[0.3em] uppercase mb-4"
        >
          Fine Dining Experience
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-serif font-bold text-secondary mb-8 leading-tight"
        >
          The Art of <br />
          <span className="italic text-accent">Gastronomy</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <motion.a
            href="#menu"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-accent text-primary rounded-full font-bold uppercase tracking-wider transition-shadow hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          >
            View Menu
          </motion.a>
          <motion.a
            href="https://www.google.com/viewer/chooseprovider?mid=/g/11vqct9d4_&g2lbs=AIBNGdVJBBLdF8-_hLv27jPyFPa7aF_DxkxIGAg-J-c2v10wt0XGpJOMQyXH10bs5vwiJct9LG1uJ6KfAnVwgF_nr192wSEVd6kFSxseEzwyhIFzJszd--Y%3D&hl=en-IN&gl=in&fo_m=MfohQo559jFvMUOzJVpjPL1YMfZ3bInYwBDuMfaXTPp5KXh-&utm_source=tactile&gei=VEp7aZjWFfXF4-EPxt2xoAU&ei=VEp7aZjWFfXF4-EPxt2xoAU&fo_s=OA&opi=79508299&orderType=1&ebb=1&cs=0&foub=mcpp"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-secondary text-secondary rounded-full font-bold uppercase tracking-wider hover:bg-secondary hover:text-primary transition-all"
          >
            Order Online
          </motion.a>
        </motion.div>
      </div>

      {/* Floating food elements (Decorative) */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-1/4 right-[10%] hidden lg:block"
      >
        <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=300" alt="Food" className="w-32 h-32 rounded-full border-4 border-accent object-cover shadow-2xl" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute bottom-1/4 left-[10%] hidden lg:block"
      >
        <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=300" alt="Food" className="w-40 h-40 rounded-full border-4 border-accent object-cover shadow-2xl" />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-secondary/50 text-xs uppercase tracking-widest mb-2">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
