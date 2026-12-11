import { useState } from "react";

import Button from "../components/Button.jsx";
import GlobeComponent from "../components/GlobeComponent.jsx";
import { techStack } from "../constants/index.js";

const About = () => {
  const [hasCopied, setHasCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("pachaiyappan394@gmail.com");
    setHasCopied(true);

    setTimeout(() => {
      setHasCopied(false);
    }, 2000);
  };

  return (
    <section className="c-space my-20" id="about">
      <div className="grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5">
        {/* Top: Profile */}
        <div className="col-span-1">
          <div className="grid-container !h-full">
            <div className="w-full">
              <img
                src="/Pachaiyappan.png"
                alt="Pachaiyappan V"
                className="w-full h-[260px] sm:h-[300px] rounded-2xl object-cover object-top border-2 border-black-300 shadow-lg"
              />
            </div>

            <div>
              <p className="grid-headtext">Hi, I’m Pachaiyappan</p>
              <p className="grid-subtext">
                Full-Stack Software Engineer with 2.5+ years of experience
                building scalable apps with TypeScript, Node.js, and
                React/Next.js. Strong focus on backend engineering,
                microservices, event-driven systems, and API performance.
              </p>
            </div>
          </div>
        </div>

        {/* Top: Tech Stack */}
        <div className="col-span-1">
          <div className="grid-container !h-full">
            <div className="grid grid-cols-4 gap-3 content-start">
              {techStack.map((tech) => (
                <div
                  key={tech.name}
                  title={tech.name}
                  className="tech-stack-item group"
                >
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="w-8 h-8 sm:w-9 sm:h-9 object-contain"
                    loading="lazy"
                  />
                  <span className="tech-stack-label">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top: Globe */}
        <div className="col-span-1">
          <div className="grid-container !h-full">
            <div className="rounded-3xl w-full h-[240px] sm:h-[260px] flex justify-center items-center overflow-hidden shrink-0">
              <GlobeComponent />
            </div>
            <div>
              <p className="grid-headtext">
                Flexible with time zones & locations
              </p>
              <p className="grid-subtext">
                Based in Chennai, India and open to remote work worldwide.
              </p>
              <Button name="Contact Me" isBeam containerClass="w-full mt-6" />
            </div>
          </div>
        </div>

        {/* Bottom: Passion */}
        <div className="xl:col-span-2 md:col-span-1">
          <div className="grid-container !h-full">
            <img
              src="assets/grid3.png"
              alt="grid-3"
              className="w-full sm:h-[220px] h-fit object-contain"
            />

            <div>
              <p className="grid-headtext">My Passion for Coding</p>
              <p className="grid-subtext">
                I love solving problems and building things through code.
                Programming isn&apos;t just my profession—it&apos;s my passion.
                I enjoy exploring new technologies, and enhancing my skills.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom: Contact */}
        <div className="col-span-1">
          <div className="grid-container !h-full justify-between">
            <img
              src="assets/grid4.png"
              alt="grid-4"
              className="w-full h-[120px] object-cover object-top rounded-lg"
            />

            <div className="space-y-2">
              <p className="grid-subtext text-center">Contact me</p>
              <div className="copy-container" onClick={handleCopy}>
                <img
                  src={hasCopied ? "assets/tick.svg" : "assets/copy.svg"}
                  alt="copy"
                />
                <p className="lg:text-[21.5px] md:text-xl font-medium text-gray_gradient text-white">
                  pachaiyappan394@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
