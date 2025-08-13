import "../styles/ApproachSection.scss";
import { useTranslation } from "react-i18next";

export default function ApproachSection() {
  const { t } = useTranslation();
  const steps = t("approach.steps", { returnObjects: true });

  return (
    <section className="approach">
      <div className="approach-header">
        <div className="left-block">
          <p className="label">{t("approach.label")}</p>
        </div>
        <div className="right-block">
          <h2>
            {t("approach.title.line1")}
            <br />
            {t("approach.title.line2")}
          </h2>
          <p className="sub">{t("approach.subtitle")}</p>
        </div>
      </div>

      <div className="steps">
        {steps.map((step) => (
          <div
            className="step"
            key={step.id}
            style={{ backgroundColor: step.color }}
          >
            <div className="step-header">
              <div className="step-left">
                <div className="step-id">{step.id}</div>
              </div>
              <div className="step-right">
                <div className="step-icon">
                  <img src={step.icon} alt={step.title} />
                </div>
                <div className="step-text">
                  <div className="step-title">{step.title}</div>
                  <div className="step-description">{step.description}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
