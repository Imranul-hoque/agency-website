import Image from "next/image";
import React from "react";

const Story = () => {
  return (
    <div className="py-20 bg-slate-950 w-full px-4 md:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="w-full aspect-video relative">
          <Image
            fill
            src={"/agency-story.jpg"}
            alt="Agency"
            className="w-full aspect-video rounded-md bg-cover bg-center bg-no-repeat"
          />
        </div>
        <div className="flex flex-col justify-center h-full">
          <h2 className="text-2xl lg:text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-pink-500 to-purple-500 ">
            Our Story
          </h2>
          <div className="space-y-3 mt-4">
            <p className="text-sm font-normal text-muted-foreground">
              Founded in 2008, CreativeStudio began with a simple mission: to
              help businesses thrive in the digital age. What started as a small
              team of passionate designers has grown into a full-service
              creative agency.
            </p>

            <p className="text-sm font-normal text-muted-foreground">
              Over the years, we've had the privilege of working with incredible
              clients from startups to Fortune 500 companies, helping them build
              brands, create stunning digital experiences, and achieve
              measurable results.
            </p>

            <p className="text-sm font-normal text-muted-foreground">
              Today, we're proud to be at the forefront of digital innovation,
              combining creativity with technology to deliver solutions that
              exceed expectations and drive real business growth.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Story;
