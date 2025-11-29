const ServiceHero = () => {
  return (
    <div className="relative w-full h-[60vh] bg-cover bg-center bg-no-repeat bg-[url('/hero-service.jpg')]">
      <div className="blur-in-3xl absolute inset-0 bg-linear-to-br from-pink-950 to-purple-950 opacity-60 z-20" />

      <div className="absolute inset-0 z-40 flex items-center flex-col justify-center space-y-3">
        <h3 className="text-4xl lg:text-5xl font-bold text-center bg-clip-text text-transparent bg-linear-to-r from-pink-500 to-purple-500">
          Our Services
        </h3>

        <p className="max-w-2xl w-full mx-auto text-center text-muted-foreground">
          Comprehensive digital solutions designed to help your business thrive
          in the modern landscape. From concept to launch, we've got you
          covered.
        </p>
      </div>
    </div>
  );
};

export default ServiceHero;
