import "../styles/ExperienceSection.scss";
import { useTranslation } from "react-i18next";

export default function ExperienceSection() {
  const { t } = useTranslation();
  const stats = t("experience.stats", { returnObjects: true });
  const projects = t("experience.projects", { returnObjects: true });

  return (
    <section className="experience">
      <div className="experience-header">
        <div className="left-block">
          <p className="label">{t("experience.label")}</p>
        </div>
        <div className="right-block">
          <h2>
            {t("experience.title.line1")}
            <br />
            {t("experience.title.line2")}
          </h2>
          <p className="sub">{t("experience.subtitle")}</p>
          <div className="stats">
            {stats.map((item, index) => (
              <div className="stat" key={index}>
                <div className="value">{item.value}</div>
                <div className="label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="projects">
        {projects.map((project, index) => (
          <div className="project" key={index}>
            <div className="image-wrapper">
              <img src={project.image} alt={project.alt} />
            </div>
            <div className="arrow">
              <img src="/imgs/arrow.svg" alt="arrow" />
            </div>
          </div>
        ))}
      </div>

      <div className="cta">
        <button>{t("experience.more")}</button>
      </div>
    </section>
  );
}
