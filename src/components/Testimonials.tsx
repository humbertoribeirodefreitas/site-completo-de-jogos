import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Alex Chen',
    avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 5,
    content: 'The USB drive I ordered is amazing. So many games in such a small device! Customer service was great too.',
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    avatar: 'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 5,
    content: 'My PlayStation Classics HDD has revived all my childhood memories. The setup was super easy and everything works perfectly!',
  },
  {
    id: 3,
    name: 'Michael Rodriguez',
    avatar: 'https://images.pexels.com/photos/2380794/pexels-photo-2380794.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 4,
    content: 'Awesome collection on the 4TB drive. Only giving 4 stars because I wish there were more racing games, but overall very satisfied!',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          What Our Customers Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="bg-gray-900 rounded-lg p-6 shadow-lg border border-gray-800 transition-all duration-300 hover:shadow-purple-500/20 hover:border-purple-500/50"
            >
              <div className="flex items-center mb-4">
                <div className="mr-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-white font-medium">{testimonial.name}</h3>
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i}
                        className={`h-4 w-4 ${
                          i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-400">"{testimonial.content}"</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a 
            href="#" 
            className="text-purple-400 hover:text-purple-300 transition-colors font-medium"
          >
            Read More Reviews →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;