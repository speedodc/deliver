import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  Smartphone,
  Palette,
  Workflow,
  ShieldCheck,
  Cloud,
  Lightbulb,
  Rocket,
  Mail,
  MapPin,
  Check,
  Database,
  Zap,
  Monitor,
  Send,
  Sparkles,
} from "lucide-react";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import logo from "./assets/Screenshot-_313_.svg";
import "./App.css";
import Chatbot from "./Chatbot";


const projects = [
  {
    number: "01",
    title: "Critic Archive",
    category: "WEB PLATFORM",
    description:
      "A digital archive bringing together artists, critics, publications, albums and music analysis in one organised platform.",
    url: "https://criticsarchive.com",
    theme: "archive",
    icon: Database,
  },
  {
    number: "02",
    title: "Korgix",
    category: "DIGITAL PRODUCT",
    description:
      "A digital product focused on helping people organise their work and create a more structured, productive experience.",
    url: "https://korgix.xyz",
    theme: "korgix",
    icon: Zap,
  },
  {
    number: "03",
    title: "ScholarPilot",
    category: "EDTECH / AI",
    description:
      "An AI-powered scholarship guidance platform designed to help students discover opportunities and navigate their international education journey.",
    url: "https://scholarpilotwaitlist.vercel.app",
    theme: "scholar",
    icon: Rocket,
  },
];


const services = [
  {
    number: "01",
    icon: Monitor,
    title: "Website Development",
    description:
      "Modern, responsive websites that help businesses establish a strong digital presence and convert visitors into customers.",
    tags: ["Business Websites", "Web Applications", "E-commerce"],
  },
  {
    number: "02",
    icon: Smartphone,
    title: "Mobile Applications",
    description:
      "Practical mobile experiences designed around your users, business goals and everyday operations.",
    tags: ["Android", "iOS", "Cross-platform"],
  },
  {
    number: "03",
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Thoughtful interfaces and user experiences that make digital products easier and more enjoyable to use.",
    tags: ["Product Design", "Prototyping", "User Experience"],
  },
  {
    number: "04",
    icon: Workflow,
    title: "Business Automation",
    description:
      "Digital systems that reduce repetitive work, improve workflows and make business operations more efficient.",
    tags: ["Business Systems", "Automation", "Integrations"],
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Cybersecurity",
    description:
      "Security-focused solutions and guidance to help businesses better understand and protect their digital environments.",
    tags: ["Security", "Digital Protection", "Assessment"],
  },
  {
    number: "06",
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "Scalable cloud-based solutions that support modern business applications and digital infrastructure.",
    tags: ["Cloud Infrastructure", "Deployment", "Integration"],
  },
];


const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, your challenges and what you want to achieve.",
  },
  {
    number: "02",
    title: "Strategise",
    description:
      "We plan the right approach, structure and technology for your solution.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We bring the idea to life through thoughtful design and development.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We refine, test and prepare your solution for the real world.",
  },
];


// Replace these details with the final team information.
// Aminu's photo should be saved as public/aminu.jpg.
const teamMembers = [
  
  {
    name: "Faruk Yusuf",
    role: "founder / developer",
    image: "/faruk.jpg",
    initials: "02",
    description: "Creating thoughtful solutions through technology.",
  },
  {
    name: "Aminu Abdulwaheed",
    role: "co founder / lead developer",
    image: "/aminu.jpg",
    initials: "AA",
    description: "Building ideas into meaningful digital experiences.",
  },
];


function Reveal({ children, className = "", delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.7,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Our Work", "#work"],
    ["Team", "#team"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="navbar">
      <div className="nav-container">

        <a
          href="#home"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          <img src={logo} alt="Deliver" className="brand-logo" />
        </a>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {links.map(([label, link]) => (
            <a
              key={label}
              href={link}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}

          <a
            href="#contact"
            className="nav-mobile-cta"
            onClick={() => setMenuOpen(false)}
          >
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </nav>

        <a href="#contact" className="nav-cta">
          Let's Talk <ArrowUpRight size={16} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </div>
    </header>
  );
}


function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-grid-bg"></div>
      <div className="hero-glow"></div>

      <div className="container hero-container">

        <div className="hero-content">

          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="status-dot"></span>
            TECHNOLOGY THAT MOVES BUSINESS FORWARD
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            We turn ideas into
            <span className="hero-blue"> digital reality.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            Deliver is a technology solutions company helping businesses
            build, grow and operate better through websites, applications,
            digital products and innovative technology.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <a href="#contact" className="btn btn-primary">
              Start a Project <ArrowRight size={18} />
            </a>

            <a href="#work" className="btn btn-secondary">
              Explore Our Work <ArrowUpRight size={18} />
            </a>
          </motion.div>

          <motion.div
            className="hero-bottom-note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <div className="hero-mini-avatars">
              <span>D</span>
              <span>+</span>
            </div>

            <p>Technology. Creativity. Possibility.</p>
          </motion.div>

        </div>


        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.25 }}
        >

          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>

          <motion.div
            className="visual-main-card"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="visual-card-top">
              <div className="visual-logo">
                <img src={logo} alt="" />
              </div>

              <div>
                <strong>DELIVER</strong>
                <span>Digital Solutions</span>
              </div>

              <div className="visual-menu-dots">•••</div>
            </div>

            <div className="visual-card-content">
              <span className="visual-small-label">THE DIGITAL EXPERIENCE</span>

              <h3>
                Ideas deserve
                <br />
                <span>great execution.</span>
              </h3>

              <p>
                Building smarter digital experiences for modern businesses.
              </p>

              <div className="visual-progress">
                <span></span>
              </div>

              <div className="visual-progress-label">
                <span>Creativity</span>
                <span>Technology</span>
              </div>
            </div>

            <div className="visual-card-footer">
              <span>DESIGNED TO MOVE FORWARD</span>
              <ArrowUpRight size={18} />
            </div>
          </motion.div>


          <motion.div
            className="floating-card floating-one"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="floating-icon blue-icon">
              <Code2 />
            </div>
            <div>
              <strong>Development</strong>
              <span>Ideas into products</span>
            </div>
          </motion.div>


          <motion.div
            className="floating-card floating-two"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <div className="floating-icon green-icon">
              <Sparkles />
            </div>
            <div>
              <strong>Innovation</strong>
              <span>Built for tomorrow</span>
            </div>
          </motion.div>

        </motion.div>

      </div>


      <div className="hero-scroll">
        <span></span>
        SCROLL TO EXPLORE
      </div>

    </section>
  );
}


function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">

        <Reveal className="about-left">
          <span className="section-label">WHO WE ARE</span>

          <h2>
            Technology should make
            <span className="blue-text"> things better.</span>
          </h2>

          <p>
            At Deliver, we believe technology is most powerful when it
            solves real problems. We work with businesses, entrepreneurs
            and organisations to transform ideas into practical digital
            solutions.
          </p>

          <p>
            From a business website to a complete digital platform, our
            approach combines creativity, functionality and technology
            to create solutions that make a difference.
          </p>

          <a href="#services" className="text-link">
            Discover what we do <ArrowRight size={18} />
          </a>
        </Reveal>


        <Reveal className="about-visual" delay={0.15}>
          <div className="about-art">

            <div className="about-art-top">
              <span>OUR APPROACH</span>
              <span>001 / 004</span>
            </div>

            <div className="about-art-center">
              <div className="about-big-icon">
                <Lightbulb size={75} strokeWidth={1.4} />
              </div>

              <h3>Think.</h3>
              <h3 className="about-art-blue">Build.</h3>
              <h3>Deliver.</h3>
            </div>

            <div className="about-art-bottom">
              <span>TURNING POSSIBILITIES INTO PROGRESS.</span>
            </div>

          </div>

          <div className="about-floating-tag">
            <Sparkles size={17} />
            <span>Built around your vision</span>
          </div>
        </Reveal>

      </div>
    </section>
  );
}


function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">

        <Reveal className="section-heading">
          <span className="section-label">WHAT WE DO</span>

          <h2>
            Technology solutions
            <span className="blue-text"> for real business needs.</span>
          </h2>

          <p>
            We bring together design, development and technology to
            help businesses solve problems and unlock new opportunities.
          </p>
        </Reveal>


        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal key={service.number} delay={index * 0.08}>
                <article className="service-card">

                  <div className="service-top">
                    <div className="service-icon">
                      <Icon size={25} />
                    </div>

                    <span>{service.number}</span>
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="service-arrow">
                    <ArrowUpRight size={20} />
                  </div>

                </article>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}


function WhyDeliver() {
  const benefits = [
    "Solutions built around actual business needs",
    "A balance of creativity and technical thinking",
    "Responsive experiences across devices",
    "Clear communication throughout the process",
    "Technology selected for the problem being solved",
  ];

  return (
    <section className="section why-section">
      <div className="container why-grid">

        <Reveal className="why-content">
          <span className="section-label">WHY DELIVER</span>

          <h2>
            We don't just build
            <span className="blue-text"> digital products.</span>
            <br />
            We build possibilities.
          </h2>

          <p>
            Every business is different. That's why we focus on
            understanding the problem before choosing the technology.
            Our goal is to deliver solutions that are useful, intuitive
            and built with purpose.
          </p>

          <a href="#contact" className="btn btn-primary">
            Work With Us <ArrowRight size={18} />
          </a>
        </Reveal>


        <Reveal className="why-list" delay={0.15}>
          {benefits.map((benefit, index) => (
            <div className="why-item" key={benefit}>
              <div className="why-check">
                <Check size={18} />
              </div>

              <span>{benefit}</span>

              <span className="why-number">
                0{index + 1}
              </span>
            </div>
          ))}
        </Reveal>

      </div>
    </section>
  );
}


function Work() {
  return (
    <section className="section work-section" id="work">
      <div className="container">

        <Reveal className="work-heading">
          <div>
            <span className="section-label">SELECTED PROJECTS</span>

            <h2>
              Work that brings
              <span className="blue-text"> ideas to life.</span>
            </h2>
          </div>

          <p>
            A look at digital platforms and products that demonstrate
            different possibilities of technology.
          </p>
        </Reveal>


        <div className="work-grid">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <Reveal key={project.number} delay={index * 0.12}>
                <article className={`work-card ${project.theme}`}>

                  <div className="work-preview">

                    <div className="work-preview-top">
                      <span>DELIVER / PROJECT</span>
                      <span>{project.number}</span>
                    </div>

                    <div className="work-preview-center">
                      <div className="work-preview-icon">
                        <Icon size={34} />
                      </div>

                      <h3>{project.title}</h3>

                      <span>{project.category}</span>
                    </div>

                    <div className="work-preview-bottom">
                      <span>DIGITAL EXPERIENCES</span>
                      <ArrowUpRight size={20} />
                    </div>

                  </div>


                  <div className="work-info">
                    <span className="work-category">{project.category}</span>

                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      Explore Project <ArrowUpRight size={17} />
                    </a>
                  </div>

                </article>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}


function Team() {
  return (
    <section className="section team-section" id="team">
      <div className="container">

        <Reveal className="section-heading">
          <span className="section-label">THE PEOPLE BEHIND DELIVER</span>

          <h2>
            Good ideas need
            <span className="blue-text"> great people.</span>
          </h2>

          <p>
            Meet the people contributing their ideas, creativity and
            technical skills to building Deliver.
          </p>
        </Reveal>


        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.15}>
              <article className="team-card">

                <div className={`team-image team-image-${index + 1}`}>

                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.nextSibling.style.display = "grid";
                      }}
                    />
                  ) : null}

                  <div className="team-fallback">
                    {member.initials}
                  </div>

                  <div className="team-image-label">
                    DELIVER / TEAM
                  </div>

                </div>


                <div className="team-info">
                  <div>
                    <span className="team-role">{member.role}</span>
                    <h3>{member.name}</h3>
                    <p>{member.description}</p>
                  </div>

                  <div className="team-card-arrow">
                    <ArrowUpRight size={20} />
                  </div>
                </div>

              </article>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}


function Process() {
  return (
    <section className="section process-section" id="process">
      <div className="container">

        <Reveal className="section-heading">
          <span className="section-label">HOW WE WORK</span>

          <h2>
            From the first idea
            <span className="blue-text"> to the final product.</span>
          </h2>

          <p>
            A straightforward process that keeps every project focused,
            organised and moving forward.
          </p>
        </Reveal>


        <div className="process-grid">
          {process.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.12}>
              <div className="process-card">

                <div className="process-number">
                  {step.number}
                </div>

                <div className="process-line"></div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}


function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-grid">

        <Reveal className="contact-content">
          <span className="section-label">LET'S BUILD SOMETHING</span>

          <h2>
            Have an idea?
            <span> Let's make it happen.</span>
          </h2>

          <p>
            Tell us what you're working on. Whether you need a website,
            application, business system or a fresh digital direction,
            we'd love to hear about it.
          </p>

          <div className="contact-detail">
            <div className="contact-detail-icon">
              <Mail size={19} />
            </div>

            <div>
              <span>GET IN TOUCH</span>
              <strong>Start a conversation</strong>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-detail-icon">
              <MapPin size={19} />
            </div>

            <div>
              <span>LOCATION</span>
              <strong>Nigeria</strong>
            </div>
          </div>

        </Reveal>


        <Reveal className="contact-form-wrapper" delay={0.15}>
          <form className="contact-form" onSubmit={handleSubmit}>

            <div className="form-heading">
              <span>PROJECT ENQUIRY</span>
              <h3>Tell us about your project.</h3>
            </div>


            {submitted ? (
              <div className="form-success">
                <div className="success-icon">
                  <Check size={30} />
                </div>

                <h3>Thank you!</h3>

                <p>
                  Your form has been completed. This demo form is not
                  connected to email yet, so submissions are not
                  automatically delivered to Deliver.
                </p>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <>
                <div className="form-row">
                  <label>
                    Your Name
                    <input
                      type="text"
                      placeholder="Enter your name"
                      required
                    />
                  </label>

                  <label>
                    Email Address
                    <input
                      type="email"
                      placeholder="you@example.com"
                      required
                    />
                  </label>
                </div>


                <label>
                  What do you need?
                  <select required defaultValue="">
                    <option value="" disabled>
                      Select a service
                    </option>

                    <option>Website Development</option>
                    <option>Mobile Application</option>
                    <option>UI/UX Design</option>
                    <option>Business Automation</option>
                    <option>Cybersecurity</option>
                    <option>Cloud Solutions</option>
                    <option>Something Else</option>
                  </select>
                </label>


                <label>
                  Tell us about your project
                  <textarea
                    rows="5"
                    placeholder="Describe your idea or project..."
                    required
                  ></textarea>
                </label>


                <button type="submit" className="btn btn-primary form-submit">
                  Submit Enquiry <Send size={17} />
                </button>
              </>
            )}

          </form>
        </Reveal>

      </div>
    </section>
  );
}


function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-main">

          <div className="footer-brand">
            <a href="#home" className="brand footer-logo">
              <img src={logo} alt="Deliver logo" />
              <span>DELIVER<span className="brand-dot">.</span></span>
            </a>

            <p>
              Digital solutions that move businesses forward.
              We turn ideas into meaningful digital experiences.
            </p>
          </div>


          <div className="footer-links">
            <h4>Explore</h4>
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#work">Our Work</a>
            <a href="#team">Our Team</a>
          </div>


          <div className="footer-links">
            <h4>Get Started</h4>
            <a href="#contact">Start a Project</a>
            <a href="#process">Our Process</a>
            <a href="#contact">Contact Us</a>
          </div>


          <div className="footer-links">
            <h4>Our Focus</h4>
            <span>Web Development</span>
            <span>Mobile Applications</span>
            <span>Digital Products</span>
            <span>Business Technology</span>
          </div>

        </div>


        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Deliver Technologies. All rights reserved.</p>

          <a href="#home">
            Back to top <ArrowUpRight size={15} />
          </a>
        </div>

      </div>
    </footer>
  );
}


export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <WhyDeliver />
        <Work />
        <Team />
        <Process />
        <Contact />
      </main>

      <Footer />
      <Chatbot />
    </>
  );
}