import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import serviceHaircut from "@/assets/service-haircut.jpg";
import serviceHairpatch from "@/assets/service-hairpatch.jpg";
import serviceFacial from "@/assets/service-facial.jpg";
import serviceTreatment from "@/assets/service-treatment.jpg";
import serviceGrooming from "@/assets/service-grooming.jpg";
import serviceTransformation from "@/assets/service-transformation.jpg";

const services = [
  { name: "Hair Cutting", desc: "Precision cuts tailored to your face shape and style preference.", img: serviceHaircut },
  { name: "Hair Patch", desc: "Premium quality, natural-looking hair patches for a seamless finish.", img: serviceHairpatch },
  { name: "Hair Patch Fitting", desc: "Expert fitting and styling of hair patches with undetectable results.", img: serviceHairpatch },
  { name: "Hair Transformation", desc: "Complete hair makeovers that redefine your look and boost confidence.", img: serviceTransformation },
  { name: "Hair Treatment", desc: "Deep conditioning, keratin, and restorative treatments for healthy hair.", img: serviceTreatment },
  { name: "Facials & Skin Care", desc: "Rejuvenating facials and premium skin care for a fresh, youthful glow.", img: serviceFacial },
  { name: "Grooming Services", desc: "Beard styling, shaping, and complete grooming for the modern gentleman.", img: serviceGrooming },
  { name: "Beauty Treatments", desc: "Comprehensive beauty services including eyebrow shaping and more.", img: serviceFacial },
  { name: "Complete Hair & Skin Care", desc: "All-in-one packages for total hair and skin rejuvenation.", img: serviceTreatment },
];

const ServicesSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="services" className="py-24 bg-champagne">
      <div ref={ref} className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className={`font-body text-sm tracking-[0.2em] uppercase text-primary mb-4 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            Our Services
          </p>
          <h2 className={`font-display text-3xl md:text-5xl font-bold text-foreground transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            Premium <span className="text-primary italic">Services</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.name}
              className={`group bg-card rounded-xl overflow-hidden service-card-hover transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.img}
                  alt={service.name}
                  className="w-full h-full object-cover transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {service.name}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
