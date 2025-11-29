import { Star } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { services, testimonials } from "@/constants";

const Testimonials = () => {
  return (
    <div className="py-10 bg-slate-950">
      <div className="flex flex-col items-center justify-center">
        <h2 className="bg-clip-text text-transparent bg-linear-to-r from-pink-500 to-purple-500 text-3xl font-bold">
          Client Testimonials
        </h2>
        <p className="text-sm font-normal text-muted-foreground">
          Don't just take our word for it - hear from our satisfied clients
        </p>
      </div>

      <div className="px-4 md:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((testimonial, index) => (
            <div key={index}>
              <Card className="h-full border-border/50 bg-card/50 backdrop-blur">
                <CardHeader>
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="fill-purple-500 text-purple-500"
                      />
                    ))}
                  </div>
                  <CardDescription className="text-foreground text-base italic">
                    "{testimonial.content}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
