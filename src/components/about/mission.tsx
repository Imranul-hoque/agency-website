import { Eye, Target } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

const Mission = () => {
  return (
    <div className="py-20 px-4 md:px-6 lg:px-8 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="bg-linear-to-br from-purple-500/20 to-purple-900/20">
          <CardHeader>
            <Target className="size-10 text-purple-500" />
            <CardTitle className="text-2xl font-bold text-white">
              Our Mission
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-muted-foreground text-lg">
              To empower businesses with innovative digital solutions that drive
              growth, enhance user experiences, and create lasting value. We
              strive to be the trusted partner that transforms visions into
              reality
            </CardDescription>
          </CardContent>
        </Card>
        <Card className="bg-linear-to-br from-pink-500/20 to-pink-900/20">
          <CardHeader>
            <Eye className="size-10 text-pink-500" />
            <CardTitle className="text-2xl font-bold text-white">
              Our Vision
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-muted-foreground text-lg">
              To be the leading creative agency recognized globally for
              excellence, innovation, and impact. We envision a future where
              technology and creativity seamlessly blend to create extraordinary
              experiences.
            </CardDescription>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Mission;
