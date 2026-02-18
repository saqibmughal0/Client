import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { Check, Phone, Mail, ArrowRight } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { services, ServiceData } from "@/data/services";
import { useRef } from "react";

interface ServiceDetailPageProps {
  service: ServiceData;
}

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const ServiceDetailPage = ({ service }: ServiceDetailPageProps) => {
  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 6);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <PageLayout>
      {/* Hero Banner with Parallax Image */}
      <section ref={heroRef} className="relative overflow-hidden min-h-[40vh] sm:min-h-[50vh] lg:min-h-[60vh] flex items-center">
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <img
            src={service.headerImage}
            alt={service.title}
            className="w-full h-full object-cover scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/60 to-foreground/30" />
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "4rem" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="h-1 bg-accent mx-auto mb-6 rounded-full"
            />
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-primary-foreground px-2">
              {service.title}
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-4 text-primary-foreground/80 font-body max-w-2xl mx-auto text-lg"
            >
              {service.subtitle}
            </motion.p>
          </motion.div>
        </motion.div>
      </section>

      {/* Description & Benefits */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
          >
            <motion.div variants={fadeUp}>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-6">Description</h2>
              <p className="text-muted-foreground font-body leading-relaxed text-base">{service.description}</p>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-card rounded-xl p-8 border border-border shadow-sm">
              <h3 className="text-xl font-display font-semibold text-foreground mb-5">Key Benefits</h3>
              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="space-y-4"
              >
                {service.benefits.map((benefit, i) => (
                  <motion.li
                    key={i}
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.4 } },
                    }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <span className="text-muted-foreground font-body text-sm">{benefit}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-16 bg-section-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-10 text-center">Other Services</motion.h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {otherServices.map((s) => (
              <motion.div key={s.slug} variants={fadeUp}>
                <Link to={`/services/${s.slug}`} className="block bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-all group hover:-translate-y-1 duration-300">
                  <div className="h-32 overflow-hidden">
                    <img src={s.headerImage} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                      <s.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{s.title}</h3>
                    <p className="text-muted-foreground font-body text-sm line-clamp-2">{s.subtitle}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-primary font-body text-sm font-medium">Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-12 text-center">Easy Steps to Get Started</motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30, rotateY: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.03, boxShadow: "0 20px 40px -15px rgba(0,0,0,0.15)" }}
              className="bg-card rounded-xl p-8 border border-border text-center"
            >
              <div className="w-12 h-12 rounded-full gradient-brand text-primary-foreground flex items-center justify-center font-display font-bold text-lg mx-auto mb-4">01</div>
              <h3 className="font-display font-semibold text-foreground mb-3">Make an Appointment</h3>
              <p className="text-muted-foreground font-body text-sm mb-4">Take the first step toward better mental health with our caring and professional team.</p>
              <Link to="/contact" className="inline-flex items-center gap-2 gradient-brand text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">Contact Us</Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30, rotateY: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              whileHover={{ scale: 1.03, boxShadow: "0 20px 40px -15px rgba(0,0,0,0.15)" }}
              className="bg-card rounded-xl p-8 border border-border text-center"
            >
              <div className="w-12 h-12 rounded-full gradient-brand text-primary-foreground flex items-center justify-center font-display font-bold text-lg mx-auto mb-4">02</div>
              <h3 className="font-display font-semibold text-foreground mb-3">Choose Package</h3>
              <p className="text-muted-foreground font-body text-sm mb-4">Flexible and affordable options for both insured and non-insured patients.</p>
              <Link to="/insurance" className="inline-flex items-center gap-2 gradient-brand text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">View Plans</Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 gradient-brand relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
          style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "30px 30px" }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-display font-bold text-primary-foreground mb-4">Need More Help?</h2>
            <p className="text-primary-foreground/80 font-body mb-8 max-w-lg mx-auto">We're just a message away—reach out anytime for compassionate support.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full px-4 sm:px-0">
              <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="tel:+15167499731" className="flex items-center gap-2 bg-background text-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"><Phone className="w-4 h-4" /> (516) 749-9731</motion.a>
              <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="mailto:TES@gmail.com" className="flex items-center gap-2 bg-background text-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"><Mail className="w-4 h-4" /> TES@gmail.com</motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
};

export default ServiceDetailPage;
