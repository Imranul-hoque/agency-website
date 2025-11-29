
import { portfolio } from "@/constants";
import Image from "next/image";

const FeatureWork = () => {
  return (
    <div className="py-10 bg-slate-950">
      <div className="flex flex-col items-center justify-center">
        <h2 className="bg-clip-text text-transparent bg-linear-to-r from-pink-500 to-purple-500 text-2xl font-bold">
          Featured Work
        </h2>
        <p className="text-sm font-normal text-muted-foreground">
          Explore our latest projects and see what we can create for you
        </p>
      </div>

      <div className="px-4 md:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {portfolio.map((item, index) => (
            <div key={index} className="relative w-full h-[350px]">
              <div className="rounded-md overflow-hidden w-full h-full relative">
                <Image 
                 fill
                 src={item.image}
                 alt={item.title}
                 className="rounded-md bg-center bg-cover hover:scale-110 transition-all duration-300"
                />
              </div>

              <div className="rounded-md absolute inset-0 bg-linear-to-br from-pink-950 to-purple-950 opacity-60" />
              <div className="absolute z-10 inset-0 flex flex-col space-y-2 justify-end pl-4 pb-8">
               <p className="text-muted-foreground text-sm font-semibold">
                {item.category}
               </p>
               <h2 className="text-2xl font-bold text-white">
                {item.title}
               </h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureWork;
