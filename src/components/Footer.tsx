import logo from "@/assets/logo.jpg";
import { Facebook, Instagram, Phone, MessageCircle, Youtube, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary py-16">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Fiza Fashion Parlour" className="h-12 w-12 rounded-full object-cover" />
              <span className="font-display text-lg text-primary">Fiza Fashion Parlour</span>
            </div>
            <p className="font-body text-sm text-secondary-foreground/70 leading-relaxed">
              Premium hair transformation and beauty services by Fashion Expert Rajat.
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold text-secondary-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "About", "Services", "Gallery", "Book Now", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link === "Home" ? "hero" : link === "Book Now" ? "booking" : link.toLowerCase()}`}
                    className="font-body text-sm text-secondary-foreground/60 hover:text-primary transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold text-secondary-foreground mb-4">Services</h4>
            <ul className="space-y-2">
              {["Hair Cutting", "Hair Patch", "Hair Transformation", "Facials", "Grooming"].map((s) => (
                <li key={s}>
                  <span className="font-body text-sm text-secondary-foreground/60">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold text-secondary-foreground mb-4">Contact</h4>
            <div className="space-y-3">
              <a href="tel:+918240986648" className="flex items-center gap-2 font-body text-sm text-secondary-foreground/60 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" /> +91 82409 86648
              </a>
              <a href="https://wa.me/918240986648" target="_blank" rel="noreferrer" className="flex items-center gap-2 font-body text-sm text-secondary-foreground/60 hover:text-primary transition-colors">
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
              <a href="mailto:biswasrajat525@gmail.com" className="flex items-center gap-2 font-body text-sm text-secondary-foreground/60 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" /> biswasrajat525@gmail.com
              </a>
            </div>
            <div className="flex gap-3 mt-6">
              <a
                href="https://www.facebook.com/share/1AuVz7FwaT/"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-secondary-foreground/60"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=zuf7l76"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-secondary-foreground/60"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com/@fizafashionparlour8140?si=xNjEWjjpFnLprC9Q"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-secondary-foreground/60"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 pt-8 text-center">
          <p className="font-body text-xs text-secondary-foreground/40">
            © {new Date().getFullYear()} Fiza Fashion Parlour. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
