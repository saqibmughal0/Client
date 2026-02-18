import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { services } from "@/data/services";
import logo from "@/assets/logo.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Insurance", href: "/insurance" },
  { label: "Blog", href: "/blog" },
  { label: "Workshops", href: "/services/workshops" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  const isServicesActive = location.pathname.startsWith("/services");

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-24">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="TES Mental Health Care Services" className="h-14 sm:h-20 w-auto" />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              if (link.label === "Insurance") {
                return (
                  <span key="services-dropdown" className="flex items-center gap-6">
                    <Link
                      to={link.href}
                      className={`transition-colors font-body text-sm font-medium ${location.pathname === link.href
                        ? "text-primary"
                        : "text-muted-foreground hover:text-primary"
                        }`}
                    >
                      {link.label}
                    </Link>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          className={`flex items-center gap-1 transition-colors font-body text-sm font-medium outline-none ${isServicesActive
                            ? "text-primary"
                            : "text-muted-foreground hover:text-primary"
                            }`}
                        >
                          Services <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" className="w-56 bg-card border-border">
                        <DropdownMenuItem asChild>
                          <Link to="/services" className="cursor-pointer font-body text-sm">
                            All Services
                          </Link>
                        </DropdownMenuItem>
                        {services.map((s) => (
                          <DropdownMenuItem key={s.slug} asChild>
                            <Link
                              to={`/services/${s.slug}`}
                              className="cursor-pointer font-body text-sm"
                            >
                              {s.title}
                            </Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </span>
                );
              }
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`transition-colors font-body text-sm font-medium ${location.pathname === link.href
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="gradient-brand text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity shadow-md"
            >
              Make an Appointment
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-card border-b border-border overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              <Link to="/" className={`block py-2 font-body text-sm font-medium ${location.pathname === "/" ? "text-primary" : "text-muted-foreground"}`} onClick={() => setIsOpen(false)}>Home</Link>
              <Link to="/about" className={`block py-2 font-body text-sm font-medium ${location.pathname === "/about" ? "text-primary" : "text-muted-foreground"}`} onClick={() => setIsOpen(false)}>About</Link>
              <Link to="/insurance" className={`block py-2 font-body text-sm font-medium ${location.pathname === "/insurance" ? "text-primary" : "text-muted-foreground"}`} onClick={() => setIsOpen(false)}>Insurance</Link>
              <Link to="/blog" className={`block py-2 font-body text-sm font-medium ${location.pathname === "/blog" ? "text-primary" : "text-muted-foreground"}`} onClick={() => setIsOpen(false)}>Blog</Link>

              <div>
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className={`flex items-center justify-between w-full py-2 font-body text-sm font-medium ${isServicesActive ? "text-primary" : "text-muted-foreground"}`}
                >
                  Services
                  <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pl-4 space-y-1">
                      <Link to="/services" className="block py-1.5 font-body text-sm text-muted-foreground hover:text-primary" onClick={() => setIsOpen(false)}>All Services</Link>
                      {services.map((s) => (
                        <Link key={s.slug} to={`/services/${s.slug}`} className="block py-1.5 font-body text-sm text-muted-foreground hover:text-primary" onClick={() => setIsOpen(false)}>{s.title}</Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/services/workshops" className={`block py-2 font-body text-sm font-medium ${location.pathname === "/services/workshops" ? "text-primary" : "text-muted-foreground"}`} onClick={() => setIsOpen(false)}>Workshops</Link>
              <Link to="/contact" className={`block py-2 font-body text-sm font-medium ${location.pathname === "/contact" ? "text-primary" : "text-muted-foreground"}`} onClick={() => setIsOpen(false)}>Contact</Link>
              <Link to="/contact" className="block gradient-brand text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-semibold text-center hover:opacity-90 transition-opacity mt-2" onClick={() => setIsOpen(false)}>Make an Appointment</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
