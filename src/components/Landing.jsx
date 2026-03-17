function Landing() {
  return (
    <section className="bg-[#1c2230]">
      <div className="container px-[30px] mx-auto pt-[200px] ">
        <div className="element-center flex-col">
          <div className="w-187.5 max-w-full">
            <img
              src="/src/assets/images/landing-img.png"
              alt="img"
              className="w-full h-fit"
            />
          </div>
          <div className="text-white text-center">
            <h1 className="text-[30px] md:text-[40px] font-semibold mb-6">
              {"  "}
              All your files in one secure location,
              <br />
              accessible anywhere.
            </h1>
            <p className="font-normal text-lg px-[15px] md:w-[600px] max-w-full md:mx-auto ">
              Fylo stores all your most important files in one secure location.
              Access them wherever you need, share and collaborate with friends,
              family, and co-workers.
            </p>
          </div>
          <a href="/" className="primary w-48 h-15 rounded-4xl element-center text-white font-medium mt-8">Get started</a>
        </div>
      </div>
      <div>
        <img src="/src/assets/images/bg-curvy-desktop.svg" alt="img" className=" w-full h-full"/>
      </div>
    </section>
  );
}

export default Landing;
