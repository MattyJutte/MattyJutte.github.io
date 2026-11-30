import Image from "next/image";
import { Icon } from "@/components/icon";
import { SectionHeading } from "@/components/section-heading";
import type { SiteContent } from "@/data/content";
import { assetPath } from "@/lib/asset-path";
import "./projects.css";

export function Projects({ content }: { content: SiteContent["projects"] }) {
  return (
    <section
      id="projecten"
      className="section container projects-section"
      aria-labelledby="projects-title"
    >
      <SectionHeading {...content} id="projects-title" />
      <div className="projects-list">
        {content.items.map((project) => (
          <article
            key={project.id}
            id={project.id}
            className="project-card"
            aria-labelledby={`${project.id}-title`}
            data-reveal
          >
            <div className="project-overview">
              <figure className="project-preview">
                <Image
                  src={assetPath(project.image.src)}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  sizes="(max-width: 900px) calc(100vw - 64px), 640px"
                  className="project-image"
                />
                <figcaption>{project.image.caption}</figcaption>
              </figure>
              <div className="project-copy">
                <p className="project-category">{project.category}</p>
                <h3 id={`${project.id}-title`}>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="project-features">
                  {project.features.map((feature) => (
                    <li key={feature.icon}>
                      <Icon name={feature.icon} size={19} />
                      {feature.text}
                    </li>
                  ))}
                </ul>
                <ul className="badges project-technologies">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                <div className="project-actions">
                  <a
                    href={project.websiteUrl}
                    className="button button-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {content.websiteLabel}
                    <Icon name="externalLink" size={17} />
                  </a>
                  <a
                    href={project.leaderboardUrl}
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {content.leaderboardLabel}
                    <Icon name="externalLink" size={15} />
                  </a>
                </div>
              </div>
            </div>
            <details className="project-details">
              <summary>
                {content.detailsLabel}
                <Icon name="chevronRight" size={18} />
              </summary>
              <div className="project-detail-grid">
                {project.details.map((detail) => (
                  <div key={detail.title}>
                    <h4>{detail.title}</h4>
                    <p>{detail.text}</p>
                  </div>
                ))}
              </div>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
