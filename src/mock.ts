export interface Personal {
  name: string;
  title: string;
  tagline: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  location: string;
  bio: string;
  profileImage: string | null;
}

export interface Skills {
  design: string[];
  development: string[];
  tools: string[];
  languages: string[];
}

export interface Experience {
  id: number;
  company: string;
  role: string;
  duration: string;
  location: string;
  responsibilities: string[];
}

export interface Project {
  id: number;
  name: string;
  description: string;
  technologies: string[];
  category: string;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  duration: string;
  location: string;
}

export interface PortfolioData {
  personal: Personal;
  skills: Skills;
  experience: Experience[];
  projects: Project[];
  education: Education;
  achievements: string[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "ASWATH S",
    title: "UI/UX Designer & Frontend Developer",
    tagline: "Crafting Beautiful & Functional Digital Experiences",
    email: "aswathkarthick75@gmail.com",
    phone: "+91 63838 39061",
    linkedin: "linkedin.com/in/aswath-ash-4b7a52291",
    github: "github.com/aswathkarthick75-collab",
    location: "Coimbatore, India",
    bio: "I'm a passionate UI/UX Designer and Frontend Developer with expertise in creating intuitive and visually appealing digital experiences. Currently pursuing B.Tech in AI & Data Science, I combine design thinking with technical skills to build responsive, accessible, and user-centered web applications.",
    // Add your profile picture path here
    // Example: profileImage: "/images/profile.jpg" or use a URL
    profileImage: "/images/profile.png"
  },
  
  skills: {
    design: ["UX Research", "Prototyping", "Interaction Design", "Visual Design", "Responsive Design", "Accessible Design"],
    development: ["HTML", "CSS", "JavaScript", "React.js", "Next.js", "Python"],
    tools: ["Figma", "Git", "GitHub"],
    languages: ["English (Professional)", "Tamil (Conversational)"]
  },
  
  experience: [
    {
      id: 1,
      company: "CodSoft",
      role: "Data Science Intern",
      duration: "May 2025 - Jun 2025",
      location: "Remote",
      responsibilities: [
        "Completed 5 tasks involving data preprocessing, analysis, and visualization",
        "Selected and worked on 3 datasets, achieving measurable accuracy in predictive modeling",
        "Designed visual dashboards and charts to communicate insights effectively"
      ]
    },
    {
      id: 2,
      company: "Internz Learn",
      role: "Python Developer Intern",
      duration: "May 2024 - Jun 2024",
      location: "Remote",
      responsibilities: [
        "Built a restaurant management project using Python for process automation",
        "Optimized data handling and improved operational efficiency",
        "Strengthened skills in Python programming and real-world application development"
      ]
    }
  ],
  
  projects: [
    {
      id: 1,
      name: "Atom Association Standalone",
      description: "Developed a responsive website for Atom Organisation with cleaner UI/UX, focusing on modern design principles and seamless user experience.",
      technologies: ["Figma", "React", "CSS"],
      category: "Web Development"
    },
    {
      id: 2,
      name: "Mobile Water App Prototype",
      description: "Designed and tested a mobile prototype with iterative user testing. Achieved 20% improvement in usability score after testing with 40 users.",
      technologies: ["Figma", "UX Research", "Prototyping"],
      category: "UX Design"
    },
    {
      id: 3,
      name: "AI Multi-Agent System",
      description: "Built an AI Multi-Agent System for a Hackathon challenge, demonstrating advanced problem-solving and AI integration capabilities.",
      technologies: ["Python", "AI/ML"],
      category: "AI Development"
    },
    {
      id: 4,
      name: "Medical Chatbot",
      description: "Developed a functional prototype of an AI-powered Medical Chatbot to assist users with basic health queries and information.",
      technologies: ["Python", "NLP", "AI"],
      category: "AI Development"
    }
  ],
  
  education: {
    institution: "Karunya Institute of Technology & Science",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Artificial Intelligence & Data Science",
    duration: "Aug 2023 - May 2027",
    location: "Coimbatore, India"
  },
  
  achievements: [
    "Built an AI Multi-Agent System for a Hackathon challenge",
    "Developed a functional prototype of an AI-powered Medical Chatbot",
    "Improved usability score by 20% through user-centered design testing",
    "Completed multiple internships in Data Science and Python Development"
  ]
};

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  [key: string]: unknown;
}

export interface ContactSubmissionResponse {
  success: boolean;
  message: string;
}

export const mockContactSubmission = (formData: ContactFormData): Promise<ContactSubmissionResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Mock form submission:', formData);
      resolve({ success: true, message: 'Message sent successfully!' });
    }, 1000);
  });
};
