import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { MapPin, Phone as PhoneIcon, Mail, MessageCircle } from "lucide-react";

const ContactSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="contact" className="py-24 bg-background">
      <div ref={ref} className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className={`font-body text-sm tracking-[0.2em] uppercase text-primary mb-4 transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
            Contact
          </p>
          <h2 className={`font-display text-3xl md:text-5xl font-bold text-foreground transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            Get In <span className="text-primary italic">Touch</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className={`space-y-8 transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">Visit Us</h3>
                <p className="font-body text-sm text-muted-foreground">Fiza Fashion Parlour, Your Local Area</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <PhoneIcon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">Call Us</h3>
                <a href="tel:+918240986648" className="font-body text-sm text-primary hover:underline">+91 82409 86648</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">WhatsApp</h3>
                <a href="https://wa.me/918240986648" target="_blank" rel="noreferrer" className="font-body text-sm text-primary hover:underline">
                  Chat with us on WhatsApp
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">Email</h3>
                <a href="mailto:biswasrajat525@gmail.com" className="font-body text-sm text-primary hover:underline">biswasrajat525@gmail.com</a>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <a
                href="tel:+918240986648"
                className="flex-1 bg-primary text-primary-foreground px-6 py-3.5 rounded-full font-body text-sm font-semibold text-center hover:shadow-gold transition-all duration-300"
              >
                Call Now
              </a>
              <a
                href="https://wa.me/918240986648"
                target="_blank"
                rel="noreferrer"
                className="flex-1 border-2 border-primary text-primary px-6 py-3.5 rounded-full font-body text-sm font-semibold text-center hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className={`rounded-2xl overflow-hidden h-80 md:h-auto transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5!2d77.5!3d12.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU0JzAwLjAiTiA3N8KwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              className="w-full h-full border-0 rounded-2xl"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Fiza Fashion Parlour Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
