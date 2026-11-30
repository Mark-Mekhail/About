import React from "react";
import { experiences, projects, socials } from "./constants/content";
import databricksLogo from "./images/databricks.svg";
import portrait from "./images/portfolio-portrait.jpg";
import ubcLogo from "./images/ubc.svg";

const chatbot = projects.find(({ title }) => title === "AI Chatbot");
const learningTracker = projects.find(
  ({ title }) => title === "Software Slayer"
);
const battleship = projects.find(({ title }) => title === "Battleship");
const internships = experiences.filter(({ role }) => role.endsWith(" Intern"));

const experienceGroups = [
  {
    title: "Professional",
    roles: [
      {
        company: "Databricks",
        role: "Software Engineer",
        dates: "Jun 2026–Present",
        description: "Working on cloud compute infrastructure.",
        logo: { src: databricksLogo },
      },
    ],
  },
  { title: "Internships", roles: internships },
];

const selectedProjects = [
  {
    title: "AI Chatbot",
    description:
      "A full-stack chat app that streams model responses to the browser as they’re generated.",
    tags: ["React", "Python", "Server-Sent Events"],
    image: chatbot.image.src,
    imageAlt: "AI Chatbot interface",
    link: chatbot.link,
    linkLabel: "GitHub",
  },
  {
    title: "Software Slayer",
    description:
      "A mobile app for organizing the software skills you want to learn and recording your progress.",
    tags: ["React Native", "TypeScript", "Go", "MySQL"],
    image: learningTracker.image.src,
    imageAlt: "",
    link: learningTracker.link,
    linkLabel: "GitHub",
  },
  {
    title: "Battleship",
    description:
      "A multiplayer Battleship server that uses WebSockets to keep players in sync.",
    tags: ["Node.js", "WebSocket", "REST API"],
    image: battleship.image.src,
    imageAlt: "",
    link: battleship.link,
    linkLabel: "GitHub",
  },
];

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="page-width header-inner">
          <a className="wordmark" href="#top">
            Mark Mekhail
          </a>
          <nav aria-label="Main navigation">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
          </nav>
        </div>
      </header>

      <main id="main" className="page-width">
        <section className="intro" id="top" aria-labelledby="intro-heading">
          <div>
            <h1 id="intro-heading">Mark Mekhail</h1>
            <p className="intro-summary">
              I’m a software engineer at Databricks working on cloud compute
              infrastructure, with prior experience in e-commerce, chip
              simulation, and defense software.
            </p>
            <ul className="profile-links" aria-label="Professional profiles">
              {socials.map(({ link, site, icon }) => (
                <li key={site}>
                  <a href={link}>
                    <img src={icon.src} alt="" width="16" height="16" />
                    {site}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <img
            className="portrait"
            src={portrait}
            alt="Mark Mekhail outdoors"
            width="600"
            height="800"
          />
        </section>

        <section
          className="portfolio-section"
          id="experience"
          aria-labelledby="experience-heading"
        >
          <h2 id="experience-heading">Experience</h2>
          <div className="experience-grid">
            {experienceGroups.map(({ title, roles }) => (
              <div className="experience-group" key={title}>
                <h3
                  className="subheading"
                  id={`experience-${title.toLowerCase()}`}
                >
                  {title}
                </h3>
                <ul
                  className="experience-list"
                  role="list"
                  aria-labelledby={`experience-${title.toLowerCase()}`}
                >
                  {roles.map(({ company, role, dates, description, logo }) => (
                    <li className="experience-card" key={company}>
                      <div className="experience-card-header">
                        <div>
                          <h4>{company}</h4>
                          <p className="role-title">{role}</p>
                        </div>
                        <img
                          src={logo.src}
                          alt=""
                          className="company-logo"
                          loading="lazy"
                        />
                      </div>
                      <p className="experience-description">{description}</p>
                      <p className="role-dates">{dates}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section
          className="portfolio-section"
          id="projects"
          aria-labelledby="projects-heading"
        >
          <h2 id="projects-heading">Selected projects</h2>
          <ul className="project-list">
            {selectedProjects.map(
              ({
                title,
                description,
                tags,
                image,
                imageAlt,
                link,
                linkLabel,
              }) => (
                <li className="project" key={title}>
                  <div className="project-visual">
                    <img
                      className="project-image"
                      src={image}
                      alt={imageAlt}
                      loading="lazy"
                    />
                  </div>
                  <div className="project-body">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <ul className="project-tags" aria-label="Project details">
                      {tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <a href={link} aria-label={`${linkLabel} for ${title}`}>
                      {linkLabel}
                    </a>
                  </div>
                </li>
              )
            )}
          </ul>
        </section>

        <section
          className="portfolio-section"
          id="education"
          aria-labelledby="education-heading"
        >
          <h2 id="education-heading">Education</h2>
          <div className="education">
            <div className="logo-heading">
              <img src={ubcLogo} alt="" className="feature-logo" />
              <div>
                <h3>Bachelor of Applied Science in Computer Engineering</h3>
                <p>University of British Columbia</p>
              </div>
            </div>
            <ul className="education-details">
              <li>
                Graduated first in my class and received the Engineers and
                Geoscientists BC Achievement Award in Engineering.
              </li>
              <li>Teaching Assistant for Computing Systems I (CPEN 211)</li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="page-width site-footer">
        <p>Mark Mekhail</p>
        <a href="#top">Back to top</a>
      </footer>
    </>
  );
}
