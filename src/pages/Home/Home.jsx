import jazminFlower from "../../assets/flores/jazmin1.webp";
import HomeContent from "./components/HomeContent";

const Home = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen w-full flex justify-center items-center overflow-hidden box-border pt-[88px] px-[5%] pb-[48px] bg-[#060606] font-lato text-white"
    >
      <div className="relative z-[2] w-full max-w-[1280px] min-h-[460px] sm:min-h-[540px] flex items-center">
        <HomeContent />

        <div className="absolute inset-0 z-[3] flex items-center justify-center pointer-events-none">
          <div className="relative flex items-center justify-center animate-flower-settle">
            <div
              aria-hidden="true"
              className="absolute w-[320px] h-[320px] sm:w-[500px] sm:h-[500px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.07)_0%,transparent_68%)] blur-3xl animate-jasmine-glow"
            />

            <div className="animate-jasmine-breathe">
              <img
                src={jazminFlower}
                alt="Flor de jazmín"
                className="relative w-[min(86vw,340px)] sm:w-[min(45vw,520px)] lg:w-[min(46vw,653px)] h-auto select-none drop-shadow-[0_24px_50px_rgba(0,0,0,0.75)] animate-jasmine-bloom"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;