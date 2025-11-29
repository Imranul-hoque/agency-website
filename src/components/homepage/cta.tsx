import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

const CTA = () => {
  return (
    <div className="w-full space-y-3 py-10 flex flex-col items-center justify-center bg-linear-to-br from-pink-500 to-purple-500 ">
      <h2 className="text-3xl lg:text-4xl font-bold text-white">
        Ready to Start Your Project?
      </h2>
      <p className="text-lg font-normal text-white">
        Let's create something amazing together. Get in touch today!
      </p>

      <Button className="shadow-lg border border-dashed border-white bg-linear-to-br from-pink-500 to-purple-500 text-white">
        Get Started <ArrowRight />
      </Button>
    </div>
  );
};

export default CTA;
