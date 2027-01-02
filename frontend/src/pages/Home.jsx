import { Link } from "react-router-dom";
import MainNavigation from "../components/MainNavigation.jsx";
import Hello from "../components/HelloSection.jsx";

function HomePage() {
  return (
    <>
      <Hello />
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 ml-8 mr-8 text-left gap-8 h-auto">
        <div className="bg-section p-6 rounded-2xl ">
          <h2 className="mb-3 font-sans font-light tracking-widest text-(--color-charcoal) gap-8">
            A LITTLE ABOUT ME
          </h2>
          <h1 className="w-fit relative text-7xl font-serif font-normal pb-6 mb-5 h-auto after:content-[''] after:w-24 after:h-1 after:left-0 after:bottom-0 after:absolute after:bg-(--color-dark-tan)">
            About Me
          </h1>
          <p className="text-3xl font-serif font-[1] mb-4 mt-2 ">
            I'm interested in learning things, learning how things work, and
            figuring out what comes next.
          </p>
          <p className="font-sans font-extralight">
            I am a Software Engineer with 3 years of professional experience
            eager to contribute innovative solutions and technical expertise to
            software development projects. Skilled in the SDLC, SW development
            I&T, automation, and interdisciplinary team collaboration. I have
            programming experience in Java, Python, Shell, and others. Highly
            motivated, with a demonstrated ability to learn quickly and apply
            new technologies effectively. I am a team player dedicated to
            continuous improvement and professional growth.
          </p>
        </div>
        <div className="relative flex items-center justify-center">
          <div className="absolute max-[600px]:hidden max-[906px]:hidden max-[1280px]:top-20 max-[1155px]:top-24 max-[1088px]:top-26 max-[1069px]:top-32 max-[945px]:top-34 max-[903px]:top-38 max-[871px]:top-42 top-16 max-[903px]:right-4 max-[953px]:right-8 max-[1012px]:right-10 max-[1083px]:right-14 max-[1155px]:right-17 max-[1200px]:right-21 max-[1290px]:right-25 right-30 h-110 w-70 max-[627px]:w-52 max-[881px]:w-54 bg-(--color-dark-tan) rounded-3xl opacity-30"></div>
          <div className="z-0 max-[600px]:top-0 max-[627px]:top-8 top-6 bg-(--color-section) p-2 rounded-2xl shadow-lg w-80 max-[516px]:w-60 max-[600px]:w-72 aspect-4/6 overflow-hidden">
            <img
              src="IMG_1115.JPG"
              className="z-10 relative rounded-3xl h-auto w-80 object-contain"
            ></img>
          </div>
        </div>
        <div className="p-6 pt-12 pl-24 w-auto h-auto rounded-xl col-start-1 bg-(--color-section) relative flex-col">
          <img
            src="grad_cap.png"
            alt="A emote of a graduation cap."
            className="h-16 absolute left-3 top-8"
          />
          <p className="text-sm uppercase tracking-[0.2em] content-center text-(--color-charcoal)">
            Education
          </p>
          <h2 className="text-xl font-medium mt-3 w-auto ">
            B.S. in Computer Science
          </h2>
          <p className="mt-1 w-auto h-auto font-extralight">
            Texas Tech University
          </p>
        </div>
        <div className="p-6 pt-12 pl-24 w-auto h-auto rounded-xl bg-(--color-section) relative flex-col">
          <img
            src="Compass.png"
            alt="A emote of a compass."
            className="h-16 absolute left-3 top-8"
          />
          <p className="text-sm uppercase tracking-[0.2em] content-center text-(--color-charcoal)">
            Research Interests
          </p>
          <h2 className="text-xl font-medium mt-3 w-auto ">
            Artificial Intillegence • Finance
          </h2>
          <p className="mt-1 w-auto h-auto font-extralight">
            Technology • Problem Solving • Continuous Learning
          </p>
        </div>
      </div>
    </>
  );
}

export default HomePage;
