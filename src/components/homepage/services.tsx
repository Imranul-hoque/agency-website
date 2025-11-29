import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { services } from "@/constants";

const Services = () => {
  return (
    <div className="py-10 bg-slate-950">
      <div className="flex flex-col items-center justify-center">
        <h2 className="bg-clip-text text-transparent bg-linear-to-r from-pink-500 to-purple-500 text-2xl font-bold">
          Our Service
        </h2>
        <p className="text-sm font-normal text-muted-foreground">
          We offer comprehensive digital solutions tailored to your unique needs
        </p>
      </div>

      <div className="px-4 md:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-slate-900 shadow-lg shadow-neutral-900"
            >
              <CardHeader>
                <div className="flex items-center justify-center size-10 rounded-md bg-linear-to-r from-pink-500 to-purple-500">
                  <service.icon className="size-6 text-white" />
                </div>
                <CardTitle className="mt-4 text-xl font-bold">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
