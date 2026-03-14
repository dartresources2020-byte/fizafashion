import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Star, Quote } from "lucide-react";
import { useState, useEffect } from "react";

const testimonials = [
  { name: "Rahul S.", text: "Amazing hair patch fitting! Looks completely natural. Rajat is truly a master at his craft. Highly recommended!", rating: 5 },
  { name: "Amit K.", text: "Best hair transformation I've ever had. The curly hair styling was perfect. Will definitely come back!", rating: 5 },
  { name: "Vikash M.", text: "Professional service and great results. My hair patch looks so real, nobody can tell the difference!", rating: 5 },
  { name: "Sanjay P.", text: "Excellent grooming services. The facial was relaxing and my skin feels amazing. Top quality products used.", rating: 5 },
  { name: "Pradeep R.", text: "Fiza Fashion Parlour changed my life. The hair transformation gave me back my confidence. Thank you Rajat!", rating: 5 },
];

const TestimonialsSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % testimonials.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-secondary">
      <div ref={ref} className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className={`font-body text-sm tracking-[0.2em] uppercase text-primary mb-4 transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
            Testimonials
          </p>
          <h2 className={`font-display text-3xl md:text-5xl font-bold text-secondary-foreground transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            Client <span className="text-primary italic">Reviews</span>
          </h2>
        </div>

        <div className="max-w-2xl mx-auto text-center">
          <Quote className="w-10 h-10 text-primary/30 mx-auto mb-6" />
          <div className="relative h-40 flex items-center justify-center">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-500 ${
                  i === current ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                }`}
              >
                <p className="font-body text-base md:text-lg text-secondary-foreground/90 italic leading-relaxed mb-4">
                  "{t.text}"
                </p>
                <div className="flex gap-1 mb-2">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="font-body text-sm font-semibold text-primary">{t.name}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? "bg-primary w-8" : "bg-secondary-foreground/20 hover:bg-primary/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
