import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Video, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";

const contactInfo = [
  { icon: Phone, label: "Phone", value: "(516) 749-9731" },
  { icon: Mail, label: "Email", value: "TES@gmail.com" },
  { icon: MapPin, label: "Location", value: "Monsey, NY 10952, United States" },
  { icon: Clock, label: "Hours", value: "Mon–Fri 8 AM – 6 PM · Sat by Appt" },
  { icon: Video, label: "Telehealth", value: "Virtual sessions available" },
];

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const recipientEmail = "kaleem4678saif@gmail.com";
    const subject = encodeURIComponent("New Inquiry from Website");
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Service: ${formData.service || 'Not specified'}\n\n` +
      `Message:\n${formData.message}`
    );

    const mailtoUrl = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;

    toast({
      title: "Opening Email Client...",
      description: "Redirecting you to send your inquiry via email.",
    });

    setTimeout(() => {
      window.location.href = mailtoUrl;
      setIsSubmitting(false);
      setFormData({ name: "", email: "", phone: "", service: "", message: "" });
    }, 800);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="text-primary font-body text-sm font-semibold uppercase tracking-widest">Get In Touch</span>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-foreground">Contact Us</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto font-body leading-relaxed">Reach out for appointment requests, workshop inquiries, or general questions. We'd love to hear from you.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div className="space-y-6 mb-8">
              {contactInfo.map((item) => (
                <motion.div key={item.label} variants={fadeUp} className="flex items-start gap-4" whileHover={{ x: 5 }}>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0"
                  >
                    <item.icon className="w-5 h-5 text-primary" />
                  </motion.div>
                  <div>
                    <p className="font-body text-sm font-semibold text-foreground">{item.label}</p>
                    <p className="text-muted-foreground font-body text-sm">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30, rotateY: 5 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-card border border-border rounded-xl p-5 sm:p-8 space-y-5 shadow-sm"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <motion.input whileFocus={{ scale: 1.02 }} type="text" placeholder="Your Name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
              <motion.input whileFocus={{ scale: 1.02 }} type="email" placeholder="Email Address" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            </div>
            <motion.input whileFocus={{ scale: 1.02 }} type="tel" placeholder="Phone Number" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
            <select value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-ring">
              <option value="">Services Needed</option>
              <option value="psychotherapy">Psychotherapy (Counseling)</option>
              <option value="adhd-testing">ADHD Diagnostic Testing</option>
              <option value="autism-evaluations">Autism Spectrum Evaluations</option>
              <option value="psychoeducational">Psychoeducational Assessments</option>
              <option value="bariatric">Bariatric Clearance</option>
              <option value="workshops">Workshops & Speaking</option>
              <option value="other">Other</option>
            </select>
            <motion.textarea whileFocus={{ scale: 1.02 }} placeholder="Your Message" rows={4} required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none transition-all" />
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.3)" }}
              whileTap={{ scale: 0.98 }}
              className={`w-full gradient-brand text-primary-foreground py-3 rounded-lg font-body font-semibold text-sm hover:opacity-90 transition-opacity shadow-md flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              <Send className={`w-4 h-4 ${isSubmitting ? 'animate-bounce' : ''}`} />
              {isSubmitting ? "Sending..." : "Submit"}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
