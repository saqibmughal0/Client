import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";

const TermsOfService = () => (
  <PageLayout>
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl lg:text-4xl font-display font-bold text-foreground mb-8">
            Terms of Service
          </h1>

          <div className="prose prose-sm max-w-none space-y-6 text-muted-foreground font-body leading-relaxed">
            <p>
              By accessing and using the A New Horizon website, you agree to the following terms and conditions.
            </p>

            <h2 className="text-xl font-display font-semibold text-foreground mt-8">Use of Services</h2>
            <p>
              Our website provides information about A New Horizon's care services for individuals with developmental disabilities. The content is intended for informational purposes only and does not constitute medical advice.
            </p>

            <h2 className="text-xl font-display font-semibold text-foreground mt-8">Intellectual Property</h2>
            <p>
              All content on this website, including text, images, logos, and design elements, is the property of A New Horizon and is protected by copyright law. Unauthorized reproduction or distribution is prohibited.
            </p>

            <h2 className="text-xl font-display font-semibold text-foreground mt-8">Limitation of Liability</h2>
            <p>
              A New Horizon is not liable for any damages arising from your use of this website. We make every effort to ensure the accuracy of information, but we do not guarantee completeness or timeliness.
            </p>

            <h2 className="text-xl font-display font-semibold text-foreground mt-8">Changes to Terms</h2>
            <p>
              We reserve the right to update these terms at any time. Continued use of the website after changes constitutes acceptance of the revised terms.
            </p>

            <h2 className="text-xl font-display font-semibold text-foreground mt-8">Contact</h2>
            <p>
              For questions about these Terms of Service, reach out to us at{" "}
              <a href="mailto:info@anewhorizon.us" className="text-primary hover:underline">info@anewhorizon.us</a>.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  </PageLayout>
);

export default TermsOfService;
