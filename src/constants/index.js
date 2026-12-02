const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Testimonials",
    link: "#testimonials",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 5, suffix: "+", label: "Years Building Software" },
  { value: 19, suffix: "", label: "Public GitHub Repositories" },
  { value: 731, suffix: "", label: "SkoolConnect Accounts" },
  { value: 29, suffix: "/30", label: "OPay Scholar 2026 Final Exam" },
];

const logoIconsList = [
  {
    imgPath: "/images/logos/company-logo-1.png",
  },
  {
    imgPath: "/images/logos/company-logo-2.png",
  },
  {
    imgPath: "/images/logos/company-logo-3.png",
  },
  {
    imgPath: "/images/logos/company-logo-4.png",
  },
  {
    imgPath: "/images/logos/company-logo-5.png",
  },
  {
    imgPath: "/images/logos/company-logo-6.png",
  },
  {
    imgPath: "/images/logos/company-logo-7.png",
  },
  {
    imgPath: "/images/logos/company-logo-8.png",
  },
  {
    imgPath: "/images/logos/company-logo-9.png",
  },
  {
    imgPath: "/images/logos/company-logo-10.png",
  },
  {
    imgPath: "/images/logos/company-logo-11.png",
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Django Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Django Developer",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    summary:
      "Leading technology and product for SkoolConnectNG, a live student networking platform for Nigerian students and aspirants.",
    company: "SkoolConnect Nigeria",
    initials: "SC",
    title: "Chief Technology Officer",
    date: "February 2026 - Present",
    responsibilities: [
      "Launched SkoolConnectNG as a live platform, now with 731 registered accounts.",
      "Own the technical roadmap and platform architecture, and approve all code deployments and infrastructure changes.",
      "Manage and mentor the technology team, and set security and data-protection standards for student data.",
    ],
  },
  {
    summary:
      "Building web and mobile products for fintech, e-commerce, enterprise and crypto clients.",
    company: "Freelance & Contract",
    initials: "SE",
    title: "Software Engineer",
    date: "2021 - Present",
    responsibilities: [
      "Built and shipped responsive web and mobile apps with React, Next.js, React Native, Django and Laravel.",
      "Designed secure RESTful APIs and backend services with Node.js, Express, MongoDB and SQL.",
      "Implemented authentication and role-based access control to protect user and transaction data.",
    ],
  },
  {
    summary:
      "IT support and internal software development, including a Visitor Management System built with a four-person team.",
    company: "NNPC Limited",
    initials: "NN",
    title: "IT Support Technician",
    date: "January 2025 - June 2026",
    responsibilities: [
      "Helped design a Visitor Management System that digitally tracks visitor entry, stay and exit.",
      "Built the system around security and compliance requirements.",
      "Provided on-site IT support to staff across hardware, software and network issues.",
    ],
  },
  {
    summary:
      "Contributed to an enterprise Access Management System for corporate user permissions and authentication.",
    company: "NETCO (NNPC subsidiary)",
    initials: "NE",
    title: "Software Engineer Intern",
    date: "January 2025 - December 2025",
    responsibilities: [
      "Resolved software defects and optimised backend database queries using user feedback and error logs.",
      "Tested and deployed web applications against requirements and organisational standards.",
    ],
  },
  {
    summary:
      "Full-stack development apprenticeship across front-end and back-end stacks.",
    company: "Cophild Consult",
    initials: "CC",
    title: "Full-stack Developer",
    date: "March 2024 - October 2024",
    responsibilities: [
      "Built responsive front-end interfaces with HTML, CSS, JavaScript and React.js.",
      "Developed back-end features with Python (Django) and PHP (Laravel).",
    ],
  },
  {
    summary:
      "IT internship rotating across service desk, networking and database teams in a banking environment.",
    company: "FirstBank",
    initials: "FB",
    title: "Information Technology Intern",
    date: "March 2024 - June 2024",
    responsibilities: [
      "Supported the IT service desk, resolving staff technical issues.",
      "Assisted the networking team using Cisco software and the database team with MySQL and Oracle.",
    ],
  },
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "Niles Gideon",
    initials: "NG",
    review:
      "Collaborating with Emmanuel was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. His enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and your brand, Emmanuel is the ideal partner.",
  },
  {
    name: "Olajide Gloria",
    initials: "OG",
    review:
      "Emmanuel's expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He's a true professional!",
  },
];

const socialImgs = [
  {
    name: "insta",
    imgPath: "/images/insta.png",
  },
  {
    name: "fb",
    imgPath: "/images/fb.png",
  },
  {
    name: "x",
    imgPath: "/images/x.png",
  },
  {
    name: "linkedin",
    imgPath: "/images/linkedin.png",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
