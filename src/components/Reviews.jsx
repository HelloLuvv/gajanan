import { Star } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: "Hardik Patel",
    text: "Best place in Gandhinagar for a quick bite. Their Gajanand Special Pizza is a must-try!",
    rating: 5
  },
  {
    id: 2,
    name: "Sneha Reddy",
    text: "Excellent service and the food quality is consistent. Love their North Indian thali.",
    rating: 5
  },
  {
    id: 3,
    name: "Ankit Sharma",
    text: "The South Indian options are surprisingly good. Very hygienic and well-maintained restaurant.",
    rating: 5
  },
  {
    id: 4,
    name: "Priya Mehta",
    text: "Gajanand Fast Food & Restaurant never disappoints. The seasonal menu is always a delightful surprise.",
    rating: 5
  },
  {
    id: 5,
    name: "Vikram Shah",
    text: "Great value for money. Perfect spot for family dinners in Sector 6 Gandhinagar.",
    rating: 5
  }
];

const Reviews = () => {
  return (
    <section className="py-24 bg-primary overflow-hidden border-y border-secondary/5">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <p className="text-accent font-medium tracking-widest uppercase mb-4">Testimonials</p>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary">Voices of Excellence</h2>
      </div>

      <div className="relative flex">
        <div className="flex animate-marquee whitespace-nowrap gap-8 py-4">
          {[...reviews, ...reviews].map((review, index) => (
            <div
              key={`${review.id}-${index}`}
              className="w-[350px] md:w-[450px] flex-shrink-0 bg-secondary/5 p-8 rounded-2xl border border-secondary/10 hover:border-accent/30 transition-all group"
            >
              <div className="flex gap-1 mb-4 text-accent">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-secondary/80 text-lg italic mb-6 leading-relaxed whitespace-normal">
                &quot;{review.text}&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-secondary font-bold">{review.name}</h4>
                  <p className="text-secondary/40 text-xs uppercase tracking-widest">Verified Guest</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
