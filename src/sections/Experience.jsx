import { experiences } from "../constants/index.js";

const Experience = () => {
  return (
    <section className="c-space my-20" id="experience">
      <div className="w-full text-white-600">
        <p className="head-text">My Experience</p>

        <div className="work-content w-full mt-12 rounded-lg bg-black-200 border border-black-300">
          <div className="sm:py-10 py-5 sm:px-5 px-2.5">
            {experiences.map((item) => (
              <div key={item.id} className="work-content_container group">
                <div className="flex flex-col h-full justify-start items-center py-2">
                  <div className="work-content_logo flex justify-center items-center">
                    <img className="w-9 h-9" src={item.icon} alt="" />
                  </div>

                  <div className="work-content_bar" />
                </div>

                <div className="sm:p-5 px-2.5 py-5">
                  <p className="font-bold text-white-800">{item.name}</p>
                  <p className="text-sm mb-4">
                    {item.pos} -- <span>{item.duration}</span>
                  </p>
                  <ul className="list-disc pl-5 space-y-2 group-hover:text-white transition-all ease-in-out duration-500">
                    {item.points.map((point) => (
                      <li key={point} className="text-sm leading-relaxed">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
