import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const insuranceProviders = [
  "Aetna", "1199", "Cigna", "Blue Cross/Blue Shield",
  "MHN (Health Net/Tricare/Guardian)", "Fidelis", "Health First",
  "Oscar", "Magellan", "Magnacare", "Oxford", "Affinity",
  "Americhoice", "Tricare", "Multiplan", "HIP",
  "United Healthcare (Oxford/Americhoice)",
];

const pricingPlans = [
  { name: "Initial evaluation for adults by MD/NP", price: "$250" },
  { name: "Initial evaluation for children by MD/NP", price: "$290" },
  { name: "Initial evaluation for adults and children Psychotherapy", price: "$100" },
  { name: "Follow up session for adults – Psychotherapy", price: "$100" },
  { name: "Follow up session for children – Psychotherapy", price: "$125" },
  { name: "Follow up session for adults and children – Medications management", price: "$75" },
  { name: "Comprehensive ADHD neuropsychological testing", price: "$150" },
];

const faqs = [
  { q: "How do I know which treatment is right for me?", a: "Our professionals assess your symptoms and medical history to recommend a personalized treatment plan best suited to your needs." },
  { q: "Are treatments like TMS and psychotherapy safe?", a: "Yes, both are safe and FDA-approved. TMS has minimal side effects, and psychotherapy is a proven method for treating various mental health issues." },
  { q: "Can I receive treatment even if I've tried other therapies before?", a: "Absolutely. Many patients benefit from alternative or combined treatments when previous methods haven't worked effectively." },
  { q: "How do I schedule an appointment?", a: "You can contact us through our website, call our clinic directly, or fill out the online booking form to schedule your first session." },
  { q: "What mental health conditions do you treat?", a: "We treat a range of conditions including ADHD/ADD, PTSD, OCD, schizophrenia, anxiety disorders, and offer psychotherapy and TMS therapy." },
];

const InsurancePage = () => {
  return (
    <PageLayout>
      <section className="gradient-brand py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl lg:text-5xl font-display font-bold text-primary-foreground">Insurance</h1>
            <ul className="mt-6 space-y-2 text-primary-foreground/80 font-body text-lg">
              <li>We accept all major insurance providers.</li>
              <li>No insurance? No worries — we've got you covered.</li>
              <li>We provide care for both insured and non-insured patients.</li>
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-foreground">Insurance Providers</h2>
            <p className="mt-3 text-muted-foreground font-body">We accept major insurances. No insurance, no worry.</p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {insuranceProviders.map((provider, i) => (
              <motion.div key={provider} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }} className="bg-card rounded-xl p-5 border border-border shadow-sm flex items-center justify-center text-center">
                <span className="font-body text-sm font-medium text-foreground">{provider}</span>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-primary/10 rounded-xl p-5 border border-primary/20 flex items-center justify-center">
              <span className="font-body text-sm font-semibold text-primary">& Many More</span>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="no-insurance" className="py-16 lg:py-24 bg-section-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-foreground">If You Don't Have Insurance</h2>
            <p className="mt-3 text-muted-foreground font-body">We offer affordable fee schedules for people without insurance coverage.</p>
          </motion.div>
          <div className="space-y-4">
            {pricingPlans.map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="bg-card rounded-xl p-6 border border-border shadow-sm flex items-center justify-between gap-4">
                <span className="font-body text-foreground text-sm">{plan.name}</span>
                <span className="font-display font-bold text-primary text-lg whitespace-nowrap">{plan.price}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="text-primary font-body text-sm font-semibold uppercase tracking-widest">Common Questions</span>
            <h2 className="mt-3 text-3xl font-display font-bold text-foreground">Most Popular Questions</h2>
          </motion.div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-xl border border-border px-6">
                <AccordionTrigger className="font-body text-sm font-medium text-foreground hover:no-underline">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-body text-sm">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-16 gradient-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-display font-bold text-primary-foreground mb-4">Ready to Get Started?</h2>
            <p className="text-primary-foreground/80 font-body mb-8 max-w-lg mx-auto">Contact us today to learn more about your insurance options and schedule an appointment.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-background text-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">Make an Appointment</Link>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
};

export default InsurancePage;
