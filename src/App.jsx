import { useState, useEffect, useRef, useCallback } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Menu,
  X,
  Smartphone,
  Workflow,
  Rocket,
  Check,
  Database,
  Zap,
  Monitor,
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";
import logo from "./assets/Screenshot-_313_.svg";
import "./App.css";
import Chatbot from "./Chatbot";
import VideoIntro from "./VideoIntro";

// Contact details used by the "Start a project" buttons.
const PHONE_DISPLAY = "0803 164 0132";
const PHONE_LOCAL = "08031640132";          // for the Call button
const PHONE_WHATSAPP = "2348031640132";     // international format, no + or 0
const WHATSAPP_MESSAGE = "Hello Nave, I'd like to start a project.";

const projects = [
  {
    number: "01",
    title: "Critic Archive",
    category: "WEB PLATFORM",
    description:
      "A music archive that brings artists, critics, publications and albums together in one place, so good analysis is easy to find.",
    url: "https://criticsarchive.com",
    theme: "archive",
    icon: Database,
  },
  {
    number: "02",
    title: "Korgix",
    category: "DIGITAL PRODUCT",
    description:
      "A tool that helps people organise their work and stay on top of what matters.",
    url: "https://korgix.xyz",
    theme: "korgix",
    icon: Zap,
  },
  {
    number: "03",
    title: "ScholarPilot",
    category: "EDTECH / AI",
    description:
      "An AI-powered platform that helps students find scholarships and plan their study-abroad journey.",
    url: "https://scholarpilotwaitlist.vercel.app",
    theme: "scholar",
    icon: Rocket,
  },
];

const services = [
  {
    icon: Monitor,
    title: "Web development",
    description:
      "Fast, secure websites that look good on every device and turn visitors into customers.",
  },
  {
    icon: Smartphone,
    title: "Mobile applications",
    description:
      "Simple, reliable apps for iOS and Android that people actually want on their phones.",
  },
  {
    icon: Rocket,
    title: "Digital products",
    description:
      "Got an idea for a product? We'll take it from first sketch to a working MVP.",
  },
  {
    icon: Workflow,
    title: "Business technology",
    description:
      "Tools and systems that take repetitive work off your team's plate.",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "We learn about your business, the problems you're facing and what you want to achieve.",
  },
  {
    number: "02",
    title: "Strategise",
    description:
      "We plan the approach, the structure and the technology we'll use.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We design and build it, and share our progress as we go.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We test it, polish it and launch it, so it's ready for real users.",
  },
];

const whyCards = [
  { title: "Tailored solutions", text: "We build around your goals and your budget, not around a template." },
  { title: "Modern technology", text: "We use tools that are proven and well supported, so your product stays fast and easy to maintain." },
  { title: "Clear communication", text: "You'll always know where things stand, with regular updates and honest timelines." },
  { title: "Responsive by default", text: "Everything we build works properly on phones, tablets and computers." },
  { title: "Built with purpose", text: "We make sure we understand the problem first, then pick the technology that fits it." },
];

// Add more people by copying an entry. Photos go in /public (e.g. public/faruk.jpg).
const teamMembers = [
  {
    name: "Faruk Yusuf",
    role: "Founder / Developer",
    image: "/faruk.jpg",
    initials: "FY",
  },
  {
    name: "Aminu Abdulwaheed",
    role: "Co-founder / Lead Developer",
    image: "/aminu.jpg",
    initials: "AA",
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
        <a href="#home" className="brand" onClick={() => setMenuOpen(false)}>
          <img src={logo} alt="Nave" className="brand-logo" />
        </a>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {links.map(([label, link]) => (
            <a key={label} href={link} onClick={() => setMenuOpen(false)}>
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
            WEBSITES, APPS AND DIGITAL PRODUCTS
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            We turn your ideas into <span className="hero-blue"> working products.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            Nave builds websites, apps and digital products for businesses that want to grow. Tell us what you need and we'll help you work out the best way to build it.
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

            <p>Proudly based in Nigeria.</p>
          </motion.div>
        </div>

        <motion.div
          className="hero-card-wrap"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          <div className="hero-card">
            <span className="hero-card-brand">Nave · Digital solutions</span>

            <h3>
              Ideas deserve <span>great execution.</span>
            </h3>

            <p>Building smarter digital experiences for modern businesses.</p>

            <div className="hero-card-bar">
              <span></span>
            </div>

            <div className="hero-card-points">
              <div>
                <strong>Development</strong>
                <span>Ideas into products</span>
              </div>

              <div>
                <strong>Innovation</strong>
                <span>Built for tomorrow</span>
              </div>

              <div>
                <strong>Technology</strong>
                <span>Designed to move forward</span>
              </div>
            </div>
          </div>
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
      <div className="container who-grid">
        <Reveal className="who-title-wrap">
          <h2 className="who-title">Who we are</h2>
        </Reveal>

        <Reveal className="who-copy" delay={0.12}>
          <p>
            We're a small team of developers and designers who build digital products for real businesses.
          </p>

          <p>
            We start by understanding the problem, then build the right solution, and we stay involved until it works the way it should.
          </p>

          <div className="who-stats">
            <div>
              <strong>25+</strong>
              <span>Projects delivered</span>
            </div>

            <div>
              <strong>4</strong>
              <span>Years of experience</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section what-section" id="services">
      <div className="container">
        <Reveal className="what-head">
          <h2 className="what-title">What we do</h2>
          <p>Everything your business needs to get online and grow.</p>
        </Reveal>

        <div className="what-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal key={service.title} delay={(index % 2) * 0.08}>
                <article className="what-card">
                  <div className="what-icon">
                    <Icon size={18} />
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>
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
  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const dragRef = useRef({ down: false, x: 0, left: 0 });

  const [active, setActive] = useState(0);
  const [pages, setPages] = useState(whyCards.length);

  // width of one card + the gap, i.e. one "slide"
  const getStep = () => {
    const track = trackRef.current;
    const card = track && track.children[0];
    if (!card) return 1;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.offsetWidth + gap;
  };

  const goTo = (i) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: i * getStep(), behavior: "smooth" });
  };

  // how many positions the carousel can stop at (changes with screen size)
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const count = Math.round((track.scrollWidth - track.clientWidth) / getStep()) + 1;
    setPages(Math.max(1, count));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  // keep dots in sync with swipe, drag, arrows and auto-slide
  const onScroll = () => {
    const track = trackRef.current;
    const index = Math.round(track.scrollLeft / getStep());
    setActive(Math.min(pages - 1, Math.max(0, index)));
  };

  // AUTO SLIDE: every 3.5s, loops back to the start at the end
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const id = setInterval(() => {
      if (pausedRef.current) return;
      goTo(active + 1 >= pages ? 0 : active + 1);
    }, 3500);

    return () => clearInterval(id);
  }, [active, pages]);

  // MOUSE DRAG (touch screens already swipe natively)
  const onPointerDown = (e) => {
    if (e.pointerType === "touch") return;
    const track = trackRef.current;
    dragRef.current = { down: true, x: e.clientX, left: track.scrollLeft };
    track.classList.add("dragging");
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.down) return;
    trackRef.current.scrollLeft =
      dragRef.current.left - (e.clientX - dragRef.current.x);
  };

  const endDrag = () => {
    if (!dragRef.current.down) return;
    dragRef.current.down = false;
    const track = trackRef.current;
    track.classList.remove("dragging");
    goTo(Math.round(track.scrollLeft / getStep()));
  };

  return (
    <section className="section why-section">
      <div className="container">
        <Reveal className="why-head">
          <h2>Why Nave?</h2>
          <p>
            Every business is different, so we don't use a one-size-fits-all approach. Here's what you can expect when you work with us.
          </p>
        </Reveal>

        <div
          className="why-carousel"
          onMouseEnter={() => (pausedRef.current = true)}
          onMouseLeave={() => (pausedRef.current = false)}
          onTouchStart={() => (pausedRef.current = true)}
          onTouchEnd={() => setTimeout(() => (pausedRef.current = false), 4000)}
        >
          <div
            className="why-track"
            ref={trackRef}
            onScroll={onScroll}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
          >
            {whyCards.map((card) => (
              <article className="why-card" key={card.title}>
                <div className="why-card-icon">
                  <Check size={15} />
                </div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>

          <div className="why-controls">
            <div className="why-dots">
              {Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  className={i === active ? "active" : ""}
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <div className="why-arrows">
              <button
                onClick={() => goTo(Math.max(0, active - 1))}
                aria-label="Previous"
              >
                <ArrowLeft size={15} />
              </button>
              <button
                onClick={() => goTo(Math.min(pages - 1, active + 1))}
                aria-label="Next"
              >
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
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
            A few of the products and platforms we've built.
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
                      <span>NAVE / PROJECT</span>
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
    <section className="section crew-section" id="team">
      <div className="container">
        <Reveal className="crew-head">
          <h2 className="crew-title">Our team</h2>
          <p>Meet the people who'll be working on your project.</p>
        </Reveal>

        <div className="crew-grid">
          {teamMembers.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.12}>
              <article className="crew-card">
                <div className={`crew-photo crew-g${(index % 3) + 1}`}>
                  <span>{member.initials}</span>

                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : null}
                </div>

                <h3>{member.name}</h3>
                <p>{member.role}</p>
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
            Here's how we usually work, from the first chat to launch day.
          </p>
        </Reveal>

        <div className="process-grid">
          {process.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.12}>
              <div className="process-card">
                <div className="process-number">{step.number}</div>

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
  const whatsappLink = `https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;

  return (
    <section className="cta-band" id="contact">
      <div className="container">
        <h2>Have an idea? Let's build it.</h2>

        <p>
          Tell us a bit about what you're working on. We'll get back to you within one business day.
        </p>

        <div className="cta-actions">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-button"
          >
            Start a project on WhatsApp
          </a>

          <a href={`tel:${PHONE_LOCAL}`} className="cta-button cta-outline">
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer-grid">
          <div className="site-footer-brand">
            <a href="#home" className="site-wordmark">
              Nave<span>.</span>
            </a>

            <p>
              We build websites, apps and digital products for businesses that want to grow.
            </p>
          </div>

          <div className="site-footer-col">
            <h4>Explore</h4>
            <a href="#about">About us</a>
            <a href="#services">Services</a>
            <a href="#work">Our work</a>
            <a href="#team">Our team</a>
          </div>

          <div className="site-footer-col">
            <h4>Get started</h4>
            <a href="#contact">Start a project</a>
            <a href="#process">Our process</a>
            <a href="#contact">Contact us</a>
          </div>

          <div className="site-footer-col">
            <h4>Our focus</h4>
            <span>Web development</span>
            <span>Mobile applications</span>
            <span>Digital products</span>
            <span>Business technology</span>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p>© {new Date().getFullYear()} Nave Technologies. All rights reserved.</p>
          <a href="#home">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "");

  if (path === "/nave-experience") {
    return <VideoIntro />;
  }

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