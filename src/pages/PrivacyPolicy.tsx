import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";

const PrivacyPolicy = () => (
  <PageLayout>
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl lg:text-4xl font-display font-bold text-foreground mb-8">
            Privacy Policy
          </h1>

          <div className="prose prose-sm max-w-none space-y-6 text-muted-foreground font-body leading-relaxed">
            <p>
              At A New Horizon, your privacy is important to us. This Privacy Policy outlines how we collect, use, and protect your personal information.
            </p>

            <h2 className="text-xl font-display font-semibold text-foreground mt-8">Information We Collect</h2>
            <p>
              We may collect personal information such as your name, email address, phone number, and any other details you provide through our contact forms or when inquiring about our services.
            </p>

            <h2 className="text-xl font-display font-semibold text-foreground mt-8">How We Use Your Information</h2>
            <p>
              Your information is used to respond to your inquiries, provide our care services, improve our offerings, and communicate important updates regarding our programs.
            </p>

            <h2 className="text-xl font-display font-semibold text-foreground mt-8">Data Protection</h2>
            <p>
              We implement appropriate security measures to protect your personal information from unauthorized access, alteration, or disclosure. All sensitive data is handled in compliance with applicable healthcare privacy regulations.
            </p>

            <h2 className="text-xl font-display font-semibold text-foreground mt-8">Third-Party Sharing</h2>
            <p>
              We do not sell, trade, or share your personal information with third parties except as required by law or as necessary to provide our services.
            </p>

            <h2 className="text-xl font-display font-semibold text-foreground mt-8">Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at{" "}
              <a href="mailto:info@anewhorizon.us" className="text-primary hover:underline">info@anewhorizon.us</a>.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  </PageLayout>
);

export default PrivacyPolicy;
