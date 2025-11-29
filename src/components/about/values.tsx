import { values } from "@/constants";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

const Values = () => {
  return (
    <div className="py-20 px-4 md:px-6 lg:px-8 w-full bg-slate-950">
      <div className="flex flex-col space-y-2 items-center justify-center">
        <h2 className="bg-clip-text text-transparent bg-linear-to-r from-pink-500 to-purple-500 text-4xl font-bold">
          Our Values
        </h2>
        <p className="text-lg font-normal text-muted-foreground">
          The principles that guide everything we do
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {values.map((value, index) => (
          <Card key={index} className="bg-card">
            <CardHeader>
              <div className="mb-3 size-10 flex items-center justify-center rounded-md bg-linear-to-br from-pink-500 to-purple-500">
                <value.icon className="size-6" />
              </div>
              <CardTitle className="text-xl font-bold">{value.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-muted-foreground text-lg">
                {value.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Values;
