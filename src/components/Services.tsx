import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
};

const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-28 bg-section-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-body text-sm font-semibold uppercase tracking-widest">
            What We Offer
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-foreground">
            Get Treatment for All Your <span className="gradient-brand-text">Mental Health Care</span> Needs
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto font-body leading-relaxed">
            Compassionate, expert-led psychiatric care tailored to your unique mental health needs.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div key={service.slug} variants={cardVariant}>
              <Link
                to={`/services/${service.slug}`}
                className="block bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-border group h-full hover:-translate-y-2 duration-300"
              >
                <div className="h-40 overflow-hidden">
                  <img
                    src={service.headerImage}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground font-body leading-relaxed text-sm mb-4">
                    {service.subtitle}
                  </p>
                  <span className="inline-flex items-center gap-1 text-primary font-body text-sm font-medium">
                    Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
