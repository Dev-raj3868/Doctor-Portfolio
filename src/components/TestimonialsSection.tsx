import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ramesh Kumar",
    location: "Nagarbhavi, Bangalore",
    rating: 5,
    text: "Dr. Majeed Pasha diagnosed my chronic cough that other doctors couldn't figure out. His expertise in pulmonology is exceptional. Highly recommended!",
  },
  {
    name: "Fatima Begum",
    location: "Vijayanagar, Bangalore",
    rating: 5,
    text: "I was suffering from severe asthma attacks. Dr. Pasha's treatment plan has helped me breathe freely again. Thank you for giving me my life back!",
  },
  {
    name: "Suresh Reddy",
    location: "Rajajinagar, Bangalore",
    rating: 5,
    text: "The sleep apnea treatment at Dr. Pasha's clinic has been life-changing. I finally get quality sleep and feel energetic throughout the day.",
  },
  {
    name: "Lakshmi Devi",
    location: "Kengeri, Bangalore",
    rating: 5,
    text: "Very compassionate doctor who takes time to explain everything. My father's COPD is now well-managed thanks to Dr. Majeed Pasha's care.",
  },
  {
    name: "Mohammed Hussain",
    location: "Basaveshwaranagar",
    rating: 5,
    text: "After years of struggling with breathing issues, I finally found the right doctor. Dr. Pasha's thorough approach and expertise are unmatched.",
  },
  {
    name: "Priya Sharma",
    location: "Magadi Road, Bangalore",
    rating: 5,
    text: "Excellent experience at Fortis Nagarbhavi. Dr. Pasha correctly diagnosed my allergic bronchitis and the treatment worked wonderfully.",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">Patient Testimonials</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Hear from our satisfied patients about their experience with Dr. Majeed Pasha
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-6 border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/10" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              
              {/* Text */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-4 italic">
                "{testimonial.text}"
              </p>
              
              {/* Author */}
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-xs text-muted-foreground">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;