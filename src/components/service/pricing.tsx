import { pricing } from "@/constants";
import { cn } from "@/lib/utils";
import { ArrowRight, CheckCircle } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";

const Pricing = () => {
  return (
    <div className="py-20 bg-slate-950 w-full">
      <div className="space-y-3 flex items-center justify-center flex-col">
        <h2 className="bg-clip-text text-transparent bg-linear-to-r from-pink-500 to-purple-500 text-4xl font-bold">
          Pricing Plans
        </h2>
        <p className="text-lg font-normal text-muted-foreground">
          Flexible pricing options to suit businesses of all sizes
        </p>
      </div>

      <div className="mt-8 px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-5">
          {pricing.map((item, index) => (
            <div
              key={index}
              className={cn(
                "border rounded-md px-4 pt-8 pb-10",
                item.popular
                  ? "bg-purple-800/10 border border-dashed border-purple-400"
                  : "bg-neutral-950 border-pink-950"
              )}
            >
              <div className="flex flex-col space-y-2 items-center justify-center">
                <h2 className="text-xl font-bold text-white">{item.name}</h2>
                <p className="text-muted-foreground text-sm font-semibold">
                  {item.description}
                </p>
                <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-linear-to-r from-pink-500 to-purple-500">
                  {item.price}
                </h2>
              </div>

              <div className="mt-6 flex flex-col space-y-3">
                {item.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-x-2.5">
                    <CheckCircle className="size-5 text-purple-500" />
                    <p className="text-sm font-semibold">{feature}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Button className={cn("w-full", item.popular ? "border border-dashed border-pink-300 bg-linear-to-br from-pink-500 to-purple-500 text-white": "bg-slate-950 text-white border border-dashed border-pink-500 hover:bg-slate-950")}>
                    Get Started <ArrowRight className="size-5 text-white" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
