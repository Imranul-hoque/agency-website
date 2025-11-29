import Footer from "@/components/homepage/footer";
import Navbar from "@/components/navbar";
import React from "react";

type Props = {
  children: React.ReactNode;
};

const MainLayout = ({ children }: Props) => {
  return (
    <div>
        <Navbar />
        <main className="mt-18">
            {children}
        </main>
        <Footer />
    </div>
  )
};

export default MainLayout;
