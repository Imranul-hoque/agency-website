
const HeroAbout = () => {
  return (
    <div className="relative w-full h-[60vh] bg-cover bg-center bg-no-repeat bg-[url('/hero-about.jpg')]">
      <div className="blur-in-3xl absolute inset-0 bg-linear-to-br from-pink-950 to-purple-950 opacity-60 z-20" />

      <div className="absolute inset-0 z-40 flex items-center flex-col justify-center space-y-3">
        <h3 className="text-4xl lg:text-5xl font-bold text-center bg-clip-text text-transparent bg-linear-to-r from-pink-500 to-purple-500">
          About Zentro Agency
        </h3>

        <p className="max-w-2xl w-full mx-auto text-center text-muted-foreground">
          We're a team of passionate creators, designers, and developers
          dedicated to transforming ideas into exceptional digital experiences
          that make a lasting impact.
        </p>
      </div>
    </div>
  );
};

export default HeroAbout;
