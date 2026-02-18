import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";

const Accessibility = () => (
  <PageLayout>
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl lg:text-4xl font-display font-bold text-foreground mb-8">
            Accessibility Statement
          </h1>

          <div className="prose prose-sm max-w-none space-y-6 text-muted-foreground font-body leading-relaxed">
            <p>
              A New Horizon is committed to ensuring that our website is accessible to everyone, including individuals with disabilities. We strive to meet or exceed WCAG 2.1 Level AA standards.
            </p>

            <h2 className="text-xl font-display font-semibold text-foreground mt-8">Our Commitment</h2>
            <p>
              We believe that all individuals deserve equal access to information and services. Our team continuously works to improve the accessibility of our website to ensure an inclusive experience for all visitors.
            </p>

            <h2 className="text-xl font-display font-semibold text-foreground mt-8">Accessibility Features</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Semantic HTML for proper screen reader navigation</li>
              <li>Descriptive alt text on all images</li>
              <li>Sufficient color contrast ratios</li>
              <li>Keyboard-navigable interface</li>
              <li>Responsive design for all device sizes</li>
              <li>Clear and consistent navigation structure</li>
            </ul>

            <h2 className="text-xl font-display font-semibold text-foreground mt-8">Feedback</h2>
            <p>
              If you encounter any accessibility barriers on our website, please let us know. We welcome your feedback and are committed to resolving issues promptly.
            </p>
            <p>
              Contact us at{" "}
              <a href="mailto:info@anewhorizon.us" className="text-primary hover:underline">info@anewhorizon.us</a>{" "}
              or call <a href="tel:5551234567" className="text-primary hover:underline">(555) 123-4567</a>.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  </PageLayout>
);

export default Accessibility;
