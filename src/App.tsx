import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import portraitImage from "./assets/Jahan.jpeg";
import skillnestImage from "./assets/skillnest.jpg";
import pharmacyImage from "./assets/pharmacy.jpg";
import finhubImage from "./assets/finhub.jpg";
import jgeneratorImage from "./assets/jgenerator.jpg";
import schoolFinanceImage from "./assets/schoolfinance.jpg";
import restaurantImage from "./assets/restaurant.jpg";
import carouselImage from "./assets/carousel.jpg";
import "./App.css";

const skillGroups = [
  {
    title: "Frontend Development",
    items: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "React Native",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend and Database",
    items: [
      "REST APIs",
      "Server-side development",
      "Node.js",
      "Supabase",
      "PostgreSQL",
      "Database design and migrations",
      "Authentication and authorization",
    ],
  },
  {
    title: "Mobile Development",
    items: ["Flutter", "Dart", "Firebase"],
  },
  {
    title: "Development Tools",
    items: ["Git", "GitHub", "VS Code", "Cursor"],
  },
];

const projects = [
  {
    id: "skillnest",
    title: "SkillNest – Training Academy Portal",
    description:
      "A training academy management and learning portal designed to manage courses, batches, students, instructors, attendance, fees, and learning activities.",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Supabase Auth",
      "Framer Motion",
      "Zod",
      "React Hook Form",
      "Recharts",
    ],
    features: [
      "Role-based admin, instructor, and student workspaces",
      "Course builder with modules, lessons, and resources",
      "Attendance, enrollment, and fee management",
      "Assignments, quizzes, and certificates",
      "Messaging, announcements, and notifications",
      "Analytics dashboards with CSV and PDF reports",
    ],
    github: "https://github.com/Jahan3988/SkillNest_Alchemistdigitalsolution",
    demo: null,
    image: skillnestImage,
  },
  {
    id: "pharmacy",
    title: "Smart Pharmacy Management System",
    description:
      "An intelligent pharmacy management platform for inventory, procurement, purchase orders, AI-powered invoice scanning, stock reconciliation, point-of-sale billing, customer returns, and stock alerts.",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Supabase",
      "PostgreSQL",
      "Gemini AI",
      "Tailwind CSS",
    ],
    features: [
      "Role-based access for admins and cashiers",
      "Inventory, batches, and stock movements",
      "Purchase orders and supplier returns",
      "Point-of-sale billing with receipts",
      "Customer returns and credit notes",
      "Expiry and low-stock alerts",
    ],
    github:
      "https://github.com/Jahan3988/smart-pharmacy-management-system_AlchemistDigitalSolution",
    demo: null,
    image: pharmacyImage,
  },
  {
    id: "finhub",
    title: "Automated Live Financial & Market Rates Hub",
    description:
      "A financial market data platform designed to collect, process, store, and display market rates, including gold, silver, currencies, petroleum, cryptocurrency, and stocks.",
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "REST APIs",
      "ETL",
    ],
    features: [
      "Aggregated and normalized market observations",
      "Source attribution and freshness tracking",
      "Supabase PostgreSQL storage",
      "Read-only market dashboard and charts",
      "Calculators and ticker widget",
      "Protected administrator console",
    ],
    github:
      "https://github.com/Jahan3988/Automated-Live-Financial-Market-Rates-Hub_Alchemistdigitalsolution",
    demo: null,
    image: finhubImage,
  },
  {
    id: "jgenerator",
    title: "J-Generator",
    description:
      "A web-based project generation platform built with Next.js, React, and TypeScript. The repository currently presents the product concept and marketing site.",
    technologies: ["Next.js", "React", "TypeScript"],
    features: [
      "Product landing page and workflow presentation",
      "Idea-to-software concept and templates",
      "Responsive interface with theme toggle",
      "Built with Next.js App Router",
    ],
    github: "https://github.com/Jahan3988/j-generator",
    demo: "https://j-generator.vercel.app",
    image: jgeneratorImage,
  },
  {
    id: "schoolfinance",
    title: "School Finance Management System",
    description:
      "A web-based school finance application for managing students, monthly fee vouchers, fee payments, receipts, and financial reports. Data access is protected by PostgreSQL Row Level Security and server-side authorization.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Supabase",
      "PostgreSQL",
      "React Hook Form",
      "Zod",
      "Recharts",
    ],
    features: [
      "Student records with class and section filters",
      "Monthly fee voucher generation with due dates",
      "Full and partial payments with unique receipts",
      "Dashboard for collected, pending, and overdue fees",
      "Monthly, class-wise, and defaulters reports",
      "Printable A4 fee challans and payment receipts",
    ],
    github:
      "https://github.com/Jahan3988/school_finance_AlchemistDigitalSolution",
    demo: null,
    image: schoolFinanceImage,
  },
  {
    id: "restaurant",
    title: "Restaurant Mobile App",
    description:
      "A Flutter mobile app for a restaurant menu. Users can browse dishes by category, view dish details, add dishes, place orders, and view an order report.",
    technologies: ["Flutter", "Dart", "Material UI"],
    features: [
      "Menu list with category filter",
      "Dish cards with price, rating, and time",
      "Add new dishes from the app",
      "Cart with customer name and order confirmation",
      "Order report screen",
      "Animated gradient background",
    ],
    github: "https://github.com/Jahan3988/Restaurant_app",
    demo: null,
    image: restaurantImage,
  },
  {
    id: "carousel",
    title: "Circular Carousel App",
    description:
      "A Flutter photo app that shows images in a circular carousel. Users can rotate the carousel and capture, replace, or delete photos from the device.",
    technologies: ["Flutter", "Dart", "image_picker"],
    features: [
      "Circular arrangement of photo thumbnails",
      "Rotate left and right to change the selected photo",
      "Capture a new photo with the camera",
      "Replace the current photo from the gallery",
      "Delete the current photo",
      "Animated background preview of the selected photo",
    ],
    github: "https://github.com/Jahan3988/circular_carousel_app",
    demo: null,
    image: carouselImage,
  },
];

const experience = [
  {
    period: "Current",
    company: "Company name to be added",
    position: "Software Engineering Intern",
    description:
      "Current position. Responsibilities and achievements to be added once verified.",
    current: true,
  },
  {
    period: "15/12/2016 – 20/12/2018",
    company: "Naveen Primary School",
    position: "Computer Instructor",
    description:
      "Taught basic computer skills to primary students, managed computer labs, and evaluated student performance.",
  },
  {
    period: "20/10/2015 – 27/10/2017",
    company: "Mahtaab Learning Center",
    position: "English Instructor",
    description:
      "Taught English to students of various age groups, created lesson plans, and provided student support.",
  },
  {
    period: "26/12/2018 – 01/04/2021",
    company: "Etisalat Telecommunications Company",
    position: "Customer Care Representative",
    description:
      "Provided customer support for mobile services and handled billing issues and technical inquiries.",
  },
  {
    period: "05/01/2022 – 31/12/2022",
    company: "Mico Quebec Logistics Company",
    position: "Data Entry Clerk",
    description:
      "Entered and maintained accurate data, processed documents, and coordinated data submission.",
  },
  {
    period: "21/04/2024 – 05/01/2025",
    company: "Bakhtar University",
    position: "Library Officer",
    description:
      "Managed book checkouts, assisted with research, coordinated library events, and maintained collections.",
  },
];

const languages = [
  { name: "English", level: "Fluent" },
  { name: "Pashto", level: "Native" },
  { name: "Dari", level: "Native" },
  { name: "Urdu", level: "Native" },
];

const portfolioEmail = "janzebking99@gmail.com";
const portfolioEmailSubject = "Portfolio Inquiry";

const portfolioEmailBody =
  "Hello Jahanzeb,\n\nI came across your portfolio and would like to get in touch.";

const mailtoHref = `mailto:${portfolioEmail}?subject=${encodeURIComponent(
  portfolioEmailSubject
)}&body=${encodeURIComponent(portfolioEmailBody)}`;

const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  portfolioEmail
)}&su=${encodeURIComponent(
  portfolioEmailSubject
)}&body=${encodeURIComponent(portfolioEmailBody)}`;

const STORAGE_KEY = "portfolio-inquiries";

const githubProfileUrl = "https://github.com/Jahan3988";
const linkedinProfileUrl =
  "https://www.linkedin.com/in/jahanzeb-khan-0b4718174";

const emailjsConfig = {
  serviceId: "service_zmsjum2",
  templateId: "template_snol2vh",
  publicKey: "qw653HQp_RnhQmieX",
};

function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [scrollProgress, setScrollProgress] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Web Development",
    projectType: "Business Website",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const [savedInquiries, setSavedInquiries] = useState<
    Array<{
      name: string;
      email: string;
      service: string;
      projectType: string;
      message: string;
      createdAt: string;
    }>
  >([]);

  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
      try {
        setSavedInquiries(JSON.parse(stored));
      } catch {
        setSavedInquiries([]);
      }
    }
  }, []);

  useEffect(() => {
    const updateScrollProgress = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrollProgress(
        maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0
      );
    };

    updateScrollProgress();

    window.addEventListener("scroll", updateScrollProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateScrollProgress);

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);

  const saveInquiry = (inquiry: {
    name: string;
    email: string;
    service: string;
    projectType: string;
    message: string;
    createdAt: string;
  }) => {
    const existing = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    const updated = [inquiry, ...existing].slice(0, 10);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    setSavedInquiries(updated);
  };

  const handleInputChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setIsSubmitting(true);
    setSubmitted(false);
    setSuccessMessage("");

    const inquiry = {
      name: formData.name,
      email: formData.email,
      service: formData.service,
      projectType: formData.projectType,
      message: formData.message,
      createdAt: new Date().toISOString(),
    };

    saveInquiry(inquiry);

    const emailMessage = `
Portfolio Inquiry

Name: ${formData.name}
Email: ${formData.email}

Service Needed: ${formData.service}
Project Type: ${formData.projectType}

Project Details:
${formData.message}
`.trim();

    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          to_name: "Jahanzeb Khan",
          from_name: formData.name,
          message: emailMessage,
          reply_to: formData.email,
        },
        emailjsConfig.publicKey
      );

      setSuccessMessage(
        "Your message has been sent successfully. Thank you for getting in touch!"
      );

      setSubmitted(true);
    } catch (error) {
      console.error("EmailJS send failed:", error);

      setSuccessMessage(
        "Your inquiry was saved locally, but the email could not be sent. Please check your EmailJS settings and try again."
      );

      setSubmitted(true);
    }

    setIsSubmitting(false);

    setFormData({
      name: "",
      email: "",
      service: "Web Development",
      projectType: "Business Website",
      message: "",
    });
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div
      className={`portfolio theme-${theme}`}
      style={
        {
          "--scroll-progress": scrollProgress,
        } as React.CSSProperties
      }
    >
      <div className="star-field" aria-hidden="true">
        {Array.from({ length: 34 }, (_, index) => (
          <span key={index} />
        ))}
      </div>

      <div className="sunrise-disc" aria-hidden="true" />

      <div className="signal-lines" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <nav className="navbar">
        <a href="#home" className="logo">
          J<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <a
            href={githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>

        <button
          type="button"
          className="theme-toggle"
          onClick={() =>
            setTheme((current) =>
              current === "dark" ? "light" : "dark"
            )
          }
        >
          {theme === "dark" ? "Light" : "Dark"}
        </button>
      </nav>

      <main>
        <section id="home" className="hero">
          <img
            className="hero-photo"
            src={portraitImage}
            alt="Jahanzeb Khan"
          />

          <div className="hero-glow hero-glow-one"></div>
          <div className="hero-glow hero-glow-two"></div>

          <motion.div
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <div className="hero-badge">Available for new builds</div>

            <p className="eyebrow">SOFTWARE ENGINEER</p>

            <h1 className="hero-name">
              <span>Jahanzeb Khan</span>
              <small>
                Building practical full-stack web and mobile applications
              </small>
            </h1>

            <p className="hero-description">
              I am a Software Engineer with experience in frontend
              development, backend development, database management, and
              mobile application development. I build real-world full-stack
              applications using JavaScript, TypeScript, React.js, Next.js,
              Node.js, Supabase, PostgreSQL, Flutter, and React Native.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                View projects
              </a>

              <a href="#contact" className="secondary-button">
                Contact me
              </a>

              <a
                href={githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-button"
              >
                GitHub
              </a>
            </div>

            <div className="hero-telemetry" aria-label="Current status">
              <span>SYS.STATUS</span>
              <strong>OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES</strong>
              <i />
            </div>
          </motion.div>

          <div className="hero-console" aria-hidden="true">
            <div className="console-topline">
              <span>LIVE / 2026</span>
              <span>JK-001</span>
            </div>
            <div className="console-portrait">
              <img src={portraitImage} alt="" />
              <div className="reticle reticle-one" />
              <div className="reticle reticle-two" />
              <span className="console-crosshair">+</span>
            </div>
            <div className="console-readout">
              <span>BUILD PROFILE</span>
              <strong>HUMAN / CODE / IMPACT</strong>
              <small>DATA STREAM NOMINAL</small>
            </div>
          </div>
        </section>

        <motion.section
          id="about"
          className="section about"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
        >
          <div className="section-heading">
            <p className="eyebrow">01 — ABOUT ME</p>
            <h2>Software Engineer and Computer Science graduate.</h2>
          </div>

          <div className="about-grid">
            <div className="about-text">
              <p>
                I am a highly motivated Computer Science graduate with
                strong foundations in solving technical problems and
                full-stack development.
              </p>

              <p>
                I am passionate about coding, problem-solving, and building
                scalable software solutions. My development interests
                include web development, mobile applications, databases,
                and modern software technologies.
              </p>

              <p>
                I am currently working as a Software Engineering Intern and
                seeking opportunities where I can apply my technical skills,
                contribute to real-world projects, and continue growing
                within a dynamic development environment.
              </p>
            </div>

            <div className="about-card">
              <div className="card-number">01</div>
              <p>Computer Science Graduate</p>

              <div className="about-line"></div>

              <div className="card-number">02</div>
              <p>Featured Software Projects</p>

              <div className="about-line"></div>

              <div className="card-number">03</div>
              <p>Frontend, Backend, Database, and Mobile Skills</p>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="skills"
          className="section skills-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
        >
          <div className="section-heading">
            <p className="eyebrow">02 — SKILLS</p>
            <h2>Technologies I work with.</h2>
          </div>

          <div className="skills-groups">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div className="skills-grid">
                  {group.items.map((skill) => (
                    <div className="skill-card" key={skill}>
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="projects"
          className="section projects-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
        >
          <div className="section-heading">
            <p className="eyebrow">03 — PROJECTS</p>
            <h2>Projects.</h2>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <motion.article
                className="project-card"
                key={project.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <div className="project-thumbnail">
                  <img
                    src={project.image}
                    alt={`${project.title} thumbnail`}
                  />
                </div>

                <div className="project-top">
                  <span className="project-name">{project.title}</span>

                  <span className="project-category">
                    {project.technologies.slice(0, 3).join(" / ")}
                  </span>
                </div>

                <p className="project-description">
                  {project.description}
                </p>

                <h4>Key Features</h4>

                <div className="feature-list">
                  {project.features.slice(0, 4).map((feature) => (
                    <div className="feature" key={feature}>
                      <span>+</span>
                      {feature}
                    </div>
                  ))}
                </div>

                <h4>Technologies</h4>

                <div className="technology-list">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-actions">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="primary-button"
                    >
                      GitHub
                    </a>
                  ) : null}

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="secondary-button"
                    >
                      Live Demo
                    </a>
                  ) : null}

                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => setSelectedProject(project)}
                  >
                    View Details
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="experience"
          className="section experience-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
        >
          <div className="section-heading">
            <p className="eyebrow">04 — EXPERIENCE</p>
            <h2>Professional experience.</h2>
          </div>

          <div className="experience-list">
            {experience.map((item) => (
              <article
                className={`experience-item${
                  item.current ? " experience-current" : ""
                }`}
                key={`${item.company}-${item.position}`}
              >
                <div className="experience-period">{item.period}</div>

                <div className="experience-content">
                  <p className="experience-company">{item.company}</p>

                  <h3>{item.position}</h3>

                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        <section className="section education-section">
          <div className="section-heading">
            <p className="eyebrow">05 — EDUCATION</p>
            <h2>Academic background.</h2>
          </div>

          <div className="education-grid">
            <div className="education-card">
              <span>16th Grade</span>
              <h3>Bachelor of Computer Science</h3>
              <p>Bakhtar University</p>
            </div>

            <div className="education-card">
              <span>12th Grade</span>
              <h3>High School</h3>
              <p>Ghazi Mohammad Jan Khan High School</p>
            </div>
          </div>
        </section>

        <section className="section languages-section">
          <div className="section-heading">
            <p className="eyebrow">06 — LANGUAGES</p>
            <h2>Communication.</h2>
          </div>

          <div className="languages-grid">
            {languages.map((language) => (
              <div className="language-card" key={language.name}>
                <h3>{language.name}</h3>
                <p>{language.level}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section certificates-section">
          <div className="section-heading">
            <p className="eyebrow">07 — CERTIFICATES</p>
            <h2>Continuous learning.</h2>
          </div>

          <div className="certificate-list">
            <div className="certificate-card">
              <span>01</span>

              <div>
                <h3>English Language Certificate</h3>
                <p>Mahtaab Academy</p>
              </div>
            </div>

            <div className="certificate-card">
              <span>02</span>

              <div>
                <h3>CIT | IT Certificate</h3>
                <p>Saniya Academy</p>
              </div>
            </div>
          </div>
        </section>

        <motion.section
          id="contact"
          className="section contact-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
        >
          <div className="contact-content">
            <p className="eyebrow">08 — CONTACT</p>

            <h2>
              Let's build
              <br />
              <span>something useful.</span>
            </h2>

            <p>
              Share your goals, the kind of service you need, and how you
              want to work together. I will get back to you with the right
              next step.
            </p>

            <div className="contact-links">
              <a
                href={githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-button"
              >
                GitHub
              </a>

              <a
                href={linkedinProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-button"
              >
                LinkedIn
              </a>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>
                  Full Name

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    required
                  />
                </label>

                <label>
                  Email Address

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    required
                  />
                </label>
              </div>

              <div className="form-row">
                <label>
                  Service Needed

                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                  >
                    <option>Web Development</option>
                    <option>Mobile App Development</option>
                    <option>UI/UX Design</option>
                    <option>Database & Backend</option>
                    <option>Consultation</option>
                    <option>Other</option>
                  </select>
                </label>

                <label>
                  Project Type

                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleInputChange}
                  >
                    <option>Business Website</option>
                    <option>Portfolio Website</option>
                    <option>Mobile Application</option>
                    <option>E-commerce</option>
                    <option>Dashboard / System</option>
                    <option>Other</option>
                  </select>
                </label>
              </div>

              <label>
                Project Details

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me what you need, the timeline, and the kind of solution you want..."
                  rows={6}
                  required
                />
              </label>

              <div className="contact-buttons">
                <button
                  type="submit"
                  className="primary-button submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Inquiry"}
                </button>

                <a
                  href={linkedinProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-button"
                >
                  LinkedIn
                </a>

                <a href="tel:+93780003988" className="primary-button">
                  Call Me
                </a>
              </div>

              {submitted ? (
                <p className="success-message">{successMessage}</p>
              ) : null}
            </form>

            <div className="inquiries-panel">
              <h3>Recent inquiries</h3>

              {savedInquiries.length === 0 ? (
                <p className="empty-state">No inquiries saved yet.</p>
              ) : (
                <div className="inquiry-list">
                  {savedInquiries.map((item, index) => (
                    <div
                      className="inquiry-item"
                      key={`${item.email}-${item.createdAt}-${index}`}
                    >
                      <strong>{item.name}</strong>

                      <span>{item.service}</span>

                      <small>
                        {new Date(item.createdAt).toLocaleString()}
                      </small>

                      <p>{item.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="email-link-row">
              <a href={mailtoHref} className="email-link">
                Or email directly
              </a>

              <a
                href={gmailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="email-link secondary-link"
              >
                Open Gmail
              </a>
            </div>
          </div>
        </motion.section>
      </main>

      <footer>
        <p>© 2026 Jahanzeb Khan. Built with React & TypeScript.</p>

        <div className="footer-links">
          <a
            href={githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href={linkedinProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>

        <a href="#home">Back to top ↑</a>
      </footer>

      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close details"
              >
                ×
              </button>

              <img
                src={selectedProject.image}
                alt={`${selectedProject.title} thumbnail`}
              />

              <h3>{selectedProject.title}</h3>

              <p>{selectedProject.description}</p>

              <h4>Key Features</h4>
              <div className="feature-list">
                {selectedProject.features.map((feature) => (
                  <div className="feature" key={feature}>
                    <span>+</span>
                    {feature}
                  </div>
                ))}
              </div>

              <h4>Technologies</h4>
              <div className="technology-list">
                {selectedProject.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-actions">
                {selectedProject.github ? (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="primary-button"
                  >
                    GitHub
                  </a>
                ) : null}

                {selectedProject.demo ? (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="secondary-button"
                  >
                    Live Demo
                  </a>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default App;
