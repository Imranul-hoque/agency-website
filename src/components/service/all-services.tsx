import { allServices } from "@/constants";
import { CheckCircle } from "lucide-react";
import React from "react";
import { Badge } from "../ui/badge";
import Image from "next/image";

const AllServices = () => {
  return (
    <div className="w-full py-20 bg-slate-950 px-4 md:px-6 lg:px-8">
      <div className="flex flex-col space-y-20">
        {allServices.map((service, index) => (
          <div key={index} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-center size-12 rounded-md bg-linear-to-r from-pink-500 to-purple-500">
                <service.icon className="size-8 text-white" />
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-white">
                {service.title}
              </h2>
              <p className="text-lg font-normal text-muted-foreground">
                {service.description}
              </p>
              <h2 className="text-xl font-semibold text-white">
                What you Get:
              </h2>
              <div className="flex flex-col space-y-2">
                {service.deliverables.map((item, index) => (
                  <div key={index} className="flex items-center gap-x-2">
                    <CheckCircle className="size-5 text-purple-500" />
                    <h3 className="text-sm font-semibold">{item}</h3>
                  </div>
                ))}
              </div>

              <div className="mt-3 text-white font-bold text-2xl">
                Tools & Technology:
              </div>

              <div className="mt-2 flex items-center gap-x-3">
                {service.tools.map((item, index) => (
                  <Badge
                    key={index}
                    className="text-purple-500 border border-dashed border-purple-200 bg-purple-500/20"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="rounded-md w-full aspect-video lg:aspect-auto relative overflow-hidden">
              <Image 
                src={service.image}
                alt={service.title}
                fill
                className="rounded-md bg-cover bg-center bg-no-repeat transition-all duration-300 hover:scale-120 w-full lg:aspect-auto aspect-video"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllServices;
