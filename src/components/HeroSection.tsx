import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-secondary/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 via-transparent to-secondary/80" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="font-body text-sm md:text-base tracking-[0.3em] uppercase text-primary mb-6 animate-fade-in opacity-0" style={{ animationDelay: "0.2s" }}>
          Premium Hair & Beauty Studio
        </p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-secondary-foreground leading-tight mb-6 animate-fade-in opacity-0" style={{ animationDelay: "0.4s" }}>
          Transform Your Look with{" "}
          <span className="text-primary italic">Fiza Fashion Parlour</span>
        </h1>
        <p className="font-body text-base md:text-lg text-secondary-foreground/80 max-w-2xl mx-auto mb-10 animate-fade-in opacity-0" style={{ animationDelay: "0.6s" }}>
          Expert hair transformations, premium hair patches, and complete grooming services.
          Experience the art of modern hair fashion.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in opacity-0" style={{ animationDelay: "0.8s" }}>
          <a
            href="#booking"
            className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-body font-semibold text-sm uppercase tracking-wider hover:shadow-gold hover:scale-105 transition-all duration-300"
          >
            Book Appointment
          </a>
          <a
            href="#gallery"
            className="border-2 border-primary text-primary px-8 py-4 rounded-full font-body font-semibold text-sm uppercase tracking-wider hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            View Transformations
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
