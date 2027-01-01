import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../../data/projectsData';
import { headerData } from '../../data/headerData';
import { contactsData } from '../../data/contactsData';
import SEO from '../../components/SEO/SEO';
import PortfolioProjectCard from '../../components/PortfolioHome/PortfolioProjectCard';
import './ProjectPage.css';

function ProjectPage() {
    const [search, setSearch] = useState('');
    const filteredProjects = useMemo(() => {
        const query = search.trim().toLowerCase();
        if (!query) return projectsData;
        return projectsData.filter((project) => [
            project.projectName,
            project.projectDesc,
            project.category,
            project.status,
            ...(project.tags || []),
        ].filter(Boolean).join(' ').toLowerCase().includes(query));
    }, [search]);

    const description = `Browse ${projectsData.length} selected projects by ${headerData.name}, including product applications, backend systems, data engineering, and full-stack development.`;
    const projectsSchema = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: `Projects by ${headerData.name}`,
        description,
        url: `${headerData.siteUrl}/projects`,
        numberOfItems: projectsData.length,
        itemListElement: projectsData.map((project, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
                '@type': 'CreativeWork',
                name: project.projectName,
                description: project.projectDesc,
                url: `${headerData.siteUrl}/projects/${project.slug}`,
                ...(project.tags && project.tags.length ? { keywords: project.tags.join(', ') } : {}),
            },
        })),
    };

    return (
        <div className="portfolio-page portfolio-all-projects-page">
            <SEO title={`Projects | ${headerData.name}`} description={description} url={`${headerData.siteUrl}/projects`} structuredData={projectsSchema} />
            <header className="portfolio-nav">
                <div className="portfolio-wrap portfolio-nav-inner">
                    <Link className="portfolio-brand" to="/" aria-label="Waqar Irshad home"><span className="portfolio-brand-mark" aria-hidden="true" /><span>Waqar Irshad<span className="portfolio-brand-dot">.</span></span></Link>
                    <nav className="portfolio-detail-nav" aria-label="Project navigation"><a href="/#work">Selected work</a><a href="/#expertise">Expertise</a></nav>
                    <a className="portfolio-nav-cta" href={`mailto:${contactsData.email}`}>Let’s talk <span aria-hidden="true">↗</span></a>
                </div>
            </header>

            <main className="portfolio-wrap portfolio-all-projects-main">
                <div className="portfolio-section-head">
                    <div><div className="portfolio-kicker">Project library / 01</div><h1>All projects.</h1></div>
                    <p className="portfolio-section-intro">Browse each project and open its detail page for scope, approach, features, status, and technologies.</p>
                </div>
                <label className="portfolio-project-search-label" htmlFor="project-search">Search projects</label>
                <input id="project-search" className="portfolio-project-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Try a project name, technology, or status" />
                <p className="portfolio-project-count">{filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}</p>
                {filteredProjects.length > 0 ? (
                    <div className="portfolio-project-grid portfolio-all-project-grid">
                        {filteredProjects.map((project, index) => <PortfolioProjectCard key={project.id} project={project} index={index} />)}
                    </div>
                ) : (
                    <div className="portfolio-project-empty"><h2>No matching projects</h2><p>Try another search term or clear the search field.</p><button className="portfolio-button is-secondary" type="button" onClick={() => setSearch('')}>Clear search</button></div>
                )}
            </main>

            <footer className="portfolio-footer"><div className="portfolio-wrap portfolio-footer-inner"><span>© {new Date().getFullYear()} {headerData.name} · Made with care in Pakistan</span><div className="portfolio-footer-links"><Link to="/">Home</Link><a href={`mailto:${contactsData.email}`}>Email</a></div></div></footer>
        </div>
    );
}

export default ProjectPage;
