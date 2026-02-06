export interface Experience {
  title: string;
  organization: string;
  period: string;
  description: string[];
  type: "finance" | "technical";
  logo?: string;
}

export interface OtherExperience {
  title: string;
  organization: string;
  period: string;
  detail?: string;
  category: "finance" | "research";
  logo?: string;
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  gpa?: string;
  activities?: string[];
  coursework?: string[];
  logo?: string;
}

export interface Project {
  title: string;
  description: string;
  image?: string;
  techStack: string[];
  links: { label: string; url: string }[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: "github" | "linkedin" | "mail" | "twitter";
}

export interface PersonalData {
  name: string;
  tagline: string;
  email: string;
  aboutParagraphs: string[];
  experiences: Experience[];
  otherExperiences: OtherExperience[];
  education: Education[];
  honors: string[];
  projects: Project[];
  skills: { category: string; items: string[] }[];
  socialLinks: SocialLink[];
}

export const personalData: PersonalData = {
  name: "Nyle Garg",
  tagline: "Investment Banking Analyst · Harvard CS · Technology & Finance",
  email: "nylegarg100@gmail.com",
  aboutParagraphs: [
    "I am a recent graduate of Harvard College with a concentration in Computer Science and secondaries in Economics and Astrophysics. I am interested in tech-related finance opportunities such as venture capital and growth/private equity, as well as tech-related roles in product management and software development.",
    "Currently, I work as an Investment Banking Analyst at Centerview Partners, focused on generalist technology M&A and advisory. My background spans private equity, distressed credit, product management, software engineering, and research — giving me a differentiated perspective at the intersection of technology and finance.",
  ],
  experiences: [
    {
      title: "Investment Banking Analyst",
      organization: "Centerview Partners",
      period: "Jul 2024 — Present",
      description: ["Generalist Technology M&A and Advisory"],
      type: "finance",
      logo: "/images/centerview.png",
    },
    {
      title: "Private Equity Summer Analyst",
      organization: "Bain Capital",
      period: "Jun 2023 — Aug 2023",
      description: ["Consumer, Industrials, and Technology verticals"],
      type: "finance",
      logo: "/images/baincapital.png",
    },
    {
      title: "Software Engineer Intern",
      organization: "AutoGrid",
      period: "Jun 2022 — Aug 2022",
      description: [],
      type: "technical",
      logo: "/images/autogrid.png",
    },
    {
      title: "Product Manager",
      organization: "Hyperproof",
      period: "Jul 2021 — Aug 2021",
      description: [],
      type: "technical",
      logo: "/images/hyperproof.png",
    },
    {
      title: "Distressed Credit Summer Analyst",
      organization: "DSC Meridian Capital",
      period: "May 2021 — Jun 2021",
      description: [],
      type: "finance",
      logo: "/images/dscmeridian.png",
    },
  ],
  otherExperiences: [
    {
      title: "Managing Director of Sourcing",
      organization: "Harvard Undergraduate Capital Partners",
      period: "Feb 2021 — May 2022",
      detail: "Previously Sourcing Principal and Sourcing Analyst",
      category: "finance",
      logo: "/images/hucp.png",
    },
    {
      title: "L/S Equity Analyst",
      organization: "The Charles River Growth Fund",
      period: "Sep 2021 — May 2022",
      category: "finance",
      logo: "/images/crgf.png",
    },
    {
      title: "Garcia Research Scholar",
      organization: "Stony Brook University",
      period: "Jul 2019 — Aug 2019",
      detail: "Studied electrolytes and carbon-based electrodes for supercapacitors; accepted for poster presentation at National ACS Spring 2020 Meeting",
      category: "research",
      logo: "/images/stonybrook.png",
    },
    {
      title: "Research Intern",
      organization: "University of Akron",
      period: "Jul 2018 — Aug 2018",
      detail: "Conducted research on self-cleaning properties of geckos' toe pads in the Polymer Science and Engineering Department",
      category: "research",
      logo: "/images/akron.png",
    },
  ],
  education: [
    {
      school: "Harvard University",
      degree: "Bachelor of Arts, Computer Science",
      period: "2020 — 2024",
      logo: "/images/harvard.png",
      activities: [
        "Harvard Undergraduate Capital Partners",
        "Harvard Financial Analysts Club",
        "Charles River Growth Fund",
        "Harvard Blockchain Club",
        "Harvard Product Lab",
        "Harvard Rocket Propulsion Group",
        "Club Squash",
      ],
      coursework: [
        "Intro to Machine Learning (6.390 @ MIT)",
        "Intro to Algorithms and their Limitations (CS 120)",
      ],
    },
    {
      school: "The Juilliard School",
      degree: "Pre-College, Viola",
      period: "2014 — 2020",
      logo: "/images/juilliard.png",
    },
    {
      school: "Massachusetts Institute of Technology",
      degree: "Mathematics",
      period: "2019 — 2020",
      logo: "/images/mit.png",
    },
    {
      school: "Greenwich High School",
      degree: "High School Diploma",
      period: "2016 — 2020",
      logo: "/images/greenwich.png",
    },
  ],
  honors: [
    "National AP Scholar",
    "National Merit Scholar Finalist",
    "U.S. Squash Scholar-Athlete Award",
    "Headmaster Award",
    "Semi-Finalist in M3 Math Modeling Competition",
  ],
  projects: [
    {
      title: "Housing Wars",
      description:
        "A web application for ranking Harvard upperclassmen houses across six categories including spaciousness, convenience, amenities, cleanliness, community, and dining hall quality. Built as a CS50 final project with user authentication, database persistence, and real-time ranking aggregation.",
      techStack: ["Python", "Flask", "SQLite", "Bootstrap", "Jinja"],
      links: [
        { label: "Demo Video", url: "https://youtu.be/TlQBLNrnanw" },
        { label: "GitHub", url: "https://github.com/Nyle-G/Genius-Hour" },
      ],
    },
  ],
  skills: [
    {
      category: "Technical",
      items: ["Python", "JavaScript", "TypeScript", "React", "SQL", "Flask", "Next.js", "Machine Learning", "MatLab", "Git"],
    },
    {
      category: "Finance",
      items: [
        "M&A Advisory",
        "Financial Modeling",
        "Valuation (DCF, Comps, Precedents)",
        "Private Equity",
        "Distressed Credit",
        "Due Diligence",
        "Market Research",
        "Pitch Books",
        "Deal Sourcing",
      ],
    },
    {
      category: "Tools",
      items: ["Excel", "Bloomberg", "Capital IQ", "PowerPoint", "VS Code"],
    },
  ],
  socialLinks: [
    { platform: "GitHub", url: "https://github.com/Nyle-G", icon: "github" },
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/nyle-g-540b26126/", icon: "linkedin" },
    { platform: "Email", url: "mailto:nylegarg100@gmail.com", icon: "mail" },
  ],
};
