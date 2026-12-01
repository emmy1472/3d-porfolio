import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const CONSULTANT_ROLE =
  "Advised on architecture, reviewed the API design, led frontend direction and code reviews, and helped debug.";

const consultingProjects = [
  {
    title: "The Thrive Africa",
    imgPath: "/images/thrive.PNG",
    bg: "bg-[#FFEFDB]",
  },
  {
    title: "YC Directory - A Startup Showcase App",
    imgPath: "/images/project3.png",
    bg: "bg-[#FFE7EB]",
  },
  {
    title: "Student MailChat",
    imgPath: "/images/project2.png",
    bg: "bg-[#FFEFDB]",
    url: "https://nigerchat.vercel.app",
  },
  {
    title: "AI Chat Application",
    imgPath: "/images/aichat.png",
    bg: "bg-[#FFE7EB]",
  },
];

const ConsultingCard = ({ project, cardRef }) => (
  <div className="project" ref={cardRef}>
    <div className={`image-wrapper ${project.bg}`}>
      <img src={project.imgPath} alt={`${project.title} interface`} />
    </div>
    <div className="flex justify-between items-start gap-4 w-full">
      <div>
        <span className="inline-block mb-2 px-2 py-0.5 text-xs rounded-md border border-white/30 text-white-50">
          Consultant
        </span>
        <h2>{project.title}</h2>
        <p className="text-white-50 text-sm mt-1">{CONSULTANT_ROLE}</p>
      </div>
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 px-4 py-1 bg-blue-500 text-white text-sm rounded-md hover:bg-blue-600 transition-colors"
        >
          View
        </a>
      )}
    </div>
  </div>
);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const featuredRef = useRef(null);
  const fashionLabRef = useRef(null);
  const cardRefs = useRef([]);

  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    const cards = [featuredRef.current, fashionLabRef.current, ...cardRefs.current];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          <div ref={featuredRef} className="first-project-wrapper">
            <div className="image-wrapper">
              <img
                src="/images/skoolconnect.png"
                alt="SkoolConnectNG home page"
              />
            </div>
            <div className="text-content">
              <h2>SkoolConnectNG: Nigeria's Student and Campus Network</h2>
              <p className="text-white-50 md:text-xl">
                As CTO, I lead the technology and product behind a live student
                networking platform where students and aspirants find people,
                join institution-based communities and discover opportunities.
                Now 731 registered accounts and growing.
              </p>
              <a
                href="https://www.skoolconnect.ng/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
              >
                Visit SkoolConnectNG
              </a>
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden">
            {consultingProjects.slice(0, 2).map((project, i) => (
              <ConsultingCard
                key={project.title}
                project={project}
                cardRef={(el) => (cardRefs.current[i] = el)}
              />
            ))}
          </div>
        </div>

        <div className="showcaselayout mt-20">
          <div ref={fashionLabRef} className="first-project-wrapper">
            <div className="image-wrapper">
              <img
                src="/images/fashionlab.png"
                alt="Fashion Lab 3D garment studio with 2D pattern drafting"
              />
            </div>
            <div className="text-content">
              <h2>Fashion Lab: Fashion Design &amp; Production Platform</h2>
              <p className="text-white-50 md:text-xl">
                An end-to-end platform that takes a garment from idea to
                production: a live 3D garment simulation synced with 2D pattern
                drafting, a nine-stage workflow from measurements to showroom,
                and DXF export. Built with Next.js, React, TypeScript, Three.js
                and Supabase.
              </p>
              <div className="flex flex-wrap gap-3 mt-4">
                <a
                  href="https://fashion-lab-eta.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
                >
                  Live demo
                </a>
                <a
                  href="https://github.com/emmy1472/fashion-lab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-2 border border-white/30 text-white rounded-md hover:border-white/60 transition-colors"
                >
                  Source code
                </a>
              </div>
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden">
            {consultingProjects.slice(2).map((project, i) => (
              <ConsultingCard
                key={project.title}
                project={project}
                cardRef={(el) => (cardRefs.current[i + 2] = el)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
