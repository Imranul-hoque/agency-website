import { teams } from "@/constants";
import Image from "next/image";
import React from "react";

const Team = () => {
  return (
    <div className="py-20 bg-slate-950 w-full">
      <div className="flex flex-col items-center justify-center">
        <h2 className="bg-clip-text bg-linear-to-r text-transparent from-pink-500 to-purple-500 text-3xl font-bold">
          Meet Our Teem
        </h2>
        <p className="text-lg font-normal text-muted-foreground">
          The talented individuals behind our success
        </p>
      </div>

      <div className="px-4 lg:px-8 md:px-6 mt-8 grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {teams.map((team, index) => (
          <div key={index} className="w-full border border-dashed hover:border-pink-500 rounded-md">
            <div className="rounded-md overflow-hidden relative w-full aspect-square">
              <Image
                fill
                src={team.image}
                alt={team.name}
                className="transition-all duration-300 w-full aspect-square bg-center bg-cover rounded-md scale-100 hover:scale-110"
              />
            </div>
            <div className="pb-4 mt-4 flex flex-col space-y-3 items-center justify-center">
                <h2 className="text-xl font-bold">
                    {team.name}
                </h2>
                <p className="text-muted-foreground">
                    {team.role}
                </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
