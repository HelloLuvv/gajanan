import { motion } from 'framer-motion';
import { Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-primary">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-accent font-medium tracking-widest uppercase mb-4">Contact Us</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-8">Get In Touch</h2>
          
          <div className="space-y-8 mt-12">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="text-secondary font-bold text-lg mb-1">Address</h4>
                <p className="text-secondary/60">Plot 182, Near Sarba Petroleum, Vavol-uvarsad Road, Sector 6, Gandhinagar, Gujarat 382422</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="text-secondary font-bold text-lg mb-1">Phone</h4>
                <p className="text-secondary/60">+91 92654 96644</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="text-secondary font-bold text-lg mb-1">Opening Hours</h4>
                <p className="text-secondary/60">Mon - Sun: 11:00 - 15:00, 19:00 - 23:00</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-secondary/5 p-8 md:p-12 rounded-3xl border border-secondary/10"
        >
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-secondary/40 font-bold">Name</label>
                <input type="text" className="w-full bg-primary border border-secondary/10 rounded-xl px-4 py-3 text-secondary focus:border-accent outline-none transition-colors" placeholder="Your Name" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-secondary/40 font-bold">Email</label>
                <input type="email" className="w-full bg-primary border border-secondary/10 rounded-xl px-4 py-3 text-secondary focus:border-accent outline-none transition-colors" placeholder="Your Email" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-secondary/40 font-bold">Message</label>
              <textarea rows="4" className="w-full bg-primary border border-secondary/10 rounded-xl px-4 py-3 text-secondary focus:border-accent outline-none transition-colors" placeholder="Your Message"></textarea>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-accent text-primary font-bold uppercase tracking-widest py-4 rounded-xl shadow-lg hover:bg-opacity-90 transition-all"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>

      {/* Map Placeholder */}
      <div className="max-w-7xl mx-auto mt-24 rounded-3xl overflow-hidden h-[400px] border border-secondary/10 shadow-2xl">
        <iframe 
          src="https://www.google.com/maps?q=Plot+182,+Near+Sarba+Petroleum,+Vavol-uvarsad+Road,+Sector+6,+Gandhinagar,+Gujarat+382422&output=embed" 
          width="100%" 
          height="100%" 
          style={{ border: 0, filter: 'grayscale(1) invert(0.9)' }} 
          allowFullScreen="" 
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
};

export default Contact;
