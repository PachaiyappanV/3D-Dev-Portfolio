export const techStack = [
  // Languages
  { name: "JavaScript", icon: "/assets/js.png" },
  { name: "TypeScript", icon: "/assets/typescript.png" },
  {
    name: "HTML5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS3",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  // Frontend
  { name: "React", icon: "/assets/react.svg" },
  { name: "Next.js", icon: "/assets/next.png" },
  {
    name: "Redux",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
  },
  { name: "TanStack", icon: "/tanstack.svg" },
  { name: "Tailwind", icon: "/assets/tailwindcss.png" },
  // Backend
  { name: "Node.js", icon: "/assets/nodejs.png" },
  { name: "Express", icon: "/assets/express.png" },
  {
    name: "Socket.IO",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg",
  },
  { name: "BullMQ", icon: "/bullmq.svg" },
  {
    name: "PostgreSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  { name: "MongoDB", icon: "/assets/mongo.png" },
  {
    name: "Redis",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
  },
  {
    name: "RabbitMQ",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rabbitmq/rabbitmq-original.svg",
  },
  { name: "OpenAI", icon: "/assets/gpt.png" },
  // Cloud & DevOps
  { name: "AWS", icon: "/assets/aws.png" },
  {
    name: "Docker",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  { name: "GitHub", icon: "/assets/github.svg" },
];

export const navLinks = [
  {
    id: 1,
    name: "About",
    href: "#about",
  },
  {
    id: 2,
    name: "Projects",
    href: "#projects",
  },
  {
    id: 3,
    name: "Experience",
    href: "#experience",
  },
  {
    id: 4,
    name: "Education",
    href: "#education",
  },
  {
    id: 5,
    name: "Contact",
    href: "#contact",
  },
];
const e = [
  {
    title: "Quizmify - AI Quiz Platform",
    desc: "Quizmify is an AI-driven quiz platform that lets users generate quizzes on specific topics, providing an engaging way to test and enhance their knowledge. It delivers detailed performance insights and correct answers, offering users a clear understanding of their results.",
    subdesc:
      "The platform is built using a robust tech stack that includes Next.js, React, TypeScript, Prisma, and OpenAI's GPT-4o model , ensuring optimal performance, scalability, and modern development practices.",
    href: "https://www.youtube.com/watch?v=Ahwoks_dawU",
    texture: "/textures/project/project5.mp4",
    logo: "/assets/pl1.png",
    logoStyle: {
      backgroundColor: "#1C1A43",
      border: "0.2px solid #252262",
      boxShadow: "0px 0px 60px 0px #635BFF4D",
    },
    spotlight: "/assets/spotlight5.png",
    tags: [
      {
        id: 1,
        name: "Next.js",
        path: "/assets/next.png",
      },
      {
        id: 2,
        name: "React.js",
        path: "/assets/react.svg",
      },

      {
        id: 3,
        name: "TypeScript",
        path: "/assets/typescript.png",
      },
      {
        id: 4,
        name: "gpt",
        path: "assets/gpt.png",
      },
    ],
  },
  {
    title: "Horizon - Online Banking Platform",
    desc: "Horizon is a comprehensive online banking platform that offers users a centralized finance management dashboard. It allows users to connect multiple bank accounts, monitor real-time transactions, and seamlessly transfer money to other users.",
    subdesc:
      "Built with Next.js 14 Appwrite, Dwolla and Plaid, Horizon ensures a smooth and secure banking experience, tailored to meet the needs of modern consumers.",
    href: "https://www.youtube.com/watch?v=PuOVqP_cjkE",
    texture: "/textures/project/project4.mp4",
    logo: "/assets/project-logo4.png",
    logoStyle: {
      backgroundColor: "#0E1F38",
      border: "0.2px solid #0E2D58",
      boxShadow: "0px 0px 60px 0px #2F67B64D",
    },
    spotlight: "/assets/spotlight4.png",
    tags: [
      {
        id: 1,
        name: "nodejs",
        path: "/assets/nodejs.png",
      },
      {
        id: 2,
        name: "express",
        path: "assets/express.png",
      },
      {
        id: 3,
        name: "mongodb",
        path: "/assets/mongo.png",
      },
      {
        id: 4,
        name: "javascript",
        path: "/assets/js.png",
      },
    ],
  },
];

export const myProjects = [
  {
    title: "Opra - AI-Driven Video Messaging Platform",
    desc: "Opra is an asynchronous video messaging platform for workspace-based video sharing and collaboration. Built with Next.js and React, with PostgreSQL for persistence and TanStack Query for server-state management and caching.",
    subdesc:
      "Includes a cross-platform Electron screen recorder with an Express backend uploading to AWS S3, FFmpeg for audio extraction/compression, and OpenAI Whisper + GPT-3.5-turbo for transcription and summarization.",
    source: "https://github.com/PachaiyappanV/Opra",
    href: "https://opra-six.vercel.app",
    texture: "/textures/project/project5.mp4",
    logo: "/assets/opra.png",
    logoStyle: {
      backgroundColor: "#1C1A43",
      border: "0.2px solid #252262",
      boxShadow: "0px 0px 60px 0px #635BFF4D",
    },
    spotlight: "/assets/spotlight5.png",
    tags: [
      {
        id: 1,
        name: "nextjs",
        path: "/assets/next.png",
      },
      {
        id: 2,
        name: "reactjs",
        path: "assets/react.svg",
      },

      {
        id: 4,
        name: "AWS",
        path: "/assets/aws.png",
      },
      {
        id: 5,
        name: "gpt",
        path: "/assets/gpt.png",
      },
      {
        id: 6,
        name: "electron",
        path: "/assets/electron.png",
      },
    ],
  },
  {
    title: "PetSoft - Pet Daycare Management",
    desc: "PetSoft is an innovative platform for pet daycare management, tailored for pet owners and daycare providers seeking a user-friendly experience. Built with Next.js, Prisma, and PostgreSQL, it offers a fast, secure, and scalable solution for managing pet daycares.",
    subdesc:
      "Key features include efficient form handling with React Hook Form and secure authentication via NextAuth. The backend leverages Prisma and PostgreSQL for optimal data management and scalability.",
    source: "https://github.com/PachaiyappanV/PetSoft",
    href: "https://pet-soft-vert.vercel.app",
    texture: "/textures/project/project1.mp4",
    logo: "/assets/p2.png",
    logoStyle: {
      backgroundColor: "#60f5a1",
      background:
        "linear-gradient(0deg, #60F5A150, #60F5A150), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)",
      border: "0.2px solid rgba(208, 213, 221, 1)",
      boxShadow: "0px 0px 60px 0px rgba(35, 131, 96, 0.3)",
    },
    spotlight: "/assets/spotlight3.png",
    tags: [
      {
        id: 1,
        name: "nextjs",
        path: "/assets/next.png",
      },
      {
        id: 2,
        name: "reactjs",
        path: "assets/react.svg",
      },
      {
        id: 3,
        name: "TypeScript",
        path: "/assets/typescript.png",
      },
      {
        id: 4,
        name: "TailwindCSS",
        path: "/assets/tailwindcss.png",
      },
    ],
  },
  {
    title: "Velora - E-Commerce Platform",
    desc: "Velora is a comprehensive e-commerce platform that redefines the online shopping experience. With a user-friendly interface and robust features, it enables seamless browsing, order placement, and payment processing.",
    subdesc:
      "Built with the MERN stack (MongoDB, Express.js, React.js, and Node.js) and integrates Stripe for secure payment processing. Key features include user authentication and intuitive product management making it an ideal choice for modern online retail.",
    source: "https://github.com/PachaiyappanV/E-Commerce-app",
    href: "https://velora-two.vercel.app",
    texture: "/textures/project/project2.mp4",
    logo: "/assets/p3.png",
    logoStyle: {
      backgroundColor: "#2A1816",
      border: "0.2px solid #36201D",
      boxShadow: "0px 0px 60px 0px #AA3C304D",
    },
    spotlight: "/assets/spotlight1.png",
    tags: [
      {
        id: 1,
        name: "mongodb",
        path: "/assets/mongo.png",
      },
      {
        id: 2,
        name: "express",
        path: "assets/express.png",
      },
      {
        id: 3,
        name: "react",
        path: "/assets/react.svg",
      },
      {
        id: 4,
        name: "nodejs",
        path: "/assets/nodejs.png",
      },
    ],
  },
  {
    title: "E-Commerce API – For Your Store",
    desc: "E-Commerce API is a robust and scalable backend solution for managing e-commerce platforms. It offers features like user authentication, product management, order processing, and a review system, ensuring a seamless experience for both admins and users.",
    subdesc:
      "Built with Node.js, Express, MongoDB, and JWT, this API ensures scalability and efficient e-commerce operations, with comprehensive documentation provided through Swagger and Docgen.",
    source: "https://github.com/PachaiyappanV/E-Commerce-api",
    href: "https://e-commerce-api-x3cz.onrender.com",
    texture: "/textures/project/project3.mp4",
    logo: "/assets/pl3.png",
    logoStyle: {
      backgroundColor: "#60f5a1",
      background:
        "linear-gradient(0deg, #60F5A150, #60F5A150), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)",
      border: "0.2px solid rgba(208, 213, 221, 1)",
      boxShadow: "0px 0px 60px 0px rgba(35, 131, 96, 0.3)",
    },
    spotlight: "/assets/spotlight3.png",
    tags: [
      {
        id: 1,
        name: "nodejs",
        path: "/assets/nodejs.png",
      },
      {
        id: 2,
        name: "express",
        path: "assets/express.png",
      },
      {
        id: 3,
        name: "mongodb",
        path: "/assets/mongo.png",
      },
      {
        id: 4,
        name: "JavaScript",
        path: "/assets/js.png",
      },
    ],
  },

  {
    title: "Jobs API – Efficient Job Management API",
    desc: "Jobs API is a backend API designed to streamline job management tasks like creating, updating, and deleting job listings. It allows users to register, log in, and perform CRUD operations on job listings. The API ensures smooth data handling and offers endpoints for job retrieval.",
    subdesc:
      "Built with Node.js, Express.js, MongoDB, and JavaScript, the API leverages JWT for secure authentication, ensuring that only authorized users can access or modify job listings.",
    source: "https://github.com/PachaiyappanV/Jobs-Api",
    href: "https://green-jobs.onrender.com",
    texture: "/textures/project/project4.mp4",
    logo: "/assets/p5.png",
    logoStyle: {
      backgroundColor: "#13202F",
      border: "0.2px solid #17293E",
      boxShadow: "0px 0px 60px 0px #2F6DB54D",
    },
    spotlight: "/assets/spotlight2.png",
    tags: [
      {
        id: 1,
        name: "nodejs",
        path: "/assets/nodejs.png",
      },
      {
        id: 2,
        name: "express",
        path: "assets/express.png",
      },
      {
        id: 3,
        name: "mongodb",
        path: "/assets/mongo.png",
      },
      {
        id: 4,
        name: "javascript",
        path: "/assets/js.png",
      },
    ],
  },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall
      ? [4, -5, 0]
      : isMobile
      ? [5, -5, 0]
      : isTablet
      ? [5, -5, 0]
      : [9, -5.5, 0],
    reactLogoPosition: isSmall
      ? [3, 4, 0]
      : isMobile
      ? [5, 4, 0]
      : isTablet
      ? [5, 4, 0]
      : [12, 3, 0],
    ringPosition: isSmall
      ? [-5, 7, 0]
      : isMobile
      ? [-10, 10, 0]
      : isTablet
      ? [-12, 10, 0]
      : [-24, 10, 0],
    targetPosition: isSmall
      ? [-5, -10, -10]
      : isMobile
      ? [-9, -10, -10]
      : isTablet
      ? [-11, -7, -10]
      : [-13, -13, -10],
  };
};

export const experiences = [
  {
    id: 1,
    name: "Greentiq",
    pos: "Software Engineer | Kochi, India (Remote)",
    duration: "Jun 2024 - Present",
    points: [
      "Built a multi-tenant SaaS CRM onboarding 50+ tenants and managing 200K+ leads across a Next.js frontend and Node.js microservices.",
      "Designed an event-driven messaging platform integrating WhatsApp, Instagram, and Messenger using RabbitMQ and Socket.IO for realtime inbox updates.",
      "Improved API response times by ~40% through Redis caching, with cached reads under 20ms; implemented REST APIs and gRPC inter-service communication.",
      "Built lead and opportunity management with EAV custom fields, compound AND/OR filters, and role-based visibility.",
      "Developed a credit-metered campaign system with BullMQ workers supporting audiences of up to 100K recipients.",
      "Implemented JWT auth, RBAC, subscription gating, Razorpay payments, and wallet top-ups with automated expiry emails.",
      "Deployed and operated 6–10 containerized Node.js microservices on AWS EC2 behind an ALB using Docker, ECR, and CI/CD.",
      "Led a team of 2–3 engineers, guiding technical decisions, reviewing code, and mentoring developers.",
    ],
    icon: "/assets/greentiq.png",
  },
  {
    id: 2,
    name: "TechnoHacks EduTech",
    pos: "Web Development Intern",
    duration: "Sep 2023 - Oct 2023",
    points: [
      "Built web apps covering front-end and back-end tasks, including a landing page, currency converter, and login flow with password hashing.",
      "Strengthened skills in responsive design, form validation, and secure authentication.",
    ],
    icon: "/assets/th.png",
  },
  {
    id: 3,
    name: "NSIC Technical Services Centre",
    pos: "Full Stack Development Intern",
    duration: "Jun 2023 - Jul 2023",
    points: [
      "Learned the MERN stack (MongoDB, Express.js, React, Node.js) and built practice full-stack web applications.",
      "Gained experience with dynamic UIs, REST APIs, and database management fundamentals.",
    ],
    icon: "/assets/nsic.png",
  },
];

export const education = [
  {
    id: 1,
    name: "Alagappa Chettiar Govt College of Engg & Tech",
    pos: "B.E. in Computer Science and Engineering | CGPA: 7.0/10.0",
    duration: "Oct 2021 - May 2024",
    title:
      "Core CS foundation in algorithms, data structures, software engineering, databases, operating systems, networks, and OOP. Built hands-on web development projects alongside coursework.",
    icon: "/assets/clg.png",
  },
  {
    id: 2,
    name: "Coding Ninjas",
    pos: "Back End | Full Stack Web Development in Node.js",
    duration: "Certification",
    title:
      "Completed Back End / Full Stack Web Development in Node.js and Front End / Full Stack Web Development certifications, covering MERN fundamentals, REST APIs, and modern front-end development.",
    icon: "/assets/cn.png",
  },
];
