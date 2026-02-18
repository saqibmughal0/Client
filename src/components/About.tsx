import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import aboutImage from "@/assets/about-image.jpg";

const highlights = [
  "Licensed clinical psychologist (PhD)",
  "Evidence-based therapeutic methods",
  "Virtual sessions available",
  "Children, adolescents & adults",
];

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <motion.img
                src={aboutImage}
                alt="Dr. Tamar E. Shtrambrand providing mental health care"
                className="rounded-2xl shadow-lg w-full object-cover aspect-[4/3]"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4, type: "spring" }}
                className="absolute -bottom-6 -right-6 gradient-brand text-primary-foreground rounded-xl p-6 shadow-lg hidden sm:block"
              >
                <p className="font-display text-3xl font-bold">PhD</p>
                <p className="font-body text-sm opacity-90">Clinical Psychologist</p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-body text-sm font-semibold uppercase tracking-widest"
            >
              About Dr. Shtrambrand
            </motion.span>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-foreground leading-tight">
              Holistic & <span className="gradient-brand-text">Evidence-Based</span> Care
            </h2>
            <p className="mt-6 text-muted-foreground font-body leading-relaxed">
              Dr. Tamar E. Shtrambrand, PhD is a licensed clinical psychologist with extensive
              professional experience spanning occupational therapy and mental health psychology.
              She has worked across community mental health, state psychiatric hospitals, and
              private practice settings.
            </p>
            <p className="mt-4 text-muted-foreground font-body leading-relaxed">
              Her clinical expertise includes therapy, diagnostic evaluations, and educational
              support for neurodevelopmental and emotional conditions. She provides virtual
              services to children, adolescents, and adults — helping clients build coping skills,
              emotional regulation, and resilience.
            </p>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
              className="mt-8 space-y-3"
            >
              {highlights.map((item) => (
                <motion.div
                  key={item}
                  variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground font-body text-sm font-medium">{item}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
              <Link
                to="/services"
                className="inline-block mt-8 gradient-brand text-primary-foreground px-7 py-3 rounded-lg font-body font-semibold text-sm hover:opacity-90 transition-opacity shadow-md"
              >
                Explore Our Services
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
