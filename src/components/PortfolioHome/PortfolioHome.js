import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { headerData } from '../../data/headerData';
import { aboutData } from '../../data/aboutData';
import { contactsData } from '../../data/contactsData';
import { educationData } from '../../data/educationData';
import { experienceData } from '../../data/experienceData';
import { projectsData } from '../../data/projectsData';
import { skillsImage } from '../../utils/skillsImage';
import SEO from '../SEO/SEO';
import PortfolioProjectCard from './PortfolioProjectCard';
import './PortfolioHome.css';

const featuredSlugs = [
    'dealpulse-offer-discovery',
    'tripverse-travel-planner',
    'finora-personal-freelance-finance',
    'careerpilot-job-search-workspace',
    'point-of-sale-retail-system',
    'aabroo-custom-ecommerce-platform',
    'zimmo-real-estate-data-quality',
];

const expertise = [
    {
        title: 'Backend & APIs',
        skills: ['PHP', 'Symfony', 'Laravel', 'Node JS', 'Express', 'Nest JS', 'Fastify', 'REST APIs'],
    },
    {
        title: 'Data engineering',
        skills: ['Python', 'Scrapy', 'Data extraction', 'Data validation', 'Monitoring'],
    },
    {
        title: 'Applied AI & retrieval',
        skills: ['LLM integrations', 'Embeddings', 'pgvector', 'Semantic search', 'Grounded Q&A'],
    },
    {
        title: 'Frontend & CMS',
        skills: ['React', 'Next JS', 'JavaScript', 'TypeScript', 'Craft CMS', 'WordPress', 'Tailwind'],
    },
    {
        title: 'Data stores & delivery',
        skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'Redis', 'Docker', 'Nginx', 'Git', 'Ubuntu', 'AWS'],
    },
];

function PortfolioHome() {
    const [menuOpen, setMenuOpen] = useState(false);
    const featuredProjects = featuredSlugs
        .map((slug) => projectsData.find((project) => project.slug === slug))
        .filter(Boolean);
    const education = educationData[0];

    const closeMenu = () => setMenuOpen(false);

    return (
        <div className="portfolio-page" id="home">
            <SEO />
            <header className="portfolio-nav">
                <div className="portfolio-wrap portfolio-nav-inner">
                    <a className="portfolio-brand" href="#home" onClick={closeMenu} aria-label="Waqar Irshad home">
                        <span className="portfolio-brand-mark" aria-hidden="true" />
                        <span>Waqar Irshad<span className="portfolio-brand-dot">.</span></span>
                    </a>
                    <button
                        className="portfolio-menu-toggle"
                        type="button"
                        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? '×' : '☰'}
                    </button>
                    <nav className={`portfolio-nav-links${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
                        <a href="#work" onClick={closeMenu}>Work</a>
                        <a href="#experience" onClick={closeMenu}>Experience</a>
                        <a href="#expertise" onClick={closeMenu}>Expertise</a>
                        <a href="#about" onClick={closeMenu}>About</a>
                    </nav>
                    <a className="portfolio-nav-cta" href={`mailto:${contactsData.email}`}>Let’s talk <span aria-hidden="true">↗</span></a>
                </div>
            </header>

            <main>
                <section className="portfolio-hero">
                    <div className="portfolio-wrap portfolio-hero-grid">
                        <div className="portfolio-hero-copy">
                            <div className="portfolio-eyebrow"><span className="portfolio-status-dot" />Senior engineer · Product &amp; delivery lead · Pakistan</div>
                            <h1>Building the<br />systems <em>behind</em><br />great products.</h1>
                            <p className="portfolio-intro"><strong>I’m {headerData.name}</strong> — I shape product scope and lead delivery while building dependable backend and full-stack software across data, business workflows, and product applications.</p>
                            <div className="portfolio-actions">
                                <a className="portfolio-button is-primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
                                <a className="portfolio-button is-secondary" href={headerData.resumePdf} download="Muhammad-Waqar-Irshad-CV.pdf">Download CV <span aria-hidden="true">↓</span></a>
                            </div>
                            <div className="portfolio-hero-foot">
                                <span>Backend &amp; APIs</span><span>Data engineering</span><span>Product builds</span>
                            </div>
                        </div>
                        <div className="portfolio-terminal" aria-label="Code-inspired illustration">
                            <div className="portfolio-terminal-top"><i /><i /><i /><span>waqar.build()</span></div>
                            <div className="portfolio-terminal-body">
                                <div className="portfolio-code-row"><span className="portfolio-code-num">01</span><span><span className="portfolio-code-muted">const</span> engineer = {'{'}</span></div>
                                <div className="portfolio-code-row"><span className="portfolio-code-num">02</span><span>&nbsp; <span className="portfolio-code-blue">focus</span>: <span className="portfolio-code-lime">"reliable systems"</span>,</span></div>
                                <div className="portfolio-code-row"><span className="portfolio-code-num">03</span><span>&nbsp; <span className="portfolio-code-blue">craft</span>: [<span className="portfolio-code-lime">"backend"</span>,</span></div>
                                <div className="portfolio-code-row"><span className="portfolio-code-num">04</span><span>&nbsp; &nbsp; <span className="portfolio-code-lime">"data"</span>, <span className="portfolio-code-lime">"products"</span>],</span></div>
                                <div className="portfolio-code-row"><span className="portfolio-code-num">05</span><span>&nbsp; <span className="portfolio-code-blue">approach</span>: <span className="portfolio-code-lime">"ship with care"</span></span></div>
                                <div className="portfolio-code-row"><span className="portfolio-code-num">06</span><span>{'}'};</span></div>
                                <div className="portfolio-terminal-card">
                                    <div><small>BUILDING AT NESTCRAFT</small><b>Useful software, shipped thoughtfully</b></div>
                                    <strong>→</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="portfolio-focus" aria-label="Engineering focus">
                    <div className="portfolio-wrap portfolio-focus-grid">
                        <div className="portfolio-focus-item"><b>Backend systems</b><span>Services, APIs, and business workflows</span></div>
                        <div className="portfolio-focus-item"><b>Data engineering</b><span>Extraction, validation, and monitoring</span></div>
                        <div className="portfolio-focus-item"><b>Product delivery</b><span>Problem framing, MVP scope, trade-offs, and release</span></div>
                    </div>
                </section>

                <section className="portfolio-section" id="work">
                    <div className="portfolio-wrap">
                        <div className="portfolio-section-head">
                            <div><div className="portfolio-kicker">Selected work / 01</div><h2>Products with purpose.</h2></div>
                            <p className="portfolio-section-intro">Live projects and selected engineering work, with availability and development status stated clearly.</p>
                        </div>
                        <div className="portfolio-project-grid">
                            {featuredProjects.map((project, index) => <PortfolioProjectCard key={project.id} project={project} index={index} featured={index === 0} />)}
                        </div>
                        <div className="portfolio-all-projects"><Link to="/projects">Browse all projects <span aria-hidden="true">→</span></Link></div>
                    </div>
                </section>

                <section className="portfolio-section" id="experience">
                    <div className="portfolio-wrap">
                        <div className="portfolio-section-head">
                            <div><div className="portfolio-kicker">Experience / 02</div><h2>Built through practice.</h2></div>
                            <p className="portfolio-section-intro">Taking software from early requirements through production, and working closely with teams along the way.</p>
                        </div>
                        <div className="portfolio-experience-list">
                            {experienceData.map((role) => (
                                <article className="portfolio-experience" key={role.id}>
                                    <div className="portfolio-exp-date">{role.startYear} — {role.endYear}</div>
                                    <div>
                                        <div className="portfolio-exp-company">{role.company}</div>
                                        <h3>{role.jobtitle}</h3>
                                        <p>{role.description}</p>
                                        {role.highlights && role.highlights.length > 0 && <ul>{role.highlights.slice(0, 2).map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="portfolio-section" id="expertise">
                    <div className="portfolio-wrap">
                        <div className="portfolio-section-head">
                            <div><div className="portfolio-kicker">Skills / 03</div><h2>Tools I put to work.</h2></div>
                            <p className="portfolio-section-intro">Grouped around my core work in backend engineering, data-intensive products, practical AI, and full-stack delivery.</p>
                        </div>
                        <div className="portfolio-skills-grid">
                            {expertise.map((item) => <article className="portfolio-skill-card" key={item.title}>
                                <h3>{item.title}</h3>
                                <div className="portfolio-skill-list">
                                    {item.skills.map((skill) => {
                                        const icon = skillsImage(skill);
                                        return <span className="portfolio-skill-item" key={skill}>
                                            <span className="portfolio-skill-icon">{icon ? <img src={icon} alt="" loading="lazy" /> : <b aria-hidden="true">{skill.slice(0, 2).toUpperCase()}</b>}</span>
                                            <span>{skill}</span>
                                        </span>;
                                    })}
                                </div>
                            </article>)}
                        </div>
                    </div>
                </section>

                <section className="portfolio-section" id="about">
                    <div className="portfolio-wrap portfolio-about-grid">
                        <div><div className="portfolio-kicker">A little about me / 04</div><h2 className="portfolio-about-title">Engineer by trade.<br />Curious by default.</h2></div>
                        <div className="portfolio-about-copy">
                            <p>{aboutData.description1}</p>
                            <p>{aboutData.description2}</p>
                            {education && <div className="portfolio-education"><strong>Education</strong> · {education.course}, {education.institution} ({education.startYear}–{education.endYear})<br /><strong>Based in</strong> · {contactsData.address}</div>}
                        </div>
                    </div>
                </section>

                <section className="portfolio-section" id="contact">
                    <div className="portfolio-wrap portfolio-contact-box">
                        <div><div className="portfolio-kicker">Next chapter / 05</div><h2>Have a good problem<br />to solve?</h2><p>{contactsData.availability}</p></div>
                        <a className="portfolio-button is-primary" href={`mailto:${contactsData.email}`}>Start a conversation <span aria-hidden="true">↗</span></a>
                    </div>
                </section>
            </main>

            <footer className="portfolio-footer">
                <div className="portfolio-wrap portfolio-footer-inner">
                    <span>© {new Date().getFullYear()} {headerData.name} · Made with care in Pakistan</span>
                    <div className="portfolio-footer-links">
                        <a href={`mailto:${contactsData.email}`}>Email</a>
                        <a href={headerData.socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                        <a href={headerData.socialLinks.github} target="_blank" rel="noreferrer">GitHub</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default PortfolioHome;
