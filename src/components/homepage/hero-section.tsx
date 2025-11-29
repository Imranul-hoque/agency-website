import { stats } from "@/constants";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

const HeroSection = () => {
  return (
    <div className="relative w-full h-[80vh] bg-cover bg-center bg-no-repeat bg-[url('/hero-image.jpg')]">
      <div className="blur-in-3xl absolute inset-0 bg-linear-to-br from-pink-950 to-purple-950 opacity-60 z-20" />

      <div className="absolute inset-0 z-40 flex items-center flex-col justify-center space-y-3">
        <Badge className="border border-dashed border-pink-500 bg-slate-950 text-white">🎨 Welcome to Zentro</Badge>

        <h3 className="text-4xl lg:text-5xl font-bold text-center">
          Transform Your Vision Into <br /> Digital Excellence
        </h3>

        <p className="max-w-xl w-full mx-auto text-center text-muted-foreground">
          We create stunning digital experiences that captivate audiences and
          drive business growth. Let's bring your ideas to life with
          cutting-edge design and development.
        </p>

        <div className="flex items-center gap-x-6">
          <Button className="bg-linear-to-br from-pink-500 to-purple-500 text-white">
            Start your projects
          </Button>
          <Button className="bg-neutral-950 text-white border border-dashed border-pink-500">
            View portpolio
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-pink-500 mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
