import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { projectsData } from '../../data/projectsData';
import { headerData } from '../../data/headerData';
import { contactsData } from '../../data/contactsData';
import SEO from '../SEO/SEO';
import './ProjectDetail.css';

function ProjectDetail() {
    const { projectSlug } = useParams();
    const project = projectsData.find((item) => item.slug === projectSlug);

    if (!project) {
        return (
            <div className="portfolio-page portfolio-project-detail-page">
                <header className="portfolio-nav"><div className="portfolio-wrap portfolio-nav-inner"><Link className="portfolio-brand" to="/"><span className="portfolio-brand-mark" aria-hidden="true" /><span>Waqar Irshad<span className="portfolio-brand-dot">.</span></span></Link><Link className="portfolio-nav-cta" to="/projects">All projects <span aria-hidden="true">↗</span></Link></div></header>
                <main className="portfolio-wrap portfolio-project-not-found"><div className="portfolio-kicker">Project / unavailable</div><h1>This project page could not be found.</h1><p>The link may have changed. Browse the project list to find the current page.</p><Link className="portfolio-button is-primary" to="/projects">Browse all projects <span aria-hidden="true">→</span></Link></main>
            </div>
        );
    }

    const screenshot = project.image && project.image.startsWith('/images/projects/');
    const relatedProjects = projectsData
        .filter((item) => item.slug !== project.slug && item.category === project.category)
        .slice(0, 3);
    const recommendations = relatedProjects.length > 0
        ? relatedProjects
        : projectsData.filter((item) => item.slug !== project.slug).slice(0, 3);
    const projectSchema = {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: project.projectName,
        description: project.projectDesc,
        url: `${headerData.siteUrl}/projects/${project.slug}`,
        ...(screenshot ? { image: new URL(project.image, headerData.siteUrl).href } : {}),
        ...(project.category ? { genre: project.category } : {}),
        ...(project.tags && project.tags.length ? { keywords: project.tags.join(', ') } : {}),
        creator: {
            '@type': 'Person',
            name: headerData.name,
            url: headerData.siteUrl,
        },
        isPartOf: {
            '@type': 'WebSite',
            name: `${headerData.name} Portfolio`,
            url: headerData.siteUrl,
        },
    };

    return (
        <div className="portfolio-page portfolio-project-detail-page">
            <SEO
                title={`${project.projectName} | ${headerData.name}`}
                description={project.projectDesc}
                url={`${headerData.siteUrl}/projects/${project.slug}`}
                image={screenshot ? project.image : headerData.image}
                structuredData={projectSchema}
            />
            <header className="portfolio-nav">
                <div className="portfolio-wrap portfolio-nav-inner">
                    <Link className="portfolio-brand" to="/" aria-label="Waqar Irshad home"><span className="portfolio-brand-mark" aria-hidden="true" /><span>Waqar Irshad<span className="portfolio-brand-dot">.</span></span></Link>
                    <nav className="portfolio-detail-nav" aria-label="Project navigation">
                        <a href="/#work">Selected work</a>
                        <Link to="/projects">All projects</Link>
                    </nav>
                    <a className="portfolio-nav-cta" href={`mailto:${contactsData.email}`}>Let’s talk <span aria-hidden="true">↗</span></a>
                </div>
            </header>

            <main>
                <section className="portfolio-detail-hero">
                    <div className="portfolio-wrap">
                        <Link className="portfolio-back-link" to="/projects">← All projects</Link>
                        <div className="portfolio-detail-heading">
                            <div className="portfolio-kicker">{project.category || 'Selected project'}</div>
                            <h1>{project.projectName}</h1>
                            <p>{project.projectDesc}</p>
                            <div className="portfolio-detail-badges">
                                {project.status && <span className="portfolio-detail-status"><i />{project.status}</span>}
                                {project.type && <span>{project.type}</span>}
                                {project.date && <span>{project.date}</span>}
                            </div>
                            <div className="portfolio-detail-actions">
                                {project.demo && <a className="portfolio-button is-primary" href={project.demo} target="_blank" rel="noreferrer">{project.demoLabel || 'Open project'} <span aria-hidden="true">↗</span></a>}
                                {project.code && <a className="portfolio-button is-secondary" href={project.code} target="_blank" rel="noreferrer">View source <span aria-hidden="true">↗</span></a>}
                            </div>
                        </div>
                        {screenshot ? (
                            <div className="portfolio-detail-shot"><img src={project.image} alt={`${project.projectName} real website screenshot`} /><span>REAL PRODUCT SCREENSHOT</span></div>
                        ) : (
                            <div className="portfolio-detail-art" aria-hidden="true"><span>{project.projectName.split(/[ —-]/)[0]}</span><i>{project.category || 'Selected engineering work'}</i></div>
                        )}
                    </div>
                </section>

                <div className="portfolio-wrap portfolio-detail-content">
                    {(project.overview || project.problem || project.constraint || project.solution) && (
                        <section className="portfolio-detail-section">
                            <div className="portfolio-kicker">Case study / 01</div>
                            {project.overview && <div className="portfolio-detail-overview"><h2>What it does</h2><p>{project.overview}</p></div>}
                            <div className="portfolio-detail-columns">
                                <article><h3>Problem</h3><p>{project.problem || project.projectDesc}</p></article>
                                <article><h3>Constraint</h3><p>{project.constraint || project.note || 'Project-specific implementation details are limited to the scope shared here.'}</p></article>
                                <article><h3>Solution</h3><p>{project.solution || project.overview || project.projectDesc}</p></article>
                            </div>
                        </section>
                    )}

                    {project.features && project.features.length > 0 && (
                        <section className="portfolio-detail-section">
                            <div className="portfolio-kicker">Scope / 01</div>
                            <h2>{project.featuresLabel || 'Key features'}</h2>
                            <ul className="portfolio-feature-grid">{project.features.map((feature) => <li key={feature}><span aria-hidden="true">↗</span>{feature}</li>)}</ul>
                        </section>
                    )}

                    {(project.impact || project.status) && (
                        <section className="portfolio-detail-section">
                            <div className="portfolio-kicker">Outcome / 02</div>
                            <h2>Outcome</h2>
                            <p className="portfolio-detail-copy">{project.impact || `Project status: ${project.status}.`}</p>
                        </section>
                    )}

                    {project.note && (
                        <section className="portfolio-detail-note"><div className="portfolio-kicker">Project notes</div><p>{project.note}</p></section>
                    )}

                    {project.tags && project.tags.length > 0 && (
                        <section className="portfolio-detail-section">
                            <div className="portfolio-kicker">Implementation / 03</div>
                            <h2>Tools and technologies</h2>
                            {project.techStack && <div className="portfolio-detail-stack">{Object.entries(project.techStack).map(([area, value]) => <p key={area}><strong>{area}</strong><span>{value}</span></p>)}</div>}
                            <div className="portfolio-detail-tags">{project.tags.map((tag) => <span className="portfolio-tag" key={tag}>{tag}</span>)}</div>
                        </section>
                    )}
                </div>

                {recommendations.length > 0 && (
                    <section className="portfolio-related-section">
                        <div className="portfolio-wrap">
                            <div className="portfolio-section-head"><div><div className="portfolio-kicker">More work / 04</div><h2>Keep exploring.</h2></div><Link className="portfolio-related-all" to="/projects">All projects →</Link></div>
                            <div className="portfolio-project-grid portfolio-related-grid">
                                {recommendations.map((item) => <article className="portfolio-project" key={item.id}>
                                    <div className="portfolio-project-top"><span className="portfolio-project-index">{item.category || 'Selected project'}</span><Link className="portfolio-project-arrow" to={`/projects/${item.slug}`} aria-label={`Read about ${item.projectName}`}>↗</Link></div>
                                    <h3><Link to={`/projects/${item.slug}`}>{item.projectName}</Link></h3>
                                    <p>{item.projectDesc}</p>
                                    <div className="portfolio-project-meta">{item.status && <span>{item.status}</span>}<Link to={`/projects/${item.slug}`}>Project details →</Link></div>
                                </article>)}
                            </div>
                        </div>
                    </section>
                )}
            </main>

            <footer className="portfolio-footer">
                <div className="portfolio-wrap portfolio-footer-inner"><span>© {new Date().getFullYear()} {headerData.name} · Made with care in Pakistan</span><div className="portfolio-footer-links"><Link to="/">Home</Link><Link to="/projects">All projects</Link><a href={`mailto:${contactsData.email}`}>Email</a></div></div>
            </footer>
        </div>
    );
}

export default ProjectDetail;
