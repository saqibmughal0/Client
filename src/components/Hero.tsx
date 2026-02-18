import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[70vh] sm:min-h-screen flex items-center pt-20 sm:pt-24 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <img src={heroBg} alt="Compassionate mental health care" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/65 to-foreground/40" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block text-accent font-body text-sm font-semibold uppercase tracking-widest mb-4"
          >
            Therapy • Diagnostic Assessments • Workshops • Speaking
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-tight"
          >
            Compassionate{" "}
            <motion.span
              className="gradient-brand-text"
              initial={{ backgroundSize: "0% 100%" }}
              animate={{ backgroundSize: "100% 100%" }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              Mental Health Care
            </motion.span>{" "}
            You Deserve
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-4 sm:mt-6 text-primary-foreground/80 font-body text-base sm:text-lg leading-relaxed max-w-lg"
          >
            Led by Dr. Tamar E. Shtrambrand, PhD — a licensed clinical psychologist offering individualized therapy, diagnostic testing, and professional workshops for individuals, families, and organizations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/services"
                className="gradient-brand text-primary-foreground px-7 py-3.5 rounded-lg font-body font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg inline-block"
              >
                Explore Services
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className="border-2 border-primary-foreground/30 text-primary-foreground px-7 py-3.5 rounded-lg font-body font-semibold text-sm hover:bg-primary-foreground/10 transition-colors inline-block"
              >
                Book a Consultation
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Floating decorative elements */}
      <motion.div
        className="absolute bottom-10 right-10 w-20 h-20 rounded-full bg-accent/10 blur-xl hidden lg:block"
        animate={{ y: [0, -20, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-32 h-32 rounded-full bg-primary/5 blur-2xl hidden lg:block"
        animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
    </section>
  );
};

export default Hero;
