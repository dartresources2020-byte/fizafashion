import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Award, Sparkles, Shield, Zap, Heart } from "lucide-react";

const reasons = [
  { icon: Award, title: "Professional Expertise", desc: "Years of experience in advanced hair solutions and styling." },
  { icon: Sparkles, title: "Advanced Hair Solutions", desc: "Latest hair patch technology for natural, undetectable results." },
  { icon: Shield, title: "Premium Products", desc: "Only the finest international products for your hair and skin." },
  { icon: Zap, title: "Modern Techniques", desc: "Cutting-edge methods for transformations that last." },
  { icon: Heart, title: "Customer Satisfaction", desc: "Hundreds of happy clients with life-changing results." },
];

const WhyChooseUs = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-24 bg-champagne">
      <div ref={ref} className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className={`font-body text-sm tracking-[0.2em] uppercase text-primary mb-4 transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
            Why Us
          </p>
          <h2 className={`font-display text-3xl md:text-5xl font-bold text-foreground transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            Why Choose <span className="text-primary italic">Fiza</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className={`text-center group transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <r.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-display text-base font-semibold text-foreground mb-2">{r.title}</h3>
              <p className="font-body text-xs text-muted-foreground leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
