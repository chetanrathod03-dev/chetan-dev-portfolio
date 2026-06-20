import { useState, useEffect } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  // Code2,
  // Database,
  // Server,
  Briefcase,
  GraduationCap,
  BookOpen,
  // Rocket,
  Menu,
  X,
  ExternalLink,
  ChevronRight,
  MapPin,
  Phone,
} from "lucide-react";
import { ContactForm } from "./components/ContactForm";
import { fetchProjects, fetchSkills } from "./services/supabaseClient";
import {
  FaPython,
  FaDocker,
  FaGithub,
  FaJs,
  FaGitAlt,
  FaLinux,
} from "react-icons/fa";
import {
  SiDjango,
  SiFastapi,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
} from "react-icons/si";

interface Project {
  id: string;
  title: string;
  description: string;
  tech_stack: string[];
  github_url: string;
  live_url?: string;
}

interface Skill {
  id: string;
  category: string;
  name: string;
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [projects, setProjects] = useState<Project[]>([]);
  // const [skillsByCategory, setSkillsByCategory] = useState<Record<string, string[]>>({});
  const [skillsByCategory, setSkillsByCategory] = useState({
    "Backend Development": [
      "Python",
      "Django",
      "FastAPI",
      "Django REST Framework",
      "REST APIs",
    ],
    Databases: ["PostgreSQL", "MySQL", "Redis"],
    "Machine Learning": [
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "Machine Learning",
      "Artificial Intelligence",
    ],
    "DevOps & Tools": ["Docker", "CI/CD", "Git", "GitHub", "Linux"],
    "Web Technologies": ["JavaScript", "HTML", "CSS"],
  });

  useEffect(() => {
    const loadData = async () => {
      const [projectsData, skillsData] = await Promise.all([
        fetchProjects(),
        fetchSkills(),
      ]);

      setProjects(projectsData);

      const grouped = skillsData.reduce(
        (acc: Record<string, string[]>, skill: Skill) => {
          if (!acc[skill.category]) {
            acc[skill.category] = [];
          }
          acc[skill.category].push(skill.name);
          return acc;
        },
        {},
      );
      setSkillsByCategory(grouped);
    };

    loadData();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "about",
        "skills",
        "projects",
        "experience",
        "education",
        "contact",
      ];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    // { name: 'Freelance', href: '#freelance' },
    { name: "Contact", href: "#contact" },
  ];

  const certificates = [
    "AWS Cloud 101 & Machine Learning Foundations",
    "Machine Learning with Python",
    "DevOps Foundation",
    "MySQL Server",
    "Python Programming",
    "Docker Containers Foundation",
    "PostgreSQL Certification",
  ];

  const skillIcons: Record<string, JSX.Element> = {
    Python: <FaPython className="text-blue-600" />,
    Django: <SiDjango />,
    FastAPI: <SiFastapi />,
    "Django REST Framework": <SiDjango />,
    PostgreSQL: <SiPostgresql />,
    MySQL: <SiMysql />,
    Redis: <SiRedis />,
    Docker: <FaDocker />,
    Git: <FaGitAlt />,
    GitHub: <FaGitAlt />,
    Linux: <FaLinux />,
    JavaScript: <FaJs />,
    NumPy: <SiNumpy />,
    Pandas: <SiPandas />,
    "Scikit-learn": <SiScikitlearn />,
    "Machine Learning": <SiScikitlearn />,
    "Artificial Intelligence": <SiScikitlearn />,
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16">
            <a href="#home" className="text-2xl font-bold text-gray-900">
              CR<span className="text-blue-600">.</span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                    activeSection === item.href.substring(1)
                      ? "text-blue-600"
                      : "text-gray-700"
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-6 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block text-gray-700 hover:text-blue-600 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/*====================================================================== ======================*/}

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center pt-32 pb-16 bg-gradient-to-br from-gray-50 to-blue-50"
      >
        <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center">
          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-4"
          >
            CHETAN RATHOD
          </motion.h1>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-2xl md:text-3xl font-semibold gradient-text mb-6"
          >
            Full Stack Developer | Python • Django • FastAPI
          </motion.h2>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6 mb-6 text-gray-600"
          >
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              Pune, India
            </div>

            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-blue-600" />
              7498371518
            </div>

            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-blue-600" />
              <a
                href="mailto:chetanrathodins03@gmail.com"
                className="text-blue-600 hover:underline"
              >
                chetan.rathodd03@gmail.com
              </a>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg text-gray-700 mb-10 leading-relaxed max-w-3xl mx-auto"
          >
            Backend Developer & Full Stack Developer specializing in building
            scalable web applications using Python, Django, and FastAPI.
            Experienced in developing REST APIs, optimizing databases, and
            integrating machine learning models into real-world applications.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            <a
              href="#contact"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition shadow-lg flex items-center gap-2"
            >
              Get In Touch
              <ChevronRight className="w-5 h-5" />
            </a>

            <a
              href="/Chetan_Rathod_Resume.pdf"
              download
              className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:border-blue-600 hover:text-blue-600 transition flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Download Resume
            </a>
          </motion.div>

          {/* Stats / Graph Cards */}
          {/* <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-6"
    >

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-3xl font-bold text-blue-600">10+</h3>
        <p className="text-gray-600 text-sm">Projects Built</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-3xl font-bold text-blue-600">1</h3>
        <p className="text-gray-600 text-sm">Internship</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-3xl font-bold text-blue-600">15+</h3>
        <p className="text-gray-600 text-sm">Technologies</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-3xl font-bold text-blue-600">BCA</h3>
        <p className="text-gray-600 text-sm">Graduate</p>
      </div>

    </motion.div> */}

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex justify-center gap-6 mt-10"
          >
            <a
              href="https://github.com/chetanrathod03-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white shadow-md hover:shadow-lg hover:scale-110 transition"
            >
              <Github className="w-6 h-6 text-gray-700" />
            </a>

            <a
              href="https://www.linkedin.com/in/chetan-rathod-1ba801409/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white shadow-md hover:shadow-lg hover:scale-110 transition"
            >
              <Linkedin className="w-6 h-6 text-blue-600" />
            </a>
          </motion.div>
        </div>
      </section>

      {/*====================================================================== ======================*/}

      {/* GitHub Activity */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-10">
            GitHub Contributions
          </h2>

          <div className="flex justify-center">
            <GitHubCalendar username="chetanrathod03-dev" />
          </div>
        </div>
      </section>

      {/*====================================================================== ======================*/}

      {/* About Section */}
      <section id="about" className="section-padding bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="flex justify-center"
          >
            <div className="relative w-72 h-84">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 rounded-2xl"
              />

              <img
                src="/image.png"
                alt="Chetan Rathod"
                className="relative w-full h-full object-cover rounded-2xl shadow-xl"
              />
            </div>
          </motion.div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              About Me
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-700 leading-relaxed mb-6"
            >
              I'm a{" "}
              <span className="font-semibold text-gray-900">
                Backend Developer{" "}
              </span>
              specializing in building scalable web applications using
              <span className="font-semibold">
                {" "}
                Python, Django, and FastAPI
              </span>
              . I focus on designing secure REST APIs, optimizing databases, and
              developing efficient backend architectures.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-lg text-gray-700 leading-relaxed mb-8"
            >
              I recently completed my
              <span className="font-semibold">
                {" "}
                Bachelor of Computer Applications (BCA)
              </span>
              from{" "}
              <span className="font-semibold">
                Indira College of Commerce and Science
              </span>
              . I also completed a backend development internship at
              <span className="font-semibold"> Payplex Solutions</span>, where I
              worked on API development and machine learning integration.
            </motion.p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "10+", label: "Projects Built" },
                { value: "1", label: "Internship Experience" },
                { value: "15+", label: "Technologies" },
                { value: "BCA", label: "Computer Applications" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition"
                >
                  <h3 className="text-2xl font-bold text-blue-600">
                    {item.value}
                  </h3>

                  <p className="text-gray-700 text-sm">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/*====================================================================== ======================*/}

      {/* Skills Section */}
      <section id="skills" className="section-padding bg-gray-50">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center"
          >
            Skills & Expertise
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skillsByCategory).map(
              ([category, items], index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
                >
                  {/* Category Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.2 }}
                      className="w-2 h-2 bg-blue-600 rounded-full"
                    />
                    {category}
                  </h3>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill, skillIndex) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: skillIndex * 0.05 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.1 }}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition"
                      >
                        {skillIcons[skill]}
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ),
            )}
          </div>
        </motion.div>
      </section>

      {/*====================================================================== ======================*/}

      {/* Tech Stack Section */}
      <section className="section-padding bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto text-center"
        >
          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-12"
          >
            Tech Stack
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 justify-items-center">
            {[
              {
                icon: <FaPython size={30} className="text-blue-600" />,
                name: "Python",
                level: 90,
              },
              { icon: <SiDjango size={30} />, name: "Django", level: 85 },
              { icon: <SiFastapi size={30} />, name: "FastAPI", level: 80 },
              {
                icon: <SiPostgresql size={30} />,
                name: "PostgreSQL",
                level: 75,
              },
              { icon: <SiMysql size={30} />, name: "MySQL", level: 75 },
              { icon: <FaDocker size={30} />, name: "Docker", level: 80 },
              { icon: <FaGithub size={30} />, name: "GitHub", level: 85 },
              { icon: <SiRedis size={30} />, name: "Redis", level: 70 },
              { icon: <FaJs size={30} />, name: "JavaScript", level: 65 },
            ].map((tech, index) => {
              const radius = 40;
              const circumference = 2 * Math.PI * radius;

              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1, y: -6 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative w-24 h-24">
                    <svg className="w-full h-full -rotate-90">
                      {/* background circle */}
                      <circle
                        cx="48"
                        cy="48"
                        r={radius}
                        stroke="#e5e7eb"
                        strokeWidth="8"
                        fill="transparent"
                      />

                      {/* animated progress */}
                      <motion.circle
                        cx="48"
                        cy="48"
                        r={radius}
                        stroke="#2563eb"
                        strokeWidth="8"
                        fill="transparent"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        whileInView={{
                          strokeDashoffset:
                            circumference - (circumference * tech.level) / 100,
                        }}
                        transition={{ duration: 1.4 }}
                        viewport={{ once: true }}
                      />
                    </svg>

                    {/* icon center */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      {tech.icon}
                    </div>
                  </div>

                  <span className="mt-3 text-gray-800 font-medium">
                    {tech.name}
                  </span>

                  <span className="text-blue-600 text-sm font-semibold">
                    {tech.level}%
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/*====================================================================== ======================*/}

      {/* Projects Section */}
      <section id="projects" className="section-padding bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Title */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center"
          >
            Featured Projects
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.length > 0 ? (
              projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.03 }}
                  className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-600 transition-all hover:shadow-xl group"
                >
                  {/* Project Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {(project.tech_stack || []).map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: techIndex * 0.05 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.1 }}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm font-medium"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-5 mt-4">
                    <motion.a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-800 transition"
                    >
                      GitHub
                      <ExternalLink className="w-4 h-4" />
                    </motion.a>

                    {project.live_url && (
                      <motion.a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        className="inline-flex items-center gap-2 text-green-600 font-medium hover:text-green-800 transition"
                      >
                        Live Demo
                        <ExternalLink className="w-4 h-4" />
                      </motion.a>
                    )}
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center text-gray-500">
                Loading projects...
              </div>
            )}
          </div>
        </motion.div>
      </section>

      {/*====================================================================== ======================*/}

      {/* Experience Section */}
      <section id="experience" className="section-padding bg-gray-50">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center"
          >
            Professional Experience
          </motion.h2>

          {/* Experience Card */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-white rounded-xl shadow-md p-8 border-l-4 border-blue-600 hover:shadow-xl transition"
          >
            <div className="flex items-start gap-4">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="p-3 bg-blue-100 rounded-lg flex-shrink-0"
              >
                <Briefcase className="w-8 h-8 text-blue-600" />
              </motion.div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-1">
                  Backend Developer
                </h3>

                <p className="text-blue-600 font-medium mb-2">
                  Payplex Solutions
                </p>

                <p className="text-gray-600 mb-6 font-medium">
                  July 2025 – October 2025
                </p>

                <ul className="space-y-3 text-gray-700">
                  {[
                    "Designed and optimised RESTful APIs with FastAPI and PostgreSQL, improving performance through query optimisation and indexing.",
                    "Developed and deployed predictive ML models integrated into backend APIs for real-time automation.",
                    "Built reusable backend modules, asynchronous endpoints, and Docker-based environments.",
                    "Delivered full-stack features using Django/FastAPI with HTML, CSS, and JavaScript dashboards.",
                    "Collaborated in Agile sprints using Git/GitHub and resolved backend and ML integration challenges.",
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.15 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-2"
                    >
                      <ChevronRight className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />

                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/*====================================================================== ======================*/}

      {/* Education Section */}
      <section id="education" className="section-padding bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center"
          >
            Education & Certifications
          </motion.h2>

          <div className="space-y-8">
            {/* Education Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Bachelor of Computer Applications",
                  school: "Indira College of Commerce and Science",
                  year: "2022 – 2025",
                  score: "CGPA: 7.38",
                },
                {
                  title: "Higher Secondary Certificate (HSC)",
                  school: "Late Mohanlal Purohit Jr. College",
                  year: "2021",
                  score: "88%",
                },
                {
                  title: "Secondary School Certificate (SSC)",
                  school: "S. Sangita Devi School",
                  year: "2019",
                  score: "57.40%",
                },
              ].map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className="bg-gradient-to-br from-blue-50 to-white rounded-xl shadow-md p-6 border-2 border-blue-100 hover:shadow-xl transition"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.2 }}
                      className="p-2 bg-blue-600 rounded-lg"
                    >
                      <GraduationCap className="w-5 h-5 text-white" />
                    </motion.div>

                    <h3 className="text-lg font-bold text-gray-900">
                      {edu.title}
                    </h3>
                  </div>

                  <p className="text-blue-600 font-medium text-sm">
                    {edu.school}
                  </p>

                  <p className="text-gray-600 text-sm mt-1">{edu.year}</p>

                  <p className="text-gray-700 font-medium mt-2">{edu.score}</p>
                </motion.div>
              ))}
            </div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md p-8 border-2 border-gray-200"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-blue-600" />
                Professional Certifications
              </h3>

              <div className="grid md:grid-cols-2 gap-4">
                {certificates.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.04 }}
                    className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg hover:shadow-sm transition"
                  >
                    <ChevronRight className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />

                    <span className="text-gray-700 font-medium">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/*====================================================================== ======================*/}

      {/* Services & Freelance Section */}
      <section
        id="services"
        className="section-padding bg-gradient-to-br from-gray-50 to-blue-50"
      >
        <div className="max-w-6xl mx-auto">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Services Expertise
            </h2>

            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              I help startups and businesses build scalable backend systems,
              REST APIs, and data-driven applications using Python, Django, and
              FastAPI.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: "REST API Development",
                desc: "Develop secure and scalable APIs using Django REST Framework and FastAPI.",
                icon: "⚡",
              },
              {
                title: "Backend System Development",
                desc: "Build reliable backend architectures for SaaS platforms and web applications.",
                icon: "🖥️",
              },
              {
                title: "Database Design & Optimization",
                desc: "Design optimized PostgreSQL and MySQL databases with high performance queries.",
                icon: "🗄️",
              },
              {
                title: "Machine Learning Integration",
                desc: "Integrate ML models into backend systems for predictions and automation.",
                icon: "🤖",
              },
              {
                title: "API Integrations",
                desc: "Connect external APIs like payment gateways, AI services, and analytics tools.",
                icon: "🔗",
              },
              {
                title: "Deployment & DevOps",
                desc: "Deploy scalable applications using Docker, CI/CD pipelines, and cloud infrastructure.",
                icon: "🚀",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
              >
                <div className="text-3xl mb-4">{service.icon}</div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-600">{service.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-md p-8 text-center"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Let's Build Something Amazing 🚀
            </h3>

            <p className="text-gray-600 mb-6">
              Have a project idea or need a backend developer? I'm available for
              freelance work and collaborations.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#contact"
                className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
              >
                Start a Project
              </a>

              <a
                href="mailto:chetan.rathodd03@gmail.com"
                className="px-8 py-3 border border-gray-300 rounded-lg font-medium hover:border-blue-600 hover:text-blue-600 transition"
              >
                Email Me
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/*====================================================================== ======================*/}

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-gray-900 text-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-10 text-center"
          >
            Let's Work Together
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>

              <p className="text-gray-300 mb-8 leading-relaxed">
                I'm actively seeking opportunities in Software Development and
                Backend Engineering. Feel free to reach out to discuss projects,
                collaborations, or career opportunities.
              </p>

              <div className="space-y-4">
                {/* Email */}
                <motion.a
                  whileHover={{ x: 5 }}
                  href="mailto:chetan.rathodd03@gmail.com"
                  className="flex items-center gap-3 text-gray-300 hover:text-blue-400 transition"
                >
                  <Mail className="w-5 h-5" />
                  chetan.rathodd03@gmail.com
                </motion.a>

                {/* Phone */}
                <motion.a
                  whileHover={{ x: 5 }}
                  href="tel:+917498371518"
                  className="flex items-center gap-3 text-gray-300 hover:text-blue-400 transition"
                >
                  <Phone className="w-5 h-5" />
                  +91 7498371518
                </motion.a>

                {/* Location */}
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 text-gray-300"
                >
                  <MapPin className="w-5 h-5" />
                  Pune, Maharashtra, India
                </motion.div>

                {/* Social Links */}
                <div className="flex gap-4 mt-8">
                  <motion.a
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    href="https://github.com/chetanrathod03-dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gray-800 rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    <Github className="w-6 h-6" />
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    href="https://www.linkedin.com/in/chetan-rathod-5b229325a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gray-800 rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    <Linkedin className="w-6 h-6" />
                  </motion.a>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <ContactForm />
            </motion.div>
          </div>
        </motion.div>
      </section>
      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-8 text-center">
        <p>© 2026 Chetan Rathod. All rights reserved.</p>
        <p className="text-sm mt-2">
          Backend Developer | Python | Django | FastAPI
        </p>
      </footer>
    </div>
  );
}

export default App;
