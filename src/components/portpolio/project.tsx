import { projects } from "@/constants";
import Image from "next/image";
import { Badge } from "../ui/badge";
import { Calendar, Edit, TrendingUp} from "lucide-react";

const Project = () => {
  return (
    <div className="py-20 bg-slate-950 px-4 md:px-6 lg:px-8 w-full">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((item, index) => (
          <div key={index} className="w-full">
            <div className="rounded-md w-full h-[300px] relative overflow-hidden">
              <Image
                fill
                src={item.image}
                alt={item.title}
                className="scale-100 hover:scale-110 bg-cover bg-center bg-no-repeat w-full h-[300px] transition-all rounded-md duration-300"
              />
              <div className="absolute inset-0 bg-linear-to-br from-pink-950 to-purple-950 opacity-40" />
              <div className="absolute inset-0 ml-4 mb-4 z-20 flex flex-col justify-end space-y-2">
                <Badge className="bg-pink-500 text-white">
                  {item.category}
                </Badge>
                <h2 className="text-xl font-bold">{item.title}</h2>
              </div>

              <div className="absolute top-3 right-3 z-30 cursor-pointer">
                <Edit className="size-5" />
              </div>
            </div>

            <div className="px-4 mt-3 space-y-4 pb-4">
                <p className="text-sm font-semibold">
                    {item.description}
                </p>
                <div className="flex items-center gap-x-3">
                    {
                        item.tags.map((item, index) => (
                            <Badge key={index} className="bg-purple-500/20 text-purple-500 px-3 py-0.5">
                                {item}
                            </Badge>
                        ))
                    }
                </div>

                <div className="flex items-center justify-between">
                    <div className="text-muted-foreground flex items-center gap-x-2">
                       <Calendar className="size-4" /> {item.timeline}
                    </div>

                    <div className="text-purple-500 flex items-center gap-x-3">
                        <TrendingUp className="size-5" />
                        <p className="text-sm font-semibold">
                            {item.results}
                        </p>
                    </div>
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Project;
