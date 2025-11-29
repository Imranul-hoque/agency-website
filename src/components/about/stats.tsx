import { AboutStats } from "@/constants";
import React from "react";

const Stats = () => {
  return (
    <div className="py-20 px-4 md:px-6 lg:px-8 w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {AboutStats.map((item, index) => (
          <div
            key={index}
            className="flex flex-col space-y-2 items-center justify-center"
          >
            <div className="size-12 rounded-md bg-linear-to-br from-pink-500 to-purple-500 flex items-center justify-center">
              <item.icon className="text-white size-8" />
            </div>
            <h3 className="text-xl font-bold text-transparent bg-clip-text bg-linear-to-r from-pink-500 to-purple-500">
              {item.number}
            </h3>
            <p className="text-muted-foreground text-lg">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stats;
