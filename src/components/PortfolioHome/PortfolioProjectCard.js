import React from 'react';
import { Link } from 'react-router-dom';
import './PortfolioHome.css';

function PortfolioProjectCard({ project, index, featured = false }) {
    const screenshot = project.image && project.image.startsWith('/images/projects/');

    return (
        <article className={`portfolio-project${featured ? ' is-featured' : ''}`}>
            <div className="portfolio-project-copy">
                <div className="portfolio-project-top">
                    <span className="portfolio-project-index">{String(index + 1).padStart(2, '0')} — {project.category || 'ENGINEERING'}</span>
                    <Link className="portfolio-project-arrow" to={`/projects/${project.slug}`} aria-label={`Read about ${project.projectName}`}>↗</Link>
                </div>
                <h3><Link to={`/projects/${project.slug}`}>{project.projectName}</Link></h3>
                <p>{project.projectDesc}</p>
                <div className="portfolio-project-tags">
                    {(project.tags || []).slice(0, 5).map((tag) => <span className="portfolio-tag" key={tag}>{tag}</span>)}
                </div>
                <div className="portfolio-project-meta">
                    {project.status && <span>{project.status}</span>}
                    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">{project.demoLabel || 'Open project'} ↗</a>}
                    <Link to={`/projects/${project.slug}`}>Project details →</Link>
                </div>
            </div>
            {screenshot ? (
                <Link className="portfolio-project-shot" to={`/projects/${project.slug}`} aria-label={`View ${project.projectName} details`}>
                    <img src={project.image} alt={`${project.projectName} live website screenshot`} loading={index === 0 ? 'eager' : 'lazy'} />
                    <span>REAL PRODUCT SCREENSHOT</span>
                </Link>
            ) : (
                <div className="portfolio-project-art" aria-hidden="true"><span>{project.projectName.split(/[ —-]/)[0]}</span><i>Selected work</i></div>
            )}
        </article>
    );
}

export default PortfolioProjectCard;
