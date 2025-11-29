import { whychooseUs } from "@/constants";
import { CheckCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

const WhyChooseUs = () => {
  return (
    <div className="py-10 bg-slate-950 px-4 md:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <h1 className="text-transparent bg-clip-text bg-linear-to-r from-pink-500 to-purple-500 text-3xl font-bold">
            Why Choose Us?
          </h1>
          <p className="mt-4 text-sm font-normal text-muted-foreground">
            We combine creativity, technology, and strategy to deliver
            exceptional results that exceed expectations.
          </p>
          <div className="mt-6 flex flex-col space-y-4">
            {[
              "Expert team with 15+ years of experience",
              "Cutting-edge technology and best practices",
              "Dedicated support throughout your project",
              "Proven track record of successful launches",
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-x-2.5">
                <CheckCircle className="size-5 text-purple-500" />
                <p className="text-sm font-normal text-muted-foreground">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {whychooseUs.map((item, index) => (
            <Card key={index} className="bg-slate-900">
              <CardHeader>
                <div className="flex items-center justify-center size-10 rounded-md bg-linear-to-br from-pink-500 to-purple-500">
                  <item.icon className="size-6 text-white" />
                </div>
                <CardTitle>{item.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  {item.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
