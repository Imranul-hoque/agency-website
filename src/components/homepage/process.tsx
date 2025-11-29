import { portfolio, process } from "@/constants";
import Image from "next/image";

const FeatureWork = () => {
  return (
    <div className="py-10 bg-slate-950">
      <div className="flex flex-col items-center justify-center">
        <h2 className="bg-clip-text text-transparent bg-linear-to-r from-pink-500 to-purple-500 text-2xl font-bold">
          Working Process
        </h2>
        <p className="text-sm font-normal text-muted-foreground">
          A proven methodology that ensures exceptional results every time
        </p>
      </div>

      <div className="px-4 md:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {process.map((item, index) => (
            <div
              key={index}
              className="relative items-center justify-center flex flex-col space-y-4"
            >
              <div className="size-10 flex items-center justify-center bg-linear-to-br from-pink-500 to-purple-500 text-white text-lg font-bold rounded-full">
                {item.step}
              </div>
              <div className="text-2xl font-bold text-white">{item.title}</div>
              <div className="text-center text-muted-foreground text-sm font-normal">
                {item.description}
              </div>

              {index < process.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-full w-full h-0.5 bg-linear-to-r from-pink-500 to-transparent -translate-x-1/2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureWork;
