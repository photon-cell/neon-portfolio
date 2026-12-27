export const profile = {
  name: "John",
  firstName: "John",
  role: "Aspiring Frontend Developer",
  email: "",
  location: "Available remotely",
  github: "https://github.com/photon-cell",
  linkedin: ""
};

export const skills = [
  { name: "HTML5", level: "Semantic, accessible structure", mark: "01" },
  { name: "CSS3", level: "Responsive layouts & visual design", mark: "02" },
  { name: "JavaScript", level: "Modern syntax & interactivity", mark: "03" },
  { name: "React", level: "Components, hooks & UI state", mark: "04" },
  { name: "Git", level: "Version control workflows", mark: "05" },
  { name: "GitHub", level: "Repositories & collaboration", mark: "06" }
];

export const projects = [
  {
    number: "01",
    name: "Weather Dashboard",
    type: "LIVE PROJECT · API INTEGRATION",
    description: "A responsive weather dashboard that lets you search for cities or use your current location to explore live conditions and a five-day forecast. Built with React and the OpenWeather API.",
    stack: ["React", "JavaScript", "OpenWeather API", "CSS"],
    github: "https://github.com/photon-cell/weather-dashboard",
    demo: "https://weather-dashboard-wdd.netlify.app/"
  },
  {
    number: "02",
    name: "Neon Portfolio",
    type: "PERSONAL WEBSITE · REACT",
    description: "A personal portfolio focused on expressive typography, a dark visual system, gradient details and responsive interactions. Built to introduce my work and share the projects I'm creating.",
    stack: ["React", "JavaScript", "CSS", "Vite"],
    github: "https://github.com/photon-cell",
    demo: ""
  },
  {
    number: "03",
    name: "CommonGround",
    type: "FULL-STACK PROJECT · COMMUNITY PLATFORM",
    description: "A full-stack community mutual-aid platform connecting neighbors to report local issues, coordinate help, and track real-time community impact. Built authentication, user profiles, and role-based permissions with Supabase Auth & Postgres. Includes community posts and comments, local problem reporting, help request/offer matching, a unified activity notifications feed, a Resource Finder, and an Impact Dashboard—deployed with CI/CD and SPA routing on Netlify.",
    stack: ["React", "Vite", "Tailwind CSS", "Supabase", "Lucide Icons", "Netlify"],
    github: "https://github.com/photon-cell/commonground",
    demo: "https://commonground-n35c.netlify.app/"
  },
  {
    number: "04",
    name: "FoundIt",
    type: "FULL-STACK PROJECT · LOST & FOUND PLATFORM",
    description: "A real-time Lost & Found web app with weighted smart matching, interactive Leaflet maps, RLS-protected claim messaging, and live notifications.",
    stack: ["React 19", "Vite 8", "React Router 7", "Supabase", "Leaflet", "Cloudflare Workers/Pages"],
    github: "https://github.com/photon-cell/foundit",
    demo: "https://foundit.john-shrestha9747.workers.dev/"
  }
];
