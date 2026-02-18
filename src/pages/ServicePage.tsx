import { useParams, Navigate } from "react-router-dom";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { services } from "@/data/services";

const ServicePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return <ServiceDetailPage service={service} />;
};

export default ServicePage;
