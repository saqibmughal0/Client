import { Link } from "react-router-dom";
import { services } from "@/data/services";
import logo from "@/assets/logo.png";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Insurance", to: "/insurance" },
  { label: "Services", to: "/services" },
  { label: "Contact Us", to: "/contact" },
];

const serviceLinks = services.slice(0, 6);

const Footer = () => {
  return (
    <footer className="bg-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img src={logo} alt="TES Mental Health Care Services" className="h-16 w-auto rounded bg-background/90 p-1" />
            </Link>
            <p className="text-background/60 font-body text-sm leading-relaxed">
              Compassionate, individualized mental health care, diagnostic testing, and professional workshops by Dr. Tamar E. Shtrambrand, PhD.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-background mb-4">Services</h4>
            <div className="space-y-2">
              {serviceLinks.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="block text-background/60 hover:text-accent font-body text-sm transition-colors">{s.title}</Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-background mb-4">Company</h4>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <Link key={link.label} to={link.to} className="block text-background/60 hover:text-accent font-body text-sm transition-colors">{link.label}</Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-background mb-4">Contact & Hours</h4>
            <div className="space-y-3 text-background/60 font-body text-sm">
              <a href="tel:+15167499731" className="block hover:text-accent transition-colors">(516) 749-9731</a>
              <a href="mailto:Kaleem4678saif@gmail.com" className="block hover:text-accent transition-colors">Kaleem4678saif@gmail.com</a>
              <p>Monsey, NY 10952, United States</p>
              <div className="pt-2 border-t border-background/10 mt-2">
                <p>Mon–Fri: 8:00 AM – 6:00 PM</p>
                <p>Saturday: By Appointment</p>
                <p>Sunday: Closed</p>
              </div>
              <p className="text-accent/80 font-medium">🖥 Telehealth Available</p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-background/40 font-body text-sm">
            © {new Date().getFullYear()} TES Mental Health Care Services. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link to="/privacy-policy" className="text-background/40 hover:text-accent font-body text-sm transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-background/40 hover:text-accent font-body text-sm transition-colors">Terms of Service</Link>
            <Link to="/accessibility" className="text-background/40 hover:text-accent font-body text-sm transition-colors">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
