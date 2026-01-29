import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black py-20 px-6 border-t border-secondary/5">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="text-3xl font-serif font-bold text-accent mb-8">GAJANAND FAST FOOD & RESTAURANT</div>
        
        <div className="flex gap-8 mb-12">
          <a href="#" className="text-secondary/60 hover:text-accent transition-colors">
            <Instagram size={24} />
          </a>
          <a href="#" className="text-secondary/60 hover:text-accent transition-colors">
            <Facebook size={24} />
          </a>
          <a href="#" className="text-secondary/60 hover:text-accent transition-colors">
            <Twitter size={24} />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-sm uppercase tracking-widest text-secondary/40 font-bold mb-16">
          <a href="https://www.google.com/viewer/chooseprovider?mid=/g/11vqct9d4_&g2lbs=AIBNGdVJBBLdF8-_hLv27jPyFPa7aF_DxkxIGAg-J-c2v10wt0XGpJOMQyXH10bs5vwiJct9LG1uJ6KfAnVwgF_nr192wSEVd6kFSxseEzwyhIFzJszd--Y%3D&hl=en-IN&gl=in&fo_m=MfohQo559jFvMUOzJVpjPL1YMfZ3bInYwBDuMfaXTPp5KXh-&utm_source=tactile&gei=VEp7aZjWFfXF4-EPxt2xoAU&ei=VEp7aZjWFfXF4-EPxt2xoAU&fo_s=OA&opi=79508299&orderType=1&ebb=1&cs=0&foub=mcpp" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">Order Online</a>
          <a href="#" className="hover:text-secondary transition-colors">Gift Cards</a>
          <a href="#" className="hover:text-secondary transition-colors">Careers</a>
          <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
        </div>

        <div className="w-full max-w-md mb-16">
          <h4 className="text-secondary mb-4 font-serif italic">Join our newsletter for exclusive events</h4>
          <div className="flex gap-2">
            <input 
              type="email" 
              className="flex-grow bg-primary/50 border border-secondary/10 rounded-full px-6 py-3 text-secondary outline-none focus:border-accent" 
              placeholder="Your Email Address"
            />
            <button className="bg-accent text-primary px-8 py-3 rounded-full font-bold uppercase tracking-wider text-xs whitespace-nowrap">
              Sign Up
            </button>
          </div>
        </div>

        <p className="text-secondary/20 text-xs uppercase tracking-[0.5em]">
          &copy; 2026 Gajanand Fast Food & Restaurant. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
