import aboutImg from "@/assets/about-img.jpg";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const AboutSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-24 bg-background">
      <div ref={ref} className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className={`relative transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <div className="relative overflow-hidden rounded-lg">
              <img src={aboutImg} alt="Expert styling at Fiza Fashion Parlour" className="w-full h-[500px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-primary rounded-lg hidden md:block" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-lg hidden md:block" />
          </div>

          <div className={`transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <p className="font-body text-sm tracking-[0.2em] uppercase text-primary mb-4">About Us</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Where <span className="text-primary italic">Art</span> Meets Hair Fashion
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              Fiza Fashion Parlour is a premier hair and beauty studio led by fashion expert Rajat,
              specializing in cutting-edge hair transformations and premium hair patch solutions.
              With years of expertise, we deliver natural-looking, confidence-boosting results.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              From advanced hair patch fittings to complete makeovers, our studio combines modern
              techniques with premium products to give you the look you've always desired.
            </p>
            <div className="grid grid-cols-3 gap-6">
              {[
                { number: "500+", label: "Happy Clients" },
                { number: "10+", label: "Years Experience" },
                { number: "50+", label: "Services" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-display text-2xl md:text-3xl font-bold text-primary">{stat.number}</p>
                  <p className="font-body text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
