import {
  FaAws,
  FaCode,
  FaDatabase,
  FaGithub,
  FaJava,
  FaLinkedin,
  FaNodeJs,
  FaPython,
  FaReact,
} from 'react-icons/fa';
import {
  SiExpress,
  SiFirebase,
  SiFlask,
  SiJupyter,
  SiLeetcode,
  SiMongodb,
  SiMysql,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiStreamlit,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si';
import { TbBrandVscode, TbChartDots, TbDrone, TbSchool } from 'react-icons/tb';
import { FiAward, FiCpu, FiUsers } from 'react-icons/fi';

export const profile = {
  name: 'Shivam Raj',
  email: 'shivamraj.connect@gmail.com',
  academicEmail: 'shra23cs@cmrit.ac.in',
  phone: '+91 9060585751',
  location: 'Bengaluru, India',
  github: 'https://github.com/shivamrajsr07',
  linkedin: 'https://www.linkedin.com/in/impressiveboy',
  leetcode: 'https://leetcode.com/u/shra23cs/',
  resume: '/Shivam_Raj_Resume.pdf',
};

export const navItems = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Achievements', 'achievements'],
  ['Contact', 'contact'],
];

export const roles = ['Software Engineer', 'AI/ML Engineer', 'Full Stack Developer', 'Problem Solver'];

export const stats = [
  { label: 'CGPA', value: '8.69' },
  { label: 'Hackathon finalist', value: 'SIH 2024' },
  { label: 'Graduation', value: '2027' },
];

export const skills = [
  { group: 'Languages', icon: FaCode, items: [{ name: 'Java', icon: FaJava }, { name: 'Python', icon: FaPython }] },
  { group: 'Frameworks', icon: FiCpu, items: [{ name: 'Flask', icon: SiFlask }] },
  {
    group: 'Libraries',
    icon: TbChartDots,
    items: [
      { name: 'NumPy', icon: SiNumpy },
      { name: 'Pandas', icon: SiPandas },
      { name: 'Matplotlib', icon: TbChartDots },
      { name: 'Scikit-learn', icon: SiScikitlearn },
    ],
  },
  { group: 'Frontend', icon: FaReact, items: [{ name: 'React', icon: FaReact }, { name: 'Tailwind CSS', icon: SiTailwindcss }] },
  { group: 'Backend', icon: FaNodeJs, items: [{ name: 'Node.js', icon: FaNodeJs }, { name: 'Express', icon: SiExpress }] },
  { group: 'Databases', icon: FaDatabase, items: [{ name: 'MySQL', icon: SiMysql }, { name: 'MongoDB', icon: SiMongodb }] },
  {
    group: 'Tools',
    icon: TbBrandVscode,
    items: [
      { name: 'Git', icon: FaCode },
      { name: 'GitHub', icon: FaGithub },
      { name: 'VS Code', icon: TbBrandVscode },
      { name: 'Ubuntu', icon: FaCode },
      { name: 'Jupyter', icon: SiJupyter },
      { name: 'Eclipse', icon: FaCode },
    ],
  },
];

export const projects = [
  {
    title: 'AI Interview Analyzer',
    category: 'AI/ML',
    description:
      'AI-driven interview evaluation platform that analyzes video interviews with computer vision and speech processing to assess communication skills, confidence, eye contact, and behavioral patterns.',
    impact:
      'Integrated facial landmark detection, body language analysis, speech sentiment analysis, anxiety detection, automated feedback, performance metrics, and an AI-generated interview score.',
    stack: ['Python', 'Streamlit', 'OpenCV', 'NumPy', 'Pandas', 'Machine Learning'],
    tone: 'from-mint/30 via-sky/20 to-coral/20',
    icon: SiStreamlit,
  },
  {
    title: 'EventPulse AI',
    category: 'Security',
    description:
      'Event-driven SOC analysis platform processing Windows Defender telemetry with real-time attack chain visualization and offline AI-assisted threat analysis.',
    impact:
      'Implemented analytics dashboards, geospatial heatmaps, event simulation, and a voice-guided assistant with a React frontend and FastAPI backend over REST APIs.',
    stack: ['React', 'FastAPI', 'REST APIs', 'Windows Defender Telemetry', 'Dashboards', 'AI Threat Analysis'],
    tone: 'from-sky/30 via-mint/20 to-white/10',
    icon: FiCpu,
  },
  {
    title: 'Deadline Guardian AI',
    category: 'Full Stack',
    description:
      'Full-stack AI productivity platform that assists users in planning, prioritizing, scheduling, and completing tasks before deadlines are missed.',
    impact:
      'Integrated Gemini-powered agents for task decomposition, dynamic scheduling, priority optimization, recovery planning, and personalized productivity recommendations.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Firebase'],
    tone: 'from-coral/30 via-mint/20 to-sky/20',
    icon: SiFirebase,
  },
];

export const experience = [
  {
    company: 'Airbounds',
    role: 'Drone Technology Intern',
    period: 'Sept 2025 - Oct 2025',
    icon: TbDrone,
    points: [
      'Developed and optimized 3D UAV models for aerodynamic simulation and performance optimization.',
      'Executed connectivity testing, mission validation, and performance analysis to enhance drone communication reliability and flight operations.',
      'Worked with UAV systems, aerodynamic simulation, drone testing, and mission validation workflows.',
    ],
  },
];

export const education = [
  {
    title: 'Bachelor of Engineering - Computer Science & Engineering',
    place: 'CMR Institute of Technology, Bengaluru',
    meta: 'CGPA: 8.69 | 2027 (Pursuing)',
    icon: TbSchool,
  },
];

export const achievements = [
  {
    title: 'Smart India Hackathon 2024 Grand Finale',
    detail: 'Selected as a Grand Finalist and collaborated on an innovative technology solution for a real-world problem.',
    icon: FiAward,
  },
  {
    title: 'HackWithInfy 2026 Round 2',
    detail: 'Qualified the national coding assessment and advanced to Round 2 of Infosys’ flagship programming competition.',
    icon: FaCode,
  },
  {
    title: 'NASA International Space Apps Challenge 2025',
    detail: 'Participated as a Galactic Problem Solver in Bengaluru on technology-driven solutions for space and Earth challenges.',
    icon: FiCpu,
  },
  {
    title: 'Patent Filed',
    detail:
      'Filed Micro-Environment Allergen Detection and Mitigation System for Vehicles, an AI-based in-vehicle allergen monitoring and mitigation system under examination.',
    icon: FiAward,
  },
];

export const leadership = [
  {
    title: 'Class Representative',
    period: '2023 - Present',
    detail: 'Coordinated communication between students and faculty while addressing academic and administrative concerns.',
    icon: FiUsers,
  },
  {
    title: 'Student Placement Coordinator - CSE',
    detail: 'Assisted campus recruitment drives and facilitated communication between recruiters and students.',
    icon: FiUsers,
  },
  {
    title: 'National-Level Hackathon Organizer',
    detail: 'Managed event planning and participant engagement for a national-level hackathon and technical events.',
    icon: FaCode,
  },
  {
    title: 'NSS Volunteer',
    detail:
      'Volunteered in blood donation camps, eye check-up camps, Pulse Polio immunization, environmental awareness, water conservation, and school outreach.',
    icon: FiUsers,
  },
  {
    title: 'Cloud & AI Events',
    detail:
      'Attended AWS Summit 2026 Bengaluru, Microsoft Azure Cloud event, Agentic AI Workshop, Manufacturing & Industry Innovation Event, and Startup Meetup Bengaluru.',
    icon: FaAws,
  },
];

export const socialLinks = [
  { label: 'GitHub', href: profile.github, icon: FaGithub },
  { label: 'LinkedIn', href: profile.linkedin, icon: FaLinkedin },
  { label: 'LeetCode', href: profile.leetcode, icon: SiLeetcode },
];
