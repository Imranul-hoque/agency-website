import AllServices from "@/components/service/all-services";
import Pricing from "@/components/service/pricing";
import ServiceHero from "@/components/service/service-hero";

const Services = () => {
  return (
    <div>
      <ServiceHero />
      <AllServices />
      <Pricing />
    </div>
  );
};

export default Services;
